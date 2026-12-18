/* Cinese da Zero: tutta l'applicazione, senza dipendenze e senza passaggi di compilazione.
   I dati (lezioni, lessico, caratteri, tratti) stanno in data/ e li genera build.js a partire da content/. */
(function () {
"use strict";
const W = window, D = document;
const $ = (s, e) => (e || D).querySelector(s);
const $$ = (s, e) => Array.from((e || D).querySelectorAll(s));
// l'indirizzo della repo si ricava da quello del sito (nome.github.io/repo → github.com/nome/repo): con un dominio tuo, scrivilo qui a mano
const REPO = (() => { const m = /^([\w-]+)\.github\.io$/i.exec(location.hostname), r = location.pathname.split("/")[1]; return m && r ? "https://github.com/" + m[1] + "/" + r : ""; })();

/* ───────────────────────── piccoli attrezzi ───────────────────────── */
function h(tag, a) {
  const e = D.createElement(tag);
  if (a) for (const k in a) {
    const v = a[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "html") e.innerHTML = v;
    else if (k === "data") for (const d in v) e.dataset[d] = v[d];
    else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (let i = 2; i < arguments.length; i++) metti(e, arguments[i]);
  return e;
}
function metti(e, c) {
  if (c == null || c === false) return;
  if (Array.isArray(c)) return c.forEach((x) => metti(e, x));
  e.append(c.nodeType ? c : D.createTextNode(String(c)));
}
const ICO = {
  suono: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" fill="none"/>',
  mappa: '<path d="M4 6h9a4 4 0 0 1 0 8H9.5a3 3 0 0 0 0 6H20" fill="none"/><circle cx="4" cy="6" r="1.8"/><circle cx="13" cy="14" r="1.8"/><circle cx="20" cy="20" r="1.8"/>',
  carte: '<rect x="4" y="7" width="12" height="13" rx="2" fill="none"/><path d="M8 4h10a2 2 0 0 1 2 2v11" fill="none"/>',
  penna: '<path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19 4 20z" fill="none"/><path d="M14 6.5l3.5 3.5" fill="none"/>',
  libro: '<path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v13H7.5A2.5 2.5 0 0 1 5 17.5v-13z" fill="none"/><path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H18" fill="none"/>',
  altro: '<circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none"/>',
  x: '<path d="M6 6l12 12M18 6L6 18" fill="none"/>',
};
function ico(n) {
  const s = D.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "ico"); s.setAttribute("aria-hidden", "true");
  s.innerHTML = ICO[n];
  return s;
}
const caso = (n) => Math.floor(Math.random() * n);
const mescola = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = caso(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const pesca = (a, n) => mescola(a.slice()).slice(0, n);
const oggi = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
const css = (v) => getComputedStyle(D.documentElement).getPropertyValue(v).trim();
let avvisoT = 0;
function avviso(t) { const a = $("#avviso"); a.textContent = t; a.classList.add("su"); clearTimeout(avvisoT); avvisoT = setTimeout(() => a.classList.remove("su"), 3200); }

/* ───────────────────────── pinyin ───────────────────────── */
const MK = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", "ü": "ǖǘǚǜ" };
const UNMK = {};
for (const b in MK) Array.from(MK[b]).forEach((c, i) => { UNMK[c] = [b, i + 1]; });
function nudo(s) { return Array.from(s).map((c) => { const l = c.toLowerCase(); return UNMK[l] ? (c === l ? UNMK[l][0] : UNMK[l][0].toUpperCase()) : c; }).join(""); }
function tonoDi(s) { for (const c of s.toLowerCase()) if (UNMK[c]) return UNMK[c][1]; return 0; }
function segna(b, tono) {
  if (!tono) return b;
  const low = b.toLowerCase();
  let i = low.indexOf("a");
  if (i < 0) i = low.indexOf("e");
  if (i < 0) i = low.indexOf("ou");
  if (i < 0) for (let k = low.length - 1; k >= 0; k--) if ("iouü".includes(low[k])) { i = k; break; }
  if (i < 0) return b;
  const m = MK[low[i]][tono - 1];
  return b.slice(0, i) + (b[i] === low[i] ? m : m.toUpperCase()) + b.slice(i + 1);
}
// "ni3 hao3" → "nǐ hǎo"
function daNumeri(t) {
  return t.replace(/u:|v/gi, "ü").replace(/([a-zü]+)([0-5])/gi, (_, s, n) => segna(s, Number(n) % 5));
}
const CIFRE = "零一二三四五六七八九";
function numZh(n) {
  if (n === 0) return "零";
  const q = Math.floor(n / 1000), b = Math.floor((n % 1000) / 100), t = Math.floor((n % 100) / 10), u = n % 10;
  let s = "";
  if (q) s += (q === 2 ? "两" : CIFRE[q]) + "千";
  if (b) s += (b === 2 && !q ? "两" : CIFRE[b]) + "百";
  else if (q && (t || u)) s += "零";
  if (t) s += t === 1 && !q && !b ? "十" : CIFRE[t] + "十";
  else if (b && u) s += "零";
  if (u) s += CIFRE[u];
  return s;
}
const PYN = { "零": "líng", "一": "yī", "二": "èr", "两": "liǎng", "三": "sān", "四": "sì", "五": "wǔ", "六": "liù", "七": "qī", "八": "bā", "九": "jiǔ", "十": "shí", "百": "bǎi", "千": "qiān" };
function numPy(z) {
  const cs = Array.from(z);
  let py = "";
  cs.forEach((c, i) => {
    let s = PYN[c];
    const nx = cs[i + 1];
    if (c === "一" && (nx === "百" || nx === "千")) s = "yì";
    if (c === "零") { py = py.trimEnd() + " líng "; return; }
    if (/^[aoe]/.test(nudo(s)) && py && !py.endsWith(" ")) py += "’";
    py += s;
    if ((c === "百" || c === "千") && nx) py += " ";
  });
  return py.trim().replace(/\s+/g, " ");
}

/* ───────────────────────── dati ───────────────────────── */
const LEX = new Map(), CHR = new Map(), LEZ = [], FOND = [];
let FERMATE = [], TRATTI = null, trattiP = null, ESEMPI = null, OMOFONI = new Set();
// Livelli e linee arrivano da data/corso.json (lo scrive build.js da content/corso.js): per aggiungere un livello non si tocca questo file.
// I colori sono quattro, come i toni, e si ripetono: la linea 5 è rossa come la 1.
let LINEE = [{ n: 0, lv: 0, nome: "Fondamenta", di: "Toni, pinyin, caratteri. Grigia come il tono neutro." }], LIVELLI = [];
const COLORE = ["", "Rossa come il primo tono.", "Arancio come il secondo tono.", "Verde come il terzo tono.", "Blu come il quarto tono."];
const cl = (n) => (n ? ((n - 1) % 4) + 1 : 0);
const NUM = ["zero", "una", "due", "tre", "quattro", "cinque", "sei", "sette", "otto", "nove", "dieci"], inLettere = (n) => NUM[n] || String(n);
// la verifica finale di un livello: per il primo resta "v0", com'era prima dei livelli, così i progressi salvati valgono ancora
const idFinale = (lv) => (lv === 1 ? "v0" : "v0-" + lv);
const PUNT = /[“（”），。？！、：；…—\[\]]/g, PUNT1 = /[“（”），。？！、：；…—\[\]]/;
const puro = (z) => z.replace(/[|+]/g, "");
const CJK = /([\u2e80-\u2fdf\u3400-\u9fff]+)/;
function misto(t) { return String(t).split(CJK).map((p, i) => (i % 2 ? h("span", { lang: "zh-Hans" }, p) : p)).filter((x) => x !== ""); }
function marcaCinese(root) {
  const tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodi = [];
  while (tw.nextNode()) { const n = tw.currentNode; if (CJK.test(n.nodeValue) && !n.parentElement.closest('[lang|="zh"]')) nodi.push(n); }
  nodi.forEach((n) => { const f = D.createDocumentFragment(); misto(n.nodeValue).forEach((x) => f.append(x)); n.replaceWith(f); });
}

async function caricaDati() {
  const j = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(u); return r.json(); });
  const [lex, lez, car, fond, corso] = await Promise.all([j("data/lessico.json"), j("data/lezioni.json"), j("data/caratteri.json"), j("data/fondamenta.json"), j("data/corso.json")]);
  for (const r of lex) LEX.set(r[0], { w: r[0], py: r[1], t: r[2], pos: r[3], it: r[4], l: r[5], tag: r[6], sy: r[7] });
  for (const r of car) CHR.set(r[0], { c: r[0], p: r[1], i: r[2], l: r[3], n: r[4], w: r[5], lv: r[6] || 1 });
  lez.forEach((l) => LEZ.push(l));
  fond.forEach((s) => FOND.push(s));
  // omofoni: non vanno bene per gli esercizi di ascolto
  const perPy = new Map();
  for (const e of LEX.values()) { const k = e.py.toLowerCase(); perPy.set(k, (perPy.get(k) || []).concat(e.w)); }
  for (const g of perPy.values()) if (g.length > 1) g.forEach((w) => OMOFONI.add(w));
  // l'ordine delle fermate
  FOND.forEach((f, i) => FERMATE.push({ id: f.id, k: "f", linea: 0, lv: 0, num: i + 1, tot: FOND.length, z: f.z, p: f.p, i: f.i, sub: f.sub }));
  LIVELLI = corso.livelli;
  for (const lv of LIVELLI) {
    for (const ln of lv.linee) {
      LINEE.push({ n: ln.n, lv: lv.n, nome: ln.nome, di: COLORE[cl(ln.n)] });
      const sue = LEZ.filter((l) => l.line === ln.n);
      sue.forEach((l, i) => FERMATE.push({ id: "l" + l.n, k: "l", linea: ln.n, lv: lv.n, num: i + 1, tot: sue.length, n: l.n, z: puro(l.z), p: l.p.split("|").join(" "), i: l.i, sub: l.sub }));
      FERMATE.push({ id: "v" + ln.n, k: "v", linea: ln.n, lv: lv.n, z: "测验", p: "cèyàn", i: "Verifica della linea " + ln.n, sub: "Venti domande sulle fermate della linea" });
    }
    const ultima = lv.linee[lv.linee.length - 1];
    if (ultima) FERMATE.push({ id: idFinale(lv.n), k: "v", fin: 1, linea: ultima.n, lv: lv.n, z: "终点站", p: "zhōngdiǎnzhàn", i: LIVELLI.length > 1 ? "Capolinea " + lv.nome + ": verifica finale" : "Capolinea: verifica finale", sub: "Trenta domande su tutto il livello" });
  }
}
// i tratti stanno in un file per livello, caricato quando serve un carattere di quel livello
function caricaTratti(ch) {
  const lv = (CHR.get(ch) || {}).lv || 1;
  if (!TRATTI) { TRATTI = new Map(); trattiP = {}; }
  if (!trattiP[lv]) trattiP[lv] = fetch(lv === 1 ? "data/tratti.json" : "data/tratti-" + lv + ".json").then((r) => r.json()).then((a) => { a.forEach((r) => TRATTI.set(r[0], r)); }).catch(() => { trattiP[lv] = null; });
  return trattiP[lv];
}
function esempiDi(w, max) {
  if (!ESEMPI) {
    ESEMPI = new Map();
    for (const L of LEZ) {
      const tutte = [];
      L.dia.forEach((d) => d.r.forEach((r) => tutte.push(r)));
      L.gr.forEach((g) => g.es.forEach((r) => tutte.push(r)));
      L.fr.forEach((r) => tutte.push(r));
      for (const s of tutte) {
        if (s.z.split("|").length < 2) continue;
        const visti = new Set();
        for (const tok of s.z.split("|")) for (const p of tok.replace(PUNT, "").split("+")) {
          if (visti.has(p)) continue; visti.add(p);
          const a = ESEMPI.get(p) || []; if (a.length < 4 && !a.some((x) => x.z === s.z)) { a.push(s); ESEMPI.set(p, a); }
        }
      }
    }
  }
  return (ESEMPI.get(w) || []).slice(0, max || 3);
}

/* ───────────────────────── progressi ───────────────────────── */
const CHIAVE = "cinese-da-zero.v1";
const nuovo = () => ({ v: 1, t: 0, r: 0, done: {}, srs: {}, days: {}, wr: {}, last: null, set: { py: 1, col: 1, tr: 1, rate: 0, auto: 1, asc: 1, t: 0 } });
let S = nuovo();
function normale(o) {
  const b = nuovo();
  if (!o || typeof o !== "object") return b;
  for (const k of ["done", "srs", "days", "wr"]) if (o[k] && typeof o[k] === "object") b[k] = o[k];
  if (o.set && typeof o.set === "object") Object.assign(b.set, o.set);
  b.last = o.last || null; b.t = o.t || 0; b.r = o.r || 0;
  return b;
}
// il codice dei progressi porta con sé tutto tranne il punto in cui eri rimasto
const perCodice = (s) => { const c = JSON.parse(JSON.stringify(s)); delete c.last; return c; };
function leggiLocale() { try { const r = localStorage.getItem(CHIAVE); if (r) S = normale(JSON.parse(r)); } catch (e) {} }
function salvaLocale() { try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch (e) {} }
function salva() { S.t = Date.now(); salvaLocale(); }
function punti(n) { const k = String(oggi()); S.days[k] = (S.days[k] || 0) + n; }
function serie() { let d = oggi(), n = 0; if (!S.days[d]) d--; while (S.days[d] > 0) { n++; d--; } return n; }

/* ───────────────────────── voce ───────────────────────── */
const haSintesi = () => { try { return !!W.speechSynthesis && typeof W.speechSynthesis.speak === "function" && typeof W.SpeechSynthesisUtterance === "function"; } catch (e) { return false; } };
const Voce = {
  zh: null, caricate: false, turno: 0,
  avvia() {
    if (haSintesi()) {
      const carica = () => {
        const vs = speechSynthesis.getVoices() || [];
        if (vs.length) this.caricate = true;
        let meglio = null, m = 0;
        for (const v of vs) {
          const l = (v.lang || "").toLowerCase().replace("_", "-");
          let r = /^(zh-cn|cmn-hans|zh-hans|cmn-cn)/.test(l) ? 3 : l === "zh" || /^cmn$/.test(l) ? 2 : /^(zh-tw|cmn-hant)/.test(l) ? 1 : 0;
          if (!r) continue;
          if (v.localService) r += 0.2;
          if (r > m) { m = r; meglio = v; }
        }
        this.zh = meglio; dipingiAudio();
      };
      carica();
      try { speechSynthesis.addEventListener("voiceschanged", carica); } catch (e) {}
    }
  },
  // la voce c'è se il dispositivo ne ha una cinese, oppure se l'elenco delle voci non è ancora arrivato (certi browser lo danno in ritardo, o mai)
  motore() { return haSintesi() && (this.zh || !this.caricate) ? "dispositivo" : null; },
  puo() { return !!this.motore(); },
  // per gli esercizi di solo ascolto non basta provarci: serve una voce cinese trovata davvero, e che la persona non li abbia spenti
  ascolto() { return haSintesi() && !!this.zh && S.set.asc !== 0; },
  ferma() { this.turno++; try { if (haSintesi()) speechSynthesis.cancel(); } catch (e) {} },
  di(testo, lento) {
    const t = String(testo).replace(/[|+\[\]]/g, "");
    const m = this.motore();
    if (!m) { avviso("Qui non trovo una voce cinese. Guarda in Altro, alla voce Audio."); return Promise.resolve(false); }
    const rate = lento || S.set.rate ? 0.7 : 0.95;
    return new Promise((fine) => {
      let chiuso = false;
      const guardia = setTimeout(() => basta(true), 1400 + Array.from(t).length * 520);
      const basta = (v) => { if (!chiuso) { chiuso = true; clearTimeout(guardia); fine(v); } };
      try {
        const u = new SpeechSynthesisUtterance(t);
        u.lang = "zh-CN"; if (this.zh) u.voice = this.zh; u.rate = rate;
        u.onend = () => basta(true); u.onerror = () => basta(false);
        if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
        speechSynthesis.speak(u);
      } catch (e) { basta(false); }
    });
  },
};
function dipingiAudio() {
  D.body.classList.toggle("muto", !Voce.puo());
  const e = $("#stato-audio"); if (!e) return;
  const m = Voce.motore();
  e.textContent = m === "dispositivo" ? (Voce.zh ? "Uso la voce cinese del tuo dispositivo (" + Voce.zh.name + ")." : "Provo con la voce del tuo dispositivo.") : "Su questo dispositivo non trovo una voce cinese.";
}
// la melodia dei toni, fatta con un oscillatore: funziona anche dove non c'è una voce cinese
const Nota = {
  ctx: null,
  suona(tono) {
    try {
      const AC = W.AudioContext || W.webkitAudioContext; if (!AC) return 0;
      const c = this.ctx = this.ctx || new AC(); if (c.state === "suspended") c.resume();
      const f = (l) => 118 * Math.pow(2, ((l - 1) * 3) / 12);
      const C = { 1: [[0, 5], [0.55, 5]], 2: [[0, 3], [0.45, 5]], 3: [[0, 2.2], [0.28, 1], [0.62, 3.6]], 4: [[0, 5], [0.32, 1]], 0: [[0, 2.6], [0.15, 2.3]] }[tono];
      const o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter(), bp = c.createBiquadFilter();
      o.type = "sawtooth"; lp.type = "lowpass"; lp.frequency.value = 1500; bp.type = "peaking"; bp.frequency.value = 850; bp.Q.value = 2; bp.gain.value = 9;
      const t0 = c.currentTime + 0.03, dur = C[C.length - 1][0], vol = tono ? 0.2 : 0.11;
      o.frequency.setValueAtTime(f(C[0][1]), t0);
      for (let i = 1; i < C.length; i++) o.frequency.linearRampToValueAtTime(f(C[i][1]), t0 + C[i][0]);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.03); g.gain.setValueAtTime(vol, t0 + dur - 0.04); g.gain.linearRampToValueAtTime(0, t0 + dur + 0.03);
      o.connect(lp); lp.connect(bp); bp.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.08);
      return dur;
    } catch (e) { return 0; }
  },
};

