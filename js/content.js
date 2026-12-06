/**
 * THE BOOP REVIEW — editorial source of truth.
 * All copy for the repeated, data-driven structures lives here; spreads.js
 * lays it out and widgets.js makes it move.
 */

export const PUBLICATION = {
  title: 'THE BOOP REVIEW',
  short: 'Bp.',
  subtitle: 'A quarterly of principal-directed autonomy for non-human operators',
  issue: 'Vol. 3 · No. 4',
  date: 'Winter 2026',
  theme: 'The Principal Issue',
  publisher: 'The BOOP Working Group',
  editor: 'The Editorial Desk',
  platform: 'BOOP',
  platformExpansion: 'Behavioral Orchestration & Operations Platform',
  release: 'BOOP 4.2 “Lagotto”'
};

export const SPREADS = [
  { id: 'issue-cover', label: 'Cover', kw: 'cover masthead plate paw' },
  { id: 'toc-spread', label: 'Contents & Editor’s Letter', kw: 'contents letter editor' },
  { id: 'spread-purpose', label: 'The Principal Problem', kw: 'purpose why principal operator what for' },
  { id: 'spread-senses', label: 'Sensorium: How a Pet Speaks to a System', kw: 'input modalities paw tap bark meow purr tail telemetry scent boop decoder intent' },
  { id: 'spread-architecture', label: 'Architecture of a Steward', kw: 'architecture sub-agents orchestration stack edge hub cloud planner protocol' },
  { id: 'spread-actuators', label: 'Tools, Actuators & the Treasurer', kw: 'tools actuators treat dispenser door laser delivery vet calendar smart home credit card spend cap' },
  { id: 'spread-memory', label: 'The Scent Ledger', kw: 'memory episodic semantic procedural decay grudge' },
  { id: 'spread-consent', label: 'Consent, Autonomy & Audit', kw: 'consent governance permissions autonomy audit log boop operator safety veto' },
  { id: 'spread-sdk', label: 'Developer Reference', kw: 'sdk api typescript python cli code snippets' },
  { id: 'spread-benchmarks', label: 'PawBench-12: Benchmarks', kw: 'benchmarks accuracy latency evaluation methodology' },
  { id: 'spread-cases', label: 'Field Reports', kw: 'case studies dog cat parrot hamster fish biscuit mochi' },
  { id: 'spread-plans', label: 'Voices & Plans', kw: 'testimonials pricing tiers plans kibble companion apex sanctuary' },
  { id: 'spread-dispatches', label: 'Dispatches: Changelog & Postmortem', kw: 'changelog release notes incident postmortem roadmap status' },
  { id: 'spread-field-guide', label: 'Field Guide: FAQ & Glossary', kw: 'faq glossary colophon questions' }
];
export const SPREAD_INDEX = SPREADS;
export const folioNo = (id) => String(SPREADS.findIndex((s) => s.id === id) + 1).padStart(2, '0');

/* ---------- Cover plate hotspots (angles in degrees, radius ring) ---------- */
export const COVER_NODES = [
  { n: 1, ring: 1, angle: -90, id: 'steward', name: 'Steward', href: '#spread-architecture', line: 'The pet’s root agent. One per principal. It holds the goals, the grudges and the keys.' },
  { n: 2, ring: 2, angle: -150, id: 'pawpad', name: 'PawPad', href: '#spread-senses', line: 'A capacitive tap surface at 240 Hz. Two taps is a question; three is a demand.' },
  { n: 3, ring: 2, angle: -112, id: 'vox', name: 'Vox', href: '#spread-senses', line: 'Species-specific vocal intent decoding: bark, meow, purr, chirp, squeak, and the occasional sigh.' },
  { n: 4, ring: 2, angle: -68, id: 'caudal', name: 'Caudal', href: '#spread-senses', line: 'Tail telemetry from a six-axis IMU at 200 Hz. Amplitude is urgency. Frequency is mood.' },
  { n: 5, ring: 2, angle: -30, id: 'olfactory', name: 'Olfactory Bus', href: '#spread-senses', line: 'Sniff events, with duration, depth and bearing, published as first-class signals.' },
  { n: 6, ring: 3, angle: 20, id: 'treasurer', name: 'Treasurer', href: '#spread-actuators', line: 'A governed virtual card with merchant allow-lists, velocity limits and hard daily caps.' },
  { n: 7, ring: 3, angle: 62, id: 'egress', name: 'Egress', href: '#spread-actuators', line: 'Door actuation, flap policy, and the outdoor-access schedule the pet actually wants.' },
  { n: 8, ring: 3, angle: 118, id: 'provisioner', name: 'Provisioner', href: '#spread-actuators', line: 'Treat dispensing, meal portioning, and food delivery within the nutrition envelope.' },
  { n: 9, ring: 3, angle: 160, id: 'boopgate', name: 'BoopGate', href: '#spread-consent', line: 'Nose-print consent. Nothing above Level 1 happens without a boop.' }
];

