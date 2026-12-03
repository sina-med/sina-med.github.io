(function () {
  "use strict";
  var S = window.SINA;
  /* past papers turned into online quizzes live in js/data/paperqs.js */
  (S.papers || []).forEach(function (p) { var q = S.paperQs && S.paperQs[p.id]; if (q && !(p.questions && p.questions.length)) { p.questions = q; p.keyBy = (S.paperKeyBy || {})[p.id] || p.keyBy; } });
  var app = document.getElementById("app");
  /* Picture (diagram) questions are kept out of quizzes until the new picture-question design is approved.
     They stay in each lecture as picMcqs, and the Visual tab and picture flashcards are unchanged. */
  Object.keys(S.lectures || {}).forEach(function (lid) {
    var L = S.lectures[lid]; if (!L.mcqs) return;
    L.picMcqs = L.mcqs.filter(function (q) { return q.target; });
    L.mcqs = L.mcqs.filter(function (q) { return !q.target; });
  });
  /* Flowchart questions (model D): box diagrams become a vertical chain of steps with one step blank. */
  function flowOrder(fig) {
    if (fig._flow) return fig._flow;
    var box = {}, keys = Object.keys(fig.parts || {});
    keys.forEach(function (k) { var m = /x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(fig.parts[k].shape || ""); if (m) box[k] = [+m[1], +m[2], +m[3], +m[4]]; });
    function near(x, y) { var best = null, bd = 1e9; keys.forEach(function (k) { var b = box[k]; if (!b) return; var dx = Math.max(b[0] - x, 0, x - b[0] - b[2]), dy = Math.max(b[1] - y, 0, y - b[1] - b[3]), d = dx * dx + dy * dy; if (d < bd) { bd = d; best = k; } }); return bd < 900 ? best : null; }
    var next = {}, indeg = {}; keys.forEach(function (k) { indeg[k] = 0; next[k] = []; });
    String(fig.base || "").replace(/<line[^>]*x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g, function (_, a, b, c, d) { var u = near(+a, +b), v = near(+c, +d); if (u && v && u !== v && next[u].indexOf(v) < 0) { next[u].push(v); indeg[v]++; } });
    var pos = function (k) { var b = box[k] || [0, 0]; return b[1] * 10 + b[0]; }, order = [], linked = {};
    keys.forEach(function (k) { if (next[k].length) { linked[k] = 1; next[k].forEach(function (v) { linked[v] = 1; }); } });
    var q = keys.filter(function (k) { return !indeg[k] && linked[k]; }).sort(function (a, b) { return pos(a) - pos(b); });
    while (q.length) { var k = q.shift(); order.push(k); next[k].forEach(function (v) { if (--indeg[v] === 0) q.push(v); }); }
    keys.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    fig._next = next; fig._indeg = {}; keys.forEach(function (k) { fig._indeg[k] = 0; }); keys.forEach(function (k) { next[k].forEach(function (v) { fig._indeg[v]++; }); });
    return (fig._flow = order);
  }
  Object.keys(S.lectures || {}).forEach(function (lid) {
    var L = S.lectures[lid], fig = L.visual && L.visual.figure;
    if (!fig || !L.picMcqs || !L.picMcqs.length || !isBoxFig(fig)) return;
    var info = {};
    L.picMcqs.forEach(function (q) { var a = q.answers ? q.answers[0] : q.answer, m = /^The arrow points to: (.*?)\.\s*(.*)$/.exec(q.why || ""); info[q.target] = { name: q.options[a], desc: m ? m[2] : "" }; });
    var order = flowOrder(fig).filter(function (k) { return info[k]; });
    if (order.length < 3) return;
    L.flow = { title: fig.alt || "", steps: order.map(function (k) { return { k: k, name: info[k].name, desc: info[k].desc }; }) };
    /* plain text questions: the step's description is given, the student names the step.
       Stems never name another step, so moving between questions gives nothing away. */
    var topic = (fig.alt || L.title).replace(/,?\s*step by step\.?$/i, "").replace(/\.$/, ""), names = order.map(function (k) { return info[k].name; });
    order.forEach(function (u) {
      var d = info[u].desc; if (!d || d.length < 25) return;
      var nm = info[u].name, lowd = d.toLowerCase();
      if (nm.toLowerCase().split(/[^a-z0-9]+/).some(function (w) { return w.length > 3 && lowd.indexOf(w.slice(0, 5)) > -1; })) return;
      var rnd = seeded(lid + "|" + u), pool = names.filter(function (n) { return n !== nm; });
      for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), t = pool[k]; pool[k] = pool[j]; pool[j] = t; }
      var opts = pool.slice(0, 3).concat([nm]);
      for (k = opts.length - 1; k > 0; k--) { j = Math.floor(rnd() * (k + 1)); t = opts[k]; opts[k] = opts[j]; opts[j] = t; }
      if (opts.length < 3) return;
      /* each of these has a hand-written, specific stem in js/data/stepq.js ("" = dropped); the old generic stem is only a fallback */
      var sk = lid + "|" + u, own = S.stepQ && S.stepQ[sk];
      if (own === "") return;
      var mq = { q: own || (topic + ": which step is this? \u201c" + d.replace(/\.$/, "") + ".\u201d"), options: opts, answer: opts.indexOf(nm), why: own ? "\u201c" + d.replace(/\.$/, "") + ".\u201d This describes " + nm + "." : "This describes " + nm + ".", _sk: sk };
      /* every option explained: a wrong option is another part of the same diagram, so say what that part is */
      var byName = {}; order.forEach(function (x) { byName[info[x].name] = info[x].desc; });
      mq.notes = opts.map(function (o) { return o === nm ? mq.why : (byName[o] ? o + ": " + byName[o].replace(/\.?$/, ".") : ""); });
      var ssl = S.stepSlides && S.stepSlides[sk];
      if (ssl) mq.slides = ssl.slice(1).map(function (n) { return { src: "files/slides/" + ssl[0] + "/" + (n < 10 ? "0" : "") + n + ".jpg", lec: L.title, n: n }; });
      L.mcqs.push(mq);
    });
  });
  /* Covered-label questions (model A): real labelled atlas plates, labels hidden under tiles, one tile asked. */
  function seeded(str) { var h = 1779033703 ^ str.length; for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function occBase(t) { return t.replace(/\s*\([^)]*\)\s*$/, "").replace(/,.*$/, "").toLowerCase(); }
  Object.keys(S.occl || {}).forEach(function (fk) {
    var f = S.occl[fk], seen = {};
    f.labels.forEach(function (lb, i) {
      var t = lb[4]; if (seen[t]) return; seen[t] = 1;
      var rnd = seeded(fk + "|" + t), pool = f.labels.map(function (x) { return x[4]; }).filter(function (x, j, a) { return a.indexOf(x) === j && occBase(x) !== occBase(t); });
      for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), tmp = pool[k]; pool[k] = pool[j]; pool[j] = tmp; }
      var opts = pool.slice(0, 3).concat([t]);
      for (k = opts.length - 1; k > 0; k--) { j = Math.floor(rnd() * (k + 1)); tmp = opts[k]; opts[k] = opts[j]; opts[j] = tmp; }
      if (opts.length < 2) return;
      var q = { q: "Which structure is under the yellow tile?", options: opts, answer: opts.indexOf(t), occ: { f: fk, i: i }, why: "The yellow tile hides the printed label: " + t + "." };
      ((f.lecMap && f.lecMap[t]) ? [f.lecMap[t]] : f.lecs).forEach(function (lid) { var L = S.lectures[lid]; if (L && L.mcqs) L.mcqs.push(q); });
    });
  });

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} syncTouch(k); },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} syncTouch(k); }
  };
  /* ---------- account sync: which saved keys travel between devices ---------- */
  var SYNC_SKIP = /^sina:(fdev|akkey|dev|remind|lb|lbPending|midsheet|acct|mt|welcomed|psaDismissed|ann\w*|lang|sumLang|cdDay)$/;
  function syncable(k) { return /^sina:/.test(k) && !SYNC_SKIP.test(k.split(":").slice(0, 2).join(":")) && !SYNC_SKIP.test(k); }
  var syncTimer = 0;
  function syncTouch(k) {
    if (!syncable(k)) return;
    try { var mt = JSON.parse(localStorage.getItem("sina:mt") || "{}"); mt[k] = Date.now(); localStorage.setItem("sina:mt", JSON.stringify(mt)); } catch (e) {}
    if (window.SinaSync && SinaSync.on()) { clearTimeout(syncTimer); syncTimer = setTimeout(function () { SinaSync.run(); }, 15000); }
  }
  function subjectById(id) { return S.subjects.filter(function (s) { return s.id === id; })[0]; }
  var T = S.t || function (k) { return k; };
  /* ---------- year / program ---------- */
  var PROGS = S.programs || [{ id: "y3-anglo" }];
  function progValid(id) { return PROGS.some(function (p) { return p.id === id; }); }
  var PROG = store.get("sina:program", null);
  if (!progValid(PROG)) PROG = S.DEFAULT_PROGRAM || PROGS[PROGS.length - 1].id;
  function progName(id) { return T("program." + (id || PROG)); }
  function progSubjects() { return S.subjects.filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === PROG; }); }
  function progSemesters() {
    var seen = []; progSubjects().forEach(function (x) { if (seen.indexOf(x.semester) < 0) seen.push(x.semester); });
    return seen.sort();
  }
  function readyCount(sub) {
    var n = 0;
    (sub.groups || []).forEach(function (g) { g.items.forEach(function (it) { if (S.lectures[it.id]) n++; }); });
    return n;
  }
  function totalCount(sub) {
    if (!sub.groups) return sub.count || 0;
    var n = 0; sub.groups.forEach(function (g) { n += g.items.length; }); return n;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* pictures that fail to load: data-fail="remove" takes the picture away, data-fail="parent" its container.
     One listener for the whole page, because the content security policy blocks inline onerror="" handlers. */
  document.addEventListener("error", function (e) {
    var el = e.target, how = el && el.getAttribute && el.tagName === "IMG" && el.getAttribute("data-fail");
    if (how === "remove") el.remove(); else if (how === "parent" && el.parentNode) el.parentNode.remove();
  }, true);

