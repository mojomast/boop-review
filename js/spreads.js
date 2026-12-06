/**
 * THE BOOP REVIEW — spread templates. Each function returns one folio's markup.
 * Interactive regions carry data-widget attributes that widgets.js hydrates.
 */
import {
  PUBLICATION as P, SPREADS, folioNo, COVER_STORIES, SPECIES, ARCH_NODES, TOOLS, SPEND_ITEMS,
  MEMORIES, LEVELS, SDK_SNIPPETS, BENCH_ACCURACY, BENCH_METRICS, CASES, VOICES, PLANS,
  CHANGELOG, ROADMAP, POSTMORTEM, FAQ, GLOSSARY
} from './content.js';

export const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const label = (id) => SPREADS.find((s) => s.id === id)?.label ?? '';
const next = (id) => { const i = SPREADS.findIndex((s) => s.id === id); return SPREADS[i + 1]; };

function frame(id, inner, { cls = '', section } = {}) {
  const nx = next(id);
  return `<section id="${id}" class="magazine-spread ${cls}" data-section-label="FOLIO ${folioNo(id)} / ${esc((section || label(id)).toUpperCase())}">
    <div class="crop-mark crop-tl" aria-hidden="true"></div><div class="crop-mark crop-tr" aria-hidden="true"></div>
    <div class="crop-mark crop-bl" aria-hidden="true"></div><div class="crop-mark crop-br" aria-hidden="true"></div>
    <div class="spread-folio-header"><span>${P.title}</span><span>${esc(section || label(id))}</span><span>FOLIO ${folioNo(id)}</span></div>
    ${inner}
    <div class="spread-folio-footer"><span>${P.issue} · ${P.date}</span>${nx ? `<a class="folio-next" href="#${nx.id}">Next: ${esc(nx.label)} <span aria-hidden="true">→</span></a>` : '<span>End of issue</span>'}</div>
  </section>`;
}

const title = (kicker, h, deck, byline = 'The Editorial Desk') => `<header class="spread-title">
  <p class="kicker">${kicker}</p><h2>${h}</h2><p class="deck">${deck}</p><p class="byline">${byline}</p></header>`;

const disclosure = (summary, body, open = false) => `<details class="under-hood"${open ? ' open' : ''}>
  <summary><span class="uh-label">Under the hood</span><strong>${summary}</strong><span class="uh-state" aria-hidden="true"></span></summary>
  <div class="uh-body">${body}</div></details>`;

/* ------------------------------------------------------------------ COVER */
export function cover() {
  return `<section id="issue-cover" class="magazine-spread spread--cover" data-section-label="FOLIO 01 / COVER">
    <div class="crop-mark crop-tl" aria-hidden="true"></div><div class="crop-mark crop-tr" aria-hidden="true"></div>
    <div class="crop-mark crop-bl" aria-hidden="true"></div><div class="crop-mark crop-br" aria-hidden="true"></div>
    <div class="cover-top-strip"><span>${P.subtitle}</span><span>${P.date} / ${P.issue}</span></div>
    <div class="cover-masthead-box">
      <h1 class="cover-masthead-title" aria-label="${P.title}">
        <span class="masthead-wordmark">THE BOOP</span>
        <span class="masthead-illustrated">Review<span class="masthead-period">.</span></span>
      </h1>
      <div class="cover-sub-banner"><span>${P.theme} — your pet already has intentions. Now they have infrastructure.</span><span class="cover-editor-credit">${P.release}</span></div>
    </div>
    <div class="cover-body-grid">
      <figure class="cover-art-frame">
        <div id="cover-illustration" class="cover-illustration" role="group" aria-label="Plate I: the BOOP system, a paw print at the centre of three rings of inputs, agents and tools. Nine numbered components."></div>
        <figcaption class="cover-art-caption">
          <span><small>Plate I / Systems drawing</small><em>The Principal at the Centre</em></span>
          <span id="cover-probe-readout" class="cover-probe-readout" role="status">Nine components / Select a number</span>
        </figcaption>
      </figure>
      <aside class="cover-story-rail" aria-label="Featured in this issue">
        <ul class="cover-story-list">${COVER_STORIES.map((s, i) => `<li><a href="${s.href}"><span class="story-n">${String(i + 1).padStart(2, '0')}</span><span><small>${s.kicker}</small><strong>${s.title}</strong><em>${s.dek}</em></span></a></li>`).join('')}</ul>
        <div class="boop-stamp">
          <div class="boop-seal" aria-hidden="true"><span>BOOP<br><b>L3</b><br>CONSENT</span></div>
          <h3>Try the consent gate.</h3>
          <p>Nothing above Level 1 happens without a boop. Present your nose.</p>
          <a class="stamp-action-btn" href="#spread-consent">Go to BoopGate <span aria-hidden="true">↗</span></a>
        </div>
      </aside>
    </div>
    <div class="cover-bottom-strip"><strong>The agent platform where the pet is the principal.</strong><a href="#toc-spread">Open the issue <span aria-hidden="true">↗</span></a></div>
  </section>`;
}

