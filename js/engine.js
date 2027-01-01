/* Sina level engine: works out, on this device, how well the student knows each topic of a lecture, and picks
   practice questions that match. Nothing here is sent anywhere: the levels live in "sina:lvl", which travels with
   the student's account like the rest of their progress.
   - Topics and question families come from tags/<subject>.json (reviewed tags: one topic per question).
   - Each topic has a level (a number and how sure Sina is of it). Every answer moves it a little, scored like the
     faculty does: all right 1, one right answer missing 0.5, anything else 0.
   - A topic is "Weak" only once Sina is fairly sure (5+ answers from 2+ different questions), "Mastered" only when it
     is very likely above 80% and was also answered right on a later day. Everything else is "Not sure yet".
   - Only knowledge is tracked: no clicks, timing profiles, mood or time of day. Answers faster than 3 seconds count
     for less, because they are often guesses. */
(function () {
  "use strict";
  var TAGV = { anat3: "c8c64fd1", physio: "8d6335d8", semio: "c598ceb6", biochem: "6bd2fb72", firstaid: "c7152af9", history: "c5d29263" };   /* filled in at release: the hash of each tag file */
  var KEY = "sina:lvl", T0 = 0.4, V0 = 1, VMIN = 0.04;
  var tags = {}, tagState = {}, waiting = {}, byKey = {};
  function H() { return window.SinaBeta || null; }
  function day() { return Math.floor(Date.now() / 864e5); }
  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  /* standard normal cumulative (Abramowitz and Stegun 7.1.26) */
  function phi(z) { var t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2); return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; }

  /* ---------- tag files ---------- */
  function load(sid, cb) {
    if (!(sid in TAGV)) return cb(false);
    if (tagState[sid] === "ok" || tagState[sid] === "err") return cb(tagState[sid] === "ok");
    (waiting[sid] = waiting[sid] || []).push(cb);
    if (tagState[sid] === "loading") return;
    tagState[sid] = "loading";
    var done = function (ok) { tagState[sid] = ok ? "ok" : "err"; var w = waiting[sid]; waiting[sid] = []; w.forEach(function (f) { f(ok); }); };
    fetch("tags/" + sid + ".json" + (TAGV[sid] ? "?v=" + TAGV[sid] : "")).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.q) return done(false);
      tags[sid] = d; Object.keys(d.q).forEach(function (k) { byKey[k] = sid; });
      done(true);
    }).catch(function () { done(false); });
  }
  function ready(sids, cb) {
    sids = (sids || []).filter(function (s) { return s in TAGV; });
    var left = sids.length; if (!left) return cb();
    sids.forEach(function (s) { load(s, function () { if (--left === 0) cb(); }); });
  }
  function subjectOf(lid) { var L = window.SINA && SINA.lectures && SINA.lectures[lid]; return L ? L.subject : null; }
  /* [lecture, topic index, family, misconceptions] for a question key, or null */
  function tagOf(k) { var sid = byKey[k], t = sid && tags[sid].q[k]; return t ? { lid: t[0], o: t[1], fam: t[2] ? sid + ":" + t[2] : "", miss: t[3] || null, sid: sid } : null; }
  function topicName(lid, o) { var sid = subjectOf(lid), L = sid && tags[sid] && tags[sid].lec[lid]; return L ? L.o[o] : ""; }

  /* ---------- levels ---------- */
  function all() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function save(m) { var h = H(); if (h && h.store) h.store.set(KEY, m); else try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  /* state of one topic: [level, uncertainty, answers, first question key, 1 when 2+ different questions, first day, last day right, last day seen] */
  function diff(q) {
    var lv = q.level, b = lv === "recall" ? -0.4 : lv === "vignette" || lv === "application" ? 0.4 : 0;
    if ((q.answers || []).length > 1) b += 0.3;
    return b;
  }
  function points(q, chosen) {
    var ans = q.answers || [q.answer], r = 0, w = 0;
    (chosen || []).forEach(function (c) { if (ans.indexOf(c) > -1) r++; else w++; });
    if (w || !r) return 0; if (r === ans.length) return 1; return ans.length >= 2 && r === ans.length - 1 ? 0.5 : 0;
  }
  function update(q, chosen, ms) {
    var h = H(); if (!h || !q || !q.options || !chosen || !chosen.length) return;
    var k = q._k || h.qKey(q), t = tagOf(k); if (!t) return;
    var pa = window.SinaPrevAsked || {}, prev = pa[k], today = day();
    var w = prev === undefined || prev === null ? 1 : today - prev <= 2 ? 0.3 : 0.5;   /* a question seen again soon is partly remembered */
    if (ms && ms < 3000) w *= 0.3;
    var m = all(), id = t.lid + "|" + t.o, s = m[id] || [T0, V0, 0, k, 0, today, 0, today];
    var sc = points(q, chosen), p = sig(s[0] - diff(q)), v = 1 / (1 / s[1] + w * p * (1 - p));
    s[0] = Math.max(-4, Math.min(4, s[0] + v * w * (sc - p))); s[1] = Math.max(VMIN, v);
    s[2]++; if (s[3] !== k) s[4] = 1;
    if (sc === 1) s[6] = today; s[7] = today;
    s[0] = Math.round(s[0] * 1000) / 1000; s[1] = Math.round(s[1] * 1000) / 1000;
    m[id] = s; save(m);
  }
  function label(s) {
    if (!s || s[2] < 3) return "unsure";
    var sd = Math.sqrt(s[1]), low = phi((0.405 - s[0]) / sd), high = 1 - phi((1.386 - s[0]) / sd);
    if (low > 0.8 && s[2] >= 5 && s[4]) return "weak";
    if (high >= 0.9 && s[6] > s[5]) return "mastered";
    return "unsure";
  }

  document.addEventListener("sina:answer", function (e) {
    var d = e.detail || {}; if (d.skipped || !d.q) return;
    var sid = subjectOf(d.q._lid || d.lec); if (!sid || !(sid in TAGV)) return;
    load(sid, function (ok) { if (ok) update(d.q, d.chosen, d.ms); });
  });
  document.addEventListener("sina:examend", function (e) {
    var d = e.detail || {}; if (!d.qs || !d.sel) return;
    d.qs.forEach(function (q, i) {
      var ch = d.sel[i]; if (!ch || !ch.length) return;
      var sid = subjectOf(q._lid); if (!sid || !(sid in TAGV)) return;
      load(sid, function (ok) { if (ok) update(q, ch, 0); });
    });
  });

  /* ---------- what the student sees ---------- */
  /* every topic of these lectures, with its label (topics never answered are "unsure" with 0 answers) */
  function topics(lids) {
    var m = all(), out = [];
    lids.forEach(function (lid) {
      var sid = subjectOf(lid), L = sid && tags[sid] && tags[sid].lec[lid]; if (!L) return;
      L.o.forEach(function (name, o) { var s = m[lid + "|" + o]; out.push({ lid: lid, o: o, name: name, label: label(s), n: s ? s[2] : 0, p: s ? sig(s[0]) : null }); });
    });
    return out;
  }
  /* n practice questions matched to the student's level, from these lectures:
     about 60% on weak topics (aimed at 70% success), 30% review of known topics (85 to 90%), 10% stretch (55 to 60%).
     One question per family, at most 3 per topic, nothing answered in the last 2 days unless the pool runs dry. */
  function pick(lids, n) {
    var h = H(); if (!h) return [];
    var m = all(), asked = h.store ? h.store.get("sina:asked", {}) : {}, today = day(), off = navigator.onLine === false, cand = [];
    lids.forEach(function (lid) {
      var L = window.SINA.lectures[lid]; if (!L) return;
      (L.mcqs || []).forEach(function (q) {
        if (!q.options || !q.options.length) return;
        if (off && (q.img || q.occ || q.m3d || q.target)) return;
        var k = h.qKey(q), t = tagOf(k); if (!t || t.lid !== lid) return;
        var s = m[lid + "|" + t.o], lb = label(s), p = sig((s ? s[0] : T0) - diff(q)), a = asked[k];
        var age = a === undefined ? 99 : today - a;
        cand.push({ q: q, lid: lid, k: k, t: t, lb: lb, p: p, seen: !!s, age: age, r: Math.random() });
      });
    });
    var used = {}, fams = {}, per = {}, out = [];
    function take(list, target, want, maxPer) {
      list.map(function (c) { return { c: c, sc: Math.abs(c.p - target) + (c.age <= 2 ? 1 : c.age <= 7 ? 0.2 : 0) - (c.age === 99 ? 0.05 : 0) + c.r * 0.06 }; })
        .sort(function (a, b) { return a.sc - b.sc; })
        .forEach(function (x) {
          if (want <= 0) return; var c = x.c, tk = c.lid + "|" + c.t.o;
          if (used[c.k] || (c.t.fam && fams[c.t.fam]) || (per[tk] || 0) >= maxPer) return;
          used[c.k] = 1; if (c.t.fam) fams[c.t.fam] = 1; per[tk] = (per[tk] || 0) + 1; out.push(c); want--;
        });
    }
    var nW = Math.round(n * 0.6), nR = Math.round(n * 0.3), nS = n - nW - nR;
    var weak = cand.filter(function (c) { return c.lb === "weak" || (c.seen && c.lb === "unsure" && c.p < 0.7); });
    var known = cand.filter(function (c) { return c.seen && c.lb !== "weak" && c.p >= 0.7; });
    var fresh = cand.filter(function (c) { return !c.seen; });
    take(weak, 0.70, nW, 3);
    take(fresh, 0.65, nW + nS - out.length, 2);            /* new topics fill what the weak ones could not */
    take(known, 0.875, nR, 2);
    take(cand.filter(function (c) { return c.lb === "mastered" || c.p >= 0.8; }), 0.575, n - out.length, 2);   /* stretch */
    take(cand, 0.7, n - out.length, 3);                    /* anything left, still one per family */
    return h.shuffle ? h.shuffle(out) : out;
  }
  window.SinaEngine = { ready: ready, has: function (sid) { return sid in TAGV; }, topics: topics, pick: pick, label: label, tagOf: tagOf, topicName: topicName, _debug: { all: all, update: update, points: points } };
})();