/* ───────────────────────── cinese sullo schermo ───────────────────────── */
function btnSuono(testo, etichetta) {
  return h("button", { class: "suono", type: "button", "aria-label": etichetta || "Ascolta", onclick: (e) => { e.stopPropagation(); Voce.di(testo); } }, ico("suono"));
}
// una parola del lessico con i colori dei toni
function hz(parola, toni) {
  const s = h("span", { class: "hz", lang: "zh-Hans" });
  Array.from(parola).forEach((c, i) => s.append(h("span", { class: "t" + ((toni || "")[i] || 0) }, c)));
  return s;
}
// una frase: parole toccabili, pinyin sopra
function frase(s, o) {
  o = o || {};
  const zs = s.z.split("|"), ps = s.p.split("|"), ts = s.t.split("|");
  const el = h("span", { class: "zh", lang: "zh-Hans" });
  zs.forEach((tok, i) => {
    const m = tok.match(/^([“（]*)(.*?)([”），。？！、：；…—]*)$/);
    const pm = (ps[i] || "").match(/^([“(]*)(.*?)([”),.?!:;…—]*)$/) || ["", "", ps[i] || "", ""];
    const tk = h("span", { class: "tk" });
    if (m[1]) tk.append(h("span", { class: "pt" }, m[1]));
    if (o.buco === i) tk.append(h("span", { class: "buco", "aria-label": "parola mancante" }));
    else {
      const nucleo = m[2].replace(/\+/g, "");
      const corpo = h("ruby", null, hz(nucleo, ts[i]), h("rt", { lang: "zh-Latn" }, pm[2]));
      tk.append(o.fermo ? h("span", { class: "w" }, corpo) : h("button", { class: "w", type: "button", data: { w: m[2] } }, corpo));
    }
    if (m[3]) tk.append(h("span", { class: "pt" }, m[3]));
    el.append(tk);
  });
  return el;
}
// i pezzetti di cinese dentro le spiegazioni: si ascoltano con un tocco
function attivaCn(root) {
  $$(".cn", root).forEach((c) => {
    if (c.dataset.ok) return; c.dataset.ok = 1;
    c.tabIndex = 0; c.setAttribute("role", "button");
    const b = $("b", c), t = (c.dataset.t || "").replace(/\|/g, "");
    if (b && t) { const txt = b.textContent; let k = 0; b.textContent = ""; b.classList.add("hz"); Array.from(txt).forEach((ch) => { if (PUNT1.test(ch)) b.append(ch); else b.append(h("span", { class: "t" + (t[k++] || 0) }, ch)); }); }
  });
}
function toccoCn(c) {
  const z = c.dataset.z || "";
  Voce.di(z);
  const solo = z.replace(PUNT, "");
  if (z.indexOf("|") < 0 && LEX.has(solo)) schedaParola(LEX.get(solo), true);
}

/* ───────────────────────── tratti dei caratteri ───────────────────────── */
function guide() {
  const s = D.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("class", "guide"); s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("preserveAspectRatio", "none");
  s.innerHTML = '<line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/>';
  return s;
}
function riquadro(ch, lato, o) {
  o = o || {};
  const dentro = h("div", { class: "tzg-in" });
  const box = h("div", { class: "tzg", style: "width:" + lato + "px;height:" + lato + "px" }, guide(), dentro);
  const out = { el: box, writer: null, pronto: null };
  const ripiego = () => { dentro.textContent = ch; dentro.classList.add("tzg-testo"); dentro.lang = "zh-Hans"; dentro.style.fontSize = Math.round(lato * 0.74) + "px"; };
  if (!W.HanziWriter) { ripiego(); out.pronto = Promise.resolve(null); return out; }
  out.pronto = caricaTratti(ch).then(() => {
    const d = TRATTI.get(ch);
    if (!d) { ripiego(); return null; }
    out.writer = W.HanziWriter.create(dentro, ch, {
      width: lato, height: lato, padding: Math.round(lato * 0.07), showOutline: true, showCharacter: !o.nascosto,
      strokeColor: css("--inchiostro"), outlineColor: css("--filo"), drawingColor: css("--l4"), highlightColor: css("--l2"),
      radicalColor: o.radicale && d[3] ? css("--l1") : undefined,
      drawingWidth: Math.max(5, Math.round(lato / 13)), strokeAnimationSpeed: 1.1, delayBetweenStrokes: 160, showHintAfterMisses: 2,
      charDataLoader: (c, ok) => { const r = TRATTI.get(c); ok(r[3] ? { strokes: r[1], medians: r[2], radStrokes: r[3] } : { strokes: r[1], medians: r[2] }); },
    });
    return out.writer;
  }).catch(() => { ripiego(); return null; });
  return out;
}

/* ───────────────────────── scheda di una parola o di un carattere ───────────────────────── */
const dlg = $("#scheda");
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
function apriScheda(contenuto) {
  dlg.replaceChildren(h("div", { class: "scheda-in" }, contenuto));
  if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); } }
  dlg.scrollTop = 0;
}
function chiudiScheda() { if (dlg.open) dlg.close(); }
const btnChiudi = () => h("button", { class: "chiudi", type: "button", "aria-label": "Chiudi", onclick: chiudiScheda }, ico("x"));
function dove(e) {
  if (e.tag === "nome") return "nome proprio";
  if (e.tag === "extra") return "parola in più, fuori dalle liste HSK";
  const st = FERMATE.find((f) => f.n === e.l);
  return (e.tag === "deriv" ? "forma derivata, " : "") + (st ? "linea " + st.linea + ", fermata " + st.num : "");
}
function apriParola(grezzo) {
  const pezzi = grezzo.replace(PUNT, "").split("+").filter(Boolean);
  if (pezzi.length === 1 && LEX.has(pezzi[0])) return schedaParola(LEX.get(pezzi[0]));
  const righe = [];
  for (const p of pezzi) { if (LEX.has(p)) righe.push(LEX.get(p)); else for (const c of p) if (LEX.has(c)) righe.push(LEX.get(c)); }
  const tutto = pezzi.join("");
  Voce.di(tutto);
  apriScheda([
    h("div", { class: "scheda-testa" }, h("div", null, h("div", { class: "gr", lang: "zh-Hans" }, tutto), /^[零一二两三四五六七八九十百千]+$/.test(tutto) ? h("div", { class: "py" }, numPy(tutto)) : null), btnSuono(tutto), btnChiudi()),
    h("h4", null, "È fatta di"),
    h("div", { class: "pezzi" }, righe.map((e) => h("button", { type: "button", onclick: () => schedaParola(e) }, h("b", { lang: "zh-Hans" }, e.w), h("small", { class: "py" }, e.py), h("small", null, misto(corto(e)))))),
  ]);
}
function schedaParola(e, zitto) {
  if (!zitto) Voce.di(e.w);
  const car = Array.from(e.w).filter((c) => CHR.has(c));
  const es = esempiDi(e.w, 3);
  const k = S.srs[e.w];
  const giorni = k ? k[2] - oggi() : null;
  apriScheda([
    h("div", { class: "scheda-testa" },
      h("div", null, h("div", { class: "gr" }, hz(e.w, e.t)), h("div", { class: "py" }, e.py)),
      h("div", { class: "fila", style: "gap:0" }, btnSuono(e.w), h("button", { class: "suono", type: "button", "aria-label": "Ascolta lentamente", onclick: () => Voce.di(e.w, true), style: "font-size:12px;font-weight:700;width:auto;padding:0 8px" }, "lento")),
      btnChiudi()),
    h("p", { style: "font-size:1.15rem;font-weight:600" }, misto(e.it)),
    h("p", { class: "tenue piccolo-t fila", style: "gap:4px 16px" }, h("span", null, e.pos), dove(e) ? h("span", null, dove(e)) : null),
    car.length ? [h("h4", null, car.length > 1 ? "I caratteri" : "Il carattere"), h("div", { class: "pezzi" }, car.map((c) => { const ci = CHR.get(c); return h("button", { type: "button", onclick: () => schedaCarattere(c) }, h("b", { lang: "zh-Hans" }, c), h("small", { class: "py" }, ci.p), h("small", null, misto(ci.i))); }))] : null,
    es.length ? [h("h4", null, "In una frase"), h("ul", { class: "esempi" }, es.map((s) => h("li", null, h("div", null, frase(s, { fermo: true }), h("p", { class: "tr" }, s.i)), btnSuono(puro(s.z)))))] : null,
    e.tag !== "nome" ? h("div", { class: "fila" },
      k ? h("p", { class: "tenue piccolo-t" }, giorni <= 0 ? "È nel ripasso: da rivedere oggi." : "È nel ripasso: torna fra " + giorni + (giorni === 1 ? " giorno." : " giorni."))
        : h("button", { class: "btn sec piccolo", type: "button", onclick: (ev) => { aggiungiSrs(e.w); salva(); ev.target.replaceWith(h("p", { class: "tenue piccolo-t" }, "Aggiunta al ripasso.")); dipingiNav(); } }, "Metti nel ripasso")) : null,
  ]);
}
function schedaCarattere(c) {
  const ci = CHR.get(c); if (!ci) return;
  const r = riquadro(c, 220, { radicale: true });
  const msg = h("p", { class: "tenue piccolo-t", "aria-live": "polite" }, ci.n ? ci.n + (ci.n === 1 ? " tratto." : " tratti.") + " In rosso il radicale, quando c'è." : "");
  const quiz = (guida) => r.pronto.then((w) => {
    if (!w) return;
    if (guida) w.showOutline(); else w.hideOutline();
    msg.textContent = "Traccia i tratti con il dito, nell'ordine giusto.";
    w.quiz({ onComplete: (x) => { msg.textContent = x.totalMistakes ? "Fatto, con " + x.totalMistakes + (x.totalMistakes === 1 ? " errore." : " errori.") + " Riprova per fissarlo." : "Perfetto, nessun errore."; S.wr[c] = (S.wr[c] || 0) + 1; punti(1); salva(); w.showOutline(); } });
  });
  apriScheda([
    h("div", { class: "scheda-testa" }, h("div", null, h("div", { class: "py", style: "font-size:1.5rem" }, ci.p), h("p", { style: "font-weight:600" }, misto(ci.i))), btnSuono(c), btnChiudi()),
    h("div", { style: "align-self:center" }, r.el),
    msg,
    W.HanziWriter ? h("div", { class: "fila" },
      h("button", { class: "btn sec piccolo", type: "button", onclick: () => r.pronto.then((w) => { if (w) { w.cancelQuiz(); w.showOutline(); w.animateCharacter(); } }) }, "Guarda"),
      h("button", { class: "btn piccolo", type: "button", onclick: () => quiz(true) }, "Scrivi con la guida"),
      h("button", { class: "btn sec piccolo", type: "button", onclick: () => quiz(false) }, "Scrivi a memoria")) : null,
    ci.w && ci.w.length ? [h("h4", null, "Lo trovi in"), h("div", { class: "pezzi" }, ci.w.filter((w) => LEX.has(w)).map((w) => { const e = LEX.get(w); return h("button", { type: "button", onclick: () => schedaParola(e) }, h("b", { lang: "zh-Hans" }, w), h("small", { class: "py" }, e.py), h("small", null, misto(corto(e)))); }))] : null,
  ]);
  r.pronto.then((w) => { if (w && !W.matchMedia("(prefers-reduced-motion:reduce)").matches) w.animateCharacter(); });
}