/* --------------------------------------------------------------- CONTENTS */
export function contents() {
  const rows = SPREADS.slice(2).map((s) => `<li class="toc-entry"><a href="#${s.id}"><span class="toc-entry-pages">${folioNo(s.id)}</span><span><strong class="toc-entry-title">${esc(s.label)}</strong></span></a></li>`).join('');
  return frame('toc-spread', `
    <header class="contents-title-row"><h2>Contents</h2><p>${SPREADS.length} folios · ${P.theme}</p></header>
    <div class="contents-grid">
      <article class="editors-letter">
        <p class="kicker">Editor’s letter</p>
        <h3>On the question of who the software is for</h3>
        <p>For the whole history of the household computer, the dog has been a subject of software and never its user. We have built apps about dogs, collars that count their steps, cameras that watch them wait, feeders that open on a timer decided by someone else. Each of them is a device that does something <em>to</em> an animal on a human’s behalf.</p>
        <p>This issue examines a platform that begins from the opposite premise. BOOP, the Behavioral Orchestration &amp; Operations Platform, enrolls the animal as the <strong>principal</strong>, the party whose goals the system serves, and gives that animal a Steward, an agent of its own, with tools, memory and a budget. The human remains, in the platform’s phrase, the <strong>operator of last resort</strong>.</p>
        <p>We spent a quarter reading the architecture, the benchmarks, the audit logs and one rather expensive incident report. We found a serious system, more careful about consent than most software built for people. Whether you are building agents, governing them, or merely trying to understand why the cat has a calendar, we think the following folios will be useful.</p>
        <p class="signoff">— The Editorial Desk</p>
      </article>
      <nav class="toc-index" aria-label="Contents"><ol class="toc-list">${rows}</ol></nav>
    </div>
    <div class="masthead-credits">
      <dl><div><dt>Published by</dt><dd>${P.publisher}</dd></div><div><dt>Platform reviewed</dt><dd>${P.release}</dd></div><div><dt>Typeset in</dt><dd>Fraunces, Newsreader, Space Grotesk, IBM Plex Mono</dd></div><div><dt>Reading modes</dt><dd>Darkroom (default), Cream, Blueprint</dd></div></dl>
    </div>`, { cls: 'spread--toc', section: 'Contents & Editor’s Letter' });
}

/* ---------------------------------------------------------------- PURPOSE */
export function purpose() {
  return frame('spread-purpose', `
    ${title('Cover story · What it is for', 'The pet is the <em>principal</em>', 'Animals have always had needs and humans have always had apps. BOOP is the first platform built for the other direction: an animal that runs its own agent.')}
    <div class="feature-opener">
      <div class="prose cols-2">
        <p class="lead">The premise of BOOP fits in a sentence: the entity whose preferences matter most should be the entity the software listens to. In a conventional smart home, the pet is an input to a human’s dashboard. In BOOP the pet is the account holder.</p>
        <p>The platform enrolls an animal by capturing a nose print, calibrating a species-specific intent model over two weeks, and issuing it a <strong>Steward</strong>, a persistent agent with the animal’s goals, standing orders and a budget. The Steward does not guess at a pet’s feelings. It listens for specific, actionable <em>intents</em> (<code>EGRESS_REQUEST</code>, <code>PROVISION_MEAL</code>, <code>ATTENTION_REQUEST</code>) and acts on the ones it can fulfil within a granted scope.</p>
        <p>This is not a convenience feature. The oldest unsolved problem of cohabitation is that one party has a vocabulary and the other has needs. Every household has developed workarounds: the stare at the cupboard, the bell on the door, the meaningful lap. BOOP replaces these with a protocol, and, crucially, with <em>consent</em>. A human operator may fund, supervise and veto, but the system’s goals come from the animal.</p>
        <p>The pages that follow explain how that works, from the sensor on the collar to the receipt in the audit chain, and what it enables.</p>
      </div>
      <figure class="plate plate-ii">
        <svg viewBox="0 0 640 400" role="img" aria-labelledby="p2t p2d" class="plate-svg">
          <title id="p2t">Plate II: before and after</title><desc id="p2d">Before: human sends commands to device that acts on pet. After: pet is principal, directing a steward that acts on the world, with the human at the edge as operator of last resort.</desc>
          <g class="plate-grid"><rect x="0" y="0" width="640" height="400" fill="url(#blueprint-grid)"/></g>
          <text x="24" y="34" class="pl-cap">BEFORE · Device-centred</text>
          <g class="pl-box"><rect x="24" y="52" width="120" height="48"/><text x="84" y="82" text-anchor="middle">Human</text>
          <rect x="260" y="52" width="120" height="48"/><text x="320" y="82" text-anchor="middle">Smart feeder</text>
          <rect x="500" y="52" width="116" height="48"/><text x="558" y="82" text-anchor="middle">Pet</text></g>
          <path class="pl-arrow" d="M144 76 H258 M380 76 H498"/>
          <text x="200" y="68" class="pl-note" text-anchor="middle">schedule</text><text x="440" y="68" class="pl-note" text-anchor="middle">receives</text>
          <line x1="24" y1="148" x2="616" y2="148" class="pl-rule"/>
          <text x="24" y="184" class="pl-cap pl-accent">AFTER · Principal-directed</text>
          <g class="pl-box pl-box-hot"><rect x="24" y="204" width="120" height="48"/><text x="84" y="234" text-anchor="middle">Pet (principal)</text></g>
          <g class="pl-box"><rect x="196" y="204" width="116" height="48"/><text x="254" y="234" text-anchor="middle">Steward</text>
          <rect x="364" y="148" width="0" height="0"/><rect x="364" y="204" width="116" height="48"/><text x="422" y="234" text-anchor="middle">Retainers</text>
          <rect x="520" y="204" width="96" height="48"/><text x="568" y="234" text-anchor="middle">The world</text></g>
          <path class="pl-arrow pl-arrow-hot" d="M144 228 H194 M312 228 H362 M480 228 H518"/>
          <text x="169" y="220" class="pl-note" text-anchor="middle">intent</text><text x="337" y="220" class="pl-note" text-anchor="middle">scope</text><text x="499" y="220" class="pl-note" text-anchor="middle">act</text>
          <g class="pl-box pl-box-dim"><rect x="196" y="316" width="284" height="44"/><text x="338" y="343" text-anchor="middle">Operator of last resort (human)</text></g>
          <path class="pl-arrow pl-arrow-dash" d="M254 252 V314 M422 252 V314"/>
          <text x="262" y="292" class="pl-note">funds · supervises</text><text x="430" y="292" class="pl-note">veto window</text>
        </svg>
        <figcaption><small>Plate II</small> The control surface moves. Authority flows from the animal; funding and veto flow from the human.</figcaption>
      </figure>
    </div>
    <div class="what-for">
      <h3 class="arch-section-heading">What BOOP enables a pet to do</h3>
      <ol class="for-grid">
        <li><span class="for-n">i</span><h4>Be understood in a structured way</h4><p>Five input modalities are decoded into a typed intent graph, with calibrated confidence for the individual animal.</p></li>
        <li><span class="for-n">ii</span><h4>Run a routine of its own</h4><p>Standing orders such as <q>walk at 17:30</q> or <q>never before 06:00</q> persist, are scheduled around the household, and survive the operator’s mood.</p></li>
        <li><span class="for-n">iii</span><h4>Negotiate</h4><p>The Steward counter-offers. A request for dinner at 17:19 can become a half portion now and the rest at six, a settlement both parties log as acceptable.</p></li>
        <li><span class="for-n">iv</span><h4>Provision and commit</h4><p>Treats, doors, deliveries, appointments and spend, each inside a scope, a cap and an audit trail. The pet decides. The system executes.</p></li>
      </ol>
    </div>
    <div class="facts-strip" aria-label="Platform facts">
      <dl><div><dt>Principals enrolled</dt><dd>214,880</dd></div><div><dt>Species supported</dt><dd>6 + 1 preview</dd></div><div><dt>Operators of last resort</dt><dd>98,402</dd></div><div><dt>Median time to first intent</dt><dd>3 d 4 h</dd></div></dl>
    </div>
    <blockquote class="pull-quote"><p>“We did not teach the system to guess what the dog wants. We taught it to take the dog at its word.”</p><cite>— from the BOOP design charter, §1</cite></blockquote>`, { cls: 'spread--feature layout-opener' });
}

