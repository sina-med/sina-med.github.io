/* Sina exam planner: pilot engine. Pure functions only (no page, no storage), so it runs in node tests too.
   Projected exam scores and the old badge are deferred until delayed retest data supports them
   (the old model is kept in tools/research). What a student sees is what happened: score, size, date, areas.
   Answer record: { t, k: question key, l: lecture, ok, c: [WRONG options chosen], ms: estimated time, f: "item" | "family" | 0 }
   Checkpoint: { id, l, t, keys, fresh: {key: 0|1}, ans: {key: [options]}, conf: {key: 0|1}, viewed, i } and once scored
   { done, right, n, unseen, excluded, blank, areas: {area: [right, n]}, missed: [keys], why: [short|bank|excluded|seen] } */
(function (root) {
  "use strict";
  var DAY = 86400000;
  var C = {
    TARGET: 0.80, MIN: 0.70,         /* study targets, not a verdict on the student */
    CP_SIZE: 20, FRESH_AFTER: 21 * DAY, IDLE: 180000, CAP: 3000,
    /* choices below: pilot defaults, to be revised with data */
    NEXT: { low: 3, mid: 4, high: 7 },   /* days to the next checkpoint: under 70%, 70 to 79%, 80% and over */
    MINUTES: { checkpoint: 15, practice: 12, worked: 10, explain: 8, prereq: 10 },
    DIAG_SHARE: 0.4, STALL_PRACTICE: 40
  };
  function dayOf(t) { var d = new Date(t); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h; }

  /* ---------- freshness: last-seen times live outside the rolling log, so dropping old answers never makes a question new ---------- */
  function see(seen, k, family, t) {
    var fk = family ? "g:" + family : null;
    function fresh(x) { return seen[x] === undefined || t - seen[x] >= C.FRESH_AFTER; }
    /* a verified family decides when there is one; otherwise only exact-item novelty can be claimed */
    var f = !fresh(k) ? 0 : fk ? (fresh(fk) ? "family" : 0) : "item";
    seen[k] = t; if (fk) seen[fk] = t;
    return f;
  }
  function prune(recs) { return recs.length <= C.CAP ? recs : recs.slice(recs.length - C.CAP); }

  /* ---------- checkpoints: the items are fixed by these rules before the first answer ---------- */
  /* Held back from planner practice: 20 items, leaving at least 10 to practise; half of the items in a smaller bank. */
  function reserveSize(n) { return n >= 20 ? Math.min(C.CP_SIZE, n - 10) : Math.floor(n / 2); }
  /* qs: [{k, a: area or null}]. Round robin over areas; inside an area, by a hash of the key, so difficulty or past results play no part. */
  function stratify(qs, n, salt) {
    var by = {}, out = [];
    qs.forEach(function (q) { (by[q.a || "-"] = by[q.a || "-"] || []).push(q); });
    var names = Object.keys(by).sort();
    names.forEach(function (a) { by[a].sort(function (x, y) { return hash(salt + x.k) - hash(salt + y.k) || (x.k < y.k ? -1 : 1); }); });
    while (out.length < n && names.some(function (a) { return by[a].length; })) names.forEach(function (a) { if (out.length < n && by[a].length) out.push(by[a].shift()); });
    return out;
  }
  function reserve(qs) { var r = {}; stratify(qs, reserveSize(qs.length), "reserve").forEach(function (q) { r[q.k] = 1; }); return r; }
  /* Unseen held-back items, then other unseen items, then items not seen for 21 days. Nothing more recent.
     Whether each item was unseen is fixed here, item by item, so the score can be derived from whatever stays eligible. */
  function drawCheckpoint(lid, qs, seen, now, want) {
    var res = reserve(qs), pick = [], size = Math.min(want || C.CP_SIZE, C.CP_SIZE, Math.max(reserveSize(qs.length), 1)), fresh = {};
    [function (q) { return res[q.k] && seen[q.k] === undefined; }, function (q) { return !res[q.k] && seen[q.k] === undefined; },
      function (q) { return seen[q.k] !== undefined && now - seen[q.k] >= C.FRESH_AFTER; }].forEach(function (f) {
      if (pick.length < size) pick = pick.concat(stratify(qs.filter(f), size - pick.length, lid));
    });
    pick.forEach(function (q) { fresh[q.k] = seen[q.k] === undefined ? 1 : 0; });
    return { id: lid + "@" + now, l: lid, t: now, keys: pick.map(function (q) { return q.k; }), fresh: fresh, short: !!want && want < C.CP_SIZE && reserveSize(qs.length) > pick.length, ans: {}, conf: {}, viewed: [], i: 0 };
  }
  function eligible(cp, qs) { var by = {}; qs.forEach(function (q) { by[q.k] = 1; }); return cp.keys.filter(function (k) { return by[k]; }); }
  function answered(cp, keys) { return (keys || cp.keys).filter(function (k) { return (cp.ans[k] || []).length > 0; }).length; }
  /* Only the checkpoint's own answers are read: practice, hints and later mistakes cannot change it.
     Score, size, unseen count, missed items, areas and the evidence note all come from the same eligible items.
     null when no item is left: there is nothing to score. */
  function scoreCheckpoint(cp, qs, t) {
    var keys = eligible(cp, qs), by = {}, areas = {}, missed = [], right = 0, sure = [0, 0], unseen = 0, n = keys.length;
    if (!n) return null;
    qs.forEach(function (q) { by[q.k] = q; });
    keys.forEach(function (k) {
      var q = by[k], a = (cp.ans[k] || []).slice().sort(), ok = a.length === q.ans.length && q.ans.slice().sort().every(function (x, i) { return x === a[i]; });
      if (ok) right++; else missed.push(k);
      if (cp.fresh[k]) unseen++;
      if (cp.conf[k] === 1) { sure[1]++; if (ok) sure[0]++; }
      if (q.a) { areas[q.a] = areas[q.a] || [0, 0]; areas[q.a][1]++; if (ok) areas[q.a][0]++; }
    });
    var excluded = cp.keys.length - n, why = [];
    if (cp.short) why.push("short"); else if (cp.keys.length < C.CP_SIZE) why.push("bank");
    if (excluded) why.push("excluded");
    if (unseen < n) why.push("seen");
    return { id: cp.id, l: cp.l, t: cp.t, done: t, right: right, n: n, unseen: unseen, excluded: excluded, blank: n - answered(cp, keys), areas: areas, missed: missed, sure: sure, why: why, limited: why.length > 0 };
  }
  /* Item format comes from how the item was authored (several-answer items are stored as a list or flagged "multi", also when only
     one option is right), never from how many options are right. */
  function format(q) { return q.multi === true || Array.isArray(q.answers) ? "multi" : "single"; }

  /* ---------- one topic ---------- */
  /* opt: { qs, areas: [names] or [], cps: finished checkpoints, recs, seen, explain, now } */
  function topic(opt) {
    var cps = opt.cps.slice().sort(function (a, b) { return a.done - b.done; }), last = cps[cps.length - 1] || null, prev = cps[cps.length - 2] || null;
    var tested = {}; cps.forEach(function (c) { Object.keys(c.areas).forEach(function (a) { tested[a] = 1; }); });
    var since = opt.recs.filter(function (r) { return !last || r.t > last.done; });
    var answered = opt.qs.filter(function (q) { return opt.seen[q.k] !== undefined; }).length;
    var pct = last && last.n ? last.right / last.n : null, dist = {};
    opt.recs.forEach(function (r) { (r.c || []).forEach(function (o) { var id = r.k + "#" + o; dist[id] = (dist[id] || 0) + 1; }); });
    function acc(a) { return a.filter(function (r) { return r.ok; }).length / a.length; }
    var f = since.filter(function (r) { return r.f; });
    var stalled = pct !== null && pct < C.TARGET &&
      ((prev && prev.n && pct - prev.right / prev.n <= 0.05) || (f.length >= C.STALL_PRACTICE && acc(f.slice(-20)) <= acc(f.slice(-40, -20)) + 0.05));
    return {
      last: last, prev: prev, pct: pct, band: pct === null ? "none" : pct >= C.TARGET ? "high" : pct >= C.MIN ? "mid" : "low",
      untested: opt.areas.filter(function (a) { return !tested[a]; }), mapped: opt.areas.length > 0,
      weak: last ? Object.keys(last.areas).filter(function (a) { return last.areas[a][0] / last.areas[a][1] < C.TARGET; }).sort(function (a, b) { return last.areas[a][0] / last.areas[a][1] - last.areas[b][0] / last.areas[b][1]; }) : [],
      small: reserveSize(opt.qs.length) < C.CP_SIZE, bank: opt.qs.length, seen: answered, practised: since.length, explain: opt.explain || null,
      misc: Object.keys(dist).filter(function (id) { return dist[id] >= 2; }), stalled: !!stalled, lastPractice: since.length ? since[since.length - 1].t : null
    };
  }
  /* day number of the next check: at least a day after the last one, and before the exam. null = no room left before the exam */
  function nextCheck(t, today, examDay) {
    if (!t.last) return today;
    var d = Math.max(today, dayOf(t.last.done) + C.NEXT[t.band]);
    if (examDay === null || examDay < today) return d;
    d = Math.max(Math.min(d, examDay - 1), today, dayOf(t.last.done) + 1);
    return d < examDay ? d : null;
  }

  /* ---------- schedule ---------- */
  /* list: [{ id, title, t, examDay (null = none), scope: confirmed|subject, core, freq, prereq: [ids], pool: checkpoint items left }] */
  function minutesFor(n) { return Math.max(3, Math.round(n * 0.75)); }
  function blocks(list, today) {
    var out = [], by = {}; list.forEach(function (x) { by[x.id] = x; });
    function add(x, kind, pr, why, extra) { out.push(Object.assign({ id: x.id + ":" + kind, l: x.id, title: x.title, kind: kind, min: kind === "checkpoint" ? minutesFor(x.pool) : C.MINUTES[kind], p: pr, why: why, examDay: x.examDay, from: today }, extra || {})); }
    list.forEach(function (x) {
      if (x.examDay !== null && x.examDay < today) return;
      var t = x.t, left = x.examDay === null ? 30 : x.examDay - today;
      /* urgency rises as the exam nears; importance, scope and past papers scale it */
      var w = (1 + 3 / (1 + left / 3)) * (x.core ? 2 : 1) * (x.scope === "confirmed" ? 1.5 : 1) * (1 + (x.freq || 0));
      if (!t.last) { if (x.pool > 0) add(x, "checkpoint", w * 1.0, "not tested yet", { diag: true }); return; }
      var nc = nextCheck(t, today, x.examDay), gap = Math.max(0.05, C.TARGET - t.pct + 0.1), area = t.weak[0] || null;
      if (t.pct < C.TARGET) {
        var weakPre = (x.prereq || []).filter(function (p) { return by[p] && by[p].t.pct !== null && by[p].t.pct < C.MIN; })[0];
        /* a stalled topic stays in the plan with a different activity */
        if (t.stalled && weakPre) add(x, "prereq", w * gap * 2, "more practice is not raising the score; first refresh " + by[weakPre].title, { pre: weakPre });
        else if (t.stalled) add(x, t.explain && t.explain.t > t.last.done ? "worked" : "explain", w * gap * 2, "more practice is not raising the score, so a different activity", { area: area });
        else add(x, "practice", w * gap * 2, area ? "missed on your last checkpoint" : "below 80% on your last checkpoint", { area: area });
      }
      if (nc === null) return;
      if (t.untested.length && x.pool > 0) add(x, "checkpoint", w * 0.4, t.untested[0] + " still untested", { from: nc });
      else if (x.pool > 0) add(x, "checkpoint", w * (t.pct < C.TARGET ? 0.5 : 0.2), "next check due", { from: nc });
    });
    return out;
  }
  /* Fills days up to the exam (7 at most) with the minutes available. mod: { blockId: {min, day, skip} } set by the student.
     Untested topics get diagnostic slots; everything that does not fit is returned as deferred, never dropped. */
  function schedule(list, today, minutes, mod) {
    var all = blocks(list, today), exams = list.map(function (x) { return x.examDay; }).filter(function (d) { return d !== null && d >= today; });
    var span = exams.length ? Math.max(1, Math.min(7, Math.max.apply(null, exams) - today)) : 7, days = [], deferred = [];
    for (var i = 0; i < span; i++) days.push({ day: today + i, left: minutes, diag: 0, blocks: [] });
    all.forEach(function (b) { var m = (mod || {})[b.id]; if (m && m.size && b.kind === "checkpoint") { b.size = m.size; b.min = Math.min(b.min, minutesFor(m.size)); } else if (m && m.min) b.min = m.min; if (m && m.day >= today) { b.from = Math.max(b.from, m.day); b.moved = true; } });
    all.sort(function (a, b) { return b.p - a.p || (a.id < b.id ? -1 : 1); });
    function last(b) { return b.examDay === null ? Infinity : Math.max(today, b.examDay - 1); }
    function put(b, quota) {
      for (var j = 0; j < days.length; j++) {
        var d = days[j];
        if (d.day < b.from || d.day > last(b)) continue;
        /* a day always takes one block, even a long one, as long as it is the day's first */
        if (b.min > d.left && !(d.blocks.length === 0 && minutes > 0 && b.min > minutes)) continue;
        if (quota && d.diag > 0 && d.diag + b.min > minutes * C.DIAG_SHARE) continue;
        d.blocks.push(b); d.left -= b.min; if (b.min > minutes) b.over = b.min - minutes; if (b.diag) d.diag += b.min; return true;
      }
      return false;
    }
    var diag = all.filter(function (b) { return b.diag; }), rest = all.filter(function (b) { return !b.diag; }), again = [];
    diag.forEach(function (b) { if (!put(b, true)) again.push(b); });
    rest.concat(again).sort(function (a, b) { return b.p - a.p; }).forEach(function (b) {
      if (put(b, false)) return;
      b.late = b.from > days[days.length - 1].day && b.from <= last(b);
      b.reason = b.from > last(b) ? "moved past the exam" : b.late ? "planned for later" : "no time left before " + (b.examDay !== null && b.examDay - today <= 7 ? "the exam" : "the end of the week");
      /* what it would take: the smallest extra time on one of the days it may still use; null when no day is left for it */
      var open = days.filter(function (d) { return d.day >= b.from && d.day <= last(b); });
      b.need = open.length ? Math.min.apply(null, open.map(function (d) { return b.min - d.left; })) : null;
      deferred.push(b);
    });
    days.forEach(function (d) { d.blocks.sort(function (a, b) { return b.p - a.p; }); });
    return { days: days, deferred: deferred };
  }

  /* ---------- practice ---------- */
  /* Missed areas first, unseen before old, never a held-back checkpoint item, never an item seen in the last 21 days. */
  function practiceSet(qs, seen, now, n, areas) {
    var res = reserve(qs), out = [];
    var ok = qs.filter(function (q) { return !res[q.k] && (seen[q.k] === undefined || now - seen[q.k] >= C.FRESH_AFTER); });
    function rank(q) { var i = (areas || []).indexOf(q.a); return (i < 0 ? 99 : i) * 10 + (seen[q.k] === undefined ? 0 : 1); }
    out = ok.map(function (q, i) { return { q: q, i: i }; }).sort(function (a, b) { return rank(a.q) - rank(b.q) || a.i - b.i; }).slice(0, n).map(function (z) { return z.q; });
    return out;
  }
  function adapt(rest, run, level) {
    var n = run.length, dir = n && !run[n - 1] ? -1 : n >= 3 && run[n - 2] && run[n - 3] ? 1 : 0;
    if (!dir) return rest;
    return rest.map(function (x, i) { return { x: x, i: i }; }).sort(function (a, b) { return dir * (level(b.x) - level(a.x)) || a.i - b.i; }).map(function (z) { return z.x; });
  }
  /* estimated quiz time: nothing is added beyond IDLE after the last interaction */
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
  var api = { C: C, DAY: DAY, dayOf: dayOf, see: see, prune: prune, reserve: reserve, reserveSize: reserveSize, drawCheckpoint: drawCheckpoint, scoreCheckpoint: scoreCheckpoint, eligible: eligible, answered: answered, format: format, minutesFor: minutesFor, topic: topic, nextCheck: nextCheck, blocks: blocks, schedule: schedule, practiceSet: practiceSet, adapt: adapt, timer: timer };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.SinaPlanCore = api;
})(typeof window !== "undefined" ? window : this);
