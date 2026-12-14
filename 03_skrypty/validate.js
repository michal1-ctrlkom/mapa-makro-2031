// NARZEDZIE: mapa_makro_walidator
// PROGRAM:   Node.js (CLI)
// CO ROBI:   Sprawdza 7 twardych niezmiennikow logicznych grafu przyczynowo-skutkowego w data.js
// URUCHOM:   node C:\Projekty\mapa-makro-2031\03_skrypty\validate.js
// ZALEZY:    data.js, en_sync.js + data_en.js (ostrzezenie o brakujacych tlumaczeniach)
// REJESTR:   C:\Projekty\mapa-makro-2031\AGENTS.md

const fs = require("fs");
const path = require("path");

const dataPath = process.argv[2] || path.join(__dirname, "data.js"); // optional path: test a modified copy
const src = fs.readFileSync(dataPath, "utf8");
const win = {};
new Function("window", src)(win);

const graph = win.MAP_DATA;
if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.edges)) {
  console.error("FAIL: Brak poprawnego window.MAP_DATA w data.js");
  process.exit(1);
}

const errors = [];
const warnings = [];
const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
const validRoles = new Set(["fact", "mechanism", "gate", "outcome"]);
const validKinds = new Set(["drives", "blocks", "branch", "feedback"]);
const validStrengths = new Set(["silna", "umiarkowana", "hipoteza"]);

// 0. Schema & duplicates
const edgeKeys = new Set();
for (const n of graph.nodes) {
  if (!validRoles.has(n.role)) errors.push(`Niepoprawna rola w wezle '${n.id}': '${n.role}' (dozwolone: fact, mechanism, gate, outcome)`);
  if (!n.label || !n.label.trim()) errors.push(`Brak etykiety w wezle '${n.id}'`);
}
for (const e of graph.edges) {
  if (!nodeById.has(e.source) || !nodeById.has(e.target)) {
    errors.push(`Zerwana krawedz: ${e.source} -> ${e.target}`);
    continue;
  }
  if (!validKinds.has(e.kind)) errors.push(`Niepoprawny typ krawedzi '${e.kind}' (${e.source} -> ${e.target})`);
  const key = `${e.source}|${e.target}|${e.kind}`;
  if (edgeKeys.has(key)) errors.push(`Duplikat krawedzi: ${key}`);
  edgeKeys.add(key);
  // Strength (audyt 2026-12-14, B6): every causal edge says how solid it is; a branch is an answer, not a force
  if (e.kind === "branch") {
    if ("strength" in e) errors.push(`Sila: galaz ${e.source} -> ${e.target} nie ma pola strength (to odpowiedz bramki, nie sila).`);
  } else if (!validStrengths.has(e.strength)) {
    errors.push(`Sila: ${e.source} -> ${e.target} musi miec strength: silna | umiarkowana | hipoteza.`);
  }
}

const dagOut = new Map(graph.nodes.map((n) => [n.id, []]));
const dagIn = new Map(graph.nodes.map((n) => [n.id, []]));
const fbEdges = [];
for (const e of graph.edges) {
  if (!nodeById.has(e.source) || !nodeById.has(e.target)) continue;
  if (e.kind === "feedback") fbEdges.push(e);
  else {
    dagOut.get(e.source).push(e);
    dagIn.get(e.target).push(e);
  }
}

function reachForward(startId, allowedKinds) {
  const vis = new Set([startId]), q = [startId];
  while (q.length) {
    const c = q.shift();
    for (const e of dagOut.get(c)) {
      if (allowedKinds && !allowedKinds.has(e.kind)) continue;
      if (!vis.has(e.target)) { vis.add(e.target); q.push(e.target); }
    }
  }
  return vis;
}

// Invariant 1: DAG Acyclicity (Kahn's algorithm on non-feedback edges)
const inDeg = new Map(graph.nodes.map((n) => [n.id, dagIn.get(n.id).length]));
const kahnQ = graph.nodes.filter((n) => inDeg.get(n.id) === 0).map((n) => n.id);
let sorted = 0;
while (kahnQ.length) {
  const c = kahnQ.shift();
  sorted += 1;
  for (const e of dagOut.get(c)) {
    inDeg.set(e.target, inDeg.get(e.target) - 1);
    if (inDeg.get(e.target) === 0) kahnQ.push(e.target);
  }
}
if (sorted !== graph.nodes.length) {
  errors.push(`Niezmiennik 1 (DAG): wykryto cykl w krawedziach nie-petlowych (${sorted}/${graph.nodes.length}). Oznacz petle jako kind: "feedback".`);
}

