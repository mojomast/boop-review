/**
 * THE BOOP REVIEW — master controller: renders the issue, wires the running
 * header, paper stocks, finder, page reader and the interactive instruments.
 */
import { PUBLICATION, SPREADS, folioNo } from './content.js';
import { ALL_SPREADS, esc } from './spreads.js';
import { initCoverPlate, initWidgets } from './widgets.js';
import { initPageReader } from './page-reader.js';

const STOCKS = ['cream-press', 'blueprint', 'darkroom'];
const STORE_KEY = 'boop-review:stock';

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('editorial-spreads-container').innerHTML = ALL_SPREADS.map((fn) => fn()).join('\n');
  const runningLabel = document.getElementById('running-section-label');
  const tabsHost = document.getElementById('folio-page-tabs');
  let pageReader;

  /* Paper stock: Darkroom is the default and always the first paint. */
  function applyStock(mode) {
    document.documentElement.dataset.printMode = mode;
    document.querySelectorAll('.stock-btn').forEach((b) => {
      const on = b.dataset.mode === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    try { localStorage.setItem(STORE_KEY, mode); } catch { /* storage unavailable */ }
  }
  let saved = 'darkroom';
  try { saved = localStorage.getItem(STORE_KEY) || 'darkroom'; } catch { /* ignore */ }
  applyStock(STOCKS.includes(saved) ? saved : 'darkroom');
  document.querySelectorAll('.stock-btn').forEach((b) => b.addEventListener('click', () => applyStock(b.dataset.mode)));

  /* Folio tabs */
  tabsHost.innerHTML = SPREADS.map((s) => `<a class="folio-tab" href="#${s.id}" title="${esc(s.label)}" aria-label="${esc(s.label)}, folio ${folioNo(s.id)}">${folioNo(s.id)}</a>`).join('');

  function updateRunning(section) {
    if (section.dataset.sectionLabel) runningLabel.textContent = section.dataset.sectionLabel;
    document.querySelectorAll('.folio-tab').forEach((tab) => {
      const active = tab.getAttribute('href') === `#${section.id}`;
      tab.classList.toggle('is-active', active);
      if (active) {
        tab.setAttribute('aria-current', 'location');
        const strip = tab.closest('.running-spread-strip');
        const b = tab.getBoundingClientRect(), s = strip.getBoundingClientRect();
        if (b.left < s.left || b.right > s.right) strip.scrollLeft += b.left - s.left - (strip.clientWidth - b.width) / 2;
      } else tab.removeAttribute('aria-current');
    });
  }
  const io = new IntersectionObserver((entries) => {
    if (pageReader?.active) return;
    entries.forEach((e) => { if (e.isIntersecting) updateRunning(e.target); });
  }, { rootMargin: '-20% 0px -70% 0px' });
  document.querySelectorAll('.magazine-spread').forEach((s) => io.observe(s));

  const header = document.querySelector('.press-running-header');
  const measure = () => document.documentElement.style.setProperty('--reader-header-height', `${header.getBoundingClientRect().height}px`);
  measure();
  new ResizeObserver(measure).observe(header);

  /* Finder dialog */
  const dlg = document.getElementById('finder'), q = document.getElementById('finder-query');
  const results = document.getElementById('finder-results'), count = document.getElementById('finder-count'), empty = document.getElementById('finder-empty');
  function renderResults() {
    const term = q.value.trim().toLowerCase();
    const hits = SPREADS.filter((s) => !term || `${s.label} ${s.kw}`.toLowerCase().includes(term));
    results.innerHTML = hits.map((s) => `<li><a href="#${s.id}" data-close><span>${folioNo(s.id)}</span><strong>${esc(s.label)}</strong></a></li>`).join('');
    count.textContent = `${hits.length} of ${SPREADS.length} folios`;
    empty.hidden = hits.length > 0;
  }
  const openFinder = () => { if (!dlg.open) { dlg.showModal(); q.value = ''; renderResults(); q.focus(); } };
  document.getElementById('btn-find').addEventListener('click', openFinder);
  q.addEventListener('input', renderResults);
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close-dialog], [data-close]')) dlg.close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.target.closest('input, textarea, select')) { e.preventDefault(); openFinder(); }
  });

  initCoverPlate(document.getElementById('cover-illustration'), document.getElementById('cover-probe-readout'));
  initWidgets();
  pageReader = initPageReader(updateRunning);

  /* Seed the running label from a deep link. */
  const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  const startSection = target?.closest('.magazine-spread') || document.getElementById('issue-cover');
  updateRunning(startSection);
});