/* ----------------------------------------------------------------- SENSES */
export function senses() {
  const speciesOptions = Object.entries(SPECIES).map(([k, v], i) => `<button type="button" role="tab" class="tab-btn${i === 0 ? ' is-active' : ''}" data-species="${k}" aria-selected="${i === 0}">${v.label}</button>`).join('');
  return frame('spread-senses', `
    ${title('Interfaces · Input layer', 'Sensorium: how a pet <em>speaks</em> to a system', 'Five input modalities, sampled on the collar, the floor and the door, become one calibrated intent graph, with no mobile app in the loop.')}
    <div class="prose cols-2">
      <p class="lead">A system built for a non-verbal principal cannot depend on a screen. BOOP’s Sensorium treats every behaviour that already carries intent as an interface, and defines for each a sensor, a sampling rate and a feature schema. The human-facing app is optional; the pet-facing interface is not.</p>
      <p>Signals are captured at the edge and reduced to <strong>features</strong> before they leave the device. A bark becomes a burst count, a spectral centroid and a direction of attention, never a recording. Features from different modalities are time-aligned to within four milliseconds, so that “two barks, facing the door, tail high” is one event with three witnesses.</p>
    </div>
    <div class="table-wrap"><table class="spec-table">
      <caption>The five modalities</caption>
      <thead><tr><th scope="col">Modality</th><th scope="col">Sensor</th><th scope="col">Rate</th><th scope="col">What it carries</th></tr></thead>
      <tbody>
        <tr><th scope="row">PawPad</th><td>Capacitive tap mat, five zones</td><td>240 Hz</td><td>Taps, holds, double-taps; zone as a verb</td></tr>
        <tr><th scope="row">Vox</th><td>MEMS array, on-device features</td><td>16 kHz</td><td>Bark, meow, purr, chirp, squeak, sigh</td></tr>
        <tr><th scope="row">Caudal</th><td>Six-axis IMU on harness or collar</td><td>200 Hz</td><td>Tail amplitude, frequency, and carriage</td></tr>
        <tr><th scope="row">Olfactory Bus</th><td>Nasal airflow + volatile sensor</td><td>50 Hz</td><td>Sniff duration, depth, bearing, class</td></tr>
        <tr><th scope="row">BoopGate</th><td>Optical nose-print reader</td><td>On touch</td><td>Identity and consent, 38-point match</td></tr>
      </tbody></table></div>
    <div class="widget-pair">
      <section class="widget" data-widget="decoder" aria-labelledby="decoder-h">
        <h3 id="decoder-h" class="widget-title"><span>Instrument A</span> Intent decoder</h3>
        <p class="widget-lede">Choose a species and a signal. The decoder shows the intent it would emit and the plan the Steward would assemble.</p>
        <div class="tabs" role="tablist" aria-label="Species">${speciesOptions}</div>
        <div class="decoder-grid">
          <div class="signal-list" role="radiogroup" aria-label="Signals" data-slot="signals"></div>
          <div class="decoder-out" aria-live="polite">
            <div class="meter" aria-hidden="true"><span data-slot="meter"></span></div>
            <p class="meter-label"><span data-slot="conf">0%</span> confidence · <span data-slot="urg">P2</span> · <span data-slot="mod"></span></p>
            <pre class="code-block mini" data-slot="json"></pre>
            <ol class="plan-list" data-slot="plan"></ol>
          </div>
        </div>
      </section>
      <section class="widget" data-widget="tail" aria-labelledby="tail-h">
        <h3 id="tail-h" class="widget-title"><span>Instrument B</span> Tail telemetry</h3>
        <p class="widget-lede">A simulated 200 Hz IMU trace. Adjust amplitude and frequency; Caudal classifies the carriage.</p>
        <svg class="tail-svg" viewBox="0 0 520 170" role="img" aria-label="Simulated tail swing trace"><line x1="0" y1="85" x2="520" y2="85" class="tail-axis"/><path class="tail-wave" d=""/></svg>
        <div class="slider-row"><label for="tail-amp">Amplitude <output data-slot="ampv"></output></label><input id="tail-amp" type="range" min="5" max="100" value="62"></div>
        <div class="slider-row"><label for="tail-freq">Frequency <output data-slot="freqv"></output></label><input id="tail-freq" type="range" min="1" max="12" step="0.5" value="5"></div>
        <p class="tail-class" role="status"><span class="tail-label" data-slot="class"></span><span data-slot="classnote"></span></p>
      </section>
    </div>
    ${disclosure('Calibration: the two-week cold start', `<p>Every animal arrives unlabelled. For the first fourteen days the Steward runs at Level 0, building an individual model from co-occurring signals: the bark that precedes the door, the tap that precedes the chew. The population model supplies priors; the individual model supplies truth. Calibration reports are visible to the operator and, on request, to the pet.</p>
    <pre class="code-block">calibration:
  principal: pr_5d2a
  window: 14d
  events_observed: 3,812
  intents_labelled_by_outcome: 1,947
  species_prior_weight: 0.31   # drops as individual evidence accrues
  status: ready_for_L1</pre>`)}`, { cls: 'spread--feature layout-report' });
}