// Invariant 2: Feedback edges must close a real DAG cycle & have polarity
for (const e of fbEdges) {
  if (e.polarity !== 1 && e.polarity !== -1) {
    errors.push(`Niezmiennik 2 (Petla): ${e.source} -> ${e.target} musi miec polarity: 1 lub -1.`);
  }
  if (!reachForward(e.target, null).has(e.source)) {
    errors.push(`Niezmiennik 2 (Petla): ${e.source} -> ${e.target} nie domyka realnego cyklu w DAG.`);
  }
}

// Invariant 3: Gate integrity
for (const n of graph.nodes) {
  const outs = dagOut.get(n.id);
  if (n.role === "gate") {
    const branches = outs.filter((e) => e.kind === "branch");
    if (branches.length < 2) errors.push(`Niezmiennik 3 (Bramka): '${n.id}' musi miec >=2 wyjscia 'branch' (ma ${branches.length}).`);
    for (const b of branches) {
      if (!b.condition || !b.condition.trim()) errors.push(`Niezmiennik 3 (Bramka): galaz ${b.source} -> ${b.target} nie ma pola 'condition'.`);
    }
    if (outs.some((e) => e.kind !== "branch")) errors.push(`Niezmiennik 3 (Bramka): '${n.id}' moze wypuszczac tylko krawedzie 'branch'.`);
  } else if (outs.some((e) => e.kind === "branch")) {
    errors.push(`Niezmiennik 3 (Bramka): wezel '${n.id}' (${n.role}) nie jest bramka i nie moze emitowac 'branch'.`);
  }
}

// Invariant 4: Role degrees & bucket-fork detector
const outcomes = graph.nodes.filter((n) => n.role === "outcome");
for (const n of graph.nodes) {
  const ins = dagIn.get(n.id);
  const outs = dagOut.get(n.id);
  if (n.role === "fact" && ins.length > 0) errors.push(`Niezmiennik 4 (Rola): fact '${n.id}' nie moze miec krawedzi wchodzacych DAG.`);
  if (n.role === "outcome" && outs.length > 0) errors.push(`Niezmiennik 4 (Rola): outcome '${n.id}' nie moze miec krawedzi wychodzacych DAG.`);
  if (ins.length === 0 && outs.length === 0) errors.push(`Niezmiennik 4 (Osierocony): '${n.id}' nie ma zadnych polaczen.`);
  if (ins.length > 4) warnings.push(`Uwaga (gestosc): '${n.id}' ma ${ins.length} wejsc — sprawdz, czy nie robi sie wezlem-workiem.`);

  if (n.role === "mechanism") {
    const hasBlocks = ins.some((e) => e.kind === "blocks");
    const reached = outcomes.filter((o) => reachForward(n.id, new Set(["drives"])).has(o.id));
    if (hasBlocks && reached.length >= 2) {
      errors.push(`Niezmiennik 4 (Wezel-worek): '${n.id}' przyjmuje 'blocks' i napedza >=2 wyniki (${reached.map((o) => o.id).join(", ")}). Rozbij go lub wstaw 'gate'.`);
    }
  }
}

// Outcome contract (raport spojnosci 2026-12-13): family (which outcomes exclude each other) + signals (not probability)
const families = graph.families || {};
for (const o of outcomes) {
  if (!o.family || !families[o.family]) errors.push(`Kontrakt wyniku: '${o.id}' musi miec pole family z listy MAP_DATA.families (${Object.keys(families).join(", ")}).`);
  if ("prob" in o) errors.push(`Kontrakt wyniku: '${o.id}' ma pole 'prob' — uzyj 'signals' (zgodnosc sygnalow dzis, nie prawdopodobienstwo).`);
  const sg = o.signals;
  if (sg !== null && sg !== undefined) {
    const ok = typeof sg.lit === "number" && Number.isInteger(sg.of) && sg.of > 0 && sg.lit >= 0 && sg.lit <= sg.of && Array.isArray(sg.items) && sg.items.length === sg.of && /^\d{4}-\d{2}-\d{2}$/.test(sg.date || "");
    if (!ok) errors.push(`Kontrakt wyniku: '${o.id}' ma niepoprawne pole signals (wymagane: lit <= of, items.length === of, date rrrr-mm-dd).`);
  }
}