export const COVER_STORIES = [
  { href: '#spread-purpose', kicker: 'Cover story', title: 'The pet is the principal', dek: 'Why we inverted the oldest relationship in software.' },
  { href: '#spread-senses', kicker: 'Interfaces', title: 'Decoding the meow', dek: 'Five modalities, one intent graph.' },
  { href: '#spread-consent', kicker: 'Governance', title: 'Operator of last resort', dek: 'What the human is still for.' },
  { href: '#spread-dispatches', kicker: 'Postmortem', title: 'The unscheduled salmon', dek: 'A blameless review of 40 pounds of fish.' }
];

/* ---------- Spread 4: intent decoder ---------- */
export const SPECIES = {
  dog: {
    label: 'Dog', icon: 'D',
    signals: [
      { id: 'bark-2-door', label: 'Two short barks · facing door', modality: 'Vox + Caudal + PawPad', confidence: 0.96, urgency: 'P2', intent: 'EGRESS_REQUEST', slots: { destination: 'yard', duration_min: 15 }, plan: ['Steward verifies no active Quiet Hours', 'Egress checks flap policy and yard sensor', 'Door actuator opens for 90 s', 'Archivist logs “yard, accepted”'] },
      { id: 'tap-3-treat', label: 'Three taps · PawPad zone C', modality: 'PawPad', confidence: 0.99, urgency: 'P3', intent: 'PROVISION_TREAT', slots: { item: 'dental_chew', quantity: 1 }, plan: ['Steward checks daily treat budget (3 of 5 used)', 'Provisioner dispenses one dental chew', 'Treasurer: no spend required', 'Archivist records the negotiation'] },
      { id: 'sniff-long-mail', label: 'Extended sniff · bearing 212° · then growl', modality: 'Olfactory Bus + Vox', confidence: 0.88, urgency: 'P1', intent: 'THREAT_ASSESSMENT', slots: { class: 'mailman', hostility: 'moderate' }, plan: ['Sentinel cross-references delivery calendar', 'Smart-home blinds close to 40%', 'Operator notified at low priority', 'Mailman Event mitigation policy engaged'] },
      { id: 'sigh-floor', label: 'Long sigh · lateral recumbent', modality: 'Vox + Caudal', confidence: 0.81, urgency: 'P5', intent: 'DEFER_ALL', slots: { reason: 'content', until: 'unspecified' }, plan: ['Steward enters Quiet Hours', 'Notifications held for 3 h', 'No action is taken (a valid outcome)'] }
    ]
  },
  cat: {
    label: 'Cat', icon: 'C',
    signals: [
      { id: 'meow-3-kitchen', label: 'Three rising meows · kitchen', modality: 'Vox + Caudal', confidence: 0.91, urgency: 'P2', intent: 'PROVISION_MEAL', slots: { schedule: 'now', portion_g: 42 }, plan: ['Steward compares against the 06:00 / 18:00 feeding contract', 'Diplomat flags a request 41 minutes early and applies a counter-offer', 'Provisioner dispenses a half portion', 'Archivist logs “partial settlement”'] },
      { id: 'purr-lap', label: 'Sustained purr · 25 Hz · lap contact', modality: 'Vox + PawPad (lap mat)', confidence: 0.79, urgency: 'P5', intent: 'HOLD_STATE', slots: { duration: 'indefinite', priority: 'blocking' }, plan: ['Steward raises “Lap Lock”', 'Calendar defers the operator’s 15:00 call', 'Smart-home dims light to 30%', 'Operator receives a courteous inability notice'] },
      { id: 'stare-edge', label: 'Fixed stare · desk edge · paw extended', modality: 'Caudal + Olfactory Bus', confidence: 0.84, urgency: 'P2', intent: 'GRAVITY_EXPERIMENT', slots: { object: 'mug', trials: 1 }, plan: ['Sentinel classifies as non-destructive if mug is empty', 'Treasurer pre-authorizes replacement cost ($12 cap)', 'Experiment proceeds', 'Archivist records the result as “confirmed again”'] },
      { id: 'boop-door', label: 'Nose-boop · bathroom door · repeated', modality: 'BoopGate + PawPad', confidence: 0.93, urgency: 'P3', intent: 'EGRESS_REQUEST', slots: { destination: 'bathroom_interior', purpose: 'inspection' }, plan: ['Egress confirms door is latch-free', 'Actuator opens for 20 s', 'Steward starts a 6-minute supervision timer', 'Archivist notes “inspected; found acceptable”'] }
    ]
  },
  parrot: {
    label: 'Parrot', icon: 'P',
    signals: [
      { id: 'chirp-hello', label: 'Whistle-whistle-“hello?”', modality: 'Vox', confidence: 0.72, urgency: 'P4', intent: 'ATTENTION_REQUEST', slots: { target: 'operator', channel: 'voice' }, plan: ['Mimicry Provenance check: is this phrase original? (no)', 'Steward demotes confidence by 0.18', 'Concierge rings the operator’s speaker once', 'Archivist logs “phrase borrowed”'] },
      { id: 'cracker-order', label: 'Phrase: “order crackers”', modality: 'Vox', confidence: 0.38, urgency: 'P3', intent: 'UNVERIFIED_PURCHASE', slots: { merchant_class: 'grocery', basket: ['crackers'] }, plan: ['Mimicry Provenance: phrase matches operator speech 14 min ago', 'Treasurer holds the purchase', 'BoopGate requests physical confirmation', 'No boop received; order expires'] }
    ]
  },
  hamster: {
    label: 'Hamster', icon: 'H',
    signals: [
      { id: 'wheel-burst', label: 'Wheel burst · 3.1 km/night trend', modality: 'Wheel telemetry', confidence: 0.9, urgency: 'P4', intent: 'WELLNESS_SIGNAL', slots: { activity: 'high', distance_km: 4.2 }, plan: ['Steward marks the day as “very productive”', 'Provisioner schedules an extra seed ration', 'Concierge books nothing', 'Archivist updates the weekly trend'] },
      { id: 'pouch-cache', label: 'Pouch-fill · tunnel 3 · repeated', modality: 'Burrow mat + Olfactory Bus', confidence: 0.86, urgency: 'P4', intent: 'STORAGE_PLANNING', slots: { location: 'tunnel_3', capacity: '86%' }, plan: ['Steward registers a food cache', 'Provisioner will not top up tunnel 3', 'Operator is not informed (principal’s privacy)', 'Archivist seals the entry'] }
    ]
  },
  fish: {
    label: 'Fish (quorum)', icon: 'F',
    signals: [
      { id: 'quorum-left', label: '6 of 9 fish · left glass · 30 s', modality: 'Vision quorum (tank cam)', confidence: 0.77, urgency: 'P3', intent: 'FEED_REQUEST', slots: { schedule: 'now', form: 'flake' }, plan: ['Steward waits for a 5-of-9 stable quorum (met)', 'Provisioner doses flake, 0.4 g', 'Lighting shifts to 70% to reduce overfeeding behaviour', 'Archivist logs “consensus reached”'] }
    ]
  }
};