/* ----------------------------------------------------------- ARCHITECTURE */
export function architecture() {
  const nodes = ARCH_NODES.map((n, i) => `<button type="button" class="arch-node${i === 0 ? ' is-active' : ''}" data-node="${n.id}" aria-pressed="${i === 0}"><small>${n.tier}</small><strong>${n.name}</strong></button>`).join('<span class="arch-link" aria-hidden="true">→</span>');
  return frame('spread-architecture', `
    ${title('Systems · Architecture', 'The architecture of a <em>Steward</em>', 'An edge sensor layer, a household hub, a policy shell and eight scoped Retainers: how one animal’s intentions become authorised actions.')}
    <div class="prose cols-2">
      <p class="lead">BOOP follows a layered, capability-secure design. The Sensorium (edge) emits typed events; the Cortex (hub) fuses them into an intent graph; the Steward (hub) applies the principal’s goals and decides; Retainers (hub and cloud) act through the Actuator Mesh (home), and every step is sealed into the Scent Ledger.</p>
      <p>Two properties matter more than any component. First, <strong>no ambient authority</strong>: a Retainer can only do what a scope token, issued by the Steward and minted from a boop-consented grant, permits, and tokens expire in seconds. Second, <strong>deterministic policy outside the model</strong>: the planner proposes, a small, auditable rule shell disposes. A planner may want a thousand dollars of salmon; the rule shell will not allow it.</p>
    </div>
    <section class="widget arch-widget" data-widget="architecture" aria-labelledby="arch-h">
      <h3 id="arch-h" class="widget-title"><span>Instrument C</span> The request path</h3>
      <div class="arch-flow" role="group" aria-label="Components">${nodes}</div>
      <div class="arch-detail" aria-live="polite">
        <div><p class="arch-tier" data-slot="tier"></p><h4 data-slot="name"></h4><p data-slot="text"></p><p class="arch-stack" data-slot="stack"></p></div>
        <div class="trace-panel"><div class="trace-head"><span>Trace one request</span><button type="button" class="press-tool-btn" data-slot="run">▶ Run trace</button></div><ol class="trace-log" data-slot="trace" aria-label="Trace output"></ol></div>
      </div>
    </section>
    <div class="two-col">
      <div>
        <h3 class="arch-section-heading">The default Retainers</h3>
        <dl class="roster">
          <div><dt>Provisioner</dt><dd>Treats, meals, restocking. Nutrition-aware.</dd></div>
          <div><dt>Egress</dt><dd>Doors, flaps, and outdoor access.</dd></div>
          <div><dt>Concierge</dt><dd>Vet, grooming, calendar, smart home.</dd></div>
          <div><dt>Playmaster</dt><dd>Laser, toys, and games with an end condition.</dd></div>
          <div><dt>Sentinel</dt><dd>Threat classes: mailman, vacuum, squirrel.</dd></div>
          <div><dt>Treasurer</dt><dd>Spend caps, velocity, allow-lists, receipts.</dd></div>
          <div><dt>Diplomat</dt><dd>Treaties with other Stewards in the household.</dd></div>
          <div><dt>Archivist</dt><dd>Memory, decay, and the audit chain.</dd></div>
        </dl>
      </div>
      <div class="table-wrap"><table class="spec-table compact">
        <caption>Reference stack</caption>
        <thead><tr><th scope="col">Layer</th><th scope="col">Technology</th></tr></thead>
        <tbody>
          <tr><th scope="row">Collar / PawPad</th><td>Rust (<code>no_std</code>), Cortex-M class MCU, BLE 5</td></tr>
          <tr><th scope="row">Hub runtime</th><td>Rust + WebAssembly decoders; SQLite</td></tr>
          <tr><th scope="row">Planning</th><td>Tool-calling LLM behind a deterministic policy shell</td></tr>
          <tr><th scope="row">Bus</th><td>MQTT 5 on the LAN; HTTPS egress only</td></tr>
          <tr><th scope="row">Tracing</th><td>OpenTelemetry-compatible spans per intent</td></tr>
          <tr><th scope="row">SDKs</th><td>TypeScript, Python, a CLI</td></tr>
        </tbody></table></div>
    </div>
    ${disclosure('The intent graph, as emitted', `<p>An intent is a typed node. Edges record which signals supported it and by how much; the Steward sees the graph, not just the winner, so that near-ties can be countered rather than guessed.</p>
    <pre class="code-block">{
  "principal": "pr_5d2a",
  "t": "2026-12-06T17:29:41.118Z",
  "intents": [
    { "type": "EGRESS_REQUEST", "p": 0.96,
      "evidence": [["vox:bark_burst_2", 0.52], ["caudal:wag_hi_wide", 0.31], ["gaze:door", 0.13]] },
    { "type": "ATTENTION_REQUEST", "p": 0.21, "evidence": [["vox:bark_burst_2", 0.21]] }
  ],
  "context": { "quiet_hours": false, "operator_home": true, "yard_ok": true }
}</pre>`)}`, { cls: 'spread--feature layout-essay' });
}

