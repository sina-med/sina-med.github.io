/* NOT USED BY THE SITE. The projected-score model of 30 Nov 2026, kept so the critique report can be rerun. Deferred until delayed retest data supports it. */
/* Sina exam planner: scoring engine. Pure functions only (no page, no storage), so it runs in node tests too.
   Answer record: { t: ms, k: question key, l: lecture id, g: variant group, ok: 0|1, c: [WRONG options chosen, original indices], ms: active time before answering }
   Values marked "choice" are not fixed by the spec and can be tuned here. */
(function (root) {
  "use strict";
  var DAY = 86400000;
  var C = {
    READY: 0.80, MIN: 0.70, MIN_FRESH: 20, HALF_LIFE: 14, FRESH_AFTER: 21 * DAY, GROWTH: 1.5,
    S_START: 7, S_MIN: 3,            /* choice: stability in days before any answer / lowest value */
    S_WRONG: 0.5,                    /* Saad, 30 Nov 2026: a fresh wrong answer halves S (the spec first said reset to a short value) */
    S_MAX: 180,                      /* Saad, 30 Nov 2026: without a limit S grows without end above 63% accuracy and nothing ever fades */
    NO_EXAM_DAYS: 14,                /* choice: projection horizon when no exam date is known */
    FAST: 8000, SLOW: 45000,         /* choice: error speed limits */
    PREREQ_SHARE: 0.25,              /* choice: share of a topic's priority passed to its weak prerequisite */
    STUCK_HOURS: 1.5, STUCK_GAIN: 0.03, STUCK_FACTOR: 0.6,   /* choice: diminishing returns */
    MIN_SESSION: 10, IDLE: 180000, CAP: 3000, EXPLAIN_SHARE: 0.3
  };

  /* Marks each record fresh or not: first answer of a variant group, or 21+ days after its previous answer. */
  function markFresh(recs) {
    var last = {};
    return recs.slice().sort(function (a, b) { return a.t - b.t; }).map(function (r) {
      var g = r.l + "|" + (r.g || "q:" + r.k), p = last[g], fresh = p === undefined || r.t - p >= C.FRESH_AFTER;
      last[g] = r.t;
      return { r: r, fresh: fresh };
    });
  }
  /* over the cap, repeats go first, then the oldest answers */
  function prune(recs) {
    if (recs.length <= C.CAP) return recs;
    var extra = recs.length - C.CAP, m = markFresh(recs);
    m = m.filter(function (x) { if (!x.fresh && extra > 0) { extra--; return false; } return true; });
    return m.slice(extra).map(function (x) { return x.r; });
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }

  /* opt: { total: published questions in the lecture, now, exam: ms or null, minutes: [{d: day number, m}], explain: {g,t} } */
  function topic(recs, opt) {
    var all = markFresh(recs), f = all.filter(function (x) { return x.fresh; }).map(function (x) { return x.r; }), now = opt.now;
    var w = 0, s = 0, S = C.S_START, seen = {}, dist = {}, fast = 0, slow = 0, wrong = 0;
    f.forEach(function (r) {
      var x = Math.pow(0.5, Math.max(0, now - r.t) / DAY / C.HALF_LIFE);
      w += x; if (r.ok) s += x;
      S = r.ok ? Math.min(C.S_MAX, S * C.GROWTH) : Math.max(C.S_MIN, S * C.S_WRONG);
      if (!r.ok) { wrong++; if (r.ms && r.ms < C.FAST) fast++; else if (r.ms > C.SLOW) slow++; }
    });
    all.forEach(function (x) {
      seen[x.r.k] = 1;
      (x.r.c || []).forEach(function (o) { var id = x.r.k + "#" + o; dist[id] = (dist[id] || 0) + 1; });
    });
    var acc = w ? s / w : null, last = f.length ? f[f.length - 1].t : null;
    var exam = opt.exam ? Math.max(opt.exam, now) : now + C.NO_EXAM_DAYS * DAY;
    /* elapsed time runs from the last fresh answer to the exam */
    var proj = acc === null ? 0 : acc * Math.exp(-((exam - last) / DAY) / S);
    var current = acc === null ? 0 : acc * Math.exp(-((now - last) / DAY) / S);
    var a = f.slice(-10), b = f.slice(-20, -10), ok = function (r) { return r.ok ? 1 : 0; };
    var trend = a.length === 10 && b.length === 10 ? mean(a.map(ok)) - mean(b.map(ok)) : null;
    var need = Math.min(C.MIN_FRESH, opt.total || C.MIN_FRESH), min = 0, recent = 0, today = Math.floor(now / DAY);
    (opt.minutes || []).forEach(function (x) { min += x.m; if (x.d > today - 14) recent += x.m; });
    var counts = f.length >= need, ex = opt.explain || null;
    var readiness = ex ? (1 - C.EXPLAIN_SHARE) * proj + C.EXPLAIN_SHARE * ({ got: 1, partly: 0.5, missed: 0 }[ex.g] || 0) : proj;
    return {
      n: f.length, need: need, counts: counts, acc: acc, proj: proj, current: current, S: S, trend: trend, last: last,
      days: last === null ? null : Math.floor((now - last) / DAY),
      cov: opt.total ? Math.min(1, Object.keys(seen).length / opt.total) : 0,
      misc: Object.keys(dist).filter(function (id) { return dist[id] >= 2; }),
      fast: fast, slow: slow, wrong: wrong, minutes: min,
      stuck: counts && trend !== null && recent >= C.STUCK_HOURS * 60 && trend <= C.STUCK_GAIN && proj < C.READY,
      explain: ex, readiness: readiness,
      state: !counts ? "building" : proj >= C.READY ? "ready" : proj >= C.MIN ? "minimum" : "below"
    };
  }

  /* t: topic result. meta: { core, scope, freq 0..1 } */
  function priority(t, meta) {
    var p = Math.max(0, C.READY - t.proj) * (meta.core ? 2 : 1) * (meta.scope ? 1.5 : 1) * (1 + (meta.freq || 0));
    return t.stuck ? p * C.STUCK_FACTOR : p;
  }
  /* list: [{id, t, p}], prereq: {topic: [topics it depends on]}. Bonuses do not chain. */
  function prereqBonus(list, prereq) {
    var by = {}, add = {};
    list.forEach(function (x) { by[x.id] = x; });
    list.forEach(function (x) {
      ((prereq || {})[x.id] || []).forEach(function (q) { if (by[q] && by[q].t.proj < C.MIN && x.p > 0) add[q] = (add[q] || 0) + C.PREREQ_SHARE * x.p; });
    });
    list.forEach(function (x) { if (add[x.id]) { x.p += add[x.id]; x.pre = true; } });
    return list;
  }
  /* Weekly minutes in proportion to priority, with a floor of one short session for every topic under 80%.
     With more topics than minutes allow, the floor shrinks so the total never exceeds the week. */
  function split(list, weekly) {
    var need = list.filter(function (x) { return x.t.proj < C.READY; }), out = {}, sum = 0;
    list.forEach(function (x) { out[x.id] = 0; });
    if (!need.length) return out;
    var floor = Math.min(C.MIN_SESSION, weekly / need.length), rest = weekly - floor * need.length;
    need.forEach(function (x) { sum += x.p; });
    need.forEach(function (x) { out[x.id] = floor + (sum ? rest * x.p / sum : rest / need.length); });
    return out;
  }
  function nextSession(t, now) {
    if (t.last === null) return now;
    var d = Math.max(1, Math.min(t.proj < C.READY ? 7 : 21, Math.round(t.S * 0.3)));
    return Math.max(now, t.last + d * DAY);
  }
  /* n places over topics by weight, never more than each topic can supply */
  function allot(list, n, capOf) {
    var got = {}, left = n;
    list.forEach(function (x) { got[x.id] = 0; });
    while (left > 0) {
      var open = list.filter(function (x) { return got[x.id] < capOf(x); });
      if (!open.length) break;
      open.sort(function (a, b) { return (b.p + 1e-6) / (got[b.id] + 1) - (a.p + 1e-6) / (got[a.id] + 1); });
      got[open[0].id]++; left--;
    }
    return got;
  }
  function interleave(groups) {
    var g = groups.filter(function (x) { return x.length; }).map(function (x) { return { q: x.slice() }; }), out = [], prev = null;
    while (g.length) {
      g.sort(function (a, b) { return b.q.length - a.q.length; });
      var i = g[0] === prev && g.length > 1 ? 1 : 0; prev = g[i];
      out.push(prev.q.shift());
      g = g.filter(function (x) { return x.q.length; });
    }
    return out;
  }
  /* fresh questions first, then ones last answered 21+ days ago; nothing more recent */
  function usable(x, lastSeen, used, now) {
    var fresh = [], old = [];
    x.qs.forEach(function (q) {
      if (used[q.k]) return;
      var t = lastSeen[q.k];
      if (t === undefined) fresh.push(q); else if (now - t >= C.FRESH_AFTER) old.push(q);
    });
    return fresh.concat(old);
  }
  function pick(list, n, lastSeen, used, now) {
    var pool = {};
    list.forEach(function (x) { pool[x.id] = usable(x, lastSeen, used, now); });
    var got = allot(list, n, function (x) { return pool[x.id].length; });
    return interleave(list.map(function (x) { return pool[x.id].slice(0, got[x.id]).map(function (q) { used[q.k] = 1; return { id: x.id, q: q }; }); }));
  }
  function session(list, lastSeen, now) {
    var used = {}, open = list.filter(function (x) { return x.t.proj < C.READY; });
    var recall = list.slice().sort(function (a, b) {
      var da = nextSession(a.t, now) <= now ? 1 : 0, db = nextSession(b.t, now) <= now ? 1 : 0;
      return db - da || (b.scope ? 1 : 0) - (a.scope ? 1 : 0) || (a.t.explain ? a.t.explain.t : 0) - (b.t.explain ? b.t.explain.t : 0) || b.p - a.p;
    }).slice(0, 4);
    var mid = pick(list.filter(function (x) { return x.scope && x.p > 0; }), 20, lastSeen, used, now);
    var gap = open.map(function (x) { return { id: x.id, qs: x.qs, t: x.t, p: x.p * (1.5 - x.t.cov) }; }).sort(function (a, b) { return b.p - a.p; }).slice(0, 6);
    return { recall: recall.map(function (x) { return x.id; }), mid: mid, gap: pick(gap, 15, lastSeen, used, now) };
  }
  /* questions left in the block: harder first after 3 right in a row, easier first after a miss */
  function adapt(rest, run, level) {
    var n = run.length, dir = n && !run[n - 1] ? -1 : n >= 3 && run[n - 2] && run[n - 3] ? 1 : 0;
    if (!dir) return rest;
    return rest.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return dir * (level(b.x) - level(a.x)) || a.i - b.i; }).map(function (z) { return z.x; });
  }
  function reasons(x) {
    var t = x.t, r = [];
    if (t.misc.length) r.push("same wrong answer chosen twice, a likely misconception");
    if (t.stuck) r.push("extra time is not raising your score, so explain it aloud before more questions");
    if (t.acc === null) r.push("not tested yet");
    else if (!t.counts) r.push("only " + t.n + " of " + t.need + " answers so far");
    if (t.trend !== null && t.trend <= -0.2) r.push("your last 10 answers were worse than the 10 before");
    if (t.wrong >= 3 && t.fast / t.wrong >= 0.5) r.push("many quick wrong answers, so slow down");
    if (t.wrong >= 3 && t.slow / t.wrong >= 0.5) r.push("slow wrong answers suggest the idea is unclear");
    if (x.pre) r.push("another weak topic depends on it");
    if (t.days !== null && t.days >= 14) r.push("last practised " + t.days + " days ago");
    if (!r.length && t.proj < C.READY) r.push("projected " + Math.round(t.proj * 100) + "% at the exam");
    if (x.scope) r.push("on your midterm");
    return r.slice(0, 2);
  }
  /* counts active time only: nothing is added beyond IDLE after the last interaction */
  function timer() {
    var lastTick = null, lastAct = null;
    return {
      touch: function (now) { lastAct = now; },
      tick: function (now, active) {
        var add = 0;
        if (active && lastTick !== null && lastAct !== null) add = Math.max(0, Math.min(now, lastAct + C.IDLE) - lastTick);
        lastTick = active ? now : null;
        return add;
      }
    };
  }
  var api = { C: C, DAY: DAY, markFresh: markFresh, prune: prune, topic: topic, priority: priority, prereqBonus: prereqBonus, split: split, nextSession: nextSession, session: session, adapt: adapt, reasons: reasons, timer: timer };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.SinaPlanCore = api;
})(typeof window !== "undefined" ? window : this);