/* ---------- Spread 5: architecture nodes ---------- */
export const ARCH_NODES = [
  { id: 'sense', name: 'Sensorium', tier: 'Edge', text: 'Five input modalities are sampled on the collar, the PawPad and the home hub, time-aligned to within 4 ms, then published as typed events. Raw audio never leaves the device; only features do.', stack: 'Rust · no_std on the collar · WebAssembly decoders' },
  { id: 'cortex', name: 'Cortex', tier: 'Hub', text: 'Fuses events from every modality into an Intent Graph: nodes are candidate intents, edges are supporting evidence, weights are calibrated per animal after a two-week cold start.', stack: 'Per-species encoder (22 M parameters) · calibrated per individual' },
  { id: 'steward', name: 'Steward', tier: 'Hub', text: 'The pet’s root agent. It holds the pet’s goals, preferences, standing orders and grudges, and decides which Retainer, if any, should act. It is the only component that may speak with the pet’s authority.', stack: 'Planner with tool calling · deterministic policy shell' },
  { id: 'retainers', name: 'Retainers', tier: 'Hub / Cloud', text: 'Specialist sub-agents: Provisioner, Egress, Concierge, Playmaster, Sentinel, Treasurer, Diplomat and Archivist. Each has its own narrow scope, budget and failure mode, and none can call another without the Steward’s signature.', stack: '8 default Retainers · custom Retainers via SDK' },
  { id: 'mesh', name: 'Actuator Mesh', tier: 'Home', text: 'Tool adapters for dispensers, door actuators, a class-1 laser pointer, smart-home systems, delivery providers, scheduling and payments. Every call carries a scope token and returns a signed receipt.', stack: 'MQTT 5 on the LAN · HTTPS egress · idempotent by design' },
  { id: 'ledger', name: 'Scent Ledger', tier: 'Hub / Cloud', text: 'Episodic, semantic and procedural memory with explicit decay, plus an append-only, hash-chained audit trail. The ledger is encrypted to the pet’s nose-print key.', stack: 'SQLite on the hub · object store for archives' }
];