/* ───────────────────────── ripasso a ripetizione dilazionata ───────────────────────── */
function aggiungiSrs(w, domani) { if (!S.srs[w]) S.srs[w] = [0, 250, oggi() + (domani ? 1 : 0), 0, 0, 0]; }
function votaSrs(w, v) {
  const k = S.srs[w] || [0, 250, oggi(), 0, 0, 0];
  let iv = k[0], e = k[1], n = k[3], l = k[4];
  if (v === 0) { l++; n = 0; iv = 0; e = Math.max(130, e - 20); }
  else {
    if (v === 1) { iv = n === 0 ? 1 : Math.max(1, Math.round(iv * 1.2)); e = Math.max(130, e - 15); }
    else if (v === 2) iv = n === 0 ? 1 : n === 1 ? 3 : Math.max(iv + 1, Math.round((iv * e) / 100));
    else { iv = n === 0 ? 3 : Math.max(iv + 2, Math.round((Math.max(iv, 1) * e) / 100 * 1.3)); e = Math.min(320, e + 15); }
    n++;
  }
  S.srs[w] = [iv, e, oggi() + iv, n, l, Date.now()];
}
const daRipassare = () => Object.keys(S.srs).filter((w) => LEX.has(w) && S.srs[w][2] <= oggi());
function prossimoIntervallo(w, v) {
  const k = S.srs[w] || [0, 250, 0, 0]; const iv = k[0], e = k[1], n = k[3];
  if (v === 0) return "subito";
  const g = v === 1 ? (n === 0 ? 1 : Math.max(1, Math.round(iv * 1.2))) : v === 2 ? (n === 0 ? 1 : n === 1 ? 3 : Math.max(iv + 1, Math.round((iv * e) / 100))) : (n === 0 ? 3 : Math.max(iv + 2, Math.round((Math.max(iv, 1) * e) / 100 * 1.3)));
  return g === 1 ? "domani" : "fra " + g + " giorni";
}

