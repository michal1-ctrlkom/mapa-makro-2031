// NARZEDZIE: mapa_makro_tlumaczenia_en
// PROGRAM:   Node.js (wiersz polecen)
// CO ROBI:   Pilnuje angielskich tlumaczen tresci mapy (data_en.js) dla pliku "Dla AI":
//            raportuje brakujace i nieuzywane teksty, scala nowe tlumaczenia, usuwa nieaktualne.
//            Slownik jest kluczowany pelnym polskim tekstem, wiec kazda zmiana zdania w data.js
//            automatycznie unieważnia jego tlumaczenie (generator wstawi wtedy oryginal z dopiskiem [PL]).
// URUCHOM:   node 03_skrypty/en_sync.js                -> raport (brakujace jako JSON {klucz: tekst PL})
//            node 03_skrypty/en_sync.js merge plik.json -> scala {klucz: tekst EN} i przepisuje data_en.js
// ZALEZY:    data.js, data_en.js (index.html czyta data_en.js przy pobieraniu pliku "Dla AI")
// REJESTR:   C:\Projekty\mapa-makro-2031\MAPA.md

const fs = require("fs");
const path = require("path");
const DIR = __dirname;
const EN_FILE = path.join(DIR, "data_en.js");

function load(file, globalName) {
  const sandbox = { window: {} };
  new Function("window", fs.readFileSync(file, "utf8"))(sandbox.window);
  return sandbox.window[globalName];
}

// Every Polish string the "Dla AI" pack prints, with a semantic key (used only to address strings when merging).
function extract(d) {
  const out = [];
  const add = (k, v) => { if (typeof v === "string" && v.trim()) out.push([k, v]); };
  add("meta.title", d.meta.title); add("meta.subtitle", d.meta.subtitle);
  const m = d.meta.highlights && d.meta.highlights.media;
  if (m) { add("media.tag", m.tag); Object.entries(m.stats || {}).forEach(([k, v]) => add(`media.stat.${k}`, v)); }
  Object.entries(d.families || {}).forEach(([k, v]) => { add(`fam.${k}.label`, v.label); add(`fam.${k}.note`, v.note); });
  Object.entries(d.domains || {}).forEach(([k, v]) => add(`dom.${k}`, v.label));
  if (d.forecasts) add("fc.note", d.forecasts.note);
  for (const n of d.nodes) {
    const p = `n.${n.id}`;
    ["label", "hover", "details", "counterargument", "horizon"].forEach((f) => add(`${p}.${f}`, n[f]));
    (n.metrics || []).forEach((v, i) => add(`${p}.m${i}`, v));
    (n.consequences || []).forEach((v, i) => add(`${p}.c${i}`, v));
    if (n.signals) {
      add(`${p}.sig.market`, n.signals.market);
      (n.signals.items || []).forEach((it, i) => { add(`${p}.s${i}.name`, it.name); add(`${p}.s${i}.value`, it.value); add(`${p}.s${i}.thr`, it.threshold); });
    }
    (n.sources || []).forEach((s, i) => add(`${p}.src${i}`, s.label));
  }
  for (const e of d.edges) {
    const p = `e.${e.source}>${e.target}`;
    add(`${p}.label`, e.label); add(`${p}.cond`, e.condition); add(`${p}.logic`, e.logic);
  }
  for (const f of (d.forecasts && d.forecasts.items) || []) {
    const p = `f.${f.id}`;
    ["q", "now", "hintBase", "hintTrend", "why"].forEach((k) => add(`${p}.${k}`, f[k]));
    add(`${p}.rsrc`, f.resolve && f.resolve.source);
    if (f.market) add(`${p}.mnote`, f.market.note);
  }
  return out;
}

function status(d, dict) {
  const pairs = extract(d);
  const used = new Set(pairs.map(([, v]) => v));
  const missing = {};
  pairs.forEach(([k, v]) => { if (!(v in dict) && !Object.values(missing).includes(v)) missing[k] = v; });
  const unused = Object.keys(dict).filter((pl) => !used.has(pl));
  return { pairs, used, missing, unused };
}

function write(d, dict) {
  // Keep the file in data order (readable diffs), drop strings no longer used in data.js.
  const ordered = {};
  extract(d).forEach(([, v]) => { if (v in dict && !(v in ordered)) ordered[v] = dict[v]; });
  const body = [
    "// NARZEDZIE: mapa_makro_tlumaczenia_en_dane",
    "// PROGRAM:   Przegladarka (index.html, przycisk \"Dla AI\")",
    "// CO ROBI:   Angielskie tlumaczenia tresci data.js (klucz = pelny tekst PL). Generowane przez en_sync.js — nie edytuj recznie.",
    "// URUCHOM:   node 03_skrypty/en_sync.js  (raport) / node 03_skrypty/en_sync.js merge plik.json",
    "// ZALEZY:    data.js",
    "// REJESTR:   C:\\Projekty\\mapa-makro-2031\\MAPA.md",
    "",
    "window.MAP_DATA_EN = {",
    `  synced: ${JSON.stringify(new Date().toISOString().slice(0, 10))},`,
    "  strings: {",
    Object.entries(ordered).map(([pl, en]) => `    ${JSON.stringify(pl)}: ${JSON.stringify(en)}`).join(",\n"),
    "  }",
    "};",
    ""
  ].join("\n");
  fs.writeFileSync(EN_FILE, body, "utf8");
  return Object.keys(ordered).length;
}

function main() {
const d = load(path.join(DIR, "data.js"), "MAP_DATA");
const dict = fs.existsSync(EN_FILE) ? (load(EN_FILE, "MAP_DATA_EN") || { strings: {} }).strings : {};

if (process.argv[2] === "merge") {
  const files = process.argv.slice(3);
  if (!files.length) { console.error("Podaj plik(i) JSON {klucz: tekst EN}."); process.exit(1); }
  const byKey = new Map(extract(d));
  let added = 0;
  const unknown = [];
  for (const f of files) {
    const tr = JSON.parse(fs.readFileSync(f, "utf8"));
    for (const [k, en] of Object.entries(tr)) {
      if (!byKey.has(k)) { unknown.push(k); continue; }
      dict[byKey.get(k)] = en;
      added++;
    }
  }
  const kept = write(d, dict);
  const s = status(d, dict);
  console.log(`Scalono ${added} tlumaczen; w data_en.js: ${kept}; brakuje: ${Object.keys(s.missing).length}.`);
  if (unknown.length) { console.log(`Nieznane klucze (pominiete): ${unknown.length}`); unknown.slice(0, 20).forEach((k) => console.log("  - " + k)); process.exitCode = 1; }
} else {
  const s = status(d, dict);
  const n = Object.keys(s.missing).length;
  console.log(`Teksty do tlumaczenia: ${s.used.size}; przetlumaczone: ${s.used.size - n}; brakuje: ${n}; nieuzywane w slowniku: ${s.unused.length}.`);
  if (n) console.log(JSON.stringify(s.missing, null, 1));
  if (s.unused.length) console.log("Nieuzywane zostana usuniete przy nastepnym 'merge'.");
}
}

if (require.main === module) main();
module.exports = { extract, status, load };