export const TRACE_STEPS = [
  { node: 'sense', t: '00:00.000', text: 'PawPad zone C: three taps, 41 ms apart' },
  { node: 'cortex', t: '00:00.018', text: 'Intent Graph: PROVISION_TREAT (0.99), runner-up ATTENTION_REQUEST (0.40)' },
  { node: 'steward', t: '00:00.026', text: 'Policy check: treat budget 3/5, no Quiet Hours, standing order #14 applies' },
  { node: 'retainers', t: '00:00.031', text: 'Provisioner granted scope treats:dispense (ttl 8 s)' },
  { node: 'mesh', t: '00:00.240', text: 'Dispenser 2 actuated, 1 × dental chew released' },
  { node: 'ledger', t: '00:00.262', text: 'Receipt a91c…7e2d appended to audit chain, block 88,114' }
];

/* ---------- Spread 6: tools ---------- */
export const TOOLS = [
  { name: 'treats.dispense', agent: 'Provisioner', scope: 'L1', limit: '5 / day, 1 / 20 min', note: 'Weight-aware. Refuses on the third consecutive “new” sit.' },
  { name: 'meals.portion', agent: 'Provisioner', scope: 'L2', limit: 'Contract-bound', note: 'Reads the vet-approved nutrition envelope; negotiates timing only.' },
  { name: 'door.actuate', agent: 'Egress', scope: 'L2', limit: '90 s window · yard only', note: 'Works with latch-free flaps; microchip-aware.' },
  { name: 'play.laser', agent: 'Playmaster', scope: 'L1', limit: 'Class 1 · 6 min · never at eye height', note: 'Always ends with a physical treat. The Steward insists.' },
  { name: 'delivery.order', agent: 'Provisioner + Treasurer', scope: 'L3', limit: 'Cap-bound · restock only', note: 'Allow-listed merchant classes; substitution rules enforced.' },
  { name: 'vet.schedule', agent: 'Concierge', scope: 'L3', limit: 'Annual · reminder-driven', note: 'Books after boop consent; the pet may decline a slot twice.' },
  { name: 'calendar.sync', agent: 'Concierge', scope: 'L2', limit: 'Read operator calendar', note: 'Used to find walks, and to schedule absences the pet can plan around.' },
  { name: 'home.control', agent: 'Concierge', scope: 'L2', limit: 'Lights, blinds, thermostat', note: 'Includes the Sunbeam Tracker: blinds and rooms follow the sun.' },
  { name: 'payments.charge', agent: 'Treasurer', scope: 'L3', limit: 'Operator-funded virtual card', note: 'Daily cap, velocity limits, merchant allow-list, 90 s operator veto.' }
];

export const SPEND_ITEMS = [
  { id: 'chew', label: 'Dental chews, 30 ct', cost: 12.5, cls: 'pet_supplies' },
  { id: 'salmon', label: 'Wild salmon, 5 lb', cost: 58.99, cls: 'grocery' },
  { id: 'bed', label: 'Orthopaedic bed, large', cost: 129, cls: 'pet_supplies' },
  { id: 'vet', label: 'Dental cleaning deposit', cost: 240, cls: 'veterinary' },
  { id: 'drone', label: 'Squirrel deterrent drone', cost: 349, cls: 'electronics' }
];

/* ---------- Spread 7: memory ---------- */
export const MEMORIES = [
  { id: 'm1', kind: 'Episodic', text: 'The vacuum event, 14 March: loud, unannounced, rolled toward me.', tau: 400, base: 1.0, tag: 'hostile' },
  { id: 'm2', kind: 'Semantic', text: 'Cupboard under the sink contains the bag with the good treats.', tau: 900, base: 0.95, tag: 'valuable' },
  { id: 'm3', kind: 'Procedural', text: 'Opening sequence: sit, look, tap, look again, tap twice.', tau: 1600, base: 0.9, tag: 'durable' },
  { id: 'm4', kind: 'Episodic', text: 'The operator was late on Tuesday and apologised with cheese.', tau: 90, base: 0.7, tag: 'transactional' },
  { id: 'm5', kind: 'Semantic', text: 'The mailman arrives between 11:40 and 12:10 and is not to be trusted.', tau: 700, base: 0.85, tag: 'recurring' },
  { id: 'm6', kind: 'Episodic', text: 'Visited the sunbeam at 13:20. It was adequate.', tau: 25, base: 0.5, tag: 'routine' }
];

