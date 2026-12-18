#!/usr/bin/env node
// Costruisce i dati del sito (docs/data/) a partire dai contenuti in content/.
//   npm install      una volta sola
//   npm run build    dopo ogni modifica ai contenuti
// - la struttura (livelli e linee) sta in content/corso.js
// - il pinyin delle parole ufficiali viene dal Syllabus HSK 2025 (ref/hsk1.json e i file dei livelli successivi)
// - il pinyin delle frasi è generato dalle parole (con i cambi di tono di 不 e 一)
// - ogni frase può usare solo parole già introdotte fino a quella lezione
// Se un controllo fallisce il sito non viene toccato; con --force i file vengono scritti lo stesso.
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
if (!fs.existsSync(path.join(ROOT, "node_modules/pinyin-pro")) || !fs.existsSync(path.join(ROOT, "node_modules/hanzi-writer-data"))) {
  console.error("Mancano le dipendenze: esegui prima «npm install» in questa cartella.");
  process.exit(1);
}
const { pinyin: ppPinyin } = require("pinyin-pro");
const OUT = path.join(ROOT, "docs", "data");
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

// ───────────────────────── pinyin: utilità ─────────────────────────
const MARK = {
  ā: ["a", 1], á: ["a", 2], ǎ: ["a", 3], à: ["a", 4],
  ē: ["e", 1], é: ["e", 2], ě: ["e", 3], è: ["e", 4],
  ī: ["i", 1], í: ["i", 2], ǐ: ["i", 3], ì: ["i", 4],
  ō: ["o", 1], ó: ["o", 2], ǒ: ["o", 3], ò: ["o", 4],
  ū: ["u", 1], ú: ["u", 2], ǔ: ["u", 3], ù: ["u", 4],
  ǖ: ["ü", 1], ǘ: ["ü", 2], ǚ: ["ü", 3], ǜ: ["ü", 4],
};
const strip = (s) => [...s.toLowerCase()].map((c) => (MARK[c] ? MARK[c][0] : c)).join("");
const toneOf = (syl) => {
  for (const c of syl.toLowerCase()) if (MARK[c]) return MARK[c][1];
  return 0;
};
const capFirst = (s) => (s ? s[0].toLocaleUpperCase("en") + s.slice(1) : s);

// inventario delle sillabe valide, ricavato da un dizionario di letture
const SYL = new Set();
{
  const files = fs.readdirSync(path.join(ROOT, "node_modules/hanzi-writer-data")).filter((f) => f.endsWith(".json"));
  for (const f of files) {
    const ch = f.replace(".json", "");
    if ([...ch].length !== 1) continue;
    for (const r of ppPinyin(ch, { toneType: "none", multiple: true, type: "array", v: false })) {
      const s = r.toLowerCase();
      if (/^[a-zü]+$/.test(s) && !/^(m|n|ng|hm|hng)$/.test(s)) SYL.add(s);
    }
  }
}