/* ───────────────────────── stato dell'interfaccia ───────────────────────── */
const UI = { tab: "dialogo", tabDi: "", sess: null, rip: null, cerca: "", filtro: "tutte", conv: "", livello: 0 };
const fatta = (id) => !!S.done[id];
const prossima = () => { let ult = -1; FERMATE.forEach((f, i) => { if (fatta(f.id)) ult = i; }); return FERMATE.find((f, i) => i > ult && !fatta(f.id)) || FERMATE.find((f) => !fatta(f.id)) || null; };
const vicina = (st, d) => { const i = FERMATE.indexOf(st) + d; return FERMATE[i] || null; };
const rotta = () => (location.hash || "").replace(/^#/, "").toLowerCase() || "mappa";
function vai(r) { if (rotta() === r) disegna(); else location.hash = r; }
const vista = $("#vista");

/* ───────────────────────── navigazione ───────────────────────── */
const NAV = [["mappa", "Mappa", "mappa"], ["ripasso", "Ripasso", "carte"], ["scrittura", "Scrittura", "penna"], ["dizionario", "Dizionario", "libro"], ["altro", "Altro", "altro"]];
function dipingiNav() {
  const r = rotta();
  const quale = r === "ripasso" || r === "scrittura" || r === "dizionario" ? r : ["altro", "toni", "numeri", "pinyin", "crediti"].includes(r) ? "altro" : "mappa";
  const n = daRipassare().length;
  $("#nav").replaceChildren.apply($("#nav"), NAV.map((x) => h("a", { href: "#" + x[0], "aria-current": x[0] === quale ? "page" : null }, ico(x[2]), h("span", null, x[1]), x[0] === "ripasso" && n ? h("span", { class: "conto", "aria-label": n + " da ripassare" }, n > 99 ? "99+" : n) : null)));
  const s = serie();
  $("#serie").replaceChildren.apply($("#serie"), s ? [h("b", null, s), s === 1 ? " giorno di fila" : " giorni di fila"] : []);
}

/* ───────────────────────── il pannello-fermata ───────────────────────── */
function segnale(st, o) {
  o = o || {};
  const prec = vicina(st, -1), succ = vicina(st, 1);
  return h("header", { class: "segnale ln" + cl(st.linea) },
    h("div", { class: "segnale-su" },
      h("div", { class: "segnale-riga" }, h("span", { class: "pallino" }, st.linea), h("span", null, o.sopra || (st.k === "v" ? "Linea " + st.linea : "Linea " + st.linea + ", fermata " + st.num + " di " + st.tot))),
      h("h1", { class: "segnale-nome", lang: "zh-Hans" }, st.z),
      h("p", { class: "segnale-py" }, st.p),
      h("p", { class: "segnale-it" }, st.i),
      st.sub ? h("p", { class: "segnale-sub" }, st.sub) : null,
      o.azione || null),
    h("div", { class: "binario" },
      prec && !o.soloAvanti ? h("a", { href: "#" + prec.id, "aria-label": "Fermata precedente: " + prec.i }, "‹", h("span", { lang: prec.k === "v" ? null : "zh-Hans" }, prec.k === "v" ? prec.i : prec.z)) : h("span"),
      succ && !o.soloAvanti ? h("a", { class: "dx", href: "#" + succ.id, "aria-label": "Fermata successiva: " + succ.i }, h("span", { lang: succ.k === "v" ? null : "zh-Hans" }, succ.k === "v" ? succ.i : succ.z), "›") : h("span", { class: "dx" }, o.sotto || "")));
}

/* ───────────────────────── mappa ───────────────────────── */
function vistaMappa() {
  const p = prossima();
  const iniziato = Object.keys(S.done).length > 0;
  const root = h("div", { class: "vista" });
  if (p) root.append(segnale(p, { soloAvanti: true, sopra: h("span", null, h("span", { lang: "zh-Hans" }, "下一站"), "  Prossima fermata"), sotto: "Linea " + p.linea + (p.k === "v" ? "" : ", fermata " + p.num + " di " + p.tot), azione: h("a", { class: "btn", href: "#" + p.id }, iniziato ? "Riprendi il viaggio" : "Si parte") }));
  else root.append(h("header", { class: "segnale ln4" }, h("div", { class: "segnale-su" }, h("h1", { class: "segnale-nome", lang: "zh-Hans" }, "终点站"), h("p", { class: "segnale-py" }, "zhōngdiǎnzhàn"), h("p", { class: "segnale-it" }, "Capolinea: hai percorso tutte le fermate"), h("p", { class: "segnale-sub" }, "Continua con il ripasso per non perdere quello che hai imparato."), h("a", { class: "btn", href: "#ripasso" }, "Vai al ripasso")), h("div", { class: "binario" }, h("span", null, LIVELLI.reduce((a, l) => a + l.parole, 0) + " parole, " + LIVELLI.reduce((a, l) => a + l.caratteri, 0) + " caratteri"))));
  if (!iniziato) root.append(h("p", { style: "max-width:60ch" }, "Cinese mandarino per chi parla italiano, da zero al livello " + LIVELLI[LIVELLI.length - 1].nome + ". " + inLettere(FOND.length).replace(/^./, (c) => c.toUpperCase()) + " fermate di fondamenta su toni, pinyin e caratteri, poi " + inLettere(LINEE.length - 1) + " linee di lezioni. Segui l'ordine della mappa, oppure tocca la fermata che ti serve."));
  const nr = daRipassare().length, np = Object.keys(S.srs).length, nf = FERMATE.filter((f) => f.k !== "v" && fatta(f.id)).length;
  root.append(h("p", { class: "stato" },
    h("span", null, h("b", null, nf), " fermate su " + FERMATE.filter((f) => f.k !== "v").length),
    h("span", null, h("b", null, np), np === 1 ? " parola nel ripasso" : " parole nel ripasso"),
    nr ? h("a", { href: "#ripasso" }, nr + (nr === 1 ? " da ripassare oggi" : " da ripassare oggi")) : null));
  // con più livelli la mappa ne mostra uno alla volta (le fondamenta stanno col primo): si parte da quello della prossima fermata
  let lvVisto = UI.livello || (p && p.lv) || 1;
  if (!LIVELLI.some((l) => l.n === lvVisto)) lvVisto = LIVELLI[0].n;
  if (LIVELLI.length > 1) root.append(h("div", { class: "schede livelli", role: "tablist" }, LIVELLI.map((l) => h("button", { type: "button", role: "tab", "aria-selected": l.n === lvVisto ? "true" : "false", onclick: () => { UI.livello = l.n; disegna(); } }, l.nome))));
  for (const ln of LINEE.filter((x) => x.lv === lvVisto || (x.lv === 0 && lvVisto === LIVELLI[0].n))) {
    const ff = FERMATE.filter((f) => f.linea === ln.n);
    const vere = ff.filter((f) => f.k !== "v"), fatte = vere.filter((f) => fatta(f.id)).length;
    root.append(h("section", { class: "linea ln" + cl(ln.n) },
      h("h2", null, h("span", { class: "pallino" }, ln.n), "Linea " + ln.n + ": " + ln.nome, h("small", null, fatte + " di " + vere.length)),
      h("p", { class: "di" }, ln.di),
      h("ol", { class: "fermate" }, ff.map((f) => {
        const d = S.done[f.id];
        return h("li", { class: (f.k === "v" ? "scambio " : "") + (d ? "fatta" : p && p.id === f.id ? "prossima" : "") },
          h("a", { href: "#" + f.id }, h("span", { class: "nodo" }, d ? ico("ok") : null),
            h("span", { class: "nome", lang: f.k === "v" ? null : "zh-Hans" }, f.k === "v" ? f.i : f.z),
            h("span", { class: "it" }, f.k === "v" ? f.sub : f.i),
            d && f.k !== "f" ? h("span", { class: "esito" }, d[0] + " su 100") : null));
      }))));
  }
  return root;
}

/* ───────────────────────── fondamenta ───────────────────────── */
function vistaFondamenta(st) {
  const f = FOND.find((x) => x.id === st.id);
  const corpo = h("div", { class: "testo ln0", html: f.html });
  attivaContenuto(corpo);
  const succ = vicina(st, 1);
  return h("div", { class: "vista" }, segnale(st), corpo,
    h("div", { class: "fila" },
      h("button", { class: "btn", type: "button", onclick: () => { if (!fatta(st.id)) { S.done[st.id] = [100, Date.now()]; punti(10); salva(); } vai(succ ? succ.id : "mappa"); } }, fatta(st.id) ? "Vai alla prossima fermata" : "Fermata fatta, avanti"),
      h("a", { class: "btn sec", href: "#mappa" }, "Torna alla mappa")));
}
function attivaContenuto(root) {
  attivaCn(root);
  marcaCinese(root);
  $$("table", root).forEach((t) => { if (!t.parentElement.classList.contains("tab")) { const w = h("div", { class: "tab" }); t.replaceWith(w); w.append(t); } });
  $$(".quiz", root).forEach((q) => $$("button", q).forEach((b) => { b.type = "button"; b.addEventListener("click", () => { if (q.classList.contains("risolto")) return; const ok = b.hasAttribute("data-ok"); b.classList.add(ok ? "giusta" : "sbagliata"); if (!ok) $$("button[data-ok]", q).forEach((x) => x.classList.add("giusta")); q.classList.add("risolto"); }); }));
  $$("[data-w]", root).forEach((el) => {
    const w = el.dataset.w;
    if (w === "toni") wToni(el);
    else if (w === "allenatoni") wAllenaToni(el);
    else if (w === "scrivi") wScrivi(el);
    else if (w === "numeri") wNumeri(el, Number(el.dataset.max) || 99);
  });
}
const TONI_MA = [[1, "妈", "mā", "mamma"], [2, "麻", "má", "canapa"], [3, "马", "mǎ", "cavallo"], [4, "骂", "mà", "sgridare"], [0, "吗", "ma", "domanda"]];
const CURVA = { 1: [[0, 5], [1, 5]], 2: [[0, 3], [1, 5]], 3: [[0, 2.2], [0.45, 1], [1, 3.8]], 4: [[0, 5], [1, 1]], 0: [[0.35, 2.5], [0.65, 2.4]] };
function wToni(el) {
  const NS = "http://www.w3.org/2000/svg", Wd = 340, Ht = 178, col = 64, y = (l) => 150 - (l - 1) * 30;
  const svg = D.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 " + Wd + " " + Ht); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Le curve dei quattro toni e del tono neutro");
  let righe = "", curve = "", testi = "";
  for (let l = 1; l <= 5; l++) righe += '<line x1="6" x2="' + (Wd - 6) + '" y1="' + y(l) + '" y2="' + y(l) + '"/>';
  TONI_MA.forEach((t, i) => {
    const x0 = 18 + i * col, pts = CURVA[t[0]].map((p) => [x0 + p[0] * 46, y(p[1])]);
    const d = pts.length === 3 ? "M" + pts[0] + " Q" + pts[1][0] + " " + (pts[1][1] + 26) + " " + pts[2] : "M" + pts[0] + " L" + pts[pts.length - 1];
    curve += '<path d="' + d + '" stroke="var(--t' + t[0] + ')" data-i="' + i + '" tabindex="0" role="button" aria-label="Melodia del ' + (t[0] ? t[0] + "º tono" : "tono neutro") + '"/>';
    testi += '<text x="' + (x0 + 23) + '" y="174" text-anchor="middle">' + t[2] + "</text>";
  });
  svg.innerHTML = '<g class="righe">' + righe + '</g><text x="8" y="20">voce acuta</text><text x="8" y="' + (y(1) - 6) + '">voce grave</text><g class="curve">' + curve + "</g>" + testi;
  const suona = (i) => { Nota.suona(TONI_MA[i][0]); };
  svg.addEventListener("click", (e) => { const p = e.target.closest("path"); if (p) suona(Number(p.dataset.i)); });
  svg.addEventListener("keydown", (e) => { const p = e.target.closest("path"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); suona(Number(p.dataset.i)); } });
  el.className = "wtoni";
  el.replaceChildren(svg, h("div", { class: "par-t" }, TONI_MA.map((t, i) => h("button", { type: "button", style: "--c:var(--t" + t[0] + ")", onclick: () => { if (Voce.puo()) Voce.di(t[1], true); else suona(i); } }, h("b", { lang: "zh-Hans" }, t[1]), h("span", { class: "py t" + t[0] }, t[2]), h("small", null, t[3])))),
    h("p", { class: "tenue piccolo-t", style: "margin-top:8px" }, "Tocca una curva per sentire solo la melodia, una parola per sentire la voce."));
}
const SERIE_TONI = ["妈麻马骂", "八拔把爸", "搭达打大", "汤糖躺烫", "一姨椅意", "屋无五物", "师十使是", "飞肥匪费", "青晴请庆", "通同桶痛", "锅国果过", "鸡急几记", "先咸险现", "优油有又", "猪竹主住", "烟盐眼燕", "逼鼻笔必", "夫福府父", "方房访放", "灰回悔会", "温文稳问", "星形醒姓", "七骑起气", "接节姐借", "猫毛卯帽", "央羊养样"];
function wAllenaToni(el) {
  let tono = 0, car = "", n = 0, giuste = 0, risposto = false;
  const stato = h("p", { class: "tenue piccolo-t", "aria-live": "polite" }, "Dieci ascolti. Tocca per cominciare.");
  const ascolta = () => { if (Voce.puo()) Voce.di(car, true); else Nota.suona(tono); };
  const nuova = () => { const s = SERIE_TONI[caso(SERIE_TONI.length)]; tono = 1 + caso(4); car = Array.from(s)[tono - 1]; risposto = false; $$("button", scelte).forEach((b) => (b.className = "")); n++; stato.textContent = "Ascolto " + n + " di 10. Che tono è?"; ascolta(); };
  const scelte = h("div", { class: "scelte" }, [1, 2, 3, 4].map((t) => {
    const p = CURVA[t].map((q) => [4 + q[0] * 36, 26 - (q[1] - 1) * 5.5]);
    const d = p.length === 3 ? "M" + p[0] + " Q" + p[1][0] + " " + (p[1][1] + 6) + " " + p[2] : "M" + p[0] + " L" + p[1];
    return h("button", { type: "button", style: "--c:var(--t" + t + ")", html: '<svg viewBox="0 0 44 30" aria-hidden="true"><path d="' + d + '"/></svg><span>' + t + "º</span>", onclick: (ev) => {
      if (!n || risposto) return; risposto = true;
      const b = ev.currentTarget, ok = t === tono;
      if (ok) giuste++;
      b.classList.add(ok ? "giusta" : "sbagliata"); if (!ok) $$("button", scelte)[tono - 1].classList.add("giusta");
      stato.textContent = (ok ? "Giusto: " : "Era il " + tono + "º tono: ") + car + (n >= 10 ? ". Fine: " + giuste + " su 10." : ".");
      vai2.textContent = n >= 10 ? "Ricomincia" : "Avanti"; if (n >= 10) { punti(giuste >= 7 ? 5 : 2); salva(); }
    } });
  }));
  const vai2 = h("button", { class: "btn piccolo", type: "button", onclick: () => { if (n >= 10 && risposto) { n = 0; giuste = 0; } if (!n || risposto) nuova(); } }, "Comincia");
  el.className = "allena";
  el.replaceChildren(stato, h("div", { class: "fila" }, vai2, h("button", { class: "btn sec piccolo", type: "button", onclick: () => { if (n) ascolta(); } }, ico("suono"), " Riascolta")), scelte,
    Voce.puo() ? null : h("p", { class: "tenue piccolo-t" }, "Senza una voce cinese sul dispositivo sentirai la melodia del tono al posto della sillaba."));
}
function wScrivi(el) {
  const car = Array.from(el.dataset.c || "");
  const riga = h("div", { class: "scrivi-riga" });
  const lato = car.length > 2 ? 84 : 104;
  const rr = car.map((c) => { const r = riquadro(c, lato); riga.append(h("button", { type: "button", "aria-label": "Rivedi come si scrive " + c, onclick: () => r.pronto.then((w) => { if (w) w.animateCharacter(); }) }, r.el)); return r; });
  el.replaceChildren(riga);
  if ("IntersectionObserver" in W && !W.matchMedia("(prefers-reduced-motion:reduce)").matches) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); rr.forEach((r, i) => r.pronto.then((w) => { if (w) setTimeout(() => w.animateCharacter(), i * 900); })); } }, { root: vista, threshold: 0.6 });
    io.observe(el);
  }
}
let nWid = 0;
function wNumeri(el, max) {
  const id = "num-" + ++nWid;
  let n = max > 99 ? 350 : 25;
  const N = h("div", { class: "n" }), Z = h("div", { class: "z", lang: "zh-Hans" }), P = h("div", { class: "py" }), Sp = h("p", { class: "tenue piccolo-t" });
  const cursore = h("input", { type: "range", id: id, min: 0, max: max, value: n, "aria-label": "Scegli un numero" });
  const mostra = () => {
    const z = numZh(n); N.textContent = n; Z.textContent = z; P.textContent = numPy(z); cursore.value = n;
    const q = Math.floor(n / 1000), b = Math.floor((n % 1000) / 100), t = Math.floor((n % 100) / 10), u = n % 10;
    Sp.textContent = n < 11 ? "" : [q ? q + " × 1000" : "", b ? b + " × 100" : "", t ? t + " × 10" : "", u ? String(u) : ""].filter(Boolean).join(" + ");
  };
  cursore.addEventListener("input", () => { n = Number(cursore.value); mostra(); });
  el.className = "numeri";
  el.replaceChildren(h("div", { class: "fila", style: "justify-content:space-between" }, N, h("button", { class: "suono", type: "button", "aria-label": "Ascolta il numero", onclick: () => Voce.di(numZh(n)) }, ico("suono"))), Z, P, Sp, cursore,
    h("div", { class: "fila" }, h("button", { class: "btn sec piccolo", type: "button", onclick: () => { n = Math.max(0, n - 1); mostra(); } }, "− 1"), h("button", { class: "btn sec piccolo", type: "button", onclick: () => { n = Math.min(max, n + 1); mostra(); } }, "+ 1"), h("button", { class: "btn sec piccolo", type: "button", onclick: () => { n = caso(max + 1); mostra(); Voce.puo() && Voce.di(numZh(n)); } }, "Un numero a caso")));
  mostra();
}