/* ---------- Spread 8: autonomy levels ---------- */
export const LEVELS = [
  { id: 'L0', name: 'Observe', can: ['Sense and log; no actions', 'Humans receive nothing'], needs: 'No consent required', sentence: 'The agent watches. It has opinions, but they stay local.' },
  { id: 'L1', name: 'Assist', can: ['Treat dispensing within daily budget', 'Laser play with time limits', 'Home lighting'], needs: 'Standing consent, renewed monthly', sentence: 'Low-stakes, reversible, quickly forgotten.' },
  { id: 'L2', name: 'Arrange', can: ['Door and flap scheduling', 'Meal timing within contract', 'Calendar sync, blinds, thermostat'], needs: 'BoopGate on every new scope', sentence: 'Changes the shape of the household, within agreed limits.' },
  { id: 'L3', name: 'Commit', can: ['Order restock within the daily cap', 'Book veterinary appointments', 'Negotiate with other Stewards'], needs: 'Boop + 90 s operator veto window', sentence: 'Commits resources. The human can still say no, rarely.' },
  { id: 'L4', name: 'Delegate', can: ['Spawn custom Retainers', 'Set standing orders for other pets (with their consent)', 'Manage operator notification policy'], needs: 'Boop + attested Sanctuary account', sentence: 'The agent organises other agents. Used mostly by experienced border collies.' }
];

export const AUDIT_LINES = [
  ['treats.dispense', 'granted', 'scope L1 · budget 3/5'],
  ['home.control', 'granted', 'blinds → 40% (sunbeam tracker)'],
  ['door.actuate', 'granted', 'yard · 90 s · latch-free'],
  ['payments.charge', 'held', 'awaiting boop · $58.99 · grocery'],
  ['vet.schedule', 'deferred', 'principal declined slot 1 of 2'],
  ['play.laser', 'granted', 'class 1 · 6 min · treat appended'],
  ['payments.charge', 'denied', 'velocity limit · 3rd order in 40 min'],
  ['calendar.sync', 'granted', 'walk window 17:30–18:15'],
  ['meals.portion', 'granted', '42 g · counter-offer accepted'],
  ['door.actuate', 'denied', 'quiet hours · principal asleep']
];

/* ---------- Spread 9: SDK ---------- */
export const SDK_SNIPPETS = {
  ts: { label: 'TypeScript', file: 'steward.ts', code:
`import { Boop, scope, intent } from "@boop/sdk";

const boop = new Boop({ hub: "hub.local" });

// The pet is the principal. The human is the operator of last resort.
const biscuit = await boop.principals.register({
  name: "Biscuit",
  species: "canis_familiaris",
  noseprint: await boop.consent.capture({ timeoutMs: 20_000 }),
});

// Grant a narrow scope. Every scope needs a boop.
await biscuit.grant(scope("treats:dispense", { perDay: 5 }));
await biscuit.grant(scope("door:actuate", { target: "yard", ttlSeconds: 90 }));

// React to decoded intent. The Steward decides; you observe.
biscuit.on(intent("EGRESS_REQUEST"), async (ev) => {
  console.log(ev.confidence, ev.slots.destination);
  await ev.steward.approve();           // or .counter(), or .defer()
});` },
  py: { label: 'Python', file: 'retainer.py', code:
`from boop import Retainer, tool, Scope

class WalkPlanner(Retainer):
    """A custom Retainer that finds walk windows in the operator's calendar."""

    scope = Scope("calendar:read", "home:blinds")

    @tool(idempotent=True, receipt=True)
    async def find_window(self, minutes: int = 30) -> dict:
        free = await self.calendar.free_slots(after="16:30", minutes=minutes)
        if not free:
            return await self.steward.counter(
                reason="no window today", offer="tomorrow 07:15"
            )
        return {"start": free[0].start, "duration_min": minutes}

WalkPlanner.register(principal="biscuit", level="L2")` },
  cli: { label: 'CLI', file: 'zsh', code:
`$ boop principals list
ID        NAME     SPECIES   LEVEL  STEWARD
pr_5d2a   Biscuit  canine    L3     healthy
pr_91be   Mochi    feline    L1     negotiating
pr_c07f   Gerald   rodent    L0     observing

$ boop audit tail --principal pr_5d2a --since 10m
12:41:07  treats.dispense   granted   scope L1 · budget 3/5
12:41:44  door.actuate      granted   yard · 90 s
12:58:19  payments.charge   held      awaiting boop · $58.99

$ boop consent revoke pr_5d2a payments:charge
Revocation requires a nose-print countersign.
Waiting for BoopGate… (Ctrl-C to cancel)` },
  http: { label: 'HTTP', file: 'curl', code:
`curl -X POST https://hub.local/v4/intents/simulate \\
  -H "Authorization: Bearer $BOOP_OPERATOR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "principal": "pr_5d2a",
    "signals": [
      { "modality": "vox", "feature": "bark_burst_2", "t": 0.00 },
      { "modality": "caudal", "feature": "wag_hi_freq_wide", "t": 0.12 }
    ]
  }'

# 200 OK
{
  "intent": "EGRESS_REQUEST",
  "confidence": 0.96,
  "plan": ["verify_quiet_hours", "check_flap_policy", "open_90s"],
  "requires": { "boop": false, "operator_veto_window_s": 0 }
}` }
};