// divide una parola in pinyin nelle sue sillabe
function splitSyl(py, expected) {
  const chunks = py.replace(/[’']/g, " ").replace(/-/g, " ").split(/\s+/).filter(Boolean);
  let out = [];
  for (const chunk of chunks) {
    const letters = [...chunk];
    const base = letters.map((c) => strip(c));
    const n = letters.length;
    const sols = [];
    const rec = (i, acc) => {
      if (sols.length > 8) return;
      if (i === n) return void sols.push(acc.slice());
      for (let j = Math.min(n, i + 7); j > i; j--) {
        const s = base.slice(i, j).join("");
        const ok = SYL.has(s) || (s.endsWith("r") && s !== "er" && SYL.has(s.slice(0, -1)));
        if (!ok) continue;
        // dentro una parola una sillaba non iniziale non comincia per a, o, e (servirebbe l'apostrofo)
        if (i > 0 && /^[aoe]/.test(s)) continue;
        acc.push(letters.slice(i, j).join(""));
        rec(j, acc);
        acc.pop();
      }
    };
    rec(0, []);
    if (!sols.length) return null;
    out.push(sols);
  }
  // combina le alternative dei pezzi scegliendo quella col numero atteso di sillabe
  let combos = [[]];
  for (const sols of out) {
    const next = [];
    for (const c of combos) for (const s of sols) next.push(c.concat(s));
    combos = next.slice(0, 64);
  }
  if (expected != null) {
    const hit = combos.find((c) => c.length === expected);
    if (hit) return hit;
  }
  return combos[0];
}

// toni carattere per carattere (儿 dell'erhua = 0)
function tonesFor(word, py) {
  const chars = [...word];
  const erhua = chars.filter((c, i) => c === "儿" && i > 0).length;
  let syl = splitSyl(py, chars.length);
  if (!syl || syl.length !== chars.length) {
    for (let k = 1; k <= erhua; k++) {
      const s2 = splitSyl(py, chars.length - k);
      if (s2 && s2.length === chars.length - k) { syl = s2; break; }
    }
  }
  if (!syl) return null;
  if (syl.length === chars.length) return syl.map(toneOf).join("");
  // erhua: 儿 non ha una sillaba sua
  let k = 0, t = "";
  for (let i = 0; i < chars.length; i++) {
    const left = chars.length - i, sylLeft = syl.length - k;
    if (chars[i] === "儿" && i > 0 && sylLeft < left && /r$/.test(strip(syl[k - 1] || ""))) { t += "0"; continue; }
    if (k >= syl.length) return null;
    t += toneOf(syl[k++]);
  }
  return k === syl.length ? t : null;
}

// ───────────────────────── numeri ─────────────────────────
const DIG = { "〇": "líng", 零: "líng", 一: "yī", 二: "èr", 两: "liǎng", 三: "sān", 四: "sì", 五: "wǔ", 六: "liù", 七: "qī", 八: "bā", 九: "jiǔ", 十: "shí", 百: "bǎi", 千: "qiān" };
const isNum = (s) => [...s].length >= 2 && [...s].every((c) => DIG[c]);
function numPinyin(tok) {
  const cs = [...tok];
  if (cs.includes("〇") || !cs.some((c) => "十百千".includes(c))) return { py: cs.map((c) => DIG[c]).join(" "), tones: cs.map((c) => toneOf(DIG[c])).join("") };
  let py = "", tones = "";
  cs.forEach((c, i) => {
    let s = DIG[c];
    const nx = cs[i + 1];
    if (c === "一" && (nx === "百" || nx === "千")) s = "yì";
    tones += toneOf(s);
    if (c === "零") { py = py.trimEnd() + " líng "; return; }
    if (/^[aoe]/.test(strip(s)) && py && !py.endsWith(" ")) py += "’";
    py += s;
    if ((c === "百" || c === "千") && nx) py += " ";
  });
  return { py: py.trim().replace(/\s+/g, " "), tones };
}

// ───────────────────────── lessico ─────────────────────────
const CORSO = require("./content/corso.js");
// i lessici dei livelli, fusi: parole e extra in fila, schede dei caratteri in un solo elenco
const L = { chars: {} };
for (const lv of CORSO.livelli) {
  lv.src = require(path.join(ROOT, "content", lv.lessico));
  lv.off = JSON.parse(fs.readFileSync(path.join(ROOT, lv.parole), "utf8"));
  for (const [c, v] of Object.entries(lv.src.chars || {})) { if (L.chars[c]) err(`${lv.nome}: la scheda di «${c}» c'è già in un livello precedente`); L.chars[c] = v; }
}
const POS = { 名: "nome", 动: "verbo", 形: "aggettivo", 代: "pronome", 数: "numerale", 量: "classificatore", 副: "avverbio", 介: "preposizione", 连: "congiunzione", 助: "particella", 叹: "interiezione", 前缀: "prefisso", 后缀: "suffisso", 数量: "quantità" };
const posIt = (raw) => {
  const main = raw.replace(/（[^）]*）/g, "").split("、").filter(Boolean);
  return main.map((p) => POS[p] || p).join(", ") || "espressione";
};
const lex = new Map();
{
  const seen = new Set();
  for (const lv of CORSO.livelli) {
    const off = new Map(lv.off.map((r) => [r.w, r]));
    const qui = new Set();
    for (const [w, l, it] of lv.src.words) {
      if (seen.has(w)) err(`lessico ${lv.nome}: «${w}» ripetuta`);
      seen.add(w); qui.add(w);
      const o = off.get(w);
      if (!o) { err(`lessico: «${w}» non è nella lista ${lv.nome}`); continue; }
      let py = o.py.replace(/’/g, "’").split("/")[0].trim();
      lex.set(w, { w, py, pos: posIt(o.pos), it, l, tag: "hsk", lv: lv.n });
    }
    for (const r of lv.off) if (!qui.has(r.w)) err(`lessico: manca la parola ${lv.nome} «${r.w}» (${r.py})`);
    for (const [w, py, it, tag, l] of lv.src.extra || []) {
      if (lex.has(w)) err(`extra ${lv.nome}: «${w}» è già nel lessico`);
      lex.set(w, { w, py, pos: tag === "nome" ? "nome proprio" : tag === "deriv" ? "forma derivata" : "parola extra", it, l, tag, lv: lv.n });
    }
  }
  for (const e of lex.values()) {
    // sillabe con il loro separatore davanti: "bú kèqi" → ["bú", " kè", "qi"]
    {
      const syl = splitSyl(e.py) || [];
      let ptr = 0; const pieces = [];
      for (const sy of syl) { const idx = e.py.indexOf(sy, ptr); if (idx < 0) { pieces.length = 0; break; } pieces.push(e.py.slice(ptr, idx) + sy); ptr = idx + sy.length; }
      if (pieces.length) pieces[pieces.length - 1] += e.py.slice(ptr);
      if (pieces.join("") !== e.py) err(`sillabe: non ricompongo «${e.w}» ${e.py} da ${JSON.stringify(pieces)}`);
      e.sy = pieces.join("|");
    }
    e.t = tonesFor(e.w, e.py);
    if (!e.t || e.t.length !== [...e.w].length) err(`toni: non riesco ad allineare «${e.w}» ${e.py} → ${e.t}`);
    // controllo incrociato con un dizionario di letture
    const mine = strip(e.py).replace(/[^a-zü]/g, "");
    const ref = ppPinyin(e.w, { toneType: "none", type: "array", v: false }).join("").toLowerCase();
    const refNoR = mine.replace(/r$/, "");
    if (mine !== ref && refNoR + "er" !== ref && mine.replace(/r/g, "") !== ref.replace(/er/g, "").replace(/r/g, "")) warn(`lettura diversa dal dizionario: ${e.w} ${e.py} ≠ ${ref}`);
  }
}

// ───────────────────────── frasi ─────────────────────────
const PUNCT = { "，": ",", "。": ".", "？": "?", "！": "!", "、": ",", "：": ":", "；": ";", "…": "…", "”": "”", "“": "“", "（": "(", "）": ")", "—": "—" };
const TRAIL = /[，。？！、：；…”）—]+$/;
const LEAD = /^[“（]+/;

function resolvePart(part, where) {
  const m = part.match(/^([^{}]+)\{([^}]+)\}$/);
  if (m) {
    const w = m[1], py = m[2].replace(/_/g, " ");
    const t = tonesFor(w, py);
    if (!t) err(`${where}: toni di «${part}» non allineati`);
    return { w, py, t: t || "", l: 0, fixed: true, e: lex.get(w) };
  }
  if (lex.has(part)) { const e = lex.get(part); return { w: part, py: e.py, t: e.t, l: e.l, e }; }
  if (isNum(part)) {
    const n = numPinyin(part);
    const l = Math.max(...[...part].map((c) => (lex.has(c) ? lex.get(c).l : 4)));
    return { w: part, py: n.py, t: n.tones, l, num: true };
  }
  if (part === "〇") return { w: part, py: "líng", t: "2", l: 4, num: true };
  return null;
}

// frase tokenizzata → { z, p, t, lv }
function sentence(src, where, maxLesson, forceCap) {
  const isSentence = forceCap || /[。？！]/.test(src);
  // uno spazio dopo la punteggiatura e prima delle virgolette aperte, se manca
  src = src.replace(/([，。？！、：；…”）—]+)(?=[^\s，。？！、：；…”）—\]])/g, "$1 ").replace(/([^\s\[])([“（])/g, "$1 $2");
  const raw = src.trim().split(/\s+/);
  const toks = [];
  for (const r of raw) {
    const lead = (r.match(LEAD) || [""])[0];
    let core = r.slice(lead.length);
    const trail = (core.match(TRAIL) || [""])[0];
    core = core.slice(0, core.length - trail.length);
    let blank = false;
    if (/^\[.*\]$/.test(core)) { blank = true; core = core.slice(1, -1); }
    if (!core) { err(`${where}: token vuoto in «${src}»`); continue; }
    const parts = core.split("+").map((p) => {
      const x = resolvePart(p, where);
      if (!x) { err(`${where}: parola sconosciuta «${p}» in «${src}»`); return { w: p.replace(/\{.*\}/, ""), py: "?", t: "0".repeat([...p].length), l: 0 }; }
      if (maxLesson != null && x.l > maxLesson) err(`${where}: «${x.w}» (lezione ${x.l}) usata prima di essere introdotta, in «${src}»`);
      return x;
    });
    toks.push({ lead, trail, parts, blank });
  }
  // cambi di tono di 不 e 一
  const flat = [];
  toks.forEach((t, ti) => t.parts.forEach((p, pi) => flat.push({ p, ti, pi, endsTok: pi === t.parts.length - 1, trail: t.trail })));
  flat.forEach((f, k) => {
    const p = f.p;
    if (p.fixed || (p.w !== "不" && p.w !== "一")) return;
    const nx = flat[k + 1];
    const blocked = !nx || (f.endsTok && f.trail);
    const prev = flat[k - 1];
    const nxTone = nx ? Number((nx.p.t || "0")[0]) : 0;
    if (p.w === "不") {
      if (!blocked && nxTone === 4) { p.py = "bú"; p.t = "2"; }
    } else {
      const numCtx = blocked || nx.p.num || ["月", "号", "日", "点", "分"].includes(nx.p.w) || (prev && !(prev.endsTok && prev.trail) && (prev.p.num || ["第", "星期", "十"].includes(prev.p.w)) && prev.ti === f.ti);
      if (numCtx) return;
      if (nxTone === 4) { p.py = "yí"; p.t = "2"; } else { p.py = "yì"; p.t = "4"; }
    }
  });
  let startOfSentence = true;
  const z = [], pArr = [], tArr = [];
  let lv = 0;
  for (const t of toks) {
    let py = "";
    t.parts.forEach((p, i) => {
      lv = Math.max(lv, p.l || 0);
      let s = p.py;
      if (i > 0) {
        if (t.parts[i - 1].w === "第") s = "-" + s;
        else if (/^[aoe]/.test(strip(s))) s = "’" + s;
      }
      py += s;
    });
    if (startOfSentence && isSentence) py = capFirst(py);
    const lead = [...t.lead].map((c) => PUNCT[c] || c).join("");
    const trail = [...t.trail].map((c) => PUNCT[c] || c).join("");
    startOfSentence = /[。？！]/.test(t.trail);
    z.push((t.blank ? "[" : "") + t.lead + t.parts.map((p) => p.w).join("+") + (t.blank ? "]" : "") + t.trail);
    pArr.push(lead + py + trail);
    tArr.push(t.parts.map((p) => p.t).join(""));
  }
  return { z: z.join("|"), p: pArr.join("|"), t: tArr.join("|"), lv };
}

// testo con cinese in linea: [[你 好]] → <span class="cn">…</span>
function inline(html, where, maxLesson) {
  return html.replace(/\[\[([^\]]+)\]\]/g, (_, src) => {
    const r = sentence(src, where, maxLesson);
    const zs = r.z.split("|").map((x) => x.replace(/\+/g, "")).join("");
    return `<span class="cn" data-z="${r.z}" data-p="${r.p}" data-t="${r.t}"><b lang="zh-Hans">${zs}</b><i>${r.p.split("|").join(" ")}</i></span>`;
  });
}