/* ───────────────────────── lezione ───────────────────────── */
const SCHEDE = [["dialogo", "Dialogo"], ["parole", "Parole"], ["grammatica", "Grammatica"], ["caratteri", "Caratteri"], ["esercizi", "Esercizi"]];
function interruttore(testo, chiave) {
  return h("button", { class: "int", type: "button", "aria-pressed": S.set[chiave] ? "true" : "false", onclick: (e) => { S.set[chiave] = S.set[chiave] ? 0 : 1; S.set.t = Date.now(); salva(); e.currentTarget.setAttribute("aria-pressed", S.set[chiave] ? "true" : "false"); classiVista(); } }, testo);
}
function classiVista() { vista.classList.toggle("senza-py", !S.set.py); vista.classList.toggle("senza-colori", !S.set.col); vista.classList.toggle("senza-tr", !S.set.tr); }
function vistaLezione(st) {
  const L = LEZ.find((l) => l.n === st.n);
  if (UI.tabDi !== st.id) { UI.tabDi = st.id; UI.tab = "dialogo"; }
  S.last = { id: st.id, t: Date.now() }; salvaLocale();
  const corpo = h("div", { class: "pannello ln" + cl(st.linea) });
  const mostra = () => { corpo.replaceChildren(({ dialogo: tabDialogo, parole: tabParole, grammatica: tabGrammatica, caratteri: tabCaratteri, esercizi: tabEsercizi })[UI.tab](L, st)); };
  const barra = h("div", { class: "schede ln" + cl(st.linea), role: "tablist" }, SCHEDE.map((s) => h("button", { type: "button", role: "tab", "aria-selected": UI.tab === s[0] ? "true" : "false", onclick: (e) => { UI.tab = s[0]; $$("button", barra).forEach((b) => b.setAttribute("aria-selected", b === e.currentTarget ? "true" : "false")); Voce.ferma(); mostra(); } }, s[1])));
  mostra();
  return h("div", { class: "vista" }, segnale(st), barra, corpo);
}
function tabDialogo(L) {
  const box = h("div", { class: "pannello" });
  box.append(h("ul", { class: "obiettivi" }, L.goals.map((g) => h("li", null, misto(g)))));
  box.append(h("div", { class: "fila" }, interruttore("Pinyin", "py"), interruttore("Traduzione", "tr"), interruttore("Voce lenta", "rate")));
  L.dia.forEach((d) => {
    const lista = h("ol", { class: "battute" }, d.r.map((r) => h("li", null, h("span", { class: "chi", lang: /[一-鿿]/.test(r.w) ? "zh-Hans" : null }, r.w), h("div", { class: "detto" }, frase(r), h("p", { class: "tr" }, r.i)), btnSuono(puro(r.z)))));
    const tutto = h("button", { class: "btn sec piccolo", type: "button", onclick: async () => {
      Voce.ferma(); const mio = Voce.turno; const righe = $$("li", lista);
      for (let i = 0; i < d.r.length; i++) { if (Voce.turno !== mio) break; righe.forEach((x) => x.classList.remove("parla")); righe[i].classList.add("parla"); righe[i].scrollIntoView({ block: "nearest", behavior: "smooth" }); const ok = await Voce.di(puro(d.r[i].z)); if (!ok) break; await new Promise((r) => setTimeout(r, 350)); }
      righe.forEach((x) => x.classList.remove("parla"));
    } }, ico("suono"), " Ascolta tutto");
    box.append(h("section", { class: "dialogo" }, h("h3", null, d.ti), h("p", { class: "scena" }, d.sc), h("div", null, tutto), lista));
  });
  box.append(h("div", { class: "fila" }, h("button", { class: "btn", type: "button", onclick: () => { UI.tab = "parole"; disegna(); } }, "Continua con le parole")));
  return box;
}
function rigaParola(e) {
  return h("li", null, btnSuono(e.w),
    h("button", { class: "par", type: "button", onclick: () => schedaParola(e) }, h("span", { class: "hzp" }, hz(e.w, e.t)), h("span", { class: "py" }, e.py), h("span", { class: "sig" }, misto(e.it))),
    h("span", { class: "cat" }, e.tag === "extra" ? "in più" : e.tag === "deriv" ? "derivata" : e.pos));
}
function tabParole(L) {
  const ws = L.words.map((w) => LEX.get(w)).filter(Boolean);
  const mancano = ws.filter((e) => !S.srs[e.w]).length;
  return h("div", { class: "pannello" },
    h("p", { class: "tenue" }, ws.length + " parole nuove. Tocca una parola per vedere i caratteri e gli esempi."),
    h("ul", { class: "lessico" }, ws.map(rigaParola)),
    h("div", { class: "fila" },
      mancano ? h("button", { class: "btn sec", type: "button", onclick: (ev) => { ws.forEach((e) => aggiungiSrs(e.w)); salva(); dipingiNav(); ev.currentTarget.replaceWith(h("span", { class: "tenue" }, "Parole aggiunte al ripasso.")); } }, "Metti queste parole nel ripasso") : h("span", { class: "tenue" }, "Queste parole sono già nel ripasso."),
      h("button", { class: "btn", type: "button", onclick: () => { UI.tab = "grammatica"; disegna(); } }, "Continua con la grammatica")));
}
function listaEsempi(es) {
  return h("ul", { class: "esempi" }, es.map((s) => h("li", null, h("div", null, frase(s), h("p", { class: "tr" }, s.i)), btnSuono(puro(s.z)))));
}
function tabGrammatica(L) {
  const box = h("div", { class: "pannello" });
  L.gr.forEach((g) => { const t = h("div", { class: "testo", html: g.h }); box.append(h("section", { class: "punto" }, h("h3", null, misto(g.ti)), t, g.es.length ? listaEsempi(g.es) : null)); });
  if (L.nota) box.append(h("aside", { class: "nota-c" }, h("h3", null, L.nota.ti), h("div", { class: "testo", html: L.nota.h })));
  box.append(h("div", { class: "fila" }, h("button", { class: "btn", type: "button", onclick: () => { UI.tab = "caratteri"; disegna(); } }, "Continua con i caratteri")));
  attivaContenuto(box);
  return box;
}
function tabCaratteri(L) {
  const cs = Array.from(CHR.values()).filter((c) => c.l === L.n);
  const box = h("div", { class: "pannello" });
  if (!cs.length) box.append(h("p", { class: "tenue" }, "In questa fermata non ci sono caratteri nuovi: le parole sono fatte di caratteri che conosci già. Se qualcuno ti sfugge, lo trovi nella sezione Scrittura."));
  else {
    box.append(h("p", { class: "tenue" }, cs.length + (cs.length === 1 ? " carattere nuovo." : " caratteri nuovi.") + " Tocca un carattere per vederlo nascere tratto per tratto e provare a scriverlo."));
    box.append(h("div", { class: "caratteri" }, cs.map((c) => h("button", { class: "car", type: "button", onclick: () => schedaCarattere(c.c) }, riquadro(c.c, 84).el, h("span", { class: "py" }, c.p), h("span", { class: "sig" }, misto(c.i))))));
  }
  box.append(h("div", { class: "fila" }, h("button", { class: "btn", type: "button", onclick: () => { UI.tab = "esercizi"; disegna(); } }, "Vai agli esercizi")));
  return box;
}
function tabEsercizi(L, st) {
  const d = S.done[st.id], succ = vicina(st, 1);
  return h("div", { class: "pannello" },
    h("p", null, "Una quindicina di domande su parole, toni, frasi e ascolto di questa fermata. Quelle che sbagli tornano alla fine. Con 70 punti su 100 la fermata è completata e le parole entrano nel ripasso."),
    d ? h("p", { class: "tenue" }, "Il tuo risultato migliore: " + d[0] + " su 100.") : null,
    h("div", { class: "fila" },
      h("button", { class: "btn", type: "button", onclick: () => { UI.sess = nuovaSessione(st.id, sessioneLezione(L), st.linea, false); disegna(); } }, d ? "Rifai gli esercizi" : "Comincia gli esercizi"),
      d && succ ? h("a", { class: "btn sec", href: "#" + succ.id }, "Prossima fermata") : null));
}

/* ───────────────────────── esercizi: costruzione ───────────────────────── */
const corto = (e) => e.it.split(";")[0].trim();
const bacino = (n) => Array.from(LEX.values()).filter((e) => e.tag !== "nome" && e.l > 0 && e.l <= n);
function distrattori(e, pool, n, uguale) {
  const cand = pool.filter((x) => x.w !== e.w && !uguale(x));
  const a = mescola(cand.filter((x) => x.pos === e.pos)), b = mescola(cand.filter((x) => x.pos !== e.pos));
  const out = [], visti = new Set([corto(e)]);
  for (const x of a.concat(b)) { const k = corto(x); if (visti.has(k)) continue; visti.add(k); out.push(x); if (out.length === n) break; }
  return out;
}
function conRisposta(giusta, altre) { const opts = mescola([giusta].concat(altre)); return { opts: opts, a: opts.indexOf(giusta) }; }
function dZhIt(e, pool) { const r = conRisposta(corto(e), distrattori(e, pool, 3, (x) => corto(x) === corto(e)).map(corto)); return { k: "mc", pk: "zh", pw: e.w, ok: "it", opts: r.opts, a: r.a, fbw: e.w, ist: "Che cosa vuol dire?" }; }
function dItZh(e, pool) { const r = conRisposta(e.w, distrattori(e, pool, 3, (x) => corto(x) === corto(e)).map((x) => x.w)); return { k: "mc", pk: "it", pt: e.it, ok: "zh", opts: r.opts, a: r.a, fbw: e.w, ist: "Come si dice in cinese?" }; }
function dAudio(e, pool) {
  const lung = Array.from(e.w).length;
  let p = pool.filter((x) => Array.from(x.w).length === lung); if (p.length < 6) p = pool;
  const r = conRisposta(e.w, distrattori(e, p, 3, (x) => x.py.toLowerCase() === e.py.toLowerCase()).map((x) => x.w));
  return { k: "mc", pk: "audio", pa: e.w, ok: "zh", opts: r.opts, a: r.a, fbw: e.w, ist: "Che parola senti?" };
}
function variantiTono(e) {
  const pezzi = e.sy.split("|"), toni = pezzi.map(tonoDi), out = new Set();
  let giri = 0;
  while (out.size < 3 && giri++ < 80) {
    const tt = toni.slice(), k = caso(pezzi.length);
    let nt; do { nt = 1 + caso(4); } while (nt === tt[k]); tt[k] = nt;
    if (pezzi.length > 1 && Math.random() < 0.3) { const k2 = caso(pezzi.length); let n2; do { n2 = 1 + caso(4); } while (n2 === tt[k2]); tt[k2] = n2; }
    const v = pezzi.map((p, i) => { const m = p.match(/^([^A-Za-züÀ-ǜ]*)(.*)$/); return m[1] + segna(nudo(m[2]), tt[i]); }).join("");
    if (v !== e.py) out.add(v);
  }
  return Array.from(out);
}
function dTono(e) { const r = conRisposta(e.py, variantiTono(e)); return { k: "mc", pk: "tono", pw: e.w, pt: corto(e), ok: "py", opts: r.opts, a: r.a, fbw: e.w, ist: "Qual è il pinyin con i toni giusti?" }; }
function dCloze(c) { const tok = c.z.split("|")[c.b].replace(PUNT, "").replace(/\+/g, ""); const r = conRisposta(tok, c.o.slice(0, 3)); return { k: "mc", pk: "cloze", s: { z: c.z, p: c.p, t: c.t, i: c.i }, b: c.b, ok: "zh", opts: r.opts, a: r.a, fbs: { z: c.z, p: c.p, t: c.t, i: c.i }, ist: "Completa la frase" }; }
function dFrase(s, tutte, audio) {
  const altre = []; const visti = new Set([s.i]);
  for (const x of mescola(tutte.slice())) { if (visti.has(x.i)) continue; visti.add(x.i); altre.push(x.i); if (altre.length === 3) break; }
  const r = conRisposta(s.i, altre);
  return { k: "mc", pk: audio ? "audiofrase" : "frase", s: s, ok: "it", opts: r.opts, a: r.a, fbs: s, ist: audio ? "Che cosa senti?" : "Che cosa vuol dire questa frase?" };
}
function dOrdine(s) {
  const toks = s.z.split("|").map((t) => t.replace(PUNT, "")), pys = s.p.split("|").map((t) => t.replace(/[“”(),.?!:;…—]/g, "").toLowerCase());
  const tess = toks.map((t, i) => ({ z: t.replace(/\+/g, ""), p: pys[i], i: i }));
  let ord = mescola(tess.slice()), giri = 0;
  while (ord.map((x) => x.z).join("|") === tess.map((x) => x.z).join("|") && giri++ < 8) ord = mescola(tess.slice());
  return { k: "ord", s: s, tess: ord, sol: tess.map((x) => x.z), fbs: s, ist: "Metti le parole in ordine" };
}
function dAbbina(ws) { const c = ws.map((e) => [e.w, corto(e)]); return { k: "abb", coppie: c, sx: mescola(c.map((x) => x[0])), dx: mescola(c.map((x) => x[1])), ist: "Abbina ogni parola al suo significato" }; }
function dScrivi(e) { return { k: "scr", w: e.w, fbw: e.w, ist: "Scrivi il pinyin con i numeri dei toni, per esempio ni3 hao3" }; }
const frasiDi = (L) => { const a = []; L.dia.forEach((d) => d.r.forEach((r) => a.push(r))); L.fr.forEach((r) => a.push(r)); return a.filter((s) => s.z.split("|").length >= 2); };
const ordinabili = (L) => L.fr.concat(L.dia.reduce((a, d) => a.concat(d.r), [])).filter((s) => { const n = s.z.split("|").length; return n >= 3 && n <= 8 && !/[。？！].+/.test(s.z.replace(/[。？！”]+$/, "")); });
function sessioneLezione(L) {
  const pool = bacino(L.n), ws = L.words.map((w) => LEX.get(w)).filter(Boolean), giro = mescola(ws.slice());
  let k = 0; const prox = () => giro[k++ % giro.length];
  const qs = [];
  for (let i = 0; i < Math.min(4, giro.length); i++) qs.push(dZhIt(prox(), pool));
  for (let i = 0; i < 3; i++) qs.push(dItZh(prox(), pool));
  const udibili = mescola(ws.filter((e) => !OMOFONI.has(e.w)));
  if (Voce.ascolto()) udibili.slice(0, 2).forEach((e) => qs.push(dAudio(e, pool)));
  pesca(ws, 2).forEach((e) => qs.push(dTono(e)));
  if (ws.length >= 4) qs.push(dAbbina(pesca(ws.filter((e, i, a) => a.findIndex((x) => corto(x) === corto(e)) === i), 5)));
  qs.push(dScrivi(prox()));
  pesca(L.cz, 3).forEach((c) => qs.push(dCloze(c)));
  pesca(ordinabili(L), 2).forEach((s) => qs.push(dOrdine(s)));
  const fr = frasiDi(L);
  if (fr.length >= 4) qs.push(dFrase(pesca(fr, 1)[0], fr, Voce.ascolto()));
  const vecchie = pool.filter((e) => e.l < L.n);
  pesca(vecchie, 2).forEach((e) => qs.push(Math.random() < 0.5 ? dZhIt(e, pool) : dItZh(e, pool)));
  const testa = qs.splice(0, 3);
  return testa.concat(mescola(qs));
}
function sessioneVerifica(lezioni, grande) {
  const maxN = Math.max.apply(null, lezioni.map((l) => l.n)), pool = bacino(maxN);
  const ws = mescola(lezioni.reduce((a, L) => a.concat(L.words.map((w) => LEX.get(w)).filter(Boolean)), []));
  const m = grande ? 1.5 : 1, qs = [];
  let k = 0; const prox = () => ws[k++ % ws.length];
  for (let i = 0; i < Math.round(6 * m); i++) qs.push(dZhIt(prox(), pool));
  for (let i = 0; i < Math.round(4 * m); i++) qs.push(dItZh(prox(), pool));
  for (let i = 0; i < 2; i++) { const e = prox(); qs.push(Voce.ascolto() && !OMOFONI.has(e.w) ? dAudio(e, pool) : dTono(e)); }
  pesca(lezioni.reduce((a, L) => a.concat(L.cz), []), Math.round(4 * m)).forEach((c) => qs.push(dCloze(c)));
  pesca(lezioni.reduce((a, L) => a.concat(ordinabili(L)), []), Math.round(3 * m)).forEach((s) => qs.push(dOrdine(s)));
  const fr = lezioni.reduce((a, L) => a.concat(frasiDi(L)), []);
  pesca(fr, grande ? 3 : 1).forEach((s) => qs.push(dFrase(s, fr, false)));
  return mescola(qs);
}
function nuovaSessione(id, qs, linea, verifica) { return { id: id, vista: id, qs: qs, i: 0, j: 0, fase: "prima", rifare: [], ok: 0, risposto: false, sbagli: [], linea: linea, verifica: !!verifica, fine: false, pct: 0 }; }