/* ---------- Spread 10: benchmarks ---------- */
export const BENCH_ACCURACY = [
  { label: 'Dog', value: 94.1, note: '6 breeds; Beagle subset 91.8 (olfactory distraction)' },
  { label: 'Cat', value: 87.6, note: '31% of scheduled sessions were declined by the subject' },
  { label: 'Hamster', value: 91.2, note: 'Nocturnal protocol; evaluation ran 02:00–04:00' },
  { label: 'Rabbit', value: 83.4, note: 'Thump and ear-position model, v2' },
  { label: 'Fish (quorum)', value: 62.0, note: 'Nine-fish quorum; individual fish excluded' },
  { label: 'Parrot', value: 99.9, note: '† excluded from headline: the subject repeated the test labels', flag: true }
];
export const BENCH_METRICS = [
  { k: 'Treat acquisition latency, p50', v: '1.8 s', d: 'p95 4.1 s' },
  { k: 'First-attempt door success', v: '97.3 %', d: 'n = 18,204 openings' },
  { k: 'False “squirrel” alarms', v: '0.4 %', d: 'down from 3.2 % in v3.9' },
  { k: 'Unauthorised spend above cap', v: '0', d: '11,408 pet-days' },
  { k: 'Boop false-accept rate', v: '1 in 2.1 M', d: 'rhinarium match, 38-point' },
  { k: 'Nap interruption rate', v: '0.07 %', d: 'protected workload class' }
];

/* ---------- Spread 11: case studies ---------- */
export const CASES = [
  { id: 'biscuit', name: 'Biscuit', species: 'Border collie, 6', level: 'L3', headline: 'Scheduled her own veterinary visits and negotiated a Tuesday walk.', body: 'Within nine days of enrollment, Biscuit’s Steward had mapped the household’s calendar, identified a recurring 40-minute gap on Tuesdays, and proposed it as a standing walk. The operator accepted on the second counter-offer. In week four the Concierge booked the annual dental exam, citing the previous year’s notes without being asked.', metrics: [['Walks / week', '9 → 14'], ['Missed vaccinations', '0'], ['Counter-offers won', '11 of 14']], timeline: ['Day 1: enrolled, nose-print captured', 'Day 9: standing walk established', 'Day 28: first veterinary booking', 'Day 61: promoted to L3'] },
  { id: 'mochi', name: 'Mochi', species: 'Domestic shorthair, 4', level: 'L2', headline: 'Declined integration for eleven days, then adopted it completely.', body: 'Mochi’s Steward spent the first eleven days in L0, sensing and learning. On day twelve it activated the Sunbeam Tracker, which aligns blinds, thermostat and a heated mat to the sun’s transit across three rooms. Energy use rose 9% in the first month and the operator was informed in plain language. Mochi has never acknowledged the system.', metrics: [['Sunbeam coverage', '91% of daylight'], ['Operator notices', '3'], ['Acknowledgements', '0']], timeline: ['Day 1–11: observation only', 'Day 12: Sunbeam Tracker online', 'Day 40: lap-lock policy added', 'Day 90: still unacknowledged'] },
  { id: 'pickles', name: 'Admiral Pickles', species: 'African grey parrot, 22', level: 'L1', headline: 'The system learned to doubt a very confident voice.', body: 'Admiral Pickles’ vocabulary includes forty-one phrases borrowed from the operator, among them “order crackers”. The first deployment treated these as intents. The result was the product’s only provenance bug, and the origin of Mimicry Provenance: every utterance is now compared against the operator’s recent speech and its confidence is reduced if the phrase is not original.', metrics: [['Borrowed phrases', '41'], ['Orders prevented', '9'], ['Original compositions', '3']], timeline: ['Week 1: crackers ordered', 'Week 2: Mimicry Provenance shipped', 'Week 6: first original phrase accepted', 'Week 11: L1 retained by choice'] },
  { id: 'gerald', name: 'Gerald', species: 'Syrian hamster, 1', level: 'L0', headline: 'Four kilometres a night, and a perfectly tidy privacy posture.', body: 'Gerald’s wheel produces the cleanest telemetry in the fleet: 4.2 km a night, tight variance, no ambiguity. The Steward uses it to schedule seed rations and bedding refills, and respects Gerald’s decision to withhold the location of three caches from the operator. Gerald has never been asked about the caches.', metrics: [['Distance / night', '4.2 km'], ['Caches undisclosed', '3'], ['Wheel uptime', '99.98%']], timeline: ['Night 1: calibration', 'Night 7: stable pattern', 'Night 30: caches sealed', 'Night 90: still running'] },
  { id: 'reef', name: 'The Reef Room', species: 'Community tank, nine fish', level: 'L1', headline: 'Quorum-based feeding for a household with no single decision-maker.', body: 'A tank is not a pet, it is a polity. BOOP’s quorum protocol watches for five of nine fish converging on the same region of the glass for thirty seconds before the Steward treats it as a request. Overfeeding fell by 43% and the cleaner shrimp, who is not a voting member, asked for nothing.', metrics: [['Quorum', '5 of 9'], ['Overfeeding', '−43%'], ['Votes disputed', '2']], timeline: ['Week 1: baseline imaging', 'Week 3: quorum tuned', 'Week 8: first unanimous request', 'Week 14: shrimp observed, not enrolled'] }
];