// ───────────────────────── lezioni ─────────────────────────
// le linee si numerano di seguito lungo tutti i livelli; ogni lezione sta nella linea del file che la contiene
const lessonsSrc = [];
{
  let linea = 0, atteso = 1;
  for (const lv of CORSO.livelli) {
    lv.linee.forEach((ln) => {
      ln.n = ++linea;
      const f = path.join(ROOT, "content", ln.file);
      if (!fs.existsSync(f)) { err(`${lv.nome}: manca il file ${ln.file}`); return; }
      for (const s of require(f)) {
        if (s.n !== atteso) err(`${ln.file}: trovata la lezione ${s.n}, mi aspettavo la ${atteso} (le lezioni si numerano di seguito)`);
        atteso = s.n + 1;
        lessonsSrc.push({ ...s, line: ln.n, lv: lv.n });
      }
    });
  }
}
const lvOfLesson = new Map(lessonsSrc.map((s) => [s.n, s.lv]));
for (const e of lex.values()) if (lvOfLesson.has(e.l) && lvOfLesson.get(e.l) !== e.lv) err(`lessico: «${e.w}» è del livello ${e.lv} ma è assegnata alla lezione ${e.l}, che è del livello ${lvOfLesson.get(e.l)}`);
const lessons = [];
let nSent = 0;
for (const s of lessonsSrc) {
  const n = s.n, W = `L${n}`;
  const mk = (zh, it, tag, cap) => { nSent++; const r = sentence(zh, `${W} ${tag}`, n, cap); return { z: r.z, p: r.p, t: r.t, i: it }; };
  const title = sentence(s.zh, `${W} titolo`, n, true);
  const les = {
    n, line: s.line, lv: s.lv, z: title.z, p: title.p, t: title.t, i: s.it, sub: s.sub, goals: s.goals,
    words: [...lex.values()].filter((e) => e.l === n && e.tag !== "nome").map((e) => e.w),
    dia: (s.dialoghi || []).map((d, di) => ({ ti: d.titolo, sc: d.scena, r: d.righe.map(([who, zh, it], k) => ({ w: who, ...mk(zh, it, `dialogo ${di + 1}.${k + 1}`, true) })) })),
    gr: (s.grammatica || []).map((g, gi) => ({ ti: g.t, h: inline(g.h, `${W} grammatica ${gi + 1}`, n), es: (g.es || []).map(([zh, it], k) => mk(zh, it, `grammatica ${gi + 1} es.${k + 1}`)) })),
    fr: (s.frasi || []).map(([zh, it], k) => mk(zh, it, `frase ${k + 1}`)),
    cz: (s.cloze || []).map(([zh, it, opts], k) => {
      const r = mk(zh, it, `cloze ${k + 1}`);
      const b = r.z.split("|").findIndex((x) => x.includes("["));
      if (b < 0) err(`${W} cloze ${k + 1}: manca la parola tra parentesi quadre`);
      for (const o of opts) { const e = lex.get(o); if (!e) err(`${W} cloze ${k + 1}: opzione sconosciuta «${o}»`); else if (e.l > n) err(`${W} cloze ${k + 1}: opzione «${o}» non ancora introdotta`); }
      return { ...r, z: r.z.replace(/[\[\]]/g, ""), b, o: opts };
    }),
    nota: s.nota ? { ti: s.nota.t, h: inline(s.nota.h, `${W} nota`, null) } : null,
  };
  // ogni parola nuova deve comparire almeno una volta nelle frasi della lezione
  const used = new Set();
  const addW = (w) => { used.add(w); if (isNum(w)) [...w].forEach((c) => used.add(c)); };
  const collect = (x) => x.z.split("|").forEach((tok) => tok.replace(/[“（”），。？！、：；…—\[\]]/g, "").split("+").forEach(addW));
  les.dia.forEach((d) => d.r.forEach(collect)); les.gr.forEach((g) => g.es.forEach(collect)); les.fr.forEach(collect); les.cz.forEach(collect);
  (JSON.stringify(les.gr.map((g) => g.h)) + (les.nota ? les.nota.h : "")).replace(/data-z=\\?"([^"\\]+)/g, (_, zz) => { zz.split("|").forEach((tok) => tok.replace(/[“（”），。？！、：；…—]/g, "").split("+").forEach(addW)); return ""; });
  const unused = les.words.filter((w) => !used.has(w));
  if (unused.length) warn(`${W}: parole nuove mai usate nelle frasi: ${unused.join(" ")}`);
  lessons.push(les);
}