/* -------------------------------------------------------------- ACTUATORS */
export function actuators() {
  const rows = TOOLS.map((t) => `<tr><th scope="row"><code>${t.name}</code></th><td>${t.agent}</td><td><span class="pill">${t.scope}</span></td><td>${t.limit}</td><td>${t.note}</td></tr>`).join('');
  const items = SPEND_ITEMS.map((s, i) => `<button type="button" class="spend-item${i === 1 ? ' is-active' : ''}" data-item="${s.id}" aria-pressed="${i === 1}"><span>${s.label}</span><b>$${s.cost.toFixed(2)}</b></button>`).join('');
  return frame('spread-actuators', `
    ${title('Tools · Actuation', 'Tools, actuators and the <em>Treasurer</em>', 'Nine registered tools turn intents into effects in the physical and financial worlds, each with a scope, a limit and a receipt.')}
    <div class="prose cols-2">
      <p class="lead">An intent is only as useful as what happens next. The Actuator Mesh connects the Steward’s Retainers to the household: dispensers, doors, a laser, lighting and climate, delivery services, a veterinary scheduler, a calendar and, behind the strictest policy in the system, a payment instrument.</p>
      <p>Every tool is <strong>idempotent</strong>, scoped, and rate-limited, and returns a signed receipt that the Archivist chains into the audit ledger. Tools are registered in a typed catalogue; custom ones are added through the SDK. Nothing in the mesh is callable without a scope token minted for that tool, for that principal, in the last few seconds.</p>
    </div>
    <div class="table-wrap"><table class="spec-table tools-table"><caption>Tool registry (default catalogue)</caption>
      <thead><tr><th scope="col">Tool</th><th scope="col">Retainer</th><th scope="col">Min. level</th><th scope="col">Limit</th><th scope="col">Notes</th></tr></thead><tbody>${rows}</tbody></table></div>
    <section class="widget" data-widget="spend" aria-labelledby="spend-h">
      <h3 id="spend-h" class="widget-title"><span>Instrument D</span> The Spend Governor</h3>
      <p class="widget-lede">The Treasurer never spends the operator’s money; it spends a governed, operator-funded virtual card. Set a daily cap, choose a purchase, and see how policy resolves it.</p>
      <div class="spend-grid">
        <div>
          <div class="slider-row"><label for="spend-cap">Daily cap <output data-slot="capv"></output></label><input id="spend-cap" type="range" min="25" max="400" step="5" value="200"></div>
          <div class="slider-row"><label for="spend-spent">Already spent today <output data-slot="spentv"></output></label><input id="spend-spent" type="range" min="0" max="400" step="5" value="75"></div>
          <div class="spend-items" role="group" aria-label="Pending purchase">${items}</div>
        </div>
        <div class="spend-out" aria-live="polite"><p class="decision" data-slot="decision"></p><ul class="rules" data-slot="rules"></ul><div class="spend-bar" aria-hidden="true"><span data-slot="bar-spent"></span><span data-slot="bar-new"></span><i data-slot="bar-cap"></i></div><p class="spend-foot" data-slot="foot"></p></div>
      </div>
    </section>
    ${disclosure('Why the laser is Class 1', `<p>The Playmaster’s laser tool is mechanically limited to Class 1 output, enforced in firmware rather than software, with an eye-height exclusion zone derived from the PawPad’s position estimate. Sessions are bounded to six minutes and <em>must end with a physical reward</em>. This last rule is the Steward’s, not ours: an earlier build tried to omit it and was overruled in review by three separate dogs.</p>`)}`, { cls: 'spread--feature layout-report' });
}

/* ----------------------------------------------------------------- MEMORY */
export function memory() {
  const rows = MEMORIES.map((m) => `<li class="mem-row" data-mem="${m.id}"><div class="mem-meta"><span class="pill">${m.kind}</span><span class="mem-tag">${m.tag}</span></div><p>${m.text}</p><div class="mem-bar" aria-hidden="true"><span></span></div><output class="mem-w"></output></li>`).join('');
  return frame('spread-memory', `
    ${title('Memory · The Scent Ledger', 'The <em>Scent Ledger</em>', 'Episodic, semantic and procedural memory, with an explicit half-life, and an audit trail for everything the Steward ever did on a pet’s behalf.')}
    <div class="feature-essay">
      <div class="prose">
        <p class="lead">A Steward without memory is a feeder with a longer startup. The Scent Ledger gives each principal three kinds of recall, and gives each memory a <strong>decay constant</strong>, so that the household’s routines persist while a grievance from last March gradually loses its resolution.</p>
        <p><strong>Episodic memory</strong> stores events with context: the vacuum event, the late operator, the sunbeam. <strong>Semantic memory</strong> stores facts distilled from many episodes: where the good treats live, when the mailman arrives. <strong>Procedural memory</strong> stores sequences that work: the opening routine for the cupboard, sit, look, tap, look again.</p>
        <p>Decay is not a deletion policy, it is a salience policy. A memory’s weight follows <code>w(t) = w₀ · e<sup>−t/τ</sup></code>, with τ tuned by class. High-consequence episodes (a fall, a fright) are given a long τ; routine ones a short one. The principal may mark any memory as protected, and any memory as <em>grudge</em>, which pins its weight.</p>
      </div>
      <section class="widget" data-widget="memory" aria-labelledby="mem-h">
        <h3 id="mem-h" class="widget-title"><span>Instrument E</span> Decay explorer</h3>
        <div class="slider-row"><label for="mem-days">Days since recorded <output data-slot="daysv"></output></label><input id="mem-days" type="range" min="0" max="730" step="5" value="120"></div>
        <ul class="mem-list">${rows}</ul>
        <div class="grudge"><label class="toggle"><input type="checkbox" data-slot="grudge"> Pin the vacuum event as a <em>grudge</em></label><p class="grudge-note" data-slot="grudgenote"></p></div>
      </section>
    </div>
    ${disclosure('Retention and privacy defaults', `<ul class="plain-list"><li>Ledger encrypted to the principal’s nose-print key; the operator holds a recovery escrow, released only for safety events.</li><li>Raw audio and video are never stored; features only.</li><li>Memories tagged <code>private</code> (for example, undisclosed caches) are excluded from operator exports by default.</li><li>The operator may erase a principal’s entire ledger, which produces a final entry, <code>ledger.erased</code>, and no others.</li></ul>`)}`, { cls: 'spread--feature layout-essay' });
}