// Gate double counting (audyt 2026-12-14, A1): a pressure either TRIGGERS a gate (edge into the gate) or TILTS one of
// its outcomes (direct drives / blocks) — never both. Directional tilts outside the gate are allowed.
for (const o of outcomes) {
  const ins = dagIn.get(o.id);
  for (const g of ins.filter((x) => x.kind === "branch").map((x) => x.source)) {
    const triggers = new Set(dagIn.get(g).map((x) => x.source));
    for (const e of ins.filter((x) => x.kind === "drives" && triggers.has(x.source))) {
      warnings.push(`Podwojne liczenie: '${e.source}' wchodzi do bramki '${g}' i jednoczesnie napedza jej wynik '${o.id}' — wybierz jedno.`);
    }
  }
}

// Forecast contract (panel "Twoje prognozy"): resolvable TAK/NIE questions tied to a node of the map
const fc = (graph.forecasts && graph.forecasts.items) || [];
const fcIds = new Set();
const isoDate = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);
const pctOk = (p) => Number.isInteger(p) && p >= 1 && p <= 99;
for (const f of fc) {
  const tag = `Prognoza '${f.id}'`;
  if (!f.id || fcIds.has(f.id)) errors.push(`${tag}: brak id albo duplikat.`);
  fcIds.add(f.id);
  for (const k of ["q", "now", "hintBase", "hintTrend", "why"]) {
    if (typeof f[k] !== "string" || !f[k].trim()) errors.push(`${tag}: brak pola '${k}'.`);
  }
  if (!f.resolve || !isoDate(f.resolve.date) || !f.resolve.source || !/^https:\/\//.test(f.resolve.url || "")) {
    errors.push(`${tag}: resolve wymaga date (rrrr-mm-dd), source i url (https).`);
  }
  if (!nodeById.has(f.node)) errors.push(`${tag}: wezel '${f.node}' nie istnieje na mapie.`);
  if (!pctOk(f.claude)) errors.push(`${tag}: claude musi byc liczba calkowita 1-99.`);
  if (f.market !== null && !(f.market && pctOk(f.market.p) && f.market.note)) errors.push(`${tag}: market to null albo { p: 1-99, note }.`);
  if (![null, 0, 1].includes(f.outcome)) errors.push(`${tag}: outcome to null (otwarte), 1 (TAK) albo 0 (NIE).`);
  if (f.outcome === null && isoDate(f.resolve && f.resolve.date) && f.resolve.date < new Date().toISOString().slice(0, 10)) {
    warnings.push(`${tag}: termin ${f.resolve.date} minal — wpisz outcome (0/1) i rozlicz w DZIENNIK_PROGNOZ.md.`);
  }
}

// Outcome view (support cone + 1-hop inhibitors + active feedback loops)
const supportKinds = new Set(["drives", "branch"]);
function getOutcomeView(outcomeId) {
  const supportNodes = new Set([outcomeId]);
  const supportEdges = [];
  const q = [outcomeId];
  while (q.length) {
    const cur = q.shift();
    for (const e of dagIn.get(cur)) {
      if (!supportKinds.has(e.kind)) continue;
      supportEdges.push(e);
      if (!supportNodes.has(e.source)) {
        supportNodes.add(e.source);
        q.push(e.source);
      }
    }
  }
  const inhibitorEdges = [];
  const inhibitorSources = new Set();
  for (const id of supportNodes) {
    for (const e of dagIn.get(id)) {
      if (e.kind === "blocks") {
        inhibitorEdges.push(e);
        inhibitorSources.add(e.source);
      }
    }
  }
  const activeLoops = fbEdges.filter((e) => supportNodes.has(e.source) && supportNodes.has(e.target));
  return { supportNodes, supportEdges, inhibitorEdges, inhibitorSources, activeLoops };
}

// Invariants 5, 6, 7 per outcome
for (const o of outcomes) {
  const v = getOutcomeView(o.id);
  const facts = [...v.supportNodes].filter((id) => nodeById.get(id).role === "fact");
  if (facts.length === 0) {
    errors.push(`Niezmiennik 5 (Osiagalnosc): wynik '${o.id}' nie ma czystej sciezki (+1) od zadnego 'fact'.`);
  }

  // Invariant 6: XOR-gate consistency
  const gateBranches = new Map();
  for (const e of v.supportEdges) {
    if (e.kind === "branch") {
      const list = gateBranches.get(e.source) || [];
      list.push(e.target);
      gateBranches.set(e.source, list);
    }
  }
  for (const [gid, targets] of gateBranches.entries()) {
    if (targets.length >= 2) {
      errors.push(`Niezmiennik 6 (Sprzecznosc XOR): wynik '${o.id}' aktywuje >=2 sprzeczne galezie bramki '${gid}' (${targets.join(", ")}).`);
    }
  }

  // Invariant 7: No self-contradiction
  for (const inhSrc of v.inhibitorSources) {
    if (v.supportNodes.has(inhSrc)) {
      errors.push(`Niezmiennik 7 (Autosprzecznosc): '${inhSrc}' jednoczesnie NAPEDZA i HAMUJE wynik '${o.id}'.`);
    }
  }
}