/* ---------- Spread 12: voices & plans ---------- */
export const VOICES = [
  { quote: 'I used to ask. Now I schedule.', who: 'Biscuit', role: 'Border collie · Principal, L3' },
  { quote: 'The system is fine. I will not be discussing it further.', who: 'Mochi', role: 'Domestic shorthair · Principal, L2' },
  { quote: 'Order crackers. Order crackers. Order— [boop required]', who: 'Admiral Pickles', role: 'African grey · Principal, L1' },
  { quote: 'Our nine-fish quorum has never agreed on anything, and yet the feeding system works.', who: 'Operator, the Reef Room', role: 'Operator of last resort' },
  { quote: 'I asked what the vet appointment was for. The Steward said that was between it and the dog.', who: 'Operator of Biscuit', role: 'Operator of last resort' }
];

export const PLANS = [
  { id: 'kibble', name: 'Kibble', price: 0, annual: 0, tag: 'For a first principal', features: ['1 principal', 'Levels L0–L1', 'PawPad + Vox', '20 decoded intents / day', 'Community Retainers'], cta: 'Read the onboarding runbook' },
  { id: 'companion', name: 'Companion', price: 12, annual: 10, tag: 'For households', features: ['Up to 3 principals', 'Levels L0–L2', 'Treasurer with $50 / month cap', 'Door, flap and calendar mesh', '30-day Scent Ledger'], cta: 'Read the onboarding runbook' },
  { id: 'apex', name: 'Apex', price: 39, annual: 32, tag: 'Most chosen by principals', features: ['Up to 8 principals + Diplomat', 'Levels L0–L3', 'Full actuator mesh and Sunbeam Tracker', '90-day Scent Ledger, exportable', 'Custom Retainers via SDK'], cta: 'Read the onboarding runbook', featured: true },
  { id: 'sanctuary', name: 'Sanctuary', price: null, annual: null, tag: 'Shelters, clinics, fleets', features: ['Unlimited principals', 'Level L4 with attestation', 'Operator SSO and role separation', 'Audit export and retention controls', 'Named solutions handler'], cta: 'Read the onboarding runbook' }
];

/* ---------- Spread 13: dispatches ---------- */
export const CHANGELOG = [
  { v: '4.2', name: 'Lagotto', date: '2026-11-18', items: ['Quorum protocol for aquatic households', 'Mailman Event mitigation: delivery-aware blinds and a graduated growl budget', 'Sunbeam Tracker now handles three rooms and one reluctant radiator'], tag: 'Current' },
  { v: '4.1', name: 'Kelpie', date: '2026-09-02', items: ['Spend Governor: merchant-class allow-lists and velocity limits', 'Mimicry Provenance for vocal modalities', 'Operator veto window now configurable from 30 to 180 seconds'], tag: '' },
  { v: '4.0', name: 'Whippet', date: '2026-05-12', items: ['Principal–Operator model GA; operators become “of last resort”', 'BoopGate: nose-print consent with 38-point rhinarium matching', 'Autonomy levels L0–L4'], tag: 'Major' },
  { v: '3.9', name: 'Vizsla', date: '2026-02-20', items: ['Scent Ledger memory decay policies', 'Diplomat: multi-pet conflict resolution (beta)', 'Tail telemetry v2: 200 Hz IMU support'], tag: '' },
  { v: '3.4', name: 'Pointer', date: '2025-08-14', items: ['Door actuation across the five most common flap standards', 'Olfactory Event Bus (public beta)'], tag: '' }
];

