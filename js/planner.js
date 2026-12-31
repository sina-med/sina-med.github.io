/* Sina exam planner pilot (#/planner). Opt-in, no account, kept on this device only.
   Every key starts with "sinaplan:"; the account sync only reads "sina:" keys. Rules live in js/planner-core.js.
   Planner quizzes are named "mix:plan-...:smart": the app then writes no synced progress, and js/friends.js gives no League points.
   Checkpoints have their own player (feedback after submission) and send no quiz event at all. */
(function () {
  "use strict";
  var P = window.SinaPlanCore, S = window.SINA, DAY = P.DAY, META = S.planMeta || {};
  function H() { return window.SinaBeta; }
  function esc(s) { return H().esc(s); }
  function djb2(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  /* one history per account on a shared device, same rule as the Smart beta */
  function owner() { try { var a = JSON.parse(localStorage.getItem("sina:acct") || "null"); if (a && a.user) return "u" + djb2("sina-user:" + String(a.user).toLowerCase()); } catch (e) {} return "guest"; }
  function key(n) { return "sinaplan:" + n + ":" + owner(); }
  function get(n, d) { try { var v = JSON.parse(localStorage.getItem(key(n))); return v === null ? d : v; } catch (e) { return d; } }
  function set(n, v) { try { localStorage.setItem(key(n), JSON.stringify(v)); return true; } catch (e) { if (H()) H().toast("This device is out of space: the planner could not save.", 4000); return false; } }
  function open() { return !window.SinaLabs || SinaLabs.on("planner"); }   /* moderator only until it is released (js/labs.js) */
  function on() { return open() && get("on", 0) === 1; }
  function now() { return Date.now(); }
  function today() { return P.dayOf(now()); }
  function $(id) { return document.getElementById(id); }

  /* ---------- recording (practice and ordinary quizzes) ---------- */
  function lecOf(id) { id = String(id || ""); var m = /^mix:([^:+]+):/.exec(id); if (m) return m[1]; return /^(mix:|mistakes|saved|weak|paper)/.test(id) ? null : id; }
  function familyOf(lid, k) { var d = window.SINA_SMART && SINA_SMART[lid], v = d && d.vmap && d.vmap[k]; return v && d.meta && d.meta[k] && d.meta[k].vg || null; }
  var bank = {};
  function original(lid, k) {
    if (!bank[lid]) { bank[lid] = {}; (S.lectures[lid].mcqs || []).forEach(function (q) { bank[lid][H().qKey(q)] = q; }); }
    return bank[lid][k];
  }
  document.addEventListener("sina:answer", function (e) {
    var d = e.detail || {}, q = d.q || {};
    if (!on() || d.skipped || !q.options) return;
    var lid = q._lid || q._smartLec || lecOf(d.lec), k = q._k || H().qKey(q), o = lid && S.lectures[lid] && original(lid, k);
    tick();
    if (o) {
      var ans = o.answers || [o.answer], seen = get("seen", {}), t = now();
      var wrong = (d.chosen || []).map(function (i) { return o.options.indexOf(q.options[i]); }).filter(function (i) { return i >= 0 && ans.indexOf(i) < 0; });
      var f = P.see(seen, k, familyOf(lid, k), t), ev = get("ev", []);
      set("seen", seen);
      ev.push({ t: t, k: k, l: lid, ok: d.ok ? 1 : 0, c: wrong, ms: Math.round(pending), f: f }); set("ev", P.prune(ev));
      /* an item of an unfinished checkpoint answered elsewhere is no longer unseen evidence */
      var cp = get("cp", null); if (cp && cp.fresh && cp.fresh[k]) { cp.fresh[k] = 0; set("cp", cp); }
      addTime(lid, pending); curLec = lid;
    } else curLec = null;
    pending = 0;
    if (live && live.qs.indexOf(q) >= 0) {
      live.run.push(!!d.ok);
      var i = live.qs.indexOf(q), rest = live.qs.slice(i + 1), next = P.adapt(rest, live.run, level);
      if (next !== rest) Array.prototype.splice.apply(live.qs, [i + 1, rest.length].concat(next));
    }
  });
  document.addEventListener("sina:quizend", function (e) {
    var d = e.detail || {};
    if (d.lec !== "mix:plan-practice:smart" || !on()) return;
    var p = get("prac", null); if (p) { finish(p.l + ":practice", 1); try { localStorage.removeItem(key("prac")); } catch (err) {} }
    d.panel.insertAdjacentHTML("beforeend", '<p class="row"><a class="btn primary" href="#/planner">Back to the plan</a></p>');
  });

  /* ---------- estimated quiz time, for pacing only ---------- */
  var clock = P.timer(), pending = 0, curLec = null, lastTouch = 0;
  function addTime(lid, ms) {
    if (!lid || ms < 1) return;
    var all = get("min", {}); all[lid] = Math.round(((all[lid] || 0) + ms / 60000) * 1000) / 1000; set("min", all);
  }
  function tick() {
    if (!on() || !H()) return;
    var app = $("app"), cp = app && app.querySelector(".pl-cp"), bar = cp || (app && app.querySelector(".qbar")), fb = app && app.querySelector("#fb .rep-line");
    var ms = clock.tick(now(), !!bar && document.visibilityState === "visible");
    if (!bar) { pending = 0; curLec = null; return; }
    if (cp) addTime(cp.dataset.l, ms); else if (fb && curLec) addTime(curLec, ms); else if (!fb) pending += ms;
  }
  ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"].forEach(function (n) {
    window.addEventListener(n, function () { var t = now(); if (t - lastTouch > 1000) { tick(); clock.touch(t); lastTouch = t; } }, { passive: true, capture: true });
  });
  document.addEventListener("visibilitychange", tick);
  setInterval(tick, 5000);

  /* ---------- topics ---------- */
  function subjects() { return S.subjects.filter(function (s) { return (s.program || S.DEFAULT_PROGRAM) === H().program() && s.groups && s.groups.some(function (g) { return g.items.some(function (x) { return S.lectures[x.id]; }); }); }); }
  function mids() { return H().midterms().filter(function (m) { return m.date; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); }
  function dateMs(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 8).getTime(); }
  function settings() {
    var s = get("set", {}), all = subjects(), ids = all.map(function (x) { return x.id; }), sel = (s.subjects || []).filter(function (x) { return ids.indexOf(x) >= 0; });
    if (!sel.length) { var ms = {}; mids().forEach(function (m) { (m.subjects || [m.subject]).forEach(function (x) { ms[x] = 1; }); }); sel = ids.filter(function (x) { return ms[x]; }); }
    if (!sel.length && all.length) sel = [all[0].id];
    return { subjects: sel, daily: s.daily || 40 };
  }
  /* real past papers only, counted per lecture and scaled 0 to 1 inside the subject */
  var freqCache = null;
  function freq() {
    if (freqCache) return freqCache;
    var n = {}, max = {}; freqCache = {};
    (S.papers || []).forEach(function (p) {
      if (/practice|mock/i.test((p.year || "") + " " + p.id + " " + (p.title || ""))) return;
      (p.questions || (S.paperQs || {})[p.id] || []).forEach(function (q) { var l = (S.paperLec || {})[H().qKey(q)]; if (l && S.lectures[l]) n[l] = (n[l] || 0) + 1; });
    });
    Object.keys(n).forEach(function (l) { var s = S.lectures[l].subject; max[s] = Math.max(max[s] || 0, n[l]); });
    Object.keys(n).forEach(function (l) { freqCache[l] = n[l] / max[S.lectures[l].subject]; });
    return freqCache;
  }
  function areasOf(lid) { return (META.areas || {})[lid] || {}; }
  /* checkpoints use written questions only: pictures, 3D models and tables need the ordinary player */
  function qsOf(lid) {
    var A = areasOf(lid), by = {}, seen = {}, text = [], pic = [];
    Object.keys(A).forEach(function (a) { A[a].forEach(function (k) { by[k] = a; }); });
    (S.lectures[lid].mcqs || []).forEach(function (q) {
      var k = H().qKey(q); if (!q.options || q.options.length < 2 || seen[k]) return; seen[k] = 1;
      var x = { k: k, a: by[k] || null, ans: q.answers || [q.answer], fmt: P.format(q), q: q };
      (q.img || q.m3d || q.target || q.occ || q.flow || q.chart ? pic : text).push(x);
    });
    return { text: text, pic: pic };
  }
  /* results saved by an older version have no reasons: work out what can be known */
  function results() {
    return get("cps", []).map(function (c) {
      if (!c.why) { c.excluded = 0; c.blank = 0; c.why = [].concat(c.n < P.C.CP_SIZE ? ["bank"] : [], c.unseen < c.n ? ["seen"] : []); }
      return c;
    });
  }
  function build() {
    var st = settings(), ev = get("ev", []), seen = get("seen", {}), ex = get("ex", {}), cps = results(), min = get("min", {}), ms = mids(), list = [], other = [], by = {};
    ev.forEach(function (r) { (by[r.l] = by[r.l] || []).push(r); });
    subjects().filter(function (s) { return st.subjects.indexOf(s.id) >= 0; }).forEach(function (s) {
      var subMids = ms.filter(function (m) { return (m.subjects || [m.subject]).indexOf(s.id) >= 0; });
      s.groups.forEach(function (g) { g.items.forEach(function (it) {
        if (!S.lectures[it.id]) return;
        var q = qsOf(it.id); if (!q.text.length) return;
        var mid = null, conf = false;
        subMids.forEach(function (m) { if (!mid) m.groups.forEach(function (gr) { if (!mid && gr.items.indexOf(it.id) >= 0) { mid = m; conf = !(m.tbc || gr.tbc); } }); });
        var t = P.topic({ qs: q.text, areas: Object.keys(areasOf(it.id)), cps: cps.filter(function (c) { return c.l === it.id; }), recs: by[it.id] || [], seen: seen, explain: ex[it.id], now: now() });
        var x = { id: it.id, title: it.title, t: t, exam: mid, examDay: mid ? P.dayOf(dateMs(mid.date)) : null, scope: conf ? "confirmed" : "subject", core: (META.core || []).indexOf(it.id) >= 0,
          freq: freq()[it.id] || 0, prereq: (META.prereq || {})[it.id] || [], pool: P.drawCheckpoint(it.id, q.text, seen, now()).keys.length, min: min[it.id] || 0 };
        /* when the subject has an announced exam, only its lectures are scheduled */
        if (mid || !subMids.length) list.push(x); else other.push(x);
      }); });
    });
    var mod = get("mod", {}), td = today(), dirty = false;
    Object.keys(mod).forEach(function (id) { if (mod[id].day !== undefined && mod[id].day < td) { delete mod[id].day; dirty = true; } });
    if (dirty) set("mod", mod);
    return { list: list, other: other, exams: mine(ms, st), exam: mine(ms, st)[0] || null, set: st, plan: P.schedule(list, td, st.daily, mod) };
  }
  function mine(ms, st) { return ms.filter(function (m) { return (m.subjects || [m.subject]).some(function (x) { return st.subjects.indexOf(x) >= 0; }); }); }
  function modify(id, o) { var m = get("mod", {}); m[id] = Object.assign(m[id] || {}, o); set("mod", m); }
  /* a finished block leaves today's plan and may come back later */
  function finish(id, days) { var m = get("mod", {}); m[id] = { day: today() + days }; set("mod", m); }

  /* ---------- shared bits ---------- */
  function css() {
    if ($("pl-css")) return;
    var s = document.createElement("style"); s.id = "pl-css";
    s.textContent = ".pl-top{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;margin:.8rem 0 1rem}.pl-top p{margin:0;min-width:0;flex:1 1 16rem}.pl-card{border:1px solid var(--line-strong);border-radius:16px;padding:1.1rem 1.2rem;margin:1rem 0;background:var(--surface)}.pl-card h2{margin:.3rem 0}.pl-card p{margin:.4rem 0}" +
      ".pl-list{list-style:none;padding:0;margin:.4rem 0}.pl-list>li{border-top:1px solid var(--line);padding:.7rem 0}.pl-b{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.1rem 1rem}.pl-b>.pl-s{grid-column:1/-1}.pl-n{font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}" +
      ".pl-s{color:var(--muted);font-size:.88rem}.pl-kind{display:inline-block;font-size:.8rem;font-weight:700;border:1px solid var(--line-strong);border-radius:99px;padding:.1rem .6rem}.pl-kind.cp{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}.pl-acts{display:flex;flex-wrap:wrap;gap:.2rem 1.1rem}.pl-acts .linkbtn{min-height:32px}" +
      ".pl-note{border:1px solid var(--line-strong);border-radius:12px;padding:.7rem .9rem;margin:.8rem 0;background:var(--surface-2)}.pl-note p{margin:.25rem 0}" +
      ".pl-t summary{cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.1rem 1rem;padding:.3rem 0}.pl-t summary .pl-s{grid-column:1/-1}.pl-t dl{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:.3rem 1rem;margin:.5rem 0 1rem}.pl-t dt{color:var(--muted)}.pl-t dd{margin:0}" +
      ".pl-big{font-family:var(--serif);font-size:2rem;font-weight:600;margin:.3rem 0;font-variant-numeric:tabular-nums}.pl-ta{box-sizing:border-box;width:100%;font:inherit;padding:.6rem;margin:.5rem 0;background:var(--surface);color:var(--ink);border:1px solid var(--line-strong);border-radius:12px}.pl-set input[type=number]{width:5.5rem;font:inherit;padding:.3rem}.pl-set label{display:inline-flex;gap:.4rem;align-items:center;margin:.25rem 1rem .25rem 0}" +
      ".pl-cp fieldset{border:0;padding:0;margin:0;min-width:0}.pl-cp legend{padding:0}.pl-cp .opt{align-items:start}.pl-cp .opt input{margin:.28rem 0 0;width:1.1rem;height:1.1rem;accent-color:var(--accent)}.pl-cp .opt:has(input:checked){border-color:var(--accent);background:var(--accent-soft)}.pl-cp .opt:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:2px}" +
      ".pl-pos{display:flex;gap:1rem;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:.4rem;margin:.6rem 0 1rem;font-variant-numeric:tabular-nums}.pl-conf{margin:1rem 0;font-size:.9rem;color:var(--muted)}.pl-conf label{margin-left:.8rem;display:inline-flex;gap:.35rem;align-items:center;min-height:32px}.pl-ev{font-weight:700}" +
      "@media(prefers-reduced-motion:no-preference){.pl-said{animation:pl-in .25s ease-out}.pl-t details[open]>dl{animation:pl-in .2s ease-out}}@keyframes pl-in{from{transform:translateY(-4px)}to{transform:none}}" +
      "@media(max-width:480px){.pl-t dl{grid-template-columns:1fr}.pl-t dt{margin-top:.3rem}}";
    document.head.appendChild(s);
  }
  /* asks on the button itself: the first press explains, the second acts (browser dialogs are blocked in some frames) */
  function again(b, text) { if (b.dataset.sure) return true; b.dataset.sure = "1"; b.textContent = text; return false; }
  var TITLE = "Exam planner";
  function head(t, sub) { return '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / ' + (sub ? '<a href="#/planner">' + TITLE + "</a> / " + esc(sub) : TITLE) + "</p>" + (window.SinaLabs ? '<p class="pl-s">Only you can see this page.</p>' : "") + "<h1>" + t + "</h1>"; }
  function title(id) { return H().lectureTitle(id) || (S.lectures[id] || {}).title || id; }
  function dayName(d) { var n = d - today(); if (n <= 0) return "today"; if (n === 1) return "tomorrow"; var x = new Date(); x.setDate(x.getDate() + n); return x.toLocaleDateString("en-GB", n < 7 ? { weekday: "long" } : { weekday: "short", day: "numeric", month: "short" }); }
  function dateOf(t) { return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function count(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function pc(c) { return Math.round(100 * c.right / c.n); }
  var GRADE = { got: "Got it", partly: "Partly", missed: "Missed" };
  var WRITTEN = "Written questions only: figures, images and 3D models are not tested here.";
  function mapped(id) { return Object.keys(areasOf(id)).length > 0; }
  function areaNote(id) { return !mapped(id) ? "Area coverage unavailable for this lecture." : (META.areasChecked || []).indexOf(id) < 0 ? "Topic areas are a draft, not yet checked by a tutor." : ""; }
  /* every reason a result is limited, told apart */
  function whyLimited(c, bankN) {
    return c.why.map(function (w) {
      if (w === "bank") return "Small bank: this lecture has " + bankN + " written questions. Some are kept for practice, so the checkpoint has " + (c.n + c.excluded) + " instead of " + P.C.CP_SIZE + ".";
      if (w === "short") return "Short check: you chose " + (c.n + c.excluded) + " questions instead of a full checkpoint.";
      if (w === "excluded") return "Questions withdrawn: " + count(c.excluded, "question") + " became unavailable during the attempt and " + (c.excluded === 1 ? "is" : "are") + " not scored.";
      return "Previously seen questions: " + (c.n - c.unseen) + " of " + c.n + ".";
    });
  }
  function nextText(x) { var d = P.nextCheck(x.t, today(), x.examDay); return !x.t.last ? (x.pool ? "" : "no unseen questions left") : d === null ? "no further check before the exam" : x.pool ? "next check " + dayName(d) : "next check when new questions are free"; }
  function areaName(a) { return a.charAt(0).toLowerCase() + a.slice(1); }
  function areaText(a) { return /^[A-Z]{2}/.test(a) ? a : areaName(a); }
  function blockTitle(b) {
    return { checkpoint: (b.size ? "Short checkpoint" : "Checkpoint") + ": " + b.title, practice: "Review " + (b.area ? areaText(b.area) + ": " : "") + b.title, worked: "Worked answers: " + b.title, explain: "Explain from memory: " + b.title, prereq: "Refresh first: " + (b.pre ? title(b.pre) : b.title) }[b.kind];
  }
  function href(b) { return "#/planner/" + b.kind + "/" + (b.kind === "prereq" ? b.pre + "/" + b.l : b.l); }
  var KIND = { checkpoint: "Checkpoint", practice: "Practice", worked: "Worked answers", explain: "Explain it", prereq: "Refresher" };
  var START = { checkpoint: "Start checkpoint", practice: "Start practice", worked: "Read worked answers", explain: "Start explaining", prereq: "Start refresher" };
  function kindTag(k) { return '<span class="pl-kind' + (k === "checkpoint" ? " cp" : "") + '">' + KIND[k] + "</span>"; }
  function reason(b, x) {
    var c = x && x.t.last, a = b.area && c && c.areas[b.area];
    if (b.kind === "practice" && a) return a[0] + " of " + a[1] + " right on your last checkpoint";
    return b.why;
  }

  /* ---------- home ---------- */
  var said = null, editing = false;   /* a one-time message after a move, with its undo */
  function optIn() {
    H().setView(head(TITLE) + "<p>Plans what to study before your exam.</p><p><strong>Checkpoints</strong> measure what you know: no help, answers at the end. <strong>Practice</strong> teaches: answers after each question, and it never changes a checkpoint score.</p>" +
      "<p>You see your real results. The planner does not predict your exam mark.</p>" +
      '<p class="meta">Your answers stay on this device. No account is needed, and the planner gives no League points.</p><p class="row"><button class="btn primary" type="button" id="pl-on">Start the planner</button></p><p><a href="#/planner/reports">My reports</a></p></div>', TITLE);
    $("pl-on").onclick = function () { set("on", 1); route([]); };
  }
  function examLine(B) {
    var e = B.exam, d;
    if (!e) return "No exam is announced for your subjects. The plan covers the next 7 days and changes by itself when a date is announced.";
    d = P.dayOf(dateMs(e.date));
    return "<strong>" + esc(e.title) + "</strong>, " + (d - today() < 7 ? dayName(d) + ", " : "") + dateOf(dateMs(e.date)) + ". " + (e.tbc ? "Lectures not announced yet, so the whole scope is planned." : e.part ? "Some lectures are not announced yet." : "Lectures confirmed.") +
      (B.exams.length > 1 ? " Then " + B.exams.slice(1).map(function (m) { return esc(m.title) + ", " + dateOf(dateMs(m.date)); }).join("; ") + ". The nearest exam gets time first." : "");
  }
  function overText(b, daily) { return b.over ? '<div class="pl-note"><p><strong>' + b.min + " min, " + b.over + " over your " + daily + "-minute day.</strong></p></div>" : ""; }
  function shortSize(b, B) { var x = find(B, b.l), n = Math.max(5, Math.min(10, Math.floor(B.set.daily / 0.75))); return b.kind === "checkpoint" && !b.size && x && x.pool > n ? n : 0; }
  function find(B, id) { return B.list.concat(B.other).filter(function (x) { return x.id === id; })[0] || null; }
  function controls(b, B) {
    var n = shortSize(b, B);
    return '<span class="pl-acts">' + (n ? '<button class="linkbtn" type="button" data-plsize="' + esc(b.id) + '" data-n="' + n + '">Try a shorter check (' + n + " questions)</button>" : "") +
      (b.size ? '<button class="linkbtn" type="button" data-plfull="' + esc(b.id) + '">Use the full checkpoint</button>' : "") +
      (b.kind !== "checkpoint" && b.min > 5 ? '<button class="linkbtn" type="button" data-plshort="' + esc(b.id) + '" data-plmin="' + b.min + '">Shorten to ' + Math.max(5, Math.round(b.min / 2)) + " min</button>" : "") +
      '<button class="linkbtn" type="button" data-plmove="' + esc(b.id) + '">Reschedule to tomorrow</button></span>';
  }
  function blockRow(b, B) { return '<li><div class="pl-b"><a href="' + href(b) + '">' + esc(blockTitle(b)) + '</a><span class="pl-n">' + b.min + ' min</span><span class="pl-s">' + esc(cap(reason(b, find(B, b.l)))) + (b.over ? " · " + b.over + " min over your day" : "") + "</span></div>" + controls(b, B) + "</li>"; }
  function home() {
    var B = build(), td = today(), d0 = B.plan.days[0], cp = activeCp(), todays = d0 ? d0.blocks : [], next = todays[0], later = B.plan.days.slice(1).filter(function (d) { return d.blocks.length; });
    var h = head(TITLE) + '<div class="pl-top"><p>' + examLine(B) + '<br><span class="pl-s">' + B.set.daily + ' minutes a day</span></p><button class="btn" type="button" id="pl-edit" aria-expanded="' + editing + '" aria-controls="pl-set">Edit plan</button></div>' +
      '<section class="pl-card pl-set" id="pl-set"' + (editing ? "" : " hidden") + '><h2>Edit plan</h2><p><label>Minutes per day <input type="number" id="pl-d" min="10" max="480" step="5" value="' + B.set.daily + '"></label></p><p>' +
      subjects().map(function (s) { return '<label><input type="checkbox" data-sub="' + s.id + '"' + (B.set.subjects.indexOf(s.id) >= 0 ? " checked" : "") + "> " + esc(s.name) + "</label>"; }).join("") +
      '</p><p class="pl-s">Exams and their lectures come from Sina\'s midterm list. Days are shared by time left, confirmed lectures and your results.</p><p class="row"><button class="btn primary" type="button" id="pl-save">Save</button><button class="btn" type="button" id="pl-off">Turn off the planner</button><button class="btn" type="button" id="pl-del">Delete planner history</button></p></section>' +
      '<div role="status" id="pl-said">' + (said ? '<div class="pl-note pl-said"><p>' + esc(said.text) + ' <button class="linkbtn" type="button" id="pl-undo">Undo</button></p></div>' : "") + "</div>";
    h += "<h2>Today</h2>";
    if (cp) { var ek = P.eligible(cp, qsOf(cp.l).text); h += '<section class="pl-card"><p>' + kindTag("checkpoint") + '</p><h2>' + esc(title(cp.l)) + "</h2><p>" + P.answered(cp, ek) + " of " + ek.length + ' answered</p><p class="row"><a class="btn primary" href="#/planner/checkpoint/' + cp.l + '">Resume checkpoint</a><button class="btn" type="button" id="pl-disc">Discard attempt</button></p><p class="pl-s" id="pl-disc-t">Discarding gives no score. Questions you already viewed count as seen and stay out of checkpoints for 21 days.</p></section>'; }
    else if (next) h += '<section class="pl-card"><p>' + kindTag(next.kind) + '</p><h2>' + esc(blockTitle(next).replace(/^(Short c|C)heckpoint: /, "")) + "</h2><p>" + next.min + " min" + (next.size ? " · short check, " + next.size + " questions" : "") + " · " + esc(cap(reason(next, find(B, next.l)))) + "</p>" + overText(next, B.set.daily) + '<p class="row"><a class="btn primary" href="' + href(next) + '">' + START[next.kind] + "</a></p>" + controls(next, B) + "</section>";
    else {
      var dry = B.list.length && B.list.every(function (x) { return !x.pool; });
      h += '<section class="pl-card"><h2>' + (later.length ? "Finished for today" : dry ? "No unseen questions left" : "Nothing to plan") + "</h2><p>" +
        (later.length ? "Next: " + esc(blockTitle(later[0].blocks[0])) + ", " + dayName(later[0].day) + "." : dry ? "Every written question was seen in the last 21 days. You can still explain a lecture from memory or reread its summary." : B.list.length ? "No block fits before the exam. Open a lecture below to practise." : "Choose at least one subject with lectures in Edit plan.") + "</p></section>";
    }
    var rest = cp ? todays : todays.slice(1);
    if (rest.length) h += '<ul class="pl-list">' + rest.map(function (b) { return blockRow(b, B); }).join("") + "</ul>";
    if (B.list.length && B.list.every(function (x) { return !x.t.last; }) && !cp && next) h += '<p class="pl-s">A checkpoint measures what you know, without help. Practice teaches and never changes a checkpoint score. Start with one checkpoint per lecture.</p>';
    var lost = B.plan.deferred.filter(function (b) { return !b.late; }), wait = B.plan.deferred.filter(function (b) { return b.late; });
    h += "<h2>Upcoming</h2>" + (later.length ? "<details><summary>" + count(later.reduce(function (a, d) { return a + d.blocks.length; }, 0), "block") + " until " + dayName(later[later.length - 1].day) + "</summary>" + later.map(function (d) { return "<h3>" + cap(dayName(d.day)) + ' <span class="pl-s">' + d.blocks.reduce(function (a, b) { return a + b.min; }, 0) + " of " + B.set.daily + ' min</span></h3><ul class="pl-list">' + d.blocks.map(function (b) { return blockRow(b, B); }).join("") + "</ul>"; }).join("") + "</details>" : '<p class="pl-s">Nothing after today.</p>');
    if (lost.length) h += "<details><summary>" + count(lost.length, "block") + ' deferred: not enough time</summary><ul class="pl-list">' + lost.map(function (b) { return '<li><div class="pl-b"><a href="' + href(b) + '">' + esc(blockTitle(b)) + '</a><span class="pl-n">' + b.min + ' min</span><span class="pl-s">' + cap(b.reason) + ". " + (b.need > 0 ? "It would fit with " + b.need + " more minutes on one day." : b.need === null ? "It cannot fit before the exam any more." : "") + "</span></div>" + (b.moved ? '<span class="pl-acts"><button class="linkbtn" type="button" data-plback="' + esc(b.id) + '">Put back today</button></span>' : "") + "</li>"; }).join("") + "</ul></details>";
    if (wait.length) h += "<details><summary>" + wait.length + ' planned after this week</summary><ul class="pl-list">' + wait.map(function (b) { return '<li><div class="pl-b"><span>' + esc(blockTitle(b)) + '</span><span class="pl-n">' + dayName(b.from) + "</span></div></li>"; }).join("") + "</ul></details>";
    h += '<h2>Lecture evidence</h2><p class="pl-s">Study targets: at least 70%, aim for 80%. A score describes one checkpoint on one day.</p><div class="pl-t">' + B.list.map(rowHTML).join("") + "</div>";
    if (B.other.length) h += "<details><summary>" + count(B.other.length, "lecture") + ' not on an announced exam</summary><div class="pl-t">' + B.other.map(rowHTML).join("") + "</div></details>";
    var pend = window.SinaReports ? SinaReports.list().filter(function (r) { return r.state === "Pending send"; }).length : 0;
    H().setView(h + '<p><a href="#/planner/reports">My reports</a>' + (pend ? " (" + pend + " pending send)" : "") + '</p><p class="pl-s">Past papers taken in exam mode are not used. Ordinary quizzes count as practice only.</p></div>', TITLE);
    var undo = said; said = null;
    if (undo && $("pl-undo")) $("pl-undo").onclick = function () { set("mod", undo.mod); home(); };
    function each(sel, fn) { document.querySelectorAll("#app " + sel).forEach(function (b) { b.onclick = function () { fn(b); }; }); }
    function change(id, o, text) { var before = get("mod", {}); modify(id, o); said = { text: typeof text === "function" ? text() : text, mod: before }; home(); var u = $("pl-undo"); if (u) u.focus(); }
    function named(id) { var f = null; B.plan.days.forEach(function (d) { d.blocks.forEach(function (b) { if (b.id === id) f = b; }); }); return f || B.plan.deferred.filter(function (b) { return b.id === id; })[0]; }
    each("[data-plshort]", function (b) { var m = Math.max(5, Math.round(+b.dataset.plmin / 2)); change(b.dataset.plshort, { min: m }, "Shortened to " + m + " min."); });
    each("[data-plsize]", function (b) { change(b.dataset.plsize, { size: +b.dataset.n }, "Short check of " + b.dataset.n + " questions. The result will say it is a smaller sample."); });
    each("[data-plfull]", function (b) { change(b.dataset.plfull, { size: 0 }, "Back to the full checkpoint."); });
    each("[data-plback]", function (b) { change(b.dataset.plback, { day: td }, "Put back today."); });
    each("[data-plmove]", function (b) {
      var x = named(b.dataset.plmove), lastDay = x.examDay === null ? Infinity : x.examDay - 1;
      var from = td; B.plan.days.forEach(function (d) { if (d.blocks.indexOf(x) >= 0) from = d.day; });
      if (from + 1 > lastDay && !again(b, from + 1 === x.examDay ? "That is the exam day, so it would not be planned. Move anyway" : "That is after the exam, so it would not be planned. Move anyway")) return;
      change(x.id, { day: from + 1 }, function () {
        var at = null, late = null, P2 = build().plan; P2.days.forEach(function (d) { d.blocks.forEach(function (y) { if (y.id === x.id) at = d.day; }); }); P2.deferred.forEach(function (y) { if (y.id === x.id && y.late) late = y.from; });
        return blockTitle(x) + (at !== null ? " moved to " + dayName(at) + "." : late !== null ? " moved to " + dayName(late) + "." : " is no longer planned before the exam. Find it under deferred.");
      });
    });
    $("pl-edit").onclick = function () { editing = !editing; $("pl-set").hidden = !editing; this.setAttribute("aria-expanded", String(editing)); };
    $("pl-save").onclick = function () { var a = []; document.querySelectorAll("#app [data-sub]").forEach(function (c) { if (c.checked) a.push(c.dataset.sub); }); set("set", { daily: Math.max(10, Math.min(480, +$("pl-d").value || 40)), subjects: a }); editing = false; home(); };
    $("pl-off").onclick = function () { set("on", 0); route([]); };
    $("pl-del").onclick = function () { if (!again(this, "Delete everything: this cannot be undone")) return; ["ev", "seen", "min", "ex", "cp", "cps", "prac", "mod"].forEach(function (n) { try { localStorage.removeItem(key(n)); } catch (e) {} }); home(); };
    if ($("pl-disc")) $("pl-disc").onclick = function () { if (again(this, "Discard: no score is kept")) { discard(cp); home(); } };
  }
  function rowHTML(x) {
    var t = x.t, c = t.last, A = Object.keys(areasOf(x.id));
    var ev = c ? c.right + "/" + c.n + " · " + pc(c) + "%" : "Not tested", line = c ? [dateOf(c.done)].concat(c.limited ? ["Limited evidence"] : []).concat(t.untested.length ? ["Some areas untested"] : []) : [];
    var dl = [];
    if (c) dl.push(["Result", c.right + " of " + c.n + " correct on " + dateOf(c.done)]);
    if (c && c.limited) dl.push(["Why limited", whyLimited(c, t.bank).join(" ")]);
    dl.push(["Never tested", A.length ? (t.untested.length ? t.untested.join(", ") : "no area") : "Area coverage unavailable"]);
    dl.push(["Practice", count(t.practised, "answer") + (c ? " since this checkpoint" : "")]);
    if (t.explain) dl.push(["Explain it", GRADE[t.explain.g] + ", " + dateOf(t.explain.t) + " (your own grade)"]);
    if (c && c.sure[1]) dl.push(["Confidence", "sure on " + c.sure[1] + ", right on " + c.sure[0] + " of those"]);
    if (x.min >= 1) dl.push(["Quiz time", "about " + Math.round(x.min) + " min (estimate)"]);
    dl.push(["Written questions", t.bank + ", " + t.seen + " seen"]);
    if (t.stalled) dl.push(["Note", "Practice is not raising the score, so the plan changes the activity."]);
    if (A.length && areaNote(x.id)) dl.push(["Areas", areaNote(x.id)]);
    return '<details><summary><span>' + esc(x.title) + '</span><span class="pl-n' + (c ? " pl-ev" : "") + '">' + ev + '</span><span class="pl-s">' + esc(line.concat(nextText(x) || []).join(" · ")) + "</span></summary><dl>" +
      dl.map(function (y) { return "<dt>" + y[0] + "</dt><dd>" + esc(y[1]) + "</dd>"; }).join("") + '</dl><p class="row">' + (c ? '<a class="btn" href="#/planner/result/' + x.id + '">See result</a>' : "") + '<a class="btn" href="#/planner/checkpoint/' + x.id + '">Checkpoint</a><a class="btn" href="#/planner/practice/' + x.id + '">Practice</a><a class="btn" href="#/planner/explain/' + x.id + '">Explain it</a></p></details>';
  }
  function one(lid) { return find(build(), lid); }
  function gone() { H().setView(head(TITLE) + '<p class="empty-note">This lecture is not in your planner.</p><p><a class="btn" href="#/planner">Back to the plan</a></p></div>', TITLE); }

  /* ---------- checkpoint ---------- */
  function activeCp() { var cp = get("cp", null); return cp && S.lectures[cp.l] && cp.fresh && cp.viewed ? cp : null; }   /* an attempt saved by an older version cannot be scored correctly: it is ignored */
  function dropCp() { try { localStorage.removeItem(key("cp")); } catch (e) {} }
  /* viewed questions are no longer unseen, even without a score */
  function discard(cp) { var seen = get("seen", {}), t = now(); (cp.viewed || []).forEach(function (k) { P.see(seen, k, familyOf(cp.l, k), t); }); set("seen", seen); dropCp(); }
  function checkpoint(lid) {
    var cp = activeCp(), x = one(lid); if (!x) return gone();
    var q = qsOf(lid).text;
    if (cp && cp.l !== lid) {
      var ek = P.eligible(cp, qsOf(cp.l).text);
      H().setView(head("You have an open checkpoint", "Checkpoint") + "<p>" + esc(title(cp.l)) + ": " + P.answered(cp, ek) + " of " + ek.length + " answered. Only one checkpoint can be open at a time.</p>" +
        '<p class="row"><a class="btn primary" href="#/planner/checkpoint/' + cp.l + '">Resume checkpoint</a><button class="btn" type="button" id="cp-d">Discard attempt</button></p><p class="pl-s">Discarding gives no score. Questions you already viewed count as seen and stay out of checkpoints for 21 days.</p></div>', TITLE);
      $("cp-d").onclick = function () { if (again(this, "Discard: no score is kept")) { discard(cp); checkpoint(lid); } }; return;
    }
    if (cp) return player(cp, q);
    var m = get("mod", {})[lid + ":checkpoint"], draft = P.drawCheckpoint(lid, q, get("seen", {}), now(), m && m.size || 0), n = draft.keys.length, old = draft.keys.filter(function (k) { return !draft.fresh[k]; }).length;
    if (!n) { H().setView(head(esc(title(lid)), "Checkpoint") + '<p class="empty-note">Every written question was seen in the last 21 days, so a new checkpoint would not be independent.</p><p class="row"><a class="btn primary" href="#/planner/explain/' + lid + '">Explain it from memory</a><a class="btn" href="#/planner">Back to the plan</a></p></div>', TITLE); return; }
    var why = whyLimited({ n: n, excluded: 0, unseen: n - old, why: [].concat(draft.short ? ["short"] : n < P.C.CP_SIZE ? ["bank"] : [], old ? ["seen"] : []) }, q.length);
    H().setView(head(esc(title(lid)), "Checkpoint") + "<p>" + kindTag("checkpoint") + " " + count(n, "question") + ", about " + P.minutesFor(n) + " min</p>" +
      "<ul><li>Work without notes. Answers come after you submit.</li><li>The questions are fixed now, whatever you practise.</li><li>You can leave and resume at the same question.</li><li>" + WRITTEN + "</li></ul>" +
      (why.length ? '<div class="pl-note"><p><strong>Limited evidence</strong></p>' + why.map(function (w) { return "<p>" + w + "</p>"; }).join("") + "</div>" : "") +
      (areaNote(lid) ? '<p class="pl-s">' + areaNote(lid) + "</p>" : "") + '<p class="row"><button class="btn primary" type="button" id="pl-go">Start checkpoint</button><a class="btn" href="#/planner">Back to the plan</a></p></div>', TITLE);
    $("pl-go").onclick = function () { set("cp", draft); player(draft, q); };
  }
  function lostCp(cp) {
    H().setView(head(esc(title(cp.l)), "Checkpoint") + '<p class="empty-note">Every question of this checkpoint has become unavailable, so there is nothing to score. Nothing is recorded against you.</p><p class="row"><button class="btn primary" type="button" id="cp-r">Start a new checkpoint</button><a class="btn" href="#/planner" id="cp-b">Back to the plan</a></p></div>', TITLE);
    $("cp-r").onclick = function () { discard(cp); checkpoint(cp.l); };
  }
  function player(cp, qs) {
    var by = {}; qs.forEach(function (q) { by[q.k] = q; });
    var keys = P.eligible(cp, qs), gone = cp.keys.length - keys.length, i = keys.indexOf(cp.at); if (i < 0) i = 0;
    if (!keys.length) return lostCp(cp);
    function save() { set("cp", cp); }
    H().setView(head(esc(title(cp.l)), "Checkpoint") + '<div class="pl-cp" data-l="' + cp.l + '"><p>' + kindTag("checkpoint") + "</p>" + (gone ? '<div class="pl-note"><p>' + count(gone, "question") + " became unavailable and will not be scored.</p></div>" : "") + '<div class="pl-pos"><strong id="cp-pos"></strong><span class="pl-s" id="cp-w" role="status"></span></div><div id="cp-q"></div>' +
      '<p class="row"><button class="btn" type="button" id="cp-p">Previous</button><button class="btn" type="button" id="cp-n">Next</button><button class="btn" type="button" id="cp-s">Submit</button></p><p><a href="#/planner">Leave and continue later</a></p></div></div>', "Checkpoint");
    function left() { return keys.length - P.answered(cp, keys); }
    function tally() { $("cp-w").textContent = (keys.length - left()) + " of " + keys.length + " answered"; }
    function draw(focus) {
      var k = keys[i], x = by[k], q = x.q, a = cp.ans[k] || [], c = cp.conf[k], type = x.fmt === "single" ? "radio" : "checkbox";
      cp.at = k; if (cp.viewed.indexOf(k) < 0) cp.viewed.push(k); save();
      $("cp-pos").textContent = "Question " + (i + 1) + " of " + keys.length; tally();
      $("cp-q").innerHTML = '<fieldset><legend><span class="qtext" id="cp-t" tabindex="-1">' + esc(q.q) + '</span></legend><p><strong>' + (x.fmt === "single" ? "Choose one answer" : "Select all that apply") + "</strong></p>" +
        q.options.map(function (o, n) { return '<label class="opt"><input type="' + type + '" name="cp-o" value="' + n + '"' + (a.indexOf(n) >= 0 ? " checked" : "") + "><span>" + esc(o) + "</span></label>"; }).join("") + "</fieldset>" +
        (type === "radio" ? '<p><button class="linkbtn" type="button" id="cp-c">Clear answer</button></p>' : "") +
        '<div class="pl-conf" role="group" aria-label="How sure are you? Optional">How sure? Optional, not scored.<label><input type="radio" name="cp-cf" value="1"' + (c === 1 ? " checked" : "") + '> Sure</label><label><input type="radio" name="cp-cf" value="0"' + (c === 0 ? " checked" : "") + "> Not sure</label></div>";
      document.querySelectorAll("#cp-q [name=cp-o]").forEach(function (b) { b.onchange = function () { var v = []; document.querySelectorAll("#cp-q [name=cp-o]").forEach(function (z) { if (z.checked) v.push(+z.value); }); if (v.length) cp.ans[k] = v; else delete cp.ans[k]; save(); tally(); }; });
      document.querySelectorAll("#cp-q [name=cp-cf]").forEach(function (b) { b.onchange = function () { cp.conf[k] = +b.value; save(); }; });
      if ($("cp-c")) $("cp-c").onclick = function () { delete cp.ans[k]; save(); draw(true); };
      $("cp-p").disabled = !i; $("cp-n").disabled = i + 1 >= keys.length; $("cp-n").classList.toggle("primary", i + 1 < keys.length); $("cp-s").classList.toggle("primary", i + 1 >= keys.length);
      delete $("cp-s").dataset.sure; $("cp-s").textContent = "Submit";
      if (focus) $("cp-t").focus({ preventScroll: true });
    }
    $("cp-p").onclick = function () { if (i) { i--; draw(true); } };
    $("cp-n").onclick = function () { if (i + 1 < keys.length) { i++; draw(true); } };
    $("cp-s").onclick = function () { var ek = P.eligible(cp, qsOf(cp.l).text), l = ek.length - P.answered(cp, ek); if (l && !again(this, "Submit with " + l + " blank")) { $("cp-w").textContent = count(l, "question") + " not answered: counted as missed."; return; } submit(cp); };
    draw(false);
  }
  function submit(cp) {
    tick();
    /* the bank is read again: a question may have been withdrawn or reported since the page opened */
    var cur = get("cp", cp), t = now(), r = P.scoreCheckpoint(cur, qsOf(cp.l).text, t), seen = get("seen", {}), cps = get("cps", []);
    if (!r) return lostCp(cur);
    r.ans = cur.ans; r.keys = cur.keys;
    cur.keys.forEach(function (k) { P.see(seen, k, familyOf(cur.l, k), t); });
    /* full answers are kept for the latest checkpoint of a lecture only */
    cps.forEach(function (c) { if (c.l === r.l) { delete c.ans; delete c.keys; } });
    cps.push(r);
    if (!set("cps", cps)) return;
    set("seen", seen); var m = get("mod", {}); Object.keys(m).forEach(function (id) { if (id.indexOf(cur.l + ":") === 0) delete m[id]; }); set("mod", m);
    dropCp(); try { localStorage.removeItem(key("prac")); } catch (e) {}
    location.hash = "#/planner/result/" + cur.l;
  }
  function result(lid) {
    var x = one(lid); if (!x || !x.t.last) return gone();
    var c = x.t.last, qs = {}, act = P.blocks([x], today()).filter(function (b) { return b.kind !== "checkpoint"; })[0], A = Object.keys(c.areas), nt = nextText(x);
    qsOf(lid).text.forEach(function (q) { qs[q.k] = q; });
    var list = function (f) { return (c.keys || []).filter(function (k) { return qs[k] && f(k); }); }, miss = list(function (k) { return c.missed.indexOf(k) >= 0; }), ok = list(function (k) { return c.missed.indexOf(k) < 0; });
    var h = head(esc(title(lid)), "Result") + "<p>" + kindTag("checkpoint") + " " + dateOf(c.done) + '</p><p class="pl-big">' + c.right + " of " + c.n + " correct</p><p>" + pc(c) + "%" + (pc(c) >= 80 ? ", at the 80% study target" : pc(c) >= 70 ? ", above the 70% study target" : ", under the 70% study target") + ". " + cap(nt) + "." + (c.blank ? " " + count(c.blank, "blank") + " counted as missed." : "") + "</p>";
    h += act ? '<section class="pl-card"><h2>' + esc(blockTitle(act)) + "</h2><p>" + act.min + " min · " + esc(cap(reason(act, x))) + '</p><p class="row"><a class="btn primary" href="' + href(act) + '">' + START[act.kind] + "</a></p></section>" : '<p class="row"><a class="btn primary" href="#/planner">Back to the plan</a></p>';
    if (c.limited) h += '<div class="pl-note"><p><strong>Limited evidence</strong></p>' + whyLimited(c, x.t.bank).map(function (w) { return "<p>" + w + "</p>"; }).join("") + "</div>";
    if (A.length) h += '<h2>Tested in this checkpoint</h2><ul class="pl-list">' + A.map(function (a) { return '<li><div class="pl-b"><span>' + esc(a) + '</span><span class="pl-n">' + c.areas[a][0] + " of " + c.areas[a][1] + "</span></div></li>"; }).join("") + "</ul>";
    if (mapped(lid)) h += "<h2>Never tested</h2><p>" + (x.t.untested.length ? esc(x.t.untested.join(", ")) : "Every listed area has been tested at least once.") + "</p>";
    if (areaNote(lid)) h += '<p class="pl-s">' + areaNote(lid) + "</p>";
    if (c.keys) h += "<h2>Questions and answers</h2>" + (miss.length ? "<details><summary>" + count(miss.length, "missed question") + "</summary>" + miss.map(function (k) { return answerHTML(qs[k], c.ans[k] || [], true); }).join("") + "</details>" : "") + (ok.length ? "<details><summary>" + count(ok.length, "correct answer") + "</summary>" + ok.map(function (k) { return answerHTML(qs[k], c.ans[k] || [], true); }).join("") + "</details>" : "") +
      (c.excluded ? '<p class="pl-s">' + count(c.excluded, "question") + " withdrawn during the attempt: left out of the score, the areas and this list.</p>" : "");
    h += '<p class="pl-s">' + WRITTEN + ' "Unseen" means not answered on this device since you turned the planner on. Answers on other devices or in exam-mode papers are not known.</p>';
    H().setView(h + "</div>", "Result");
    document.querySelectorAll("#app [data-rep]").forEach(function (b) { b.onclick = function () { H().reportMistake(qs[b.dataset.rep].q, lid); }; });
  }
  function answerHTML(x, a, rep) {
    var q = x.q;
    return '<div class="rev-item"><p class="qtext">' + esc(q.q) + "</p>" + (a.length ? "" : '<p class="pl-s">You left this blank.</p>') + q.options.map(function (o, n) {
      var r = x.ans.indexOf(n) >= 0, p = a.indexOf(n) >= 0, tag = r && p ? "✓ Right, your answer" : r ? "✓ Right answer" : p ? "✕ Your answer" : "";
      return '<div class="opt static' + (r ? " correct" : p ? " wrong" : "") + '"><span class="letter">' + "ABCDEFGH"[n] + "</span><span>" + esc(o) + "</span>" + (tag ? '<span class="pl-s">' + tag + "</span>" : "") + ((q.notes || [])[n] ? '<span class="onote">' + esc(q.notes[n]) + "</span>" : "") + "</div>";
    }).join("") + (q.why ? "<p>" + esc(q.why) + "</p>" : "") + (rep ? '<p><button class="linkbtn" type="button" data-rep="' + x.k + '">Report a mistake in this question</button></p>' : "") + "</div>";
  }

  /* ---------- practice ---------- */
  var live = null, ANG = { recall: 0, "recall-image": 0, relationship: 1, integration: 1, application: 2, "clinical-reasoning": 2 };
  function level(q) { var d = window.SINA_SMART && SINA_SMART[q._lid], k = q._k, df = d && d.difficulty && d.difficulty[k], m = d && d.meta && d.meta[k]; return df ? { easy: 0, medium: 1, hard: 2 }[df] : m ? ANG[m.a] || 0 : 0; }
  function loadSmart(id, cb) {
    var over = false; function done() { if (!over) { over = true; cb(); } }
    if (window.SINA_SMART && SINA_SMART[id]) return done();
    setTimeout(done, 4000);   /* offline or slow: practice still starts, without difficulty steps */
    var s = document.createElement("script"); s.src = "js/data/smart/" + id + ".js"; s.onload = s.onerror = done; document.head.appendChild(s);
  }
  function practice(lid) {
    var x = one(lid); if (!x) return gone();
    var here = location.hash;
    loadSmart(lid, function () {
      if (location.hash !== here) return;
      var Q = qsOf(lid), by = {}, seen = get("seen", {}), p = get("prac", null), m = get("mod", {})[lid + ":practice"], n = Math.max(5, (m && m.min) || P.C.MINUTES.practice);
      Q.text.concat(Q.pic).forEach(function (q) { by[q.k] = q; });
      /* after a refresh the same set continues with what is left */
      var keys = p && p.l === lid && now() - p.t < DAY ? p.keys.filter(function (k) { return by[k] && !(seen[k] >= p.t); }) : [];
      if (!keys.length) {
        var pickd = P.practiceSet(Q.text, seen, now(), n, x.t.weak), more = Q.pic.filter(function (q) { return seen[q.k] === undefined; }).slice(0, Math.max(0, n - pickd.length));
        keys = pickd.concat(more).map(function (q) { return q.k; });
        if (keys.length) set("prac", { l: lid, t: now(), keys: keys });
      }
      if (!keys.length) { H().setView(head(esc(title(lid)), "Practice") + '<p class="empty-note">No unseen practice question is left. The checkpoint questions are kept aside on purpose.</p><p class="row"><a class="btn primary" href="#/planner/explain/' + lid + '">Explain it instead</a></p></div>', TITLE); return; }
      var L = S.lectures[lid], qs = keys.map(function (k) { var c = H().shuffleQ(by[k].q), o = {}; for (var y in c) o[y] = c[y]; o._k = k; o._lid = lid; o._fmt = by[k].fmt; o._fig = L.visual && L.visual.figure; if (by[k].a) o._from = by[k].a; return o; });
      H().setView(head(esc(title(lid)), "Practice") + "<p>" + kindTag("practice") + ' Answers are shown after each question. Practice does not change your checkpoint score.</p><div id="plq"></div></div>', "Practice");
      live = { qs: qs, run: [] };
      H().questionsPanel($("plq"), { id: "mix:plan-practice:smart", _title: TITLE, mcqs: qs });
    });
  }
  /* missed checkpoint questions with their explanations, read before any retest */
  function worked(lid) {
    var x = one(lid); if (!x || !x.t.last) return gone();
    var qs = qsOf(lid).text, c = x.t.last, miss = qs.filter(function (q) { return c.missed.indexOf(q.k) >= 0; });
    H().setView(head(esc(title(lid)), "Worked answers") + "<p>" + kindTag("worked") + " Read each answer, then say why the right option is right before moving on.</p>" + miss.map(function (q) { return answerHTML(q, (c.ans || {})[q.k] || []); }).join("") +
      '<p class="row"><button class="btn primary" type="button" id="pl-done">Done</button></p></div>', TITLE);
    $("pl-done").onclick = function () { finish(lid + ":worked", 2); location.hash = "#/planner"; };
  }
  function explain(lid, after) {
    var L = S.lectures[lid]; if (!L) return gone();
    H().setView(head(esc(title(lid)), after ? "Refresher" : "Explain it") + "<p>" + kindTag(after ? "prereq" : "explain") + ' No notes: say it aloud or write it. What you write is not saved.</p><ol><li>What is it?</li><li>What does it do?</li><li>How does it work?</li></ol>' +
      '<label for="pl-ta">Your explanation (optional)</label><textarea class="pl-ta" id="pl-ta" rows="5"></textarea><p class="row"><button class="btn primary" type="button" id="pl-show">Compare with the key points</button></p><div id="pl-sum" hidden><h2>Key points</h2><ul>' +
      (L.exam || []).slice(0, 12).map(function (y) { return "<li>" + y + "</li>"; }).join("") + '</ul><p><a href="#/lecture/' + lid + '/summary" target="_blank" rel="noopener">Open the full summary</a></p><p>How did it go? This is your own check and is shown on its own, not added to a score.</p><p class="row">' +
      Object.keys(GRADE).map(function (g) { return '<button class="btn" type="button" data-g="' + g + '">' + GRADE[g] + "</button>"; }).join("") + "</p></div></div>", TITLE);
    $("pl-show").onclick = function () { this.hidden = true; $("pl-sum").hidden = false; };
    document.querySelectorAll("#app [data-g]").forEach(function (b) { b.onclick = function () { var e = get("ex", {}); e[lid] = { g: b.dataset.g, t: now() }; set("ex", e); finish(after ? after + ":prereq" : lid + ":explain", 2); location.hash = "#/planner"; }; });
  }

  /* ---------- my reports (also without the planner) ---------- */
  function reports() {
    var l = SinaReports.list().sort(function (a, b) { return b.t - a.t; });
    var help = { "Pending send": "Not sent yet. The question stays visible.", "Sent": "Waiting for a decision. Hidden on this device for 14 days at most.", "Resolved": "Dealt with. The question is shown again unless it was withdrawn." };
    H().setView(head("My reports", "My reports") + (l.length ? '<ul class="pl-list">' + l.map(function (r) {
      return "<li><strong>" + r.state + '</strong> <span class="pl-s">' + dateOf(r.t) + " · " + help[r.state] + "</span><br>" + esc(r.q) + (r.note ? '<br><span class="pl-s">' + esc(r.note) + "</span>" : "") + (r.pic && r.state === "Pending send" ? '<br><strong>Your picture was not kept.</strong> Retry sends the text only.' : "") +
        (r.state === "Pending send" ? '<p class="row"><button class="btn primary" type="button" data-retry="' + r.k + '">Retry</button><button class="btn" type="button" data-drop="' + r.k + '">Discard</button></p>' : "") + "</li>";
    }).join("") + "</ul>" + (l.some(function (r) { return r.state === "Resolved"; }) ? '<p class="row"><button class="btn" type="button" id="pl-clr">Clear resolved reports</button></p>' : "") : "<p>You have not reported any question on this device.</p>") + '<p class="pl-s">Pictures are not kept when a send fails. To add one again, open the question and report it again: that replaces the pending report.</p></div>', "My reports");
    document.querySelectorAll("#app [data-retry]").forEach(function (b) { b.onclick = function () { b.disabled = true; b.textContent = "Sending…"; SinaReports.retry(b.dataset.retry).then(function (r) { if (r !== "sent") H().toast("Still not sent. Try again later.", 3500); reports(); }); }; });
    document.querySelectorAll("#app [data-drop]").forEach(function (b) { b.onclick = function () { SinaReports.discard(b.dataset.drop); reports(); }; });
    if ($("pl-clr")) $("pl-clr").onclick = function () { SinaReports.clearResolved(); reports(); };
  }
  function route(p) {
    if (!H()) { setTimeout(function () { route(p); }, 0); return; }   /* a page opened directly on #/planner routes before the app has finished starting */
    css(); live = null; bank = {};
    if (p[0] === "reports") return reports();
    if (!on()) return optIn();
    var f = { checkpoint: checkpoint, result: result, practice: practice, worked: worked, explain: explain, prereq: explain }[p[0]];
    return f ? f(p[1], p[0] === "prereq" ? p[2] : null) : home();
  }
  window.SinaPlanner = { route: route, on: on, _debug: { build: build, get: get, set: set, qsOf: qsOf } };
})();
