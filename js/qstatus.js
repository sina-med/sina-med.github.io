/* Applies SINA.qStatus (js/data/qstatus.js) and this device's own reports to the question bank before the site starts.
   A reported question is hidden on the reporting device at once; for everyone else after the verification job runs. */
(function () {
  "use strict";
  var S = window.SINA, st = S.qStatus || {}, REP = "sinaplan:rep";
  function key(q) { var t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; var k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
  function reports() { try { return JSON.parse(localStorage.getItem(REP) || "{}") || {}; } catch (e) { return {}; } }
  var rep = reports();
  function hidden(k) {
    if (st.suspended && st.suspended[k]) return true;
    return !!rep[k] && !((st.cleared || {})[k] > rep[k]);
  }
  /* builds a new list instead of changing it: an open quiz holds the old one and must keep its numbering */
  function apply(list) {
    if (!Array.isArray(list)) return list;
    var out = list.filter(function (q) {
      var k = key(q), f = st.fixed && st.fixed[k];
      if (f) ["why", "notes", "refs"].forEach(function (n) { if (f[n]) q[n] = f[n]; });
      return !hidden(k);
    });
    return out.length === list.length ? list : out;
  }
  function applyAll() {
    Object.keys(S.lectures || {}).forEach(function (l) { S.lectures[l].mcqs = apply(S.lectures[l].mcqs); });
    (S.papers || []).forEach(function (p) { if (p.questions) p.questions = apply(p.questions); });
    Object.keys(S.paperQs || {}).forEach(function (p) { S.paperQs[p] = apply(S.paperQs[p]); });
  }
  /* new questions published by the verification job */
  Object.keys(st.published || {}).forEach(function (l) { var L = S.lectures[l]; if (L) L.mcqs = (L.mcqs || []).concat(st.published[l]); });
  applyAll();
  document.addEventListener("sina:report", function (e) {
    var k = e.detail && e.detail.k; if (!k) return;
    rep = reports(); rep[k] = Date.now();
    try { localStorage.setItem(REP, JSON.stringify(rep)); } catch (err) {}
    applyAll();
  });
  window.SinaQStatus = { key: key, hidden: hidden };
})();
