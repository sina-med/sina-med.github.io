/* Applies SINA.qStatus (js/data/qstatus.js) to the question bank before the site starts, and keeps this device's reports.
   A report is "Pending send" (question stays visible, can be retried), "Sent" (hidden on this device, 14 days at most)
   or "Resolved" (shown again). Nobody else's bank changes because of a report: that is a staff decision. */
(function () {
  "use strict";
  var S = window.SINA, st = S.qStatus || {}, REP = "sinaplan:rep", STAGING = "sinaplan:staging", HIDE = 14 * 86400000;
  function key(q) { var t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; var k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
  function now() { return Date.now(); }
  function all() { try { return JSON.parse(localStorage.getItem(REP) || "{}") || {}; } catch (e) { return {}; } }
  function save(r) { try { localStorage.setItem(REP, JSON.stringify(r)); return true; } catch (e) { return false; } }
  function resolved(k, r) { return (st.resolved || {})[k] > r.t; }
  function state(k) { var r = all()[k]; return !r ? null : resolved(k, r) ? "Resolved" : r.st === "sent" ? "Sent" : "Pending send"; }
  function hiddenBy(reps) {
    return function (k) {
      if (st.suspended && st.suspended[k]) return true;
      var r = reps[k];
      return !!r && r.st === "sent" && !resolved(k, r) && now() - r.sent < HIDE;
    };
  }
  /* builds a new list instead of changing it: an open quiz holds the old one and must keep its numbering */
  function applyAll() {
    var hidden = hiddenBy(all());
    function apply(list) {
      if (!Array.isArray(list)) return list;
      var out = list.filter(function (q) {
        var k = key(q), f = st.fixed && st.fixed[k];
        if (f) ["why", "notes", "refs"].forEach(function (n) { if (f[n]) q[n] = f[n]; });
        return !hidden(k);
      });
      return out.length === list.length ? list : out;
    }
    Object.keys(S.lectures || {}).forEach(function (l) { S.lectures[l].mcqs = apply(S.lectures[l].mcqs); });
    (S.papers || []).forEach(function (p) { if (p.questions) p.questions = apply(p.questions); });
    Object.keys(S.paperQs || {}).forEach(function (p) { S.paperQs[p] = apply(S.paperQs[p]); });
    /* search and mistakes remember positions: build them again */
    if (window.SinaBeta && SinaBeta.reindex) SinaBeta.reindex();
  }
  /* the released list, before anything is added or hidden: duels use its positions (js/friends.js).
     Runs again for every subject that arrives after the first screen (boot.js fires "sina:data"). */
  function prepare() {
    Object.keys(S.lectures || {}).forEach(function (l) { var L = S.lectures[l]; if (!L._stub && !L._base) L._base = L.mcqs || []; });
    /* questions published by a staff decision */
    Object.keys(st.published || {}).forEach(function (l) { var L = S.lectures[l]; if (L && !L._stub && !L._pub) { L.mcqs = (L.mcqs || []).concat(st.published[l]); L._pub = 1; } });
    applyAll();
  }
  prepare();
  document.addEventListener("sina:data", prepare);

  /* a page opened from a local server only ever talks to a local staging server, never to the live Sheet */
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  function target() {
    if (!local) return S.api || "";
    var s = ""; try { s = localStorage.getItem(STAGING) || ""; } catch (e) {}
    return /^http:\/\/(localhost|127\.0\.0\.1):\d+\//.test(s) ? s : "";
  }
  var busy = {};
  function send(k, img) {
    var r = all()[k], url = target();
    if (!r) return Promise.resolve(null);
    if (r.st === "sent") return Promise.resolve("sent");
    if (!url || busy[k]) return Promise.resolve("pending");
    busy[k] = 1;
    /* the reply is read: only an explicit ok from the server counts as sent */
    return fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(Object.assign({ type: "report", rid: r.rid, img: img || "" }, r.d)) })
      .then(function (x) { return x.json(); }).then(function (d) {
        delete busy[k];
        if (!d || d.ok !== true) return "pending";
        var a = all(); if (a[k]) { a[k].st = "sent"; a[k].sent = now(); save(a); } applyAll();
        return "sent";
      }, function () { delete busy[k]; return "pending"; });
  }
  /* d: { k, src, q, options, answer, note }. A second report on the same question sends nothing new until the first is resolved. */
  function report(d, img) {
    var a = all(), r = a[d.k];
    if (r && !resolved(d.k, r)) {
      if (r.st === "sent") return Promise.resolve("sent");
      r.d = d;
    } else a[d.k] = { t: now(), st: "pending", rid: now().toString(36) + Math.random().toString(36).slice(2, 10), d: d };
    a[d.k].pic = img ? 1 : 0;   /* pictures are too large to keep: a failed send loses it, and the page says so */
    if (!save(a)) return Promise.resolve("unsaved");
    return send(d.k, img);
  }
  function list() { var a = all(); return Object.keys(a).map(function (k) { return { k: k, t: a[k].t, state: state(k), q: a[k].d.q, src: a[k].d.src, note: a[k].d.note, pic: !!a[k].pic }; }); }
  function clearResolved() { var a = all(); Object.keys(a).forEach(function (k) { if (resolved(k, a[k])) delete a[k]; }); save(a); }
  function discard(k) { var a = all(); if (a[k] && a[k].st !== "sent") { delete a[k]; save(a); } }
  window.SinaQStatus = { key: key };
  window.SinaReports = { report: report, retry: function (k) { return send(k, ""); }, state: state, list: list, clearResolved: clearResolved, discard: discard };
})();
