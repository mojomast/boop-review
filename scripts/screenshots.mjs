/** Dark-mode screenshots of the running site (puppeteer-core + a system Chrome). */
import puppeteer from 'puppeteer-core';
import { createAppServer } from '../server.mjs';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../shots/', import.meta.url));
await mkdir(out, { recursive: true });
const server = createAppServer();
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome',
  headless: true, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars']
});
const page = await browser.newPage();
const problems = [];
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle2' });
await page.evaluate(() => document.fonts.ready);
console.log('mode:', await page.evaluate(() => document.documentElement.dataset.printMode));

await page.screenshot({ path: out + '01-hero-viewport.png' });
const shoot = async (id, name, prep) => {
  if (prep) await prep(page);
  await page.addStyleTag({ content: '.press-running-header{visibility:hidden}' }).catch(() => {});
  const el = await page.$(`#${id}`);
  await el.evaluate((n) => n.scrollIntoView({ block: 'start' }));
  await new Promise((r) => setTimeout(r, 500));
  await el.screenshot({ path: out + name });
  console.log('shot', name);
};
await shoot('issue-cover', '02-cover-full.png');
await shoot('spread-senses', '03-senses-decoder.png');
await shoot('spread-architecture', '04-architecture.png');
await shoot('spread-actuators', '05-actuators-spend-governor.png');
await shoot('spread-consent', '06-consent-boop-audit.png', async (p) => { await p.click('[data-widget="boop"] .boop-pad'); await new Promise((r) => setTimeout(r, 2400)); });
await shoot('spread-benchmarks', '07-benchmarks.png');
await shoot('spread-plans', '08-voices-plans.png');
await shoot('spread-dispatches', '09-dispatches.png');
await shoot('spread-purpose', '12-purpose.png');
await shoot('spread-memory', '13-scent-ledger.png');
await shoot('spread-sdk', '14-sdk.png');
await shoot('spread-cases', '15-field-reports.png');
await shoot('spread-field-guide', '16-field-guide.png');
await page.addStyleTag({ content: '.press-running-header{visibility:visible !important}' });
await page.evaluate(() => window.scrollTo(0, 0));

// Page reader mode (the adapted 3D page-turn reader), still dark.
await page.addStyleTag({ content: '.press-running-header{visibility:visible}' }); await page.evaluate(() => { location.hash = '#issue-cover'; window.scrollTo(0, 0); }); await page.click('#btn-page-mode');
await new Promise((r) => setTimeout(r, 1200));
await page.screenshot({ path: out + '10-page-reader.png' });
await page.keyboard.press('Escape');
// Mobile
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true });
await page.goto(url, { waitUntil: 'networkidle2' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out + '11-mobile-hero.png' });

console.log(problems.length ? `PROBLEMS:\n${problems.join('\n')}` : 'no console errors');
await browser.close();
await new Promise((r) => server.close(r));
