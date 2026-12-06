import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer, isStaticPathAllowed } from '../server.mjs';
import { SPREADS, SPECIES, TOOLS, PLANS, CASES, FAQ } from '../js/content.js';
import { ALL_SPREADS } from '../js/spreads.js';

test('every spread renders with a matching id and folio label', () => {
  assert.equal(ALL_SPREADS.length, SPREADS.length);
  ALL_SPREADS.forEach((fn, i) => {
    const html = fn();
    assert.ok(html.includes(`id="${SPREADS[i].id}"`), `spread ${i} id`);
    assert.match(html, /data-section-label="FOLIO \d\d \/ /);
  });
});

test('content is complete and never labels itself as satire', () => {
  assert.ok(Object.keys(SPECIES).length >= 5 && TOOLS.length >= 8 && PLANS.length === 4 && CASES.length >= 5 && FAQ.length >= 6);
  const all = ALL_SPREADS.map((f) => f()).join(' ') + JSON.stringify({ SPECIES, TOOLS, PLANS, CASES, FAQ });
  assert.doesNotMatch(all, /satire|parody|\bjoke\b|\bspoof\b/i);
});

test('static allowlist blocks server files, tests and dotfiles', () => {
  assert.equal(isStaticPathAllowed(['index.html']), true);
  assert.equal(isStaticPathAllowed(['js', 'app.js']), true);
  for (const p of [['server.mjs'], ['package.json'], ['test', 'x.js'], ['.env'], ['scripts', 'a.mjs'], ['shots', 'a.png']]) assert.equal(isStaticPathAllowed(p), false);
});

test('server serves the page and health endpoint', async () => {
  const server = createAppServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const home = await fetch(base + '/');
  assert.equal(home.status, 200);
  assert.match(await home.text(), /THE BOOP REVIEW/);
  const health = await (await fetch(base + '/api/health')).json();
  assert.equal(health.ok, true);
  assert.equal((await fetch(base + '/server.mjs')).status, 404);
  await new Promise((r) => server.close(r));
});