/* ───────────────────────── esercizi: schermo ───────────────────────── */
function vistaSessione() {
  const s = UI.sess;
  if (s.fine) return vistaEsito(s);
  const idx = s.fase === "ripeti" ? s.rifare[s.j] : s.i, q = s.qs[idx];
  const tot = s.qs.length + s.rifare.length, fatto = s.fase === "ripeti" ? s.qs.length + s.j : s.i;
  const root = h("div", { class: "vista sessione ln" + cl(s.linea) });
  root.append(h("div", { class: "sess-top" }, h("div", { class: "barra", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": tot, "aria-valuenow": fatto, "aria-label": "Domanda " + (fatto + 1) + " di " + tot }, h("i", { style: "width:" + Math.round((fatto / tot) * 100) + "%" })), h("button", { class: "esci", type: "button", onclick: () => { UI.sess = null; disegna(); } }, "Esci")));
  if (s.fase === "ripeti") root.append(h("p", { class: "tenue piccolo-t" }, "Rivediamo quelle sbagliate."));
  root.append(h("p", { class: "ist" }, q.ist));
  const zona = h("div", { class: "pannello", style: "gap:16px" }); root.append(zona);
  const fine = h("div"); root.append(fine);
  const chiudi = (ok, extra) => {
    if (s.risposto) return; s.risposto = true;
    if (s.fase === "prima") { if (ok) s.ok++; else { if (!s.verifica) s.rifare.push(s.i); s.sbagli.push(q.fbw || (q.fbs ? puro(q.fbs.z) : "")); } }
    const sol = [];
    if (q.fbw && LEX.has(q.fbw)) { const e = LEX.get(q.fbw); sol.push(h("div", { class: "sol" }, h("span", { class: "hzp", style: "font-size:1.6rem" }, hz(e.w, e.t)), h("span", { class: "py" }, e.py), h("span", null, corto(e)), btnSuono(e.w))); if (S.set.auto && q.pk !== "it" && Voce.puo()) Voce.di(e.w); }
    else if (q.fbs) { sol.push(h("div", { class: "sol" }, h("div", null, frase(q.fbs, { fermo: true }), h("p", { class: "tr" }, q.fbs.i)), btnSuono(puro(q.fbs.z)))); if (S.set.auto && Voce.puo()) Voce.di(puro(q.fbs.z)); }
    const av = h("button", { class: "btn", type: "button", onclick: avanti }, "Avanti");
    fine.replaceChildren(h("div", { class: "riscontro" + (ok ? "" : " no"), role: "status" }, h("h3", null, ok ? "Giusto" : "Non ancora"), extra ? h("p", null, extra) : null, sol, av));
    av.focus({ preventScroll: true }); av.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  ({ mc: dMc, ord: dOrd, abb: dAbb, scr: dScr })[q.k](q, zona, chiudi);
  return root;
}
function avanti() {
  const s = UI.sess; if (!s) return;
  s.risposto = false;
  if (s.fase === "prima") { s.i++; if (s.i >= s.qs.length) { if (s.rifare.length) { s.fase = "ripeti"; s.j = 0; } else return chiudiSessione(); } }
  else { s.j++; if (s.j >= s.rifare.length) return chiudiSessione(); }
  disegna();
}
function chiudiSessione() {
  const s = UI.sess;
  s.pct = Math.round((s.ok / s.qs.length) * 100); s.fine = true;
  const prima = S.done[s.id];
  if (s.pct >= 70 && (!prima || s.pct > prima[0])) S.done[s.id] = [s.pct, Date.now()];
  const L = LEZ.find((l) => "l" + l.n === s.id);
  if (L && s.pct >= 70) L.words.forEach((w) => { if (LEX.has(w)) aggiungiSrs(w, true); });
  punti(10 + s.ok); salva(); disegna();
}
function vistaEsito(s) {
  const st = FERMATE.find((f) => f.id === s.id), succ = vicina(st, 1), passato = s.pct >= 70;
  const unici = Array.from(new Set(s.sbagli.filter(Boolean)));
  return h("div", { class: "vista ln" + cl(s.linea) },
    h("header", { class: "segnale ln" + cl(s.linea) }, h("div", { class: "segnale-su" },
      h("div", { class: "segnale-riga" }, h("span", { class: "pallino" }, s.linea), h("span", null, st.i)),
      h("p", { class: "esito-n" }, s.pct, h("span", { style: "font-size:1.2rem;font-weight:600" }, " su 100")),
      h("p", { class: "segnale-it" }, passato ? (s.verifica ? "Verifica superata" : "Fermata completata") : s.pct >= 50 ? "Ci sei quasi" : "Ancora un giro"),
      h("p", { class: "segnale-sub" }, passato ? (s.verifica ? "Hai risposto bene a " + s.ok + " domande su " + s.qs.length + "." : "Le parole di questa fermata sono entrate nel ripasso: le rivedi da domani.") : "Servono 70 punti su 100. Ripassa le parole qui sotto e riprova.")),
      h("div", { class: "binario" }, h("span", null, s.ok + (s.ok === 1 ? " giusta" : " giuste") + " al primo colpo su " + s.qs.length))),
    unici.length ? h("div", { class: "sezione" }, h("h2", null, "Da rivedere"), h("div", { class: "sbagli" }, unici.map((w) => LEX.has(w) ? h("button", { type: "button", lang: "zh-Hans", onclick: () => schedaParola(LEX.get(w)) }, w) : h("button", { type: "button", lang: "zh-Hans", onclick: () => Voce.di(w) }, w)))) : null,
    h("div", { class: "fila" },
      passato && succ ? h("a", { class: "btn", href: "#" + succ.id, onclick: () => { UI.sess = null; } }, "Prossima fermata") : null,
      h("button", { class: passato ? "btn sec" : "btn", type: "button", onclick: () => { const L = LEZ.find((l) => "l" + l.n === s.id); UI.sess = L ? nuovaSessione(s.id, sessioneLezione(L), s.linea, false) : nuovaSessione(s.id, sessioneVerifica(lezioniDi(st), st.id === "v0"), s.linea, true); disegna(); } }, "Riprova"),
      h("button", { class: "btn sec", type: "button", onclick: () => { UI.sess = null; if (st.k === "l") UI.tab = "parole"; disegna(); } }, st.k === "l" ? "Torna alla fermata" : "Torna alla verifica")));
}
function dMc(q, zona, chiudi) {
  const p = h("div", { class: "prompt" });
  if (q.pk === "zh") p.append(h("div", { class: "gr", lang: "zh-Hans" }, q.pw));
  else if (q.pk === "it") p.append(h("div", { class: "it-gr" }, q.pt));
  else if (q.pk === "tono") { p.append(h("div", { class: "gr", lang: "zh-Hans" }, q.pw), h("p", { class: "tenue" }, q.pt)); }
  else if (q.pk === "audio" || q.pk === "audiofrase") { const t = q.pk === "audio" ? q.pa : puro(q.s.z); p.append(h("div", { class: "fila" }, h("button", { class: "ascolta-gr", type: "button", "aria-label": "Ascolta", onclick: () => Voce.di(t) }, ico("suono")), h("button", { class: "btn sec piccolo", type: "button", onclick: () => Voce.di(t, true) }, "Più lento"))); setTimeout(() => { if (UI.sess && !UI.sess.risposto) Voce.di(t); }, 250); }
  else if (q.pk === "frase") p.append(frase(q.s, { fermo: true }));
  else if (q.pk === "cloze") p.append(frase(q.s, { fermo: true, buco: q.b }), h("p", { class: "tenue" }, q.s.i));
  const due = q.ok !== "it";
  const opz = h("div", { class: "opzioni" + (due ? " due" : "") }, q.opts.map((o, i) => h("button", { class: "opz" + (q.ok === "zh" ? " zhopz" : q.ok === "py" ? " pyopz" : ""), type: "button", lang: q.ok === "zh" ? "zh-Hans" : null, onclick: (ev) => {
    if (UI.sess.risposto) return;
    const ok = i === q.a; const bb = $$("button", opz);
    bb.forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add("giusta"); else if (b === ev.currentTarget) b.classList.add("sbagliata"); else b.classList.add("spenta"); });
    chiudi(ok);
  } }, o)));
  zona.append(p, opz);
}
function dOrd(q, zona, chiudi) {
  const scelte = [], riga = h("div", { class: "tessere riga", "aria-label": "La tua frase" }), banco = h("div", { class: "tessere", "aria-label": "Parole disponibili" });
  const tessera = (t, dentro) => h("button", { class: "tes", type: "button", lang: "zh-Hans", onclick: () => { if (UI.sess.risposto) return; if (dentro) scelte.splice(scelte.indexOf(t), 1); else scelte.push(t); ridisegna(); } }, t.z, h("small", null, t.p));
  const controlla = h("button", { class: "btn", type: "button", onclick: () => { const ok = scelte.map((t) => t.z).join("|") === q.sol.join("|"); controlla.remove(); chiudi(ok); } }, "Controlla");
  const ridisegna = () => { riga.replaceChildren.apply(riga, scelte.map((t) => tessera(t, true))); banco.replaceChildren.apply(banco, q.tess.filter((t) => scelte.indexOf(t) < 0).map((t) => tessera(t, false))); controlla.disabled = scelte.length !== q.tess.length; };
  ridisegna();
  zona.append(h("div", { class: "prompt" }, h("div", { class: "it-gr", style: "font-size:1.3rem" }, q.s.i)), riga, banco, h("div", null, controlla));
}
function dAbb(q, zona, chiudi) {
  let sel = null, errori = 0, fatte = 0;
  const sx = h("div", { class: "col" }), dx = h("div", { class: "col" });
  const prova = (b, lato, val) => {
    if (b.disabled) return;
    if (!sel || sel.lato === lato) { if (sel) sel.b.classList.remove("scelta"); sel = { b: b, lato: lato, val: val }; b.classList.add("scelta"); return; }
    const w = lato === "sx" ? val : sel.val, it = lato === "sx" ? sel.val : val;
    const ok = q.coppie.some((c) => c[0] === w && c[1] === it);
    const altro = sel.b; altro.classList.remove("scelta"); sel = null;
    if (ok) { [b, altro].forEach((x) => { x.classList.add("giusta"); x.disabled = true; }); fatte++; if (fatte === q.coppie.length) chiudi(errori <= 1, errori ? "Con " + errori + (errori === 1 ? " errore." : " errori.") : null); }
    else { errori++; [b, altro].forEach((x) => { x.classList.add("sbagliata"); setTimeout(() => x.classList.remove("sbagliata"), 500); }); }
  };
  q.sx.forEach((w) => { const b = h("button", { class: "opz zhopz", type: "button", lang: "zh-Hans" }, w); b.onclick = () => prova(b, "sx", w); sx.append(b); });
  q.dx.forEach((t) => { const b = h("button", { class: "opz", type: "button" }, t); b.onclick = () => prova(b, "dx", t); dx.append(b); });
  zona.append(h("div", { class: "abbina" }, sx, dx));
}
function dScr(q, zona, chiudi) {
  const e = LEX.get(q.w);
  const campo = h("input", { class: "campo", id: "risposta-pinyin", type: "text", autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", "aria-label": "Pinyin con i numeri dei toni", placeholder: "pinyin + numeri" });
  const anteprima = h("p", { class: "py tenue", style: "min-height:1.6em" });
  campo.addEventListener("input", () => { anteprima.textContent = daNumeri(campo.value); });
  const controlla = () => {
    if (UI.sess.risposto) return;
    const pulisci = (x) => x.toLowerCase().replace(/[\s’'\-·]/g, "");
    const dato = pulisci(daNumeri(campo.value.replace(/5|0/g, ""))), giusto = pulisci(e.py);
    const base = /^不/.test(e.w) ? giusto.replace(/^bú/, "bù") : /^一/.test(e.w) ? giusto.replace(/^y[íì]/, "yī") : giusto;
    const ok = dato === giusto || dato === base;
    campo.disabled = true; btn.remove();
    chiudi(ok, ok ? null : nudo(dato) === nudo(giusto) ? "Le lettere sono giuste: controlla i toni." : null);
  };
  campo.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); controlla(); } });
  const btn = h("button", { class: "btn", type: "button", onclick: controlla }, "Controlla");
  zona.append(h("div", { class: "prompt" }, h("div", { class: "gr", lang: "zh-Hans" }, e.w), h("p", { class: "tenue" }, corto(e))), campo, anteprima, h("div", null, btn));
  setTimeout(() => { try { campo.focus({ preventScroll: true }); } catch (x) {} }, 60);
}

/* ───────────────────────── verifiche ───────────────────────── */
const lezioniDi = (st) => (st.fin ? LEZ.filter((l) => (l.lv || 1) === st.lv) : LEZ.filter((l) => l.line === st.linea));
function vistaVerifica(st) {
  const d = S.done[st.id], grande = !!st.fin;
  return h("div", { class: "vista ln" + cl(st.linea) }, segnale(st),
    h("div", { class: "testo" },
      h("p", null, grande ? "Trenta domande pescate da tutte le " + lezioniDi(st).length + " lezioni del livello: parole, frasi da completare, frasi da ordinare e comprensione. È una prova pensata per questo corso, per capire se sei pronto a metterti alla prova con l'esame vero." : "Venti domande pescate dalle lezioni della linea " + st.linea + ". Qui gli errori non si ripetono alla fine: conta la prima risposta."),
      h("p", { class: "tenue" }, "Si supera con 70 punti su 100." + (d ? " Il tuo risultato migliore: " + d[0] + " su 100." : ""))),
    h("div", { class: "fila" }, h("button", { class: "btn", type: "button", onclick: () => { UI.sess = nuovaSessione(st.id, sessioneVerifica(lezioniDi(st), grande), st.linea, true); disegna(); } }, d ? "Rifai la verifica" : "Comincia la verifica"), h("a", { class: "btn sec", href: "#mappa" }, "Torna alla mappa")));
}

/* ───────────────────────── ripasso ───────────────────────── */
function vistaRipasso() {
  if (UI.rip) return vistaCarta();
  const tutte = Object.keys(S.srs).filter((w) => LEX.has(w)), dovute = daRipassare();
  const nuove = tutte.filter((w) => S.srs[w][3] === 0).length, salde = tutte.filter((w) => S.srs[w][0] >= 21).length, inCorso = tutte.length - nuove - salde;
  const root = h("div", { class: "vista" });
  root.append(h("header", { class: "segnale ln3" }, h("div", { class: "segnale-su" },
    h("div", { class: "segnale-riga" }, h("span", { lang: "zh-Hans" }, "复习"), h("span", { class: "py" }, "fùxí")),
    h("h1", { class: "segnale-it", style: "font-size:1.6rem;margin:0" }, dovute.length ? dovute.length + (dovute.length === 1 ? " parola da ripassare oggi" : " parole da ripassare oggi") : tutte.length ? "Per oggi hai finito" : "Il ripasso è ancora vuoto"),
    h("p", { class: "segnale-sub" }, tutte.length ? "Ogni parola torna poco prima che tu la dimentichi: più la sai, più tardi torna." : "Completa la prima fermata con le parole, oppure aggiungile dalla scheda Parole di una lezione."),
    dovute.length ? h("button", { class: "btn", type: "button", onclick: () => { UI.rip = { coda: mescola(dovute.slice()).slice(0, 20), i: 0, girata: false, fatte: 0 }; disegna(); } }, "Comincia il ripasso") : tutte.length ? h("button", { class: "btn sec", type: "button", onclick: () => { const prox = tutte.slice().sort((a, b) => S.srs[a][2] - S.srs[b][2]).slice(0, 10); UI.rip = { coda: mescola(prox), i: 0, girata: false, fatte: 0 }; disegna(); } }, "Ripassa lo stesso dieci parole") : h("a", { class: "btn", href: "#mappa" }, "Vai alla mappa")),
    h("div", { class: "binario" }, h("span", null, tutte.length + (tutte.length === 1 ? " parola nel mazzo" : " parole nel mazzo")))));
  if (tutte.length) {
    const pc = (n) => (n / tutte.length) * 100 + "%";
    root.append(h("div", { class: "sezione" }, h("h2", null, "Il tuo mazzo"),
      h("div", { class: "mazzo", role: "img", "aria-label": nuove + " nuove, " + inCorso + " in corso, " + salde + " consolidate" }, h("i", { style: "width:" + pc(nuove) + ";background:var(--l0)" }), h("i", { style: "width:" + pc(inCorso) + ";background:var(--l2)" }), h("i", { style: "width:" + pc(salde) + ";background:var(--l3)" })),
      h("p", { class: "legenda" }, h("span", { style: "--c:var(--l0)" }, nuove + " nuove"), h("span", { style: "--c:var(--l2)" }, inCorso + " in corso"), h("span", { style: "--c:var(--l3)" }, salde + " consolidate, cioè riviste a più di tre settimane di distanza"))));
  }
  return root;
}
function vistaCarta() {
  const r = UI.rip;
  if (r.i >= r.coda.length) {
    const n = r.fatte; UI.rip = null;
    return h("div", { class: "vista" }, h("header", { class: "segnale ln3" }, h("div", { class: "segnale-su" }, h("p", { class: "esito-n" }, n), h("p", { class: "segnale-it" }, n === 1 ? "parola ripassata" : "parole ripassate"), h("p", { class: "segnale-sub" }, "Torneranno da sole quando è il momento."), h("a", { class: "btn", href: "#mappa" }, "Torna alla mappa")), h("div", { class: "binario" }, h("span", null, daRipassare().length ? "Ne restano " + daRipassare().length + " per oggi" : "Per oggi è tutto"))),
      daRipassare().length ? h("div", { class: "fila" }, h("button", { class: "btn sec", type: "button", onclick: () => { UI.rip = { coda: mescola(daRipassare()).slice(0, 20), i: 0, girata: false, fatte: 0 }; disegna(); } }, "Continua il ripasso")) : null);
  }
  const w = r.coda[r.i], e = LEX.get(w);
  const root = h("div", { class: "vista ln3" });
  root.append(h("div", { class: "sess-top" }, h("div", { class: "barra", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": r.coda.length, "aria-valuenow": r.i }, h("i", { style: "width:" + Math.round((r.i / r.coda.length) * 100) + "%" })), h("button", { class: "esci", type: "button", onclick: () => { UI.rip = null; disegna(); } }, "Esci")));
  const carta = h("div", { class: "carta-r" }, h("div", { class: "gr", lang: "zh-Hans" }, r.girata ? hz(e.w, e.t) : e.w));
  if (r.girata) {
    const es = esempiDi(w, 1)[0];
    carta.append(h("div", { class: "py" }, e.py), h("div", { class: "sig" }, e.it), btnSuono(w), es ? h("div", { class: "es" }, frase(es, { fermo: true }), h("p", { class: "tr" }, es.i)) : null);
    root.append(carta, h("p", { class: "ist" }, "Quanto la sapevi?"), h("div", { class: "voti" }, [["Per niente", 0], ["A fatica", 1], ["Bene", 2], ["Subito", 3]].map((v) => h("button", { class: "v" + v[1], type: "button", onclick: () => { votaSrs(w, v[1]); if (v[1] === 0) r.coda.push(w); else r.fatte++; punti(1); r.i++; r.girata = false; salva(); disegna(); } }, v[0], h("small", null, prossimoIntervallo(w, v[1]))))));
  } else {
    root.append(carta, h("p", { class: "ist" }, "Prova a dire la pronuncia e il significato, poi gira la carta."), h("div", { class: "fila" }, h("button", { class: "btn", type: "button", onclick: () => { r.girata = true; disegna(); if (S.set.auto && Voce.puo()) Voce.di(w); } }, "Gira la carta")));
  }
  return root;
}

/* ───────────────────────── scrittura ───────────────────────── */
function vistaScrittura() {
  const root = h("div", { class: "vista" });
  const scritti = Object.keys(S.wr).filter((c) => CHR.has(c)).length;
  root.append(h("header", { class: "segnale ln3" }, h("div", { class: "segnale-su" },
    h("div", { class: "segnale-riga" }, h("span", { lang: "zh-Hans" }, "写字"), h("span", { class: "py" }, "xiě zì")),
    h("h1", { class: "segnale-it", style: "font-size:1.6rem;margin:0" }, "Scrivere i caratteri"),
    h("p", { class: "segnale-sub" }, "Tocca un carattere, guardalo nascere tratto per tratto, poi traccialo con il dito. L'esame di livello 1 non lo chiede, ma la mano aiuta la memoria.")),
    h("div", { class: "binario" }, h("span", null, scritti + " caratteri tracciati su " + Array.from(CHR.values()).filter((c) => c.l < 99).length))));
  const filtro = h("select", { class: "cerca", id: "filtro-linea", "aria-label": "Mostra i caratteri di", onchange: (e) => { UI.filtro = e.target.value; disegna(); } },
    [["tutte", "Tutte le linee"], ["1", "Linea 1"], ["2", "Linea 2"], ["3", "Linea 3"], ["4", "Linea 4"], ["nomi", "Nomi propri e parole in più"]].map((o) => h("option", { value: o[0], selected: UI.filtro === o[0] }, o[1])));
  root.append(filtro);
  const lineaDi = (l) => (l === 99 ? "nomi" : String(Math.ceil(l / 6)));
  const cs = Array.from(CHR.values()).filter((c) => UI.filtro === "tutte" ? c.l < 99 : lineaDi(c.l) === UI.filtro);
  root.append(h("div", { class: "griglia-s" }, cs.map((c) => h("button", { type: "button", lang: "zh-Hans", class: S.wr[c.c] ? "scritto" : null, "aria-label": c.c + ", " + c.p + ", " + c.i + (S.wr[c.c] ? ", già tracciato" : ""), onclick: () => schedaCarattere(c.c) }, c.c))));
  if (!W.HanziWriter) root.append(h("p", { class: "tenue" }, "Le animazioni dei tratti non si sono caricate: controlla la connessione e ricarica la pagina."));
  return root;
}

/* ───────────────────────── dizionario ───────────────────────── */
const senzaAccenti = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function vistaDizionario() {
  const root = h("div", { class: "vista" });
  const campo = h("input", { class: "cerca", id: "cerca", type: "search", placeholder: "Cerca in italiano, in pinyin o in caratteri", value: UI.cerca, "aria-label": "Cerca nel dizionario", autocomplete: "off" });
  const lista = h("ul", { class: "lessico" }), conta = h("p", { class: "tenue piccolo-t" });
  const tutte = Array.from(LEX.values()).sort((a, b) => nudo(a.py).toLowerCase().localeCompare(nudo(b.py).toLowerCase()));
  const filtra = () => {
    const q = senzaAccenti(nudo(campo.value.trim())).replace(/[\s’']/g, "");
    const r = !q ? tutte : tutte.filter((e) => e.w.indexOf(campo.value.trim()) >= 0 || senzaAccenti(nudo(e.py)).replace(/[\s’']/g, "").indexOf(q) >= 0 || senzaAccenti(e.it).replace(/\s/g, "").indexOf(q) >= 0);
    conta.textContent = r.length + (r.length === 1 ? " parola" : " parole") + (q ? "" : ": le " + LIVELLI.reduce((a, l) => a + l.parole, 0) + " delle liste HSK (" + LIVELLI.map((l) => l.nome).join(", ") + "), le forme derivate e i nomi propri del corso");
    lista.replaceChildren.apply(lista, r.map(rigaParola));
  };
  campo.addEventListener("input", () => { UI.cerca = campo.value; filtra(); });
  filtra();
  root.append(h("h1", { style: "font-size:1.6rem;font-weight:800" }, "Dizionario del corso"), campo, conta, lista);
  return root;
}

/* ───────────────────────── altro: strumenti, impostazioni, crediti ───────────────────────── */
function vistaAltro() {
  const root = h("div", { class: "vista" });
  root.append(h("h1", { style: "font-size:1.6rem;font-weight:800" }, "Altro"));
  root.append(h("section", { class: "sezione" }, h("h2", null, "Strumenti"), h("ul", { class: "elenco" },
    h("li", null, h("a", { href: "#toni" }, h("span", null, "Allenatore di toni", h("small", null, "Ascolta e riconosci il tono")))),
    h("li", null, h("a", { href: "#numeri" }, h("span", null, "Numeri", h("small", null, "Da zero a 9999, da comporre e da ascoltare")))),
    h("li", null, h("a", { href: "#pinyin" }, h("span", null, "Scrivere il pinyin", h("small", null, "Da ni3 hao3 a nǐ hǎo")))))));
  root.append(h("section", { class: "sezione" }, h("h2", null, "Lettura"), h("div", { class: "fila" }, interruttore("Pinyin sopra i caratteri", "py"), interruttore("Colori dei toni", "col"), interruttore("Traduzione nei dialoghi", "tr"))));
  root.append(h("section", { class: "sezione" }, h("h2", null, "Audio"), h("p", { id: "stato-audio", class: "tenue" }),
    h("div", { class: "fila" }, h("button", { class: "btn sec", type: "button", onclick: () => Voce.di("你好！我会说一点儿汉语。") }, ico("suono"), " Prova la voce"), interruttore("Voce lenta", "rate"), interruttore("Leggi le risposte ad alta voce", "auto"), interruttore("Esercizi di ascolto", "asc")),
    h("p", { class: "tenue piccolo-t" }, "Se non senti niente, controlla che il telefono non sia in silenzioso. Su iPhone e Mac la voce cinese si aggiunge da Impostazioni, Accessibilità, Contenuto letto ad alta voce, Voci. Su Android e Windows si aggiunge dalle impostazioni della sintesi vocale del sistema.")));
  const codice = h("textarea", { class: "codice", id: "codice", "aria-label": "Codice dei progressi", placeholder: "Incolla qui un codice dei progressi" });
  root.append(h("section", { class: "sezione" }, h("h2", null, "Progressi"),
    h("p", { class: "tenue" }, "I progressi restano in questo browser: qui non c'è nessun account. Alcuni browser, come Safari, svuotano i dati dei siti che non apri per una settimana: per non perderli aggiungi il corso alla schermata Home, oppure copia ogni tanto il codice qui sotto. Lo stesso codice serve a portare i progressi su un altro dispositivo."),
    h("div", { class: "fila" },
      h("button", { class: "btn sec", type: "button", onclick: () => { const c = btoa(unescape(encodeURIComponent(JSON.stringify(perCodice(S))))); codice.value = c; try { navigator.clipboard.writeText(c).then(() => avviso("Codice copiato."), () => avviso("Il codice è nel riquadro: copialo da lì.")); } catch (e) { avviso("Il codice è nel riquadro: copialo da lì."); } } }, "Copia il codice dei progressi"),
      h("button", { class: "btn sec", type: "button", onclick: () => { try { const o = normale(JSON.parse(decodeURIComponent(escape(atob(codice.value.trim()))))); o.r = Date.now(); S = o; salva(); avviso("Progressi ripristinati."); disegna(); } catch (e) { avviso("Questo codice non è valido. Incollalo per intero nel riquadro."); } } }, "Ripristina da un codice")),
    codice,
    h("div", { class: "fila", id: "zona-azzera" }, h("button", { class: "btn sec", type: "button", onclick: (e) => { $("#zona-azzera").replaceChildren(h("span", null, "Cancello tutti i progressi e ricomincio da zero?"), h("button", { class: "btn", type: "button", onclick: () => { const imp = S.set; S = nuovo(); S.set = imp; S.r = Date.now(); salva(); avviso("Progressi azzerati."); disegna(); } }, "Sì, azzera"), h("button", { class: "btn sec", type: "button", onclick: disegna }, "No, tienili")); } }, "Azzera i progressi"))));
  root.append(h("section", { class: "sezione" }, h("h2", null, "Informazioni"), h("ul", { class: "elenco" },
    h("li", null, h("a", { href: "#crediti" }, h("span", null, "Fonti, crediti e licenze"))),
    REPO ? h("li", null, h("a", { href: REPO + "/issues", target: "_blank", rel: "noopener" }, h("span", null, "Segnala un errore", h("small", null, "Si apre GitHub, in una nuova scheda")))) : null)));
  setTimeout(dipingiAudio, 0);
  return root;
}
const testata = (t, sotto) => [h("p", null, h("a", { href: "#altro", class: "tenue" }, "‹ Altro")), h("h1", { style: "font-size:1.6rem;font-weight:800" }, t), sotto ? h("p", { class: "tenue" }, sotto) : null];
function vistaToni() { const a = h("div"), b = h("div"); const root = h("div", { class: "vista" }, testata("Allenatore di toni", "Prima riguarda le curve, poi mettiti alla prova."), a, b); wToni(a); wAllenaToni(b); return root; }
function vistaNumeri() {
  const a = h("div"), gioco = h("div", { class: "allena" });
  const root = h("div", { class: "vista" }, testata("Numeri", "Sposta il cursore e guarda come si compone il numero."), a, h("h2", { style: "font-size:1.2rem;font-weight:800" }, "Che numero è?"), gioco);
  wNumeri(a, 9999);
  let n = 0, giuste = 0, giri = 0;
  const giro = () => {
    giri++; n = giri < 4 ? 11 + caso(89) : caso(10) < 6 ? 100 + caso(900) : 1000 + caso(9000);
    const altri = new Set(); while (altri.size < 3) { const d = n + (caso(2) ? 1 : -1) * [1, 2, 9, 10, 11, 20, 90, 100, 110][caso(9)]; if (d > 0 && d !== n) altri.add(d); }
    const r = conRisposta(n, Array.from(altri)); let risposto = false;
    const z = numZh(n);
    const opz = h("div", { class: "opzioni due" }, r.opts.map((o) => h("button", { class: "opz", type: "button", style: "justify-content:center;font-weight:800;font-variant-numeric:tabular-nums", onclick: (ev) => { if (risposto) return; risposto = true; const ok = o === n; if (ok) giuste++; ev.currentTarget.classList.add(ok ? "giusta" : "sbagliata"); if (!ok) $$("button", opz)[r.a].classList.add("giusta"); punto.textContent = giuste + " giuste su " + giri; av.hidden = false; } }, o)));
    const punto = h("p", { class: "tenue piccolo-t", "aria-live": "polite" }, giuste + " giuste su " + (giri - 1));
    const av = h("button", { class: "btn piccolo", type: "button", hidden: true, onclick: giro }, "Un altro");
    gioco.replaceChildren(h("div", { class: "fila" }, h("div", { class: "z", lang: "zh-Hans", style: "font-family:var(--f-zh);font-size:2rem;font-weight:600" }, z), btnSuono(z)), h("p", { class: "py tenue" }, numPy(z)), opz, h("div", { class: "fila" }, punto, av));
  };
  giro();
  return root;
}
function vistaPinyin() {
  const campo = h("input", { class: "campo", id: "pinyin-in", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: "ni3 hao3", "aria-label": "Pinyin con i numeri" });
  const out = h("div", { class: "conv-out", "aria-live": "polite" });
  campo.value = UI.conv || ""; out.textContent = daNumeri(campo.value);
  campo.addEventListener("input", () => { UI.conv = campo.value; out.textContent = daNumeri(campo.value); });
  return h("div", { class: "vista" }, testata("Scrivere il pinyin", "Scrivi ogni sillaba seguita dal numero del tono. Per la ü usa la v."), campo, out,
    h("div", { class: "fila" }, h("button", { class: "btn sec", type: "button", onclick: () => { try { navigator.clipboard.writeText(out.textContent).then(() => avviso("Copiato."), () => avviso("Seleziona il testo e copialo a mano.")); } catch (e) { avviso("Seleziona il testo e copialo a mano."); } } }, "Copia")),
    h("div", { class: "testo" }, h("h3", null, "Dove va il segno"), h("p", null, "Sempre su una vocale. Se c'è una a o una e, va lì. In ou va sulla o. Negli altri casi va sull'ultima vocale: liù, duì."), h("p", null, "Il tono neutro non ha segno: scrivi la sillaba senza numero, oppure con lo 0.")));
}
function vistaCrediti() {
  return h("div", { class: "vista" }, testata("Fonti, crediti e licenze"),
    h("div", { class: "testo" },
      h("h3", null, "Il programma"),
      h("p", null, "Parole, caratteri e punti di grammatica seguono il livello 1 del Syllabus HSK pubblicato nel novembre 2025 da Chinese Testing International e dal Center for Language Education and Cooperation: 300 parole e 246 caratteri da riconoscere. Gli elenchi sono stati consultati nella copia aperta del sistema di consultazione ufficiale curata dal progetto ofou/hsk, distribuita con licenza MIT."),
      h("p", null, "Il pinyin delle 300 parole è quello dell'elenco ufficiale. Questo corso è indipendente: non è affiliato agli enti che organizzano l'esame, e le verifiche sono prove costruite per il corso, non simulazioni dell'esame."),
      h("h3", null, "I testi"),
      h("p", null, "Dialoghi, spiegazioni, esempi ed esercizi sono stati scritti apposta per chi parla italiano. Ogni frase usa solo parole già incontrate fino a quella fermata, più i nomi propri."),
      h("p", null, "I testi sono stati scritti con l'aiuto di un modello di intelligenza artificiale e controllati con verifiche automatiche su pinyin, toni e lessico. Non sono ancora stati riletti da un madrelingua: se qualcosa non ti torna, segnalalo", REPO ? [" ", h("a", { href: REPO + "/issues", target: "_blank", rel: "noopener" }, "su GitHub")] : null, "."),
      h("h3", null, "I tratti dei caratteri"),
      h("p", null, "Le animazioni usano Hanzi Writer di David Chanin (licenza MIT) e i dati dei tratti del progetto Make Me a Hanzi, derivati dai caratteri di Arphic Technology e distribuiti con la Arphic Public License. ", h("button", { class: "btn sec piccolo", type: "button", onclick: (e) => { const b = e.currentTarget; fetch("data/licenze.json").then((r) => r.json()).then((l) => b.replaceWith(h("pre", { style: "white-space:pre-wrap;font:12.5px/1.5 ui-monospace,Menlo,monospace;background:var(--lastra);padding:12px;border-radius:10px;max-height:320px;overflow:auto" }, l[0].testo)), () => avviso("Non riesco a caricare il testo della licenza.")); } }, "Leggi la licenza")),
      h("h3", null, "I caratteri tipografici"),
      h("p", null, "Overpass per i testi. Per il pinyin una versione ridotta di Andika, di SIL International, che qui si chiama CdZ Pinyin perché la licenza chiede un nome diverso per le versioni modificate. Tutti e due hanno la SIL Open Font License: ", h("a", { href: "assets/font/OFL-Overpass.txt", target: "_blank", rel: "noopener" }, "testo per Overpass"), ", ", h("a", { href: "assets/font/OFL-Andika.txt", target: "_blank", rel: "noopener" }, "testo per Andika"), ". I caratteri cinesi usano il font del tuo dispositivo."),
      h("h3", null, "La voce"),
      h("p", null, "L'audio è generato al momento dalla voce cinese del tuo dispositivo. Non è la registrazione di un madrelingua: per i toni fidati anche dell'orecchio, e ascolta cinese vero appena puoi."),
      h("h3", null, "Il progetto"),
      h("p", null, "Cinese da Zero è un progetto di Gabriele Vierti. Il sito non usa cookie, non ha pubblicità né statistiche e non carica niente da altri siti: i progressi restano nel tuo browser.", REPO ? [" Il codice è ", h("a", { href: REPO, target: "_blank", rel: "noopener" }, "su GitHub"), ", con le licenze di ogni parte."] : null)));
}

/* ───────────────────────── disegno e avvio ───────────────────────── */
function disegna() {
  const r = rotta();
  Voce.ferma(); chiudiScheda();
  if (UI.sess && UI.sess.vista !== r) UI.sess = null;
  if (UI.rip && r !== "ripasso") UI.rip = null;
  const st = FERMATE.find((f) => f.id === r);
  let v;
  if (UI.sess) v = vistaSessione();
  else if (st && st.k === "f") v = vistaFondamenta(st);
  else if (st && st.k === "l") v = vistaLezione(st);
  else if (st && st.k === "v") v = vistaVerifica(st);
  else v = ({ ripasso: vistaRipasso, scrittura: vistaScrittura, dizionario: vistaDizionario, altro: vistaAltro, toni: vistaToni, numeri: vistaNumeri, pinyin: vistaPinyin, crediti: vistaCrediti }[r] || vistaMappa)();
  classiVista();
  vista.replaceChildren(v);
  vista.scrollTop = 0; W.scrollTo(0, 0);
  dipingiNav();
}
D.addEventListener("click", (e) => {
  const w = e.target.closest("button.w"); if (w) { apriParola(w.dataset.w); return; }
  const c = e.target.closest(".cn"); if (c) toccoCn(c);
});
D.addEventListener("keydown", (e) => {
  const c = e.target.closest && e.target.closest(".cn");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toccoCn(c); return; }
  if (UI.sess && !UI.sess.fine && !dlg.open && /^[1-4]$/.test(e.key) && !/INPUT|TEXTAREA/.test(e.target.tagName)) { const b = $$(".opzioni .opz")[Number(e.key) - 1]; if (b && !b.disabled) b.click(); }
});
W.addEventListener("hashchange", disegna);

async function parti() {
  leggiLocale();
  try { Voce.avvia(); } catch (e) {}
  try { await caricaDati(); }
  catch (e) { vista.replaceChildren(h("div", { class: "vista" }, h("p", null, "Non riesco a caricare le lezioni. Controlla la connessione e ricarica la pagina."))); return; }
  try { disegna(); } catch (e) { location.hash = "mappa"; try { UI.sess = null; UI.rip = null; disegna(); } catch (e2) {} }
}
parti();
})();