// ───────────────────────── caratteri e tratti ─────────────────────────
const charFirst = new Map(), charLv = new Map();
for (const e of lex.values()) for (const c of [...e.w]) {
  const l = e.tag === "nome" ? 99 : e.l;
  if (!charFirst.has(c) || charFirst.get(c) > l) charFirst.set(c, l);
  if (!charLv.has(c) || charLv.get(c) > e.lv) charLv.set(c, e.lv);
}
const chars = [];
const strokes = [];
for (const [c, l] of [...charFirst.entries()].sort((a, b) => a[1] - b[1])) {
  const info = L.chars[c];
  if (!info) { err(`caratteri: manca la scheda di «${c}»`); continue; }
  // la lettura indicata deve esistere
  const readings = ppPinyin(c, { multiple: true, type: "array", v: false }).map((x) => x.toLowerCase());
  for (const r of info[0].split("/").map((x) => x.trim())) if (!readings.includes(r) && !["ba", "de", "ma", "ne", "le", "me", "men", "zi", "shéi", "nǎ"].includes(r)) warn(`carattere ${c}: lettura ${r} non trovata nel dizionario (${readings.join(", ")})`);
  const f = path.join(ROOT, "node_modules/hanzi-writer-data", c + ".json");
  let ns = 0;
  if (fs.existsSync(f)) {
    const d = JSON.parse(fs.readFileSync(f, "utf8"));
    ns = d.strokes.length;
    const rec = { c, s: d.strokes, m: d.medians, lv: charLv.get(c) };
    if (d.radStrokes) rec.r = d.radStrokes;
    strokes.push(rec);
  } else warn(`tratti: nessun dato per «${c}»`);
  chars.push({ c, p: info[0], i: info[1], l, lv: charLv.get(c), n: ns, w: [...lex.values()].filter((e) => e.w.includes(c) && e.tag !== "nome").map((e) => e.w).slice(0, 8) });
}
for (const c of Object.keys(L.chars)) if (!charFirst.has(c)) warn(`caratteri: scheda inutilizzata «${c}»`);