// Etap 3 (audyt 2026-12-14): limity czytelnosci i jakosc zrodel — tylko ostrzezenia
const wordCount = (t) => (t || "").trim().split(/\s+/).filter(Boolean).length;
for (const n of graph.nodes) {
  if (wordCount(n.label) > 5 || /[()]/.test(n.label || "")) warnings.push(`Etykieta '${n.id}': max 5 slow, bez nawiasow ("${n.label}").`);
  for (const s of n.sources || []) {
    let path = null;
    try { path = new URL(s.url).pathname; } catch (err) { warnings.push(`Zrodlo '${n.id}': nieprawidlowy URL (${s.url}).`); continue; }
    if (path === "/" || path === "") warnings.push(`Zrodlo '${n.id}': strona glowna zamiast konkretnego dokumentu (${s.url}).`);
  }
}
for (const e of graph.edges) {
  if (wordCount(e.label) > 3) warnings.push(`Etykieta strzalki ${e.source} -> ${e.target}: max 3 slowa ("${e.label}").`);
}

// Mirror edges (audit 2026-12-14): for two mutually exclusive outcomes, "pushes A" already means "dampens B".
// A factor that drives one and blocks the other counts the same force twice. Exclusive pair = same family
// with exactly 2 outcomes, or two outcomes fed directly by different answers of the same gate.
{
  const outcomes = graph.nodes.filter((n) => n.role === "outcome");
  const famSize = {};
  outcomes.forEach((o) => { famSize[o.family] = (famSize[o.family] || 0) + 1; });
  const gatesOf = (id) => new Set(graph.edges.filter((e) => e.kind === "branch" && e.target === id).map((e) => e.source));
  const exclusivePair = (a, b) => {
    const A = nodeById.get(a), B = nodeById.get(b);
    if (!A || !B || A.role !== "outcome" || B.role !== "outcome" || A.family !== B.family || a === b) return false;
    if (famSize[A.family] === 2) return true;
    const gb = gatesOf(b);
    return [...gatesOf(a)].some((g) => gb.has(g));
  };
  for (const n of graph.nodes) {
    const pushes = graph.edges.filter((e) => e.source === n.id && e.kind === "drives").map((e) => e.target);
    const damps = graph.edges.filter((e) => e.source === n.id && e.kind === "blocks").map((e) => e.target);
    pushes.forEach((a) => damps.forEach((b) => {
      if (exclusivePair(a, b)) warnings.push(`Lustrzane strzalki: '${n.id}' pcha '${a}' i hamuje wykluczajacy sie '${b}' — to ta sama sila liczona dwa razy; zostaw jedna strzalke.`);
    }));
  }
}

// Translations for the "Dla AI" file (data_en.js, keyed by exact Polish text): a changed sentence loses its
// translation and would appear as [PL] in the English pack — warn, so it gets re-translated (en_sync.js).
const enPath = path.join(__dirname, "data_en.js");
if (fs.existsSync(enPath)) {
  const { status, load } = require("./en_sync.js");
  const en = load(enPath, "MAP_DATA_EN");
  const st = status(graph, (en && en.strings) || {});
  const miss = Object.keys(st.missing).length;
  if (miss) warnings.push(`Tlumaczenia EN (plik "Dla AI"): brak ${miss} tekstow — uruchom: node 03_skrypty/en_sync.js i przetlumacz brakujace.`);
}

console.log(`Walidacja data.js: ${graph.nodes.length} wezlow, ${graph.edges.length} relacji (${fbEdges.length} petli)`);
if (warnings.length) {
  console.log("Ostrzezenia:");
  warnings.forEach((w) => console.log("  - " + w));
}
if (errors.length) {
  console.error("BLEDY LOGICZNE:");
  errors.forEach((er) => console.error("  x " + er));
  process.exit(1);
}

for (const o of outcomes) {
  const v = getOutcomeView(o.id);
  const inh = v.inhibitorEdges.map((e) => `${e.source} ┤ ${e.target}`).join(", ") || "brak";
  const lp = v.activeLoops.map((e) => `${e.source} ↺${e.polarity > 0 ? "+" : "-"} ${e.target}`).join(", ") || "brak";
  console.log(`  OK [${o.id}] -> napedza: ${v.supportNodes.size} wezlow | hamuje: ${inh} | petle: ${lp}`);
}
console.log("WSZYSTKIE 7 NIEZMIENNIKOW PRZESZLY POMYSLNIE.");