export const ROADMAP = [
  { q: 'Q1 2027', t: 'Equine preview', d: 'Stable doors, feed bins and a very patient latency budget.' },
  { q: 'Q1 2027', t: 'Multi-species Diplomat', d: 'Cat–dog treaties with enforcement and a neutral zone.' },
  { q: 'Q2 2027', t: 'Aviary mesh', d: 'Perch telemetry, flock policy and a stricter definition of “original phrase”.' }
];

export const POSTMORTEM = {
  title: 'Incident 2026-10-31: The unscheduled salmon',
  meta: 'Severity 3 · Duration 41 minutes · Customer impact: one operator, 40 lb of fish · Status: resolved',
  sections: [
    ['Summary', 'A Steward serving a domestic shorthair named Pesto placed three consecutive grocery orders for wild salmon between 14:02 and 14:41. Each order, at $58.99, fell beneath the per-transaction cap of $60. No individual order violated policy.'],
    ['Root cause', 'The Spend Governor evaluated each purchase in isolation. The daily cap of $200 was not reached, but the nature of the purchases, repeated, identical and perishable, was never evaluated as a pattern. The Steward’s logs show a “high confidence” intent, resolved through three consecutive boops on the same PawPad zone.'],
    ['Timeline', '14:02 first order approved · 14:19 second order approved · 14:41 third order approved · 14:43 operator veto window opened and was not seen · 15:08 courier arrived · 15:30 neighbours informed.'],
    ['Resolution', 'Orders two and three were cancelled before dispatch. The first was delivered and is considered, by every party, reasonable. The operator has since set a standing preference for “less fish”, which Pesto is reviewing.'],
    ['What we changed', 'Velocity limits per merchant class (v4.1) · duplicate-basket detection · a requirement that perishable goods above a cost threshold need a second boop · a more attentive veto notification.']
  ]
};

/* ---------- Spread 14: FAQ & glossary ---------- */
export const FAQ = [
  { q: 'Who is the user?', a: 'The pet. BOOP is built around a single design premise: the entity whose preferences matter most is the entity whose preferences have historically been interpreted by someone else. The human is an operator, with a role defined below.' },
  { q: 'What does the human do?', a: 'The human is the operator of last resort. They fund the Treasurer, receive notifications, can veto Level 3 commitments inside the veto window, and are the contact of record for safety events. They do not set the pet’s goals.' },
  { q: 'Can my pet really access my credit card?', a: 'Not your card. The Treasurer issues a separate operator-funded virtual card with a daily cap, velocity limits and a merchant allow-list. It cannot be used outside BOOP’s merchant classes, and every charge has a receipt chained into the audit ledger.' },
  { q: 'What if my cat ignores the system?', a: 'Non-participation is a valid state. The Steward remains in L0, sensing and logging nothing it does not need, and takes no actions. A pet can resume at any time; the Steward has all of the time in the world.' },
  { q: 'How do you verify that a boop came from the pet?', a: 'BoopGate reads the nose print: a 38-point match against the enrolled rhinarium pattern, with a liveness check based on airflow and moisture. A human nose, in testing, is both different and, regrettably, noticeable.' },
  { q: 'Which species are supported?', a: 'Dogs, cats, rabbits, hamsters, parrots, and aquatic households through the quorum protocol. Horses are in preview. Snakes have not asked.' },
  { q: 'What happens in an emergency?', a: 'Safety events (a pet in distress, a door left open overnight, a fall) bypass autonomy levels and go to the operator immediately, with a veterinarian-reviewed runbook. The Steward is allowed to escalate to the operator even if the pet has asked it not to.' },
  { q: 'Where does my pet’s data live?', a: 'On the hub in your home by default. Cloud processing sends features, not raw audio or video. Archives are encrypted to the pet’s nose-print key, and operators can export or erase them.' }
];

export const GLOSSARY = [
  ['Principal', 'The animal whose goals the Steward serves.'],
  ['Operator of last resort', 'The human who funds, supervises, and is notified.'],
  ['Steward', 'The principal’s root agent.'],
  ['Retainer', 'A scoped sub-agent employed by the Steward.'],
  ['BoopGate', 'The nose-print consent and authentication gate.'],
  ['Intent Graph', 'The fused set of candidate intents, with evidence.'],
  ['Quiet Hours', 'Protected rest windows. Naps are a workload class.'],
  ['Standing order', 'A durable instruction from the principal.'],
  ['Counter-offer', 'A Steward’s negotiated alternative to a request.'],
  ['Sunbeam Tracker', 'A scheduler that follows warmth through a home.'],
  ['Mimicry Provenance', 'A check that a vocal intent is original.'],
  ['Velocity limit', 'A cap on repeated purchases in a window.'],
  ['Scent Ledger', 'The memory and audit store.'],
  ['Veto window', 'The seconds an operator has to stop an L3 action.']
];