// confronto con i caratteri ufficiali di ogni livello
for (const lv of CORSO.livelli) {
  if (!lv.caratteri || !fs.existsSync(path.join(ROOT, lv.caratteri))) continue;
  const off = new Set([...fs.readFileSync(path.join(ROOT, lv.caratteri), "utf8").trim()]);
  const mine = new Set([...lex.values()].filter((e) => e.tag === "hsk" && e.lv <= lv.n).flatMap((e) => [...e.w]));
  const quelli = new Set([...lex.values()].filter((e) => e.tag === "hsk" && e.lv === lv.n).flatMap((e) => [...e.w]));
  const miss = [...off].filter((c) => !mine.has(c)), extra = [...quelli].filter((c) => !off.has(c) && charLv.get(c) === lv.n);
  lv.nCar = off.size;
  console.log(`caratteri ${lv.nome}: ufficiali ${off.size}; mancanti: ${miss.join("") || "—"}; in più: ${extra.join("") || "—"}`);
}

// ───────────────────────── fondamenta ─────────────────────────
// {{tratto 人 2}} diventa il disegno del secondo tratto di 人, preso dagli stessi dati delle animazioni:
// così i tratti di base si vedono su ogni dispositivo, anche dove il font di sistema non ha quei segni.
function strokeIcons(html) {
  return html.replace(/\{\{tratto (\S+) (\d+)\}\}/g, (m, c, i) => {
    const f = path.join(ROOT, "node_modules/hanzi-writer-data", c + ".json");
    const d = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).strokes[Number(i) - 1] : null;
    if (!d) { err(`fondamenta: ${m} non esiste nei dati dei tratti`); return ""; }
    const n = d.match(/-?\d+(\.\d+)?/g).map(Number);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let k = 0; k + 1 < n.length; k += 2) { x0 = Math.min(x0, n[k]); x1 = Math.max(x1, n[k]); y0 = Math.min(y0, n[k + 1]); y1 = Math.max(y1, n[k + 1]); }
    // riquadro quadrato attorno al tratto; nei dati l'asse y sale, quindi si ribalta
    const side = Math.round(Math.max(x1 - x0, y1 - y0, 300) * 1.15), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    return `<svg class="tratto" viewBox="${Math.round(cx - side / 2)} ${Math.round(-cy - side / 2)} ${side} ${side}" aria-hidden="true"><path transform="scale(1,-1)" d="${d}"/></svg>`;
  });
}
let fond = [];
const fsrc = path.join(ROOT, "content", "fondamenta.html");
if (fs.existsSync(fsrc)) {
  const html = strokeIcons(inline(fs.readFileSync(fsrc, "utf8"), "fondamenta", null));
  const re = /<section id="([^"]+)" data-z="([^"]+)" data-p="([^"]+)" data-i="([^"]+)" data-sub="([^"]+)">([\s\S]*?)<\/section>/g;
  let m;
  while ((m = re.exec(html))) fond.push({ id: m[1], z: m[2], p: m[3], i: m[4], sub: m[5], html: m[6].trim() });
  if (fond.length !== 6) err(`fondamenta: trovate ${fond.length} sezioni invece di 6`);
}