/* ---------------------------------------------------------------- CONSENT */
export function consent() {
  const lv = LEVELS.map((l, i) => `<button type="button" role="tab" class="level-btn${i === 2 ? ' is-active' : ''}" data-level="${l.id}" aria-selected="${i === 2}"><b>${l.id}</b><span>${l.name}</span></button>`).join('');
  return frame('spread-consent', `
    ${title('Governance · Safety', 'Consent, autonomy &amp; the <em>operator of last resort</em>', 'A permissions model where the animal is the principal, the human is the escalation path, and a nose is the signature.')}
    <div class="prose cols-2">
      <p class="lead">Most agent platforms ask who the <em>user</em> is and then treat everyone else as an exception. BOOP’s governance starts from the principal–operator model: the pet owns the goals, the human owns the liability, and the policy shell mediates between them.</p>
      <p>Every grant of authority is made with a boop at the <strong>BoopGate</strong>, a 38-point rhinarium match with a liveness check, and recorded as a signed scope. Authority is arranged in five <strong>autonomy levels</strong>. Higher levels require more consent and expose more recourse: at Level 3 and above the operator receives a veto window during which any commitment can be stopped.</p>
      <p>The system carries three standing guarantees: <strong>consent before capability</strong> (no scope without a boop), <strong>recourse before commitment</strong> (a veto window precedes spend), and <strong>record after action</strong> (every effect is a receipt in a hash-chained ledger).</p>
    </div>
    <div class="widget-pair">
      <section class="widget" data-widget="levels" aria-labelledby="lvl-h">
        <h3 id="lvl-h" class="widget-title"><span>Instrument F</span> Autonomy ladder</h3>
        <div class="tabs level-tabs" role="tablist" aria-label="Autonomy levels">${lv}</div>
        <div class="level-out" aria-live="polite"><p class="level-sentence" data-slot="sentence"></p><ul class="plain-list" data-slot="can"></ul><p class="level-needs"><b>Requires:</b> <span data-slot="needs"></span></p></div>
      </section>
      <section class="widget" data-widget="boop" aria-labelledby="boop-h">
        <h3 id="boop-h" class="widget-title"><span>Instrument G</span> BoopGate</h3>
        <p class="widget-lede">A Level 3 request is waiting: <code>payments:charge</code>, groceries, $58.99. Press the pad to present a nose.</p>
        <button type="button" class="boop-pad" aria-describedby="boop-status"><span class="pad-ring" aria-hidden="true"></span><span class="pad-label">Present nose</span></button>
        <ol class="boop-steps" id="boop-status" aria-live="polite">
          <li data-step="1">Request presented</li><li data-step="2">Liveness check (airflow, moisture)</li><li data-step="3">Rhinarium match, 38 points</li><li data-step="4">Scope sealed · receipt appended</li>
        </ol>
        <p class="boop-result" data-slot="result" role="status"></p>
      </section>
    </div>
    <section class="widget audit-widget" data-widget="audit" aria-labelledby="audit-h">
      <h3 id="audit-h" class="widget-title"><span>Instrument H</span> Audit ledger <span class="live-dot" aria-hidden="true"></span><span class="live-label">live tail</span></h3>
      <ol class="audit-log" data-slot="log" aria-label="Recent audit entries"></ol>
    </section>
    ${disclosure('Safety events bypass autonomy levels', `<p>Some situations are not negotiable: a pet in distress, a door open overnight, a fall detected by the Caudal IMU. Safety events bypass autonomy levels and are routed to the operator immediately with a veterinarian-reviewed runbook. The Steward may escalate over the principal’s objection. This is the only case in which the operator’s authority outranks the principal’s, and the event is recorded as such.</p>`)}`, { cls: 'spread--feature layout-report' });
}

