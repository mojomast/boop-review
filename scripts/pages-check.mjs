/** Serve the folder as plain static files under a subpath and check it in headless Chrome. */
import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://127.0.0.1:8765/boop-review/';
const shot = process.argv[3];
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'] });
const page = await browser.newPage();
const problems = [];
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
page.on('response', (r) => { if (r.status() >= 400) problems.push(`HTTP ${r.status()} ${r.url()}`); });
page.on('requestfailed', (r) => problems.push(`failed ${r.url()} ${r.failure()?.errorText}`));
await page.setViewport({ width: 1440, height: 900 });
await page.goto(base, { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
const info = await page.evaluate(() => ({ mode: document.documentElement.dataset.printMode, spreads: document.querySelectorAll('.magazine-spread').length, cover: !!document.querySelector('.cv-node'), fonts: document.fonts.check('16px Fraunces') }));
console.log(JSON.stringify(info));
await page.goto(base + '#spread-consent', { waitUntil: 'networkidle0' });
if (shot) { await page.goto(base, { waitUntil: 'networkidle0' }); await new Promise((r) => setTimeout(r, 800)); await page.screenshot({ path: shot }); }
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'zero console errors, zero 4xx/failed requests');
await browser.close();
process.exit(problems.length ? 1 : 0);