// ───────────────────────── uscita ─────────────────────────
if (warns.length) console.log("AVVISI\n  " + warns.join("\n  "));
if (errors.length) { console.error("ERRORI\n  " + errors.join("\n  ")); if (!process.argv.includes("--force")) process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const lines = (arr) => "[\n" + arr.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n";
const lexOut = [...lex.values()].sort((a, b) => a.l - b.l).map((e) => [e.w, e.py, e.t, e.pos, e.it, e.l, e.tag, e.sy]);
fs.writeFileSync(path.join(OUT, "lessico.json"), lines(lexOut));
fs.writeFileSync(path.join(OUT, "lezioni.json"), lines(lessons));
fs.writeFileSync(path.join(OUT, "caratteri.json"), lines(chars.map((c) => [c.c, c.p, c.i, c.l, c.n, c.w, c.lv])));
// i tratti pesano: un file per livello, che il sito carica solo quando serve (tratti.json è il livello 1)
const trattiFile = (n) => (n === 1 ? "tratti.json" : `tratti-${n}.json`);
for (const lv of CORSO.livelli) fs.writeFileSync(path.join(OUT, trattiFile(lv.n)), lines(strokes.filter((s) => s.lv === lv.n).map((s) => [s.c, s.s, s.m, s.r || 0])));
// la struttura del corso, da cui il sito costruisce la mappa
fs.writeFileSync(path.join(OUT, "corso.json"), JSON.stringify({ livelli: CORSO.livelli.map((lv) => ({
  n: lv.n, nome: lv.nome, parole: lv.off.length, caratteri: lv.nCar || 0,
  linee: lv.linee.map((ln) => ({ n: ln.n, nome: ln.nome })),
})) }, null, 1) + "\n");
fs.writeFileSync(path.join(OUT, "fondamenta.json"), lines(fond));
fs.writeFileSync(path.join(OUT, "licenze.json"), lines([{ nome: "Arphic Public License", per: "dati dei tratti dei caratteri (Make Me a Hanzi)", testo: fs.readFileSync(path.join(ROOT, "node_modules/hanzi-writer-data/ARPHICPL.TXT"), "utf8") }]));
const kb = (f) => (fs.statSync(path.join(OUT, f)).size / 1024).toFixed(0) + " KB";
console.log(`OK · parole ${lexOut.length} (HSK ${lexOut.filter((e) => e[6] === "hsk").length}) · lezioni ${lessons.length} · frasi ${nSent} · caratteri ${chars.length}`);
console.log(["lessico.json", "lezioni.json", "caratteri.json", ...CORSO.livelli.map((lv) => trattiFile(lv.n))].map((f) => `${f} ${kb(f)}`).join(" · "));