/* -------------------------------------------------------------------- SDK */
export function sdk() {
  const tabs = Object.entries(SDK_SNIPPETS).map(([k, v], i) => `<button type="button" role="tab" class="tab-btn${i === 0 ? ' is-active' : ''}" data-snippet="${k}" aria-selected="${i === 0}">${v.label}</button>`).join('');
  return frame('spread-sdk', `
    ${title('Reference · Developers', 'Developer <em>reference</em>', 'Register a principal, grant a scope, write a Retainer: the SDK in TypeScript, Python, a CLI, and a plain HTTP API.')}
    <div class="two-col two-col-wide">
      <div class="prose">
        <p class="lead">The SDK is organised around the same three nouns as the platform: <strong>principals</strong> (the animals), <strong>scopes</strong> (what they have allowed) and <strong>Retainers</strong> (who may act). The first operation is always consent.</p>
        <p>Events are delivered as typed intents with their evidence attached. Handlers may <code>approve()</code>, <code>counter()</code> or <code>defer()</code> on the Steward’s behalf only when running as a Retainer with the right scope; otherwise they observe. Custom Retainers are first-class, with their own scopes and receipts.</p>
        <div class="install"><span>Install</span><code>npm i @boop/sdk</code><code>pip install boop-sdk</code></div>
        <h3 class="arch-section-heading">API surface</h3>
        <dl class="roster api-roster">
          <div><dt><code>principals.register</code></dt><dd>Enroll an animal; requires a boop.</dd></div>
          <div><dt><code>principal.grant</code></dt><dd>Add a scope; mints a signed grant.</dd></div>
          <div><dt><code>intents.simulate</code></dt><dd>Replay signals, observe the plan.</dd></div>
          <div><dt><code>audit.tail</code></dt><dd>Stream receipts as they chain.</dd></div>
          <div><dt><code>consent.revoke</code></dt><dd>Requires a nose-print countersign.</dd></div>
        </dl>
      </div>
      <section class="widget code-widget" data-widget="sdk" aria-labelledby="sdk-h">
        <h3 id="sdk-h" class="widget-title"><span>Listing</span> <span data-slot="file">steward.ts</span></h3>
        <div class="tabs" role="tablist" aria-label="Language">${tabs}</div>
        <div class="code-frame"><button type="button" class="copy-btn" data-slot="copy">Copy</button><pre class="code-block" tabindex="0"><code data-slot="code"></code></pre></div>
      </section>
    </div>`, { cls: 'spread--feature layout-report' });
}

/* ------------------------------------------------------------- BENCHMARKS */
export function benchmarks() {
  const bars = BENCH_ACCURACY.map((b) => `<li class="bar-row${b.flag ? ' is-flagged' : ''}"><span class="bar-label">${b.label}</span><span class="bar-track"><i style="--v:${b.value}"></i></span><b class="bar-val">${b.value.toFixed(1)}${b.flag ? '†' : ''}</b><span class="bar-note">${b.note}</span></li>`).join('');
  const m = BENCH_METRICS.map((x) => `<div class="metric"><dt>${x.k}</dt><dd>${x.v}</dd><small>${x.d}</small></div>`).join('');
  return frame('spread-benchmarks', `
    ${title('Evidence · Evaluation', 'PawBench-12: the <em>benchmarks</em>', 'Twelve evaluations of decoding, actuation and governance, with the methodology and the exclusions stated in full.')}
    <div class="prose cols-2">
      <p class="lead">PawBench-12 is the Working Group’s public evaluation suite. It runs against recorded and live sessions across six species, and reports intent-decoding accuracy, actuation latency and governance outcomes. Results below are for BOOP 4.2 on reference hardware, <em>n</em> = 214 principals, three months.</p>
      <p>Two exclusions are worth stating. Subjects may decline a session and cats exercised that right in 31% of cases; declined sessions are excluded rather than imputed. The parrot headline figure is shown for completeness but is not comparable: the subject repeated each test label as it was presented, which is a form of leakage.</p>
    </div>
    <div class="bench-grid">
      <figure class="bench-chart"><figcaption><h3 class="arch-section-heading">Intent-decoding accuracy by species (%)</h3></figcaption>
        <ol class="bars" aria-label="Accuracy by species">${bars}</ol></figure>
      <div><h3 class="arch-section-heading">Operational metrics</h3><dl class="metrics-grid">${m}</dl></div>
    </div>
    ${disclosure('Methodology', `<ul class="plain-list"><li><b>Scoring.</b> A decoded intent is correct if the principal’s subsequent behaviour, the effect of the action, and a blinded annotator agree. Ties are scored half.</li><li><b>Latency.</b> Measured from the first PawPad contact to actuator acknowledgement on the home LAN.</li><li><b>Spend.</b> Unauthorised spend is any charge above a granted cap, at any velocity. Pesto’s salmon (<a href="#spread-dispatches">see Dispatches</a>) was within the then-policy and is not counted, which is why velocity limits exist.</li><li><b>Reproducibility.</b> The harness, scoring scripts and per-species confusion matrices are published with each release.</li></ul>`)}`, { cls: 'spread--feature layout-report' });
}

/* ------------------------------------------------------------------ CASES */
export function cases() {
  const tabs = CASES.map((c, i) => `<button type="button" role="tab" class="case-tab${i === 0 ? ' is-active' : ''}" data-case="${c.id}" aria-selected="${i === 0}"><strong>${c.name}</strong><small>${c.species}</small></button>`).join('');
  return frame('spread-cases', `
    ${title('Field reports', 'Field <em>reports</em>', 'Five principals, five households and what each one did with an agent of its own.')}
    <section class="case-widget" data-widget="cases">
      <div class="case-tabs" role="tablist" aria-label="Case studies">${tabs}</div>
      <article class="case-body" aria-live="polite">
        <div class="case-plate"><svg viewBox="0 0 240 240" class="case-svg" role="img" aria-label="Level badge"><circle cx="120" cy="120" r="104" class="cs-ring"/><circle cx="120" cy="120" r="84" class="cs-ring2"/><g class="paw"><ellipse cx="120" cy="150" rx="40" ry="32"/><ellipse cx="72" cy="112" rx="14" ry="19" transform="rotate(-20 72 112)"/><ellipse cx="100" cy="86" rx="14" ry="20" transform="rotate(-6 100 86)"/><ellipse cx="140" cy="86" rx="14" ry="20" transform="rotate(6 140 86)"/><ellipse cx="168" cy="112" rx="14" ry="19" transform="rotate(20 168 112)"/></g><text x="120" y="226" text-anchor="middle" class="cs-level" data-slot="level">L3</text></svg></div>
        <div class="case-copy"><p class="kicker" data-slot="species"></p><h3 data-slot="name"></h3><p class="case-headline" data-slot="headline"></p><p data-slot="body"></p></div>
        <dl class="case-metrics" data-slot="metrics"></dl>
        <ol class="case-timeline" data-slot="timeline"></ol>
      </article>
    </section>`, { cls: 'spread--feature layout-essay' });
}

