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
  function on() { return get("on", 0) === 1; }
  function now() { return Date.now(); }
  function today() { return P.dayOf(now()); }
  function $(id) { return document.getElementById(id); }

  /* ---------- recording (practice and ordinary quizzes) ---------- */
  function lecOf(id) { id = String(id || ""); var m = /^mix:([^:+]+):/.exec(id); if (m) return m[1]; return /^(mix:|mistakes|weak|paper)/.test(id) ? null : id; }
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
      var cp = get("cp", null); if (cp && cp.keys.indexOf(k) >= 0 && (cp.tainted || []).indexOf(k) < 0) { cp.tainted = (cp.tainted || []).concat(k); cp.unseen = Math.max(0, cp.unseen - 1); set("cp", cp); }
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
      var x = { k: k, a: by[k] || null, ans: q.answers || [q.answer], q: q };
      (q.img || q.m3d || q.target || q.occ || q.flow || q.chart ? pic : text).push(x);
    });
    return { text: text, pic: pic };
  }
  function build() {
    var st = settings(), ev = get("ev", []), seen = get("seen", {}), ex = get("ex", {}), cps = get("cps", []), min = get("min", {}), ms = mids(), list = [], other = [], by = {};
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
    return { list: list, other: other, exam: ms.filter(function (m) { return (m.subjects || [m.subject]).some(function (x) { return st.subjects.indexOf(x) >= 0; }); })[0] || null, set: st, plan: P.schedule(list, td, st.daily, mod) };
  }
  function modify(id, o) { var m = get("mod", {}); m[id] = Object.assign(m[id] || {}, o); set("mod", m); }
  /* a finished block leaves today's plan and may come back later */
  function finish(id, days) { var m = get("mod", {}); m[id] = { day: today() + days }; set("mod", m); }

  /* ---------- shared bits ---------- */
  function css() {
    if ($("pl-css")) return;
    var s = document.createElement("style"); s.id = "pl-css";
    s.textContent = ".pl-next{border:1px solid var(--line-strong);border-radius:12px;padding:1rem 1.1rem;margin:1rem 0;background:var(--surface)}.pl-next h2{margin:0 0 .3rem}.pl-next p{margin:.35rem 0}.pl-list{list-style:none;padding:0;margin:.5rem 0}.pl-list>li{border-top:1px solid var(--line);padding:.6rem 0}" +
      ".pl-s{color:var(--muted);font-size:.85rem}.pl-kind{display:inline-block;font-size:.8rem;font-weight:700;border:1px solid var(--line-strong);border-radius:99px;padding:.1rem .6rem;margin-right:.5rem}.pl-kind.cp{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}" +
      ".pl-t summary{cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:.2rem 1rem;padding:.7rem 0;border-top:1px solid var(--line)}.pl-t summary .pl-s{grid-column:1/-1}.pl-t dl{display:grid;grid-template-columns:max-content 1fr;gap:.3rem 1rem;margin:.2rem 0 1rem}.pl-t dt{color:var(--muted)}.pl-t dd{margin:0}" +
      ".pl-big{font-size:1.6rem;font-weight:700;margin:.5rem 0}.pl-ta{box-sizing:border-box;width:100%;font:inherit;padding:.6rem;margin:.5rem 0;background:var(--surface);color:var(--ink);border:1px solid var(--line-strong);border-radius:8px}.pl-set input[type=number]{width:5.5rem;font:inherit;padding:.3rem}.pl-set label{display:inline-flex;gap:.4rem;align-items:center;margin:.25rem 1rem .25rem 0}" +
      ".pl-cp .opt[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft)}.pl-conf button[aria-pressed=true]{border-color:var(--accent);background:var(--accent-soft)}.pl-conf{margin:.8rem 0}";
    document.head.appendChild(s);
  }
  /* asks on the button itself: the first press explains, the second acts (browser dialogs are blocked in some frames) */
  function again(b, text) { if (b.dataset.sure) return true; b.dataset.sure = "1"; b.textContent = text; return false; }
  var TITLE = "Exam planner";
  function head(t, sub) { return '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / ' + (sub ? '<a href="#/planner">' + TITLE + "</a> / " + esc(sub) : TITLE) + "</p><h1>" + t + "</h1>"; }
  function title(id) { return H().lectureTitle(id) || (S.lectures[id] || {}).title || id; }
  function dayName(d) { var n = d - today(); if (n <= 0) return "today"; if (n === 1) return "tomorrow"; var x = new Date(); x.setDate(x.getDate() + n); return x.toLocaleDateString("en-GB", n < 7 ? { weekday: "long" } : { weekday: "short", day: "numeric", month: "short" }); }
  function dateOf(t) { return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pc(c) { return Math.round(100 * c.right / c.n); }
  var GRADE = { got: "Got it", partly: "Partly", missed: "Missed" };
  function untestedText(t) { return t.untested.length ? t.untested.join(", ") + " still untested" : ""; }
  function areaNote(id) { return Object.keys(areasOf(id)).length && (META.areasChecked || []).indexOf(id) < 0 ? "Topic areas are a draft, not yet checked by a tutor." : ""; }
  function scoreLine(x, c) {
    var b = [c.right + "/" + c.n + " correct", pc(c) + "%"], u = untestedText(x.t), nc = P.nextCheck(x.t, today(), x.examDay);
    if (c.limited) b.push("Limited evidence"); if (u) b.push(u);
    b.push(nc === null ? "no further check before the exam" : x.pool ? "next check " + dayName(nc) : "no unseen questions left for now");
    return b.join(" · ");
  }
  function blockTitle(b) {
    var a = b.area ? b.area.toLowerCase().replace(/^gfr/, "GFR").replace(/^adh/, "ADH") + ", " + b.title : b.title;
    return { checkpoint: "Checkpoint: " + b.title, practice: "Review " + a, worked: "Worked answers: " + a, explain: "Explain from memory: " + b.title, prereq: "Refresh first: " + (b.pre ? title(b.pre) : b.title) }[b.kind];
  }
  function href(b) { return "#/planner/" + b.kind + "/" + (b.kind === "prereq" ? b.pre + "/" + b.l : b.l); }
  function kindTag(k) { return '<span class="pl-kind' + (k === "checkpoint" ? " cp" : "") + '">' + { checkpoint: "Checkpoint", practice: "Practice", worked: "Worked answers", explain: "Explain it", prereq: "Refresher" }[k] + "</span>"; }

  /* ---------- home ---------- */
  function optIn() {
    H().setView(head(TITLE) + "<p>Plans what to study before your exam, from short checkpoints you take without help.</p>" +
      "<p>It shows your real results: the score, the date, what was tested and what was not. It does not predict your exam mark.</p>" +
      '<p class="meta">Your answers stay on this device. No account is needed, and the planner gives no League points.</p><p class="row"><button class="btn primary" type="button" id="pl-on">Start the planner</button></p><p><a href="#/planner/reports">My reports</a></p></div>', TITLE);
    $("pl-on").onclick = function () { set("on", 1); route([]); };
  }
  function controls(b) {
    return '<span class="row" style="margin-top:.3rem">' + (b.kind !== "checkpoint" && b.min > 5 ? '<button class="linkbtn" type="button" data-plshort="' + esc(b.id) + '" data-plmin="' + b.min + '">Shorten</button>' : "") +
      '<button class="linkbtn" type="button" data-plmove="' + esc(b.id) + '">Move to tomorrow</button></span>';
  }
  function home() {
    var B = build(), td = today(), d0 = B.plan.days[0], next = d0 && d0.blocks[0], active = get("cp", null), nextDay = null;
    if (!next) B.plan.days.forEach(function (d) { if (!nextDay && d.blocks.length) nextDay = d; });
    var h = head(TITLE) + '<p class="meta">' + (B.exam ? esc(B.exam.title) + ": " + (P.dayOf(dateMs(B.exam.date)) - td < 7 ? dayName(P.dayOf(dateMs(B.exam.date))) + ", " : "") + dateOf(dateMs(B.exam.date)) + "." + (B.exam.tbc || B.exam.part ? " The lectures are not fully announced yet." : "") : "No exam date is announced for your subjects.") + "</p>";
    if (active && S.lectures[active.l]) h += '<section class="pl-next"><h2>Checkpoint in progress</h2><p>' + esc(title(active.l)) + ", " + Object.keys(active.ans).length + " of " + active.keys.length + ' answered.</p><p class="row"><a class="btn primary" href="#/planner/checkpoint/' + active.l + '">Resume</a></p></section>';
    else if (next) h += '<section class="pl-next"><h2>' + esc(blockTitle(next)) + "</h2><p>" + kindTag(next.kind) + next.min + " min · " + esc(next.why) + '</p><p class="row"><a class="btn primary" href="' + href(next) + '">Start</a></p>' + controls(next) + "</section>";
    else h += '<section class="pl-next"><h2>Nothing left for today</h2><p>' + (nextDay ? "Next: " + esc(blockTitle(nextDay.blocks[0])) + ", " + dayName(nextDay.day) + "." : "No block is planned before the exam.") + "</p></section>";
    var later = "";
    B.plan.days.forEach(function (d, i) {
      var bl = i === 0 && !active ? d.blocks.slice(1) : d.blocks; if (!bl.length) return;
      later += "<h3>" + cap(dayName(d.day)) + ' <span class="pl-s">' + bl.reduce(function (a, b) { return a + b.min; }, 0) + ' min</span></h3><ul class="pl-list">' + bl.map(function (b) { return '<li><a href="' + href(b) + '">' + esc(blockTitle(b)) + '</a> <span class="pl-s">' + b.min + " min · " + esc(b.why) + "</span>" + controls(b) + "</li>"; }).join("") + "</ul>";
    });
    if (later) h += "<h2>Then</h2>" + later;
    var lost = B.plan.deferred.filter(function (b) { return !b.late; }), wait = B.plan.deferred.filter(function (b) { return b.late; });
    if (lost.length) h += "<details><summary>" + lost.length + " block" + (lost.length > 1 ? "s" : "") + ' deferred: not enough time</summary><ul class="pl-list">' + lost.map(function (b) { return '<li><a href="' + href(b) + '">' + esc(blockTitle(b)) + '</a> <span class="pl-s">' + b.min + " min · " + esc(b.reason) + "</span></li>"; }).join("") + "</ul></details>";
    if (wait.length) h += "<details><summary>" + wait.length + ' planned after this week</summary><ul class="pl-list">' + wait.map(function (b) { return "<li>" + esc(blockTitle(b)) + ' <span class="pl-s">' + dayName(b.from) + "</span></li>"; }).join("") + "</ul></details>";
    h += '<h2>Lectures</h2><p class="pl-s">Study targets: at least 70%, aim for 80%. A score describes one checkpoint on one day.</p><div class="pl-t">' + B.list.map(rowHTML).join("") + "</div>";
    if (B.other.length) h += "<details><summary>" + B.other.length + ' lectures not on this exam</summary><div class="pl-t">' + B.other.map(rowHTML).join("") + "</div></details>";
    var pend = window.SinaReports ? SinaReports.list().filter(function (r) { return r.state === "Pending send"; }).length : 0;
    h += '<p><a href="#/planner/reports">My reports</a>' + (pend ? " (" + pend + " pending send)" : "") + '</p><details class="pl-set"><summary>Planner settings</summary><p><label>Minutes per day <input type="number" id="pl-d" min="10" max="480" step="5" value="' + B.set.daily + '"></label></p><p>' +
      subjects().map(function (s) { return '<label><input type="checkbox" data-sub="' + s.id + '"' + (B.set.subjects.indexOf(s.id) >= 0 ? " checked" : "") + "> " + esc(s.name) + "</label>"; }).join("") +
      '</p><p class="row"><button class="btn" type="button" id="pl-save">Save</button><button class="btn" type="button" id="pl-off">Turn off</button><button class="btn" type="button" id="pl-del">Delete planner history</button></p></details>' +
      '<p class="pl-s">Past papers taken in exam mode are not used by the planner. Ordinary quizzes count as practice only.</p></div>';
    H().setView(h, TITLE);
    document.querySelectorAll("#app [data-plshort]").forEach(function (b) { b.onclick = function () { modify(b.dataset.plshort, { min: Math.max(5, Math.round(+b.dataset.plmin / 2)) }); home(); }; });
    document.querySelectorAll("#app [data-plmove]").forEach(function (b) { b.onclick = function () { modify(b.dataset.plmove, { day: td + 1 }); home(); }; });
    $("pl-save").onclick = function () { var a = []; document.querySelectorAll("#app [data-sub]").forEach(function (c) { if (c.checked) a.push(c.dataset.sub); }); set("set", { daily: Math.max(10, Math.min(480, +$("pl-d").value || 40)), subjects: a }); home(); };
    $("pl-off").onclick = function () { set("on", 0); route([]); };
    $("pl-del").onclick = function () { if (!again(this, "Delete everything: this cannot be undone")) return; ["ev", "seen", "min", "ex", "cp", "cps", "prac", "mod"].forEach(function (n) { try { localStorage.removeItem(key(n)); } catch (e) {} }); home(); };
  }
  function reviewText(x) { var d = P.nextCheck(x.t, today(), x.examDay); return d === null ? "no further check before the exam" : "next review " + (x.pool || !x.t.last ? dayName(d) : "when new questions are free"); }
  function rowHTML(x) {
    var t = x.t, c = t.last, A = Object.keys(areasOf(x.id)), cov = A.length ? (A.length - t.untested.length) + " of " + A.length + " areas tested" : "no area list yet";
    var b = c ? [c.right + "/" + c.n + " correct", pc(c) + "%", dateOf(c.done)].concat(c.limited ? ["Limited evidence"] : []) : ["no checkpoint yet"];
    var dl = [["Explain it", t.explain ? GRADE[t.explain.g] + ", " + dateOf(t.explain.t) + " (your own grade)" : "not done"]];
    if (c && c.sure[1]) dl.push(["Confidence", "sure on " + c.sure[1] + ", right on " + c.sure[0] + " of those"]);
    dl.push(["Quiz time", x.min >= 1 ? "about " + Math.round(x.min) + " min (estimate)" : "none yet"]);
    if (A.length) dl.push(["Untested", t.untested.length ? t.untested.join(", ") : "none"]);
    dl.push(["Practice", t.practised + " answer" + (t.practised === 1 ? "" : "s") + (c ? " since this checkpoint" : "")], ["Questions", t.bank + " written" + (t.small ? ", so evidence stays limited" : "") + ", " + t.seen + " seen"]);
    if (t.stalled) dl.push(["Note", "practice is not raising the score, so the plan changes the activity"]);
    if (areaNote(x.id)) dl.push(["Areas", areaNote(x.id)]);
    return "<details><summary><span>" + esc(x.title) + "</span><span>" + (c ? pc(c) + "%" : "–") + '</span><span class="pl-s">' + esc(b.join(" · ") + " · " + cov + " · " + reviewText(x)) + "</span></summary><dl>" +
      dl.map(function (y) { return "<dt>" + y[0] + "</dt><dd>" + esc(y[1]) + "</dd>"; }).join("") + '</dl><p class="row"><a class="btn" href="#/planner/checkpoint/' + x.id + '">Checkpoint</a><a class="btn" href="#/planner/practice/' + x.id + '">Practice</a><a class="btn" href="#/planner/explain/' + x.id + '">Explain it</a></p></details>';
  }
  function one(lid) { var B = build(); return B.list.concat(B.other).filter(function (x) { return x.id === lid; })[0] || null; }
  function gone() { H().setView(head(TITLE) + '<p class="empty-note">This lecture is not in your planner.</p><p><a class="btn" href="#/planner">Back to the plan</a></p></div>', TITLE); }

  /* ---------- checkpoint ---------- */
  function checkpoint(lid) {
    var cp = get("cp", null);
    if (cp && S.lectures[cp.l] && cp.l !== lid) {
      H().setView(head("Finish your checkpoint first", "Checkpoint") + "<p>" + esc(title(cp.l)) + ' is still open.</p><p class="row"><a class="btn primary" href="#/planner/checkpoint/' + cp.l + '">Resume it</a></p></div>', TITLE); return;
    }
    var x = one(lid); if (!x) return gone();
    var q = qsOf(lid).text;
    if (cp) return player(cp, q, x);
    var draft = P.drawCheckpoint(lid, q, get("seen", {}), now());
    if (!draft.keys.length) { H().setView(head(esc(title(lid)), "Checkpoint") + '<p class="empty-note">Every written question was seen in the last 21 days, so a new checkpoint would not be independent.</p><p class="row"><a class="btn primary" href="#/planner/practice/' + lid + '">Practice instead</a></p></div>', TITLE); return; }
    var lim = draft.keys.length < P.C.CP_SIZE || draft.unseen < draft.keys.length;
    H().setView(head(esc(title(lid)), "Checkpoint") + "<p>" + kindTag("checkpoint") + draft.keys.length + " questions, about " + Math.max(3, Math.round(draft.keys.length * 0.75)) + " min</p>" +
      "<ul><li>The questions are fixed now and do not depend on your practice.</li><li>You see the answers after you submit.</li><li>You can stop and resume. Work without notes.</li></ul>" +
      (lim ? "<p><strong>Limited evidence:</strong> " + (draft.keys.length < P.C.CP_SIZE ? "this lecture has too few free questions for a full checkpoint." : "some questions were seen before.") + "</p>" : "") +
      (areaNote(lid) ? '<p class="pl-s">' + areaNote(lid) + "</p>" : "") + '<p class="row"><button class="btn primary" type="button" id="pl-go">Start the checkpoint</button></p></div>', TITLE);
    $("pl-go").onclick = function () { set("cp", draft); player(draft, q, x); };
  }
  function player(cp, qs, x) {
    var by = {}; qs.forEach(function (q) { by[q.k] = q; });
    /* a question hidden since the start (suspended or reported) is left out of the score */
    var keys = cp.keys.filter(function (k) { return by[k]; }), i = keys.findIndex(function (k) { return !cp.ans[k] || !cp.ans[k].length; }); if (i < 0) i = keys.length - 1;
    if (!keys.length) { try { localStorage.removeItem(key("cp")); } catch (e) {} location.hash = "#/planner"; return; }
    function save() { set("cp", cp); }
    function draw() {
      var k = keys[i], q = by[k].q, a = cp.ans[k] || [], c = cp.conf[k], left = keys.filter(function (y) { return !cp.ans[y] || !cp.ans[y].length; }).length;
      H().setView(head(esc(title(cp.l)), "Checkpoint") + '<div class="pl-cp" data-l="' + cp.l + '"><p>' + kindTag("checkpoint") + "Question " + (i + 1) + " of " + keys.length + '</p><p class="qtext">' + esc(q.q) + '</p><p class="pl-s">Tick every correct option.</p>' +
        q.options.map(function (o, n) { return '<button class="opt" type="button" data-o="' + n + '" aria-pressed="' + (a.indexOf(n) >= 0) + '"><span class="letter">' + "ABCDEFGH"[n] + "</span><span>" + esc(o) + "</span></button>"; }).join("") +
        '<p class="pl-conf" role="group" aria-label="How sure are you?"><span class="pl-s">How sure? (optional) </span><button class="btn small" type="button" data-c="1" aria-pressed="' + (c === 1) + '">Sure</button> <button class="btn small" type="button" data-c="0" aria-pressed="' + (c === 0) + '">Not sure</button></p>' +
        '<p class="row"><button class="btn" type="button" id="cp-p"' + (i ? "" : " disabled") + ">Previous</button>" + (i + 1 < keys.length ? '<button class="btn primary" type="button" id="cp-n">Next</button>' : "") +
        '<button class="btn' + (i + 1 < keys.length ? "" : " primary") + '" type="button" id="cp-s">Submit</button></p><p id="cp-w" role="status">' + (left ? left + " not answered yet" : "All answered") + "</p></div></div>", "Checkpoint");
      document.querySelectorAll(".pl-cp [data-o]").forEach(function (b) { b.onclick = function () { var n = +b.dataset.o, v = cp.ans[k] || [], at = v.indexOf(n); if (at < 0) v = v.concat(n); else v = v.filter(function (z) { return z !== n; }); cp.ans[k] = v; save(); b.setAttribute("aria-pressed", String(at < 0)); }; });
      document.querySelectorAll(".pl-cp [data-c]").forEach(function (b) { b.onclick = function () { cp.conf[k] = +b.dataset.c; save(); document.querySelectorAll(".pl-cp [data-c]").forEach(function (z) { z.setAttribute("aria-pressed", String(z === b)); }); }; });
      $("cp-p").onclick = function () { i--; draw(); };
      if ($("cp-n")) $("cp-n").onclick = function () { i++; draw(); };
      $("cp-s").onclick = function () {
        var l = keys.filter(function (y) { return !cp.ans[y] || !cp.ans[y].length; }).length;
        if (l && !again(this, "Submit anyway")) { $("cp-w").textContent = l + " question" + (l > 1 ? "s are" : " is") + " not answered and will count as missed."; return; }
        submit(cp, qs);
      };
    }
    draw();
  }
  function submit(cp, qs) {
    tick();
    var t = now(), r = P.scoreCheckpoint(cp, qs, t), seen = get("seen", {}), cps = get("cps", []);
    r.ans = cp.ans; r.keys = cp.keys;
    cp.keys.forEach(function (k) { P.see(seen, k, familyOf(cp.l, k), t); });
    /* full answers are kept for the latest checkpoint of a lecture only */
    cps.forEach(function (c) { if (c.l === r.l) { delete c.ans; delete c.keys; } });
    cps.push(r);
    if (!set("cps", cps)) return;
    set("seen", seen); var m = get("mod", {}); Object.keys(m).forEach(function (id) { if (id.indexOf(cp.l + ":") === 0) delete m[id]; }); set("mod", m);
    try { localStorage.removeItem(key("cp")); localStorage.removeItem(key("prac")); } catch (e) {}
    location.hash = "#/planner/result/" + cp.l;
  }
  function result(lid) {
    var x = one(lid); if (!x || !x.t.last) return gone();
    var c = x.t.last, qs = {}, act = P.blocks([x], today()).filter(function (b) { return b.kind !== "checkpoint"; })[0];
    qsOf(lid).text.forEach(function (q) { qs[q.k] = q; });
    var h = head(esc(title(lid)), "Result") + "<p>" + kindTag("checkpoint") + dateOf(c.done) + '</p><p class="pl-big">' + c.right + " of " + c.n + " correct</p><p>" + esc(scoreLine(x, c)) + "</p>";
    if (c.limited) h += "<p><strong>Limited evidence:</strong> " + (c.n < P.C.CP_SIZE ? "only " + c.n + " questions" : "") + (c.n < P.C.CP_SIZE && c.unseen < c.n ? ", and " : "") + (c.unseen < c.n ? (c.n - c.unseen) + " seen before" : "") + ".</p>";
    var A = Object.keys(c.areas);
    if (A.length) h += "<h2>Tested</h2><ul>" + A.map(function (a) { return "<li>" + esc(a) + ": " + c.areas[a][0] + " of " + c.areas[a][1] + "</li>"; }).join("") + "</ul>";
    if (x.t.untested.length) h += "<h2>Not tested</h2><ul>" + x.t.untested.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>";
    if (!A.length) h += '<p class="pl-s">This lecture has no list of areas yet, so what the questions left out is not known.</p>';
    if (areaNote(lid)) h += '<p class="pl-s">' + areaNote(lid) + "</p>";
    h += '<p class="row">' + (act ? '<a class="btn primary" href="' + href(act) + '">' + esc(blockTitle(act)) + "</a>" : '<a class="btn primary" href="#/planner">Back to the plan</a>') + "</p>";
    if (c.keys) h += "<details><summary>See the questions and answers</summary>" + c.keys.filter(function (k) { return qs[k]; }).map(function (k) { return answerHTML(qs[k], c.ans[k] || [], true); }).join("") + "</details>";
    H().setView(h + "</div>", "Result");
    document.querySelectorAll("#app [data-rep]").forEach(function (b) { b.onclick = function () { H().reportMistake(qs[b.dataset.rep].q, lid); }; });
  }
  function answerHTML(x, a, rep) {
    var q = x.q;
    return '<div class="rev-item"><p class="qtext">' + esc(q.q) + "</p>" + q.options.map(function (o, n) {
      var r = x.ans.indexOf(n) >= 0, p = a.indexOf(n) >= 0;
      return '<div class="opt static' + (r ? " correct" : p ? " wrong" : "") + '"><span class="letter">' + "ABCDEFGH"[n] + "</span><span>" + esc(o) + "</span>" + (p ? '<span class="pl-s"> your answer</span>' : "") + ((q.notes || [])[n] ? '<span class="onote">' + esc(q.notes[n]) + "</span>" : "") + "</div>";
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
      var L = S.lectures[lid], qs = keys.map(function (k) { var c = H().shuffleQ(by[k].q), o = {}; for (var y in c) o[y] = c[y]; o._k = k; o._lid = lid; o._fig = L.visual && L.visual.figure; if (by[k].a) o._from = by[k].a; return o; });
      H().setView(head(esc(title(lid)), "Practice") + "<p>" + kindTag("practice") + 'Answers are shown after each question. Practice does not change your checkpoint score.</p><div id="plq"></div></div>', "Practice");
      live = { qs: qs, run: [] };
      H().questionsPanel($("plq"), { id: "mix:plan-practice:smart", _title: TITLE, mcqs: qs });
    });
  }
  /* missed checkpoint questions with their explanations, read before any retest */
  function worked(lid) {
    var x = one(lid); if (!x || !x.t.last) return gone();
    var qs = qsOf(lid).text, c = x.t.last, miss = qs.filter(function (q) { return c.missed.indexOf(q.k) >= 0; });
    H().setView(head(esc(title(lid)), "Worked answers") + "<p>" + kindTag("worked") + "Read each answer, then say why the right option is right before moving on.</p>" + miss.map(function (q) { return answerHTML(q, (c.ans || {})[q.k] || []); }).join("") +
      '<p class="row"><button class="btn primary" type="button" id="pl-done">Done</button></p></div>', TITLE);
    $("pl-done").onclick = function () { finish(lid + ":worked", 2); location.hash = "#/planner"; };
  }
  function explain(lid, after) {
    var L = S.lectures[lid]; if (!L) return gone();
    H().setView(head(esc(title(lid)), after ? "Refresher" : "Explain it") + "<p>" + kindTag(after ? "prereq" : "explain") + 'No notes: say it aloud or write it. What you write is not saved.</p><ol><li>What is it?</li><li>What does it do?</li><li>How does it work?</li></ol>' +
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
      return "<li><strong>" + r.state + '</strong> <span class="pl-s">' + dateOf(r.t) + " · " + help[r.state] + "</span><br>" + esc(r.q) + (r.note ? '<br><span class="pl-s">' + esc(r.note) + "</span>" : "") +
        (r.state === "Pending send" ? '<p class="row"><button class="btn primary" type="button" data-retry="' + r.k + '">Retry</button><button class="btn" type="button" data-drop="' + r.k + '">Discard</button></p>' : "") + "</li>";
    }).join("") + "</ul>" + (l.some(function (r) { return r.state === "Resolved"; }) ? '<p class="row"><button class="btn" type="button" id="pl-clr">Clear resolved reports</button></p>' : "") : "<p>You have not reported any question on this device.</p>") + '<p class="pl-s">A picture added to a report is not kept if the first send fails.</p></div>', "My reports");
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
