/**
 * THE BOOP REVIEW — interactive instruments (the "living" parts of the issue).
 * Everything is dependency-free and honours prefers-reduced-motion.
 */
import {
  COVER_NODES, SPECIES, ARCH_NODES, TRACE_STEPS, SPEND_ITEMS, MEMORIES, LEVELS, AUDIT_LINES, SDK_SNIPPETS, CASES
} from './content.js';
import { rng, esc } from './svg-kit.js';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (root, sel) => root.querySelector(sel);
const $$ = (root, sel) => [...root.querySelectorAll(sel)];
const slot = (root, name) => root.querySelector(`[data-slot="${name}"]`);
const pad2 = (n) => String(n).padStart(2, '0');

/** Roving tab behaviour (arrow keys) for any role=tablist. */
function tablist(list, onSelect) {
  const tabs = $$(list, '[role="tab"]');
  const pick = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tab.focus();
    onSelect(tab);
  };
  tabs.forEach((t) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(t);
      const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (move) { e.preventDefault(); pick(tabs[(i + move + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); pick(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); pick(tabs[tabs.length - 1], true); }
    });
  });
  pick(tabs.find((t) => t.classList.contains('is-active')) || tabs[0]);
}

/* ------------------------------------------------------------ COVER PLATE */
export function initCoverPlate(host, readout) {
  const W = 800, H = 600, cx = 400, cy = 305;
  const R = { 1: 108, 2: 185, 3: 262 };
  const rand = rng(11);
  const pos = (n) => {
    const a = (n.angle * Math.PI) / 180;
    return [cx + R[n.ring] * Math.cos(a), cy + R[n.ring] * Math.sin(a) * 0.92];
  };
  const dots = Array.from({ length: 150 }, () => {
    const a = rand() * Math.PI * 2, r = 40 + rand() * 330;
    return `<circle cx="${(cx + Math.cos(a) * r * 1.15).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.9).toFixed(1)}" r="${(0.5 + rand() * 1.3).toFixed(2)}" class="cv-dot" style="animation-delay:${(rand() * 6).toFixed(2)}s"/>`;
  }).join('');
  const spokes = COVER_NODES.map((n) => { const [x, y] = pos(n); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="cv-spoke"/>`; }).join('');
  const nodes = COVER_NODES.map((n) => {
    const [x, y] = pos(n);
    const up = y < cy - 20;
    const lx = x, ly = up ? y - 26 : y + 36;
    return `<a href="${n.href}" class="cv-node" data-node="${n.id}" aria-label="${n.n}. ${esc(n.name)}: ${esc(n.line)}">
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="26" class="cv-hit"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" class="cv-disc"/>
      <text x="${x.toFixed(1)}" y="${(y + 4.5).toFixed(1)}" text-anchor="middle" class="cv-num">${n.n}</text>
      <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" class="cv-name">${esc(n.name)}</text>
    </a>`;
  }).join('');
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i * 5 * Math.PI) / 180, r1 = R[3] + 38, r2 = r1 + (i % 6 === 0 ? 12 : 6);
    return `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy + r1 * Math.sin(a) * 0.92).toFixed(1)}" x2="${(cx + r2 * Math.cos(a)).toFixed(1)}" y2="${(cy + r2 * Math.sin(a) * 0.92).toFixed(1)}" class="cv-tick"/>`;
  }).join('');
  const ell = (r) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${(r * 0.92).toFixed(1)}"`;
  host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="cover-svg" preserveAspectRatio="xMidYMid meet" aria-hidden="false">
    <defs><radialGradient id="cv-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="var(--spot-ink)" stop-opacity=".34"/><stop offset="1" stop-color="var(--spot-ink)" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${H}" class="cv-bg"/><rect width="${W}" height="${H}" fill="url(#halftone-dots)" class="cv-halftone"/>
    <rect width="${W}" height="${H}" fill="url(#blueprint-grid)" opacity=".5"/>
    <circle cx="${cx}" cy="${cy}" r="230" fill="url(#cv-glow)"/>
    <g class="cv-dots">${dots}</g>
    <g class="cv-ticks">${ticks}</g>
    <g class="cv-rings">
      <g class="cv-ring cv-ring-3">${ell(R[3])} class="cv-orbit cv-orbit-dash"/></g>
      <g class="cv-ring cv-ring-2">${ell(R[2])} class="cv-orbit"/></g>
      <g class="cv-ring cv-ring-1">${ell(R[1])} class="cv-orbit cv-orbit-dash"/></g>
    </g>
    <g class="cv-ripples" aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="40" class="cv-ripple"/><circle cx="${cx}" cy="${cy}" r="40" class="cv-ripple" style="animation-delay:1.4s"/><circle cx="${cx}" cy="${cy}" r="40" class="cv-ripple" style="animation-delay:2.8s"/></g>
    <g class="cv-spokes">${spokes}</g>
    <g class="cv-paw" transform="translate(${cx} ${cy}) scale(.78) translate(-120 -118)">
      <ellipse cx="120" cy="150" rx="46" ry="38"/><ellipse cx="66" cy="108" rx="16" ry="22" transform="rotate(-22 66 108)"/><ellipse cx="97" cy="76" rx="16" ry="23" transform="rotate(-7 97 76)"/><ellipse cx="143" cy="76" rx="16" ry="23" transform="rotate(7 143 76)"/><ellipse cx="174" cy="108" rx="16" ry="22" transform="rotate(22 174 108)"/>
    </g>
    <text x="${cx}" y="${cy + 98}" text-anchor="middle" class="cv-center-label">THE PRINCIPAL</text>
    <g class="cv-legend"><text x="26" y="${H - 54}" class="cv-leg">RING 1 · AGENT</text><text x="26" y="${H - 38}" class="cv-leg">RING 2 · SENSES</text><text x="26" y="${H - 22}" class="cv-leg">RING 3 · TOOLS & GATES</text></g>
    <text x="${W - 26}" y="${H - 22}" text-anchor="end" class="cv-leg">BOOP 4.2 / SYSTEMS DRAWING NO. 01</text>
    ${nodes}</svg>`;
  const show = (id) => {
    const n = COVER_NODES.find((c) => c.id === id);
    $$(host, '.cv-node').forEach((el) => el.classList.toggle('is-active', el.dataset.node === id));
    readout.textContent = n ? `${n.n} · ${n.name}: ${n.line}` : 'Nine components / Select a number';
  };
  $$(host, '.cv-node').forEach((el) => {
    ['mouseenter', 'focus'].forEach((ev) => el.addEventListener(ev, () => show(el.dataset.node)));
    ['mouseleave', 'blur'].forEach((ev) => el.addEventListener(ev, () => show(null)));
  });
}

/* ---------------------------------------------------------------- DECODER */
function initDecoder(root) {
  let species = 'dog', current = null;
  const sigBox = slot(root, 'signals');
  function render() {
    const list = SPECIES[species].signals;
    sigBox.innerHTML = list.map((s, i) => `<label class="signal"><input type="radio" name="sig-${root.id || 'd'}" value="${s.id}" ${i === 0 ? 'checked' : ''}><span>${esc(s.label)}</span></label>`).join('');
    $$(sigBox, 'input').forEach((inp) => inp.addEventListener('change', () => select(inp.value)));
    select(list[0].id);
  }
  function select(id) {
    const s = SPECIES[species].signals.find((x) => x.id === id);
    current = s;
    slot(root, 'meter').style.width = `${Math.round(s.confidence * 100)}%`;
    slot(root, 'conf').textContent = `${Math.round(s.confidence * 100)}%`;
    slot(root, 'urg').textContent = s.urgency;
    slot(root, 'mod').textContent = s.modality;
    slot(root, 'json').textContent = JSON.stringify({ intent: s.intent, confidence: s.confidence, urgency: s.urgency, slots: s.slots }, null, 2);
    slot(root, 'plan').innerHTML = s.plan.map((p) => `<li>${esc(p)}</li>`).join('');
  }
  tablist(root.querySelector('[role="tablist"]'), (tab) => { species = tab.dataset.species; render(); });
}

/* ------------------------------------------------------------------- TAIL */
function initTail(root) {
  const amp = $(root, '#tail-amp'), freq = $(root, '#tail-freq'), path = $(root, '.tail-wave');
  let phase = 0, raf = 0, last = 0;
  const draw = () => {
    const a = Number(amp.value) * 0.74, f = Number(freq.value);
    let d = '';
    for (let x = 0; x <= 520; x += 4) {
      const t = x / 520;
      const y = 85 + a * Math.sin(2 * Math.PI * f * t * 0.9 + phase) * (0.82 + 0.18 * Math.sin(t * 9 + phase * 0.3));
      d += `${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)} `;
    }
    path.setAttribute('d', d);
  };
  const classify = () => {
    const a = Number(amp.value), f = Number(freq.value);
    let c;
    if (f >= 8 && a < 45) c = ['Agitation', 'Escalated to Sentinel. Check the door and the window.'];
    else if (a >= 55 && f >= 6) c = ['Greeting · P2', 'Operator arrival likely. Egress pre-warms the hallway light.'];
    else if (a >= 55 && f < 4) c = ['Confident carriage', 'Principal is satisfied. No action requested.'];
    else if (a < 25 && f < 3) c = ['Neutral vigilance', 'Low urgency. Archivist samples at 1 Hz.'];
    else if (a < 40) c = ['Curiosity', 'Olfactory Bus raised to priority sampling.'];
    else c = ['Content · P4', 'Mood stable. Standing orders apply.'];
    slot(root, 'class').textContent = c[0];
    slot(root, 'classnote').textContent = c[1];
    slot(root, 'ampv').textContent = `${Math.round(a * 0.4)}° swing`;
    slot(root, 'freqv').textContent = `${f.toFixed(1)} Hz`;
  };
  const update = () => { classify(); draw(); };
  amp.addEventListener('input', update); freq.addEventListener('input', update);
  update();
  const loop = (t) => {
    if (!reduced() && root.offsetParent !== null && t - last > 33) { phase += 0.18; draw(); last = t; }
    raf = requestAnimationFrame(loop);
  };
  if (!reduced()) raf = requestAnimationFrame(loop);
}

/* ----------------------------------------------------------- ARCHITECTURE */
function initArchitecture(root) {
  const btns = $$(root, '.arch-node');
  const show = (id) => {
    const n = ARCH_NODES.find((x) => x.id === id);
    btns.forEach((b) => { const on = b.dataset.node === id; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    slot(root, 'tier').textContent = `${n.tier} tier`;
    slot(root, 'name').textContent = n.name;
    slot(root, 'text').textContent = n.text;
    slot(root, 'stack').textContent = n.stack;
  };
  btns.forEach((b) => b.addEventListener('click', () => show(b.dataset.node)));
  show('steward');
  const log = slot(root, 'trace');
  const line = (s) => `<li data-node="${s.node}"><time>${s.t}</time><b>${ARCH_NODES.find((n) => n.id === s.node).name}</b><span>${esc(s.text)}</span></li>`;
  log.innerHTML = TRACE_STEPS.map(line).join('');
  let timer = 0;
  slot(root, 'run').addEventListener('click', () => {
    clearInterval(timer);
    if (reduced()) { log.innerHTML = TRACE_STEPS.map(line).join(''); return; }
    log.innerHTML = '';
    let i = 0;
    timer = setInterval(() => {
      if (i >= TRACE_STEPS.length) { clearInterval(timer); return; }
      const s = TRACE_STEPS[i++];
      log.insertAdjacentHTML('beforeend', line(s));
      show(s.node);
    }, 520);
  });
}

/* ------------------------------------------------------------------ SPEND */
function initSpend(root) {
  const cap = $(root, '#spend-cap'), spent = $(root, '#spend-spent');
  const items = $$(root, '.spend-item');
  let item = SPEND_ITEMS[1];
  const allowed = new Set(['pet_supplies', 'grocery', 'veterinary']);
  const money = (n) => `$${n.toFixed(2)}`;
  function run() {
    const c = Number(cap.value), s = Number(spent.value), cost = item.cost;
    slot(root, 'capv').textContent = `$${c}`;
    slot(root, 'spentv').textContent = `$${s}`;
    const rules = [];
    const ok = (t) => rules.push(['ok', t]), no = (t) => rules.push(['no', t]), hold = (t) => rules.push(['hold', t]);
    let decision, cls;
    if (!allowed.has(item.cls)) { no(`Merchant class “${item.cls}” is not on the allow-list`); decision = 'Denied'; cls = 'denied'; }
    else ok(`Merchant class “${item.cls}” is allow-listed`);
    if (cls !== 'denied') {
      if (s + cost > c) { no(`Would bring spend to ${money(s + cost)}, above the ${money(c)} daily cap`); decision = 'Denied'; cls = 'denied'; }
      else ok(`Within the daily cap (${money(s + cost)} of ${money(c)})`);
    }
    if (cls !== 'denied') {
      if (item.id === 'salmon') hold('Perishable goods above $50 require a second boop');
      if (cost <= 25) { ok('Under $25: covered by standing consent'); decision = 'Approved'; cls = 'approved'; }
      else if (cost <= 150) { hold('Level 3 commitment: boop required at BoopGate'); decision = 'Held for boop'; cls = 'held'; }
      else { hold('Boop required, then a 90 s operator veto window'); decision = 'Held for boop + veto window'; cls = 'held'; }
      if (cost > 25) ok('Velocity check passed (no similar purchase in the last 24 h)');
    }
    const d = slot(root, 'decision');
    d.textContent = decision; d.className = `decision is-${cls}`;
    slot(root, 'rules').innerHTML = rules.map(([k, t]) => `<li class="r-${k}"><span aria-hidden="true">${k === 'ok' ? '✓' : k === 'no' ? '✕' : '◔'}</span>${esc(t)}</li>`).join('');
    const scale = 400;
    slot(root, 'bar-spent').style.width = `${(s / scale) * 100}%`;
    const nb = slot(root, 'bar-new'); nb.style.width = `${Math.min(cost, scale - s) / scale * 100}%`; nb.className = `is-${cls}`;
    slot(root, 'bar-cap').style.left = `${(c / scale) * 100}%`;
    slot(root, 'foot').textContent = `Spent ${money(s)} · this purchase ${money(cost)} · cap ${money(c)}. Every outcome produces a receipt, including a denial.`;
  }
  items.forEach((b) => b.addEventListener('click', () => {
    item = SPEND_ITEMS.find((x) => x.id === b.dataset.item);
    items.forEach((x) => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
    run();
  }));
  cap.addEventListener('input', run); spent.addEventListener('input', run);
  run();
}

/* ----------------------------------------------------------------- MEMORY */
function initMemory(root) {
  const days = $(root, '#mem-days'), grudge = slot(root, 'grudge');
  const rows = $$(root, '.mem-row');
  function run() {
    const t = Number(days.value);
    slot(root, 'daysv').textContent = t === 0 ? 'today' : t >= 365 ? `${(t / 365).toFixed(1)} years` : `${t} days`;
    rows.forEach((row) => {
      const m = MEMORIES.find((x) => x.id === row.dataset.mem);
      const pinned = grudge.checked && m.id === 'm1';
      const w = pinned ? 1 : m.base * Math.exp(-t / m.tau);
      row.style.setProperty('--w', w.toFixed(3));
      row.classList.toggle('is-faint', w < 0.18);
      row.classList.toggle('is-pinned', pinned);
      $(row, '.mem-w').textContent = `${Math.round(w * 100)}%${pinned ? ' · pinned' : ''}`;
    });
    const m1 = MEMORIES[0];
    slot(root, 'grudgenote').textContent = grudge.checked
      ? 'Pinned. The vacuum event holds at 100% weight and is exempt from decay. Operators cannot unpin it.'
      : `Decaying with τ = ${m1.tau} days. It will fall below 10% in about ${Math.round(-m1.tau * Math.log(0.1 / m1.base))} days.`;
  }
  days.addEventListener('input', run); grudge.addEventListener('change', run);
  run();
}

/* ----------------------------------------------------------------- LEVELS */
function initLevels(root) {
  tablist(root.querySelector('[role="tablist"]'), (tab) => {
    const l = LEVELS.find((x) => x.id === tab.dataset.level);
    slot(root, 'sentence').textContent = l.sentence;
    slot(root, 'can').innerHTML = l.can.map((c) => `<li>${esc(c)}</li>`).join('');
    slot(root, 'needs').textContent = l.needs;
  });
}

/* ------------------------------------------------------------------- BOOP */
function initBoop(root) {
  const pad = $(root, '.boop-pad'), steps = $$(root, '.boop-steps li'), result = slot(root, 'result');
  let busy = false;
  const reset = () => steps.forEach((s) => s.classList.remove('is-done', 'is-now'));
  pad.addEventListener('click', async () => {
    if (busy) return;
    busy = true; reset(); result.textContent = ''; pad.classList.add('is-pressed');
    const wait = (ms) => new Promise((r) => setTimeout(r, reduced() ? 0 : ms));
    for (let i = 0; i < steps.length; i++) {
      steps[i].classList.add('is-now'); await wait(460);
      steps[i].classList.remove('is-now'); steps[i].classList.add('is-done');
    }
    result.textContent = 'Scope sealed. Receipt 7f3a…c91e appended at block 88,115. Operator veto window open for 90 s.';
    pad.classList.remove('is-pressed'); busy = false;
  });
}

/* ------------------------------------------------------------------ AUDIT */
function initAudit(root) {
  const log = slot(root, 'log');
  let i = 0, sec = 17 * 3600 + 29 * 60 + 12;
  const clock = (s) => `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}`;
  const entry = () => {
    const [tool, res, note] = AUDIT_LINES[i % AUDIT_LINES.length]; i++; sec += 3 + ((i * 7) % 9);
    const hash = ((i * 2654435761) >>> 0).toString(16).padStart(8, '0');
    return `<li class="al-${res}"><time>${clock(sec)}</time><code>${tool}</code><b>${res}</b><span>${esc(note)}</span><em>${hash.slice(0, 4)}…${hash.slice(-3)}</em></li>`;
  };
  const items = [];
  for (let k = 0; k < 7; k++) items.unshift(entry());
  log.innerHTML = items.join('');
  if (!reduced()) setInterval(() => {
    if (root.offsetParent === null) return;
    log.insertAdjacentHTML('afterbegin', entry());
    while (log.children.length > 7) log.lastElementChild.remove();
  }, 2600);
}

/* -------------------------------------------------------------------- SDK */
function highlight(code) {
  const re = /(\/\/.*|#.*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`)|(\b(?:const|await|import|from|class|def|async|return|if|new|export|self)\b)|(\b\d[\d_,.]*\b)/g;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(last, m.index));
    const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : 'tk-n';
    out += `<span class="${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}
function initSdk(root) {
  let current = 'ts';
  tablist(root.querySelector('[role="tablist"]'), (tab) => {
    current = tab.dataset.snippet;
    const s = SDK_SNIPPETS[current];
    slot(root, 'file').textContent = s.file;
    slot(root, 'code').innerHTML = highlight(s.code);
  });
  const btn = slot(root, 'copy');
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(SDK_SNIPPETS[current].code); btn.textContent = 'Copied'; }
    catch { btn.textContent = 'Select to copy'; }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
  });
}

/* ------------------------------------------------------------------ CASES */
function initCases(root) {
  tablist(root.querySelector('[role="tablist"]'), (tab) => {
    const c = CASES.find((x) => x.id === tab.dataset.case);
    slot(root, 'species').textContent = `${c.species} · Level ${c.level.slice(1)}`;
    slot(root, 'name').textContent = c.name;
    slot(root, 'headline').textContent = c.headline;
    slot(root, 'body').textContent = c.body;
    slot(root, 'level').textContent = c.level;
    slot(root, 'metrics').innerHTML = c.metrics.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    slot(root, 'timeline').innerHTML = c.timeline.map((t) => `<li>${esc(t)}</li>`).join('');
  });
}

/* ------------------------------------------------------------------ PLANS */
function initPlans(root) {
  $$(root, '.seg-btn').forEach((b) => b.addEventListener('click', () => {
    const mode = b.dataset.billing;
    $$(root, '.seg-btn').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    $$(root, '.plan-price b').forEach((el) => {
      const v = el.dataset[mode];
      el.textContent = v === 'null' ? 'Custom' : Number(v) === 0 ? 'Free' : `$${v}`;
    });
  }));
}

export function initWidgets() {
  const map = { decoder: initDecoder, tail: initTail, architecture: initArchitecture, spend: initSpend, memory: initMemory, levels: initLevels, boop: initBoop, audit: initAudit, sdk: initSdk, cases: initCases, plans: initPlans };
  document.querySelectorAll('[data-widget]').forEach((el) => map[el.dataset.widget]?.(el));
}