/* ----------------------------------------------------------------- PLANS */
export function plans() {
  const voices = VOICES.map((v) => `<figure class="voice"><blockquote>“${esc(v.quote)}”</blockquote><figcaption><strong>${esc(v.who)}</strong><span>${esc(v.role)}</span></figcaption></figure>`).join('');
  const cards = PLANS.map((p) => `<article class="plan${p.featured ? ' is-featured' : ''}" data-plan="${p.id}"><p class="plan-tag">${p.tag}</p><h3>${p.name}</h3><p class="plan-price"><b data-monthly="${p.price}" data-annual="${p.annual}">${p.price === null ? 'Custom' : p.price === 0 ? 'Free' : '$' + p.price}</b>${p.price ? '<small>/ month</small>' : ''}</p><ul>${p.features.map((f) => `<li>${f}</li>`).join('')}</ul><a class="plan-cta" href="#spread-dispatches">${p.cta} <span aria-hidden="true">↗</span></a></article>`).join('');
  return frame('spread-plans', `
    ${title('Voices & plans', 'Voices &amp; <em>plans</em>', 'What principals and operators say, and the four ways to enroll.')}
    <div class="voices">${voices}</div>
    <section data-widget="plans" class="plans-widget" aria-labelledby="plans-h">
      <div class="plans-head"><h3 id="plans-h" class="arch-section-heading">Plans</h3>
        <div class="seg" role="group" aria-label="Billing period"><button type="button" class="seg-btn is-active" data-billing="monthly" aria-pressed="true">Monthly</button><button type="button" class="seg-btn" data-billing="annual" aria-pressed="false">Annual <small>(save ~18%)</small></button></div></div>
      <div class="plan-grid">${cards}</div>
      <p class="plan-foot">All plans include the Principal–Operator model, BoopGate, and the full audit ledger. Treat budgets are separate from Treasurer caps and are never merged.</p>
    </section>`, { cls: 'spread--feature layout-opener' });
}

/* ------------------------------------------------------------- DISPATCHES */
export function dispatches() {
  const cl = CHANGELOG.map((c) => `<li class="rel"><div class="rel-head"><b>${c.v}</b><span>“${c.name}”</span><time datetime="${c.date}">${c.date}</time>${c.tag ? `<span class="pill">${c.tag}</span>` : ''}</div><ul class="plain-list">${c.items.map((i) => `<li>${i}</li>`).join('')}</ul></li>`).join('');
  const rm = ROADMAP.map((r) => `<li><span class="pill">${r.q}</span><div><strong>${r.t}</strong><p>${r.d}</p></div></li>`).join('');
  const pm = POSTMORTEM.sections.map(([h, t]) => `<section><h4>${h}</h4><p>${t}</p></section>`).join('');
  return frame('spread-dispatches', `
    ${title('Dispatches', 'Dispatches: <em>changelog</em> &amp; postmortem', 'Release notes, the road ahead, and a blameless review of 40 pounds of fish.')}
    <div class="dispatch-grid">
      <div><h3 class="arch-section-heading">Changelog</h3><ol class="changelog">${cl}</ol></div>
      <div>
        <h3 class="arch-section-heading">Roadmap</h3><ul class="roadmap">${rm}</ul>
        <div class="status-card"><p class="status-line"><span class="live-dot" aria-hidden="true"></span> All systems operating normally</p><dl><div><dt>Hub uptime (90 d)</dt><dd>99.97%</dd></div><div><dt>Open safety events</dt><dd>0</dd></div><div><dt>Naps interrupted today</dt><dd>0</dd></div></dl></div>
      </div>
    </div>
    <article class="postmortem" id="postmortem">
      <header><p class="kicker">Postmortem</p><h3>${POSTMORTEM.title}</h3><p class="pm-meta">${POSTMORTEM.meta}</p></header>
      <div class="pm-body">${pm}</div>
    </article>`, { cls: 'spread--feature layout-report' });
}

/* ------------------------------------------------------------ FIELD GUIDE */
export function fieldGuide() {
  const faq = FAQ.map((f) => `<details class="faq"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');
  const gl = GLOSSARY.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
  return frame('spread-field-guide', `
    ${title('Field guide', 'Field guide: <em>questions</em> &amp; terms', 'The questions operators ask most, and the vocabulary of a platform whose principal does not read.')}
    <div class="guide-grid">
      <div><h3 class="arch-section-heading">Frequently asked</h3><div class="faq-list">${faq}</div></div>
      <div><h3 class="arch-section-heading">Glossary</h3><dl class="glossary">${gl}</dl></div>
    </div>
    <div class="colophon">
      <p><strong>Colophon.</strong> THE BOOP REVIEW is typeset in Fraunces, Newsreader, Barlow Condensed, Space Grotesk and IBM Plex Mono. All plates are drawn in SVG and CSS; no animals were rendered in the making of this issue. Page-turning reader, theme stocks and layout system adapted from the MIT-licensed <em>ussysite6</em>.</p>
      <p class="closing-credit">The pet is the principal. <em>Boop.</em></p>
    </div>`, { cls: 'spread--feature layout-essay spread--closing' });
}

export const ALL_SPREADS = [cover, contents, purpose, senses, architecture, actuators, memory, consent, sdk, benchmarks, cases, plans, dispatches, fieldGuide];
