(function () {
"use strict";

/* ---------- estado guardado en este navegador ---------- */
var KEY = "rutaIngles.v2";
var S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
function initState(obj) {
  obj = obj && typeof obj === "object" ? obj : {};
  obj.xp = obj.xp || 0;
  obj.streak = obj.streak || 0;
  obj.bestStreak = Math.max(obj.bestStreak || 0, obj.streak || 0);
  obj.dayXp = obj.dayXp || 0;
  obj.u = obj.u || {};
  obj.err = Array.isArray(obj.err) ? obj.err : [];
  obj.start = obj.start || 0;
  obj.miss = obj.miss || {};
  obj.log = obj.log || {};
  obj.dlg = obj.dlg || {};
  obj.stg = obj.stg || {};
  obj.fc = obj.fc || {};
  obj.voiceSessions = obj.voiceSessions || 0;
  obj.theme = obj.theme || "";
  return obj;
}
S = initState(S);
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function applyTheme() {
  if (S.theme === "light" || S.theme === "dark") document.documentElement.setAttribute("data-theme", S.theme);
  else document.documentElement.removeAttribute("data-theme");
}
applyTheme();

var GOAL = S.goalXp || 50, PASS = 80;
function pos(i) { return ORDER.indexOf(i); }
function num(i) { return pos(i) + 1; }
function nextOf(i) { var p = pos(i); return p >= 0 && p + 1 < ORDER.length ? ORDER[p + 1] : null; }
function stageIds(st) { return ORDER.filter(function (i) { return UNITS[i].st === st; }); }

var nav = { tab: "ruta", unit: null, cls: false, story: false, seg: "dlg", openSt: null, notice: "" };
var sess = null, dlg = null, shd = null, fc = null;
var INTERVALS = [1, 3, 7];
var FC_INTERVALS = [1, 3, 7, 14, 30];
var PACKS = {};
GOALS.forEach(function (g) { g.packs.forEach(function (p, k) { p.q = []; p.x = []; PACKS["g:" + g.id + ":" + k] = p; }); });
function UN(ui) { return typeof ui === "number" ? UNITS[ui] : PACKS[ui]; }
function dayNum() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
function logAdd(f, n) {
  var k = dayNum(); if (!S.log[k]) S.log[k] = { x: 0, s: 0, n: 0, k: 0 };
  S.log[k][f] += n;
  var keys = Object.keys(S.log); if (keys.length > 70) { keys.sort(function (a, b) { return a - b; }); delete S.log[keys[0]]; }
}
var t0 = 0;
function timerStart() { t0 = Date.now(); }
function timerStop() { if (t0) { logAdd("s", Math.min(1800, Math.round((Date.now() - t0) / 1000))); t0 = 0; save(); } }
function isDue(e) { return !e.d || e.d <= dayNum(); }
function dueList() { return S.err.filter(isDue); }
function goalObj() { return GOALS.filter(function (g) { return g.id === S.goal; })[0] || null; }

/* ---------- utilidades ---------- */
function $(s) { return document.querySelector(s); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function rnd(n) { return Math.floor(Math.random() * n); }
function dstr(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function today() { return dstr(new Date()); }
function yesterday() { var d = new Date(); d.setDate(d.getDate() - 1); return dstr(d); }
function us(i) { if (!S.u[i]) S.u[i] = { c: 0, p: 0, e: 0 }; return S.u[i]; }
function done(i) { return us(i).e >= PASS; }
function started(i) { var u = us(i); return u.c || u.p || u.e; }
function doneCount() { return range(UNITS.length).filter(done).length; }
function nextUnit() {
  var k, p0 = Math.max(0, pos(S.start));
  for (k = p0; k < ORDER.length; k++) if (!done(ORDER[k])) return ORDER[k];
  for (k = 0; k < ORDER.length; k++) if (!done(ORDER[k])) return ORDER[k];
  return null;
}
function streakNow() { return (S.last === today() || S.last === yesterday()) ? S.streak : 0; }
function dayXp() { return S.day === today() ? S.dayXp : 0; }
function gain(n) {
  var t = today();
  if (S.day !== t) { S.day = t; S.dayXp = 0; }
  if (S.last !== t) { S.streak = (S.last === yesterday()) ? S.streak + 1 : 1; S.last = t; }
  if (S.streak > (S.bestStreak || 0)) S.bestStreak = S.streak;
  S.xp += n; S.dayXp += n; logAdd("x", n);
  if (sess) sess.xp += n;
  if (dlg) dlg.xp += n;
  if (fc) fc.xp += n;
  save();
}

/* ---------- voz (TTS) ---------- */
var hasTTS = typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";
var voice = null;
function loadVoice() {
  try {
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return v.lang === "en-US" && /Google|Samantha|Natural|Aria|Jenny/i.test(v.name); })[0] ||
            vs.filter(function (v) { return v.lang === "en-US"; })[0] ||
            vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null;
  } catch (e) {}
}
if (hasTTS) { loadVoice(); try { speechSynthesis.onvoiceschanged = loadVoice; } catch (e) {} }
function speechText(t) {
  return String(t).replace(/\(.*?\)/g, " ").replace(/→|·|\/|—/g, ", ").replace(/\b\d[\d,]*\s(?=[A-Za-z])/g, "").replace(/…/g, "").replace(/\s+/g, " ").trim();
}
var spTok = 0;
function speak(list, rate, cb) {
  var tok = ++spTok, fired = false;
  function fire() { if (fired || tok !== spTok) return; fired = true; cb(); }
  if (!hasTTS) { if (cb) setTimeout(fire, 400); return; }
  try {
    speechSynthesis.cancel();
    var est = 0;
    list.forEach(function (t, ix) {
      var txt = speechText(t), u = new SpeechSynthesisUtterance(txt);
      u.lang = "en-US"; if (voice) u.voice = voice; u.rate = rate;
      est += 700 + txt.length * 85 / rate;
      if (cb && ix === list.length - 1) u.onend = fire;
      speechSynthesis.speak(u);
    });
    if (cb) setTimeout(fire, est + 1500);
  } catch (e) { if (cb) setTimeout(fire, 400); }
}
function say(t, slow) { speak([t], slow ? 0.55 : (S.slow ? 0.75 : 0.95)); }
function hush() { spTok++; try { if (hasTTS) speechSynthesis.cancel(); } catch (e) {} }
var SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
var MIC_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/><path d="M8 22h8"/></svg>';
function aud(t, withSlow) {
  if (!hasTTS) return "";
  return '<span class="aud"><button type="button" class="ib" data-a="say" data-v="' + esc(t) + '" aria-label="Escuchar">' + SPK + '</button>' +
    (withSlow ? '<button type="button" class="ib" data-a="slow" data-v="' + esc(t) + '" aria-label="Escuchar despacio">Lento</button>' : '') + '</span>';
}

/* ---------- pronunciación en verde ---------- */
function pron(t) {
  t = String(t || "").replace(/\(.*?\)/g, " ");
  if (!t.trim() || /[áéíóúñ¿¡«]/.test(t)) return "";
  var toks = t.replace(/…/g, " ").split(/\s+/).filter(Boolean), out = [], n = 0;
  for (var k = 0; k < toks.length; k++) {
    var tok = toks[k];
    if (/^(→|·|\/|—|_+|-)$/.test(tok)) { out.push(tok); continue; }
    var whole = tok.toLowerCase().replace(/’/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, "");
    if (!whole) continue;
    if (PRON[whole]) { out.push(PRON[whole]); n++; continue; }
    var subs = whole.split(/[-\/]/), ps = [];
    for (var j = 0; j < subs.length; j++) { if (!subs[j]) continue; if (!PRON[subs[j]]) return ""; ps.push(PRON[subs[j]]); }
    if (!ps.length) return "";
    out.push(ps.join("-")); n++;
  }
  return n ? out.join(" ") : "";
}
function prLine(t, known) { var p = known || pron(t); return p ? '<div class="pr">' + esc(p) + '</div>' : ""; }
function optPr(list) {
  var ps = list.map(pron), n = ps.filter(Boolean).length;
  return n * 2 >= list.length ? ps : list.map(function () { return ""; });
}
function opr(p) { return p ? '<span class="opr">' + esc(p) + '</span>' : ""; }

/* ---------- comparar respuestas escritas + tolerancia inteligente ---------- */
var CONTR = [
  ["i'm","i am"],["you're","you are"],["he's","he is"],["she's","she is"],["it's","it is"],
  ["we're","we are"],["they're","they are"],["that's","that is"],["there's","there is"],
  ["what's","what is"],["who's","who is"],["where's","where is"],["how's","how is"],
  ["what're","what are"],["isn't","is not"],["aren't","are not"],["wasn't","was not"],
  ["weren't","were not"],["don't","do not"],["doesn't","does not"],["didn't","did not"],
  ["can't","cannot"],["can not","cannot"],["won't","will not"],["shouldn't","should not"],
  ["couldn't","could not"],["wouldn't","would not"],["mustn't","must not"],
  ["haven't","have not"],["hasn't","has not"],["hadn't","had not"],
  ["i'll","i will"],["you'll","you will"],["he'll","he will"],["she'll","she will"],
  ["it'll","it will"],["we'll","we will"],["they'll","they will"],
  ["i've","i have"],["you've","you have"],["we've","we have"],["they've","they have"],
  ["i'd","i would"],["he'd","he would"],["she'd","she would"],["we'd","we would"],
  ["they'd","they would"],["let's","let us"]
];
function norm(s) {
  s = String(s).toLowerCase().replace(/[’`´]/g, "'");
  CONTR.forEach(function (c) { s = s.split(c[0]).join(c[1]); });
  return s.replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
}
function lev(a, b) {
  if (a === b) return 0;
  var m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  var prev = range(n + 1), curr = new Array(n + 1);
  for (var i = 1; i <= m; i++) {
    curr[0] = i;
    for (var j = 1; j <= n; j++) {
      var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    var tmp = prev; prev = curr; curr = tmp;
  }
  return prev[n];
}
function writeCheck(typed, expected) {
  var a = norm(typed), b = norm(expected);
  if (a === b) return { ok: true, exact: true };
  var aw = a.split(" ").filter(Boolean), bw = b.split(" ").filter(Boolean);
  if (aw.length === bw.length && aw.length > 0) {
    var totalD = 0, okTypo = true;
    for (var i = 0; i < bw.length; i++) {
      var d = lev(aw[i], bw[i]);
      if (d > 0) {
        if (bw[i].length <= 2 || d > 1) { okTypo = false; break; }
        totalD += d;
      }
    }
    var maxAllowed = b.length >= 16 ? 2 : 1;
    if (okTypo && totalD > 0 && totalD <= maxAllowed) return { ok: true, exact: false, typo: true };
  }
  return { ok: false, exact: false };
}
function writeDiffHtml(typed, expected) {
  var tw = String(typed || "").trim().split(/\s+/).filter(Boolean);
  var ew = norm(expected).split(" ").filter(Boolean);
  if (!tw.length) return "";
  var used = {}, out = tw.map(function (w) {
    var nw = norm(w), hit = false;
    for (var i = 0; i < ew.length; i++) {
      if (!used[i] && ew[i] === nw) { used[i] = true; hit = true; break; }
    }
    return '<span class="hw ' + (hit ? "ok" : "bad") + '">' + esc(w) + '</span>';
  });
  return '<div class="diff-line"><span class="muted">Escribiste:</span> ' + out.join(" ") + '</div>';
}

/* ---------- fábrica de ejercicios ---------- */
function others(list, idx, n, col) {
  var pool = shuffle(range(list.length).filter(function (i) { return i !== idx && list[i][col] !== list[idx][col]; }));
  return pool.slice(0, n).map(function (i) { return list[i][col]; });
}
function exQ(ui, i) {
  var q = UN(ui).q[i], ans = q[1][0], full = "";
  if (q[0].indexOf("___") >= 0 && !/[áéíóúñ¿¡«]/.test(q[0])) {
    full = q[0].replace(/\s*\(.*?\)/g, "").replace("___", ans === "—" ? "" : ans).replace(/\s+/g, " ").replace(" .", ".").trim();
  }
  return { t: "ch", head: "Elige la respuesta correcta", prompt: q[0], opts: shuffle(q[1]), ans: ans, why: q[2] || "", en: full,
    src: { u: ui, k: "q", i: i }, re: function () { return exQ(ui, i); } };
}
function exOrder(ui, i) {
  var s = UN(ui).s[i], words = s[0].split(" "), bank = shuffle(range(words.length));
  if (words.length > 1 && bank.every(function (b, k) { return b === k; })) bank.reverse();
  return { t: "order", head: "Ordena las palabras", es: s[2], en: s[0], pr: s[1], words: words, bank: bank, chosen: [],
    src: { u: ui, k: "s", i: i }, re: function () { return exOrder(ui, i); } };
}
function exPick(ui, i) {
  var s = UN(ui).s[i];
  return { t: "ch", head: "¿Cómo se dice en inglés?", prompt: s[2], opts: shuffle([s[0]].concat(others(UN(ui).s, i, 3, 0))), ans: s[0], en: s[0], pr: s[1],
    src: { u: ui, k: "s", i: i }, re: function () { return exPick(ui, i); } };
}
function exListen(ui, i) {
  if (!hasTTS) return exPick(ui, i);
  var s = UN(ui).s[i];
  return { t: "ch", head: "Escucha y elige lo que oíste", listen: s[0], opts: shuffle([s[0]].concat(others(UN(ui).s, i, 3, 0))), ans: s[0], en: s[0], pr: s[1], es: s[2],
    src: { u: ui, k: "s", i: i }, re: function () { return exListen(ui, i); } };
}
function exWrite(ui, i) {
  var s = UN(ui).s[i];
  return { t: "write", head: "Escribe en inglés", es: s[2], en: s[0], pr: s[1], typed: "",
    src: { u: ui, k: "s", i: i }, re: function () { return exWrite(ui, i); } };
}
function exDict(ui, i) {
  if (!hasTTS) return exWrite(ui, i);
  var s = UN(ui).s[i];
  return { t: "write", head: "Dictado: escribe lo que oyes", listen: s[0], es: s[2], en: s[0], pr: s[1], typed: "",
    src: { u: ui, k: "s", i: i }, re: function () { return exDict(ui, i); } };
}
function exVocab(ui, i) {
  var v = UN(ui).v[i], rev = Math.random() < 0.4;
  var o = rev
    ? { t: "ch", head: "¿Cómo se dice en inglés?", prompt: v[2], opts: shuffle([v[0]].concat(others(UN(ui).v, i, 3, 0))), ans: v[0], en: v[0], pr: v[1] }
    : { t: "ch", head: "¿Qué significa esta palabra?", prompt: v[0], sub: v[1], sayPrompt: true, opts: shuffle([v[2]].concat(others(UN(ui).v, i, 3, 2))), ans: v[2] };
  o.src = { u: ui, k: "v", i: i }; o.re = function () { return exVocab(ui, i); };
  return o;
}
function exMatch(ui) {
  var idx = shuffle(range(UN(ui).v.length)).slice(0, 5);
  var pairs = idx.map(function (i) { return [UN(ui).v[i][0], UN(ui).v[i][2]]; });
  return { t: "match", head: "Une cada palabra con su significado", pairs: pairs, L: shuffle(range(5)), R: shuffle(range(5)), sel: null, ok: {}, errs: 0, flash: null,
    re: function () { return exMatch(ui); } };
}
function exFromSrc(s) {
  if (!UN(s.u)) return null;
  if (s.k === "q" && UN(s.u).q[s.i]) return exQ(s.u, s.i);
  if (s.k === "v" && UN(s.u).v[s.i]) return exVocab(s.u, s.i);
  if (s.k === "s" && UN(s.u).s[s.i]) return [exOrder, exPick, exWrite][rnd(3)](s.u, s.i);
  return null;
}
function buildPractice(ui) {
  var U = UN(ui), si = shuffle(range(U.s.length)), qi = shuffle(range(U.q.length)), vi = shuffle(range(U.v.length));
  var a = [];
  qi.slice(0, 3).forEach(function (i) { a.push(exQ(ui, i)); });
  si.slice(0, 2).forEach(function (i) { a.push(exOrder(ui, i)); });
  si.slice(2, 4).forEach(function (i) { a.push(exPick(ui, i)); });
  si.slice(4, 5).forEach(function (i) { a.push(exListen(ui, i)); });
  si.slice(5, 6).forEach(function (i) { a.push(exDict(ui, i)); });
  si.slice(6, 7).forEach(function (i) { a.push(exWrite(ui, i)); });
  if (!U.q.length) { a.push(exVocab(ui, vi[2])); a.push(exVocab(ui, vi[3])); if (si[7] !== undefined) a.push(exOrder(ui, si[7])); }
  a.push(exVocab(ui, vi[0]));
  return [exMatch(ui), exVocab(ui, vi[1])].concat(shuffle(a));
}
function buildExam(ui) {
  var U = UN(ui), si = shuffle(range(U.s.length)), qi = shuffle(range(U.q.length)), a = [];
  qi.slice(0, 6).forEach(function (i) { a.push(exQ(ui, i)); });
  si.slice(0, 2).forEach(function (i) { a.push(exOrder(ui, i)); });
  si.slice(2, 4).forEach(function (i) { a.push(exWrite(ui, i)); });
  si.slice(4, 6).forEach(function (i) { a.push(exListen(ui, i)); });
  return shuffle(a);
}
function startedUnits() { return range(UNITS.length).filter(started); }
function buildMixed(kind) {
  var us_ = startedUnits(), a = [];
  if (!us_.length) us_ = [0];
  for (var k = 0; k < 10; k++) {
    var ui = us_[rnd(us_.length)], U = UN(ui);
    if (kind === "vocab") a.push(exVocab(ui, rnd(U.v.length)));
    else if (kind === "listen") a.push(exListen(ui, rnd(U.s.length)));
    else if (kind === "dict") a.push(exDict(ui, rnd(U.s.length)));
    else {
      var fn = rnd(5);
      if (fn === 0 && U.q.length) a.push(exQ(ui, rnd(U.q.length)));
      else a.push([exOrder, exPick, exWrite, exListen][rnd(4)](ui, rnd(U.s.length)));
    }
  }
  return a;
}
function buildSound(si) {
  var list = si === null ? SOUNDS : [SOUNDS[si]], a = [];
  list.forEach(function (snd) {
    snd.pairs.forEach(function (p) {
      var w = p[rnd(2)];
      a.push({ t: "ch", head: "¿Cuál palabra oíste?", listen: w[0], two: true, opts: [p[0][0], p[1][0]], ans: w[0], en: p[0][0] + " / " + p[1][0], es: p[0][2] + " / " + p[1][2] });
    });
  });
  return shuffle(a).slice(0, 10);
}
function buildEdQuiz() {
  var list = typeof ED_QUIZ !== "undefined" ? shuffle(ED_QUIZ).slice(0, 10) : [];
  return list.map(function (it) {
    return {
      t: "ch", head: "¿Cómo suena el -ed al final?", listen: it[0],
      opts: ["/t/", "/d/", "/id/"], ans: it[1], en: it[0], pr: it[2], why: it[3]
    };
  });
}
function missKey(s) { return s.u + "|" + s.k + "|" + s.i; }
function topMisses(n) {
  return Object.keys(S.miss).map(function (k) { var p = k.split("|"); return { src: { u: /^\d+$/.test(p[0]) ? +p[0] : p[0], k: p[1], i: +p[2] }, c: S.miss[k] }; })
    .filter(function (m) { var u = UN(m.src.u); return u && u[m.src.k] && u[m.src.k][m.src.i]; })
    .sort(function (a, b) { return b.c - a.c; }).slice(0, n);
}
function srcLabel(s) {
  var it = UN(s.u)[s.k][s.i];
  return s.k === "v" ? it[0] + " = " + it[2] : it[0];
}
function buildStage(st) {
  var a = [];
  stageIds(st).forEach(function (ui) { UNITS[ui].q.forEach(function (q, i) { a.push([ui, i]); }); });
  var items = shuffle(a).slice(0, 14).map(function (p) { return exQ(p[0], p[1]); });
  var ids = shuffle(stageIds(st));
  for (var k = 0; k < 4; k++) { var ui = ids[k % ids.length]; items.push((k < 2 ? exOrder : exWrite)(ui, rnd(UNITS[ui].s.length))); }
  return shuffle(items);
}
function buildPlacement() {
  return PLACEMENT.map(function (q) { return { t: "ch", head: "Elige la respuesta correcta", prompt: q[0], opts: shuffle(q[1]), ans: q[1][0] }; });
}

/* ---------- sesión ---------- */
function startSession(mode, items, ui, title) {
  if (!items.length) return;
  sess = { mode: mode, items: items, i: 0, ok: 0, total: items.length, ans: null, ui: ui, title: title, xp: 0, fin: false };
  timerStart();
  render(); autoSay(); window.scrollTo(0, 0);
}
function cur() { return sess.items[sess.i]; }
function autoSay() { if (sess && !sess.fin && !sess.ans && cur().listen && !cur().spoken) { cur().spoken = true; say(cur().listen); } }
function sameSrc(a, b) { return a.u === b.u && a.k === b.k && a.i === b.i; }
function errFind(src) { for (var k = 0; k < S.err.length; k++) if (sameSrc(S.err[k], src)) return k; return -1; }
function answer(ok, extra) {
  var ex = cur(), track = sess.mode !== "place" && sess.mode !== "sound";
  sess.ans = { ok: ok, typo: !!(extra && extra.typo) };
  if (extra && extra.typo) sess.ans.note = "Aceptada, pero revisa un detalle de ortografía:";
  if (track) { logAdd("n", 1); if (ok) logAdd("k", 1); }
  if (ok) {
    if (!ex.retry) sess.ok++;
    if (sess.mode !== "place") gain(ex.retry ? 5 : 10);
    if (ex.src && sess.mode === "review" && !ex.retry) {
      var p = errFind(ex.src);
      if (p >= 0) {
        var e = S.err[p]; e.st = (e.st || 0) + 1;
        if (e.st >= INTERVALS.length) { S.err.splice(p, 1); sess.ans.note = "Dominado. Sale de tu lista de repaso."; }
        else { e.d = dayNum() + INTERVALS[e.st]; sess.ans.note = "Bien. Lo volverás a ver en " + INTERVALS[e.st] + " días."; }
      }
    }
  } else {
    if (ex.src && track) {
      var mk = missKey(ex.src); S.miss[mk] = (S.miss[mk] || 0) + 1;
      var q = errFind(ex.src), item = q >= 0 ? S.err[q] : { u: ex.src.u, k: ex.src.k, i: ex.src.i };
      item.st = 0; item.d = dayNum() + INTERVALS[0];
      if (q < 0) { S.err.push(item); if (S.err.length > 120) S.err.shift(); }
    }
    if ((sess.mode === "practice" || sess.mode === "review" || sess.mode === "mixed") && !ex.retry && ex.re) {
      var r = ex.re(); r.retry = true; sess.items.push(r);
    }
  }
  save(); render();
  if (ex.en && !(ex.listen && ex.t === "ch") && sess.mode !== "place") say(ex.en.split(" / ")[0]);
}
function nextEx() {
  sess.i++; sess.ans = null;
  if (sess.i >= sess.items.length) finish();
  render(); autoSay(); window.scrollTo(0, 0);
}
function stageFirst(st) { return stageIds(st)[0] || 0; }
function finish() {
  sess.fin = true; timerStop();
  var pct = Math.round(sess.ok / sess.total * 100);
  sess.pct = pct;
  if (sess.mode === "practice") { us(sess.ui).p++; }
  if (sess.mode === "exam") {
    var u = us(sess.ui), was = u.e >= PASS;
    if (pct > u.e) u.e = pct;
    if (pct >= PASS && !was) { gain(50); sess.bonus = 50; }
  }
  if (sess.mode === "stage") {
    var wasS = (S.stg[sess.st] || 0) >= PASS;
    if (pct > (S.stg[sess.st] || 0)) S.stg[sess.st] = pct;
    if (pct >= PASS && !wasS) { gain(100); }
  }
  if (sess.mode === "place") {
    var sc = sess.ok;
    S.start = sc <= 3 ? 0 : sc <= 6 ? stageFirst(1) : sc <= 9 ? stageFirst(2) : sc <= 12 ? stageFirst(3) : stageFirst(4);
    S.placed = true;
  }
  save();
}

/* ---------- vistas: ejercicios ---------- */
function fbHtml(ex) {
  var ok = sess.ans.ok, typo = sess.ans.typo;
  var cls = ok ? (typo ? "warn" : "ok") : "bad";
  var ttl = ok ? (typo ? "¡Casi perfecto! (pequeño error de dedo)" : "¡Correcto!") : "Casi. Fíjate bien:";
  var h = '<div class="fb ' + cls + '" role="status"><div class="ttl">' + ttl + '</div>';
  if (!ok && ex.t === "ch" && !ex.en) h += '<div>Respuesta correcta: <b>' + esc(ex.ans) + '</b></div>';
  if (!ok && ex.t === "ch" && ex.en && ex.ans !== ex.en) h += '<div>Respuesta correcta: <b>' + esc(ex.ans) + '</b></div>';
  if (ex.t === "write" && (!ok || typo) && ex.typed) h += writeDiffHtml(ex.typed, ex.en);
  if (ex.en) {
    h += '<div class="row"><div class="grow"><div class="en">' + esc(ex.en) + '</div>' + prLine(ex.en.split(" / ")[0], ex.pr) +
      (ex.es ? '<div class="es">' + esc(ex.es) + '</div>' : '') + '</div>' + aud(ex.en.split(" / ")[0], true) + '</div>';
  }
  if (ex.why) h += '<div>' + esc(ex.why) + '</div>';
  if (sess.ans.note && !typo) h += '<div><b>' + esc(sess.ans.note) + '</b></div>';
  if (!ok && ex.src && sess.mode !== "place" && sess.mode !== "sound") h += '<div class="muted">Queda programado en tu repaso para mañana.</div>';
  if (!ok && ex.retry !== true && ex.re && sess.mode !== "exam" && sess.mode !== "place" && sess.mode !== "sound") h += '<div class="muted">Te la vuelvo a preguntar al final.</div>';
  h += '</div><button type="button" class="primary full" data-a="next" id="btn-next">Continuar</button>';
  return h;
}
function viewEx() {
  var ex = cur(), A = sess.ans, h = "";
  h += '<div class="sx-top"><button type="button" class="small ghost" data-a="quit" aria-label="Salir del ejercicio">Salir</button><div class="bar"><span style="width:' + Math.round(sess.i / sess.items.length * 100) + '%"></span></div><span class="muted">' + (sess.i + 1) + "/" + sess.items.length + '</span></div>';
  h += '<h3>' + esc(ex.head) + (ex.retry ? " · segunda oportunidad" : "") + '</h3>';
  if (ex.t === "ch") {
    if (ex.listen) {
      h += '<div class="row" style="justify-content:center;gap:14px;padding:10px 0"><button type="button" class="ib big" data-a="say" data-v="' + esc(ex.listen) + '" aria-label="Escuchar">' + SPK + '</button><button type="button" class="ib" data-a="slow" data-v="' + esc(ex.listen) + '">Lento</button></div>';
    } else {
      h += '<div class="row"><div class="prompt grow">' + esc(ex.prompt) + '</div>' + (ex.sayPrompt ? aud(ex.prompt) : "") + '</div>';
      if (ex.sub) h += '<div class="pr">' + esc(ex.sub) + '</div>'; else h += prLine(ex.prompt);
    }
    var ops = (ex.listen && !A) ? [] : optPr(ex.opts);
    h += '<div class="opts' + (ex.two ? " two" : "") + '">';
    ex.opts.forEach(function (o, k) {
      var c = "";
      if (A) { if (o === ex.ans) c = " ok"; else if (o === ex.picked) c = " bad"; }
      h += '<button type="button" class="' + c + '" data-a="opt" data-v="' + k + '"' + (A ? " disabled" : "") + '>' + esc(o) + opr(ops[k]) + '</button>';
    });
    h += '</div>';
  } else if (ex.t === "order") {
    h += '<div class="prompt">' + esc(ex.es) + '</div><div class="slots" aria-label="Tu respuesta">';
    ex.chosen.forEach(function (b, pos_) { h += '<button type="button" class="wd" data-a="unpick" data-v="' + pos_ + '"' + (A ? " disabled" : "") + '>' + esc(ex.words[b]) + opr(pron(ex.words[b])) + '</button>'; });
    h += '</div><div class="bank">';
    ex.bank.forEach(function (b) { var used = ex.chosen.indexOf(b) >= 0; h += '<button type="button" class="wd' + (used ? " used" : "") + '" data-a="bank" data-v="' + b + '"' + (A || used ? " disabled" : "") + '>' + esc(ex.words[b]) + opr(pron(ex.words[b])) + '</button>'; });
    h += '</div>';
    if (!A) h += '<button type="button" class="primary full" data-a="check"' + (ex.chosen.length ? "" : " disabled") + '>Comprobar</button>';
  } else if (ex.t === "write") {
    h += (ex.listen
      ? '<div class="row" style="justify-content:center;gap:14px;padding:10px 0"><button type="button" class="ib big" data-a="say" data-v="' + esc(ex.listen) + '" aria-label="Escuchar">' + SPK + '</button><button type="button" class="ib" data-a="slow" data-v="' + esc(ex.listen) + '">Lento</button></div>'
      : '<div class="prompt">' + esc(ex.es) + '</div>') + '<label class="muted" for="wr">' + (ex.listen ? "Escribe en inglés lo que oíste" : "Tu respuesta en inglés") + '</label>' +
      '<input class="txt" id="wr" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="' + esc(ex.typed) + '"' + (A ? " disabled" : "") + '>';
    if (!A) h += '<button type="button" class="primary full" data-a="check">Comprobar</button>';
  } else if (ex.t === "match") {
    h += '<div class="match">';
    for (var k = 0; k < 5; k++) {
      var l = ex.L[k], r = ex.R[k];
      h += '<button type="button" class="' + (ex.ok[l] ? "ok" : ex.sel === l ? "sel" : "") + (ex.flash && ex.flash[0] === l ? " bad" : "") + '" data-a="mL" data-v="' + l + '"' + (ex.ok[l] ? " disabled" : "") + '>' + esc(ex.pairs[l][0]) + opr(pron(ex.pairs[l][0])) + '</button>';
      h += '<button type="button" class="' + (ex.ok[r] ? "ok" : "") + (ex.flash && ex.flash[1] === r ? " bad" : "") + '" data-a="mR" data-v="' + r + '"' + (ex.ok[r] ? " disabled" : "") + '>' + esc(ex.pairs[r][1]) + '</button>';
    }
    h += '</div><p class="muted">Toca una palabra en inglés y luego su significado.</p>';
  }
  if (A) h += fbHtml(ex);
  return h;
}
function viewResult() {
  var p = sess.pct, m = sess.mode, h = '<div class="card" style="align-items:center;text-align:center">';
  if (m === "place") {
    var u = UNITS[S.start];
    h += '<h3>Resultado de la prueba</h3><div class="big-score">' + sess.ok + "/" + sess.total + '</div>' +
      '<p>Tu punto de partida recomendado es la <b>unidad ' + num(S.start) + ": " + esc(u.t) + '</b> (' + esc(STAGES[u.st]) + ').</p>' +
      '<p class="muted">Las unidades anteriores siguen abiertas. Si dudas de algún tema, repásalo: construir sobre una base firme ahorra tiempo.</p>' +
      '<button type="button" class="primary full" data-a="open" data-v="' + S.start + '">Ir a esa unidad</button><button type="button" class="ghost full" data-a="exit">Ver toda la ruta</button>';
  } else if (m === "stage") {
    var okS = p >= PASS;
    h += '<h3>' + esc(sess.title) + '</h3><div class="big-score" style="color:var(' + (okS ? "--accent" : "--wrong") + ')">' + p + '%</div>' +
      '<p><b>' + (okS ? "¡Etapa aprobada! Ganaste una medalla." : "Todavía no. Se aprueba con " + PASS + " %.") + '</b></p>' +
      '<p class="muted">' + (okS ? "Ganaste " + sess.xp + " XP. Estás listo para la siguiente etapa." : "Repasa las unidades donde fallaste y vuelve a intentarlo.") + '</p>' +
      '<button type="button" class="ghost full" data-a="exit">Volver a la ruta</button>';
  } else if (m === "exam") {
    var pass = p >= PASS;
    h += '<h3>Examen · ' + esc(sess.title) + '</h3><div class="big-score" style="color:var(' + (pass ? "--accent" : "--wrong") + ')">' + p + '%</div>' +
      '<p><b>' + (pass ? "¡Unidad aprobada!" : "Todavía no. Se aprueba con " + PASS + " %.") + '</b></p>' +
      '<p class="muted">' + (pass ? "Ganaste " + sess.xp + " XP. Sigue con la siguiente unidad." : "Repasa la clase, haz una práctica más y vuelve a intentarlo. Equivocarse es parte de aprender.") + '</p>';
    var nx = nextOf(sess.ui);
    if (pass && nx !== null) h += '<button type="button" class="primary full" data-a="open" data-v="' + nx + '">Siguiente unidad: ' + esc(UNITS[nx].t) + '</button>';
    if (!pass) h += '<button type="button" class="primary full" data-a="cls" data-v="' + sess.ui + '">Repasar la clase</button>';
    h += '<button type="button" class="ghost full" data-a="exit">Volver</button>';
  } else {
    h += '<h3>' + esc(sess.title) + '</h3><div class="big-score">' + p + '%</div>' +
      '<p><b>' + (p >= 90 ? "¡Excelente trabajo!" : p >= 70 ? "¡Bien hecho!" : "Buen esfuerzo. Con práctica sale.") + '</b></p>' +
      '<p class="muted">Aciertos a la primera: ' + sess.ok + " de " + sess.total + ". Ganaste " + sess.xp + ' XP.</p>';
    if (m === "practice" && typeof sess.ui === "string") h += '<button type="button" class="primary full" data-a="pack" data-v="' + esc(sess.ui) + '">Practicar otra vez</button>';
    if (m === "practice" && typeof sess.ui === "number") h += '<button type="button" class="primary full" data-a="exam" data-v="' + sess.ui + '">Hacer el examen de la unidad</button><button type="button" class="ghost full" data-a="practice" data-v="' + sess.ui + '">Practicar otra vez</button>';
    h += '<button type="button" class="ghost full" data-a="exit">Volver</button>';
  }
  return h + '</div>';
}

/* ---------- vistas: flashcards (tarjetas SRS) ---------- */
function fcPool() {
  var us_ = startedUnits(); if (!us_.length) us_ = [0];
  var seen = {}, list = [];
  us_.forEach(function (ui) {
    var U = UNITS[ui];
    U.v.forEach(function (v) {
      var key = v[0].toLowerCase();
      if (seen[key]) return;
      seen[key] = 1;
      var ex = U.s.filter(function (s) { return norm(s[0]).indexOf(norm(v[0])) >= 0; })[0] || U.s[0] || null;
      list.push({ key: key, en: v[0], pr: v[1], es: v[2], unit: U.t, ex: ex });
    });
  });
  return list;
}
function fcDueCount() {
  var t = dayNum(), pool = fcPool();
  return pool.filter(function (c) { var r = S.fc[c.key]; return !r || r.d <= t; }).length;
}
function fcMasteredCount() {
  return Object.keys(S.fc).filter(function (k) { return (S.fc[k].st || 0) >= 2; }).length;
}
function fcOpen(mode) {
  var t = dayNum(), pool = fcPool();
  var due = pool.filter(function (c) { var r = S.fc[c.key]; return r && r.d <= t; });
  var fresh = pool.filter(function (c) { return !S.fc[c.key]; });
  var chosen = mode === "all" ? shuffle(pool).slice(0, 12) : shuffle(due).concat(shuffle(fresh)).slice(0, 12);
  if (!chosen.length) chosen = shuffle(pool).slice(0, 12);
  fc = { cards: chosen, i: 0, total: chosen.length, done: 0, flip: false, hint: false, xp: 0, fin: false };
  timerStart(); render(); window.scrollTo(0, 0);
  if (hasTTS) say(fc.cards[0].en);
}
function fcRate(level) {
  var c = fc.cards[fc.i], t = dayNum();
  var r = S.fc[c.key] || { st: 0, d: t };
  if (level === 0) {
    r.st = 0; r.d = t + 1;
    if (!c.retry) { var copy = Object.assign({}, c, { retry: true }); fc.cards.push(copy); }
  } else if (level === 1) {
    r.st = Math.min(r.st, 1); r.d = t + 1;
    if (!c.retry) fc.done++;
    gain(5);
  } else {
    r.st = Math.min(FC_INTERVALS.length - 1, (r.st || 0) + 1);
    r.d = t + FC_INTERVALS[r.st];
    if (!c.retry) fc.done++;
    gain(10);
  }
  S.fc[c.key] = r; save();
  fc.i++; fc.flip = false; fc.hint = false;
  if (fc.i >= fc.cards.length) { fc.fin = true; timerStop(); render(); return; }
  render();
  if (hasTTS) say(fc.cards[fc.i].en);
}
function viewFc() {
  var h = '<div class="sx-top"><button type="button" class="small ghost" data-a="fcquit">Salir</button><div class="bar"><span style="width:' + Math.round(fc.i / fc.cards.length * 100) + '%"></span></div><span class="muted">' + Math.min(fc.i + 1, fc.cards.length) + "/" + fc.cards.length + '</span></div>';
  if (fc.fin) {
    return h + '<div class="card" style="text-align:center;align-items:center"><h3>Tarjetas terminadas</h3><div class="big-score">' + fc.done + "/" + fc.total + '</div>' +
      '<p><b>¡Buen repaso de vocabulario!</b></p><p class="muted">Ganaste ' + fc.xp + ' XP. Las palabras que dominaste volverán más espaciadas en el tiempo.</p>' +
      '<button type="button" class="primary full" data-a="fcstart" data-v="due">Otra ronda</button><button type="button" class="ghost full" data-a="fcquit">Volver a Repaso</button></div>';
  }
  var c = fc.cards[fc.i];
  h += '<h3>Tarjeta de vocabulario' + (c.retry ? " · repaso" : "") + '</h3>';
  h += '<div class="card fcard"><span class="chip plain">' + esc(c.unit) + '</span>' +
    '<div class="fcard-word">' + esc(c.en) + '</div>' +
    (fc.flip || fc.hint ? '<div class="pr" style="font-size:17px">' + esc(c.pr) + '</div>' : '<button type="button" class="small ghost" data-a="fchint">Ver pronunciación</button>') +
    '<div class="row" style="justify-content:center">' + aud(c.en, true) + '</div>';
  if (fc.flip) {
    h += '<div class="fcard-back"><div class="fcard-es">' + esc(c.es) + '</div>' +
      (c.ex ? '<div class="exline" style="text-align:left;width:100%"><div class="grow"><div class="en" style="font-size:16px">' + esc(c.ex[0]) + '</div>' + prLine(c.ex[0], c.ex[1]) + '<div class="es">' + esc(c.ex[2]) + '</div></div>' + aud(c.ex[0], true) + '</div>' : '') +
      '</div>';
  }
  h += '</div>';
  if (!fc.flip) {
    h += '<p class="muted" style="text-align:center">Piensa qué significa y dilo en voz alta antes de voltear.</p>' +
      '<button type="button" class="primary full" data-a="fcflip">Voltear tarjeta</button>';
  } else {
    h += '<div class="fcard-rate">' +
      '<button type="button" class="bad" data-a="fcrate" data-v="0">No la sabía<br><span class="muted">Repite hoy</span></button>' +
      '<button type="button" class="sel" data-a="fcrate" data-v="1">Dudé<br><span class="muted">Mañana</span></button>' +
      '<button type="button" class="ok" data-a="fcrate" data-v="2">Fácil<br><span class="muted">Más días</span></button>' +
      '</div>';
  }
  return h;
}

/* ---------- vistas: ruta ---------- */
function unitRow(i, next) {
  var U = UNITS[i], u = us(i), d = done(i), meta = [U.lv];
  if (u.c) meta.push("Clase vista");
  if (u.h) meta.push("Historia leída");
  if (u.p) meta.push("Prácticas: " + u.p);
  if (u.e) meta.push("Examen " + u.e + "%");
  return '<button type="button" class="unit' + (d ? " done" : "") + '" data-a="open" data-v="' + i + '"><span class="num">' + (d ? "✓" : num(i)) + '</span><span class="grow"><span class="tt">' + esc(U.t) + '</span><br><span class="meta">' + meta.join(" · ") + '</span></span>' +
    (i === next ? '<span class="chip gold">Sigue aquí</span>' : d ? '<span class="chip">Aprobada</span>' : "") + '</button>';
}
function viewHome() {
  var nx = nextUnit(), dx = dayXp(), due = dueList().length, g = goalObj(), h = "";
  if (nav.openSt === null) {
    nav.openSt = {};
    nav.openSt[nx !== null ? UNITS[nx].st : 0] = true;
  }
  h += '<section class="hero"><h1>Optimiza tu inglés</h1><p class="muted">Curso completo de ' + UNITS.length + ' unidades desde cero hasta nivel avanzado, explicado en español paso a paso.</p>' +
    '<div><div class="row" style="justify-content:space-between"><b>Meta de hoy</b><span>' + Math.min(dx, GOAL) + " / " + GOAL + ' XP</span></div><div class="bar" style="margin-top:6px"><span style="width:' + Math.min(100, Math.round(dx / GOAL * 100)) + '%"></span></div></div>' +
    (nx !== null ? '<button type="button" class="full" data-a="open" data-v="' + nx + '">' + (S.xp ? "Continuar" : "Empezar") + ": unidad " + num(nx) + " · " + esc(UNITS[nx].t) + '</button>' : '<p><b>¡Terminaste todas las unidades!</b> Usa Repaso para mantenerlo fresco.</p>') +
    '</section>';
  if (!S.xp) h += '<div class="card"><h3>Cómo funciona</h3><div class="step"><span class="n">1</span><p><b>Clase.</b> Te explico el tema en español, desde cero.</p></div><div class="step"><span class="n">2</span><p><b>Historia y práctica.</b> Lees, escuchas y contestas ejercicios.</p></div><div class="step"><span class="n">3</span><p><b>Examen.</b> Con 80 % apruebas y sigues con la siguiente unidad.</p></div><p class="muted">Con 20 minutos diarios avanzas una unidad cada uno o dos días.</p></div>';
  else h += wordOfDay();
  if (due) h += '<div class="card"><h3>Repaso de hoy</h3><p>Tienes <b>' + due + "</b> " + (due === 1 ? "ejercicio programado" : "ejercicios programados") + ' para hoy. Hazlos antes de avanzar: es lo que más fija la memoria.</p><button type="button" class="primary" data-a="review">Hacer mi repaso</button></div>';
  if (!S.placed && !S.xp) {
    h += '<div class="card"><h3>¿Ya sabes algo de inglés?</h3><p>Haz la prueba de nivel de 15 preguntas y te digo en qué unidad empezar. Si empiezas desde cero, sáltatela y toca Empezar.</p><button type="button" class="ghost" data-a="place">Hacer la prueba de nivel</button></div>';
  }
  if (!g) {
    h += '<div class="card"><h3>¿Para qué quieres el inglés?</h3><p class="muted">Elige tu motivo y te pongo primero el vocabulario y los diálogos de ese tema. Puedes cambiarlo cuando quieras.</p><div class="stack" style="gap:8px">' +
      GOALS.map(function (x) { return '<button type="button" data-a="goal" data-v="' + x.id + '"><b>' + esc(x.name) + '</b><br><span class="muted">' + esc(x.desc) + '</span></button>'; }).join("") + '</div></div>';
  } else {
    h += '<div class="row" style="justify-content:space-between"><h2 class="stage">Tu meta: ' + esc(g.name) + '</h2><button type="button" class="small ghost" data-a="goal" data-v="">Cambiar</button></div>';
    g.packs.forEach(function (p, k) {
      var key = "g:" + g.id + ":" + k, u = us(key);
      h += '<button type="button" class="unit' + (u.p >= 3 ? " done" : "") + '" data-a="pack" data-v="' + key + '"><span class="num">' + (u.p >= 3 ? "✓" : "★") + '</span><span class="grow"><span class="tt">' + esc(p.t) + '</span><br><span class="meta">10 palabras y 8 frases · Prácticas: ' + u.p + '</span></span><span class="chip gold">Tu meta</span></button>';
    });
    h += '<button type="button" class="ghost small" style="align-self:flex-start" data-a="packlist" data-v="' + g.id + '">Ver las palabras de mi meta</button>';
    if (nav.packlist) {
      g.packs.forEach(function (p) {
        h += '<div class="card"><h3>' + esc(p.t) + '</h3><div class="vgrid">' + p.v.map(function (v) { return '<div><div class="row" style="justify-content:space-between"><span class="en">' + esc(v[0]) + '</span>' + aud(v[0]) + '</div><span class="pr">' + esc(v[1]) + '</span><span class="es">' + esc(v[2]) + '</span></div>'; }).join("") + '</div>' +
          p.s.map(function (s) { return '<div class="exline"><div class="grow"><div class="en">' + esc(s[0]) + '</div><div class="pr">' + esc(s[1]) + '</div><div class="es">' + esc(s[2]) + '</div></div>' + aud(s[0], true) + '</div>'; }).join("") + '</div>';
      });
    }
  }
  STAGES.forEach(function (name, st) {
    var ids = stageIds(st), dn = ids.filter(done).length, pct = Math.round(dn / ids.length * 100);
    var sp = S.stg[st] || 0, isOpen = !!nav.openSt[st];
    h += '<details class="stage-box" data-st="' + st + '"' + (isOpen ? " open" : "") + '>' +
      '<summary class="stage-sum"><div class="grow"><div class="row" style="justify-content:space-between"><span>' + esc(name) + '</span><span class="chip ' + (sp >= PASS ? "" : "plain") + '">' + (sp >= PASS ? "★ " : "") + dn + "/" + ids.length + '</span></div>' +
      '<div class="bar" style="margin-top:8px;height:6px"><span style="width:' + pct + '%"></span></div></div></summary>' +
      '<div class="stack" style="gap:10px;padding:0 12px 14px">';
    ids.forEach(function (i) { h += unitRow(i, nx); });
    h += '<button type="button" class="unit' + (sp >= PASS ? " done" : "") + '" data-a="stage" data-v="' + st + '"><span class="num">' + (sp >= PASS ? "✓" : "★") + '</span><span class="grow"><span class="tt">Examen de la etapa</span><br><span class="meta">18 preguntas de todas las unidades de esta etapa' + (sp ? " · Mejor: " + sp + "%" : "") + '</span></span>' + (sp >= PASS ? '<span class="chip">Medalla</span>' : "") + '</button>';
    h += '</div></details>';
  });
  return h;
}
var ALLV = null;
function allVocab() {
  if (ALLV) return ALLV;
  var seen = {}; ALLV = [];
  ORDER.forEach(function (i) { UNITS[i].v.forEach(function (v) { if (!seen[v[0]]) { seen[v[0]] = 1; ALLV.push([v[0], v[1], v[2], UNITS[i].t]); } }); });
  Object.keys(PACKS).forEach(function (k) { PACKS[k].v.forEach(function (v) { if (!seen[v[0]]) { seen[v[0]] = 1; ALLV.push([v[0], v[1], v[2], PACKS[k].t]); } }); });
  return ALLV;
}
function wordOfDay() {
  var a = allVocab(), w = a[(dayNum() * 7) % a.length];
  return '<div class="card"><h3>Palabra del día</h3><div class="row"><div class="grow"><div class="en" style="font-size:22px">' + esc(w[0]) + '</div><div class="pr">' + esc(w[1]) + '</div><div class="es">' + esc(w[2]) + '</div></div>' + aud(w[0], true) + '</div><p class="muted">Dila en voz alta tres veces y úsala hoy en una oración.</p></div>';
}
function stepCard(n, title, chip, desc, btnClass, act, i, label) {
  return '<div class="card"><div class="step"><span class="n">' + n + '</span><div class="grow stack" style="gap:8px"><b>' + title + chip + '</b><span class="muted">' + desc + '</span><button type="button" class="' + btnClass + '" data-a="' + act + '" data-v="' + i + '">' + label + '</button></div></div></div>';
}
function viewUnit(i) {
  var U = UNITS[i], u = us(i), h = "";
  h += '<button type="button" class="small ghost" style="align-self:flex-start" data-a="back">← Ruta</button>';
  h += '<div class="card"><span class="chip plain" style="align-self:flex-start">Unidad ' + num(i) + " · " + esc(U.lv) + '</span><h2>' + esc(U.t) + '</h2><p><b>Al terminar podrás:</b> ' + esc(U.g) + '</p></div>';
  h += stepCard(1, "Clase", u.c ? ' <span class="chip">Vista</span>' : "", "Te explico el tema desde cero, con ejemplos que puedes escuchar y un mini reto.", u.c ? "ghost" : "primary", "cls", i, u.c ? "Repasar la clase" : "Empezar la clase");
  h += stepCard(2, "Historia", u.h ? ' <span class="chip">Leída</span>' : "", "Una lectura corta con el tema de la unidad y preguntas de comprensión.", u.c && !u.h ? "primary" : "ghost", "story", i, u.h ? "Leer otra vez" : "Leer la historia");
  h += stepCard(3, "Práctica", u.p ? ' <span class="chip">' + u.p + (u.p === 1 ? " vez" : " veces") + '</span>' : "", "Elegir, ordenar, escuchar, dictado, escribir y unir. Lo que falles regresa al final y se programa para repaso.", u.h && !u.p ? "primary" : "ghost", "practice", i, "Practicar");
  h += stepCard(4, "Examen", u.e ? ' <span class="chip' + (u.e >= PASS ? "" : " gold") + '">Mejor: ' + u.e + '%</span>' : "", "12 preguntas sin segunda oportunidad. Con " + PASS + " % apruebas la unidad.", u.p && u.e < PASS ? "primary" : "ghost", "exam", i, "Hacer el examen");
  h += '<button type="button" class="ghost" data-a="shadow" data-v="' + i + '">Escucha y repite las frases de esta unidad</button>';
  var nxu = nextOf(i);
  if (nxu !== null) h += '<button type="button" class="ghost" data-a="open" data-v="' + nxu + '">Siguiente unidad: ' + esc(UNITS[nxu].t) + ' →</button>';
  return h;
}
function viewStory(i) {
  var st = STORIES[i], h = "";
  h += '<button type="button" class="small ghost" style="align-self:flex-start" data-a="open" data-v="' + i + '">← Unidad ' + num(i) + '</button>';
  h += '<div class="card"><h3>Historia</h3><h2>' + esc(st[0]) + '</h2><p class="muted">Primero escucha todo sin leer la traducción. Después lee frase por frase y contesta.</p>' +
    (hasTTS ? '<button type="button" class="primary" data-a="storyall" data-v="' + i + '">Escuchar la historia completa</button>' : "") + '</div>';
  h += '<div class="card">' + st[1].map(function (s) {
    return '<div class="exline"><div class="grow"><div class="en">' + esc(s[0]) + '</div>' + prLine(s[0]) + '<button type="button" class="small ghost" data-a="rev" style="margin-top:6px">Ver traducción</button><div class="es" hidden>' + esc(s[1]) + '</div></div>' + aud(s[0], true) + '</div>';
  }).join("") + '</div>';
  h += '<div class="card"><h3>¿Entendiste?</h3>' + st[2].map(function (q) {
    var os = shuffle(q[1]), ps = optPr(os);
    return '<div class="mini"><div class="en">' + esc(q[0]) + '</div>' + prLine(q[0]) + '<div class="opts">' + os.map(function (o, k) {
      return '<button type="button" data-a="mini" data-ok="' + (o === q[1][0] ? 1 : 0) + '">' + esc(o) + opr(ps[k]) + '</button>';
    }).join("") + '</div><div class="muted" hidden>La respuesta es: ' + esc(q[1][0]) + '</div></div>';
  }).join("") + '</div>';
  h += '<button type="button" class="primary" data-a="storydone" data-v="' + i + '">Terminé la lectura</button>';
  return h;
}
function tableHtml(rows) {
  return '<div class="tb">' + rows.map(function (r) { return '<div class="tr"><span class="a">' + esc(r[0]) + (/\d/.test(r[0]) ? "" : opr(pron(r[0]))) + '</span><span class="b">' + esc(r[1]) + '</span>' + aud(r[0]) + '</div>'; }).join("") + '</div>';
}
function viewClass(i) {
  var U = UNITS[i], h = "";
  h += '<button type="button" class="small ghost" style="align-self:flex-start" data-a="open" data-v="' + i + '">← Unidad ' + num(i) + '</button>';
  h += '<div class="card"><h3>Clase</h3><h2>' + esc(U.t) + '</h2><p><b>Meta:</b> ' + esc(U.g) + '</p><p class="muted">Lee con calma. Toca la bocina para oír cada ejemplo y repítelo en voz alta: la boca también aprende.</p></div>';
  U.x.forEach(function (x, k) {
    h += '<div class="card"><h3>Paso ' + (k + 1) + " de " + U.x.length + '</h3><b style="font-size:18px">' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p>' + (x[2] ? tableHtml(x[2]) : "") + '</div>';
  });
  if (U.tip) h += '<div class="tipbox"><b>Error común.</b> ' + esc(U.tip) + '</div>';
  h += '<div class="card"><h3>Vocabulario de la unidad</h3><div class="vgrid">' + U.v.map(function (v) {
    return '<div><div class="row" style="justify-content:space-between"><span class="en">' + esc(v[0]) + '</span>' + aud(v[0]) + '</div><span class="pr">' + esc(v[1]) + '</span><span class="es">' + esc(v[2]) + '</span></div>';
  }).join("") + '</div></div>';
  h += '<div class="card"><h3>Ejemplos: escucha, repite y adivina</h3><p class="muted">Antes de ver la traducción, intenta adivinar qué significa.</p>' + U.s.map(function (s) {
    return '<div class="exline"><div class="grow"><div class="en">' + esc(s[0]) + '</div><div class="pr">' + esc(s[1]) + '</div><button type="button" class="small ghost" data-a="rev" style="margin-top:6px">Ver traducción</button><div class="es" hidden>' + esc(s[2]) + '</div></div>' + aud(s[0], true) + '</div>';
  }).join("") + '</div>';
  h += '<div class="card"><h3>Mini reto</h3><p class="muted">Tres preguntas rápidas para comprobar que quedó claro.</p>' + U.q.slice(0, 3).map(function (q) {
    var os = shuffle(q[1]), ps = optPr(os);
    return '<div class="mini"><div class="en">' + esc(q[0]) + '</div>' + prLine(q[0]) + '<div class="opts">' + os.map(function (o, k) {
      return '<button type="button" data-a="mini" data-ok="' + (o === q[1][0] ? 1 : 0) + '">' + esc(o) + opr(ps[k]) + '</button>';
    }).join("") + '</div><div class="muted" hidden>' + esc(q[2]) + '</div></div>';
  }).join("") + '</div>';
  h += '<button type="button" class="primary" data-a="clsdone" data-v="' + i + '">Terminé la clase. Vamos a practicar</button>';
  return h;
}

/* ---------- vistas: repaso, sonidos, guía, perfil ---------- */
function viewRepaso() {
  var due = dueList().length, all = S.err.length, st = startedUnits().length, t = dayNum(), h = "";
  var tom = S.err.filter(function (e) { return e.d === t + 1; }).length, week = S.err.filter(function (e) { return e.d > t + 1 && e.d <= t + 7; }).length;
  var fcd = fcDueCount(), fcm = fcMasteredCount();
  h += '<div class="card"><h2>Repaso</h2><p class="muted">Cada ejercicio que fallas vuelve al día siguiente, luego a los 3 días y luego a los 7. Si lo aciertas las tres veces, queda dominado. Así pasa a tu memoria de largo plazo.</p></div>';
  h += '<div class="card"><h3>Repaso de hoy</h3><div class="tiles"><div class="tile"><div class="v">' + due + '</div><div class="muted">Para hoy</div></div><div class="tile"><div class="v">' + (all - due) + '</div><div class="muted">Programados</div></div></div>' +
    (due ? '<button type="button" class="primary" data-a="review">Hacer mi repaso de hoy</button>' : '<p>' + (all ? "Hoy no te toca ninguno. Mañana: " + tom + ". En los siguientes 7 días: " + week + "." : "No tienes nada pendiente. Lo que falles en las prácticas aparecerá aquí.") + '</p>') +
    (!due && all ? '<button type="button" class="ghost" data-a="review" data-v="early">Adelantar el repaso</button>' : "") + '</div>';
  h += '<div class="card"><h3>Tarjetas de vocabulario (Flashcards)</h3><p class="muted">Repaso activo con repetición espaciada (1, 3, 7, 14 días). Escuchas la palabra, recuerdas su significado y calificas qué tan fácil fue.</p>' +
    '<div class="tiles"><div class="tile"><div class="v">' + fcd + '</div><div class="muted">Listas para repasar</div></div><div class="tile"><div class="v">' + fcm + '</div><div class="muted">Dominadas</div></div></div>' +
    '<div class="row"><button type="button" class="' + (due ? "ghost" : "primary") + ' grow" data-a="fcstart" data-v="due">Practicar 12 tarjetas</button><button type="button" class="ghost" data-a="fcstart" data-v="all">Mezclar todas</button></div></div>';
  var tm = topMisses(5);
  if (tm.length) h += '<div class="card"><h3>Lo que más te cuesta</h3><p class="muted">Una sesión con lo que más veces has fallado.</p><button type="button" class="ghost" data-a="hard">Practicar mis puntos débiles</button></div>';
  if (!st) {
    h += '<div class="card"><h3>Práctica mixta</h3><p>Empieza tu primera unidad y aquí aparecerán ejercicios mezclados de todo lo que hayas estudiado.</p><button type="button" class="ghost" data-a="tab" data-v="ruta">Ir a la ruta</button></div>';
  } else {
    h += '<div class="card"><h3>Práctica mixta</h3><p>10 ejercicios al azar de las ' + st + ' unidades que ya empezaste.</p><button type="button" class="ghost" data-a="mixed" data-v="all">Empezar</button></div>';
    h += '<div class="card"><h3>Vocabulario rápido</h3><p>10 palabras para mantener fresca la memoria.</p><button type="button" class="ghost" data-a="mixed" data-v="vocab">Empezar</button></div>';
  }
  return h;
}
function viewSonidos() {
  var h = '<div class="card"><h2>Pronunciación</h2><p class="muted">Estos son los sonidos del inglés americano que más nos cuestan a quienes hablamos español. Escucha cada par, repítelo en voz alta y luego juega a distinguirlos.</p>' +
    (hasTTS
      ? '<div class="stack" style="gap:8px"><button type="button" class="primary" data-a="sound" data-v="all">Juego: ¿cuál palabra oíste?</button><button type="button" class="ghost" data-a="edquiz">Juego de terminaciones -ed (/t/ · /d/ · /id/)</button></div>'
      : '<p><b>Tu dispositivo no tiene voz en inglés disponible.</b> Puedes leer las explicaciones, pero el audio no funcionará aquí.</p>') + '</div>';
  SOUNDS.forEach(function (s, i) {
    h += '<div class="card"><h3>' + esc(s.t) + '</h3><p>' + esc(s.p) + '</p><div class="tb">' + s.pairs.map(function (p) {
      return '<div class="tr">' + p.map(function (w) { return '<span class="a"><span class="en" style="font-size:16px">' + esc(w[0]) + '</span><span class="opr">' + esc(w[1]) + '</span><span class="es" style="font-size:13px">' + esc(w[2]) + '</span></span>' + aud(w[0]); }).join("") + '</div>';
    }).join("") + '</div>' + (hasTTS ? '<button type="button" class="ghost small" style="align-self:flex-start" data-a="sound" data-v="' + i + '">Practicar este sonido</button>' : "") + '</div>';
  });
  return h;
}
function dictHtml(q) {
  q = String(q || "").toLowerCase().trim();
  var a = allVocab(), res = q ? a.filter(function (v) { return v[0].toLowerCase().indexOf(q) >= 0 || v[2].toLowerCase().indexOf(q) >= 0; }) : a.slice(0, 6);
  if (!res.length) return '<p class="muted" style="padding-top:10px">No encontré esa palabra en el vocabulario de la app. Prueba con otra o con menos letras.</p>';
  return res.slice(0, 30).map(function (v) { return '<div class="exline"><div class="grow"><div class="en">' + esc(v[0]) + '</div><div class="pr">' + esc(v[1]) + '</div><div class="es">' + esc(v[2]) + ' · <span style="font-size:12px">' + esc(v[3]) + '</span></div></div>' + aud(v[0], true) + '</div>'; }).join("") + (res.length > 30 ? '<p class="muted">Hay más resultados. Escribe más letras.</p>' : "");
}
function irrPr(f) { var m = /\((.*?)\)/.exec(f); return opr(m ? m[1] : pron(f)); }
function viewGuia() {
  var h = '<div class="card"><h2>Guía</h2><p class="muted">Cómo estudiar, frases listas para usar y tablas de consulta.</p></div>';
  h += '<details open><summary>Cómo estudiar con esta app</summary><div>' +
    '<p><b>1. Poco y diario.</b> 20 minutos todos los días funcionan mejor que 3 horas el domingo. Cumple tu meta diaria de XP.</p>' +
    '<p><b>2. Siempre en este orden:</b> clase, historia, práctica, examen. No brinques la clase aunque el tema parezca fácil.</p>' +
    '<p><b>3. Habla en voz alta.</b> Cada vez que toques la bocina, repite la frase. Usa el micrófono en Escucha y repite y en Diálogos.</p>' +
    '<p><b>4. Repasa tus errores y tarjetas.</b> Entra a Repaso al empezar cada día. Lo que fallaste ayer es lo que más fija la memoria.</p>' +
    '<p><b>5. Usa lo aprendido el mismo día.</b> Escribe tres oraciones verdaderas sobre tu vida con el tema de la unidad.</p></div></details>';
  h += '<details><summary>Qué logras aquí y qué falta para sonar como nativo</summary><div>' +
    '<p>Esta ruta te lleva desde cero hasta poder conversar, trabajar y resolver tu vida diaria en inglés (nivel B1 a B2). Esa es la base que todo hablante avanzado tiene.</p>' +
    '<p>Sonar como alguien nacido en Estados Unidos requiere, además, miles de horas de escuchar y hablar inglés real. Ninguna app lo logra sola, pero sí puedes llegar muy lejos si sumas estos hábitos:</p>' +
    '<div class="tb">' +
    '<div class="tr"><span class="a">Escuchar todos los días</span><span class="b">Series, YouTube y podcasts en inglés con subtítulos en inglés, no en español.</span></div>' +
    '<div class="tr"><span class="a">Imitar (shadowing)</span><span class="b">Pon una frase, pausa y repítela copiando el ritmo y la entonación.</span></div>' +
    '<div class="tr"><span class="a">Hablar con personas</span><span class="b">Clientes, compañeros, intercambios de idioma. Perder la pena es la mitad del camino.</span></div>' +
    '<div class="tr"><span class="a">Leer y escribir</span><span class="b">Cambia tu teléfono a inglés y escribe un diario de tres líneas cada noche.</span></div>' +
    '<div class="tr"><span class="a">Tiempo aproximado</span><span class="b">Básico: 150 a 200 horas. Intermedio: 500 a 600. Avanzado: más de 1,000.</span></div>' +
    '</div></div></details>';
  h += '<details><summary>Cómo leer la pronunciación de esta app</summary><div><p>Debajo de cada frase verás cómo suena, escrita con letras del español. Las MAYÚSCULAS marcan la sílaba fuerte.</p><div class="tb">' +
    '<div class="tr"><span class="a">z</span><span class="b">Sonido de think: lengua entre los dientes, soplando.</span></div>' +
    '<div class="tr"><span class="a">j</span><span class="b">La h inglesa: solo aire, más suave que la j mexicana.</span></div>' +
    '<div class="tr"><span class="a">sh</span><span class="b">Como al pedir silencio: shhh.</span></div>' +
    '<div class="tr"><span class="a">y</span><span class="b">Al inicio de job o just: una ch con voz.</span></div>' +
    '<div class="tr"><span class="a">r</span><span class="b">R americana: la lengua no vibra ni toca el paladar.</span></div>' +
    '</div><p class="muted">Es una ayuda aproximada. Lo que manda es lo que oyes con la bocina.</p></div></details>';
  h += '<h2 class="stage">Diccionario de la app</h2><div class="card"><label for="dq" class="muted">Busca una palabra en inglés o en español (' + allVocab().length + ' palabras)</label><input id="dq" class="txt" type="search" autocomplete="off" placeholder="Ejemplo: trabajo, money, casa"><div id="dres" class="stack" style="gap:0">' + dictHtml("") + '</div></div>';
  h += '<h2 class="stage">Gramática en una página</h2>';
  GRAMMAR.forEach(function (g) {
    h += '<details><summary>' + esc(g[0]) + '</summary><div><div class="tb">' + g[1].map(function (r) { return '<div class="tr"><span class="b">' + esc(r[0]) + '</span><span class="a">' + esc(r[1]) + opr(pron(r[1])) + '</span>' + aud(r[1]) + '</div>'; }).join("") + '</div></div></details>';
  });
  h += '<h2 class="stage">Meses, días y fechas</h2>';
  CALENDAR.forEach(function (g) { h += '<details><summary>' + esc(g[0]) + '</summary><div>' + tableHtml(g[1]) + '</div></details>'; });
  h += '<h2 class="stage">Frases para la vida real</h2>';
  PHRASES.forEach(function (g) {
    h += '<details><summary>' + esc(g[0]) + '</summary><div>' + tableHtml(g[1]) + '</div></details>';
  });
  h += '<h2 class="stage">Verbos irregulares</h2><div class="card"><p class="muted">Los ' + IRREG.length + ' más usados. Toca la bocina para oír las tres formas.</p><div class="irr"><table><thead><tr><th>Base</th><th>Pasado</th><th>Participio</th><th>Español</th><th></th></tr></thead><tbody>' +
    IRREG.map(function (v) { return '<tr><td><b>' + esc(v[0]) + '</b>' + irrPr(v[0]) + '</td><td>' + esc(v[1]) + irrPr(v[1]) + '</td><td>' + esc(v[2]) + irrPr(v[2]) + '</td><td class="muted">' + esc(v[3]) + '</td><td>' + aud(v[0] + ", " + v[1] + ", " + v[2]) + '</td></tr>'; }).join("") +
    '</tbody></table></div></div>';
  return h;
}
function weekData() {
  var t = dayNum(), names = ["D", "L", "M", "M", "J", "V", "S"], full = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], a = [];
  for (var k = 6; k >= 0; k--) {
    var d = new Date(); d.setDate(d.getDate() - k);
    var L = S.log[t - k] || { x: 0, s: 0, n: 0, k: 0 };
    a.push({ l: names[d.getDay()], f: full[d.getDay()], x: L.x, s: L.s, n: L.n, k: L.k, today: k === 0 });
  }
  return a;
}
function weekChart(w) {
  var max = Math.max(GOAL, Math.max.apply(null, w.map(function (d) { return d.x; })));
  return '<div class="chart" role="img" aria-label="XP ganados en los últimos 7 días"><div class="goal" style="bottom:' + (24 + GOAL / max * 120) + 'px"><span>Meta ' + GOAL + '</span></div>' + w.map(function (d) {
    return '<div class="col" title="' + d.f + ": " + d.x + " XP, " + Math.round(d.s / 60) + ' min"><span class="val">' + (d.x || "") + '</span><span class="b' + (d.today ? " today" : "") + '" style="height:' + Math.max(d.x ? 4 : 0, Math.round(d.x / max * 120)) + 'px"></span><span class="lab">' + d.l + '</span></div>';
  }).join("") + '</div>';
}
function badges() {
  var dn = doneCount(), best = Math.max(streakNow(), S.bestStreak || 0);
  var dl = Object.keys(S.dlg).length, sg = Object.keys(S.stg).filter(function (k) { return S.stg[k] >= PASS; }).length;
  var hs = Object.keys(S.u).filter(function (k) { return S.u[k].h; }).length;
  var fcm = fcMasteredCount(), vs = S.voiceSessions || 0;
  return [
    ["Primer paso", "Aprueba tu primera unidad", dn >= 1],
    ["Constante", "3 días seguidos", best >= 3],
    ["Una semana", "7 días seguidos", best >= 7],
    ["Un mes", "30 días seguidos", best >= 30],
    ["500 XP", "Junta 500 XP", S.xp >= 500],
    ["5,000 XP", "Junta 5,000 XP", S.xp >= 5000],
    ["Diez unidades", "Aprueba 10 unidades", dn >= 10],
    ["Media ruta", "Aprueba " + Math.round(UNITS.length / 2) + " unidades", dn >= UNITS.length / 2],
    ["Ruta completa", "Aprueba todas las unidades", dn >= UNITS.length],
    ["Lector", "Lee 10 historias", hs >= 10],
    ["Conversador", "Completa 5 diálogos", dl >= 5],
    ["Sin miedo", "Completa todos los diálogos", dl >= DIALOGS.length],
    ["Memoria de acero", "Domina 20 tarjetas", fcm >= 20],
    ["Voz activa", "5 prácticas orales", vs >= 5],
    ["Primera medalla", "Aprueba un examen de etapa", sg >= 1],
    ["Todas las medallas", "Aprueba las 5 etapas", sg >= STAGES.length]
  ];
}
function viewPerfil() {
  var dn = doneCount(), nx = nextUnit(), lv = nx === null ? "B2" : UNITS[nx].lv, h = "", w = weekData();
  var sec = 0, n = 0, k = 0, act = 0; w.forEach(function (d) { sec += d.s; n += d.n; k += d.k; if (d.x) act++; });
  if (nav.notice) h += '<div class="notice" role="status">' + esc(nav.notice) + '</div>';
  h += '<div class="card"><h2>Mi progreso</h2><div class="bar"><span style="width:' + Math.round(dn / UNITS.length * 100) + '%"></span></div><p class="muted">' + dn + " de " + UNITS.length + ' unidades aprobadas.</p></div>';
  h += '<div class="tiles"><div class="tile"><div class="v">' + S.xp + '</div><div class="muted">XP totales</div></div><div class="tile"><div class="v">' + streakNow() + '</div><div class="muted">Días seguidos (mejor: ' + Math.max(streakNow(), S.bestStreak || 0) + ')</div></div><div class="tile"><div class="v">' + esc(lv) + '</div><div class="muted">Nivel en curso</div></div><div class="tile"><div class="v">' + dueList().length + '</div><div class="muted">Repasos para hoy</div></div></div>';
  h += '<div class="card"><h3>Tu semana</h3><p class="muted">XP por día en los últimos 7 días. La línea marca tu meta diaria.</p>' + weekChart(w) +
    '<div class="tiles"><div class="tile"><div class="v">' + Math.round(sec / 60) + '</div><div class="muted">Minutos de estudio</div></div><div class="tile"><div class="v">' + (n ? Math.round(k / n * 100) + "%" : "—") + '</div><div class="muted">Aciertos (' + k + " de " + n + ')</div></div><div class="tile"><div class="v">' + act + '/7</div><div class="muted">Días activos</div></div><div class="tile"><div class="v">' + Object.keys(S.dlg).length + "/" + DIALOGS.length + '</div><div class="muted">Diálogos hechos</div></div></div></div>';
  var tm = topMisses(6);
  h += '<div class="card"><h3>Lo que más fallas</h3>' + (tm.length ? '<div class="tb">' + tm.map(function (m) {
    var u = UN(m.src.u);
    return '<div class="tr"><span class="a">' + esc(srcLabel(m.src)) + '</span><span class="b">' + esc(u.t) + " · " + m.c + (m.c === 1 ? " fallo" : " fallos") + '</span></div>';
  }).join("") + '</div><button type="button" class="ghost" data-a="hard">Practicar mis puntos débiles</button>' : '<p class="muted">Todavía no hay datos. Aquí verás las palabras y frases que más veces has fallado.</p>') + '</div>';
  var bd = badges();
  h += '<div class="card"><h3>Logros</h3><p class="muted">' + bd.filter(function (b) { return b[2]; }).length + " de " + bd.length + ' conseguidos.</p><div class="bgrid">' + bd.map(function (b) { return '<div class="badge' + (b[2] ? " on" : "") + '"><b>' + (b[2] ? "★ " : "") + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span></div>'; }).join("") + '</div></div>';
  h += '<div class="card"><h3>Avance por etapa</h3>';
  STAGES.forEach(function (name, st) {
    var ids = stageIds(st), d = ids.filter(done).length;
    h += '<div><div class="row" style="justify-content:space-between"><span>' + esc(name) + '</span><span class="muted">' + d + "/" + ids.length + '</span></div><div class="bar" style="margin-top:4px"><span style="width:' + Math.round(d / ids.length * 100) + '%"></span></div></div>';
  });
  h += '</div>';
  h += '<div class="card"><h3>Ajustes</h3>' +
    '<div><span>Apariencia</span><div class="row" style="margin-top:6px">' + [["", "Auto"], ["light", "Claro"], ["dark", "Oscuro"]].map(function (th) {
      return '<button type="button" class="small' + ((S.theme || "") === th[0] ? " ok" : "") + '" data-a="theme" data-v="' + th[0] + '">' + th[1] + '</button>';
    }).join("") + '</div></div>' +
    (hasTTS ? '<div class="row" style="justify-content:space-between"><span>Voz más lenta en todo</span><button type="button" class="small' + (S.slow ? " ok" : "") + '" data-a="slowset" aria-pressed="' + (S.slow ? "true" : "false") + '">' + (S.slow ? "Activada" : "Desactivada") + '</button></div>' : "") +
    '<div><span>Meta diaria de XP</span><div class="row" style="margin-top:6px">' + [[20, "Ligera"], [50, "Normal"], [100, "Intensa"]].map(function (g) { return '<button type="button" class="small' + (GOAL === g[0] ? " ok" : "") + '" data-a="goalxp" data-v="' + g[0] + '">' + g[1] + " · " + g[0] + '</button>'; }).join("") + '</div></div>' +
    '<div><span>Respaldo de progreso</span><div class="row" style="margin-top:6px">' +
    '<button type="button" class="small ghost grow" data-a="export">Exportar (.json)</button>' +
    '<button type="button" class="small ghost grow" data-a="import">Importar (.json)</button>' +
    '<input type="file" id="impfile" accept=".json,application/json" hidden></div></div>' +
    '<button type="button" class="ghost" data-a="place">' + (S.placed ? "Repetir la prueba de nivel" : "Hacer la prueba de nivel") + '</button>' +
    '<button type="button" class="ghost" data-a="reset">Borrar todo mi progreso</button>' +
    '<p class="muted">Tu progreso se guarda en este dispositivo. Usa Exportar para crear una copia de seguridad y llevarla a otro teléfono o computadora.</p></div>';
  return h;
}

/* ---------- vistas: hablar (diálogos, escucha y repite, sonidos) ---------- */
function segBar() {
  var segs = [["dlg", "Diálogos"], ["esc", "Escucha"], ["son", "Sonidos"]];
  return '<div class="seg" role="tablist">' + segs.map(function (s) { return '<button type="button" role="tab" aria-selected="' + (nav.seg === s[0]) + '" class="' + (nav.seg === s[0] ? "on" : "") + '" data-a="seg" data-v="' + s[0] + '">' + s[1] + '</button>'; }).join("") + '</div>';
}
function viewHablar() {
  var h = segBar();
  if (nav.seg === "son") return h + viewSonidos();
  if (nav.seg === "esc") {
    var nx = nextUnit(); if (nx === null) nx = 0;
    h += '<div class="card"><h2>Escucha y repite</h2><p class="muted">Esta técnica se llama shadowing: oyes una frase a velocidad natural y la repites en voz alta copiando el ritmo. Es el ejercicio que más mejora el acento y el oído.</p>' +
      '<label for="shu"><b>Frases de la unidad</b></label><select id="shu" class="txt">' + ORDER.map(function (i) { var u = UNITS[i]; return '<option value="' + i + '"' + (i === nx ? " selected" : "") + '>' + num(i) + ". " + esc(u.t) + '</option>'; }).join("") + '</select>' +
      (hasTTS ? '<button type="button" class="primary" data-a="shadow" data-v="sel">Empezar</button>' : '<p><b>Tu dispositivo no tiene voz en inglés disponible,</b> así que el audio no funcionará aquí.</p>') +
      '<p class="muted">' + (mic ? "Micrófono activo: puedes revisar tu pronunciación en Escucha y repite y también responder hablando dentro de los Diálogos." : "Tu navegador actual no ofrece reconocimiento de voz en inglés (funciona en Chrome, Edge o Safari moderno). Igual puedes practicar repitiendo en voz alta.") + '</p></div>';
    if (hasTTS && startedUnits().length) {
      h += '<div class="card"><h3>Dictado</h3><p>Oyes 10 frases de las unidades que ya empezaste y escribes lo que entiendes.</p><button type="button" class="ghost" data-a="mixed" data-v="dict">Empezar</button></div>';
      h += '<div class="card"><h3>Entrenar el oído</h3><p>10 frases solo de escuchar y elegir.</p><button type="button" class="ghost" data-a="mixed" data-v="listen">Empezar</button></div>';
    } else if (hasTTS) {
      h += '<div class="card"><h3>Dictado y oído</h3><p>Empieza tu primera unidad para desbloquear el dictado con las frases que ya estudiaste.</p></div>';
    }
    return h;
  }
  h += '<div class="card"><h2>Diálogos</h2><p class="muted">Conversaciones como las de la vida real. La otra persona habla y tú eliges o <b>dices con tu voz</b> qué contestar. Si quieres más reto, activa «Solo audio» dentro del diálogo.</p></div>';
  var order = range(DIALOGS.length).sort(function (a, b) { return (DIALOGS[b].g === S.goal) - (DIALOGS[a].g === S.goal); });
  order.forEach(function (i) {
    var d = DIALOGS[i], best = S.dlg[i];
    h += '<button type="button" class="unit' + (best === 0 ? " done" : "") + '" data-a="dlg" data-v="' + i + '"><span class="num">' + (best === 0 ? "✓" : esc(d.lv)) + '</span><span class="grow"><span class="tt">' + esc(d.t) + '</span><br><span class="meta">' + esc(d.intro) + (best !== undefined ? " · " + (best === 0 ? "Sin errores" : "Mejor: " + best + (best === 1 ? " error" : " errores")) : "") + '</span></span>' +
      (S.goal && d.g === S.goal ? '<span class="chip gold">Tu meta</span>' : "") + '</button>';
  });
  return h;
}
function dlgOpen(i) {
  dlg = { ix: i, i: 0, log: [], errs: 0, turnErr: false, hide: dlg ? dlg.hide : false, show: false, why: null, bad: {}, fin: false, xp: 0, opts: shuffle(DIALOGS[i].turns[0][2]), heard: null, heardNote: "" };
  timerStart(); render(); window.scrollTo(0, 0);
  speak([DIALOGS[i].turns[0][0]], S.slow ? 0.75 : 0.95);
}
function dlgPick(k) {
  var D = DIALOGS[dlg.ix], T = D.turns[dlg.i], o = dlg.opts[k];
  dlg.heard = null; dlg.heardNote = "";
  if (o !== T[2][0]) { dlg.errs++; dlg.turnErr = true; dlg.bad[k] = true; dlg.why = T[3]; render(); return; }
  dlg.log.push({ who: "them", en: T[0], es: T[1] }, { who: "me", en: o });
  gain(dlg.turnErr ? 5 : 10);
  dlg.i++; dlg.turnErr = false; dlg.bad = {}; dlg.why = null; dlg.show = false;
  if (dlg.i >= D.turns.length) {
    dlg.fin = true; timerStop();
    if (S.dlg[dlg.ix] === undefined || dlg.errs < S.dlg[dlg.ix]) S.dlg[dlg.ix] = dlg.errs;
    save(); render(); speak([o], S.slow ? 0.75 : 0.95);
  } else {
    dlg.opts = shuffle(D.turns[dlg.i][2]);
    render(); speak([o, D.turns[dlg.i][0]], S.slow ? 0.75 : 0.95);
  }
  window.scrollTo(0, document.body.scrollHeight);
}
function dlgMatchVoice(spoken) {
  if (!dlg || dlg.fin) return;
  dlg.heard = spoken;
  if (!spoken) { dlg.heardNote = "No alcancé a oírte. Intenta hablar un poco más claro o toca una opción."; render(); return; }
  var hw = norm(spoken).split(" ").filter(Boolean).map(function (x) { return MIC_ALIAS[x] || x; });
  var bestIdx = -1, bestScore = 0;
  dlg.opts.forEach(function (opt, k) {
    if (dlg.bad[k]) return;
    var tw = norm(opt).split(" ").filter(Boolean);
    if (!tw.length) return;
    var hits = 0;
    tw.forEach(function (w) { if (hw.indexOf(w) >= 0) hits++; });
    var score = hits / tw.length;
    if (score > bestScore) { bestScore = score; bestIdx = k; }
  });
  if (bestIdx >= 0 && bestScore >= 0.6) {
    S.voiceSessions = (S.voiceSessions || 0) + 1; save();
    dlgPick(bestIdx);
  } else {
    dlg.heardNote = "Oí: «" + spoken + "». No coincidió claro con ninguna opción; inténtalo otra vez o tócala.";
    render();
  }
}
function viewDlg() {
  var D = DIALOGS[dlg.ix], h = "";
  h += '<div class="sx-top"><button type="button" class="small ghost" data-a="dquit">Salir</button><div class="bar"><span style="width:' + Math.round(dlg.i / D.turns.length * 100) + '%"></span></div>' +
    (hasTTS ? '<button type="button" class="small' + (dlg.hide ? " ok" : "") + '" data-a="dhide" aria-pressed="' + dlg.hide + '">Solo audio</button>' : "") + '</div>';
  h += '<h3>' + esc(D.t) + '</h3><p class="muted">' + esc(D.intro) + '</p><div class="chat">';
  dlg.log.forEach(function (b) {
    h += '<div class="bub ' + b.who + '"><div class="en">' + esc(b.en) + '</div>' + prLine(b.en) + (b.es ? '<div class="es">' + esc(b.es) + '</div>' : "") + '</div>';
  });
  if (!dlg.fin) {
    var T = D.turns[dlg.i], hidden = dlg.hide && hasTTS && !dlg.show;
    h += '<div class="bub them"><div class="row"><div class="grow en">' + (hidden ? "• • •" : esc(T[0])) + '</div>' + aud(T[0], true) + '</div>' + (hidden ? "" : prLine(T[0])) +
      (hidden ? '<button type="button" class="small ghost" data-a="dshow" style="margin-top:6px">Mostrar el texto</button>' : '<button type="button" class="small ghost" data-a="rev" style="margin-top:6px">Ver traducción</button><div class="es" hidden>' + esc(T[1]) + '</div>') + '</div></div>';
    h += '<h3>Tu respuesta</h3><div class="opts">' + dlg.opts.map(function (o, k) { return '<button type="button" class="' + (dlg.bad[k] ? "bad" : "") + '" data-a="dopt" data-v="' + k + '"' + (dlg.bad[k] ? " disabled" : "") + '>' + esc(o) + opr(pron(o)) + '</button>'; }).join("") + '</div>';
    if (mic) {
      h += '<div class="dlg-mic"><button type="button" class="full ' + (micOn ? "bad" : "ghost") + '" data-a="mic" style="display:flex;align-items:center;justify-content:center;gap:8px">' + MIC_SVG + (micOn ? "Detener micrófono (escuchando…)" : "Responder hablando en voz alta") + '</button>' +
        '<div id="heard" class="muted">' + (micOn ? "Di tu respuesta en inglés…" : (dlg.heardNote || "")) + '</div>' +
        (micErr ? '<div class="muted">' + esc(micErr) + '</div>' : "") + '</div>';
    }
    if (dlg.why) h += '<div class="fb bad" role="status"><div class="ttl">Esa no. Intenta otra.</div><div>' + esc(dlg.why) + '</div></div>';
  } else {
    h += '</div><div class="card" style="text-align:center;align-items:center"><h3>Diálogo terminado</h3><div class="big-score">' + (dlg.errs === 0 ? "¡Perfecto!" : dlg.errs + (dlg.errs === 1 ? " error" : " errores")) + '</div><p class="muted">Ganaste ' + dlg.xp + ' XP. Ahora léelo completo en voz alta, haciendo los dos papeles.</p>' +
      (hasTTS ? '<button type="button" class="ghost full" data-a="dplay">Escuchar todo el diálogo</button>' : "") +
      '<button type="button" class="primary full" data-a="dlg" data-v="' + dlg.ix + '">Repetir</button><button type="button" class="ghost full" data-a="dquit">Volver</button></div>';
  }
  return h;
}

/* --- escucha y repite (shadowing) --- */
function shOpen(ui) {
  var list = UNITS[ui].s.map(function (s) { return [s[0], s[1], s[2]]; }).concat(STORIES[ui] ? STORIES[ui][1].map(function (s) { return [s[0], "", s[1]]; }) : []);
  shd = { ui: ui, list: list, i: 0, phase: "listen", auto: true, showEn: true, showEs: false, rate: 0.95, tok: 0, timer: null, heard: null };
  timerStart(); shPlay(); window.scrollTo(0, 0);
}
function shClear() { if (shd && shd.timer) { clearTimeout(shd.timer); shd.timer = null; } }
function shPlay() {
  shClear(); var tok = ++shd.tok, en = shd.list[shd.i][0];
  shd.phase = "listen"; shd.heard = null; render();
  speak([en], shd.rate, function () {
    if (!shd || shd.tok !== tok) return;
    shd.phase = "repeat"; render();
    if (shd.auto && !micOn) shd.timer = setTimeout(function () { if (shd && shd.tok === tok && !micOn) shNext(); }, 1800 + en.length * 95);
  });
}
function shNext() {
  shClear(); shd.i++;
  if (shd.i >= shd.list.length) {
    shd.i = shd.list.length - 1; shd.phase = "done"; shd.tok++; hush();
    S.voiceSessions = (S.voiceSessions || 0) + 1;
    gain(20); timerStop(); render(); return;
  }
  shPlay();
}
function viewShadow() {
  var it = shd.list[shd.i], n = shd.list.length, h = "";
  h += '<div class="sx-top"><button type="button" class="small ghost" data-a="squit">Salir</button><div class="bar"><span style="width:' + Math.round((shd.i + (shd.phase === "done" ? 1 : 0)) / n * 100) + '%"></span></div><span class="muted">' + (shd.i + 1) + "/" + n + '</span></div>';
  if (shd.phase === "done") {
    return h + '<div class="card" style="text-align:center;align-items:center"><h3>Escucha y repite</h3><div class="big-score">¡Listo!</div><p class="muted">Repetiste ' + n + ' frases y ganaste 20 XP. Hacerlo otra vez más rápido ayuda mucho.</p><button type="button" class="primary full" data-a="shadow" data-v="' + shd.ui + '">Otra vez</button><button type="button" class="ghost full" data-a="squit">Volver</button></div>';
  }
  h += '<h3>' + esc(UNITS[shd.ui].t) + '</h3>';
  h += '<div class="card" style="text-align:center;align-items:center"><span class="chip' + (shd.phase === "repeat" ? " gold" : "") + '" style="font-size:14px">' + (shd.phase === "listen" ? "Escucha" : "Tu turno: repítela en voz alta") + '</span>' +
    '<div class="prompt">' + (shd.showEn ? esc(it[0]) : "• • •") + '</div>' + (shd.showEn ? prLine(it[0], it[1]) : "") + (shd.showEs ? '<div class="es">' + esc(it[2]) + '</div>' : "") + '</div>';
  if (mic && shd.phase === "repeat") {
    h += '<div class="card"><button type="button" class="' + (micOn ? "bad" : "ghost") + '" data-a="mic" style="display:flex;align-items:center;justify-content:center;gap:8px">' + MIC_SVG + (micOn ? "Detener el micrófono" : "Usar micrófono para revisar cómo lo dije") + '</button>' +
      '<div id="heard" class="muted">' + (micOn ? "Te escucho…" : "") + '</div>' + (shd.heard !== null ? heardHtml(it[0], shd.heard) : "") + (micErr ? '<div class="muted">' + esc(micErr) + '</div>' : "") + '</div>';
  }
  h += '<div class="row"><button type="button" class="grow ghost" data-a="sagain">Repetir frase</button><button type="button" class="grow primary" data-a="snext">Siguiente</button></div>';
  h += '<div class="card"><h3>Ajustes</h3><div class="row">' +
    [[0.7, "Lento"], [0.95, "Natural"], [1.15, "Rápido"]].map(function (r) { return '<button type="button" class="small' + (shd.rate === r[0] ? " ok" : "") + '" data-a="srate" data-v="' + r[0] + '">' + r[1] + '</button>'; }).join("") + '</div><div class="row">' +
    '<button type="button" class="small' + (shd.showEn ? " ok" : "") + '" data-a="sen" aria-pressed="' + shd.showEn + '">Texto en inglés</button>' +
    '<button type="button" class="small' + (shd.showEs ? " ok" : "") + '" data-a="ses" aria-pressed="' + shd.showEs + '">Traducción</button>' +
    '<button type="button" class="small' + (shd.auto ? " ok" : "") + '" data-a="sauto" aria-pressed="' + shd.auto + '">Avance automático</button></div>' +
    '<p class="muted">Reto: quita el texto en inglés y repite solo de oído.</p></div>';
  return h;
}

/* --- micrófono universal: Web Speech API + Claude fallback --- */
var mic = null, micOn = false, micText = "", micPart = "", micErr = "", webRec = null;
var MIC_ALIAS = { anna: "ana", anne: "ana", annas: "anas", lopes: "lopez", peres: "perez", gomes: "gomez", matteo: "mateo", caren: "karen", lewis: "luis", mic: "mike" };
function heardHtml(target, heard) {
  var hw = norm(heard).split(" ").map(function (x) { return MIC_ALIAS[x] || x; }), tw = target.split(" "), okN = 0;
  var marks = tw.map(function (w) { var ok = norm(w).split(" ").every(function (x) { return hw.indexOf(x) >= 0; }); if (ok) okN++; return '<span class="hw ' + (ok ? "ok" : "bad") + '">' + esc(w) + '</span>'; }).join(" ");
  if (!heard) return '<div>No alcancé a oír nada. Acércate al micrófono e inténtalo otra vez.</div>';
  return '<div><b>Se entendieron ' + okN + " de " + tw.length + ' palabras.</b></div><div class="en">' + marks + '</div><div class="muted">Lo que oí: «' + esc(heard) + '». Las palabras en rojo no se reconocieron; escúchalas en Lento y repite.</div>';
}
function onMicFinished(finalText) {
  micOn = false;
  if (shd) { shd.heard = finalText; render(); }
  else if (dlg && !dlg.fin) { dlgMatchVoice(finalText); }
}
function initWebSpeech() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return false;
  mic = {
    kind: "web",
    start: function () {
      try {
        webRec = new SR();
        webRec.lang = "en-US";
        webRec.interimResults = true;
        webRec.continuous = false;
        webRec.maxAlternatives = 1;
        micText = ""; micPart = ""; micErr = "";
        webRec.onstart = function () { micOn = true; if (shd || dlg) render(); };
        webRec.onresult = function (ev) {
          var fin = "", part = "";
          for (var i = 0; i < ev.results.length; i++) {
            var res = ev.results[i];
            if (res.isFinal) fin += " " + res[0].transcript;
            else part += " " + res[0].transcript;
          }
          micText = fin.trim(); micPart = part.trim();
          var el = $("#heard");
          if (el) el.textContent = "Te escucho: " + (micText + " " + micPart).trim();
        };
        webRec.onerror = function (ev) {
          micOn = false;
          if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
            micErr = "Permiso de micrófono denegado. Habilítalo en los ajustes del navegador.";
          } else if (ev.error === "no-speech") {
            micErr = "No se detectó voz. Intenta acercarte al micrófono.";
          } else {
            micErr = "No se pudo iniciar el micrófono (" + ev.error + ").";
          }
          if (shd || dlg) render();
        };
        webRec.onend = function () {
          var txt = (micText + " " + micPart).trim();
          if (micOn || txt) onMicFinished(txt);
          else { micOn = false; if (shd || dlg) render(); }
        };
        webRec.start();
      } catch (e) {
        micOn = false;
        micErr = "No se pudo usar el micrófono en este navegador.";
        if (shd || dlg) render();
      }
    },
    stop: function () {
      try { if (webRec) webRec.stop(); } catch (e) {}
    }
  };
  return true;
}
function micToggle() {
  if (!mic) return;
  if (micOn) { try { mic.stop(); } catch (e) {} return; }
  micText = ""; micPart = ""; micErr = ""; shClear(); hush();
  try { mic.start(); } catch (e) {}
}
/* Activar Web Speech API de inmediato; si existe dictado de Claude, integrarlo también */
initWebSpeech();
try {
  if (!mic && window.claude && typeof window.claude.use === "function") {
    window.claude.use("dictation").then(function (d) {
      if (!d) return;
      mic = {
        kind: "claude",
        start: function () {
          d.start().catch(function (err) {
            micOn = false;
            if (err && err.code === "not_granted") { mic = null; }
            micErr = "No se pudo usar el micrófono. Puedes seguir practicando en voz alta.";
            if (shd || dlg) render();
          });
        },
        stop: function () { try { d.stop().catch(function () {}); } catch (e) {} }
      };
      d.onPartial(function (e) { micPart = e.text || ""; var el = $("#heard"); if (el) el.textContent = "Te escucho: " + (micText + " " + micPart).trim(); });
      d.onFinal(function (e) { micText += " " + (e.text || ""); micPart = ""; var el = $("#heard"); if (el) el.textContent = "Te escucho: " + micText.trim(); });
      d.onState(function (e) {
        var was = micOn; micOn = e.state === "listening";
        if (was && !micOn) onMicFinished((micText + " " + micPart).trim());
        else if ((shd || dlg) && was !== micOn) render();
      });
      if (!sess && !dlg && !shd && !fc && nav.tab === "hablar") render();
    }).catch(function () {});
  }
} catch (e) {}

/* ---------- exportar / importar progreso ---------- */
function exportProgress() {
  try {
    var payload = JSON.stringify({ app: "OptimizaTuIngles", version: 2, exportedAt: new Date().toISOString(), data: S }, null, 2);
    var blob = new Blob([payload], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "progreso-optimiza-ingles-" + today() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    nav.notice = "Copia de seguridad descargada. Guárdala en Drive o en tu dispositivo.";
    render();
  } catch (e) {
    nav.notice = "No se pudo exportar el archivo en este navegador.";
    render();
  }
}
function importProgressFile(file) {
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var parsed = JSON.parse(String(reader.result || ""));
      var incoming = parsed && parsed.data && typeof parsed.data === "object" ? parsed.data : parsed;
      if (!incoming || typeof incoming !== "object" || typeof incoming.xp === "undefined") {
        throw new Error("invalid");
      }
      S = initState(incoming);
      GOAL = S.goalXp || 50;
      applyTheme();
      save();
      nav.openSt = null;
      nav.notice = "¡Progreso restaurado con éxito! (" + S.xp + " XP, " + doneCount() + " unidades aprobadas).";
      render();
    } catch (e) {
      nav.notice = "El archivo no parece un respaldo válido de Optimiza tu inglés.";
      render();
    }
  };
  reader.readAsText(file);
}

/* ---------- marco ---------- */
var ICON = {
  ruta: '<path d="M4 19c4 0 4-6 8-6s4 6 8 6"/><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 6h8"/>',
  repaso: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
  hablar: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  guia: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7M8 11h7"/>',
  perfil: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
};
var TABS = [["ruta", "Ruta"], ["repaso", "Repaso"], ["hablar", "Hablar"], ["guia", "Guía"], ["perfil", "Progreso"]];
function renderFrame() {
  var due = dueList().length;
  $("#top").innerHTML = '<span class="brand">Optimiza tu inglés</span><span class="stats"><span class="chip gold">Racha ' + streakNow() + '</span><span class="chip">' + S.xp + ' XP</span></span>';
  $("#nav").innerHTML = TABS.map(function (t) {
    return '<button type="button" data-a="tab" data-v="' + t[0] + '"' + (nav.tab === t[0] ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[t[0]] + '</svg>' + t[1] + (t[0] === "repaso" && due ? " (" + due + ")" : "") + '</button>';
  }).join("");
}
function render() {
  var full = !!(sess || dlg || shd || fc);
  document.body.classList.toggle("insess", full);
  var app = $("#app");
  if (sess) { app.innerHTML = sess.fin ? viewResult() : viewEx(); var w = $("#wr"); if (w && !sess.ans) { try { w.focus(); } catch (e) {} } return; }
  if (dlg) { app.innerHTML = viewDlg(); return; }
  if (shd) { app.innerHTML = viewShadow(); return; }
  if (fc) { app.innerHTML = viewFc(); return; }
  renderFrame();
  var h;
  if (nav.tab === "ruta") h = nav.unit === null ? viewHome() : nav.cls ? viewClass(nav.unit) : nav.story ? viewStory(nav.unit) : viewUnit(nav.unit);
  else if (nav.tab === "repaso") h = viewRepaso();
  else if (nav.tab === "hablar") h = viewHablar();
  else if (nav.tab === "guia") h = viewGuia();
  else h = viewPerfil();
  app.innerHTML = h;
}
function closeAll() {
  if (sess && !sess.fin) timerStop();
  if (dlg && !dlg.fin) timerStop();
  if (fc && !fc.fin) timerStop();
  if (shd) { shClear(); shd.tok++; if (shd.phase !== "done") timerStop(); }
  if (micOn && mic) { try { mic.stop(); } catch (e) {} micOn = false; }
  sess = null; dlg = null; shd = null; fc = null; hush();
}
function go(tab, unit, mode) {
  closeAll();
  nav.tab = tab; nav.unit = unit === undefined ? null : unit; nav.cls = mode === "cls"; nav.story = mode === "story"; nav.packlist = false;
  if (tab !== "perfil") nav.notice = "";
  render(); window.scrollTo(0, 0);
}

function check() {
  var ex = cur();
  if (sess.ans) return;
  if (ex.t === "order") {
    if (!ex.chosen.length) return;
    answer(norm(ex.chosen.map(function (b) { return ex.words[b]; }).join(" ")) === norm(ex.en));
  } else if (ex.t === "write") {
    var w = $("#wr"); ex.typed = w ? w.value : "";
    if (!ex.typed.trim()) { if (w) w.focus(); return; }
    var res = writeCheck(ex.typed, ex.en);
    answer(res.ok, res);
  }
}
function matchTap(side, v) {
  var ex = cur(); ex.flash = null;
  if (side === "L") { ex.sel = v; render(); return; }
  if (ex.sel === null) { render(); return; }
  if (ex.sel === v) {
    ex.ok[v] = true; say(ex.pairs[v][0]); ex.sel = null;
    if (Object.keys(ex.ok).length === 5) { answer(ex.errs <= 1); return; }
  } else { ex.errs++; ex.flash = [ex.sel, v]; ex.sel = null; }
  render();
}

document.addEventListener("toggle", function (ev) {
  var el = ev.target;
  if (el && el.classList && el.classList.contains("stage-box") && nav.openSt) {
    nav.openSt[el.getAttribute("data-st")] = el.open;
  }
}, true);

document.addEventListener("click", function (ev) {
  var el = ev.target.closest ? ev.target.closest("[data-a]") : null;
  if (!el || el.disabled) return;
  var a = el.getAttribute("data-a"), v = el.getAttribute("data-v"), n = parseInt(v, 10), ex, items;
  switch (a) {
    case "say": say(v); break;
    case "slow": say(v, true); break;
    case "tab": go(v); break;
    case "back": go("ruta"); break;
    case "open": go("ruta", n); break;
    case "cls": go("ruta", n, "cls"); break;
    case "story": go("ruta", n, "story"); break;
    case "clsdone": if (!us(n).c) { us(n).c = 1; gain(20); } save(); go("ruta", n); break;
    case "storydone": if (!us(n).h) { us(n).h = 1; gain(15); } save(); go("ruta", n); break;
    case "storyall": speak(STORIES[n][1].map(function (s) { return s[0]; }), S.slow ? 0.75 : 0.95); break;
    case "practice": closeAll(); startSession("practice", buildPractice(n), n, "Práctica · " + UNITS[n].t); break;
    case "pack": closeAll(); startSession("practice", buildPractice(v), v, "Tu meta · " + PACKS[v].t); break;
    case "packlist": nav.packlist = !nav.packlist; render(); break;
    case "goal": S.goal = v || null; nav.packlist = false; save(); render(); break;
    case "exam": closeAll(); startSession("exam", buildExam(n), n, UNITS[n].t); break;
    case "place": closeAll(); startSession("place", buildPlacement(), null, "Prueba de nivel"); break;
    case "review":
      items = shuffle(v === "early" ? S.err : dueList()).slice(0, 12).map(exFromSrc).filter(Boolean);
      if (!items.length) { S.err = S.err.filter(function (e) { return exFromSrc(e); }); save(); render(); break; }
      closeAll(); startSession("review", items, null, "Repaso de hoy"); break;
    case "hard":
      items = topMisses(10).map(function (m) { return exFromSrc(m.src); }).filter(Boolean);
      if (items.length) { closeAll(); startSession("mixed", shuffle(items), null, "Mis puntos débiles"); }
      break;
    case "mixed": closeAll(); startSession("mixed", buildMixed(v), null, v === "vocab" ? "Vocabulario rápido" : v === "listen" ? "Entrenar el oído" : v === "dict" ? "Dictado" : "Práctica mixta"); break;
    case "sound": closeAll(); startSession("sound", buildSound(v === "all" ? null : n), null, "Pronunciación"); break;
    case "edquiz": closeAll(); startSession("sound", buildEdQuiz(), null, "Terminaciones -ed"); break;
    case "fcstart": closeAll(); fcOpen(v); break;
    case "fchint": if (fc) { fc.hint = true; render(); } break;
    case "fcflip": if (fc) { fc.flip = true; render(); } break;
    case "fcrate": if (fc) fcRate(n); break;
    case "fcquit": go("repaso"); break;
    case "seg": nav.seg = v; render(); break;
    case "stage": closeAll(); startSession("stage", buildStage(n), null, "Examen · " + STAGES[n]); sess.st = n; break;
    case "goalxp": GOAL = n; S.goalXp = n; save(); render(); break;
    case "theme": S.theme = v || ""; applyTheme(); save(); render(); break;
    case "export": exportProgress(); break;
    case "import": var imp = $("#impfile"); if (imp) imp.click(); break;
    case "dlg": closeAll(); dlgOpen(n); break;
    case "dopt": dlgPick(n); break;
    case "dhide": dlg.hide = !dlg.hide; dlg.show = false; render(); break;
    case "dshow": dlg.show = true; render(); break;
    case "dplay": speak(dlg.log.map(function (b) { return b.en; }), S.slow ? 0.75 : 0.95); break;
    case "dquit": nav.seg = "dlg"; go("hablar"); break;
    case "shadow":
      var su = v === "sel" ? parseInt(($("#shu") || {}).value, 10) || 0 : n;
      closeAll(); shOpen(su); break;
    case "sagain": if (micOn) break; shPlay(); break;
    case "snext": if (micOn) break; shNext(); break;
    case "srate": shd.rate = parseFloat(v); shPlay(); break;
    case "sen": shd.showEn = !shd.showEn; render(); break;
    case "ses": shd.showEs = !shd.showEs; render(); break;
    case "sauto": shd.auto = !shd.auto; if (!shd.auto) shClear(); render(); break;
    case "squit": var back = shd.ui; nav.seg = "esc"; go(nav.tab === "ruta" ? "ruta" : "hablar", nav.tab === "ruta" ? back : undefined); break;
    case "mic": micToggle(); break;
    case "rev": el.hidden = true; if (el.nextElementSibling) el.nextElementSibling.hidden = false; break;
    case "mini":
      var box = el.parentNode, good = el.getAttribute("data-ok") === "1";
      Array.prototype.forEach.call(box.children, function (b) { b.disabled = true; if (b.getAttribute("data-ok") === "1") b.classList.add("ok"); });
      if (!good) el.classList.add("bad");
      var why = box.nextElementSibling; if (why) { why.hidden = false; why.textContent = (good ? "¡Correcto! " : "No. ") + why.textContent; }
      break;
    case "opt": ex = cur(); if (sess.ans) break; ex.picked = ex.opts[n]; answer(ex.picked === ex.ans); break;
    case "bank": ex = cur(); if (ex.chosen.indexOf(n) < 0) { ex.chosen.push(n); say(ex.words[n]); } render(); break;
    case "unpick": ex = cur(); ex.chosen.splice(n, 1); render(); break;
    case "check": check(); break;
    case "mL": matchTap("L", n); break;
    case "mR": matchTap("R", n); break;
    case "next": nextEx(); break;
    case "quit": case "exit":
      var ui = sess ? sess.ui : null, m = sess ? sess.mode : "";
      if (typeof ui === "number") go("ruta", ui);
      else if (typeof ui === "string") go("ruta");
      else go(m === "sound" || m === "mixed" && nav.tab === "hablar" ? "hablar" : m === "place" || m === "stage" ? "ruta" : nav.tab === "perfil" ? "perfil" : nav.tab === "ruta" ? "ruta" : "repaso");
      break;
    case "slowset": S.slow = !S.slow; save(); render(); break;
    case "reset":
      if (el.getAttribute("data-armed")) {
        S = initState({}); GOAL = 50; applyTheme(); save(); nav.openSt = null; go("ruta");
      } else {
        el.setAttribute("data-armed", "1"); el.textContent = "Toca otra vez para confirmar. No se puede deshacer."; el.classList.add("bad");
      }
      break;
  }
});
document.addEventListener("input", function (ev) {
  if (ev.target && ev.target.id === "dq") { var r = $("#dres"); if (r) r.innerHTML = dictHtml(ev.target.value); }
});
document.addEventListener("change", function (ev) {
  if (ev.target && ev.target.id === "impfile" && ev.target.files && ev.target.files[0]) {
    importProgressFile(ev.target.files[0]);
    ev.target.value = "";
  }
});
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "Enter") return;
  if (fc && !fc.fin && !fc.flip) { ev.preventDefault(); fc.flip = true; render(); return; }
  if (!sess || sess.fin) return;
  if (sess.ans) { ev.preventDefault(); nextEx(); }
  else if (ev.target && ev.target.id === "wr") { ev.preventDefault(); check(); }
});

render();
})();
