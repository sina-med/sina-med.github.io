/* Sina exam planner (#/planner). Opt-in (sinaplan:on), needs no account, kept on this device only.
   Every key starts with "sinaplan:"; the account sync only reads "sina:" keys. Scoring lives in js/planner-core.js.
   Planner quizzes use the ":smart" suffix, so the app does not write them to synced progress. */
(function () {
  "use strict";
  var P = window.SinaPlanCore, S = window.SINA, DAY = P.DAY, META = S.planMeta || { core: [], prereq: {} };
  function H() { return window.SinaBeta; }
  function esc(s) { return H().esc(s); }
  function djb2(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  /* one history per account on a shared device, same rule as the Smart beta */
  function owner() { try { var a = JSON.parse(localStorage.getItem("sina:acct") || "null"); if (a && a.user) return "u" + djb2("sina-user:" + String(a.user).toLowerCase()); } catch (e) {} return "guest"; }
  function key(n) { return "sinaplan:" + n + ":" + owner(); }
  function get(n, d) { try { var v = JSON.parse(localStorage.getItem(key(n))); return v === null ? d : v; } catch (e) { return d; } }
  function set(n, v) { try { localStorage.setItem(key(n), JSON.stringify(v)); return true; } catch (e) { H() && H().toast("This device is out of space: the planner could not save.", 4000); return false; } }
  function on() { return get("on", 0) === 1; }
  function now() { return Date.now(); }
  function qk(q) { return q._k || H().qKey(q); }

  /* ---------- recording ---------- */
  function lecOf(id) { id = String(id || ""); var m = /^mix:([^:+]+):/.exec(id); if (m) return m[1]; return /^(mix:|mistakes|weak|paper)/.test(id) ? null : id; }
  function groupOf(lid, k) { var d = window.SINA_SMART && SINA_SMART[lid], v = d && d.vmap && d.vmap[k]; return v && d.meta && d.meta[k] && d.meta[k].vg || null; }
  var bank = {};
  function original(lid, k) {
    if (!bank[lid]) { bank[lid] = {}; (S.lectures[lid].mcqs || []).forEach(function (q) { bank[lid][H().qKey(q)] = q; }); }
    return bank[lid][k];
  }
  document.addEventListener("sina:answer", function (e) {
    var d = e.detail || {}, q = d.q || {};
    if (!on() || d.skipped || !q.options) return;
    var lid = q._lid || q._smartLec || lecOf(d.lec), k = qk(q);
    tick();
    if (lid && S.lectures[lid] && original(lid, k)) {
      var o = original(lid, k), ans = o.answers || [o.answer], spent = Math.round(pending);
      var wrong = (d.chosen || []).map(function (i) { return o.options.indexOf(q.options[i]); }).filter(function (i) { return i >= 0 && ans.indexOf(i) < 0; });
      var r = { t: now(), k: k, l: lid, ok: d.ok ? 1 : 0, c: wrong, ms: spent }, g = groupOf(lid, k);
      if (g) r.g = g;
      var ev = get("ev", []); ev.push(r); set("ev", P.prune(ev));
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
    var d = e.detail || {}, m = /^mix:plan-(mid|gap):smart$/.exec(d.lec);
    if (!m || !on()) return;
    var s = get("sess", null); if (s) { s[m[1] + "Done"] = 1; set("sess", s); }
    d.panel.insertAdjacentHTML("beforeend", '<p class="row"><a class="btn primary" href="#/planner/session/' + (m[1] === "mid" ? "gap" : "card") + '">Continue the session</a></p>');
  });

  /* ---------- MCQ time: question on screen, or its explanation, with the tab visible; stops 3 minutes after the last interaction ---------- */
  var clock = P.timer(), pending = 0, curLec = null;
  function addTime(lid, ms) {
    if (!lid || ms < 1) return;
    var all = get("min", {}), l = all[lid] || (all[lid] = {}), d = Math.floor(now() / DAY);
    l[d] = Math.round(((l[d] || 0) + ms / 60000) * 1000) / 1000; set("min", all);
  }
  function tick() {
    if (!on()) return;
    var app = document.getElementById("app"), bar = app && app.querySelector(".qbar"), fb = app && app.querySelector("#fb .rep-line");
    var ms = clock.tick(now(), !!bar && document.visibilityState === "visible");
    if (!bar) { pending = 0; curLec = null; return; }
    if (fb && curLec) addTime(curLec, ms); else if (!fb) pending += ms;
  }
  ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"].forEach(function (n) {
    window.addEventListener(n, function () {
      var t = now();
      /* settle the time before this interaction first, so a long pause is never credited afterwards */
      if (t - lastTouch > 1000) { tick(); clock.touch(t); lastTouch = t; }
    }, { passive: true, capture: true });
  });
  var lastTouch = 0;
  document.addEventListener("visibilitychange", tick);
  setInterval(tick, 5000);

  /* ---------- topics ---------- */
  function subjects() { return S.subjects.filter(function (s) { return (s.program || S.DEFAULT_PROGRAM) === H().program() && s.groups && s.groups.some(function (g) { return g.items.some(function (x) { return S.lectures[x.id]; }); }); }); }
  function mids() { return H().midterms().filter(function (m) { return m.date; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); }
  function midItems(m) { return [].concat.apply([], m.groups.map(function (g) { return g.items; })); }
  function dateMs(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2], 8).getTime(); }
  function settings() {
    var s = get("set", {}), all = subjects(), ids = all.map(function (x) { return x.id; });
    var pickd = (s.subjects || []).filter(function (x) { return ids.indexOf(x) >= 0; });
    if (!pickd.length) { var ms = {}; mids().forEach(function (m) { (m.subjects || [m.subject]).forEach(function (x) { ms[x] = 1; }); }); pickd = ids.filter(function (x) { return ms[x]; }); }
    if (!pickd.length) pickd = all.filter(function (x) { return x.semester === all[0].semester; }).map(function (x) { return x.id; });
    return { subjects: pickd, weekly: s.weekly || 300 };
  }
  /* real past papers only (no practice sets or mocks), counted per lecture and scaled 0 to 1 inside the subject */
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
  function build() {
    var st = settings(), ev = get("ev", []), min = get("min", {}), ex = get("ex", {}), t = now(), by = {}, lastSeen = {}, list = [], ms = mids();
    ev.forEach(function (r) { (by[r.l] = by[r.l] || []).push(r); lastSeen[r.k] = Math.max(lastSeen[r.k] || 0, r.t); });
    subjects().filter(function (s) { return st.subjects.indexOf(s.id) >= 0; }).forEach(function (s) {
      s.groups.forEach(function (g) { g.items.forEach(function (it) {
        var L = S.lectures[it.id]; if (!L || !(L.mcqs || []).length) return;
        var mine = ms.filter(function (m) { return midItems(m).indexOf(it.id) >= 0; })[0], exam = mine || ms[0];
        var seen = {}, qs = L.mcqs.filter(function (q) { return q.options && q.options.length > 1; }).map(function (q) { return { k: H().qKey(q), q: q }; }).filter(function (x) { if (seen[x.k]) return false; seen[x.k] = 1; return true; });
        if (!qs.length) return;
        var m = min[it.id] || {};
        var r = P.topic(by[it.id] || [], { total: qs.length, now: t, exam: exam ? dateMs(exam.date) : null, explain: ex[it.id], minutes: Object.keys(m).map(function (d) { return { d: +d, m: m[d] }; }) });
        list.push({ id: it.id, title: it.title, t: r, qs: qs, scope: !!mine, p: P.priority(r, { core: META.core.indexOf(it.id) >= 0, scope: !!mine, freq: freq()[it.id] || 0 }) });
      }); });
    });
    P.prereqBonus(list, META.prereq);
    var week = P.split(list, st.weekly);
    list.forEach(function (x) { x.week = week[x.id]; x.next = P.nextSession(x.t, t); });
    list.sort(function (a, b) { return b.p - a.p; });
    return { list: list, lastSeen: lastSeen, exam: ms[0] || null, set: st };
  }

  /* ---------- pages ---------- */
  function css() {
    if (document.getElementById("pl-css")) return;
    var s = document.createElement("style"); s.id = "pl-css";
    s.textContent = ".pl-tw{overflow-x:auto;margin:1rem 0}.pl-t{width:100%;border-collapse:collapse;font-size:.9rem}.pl-t th,.pl-t td{padding:.55rem .6rem;border-bottom:1px solid var(--line);text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}" +
      ".pl-t th:first-child,.pl-t td:first-child{text-align:left;white-space:normal;min-width:12rem}.pl-t th{color:var(--muted);font-weight:600;font-size:.8rem}" +
      ".pl-bar{position:relative;height:.45rem;background:var(--surface-2);border-radius:99px;margin-top:.35rem}.pl-bar i{display:block;height:100%;border-radius:99px;background:var(--accent)}.pl-bar b{position:absolute;left:80%;top:-.15rem;width:2px;height:.75rem;background:var(--muted)}" +
      ".pl-s{color:var(--muted);font-size:.8rem;display:block}.pl-steps{padding-left:1.2rem}.pl-steps li{margin:.5rem 0}.pl-set label{display:inline-flex;align-items:center;gap:.4rem;margin:.25rem 1rem .25rem 0}.pl-set input[type=number]{width:5.5rem;font:inherit;padding:.3rem}" +
      ".pl-x{border-top:1px solid var(--line);padding:1rem 0}.pl-x textarea{box-sizing:border-box;width:100%;font:inherit;padding:.6rem;margin:.5rem 0;background:var(--surface);color:var(--ink);border:1px solid var(--line-strong);border-radius:8px}" +
      "@media(max-width:640px){.pl-t thead{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}.pl-t tr{display:grid;grid-template-columns:1fr 1fr;padding:.6rem 0;border-bottom:1px solid var(--line)}.pl-t td{border:0;padding:.15rem 0;text-align:left}.pl-t td:first-child{grid-column:1/-1}.pl-t td[data-h]:before{content:attr(data-h) ': ';color:var(--muted)}}";
    document.head.appendChild(s);
  }
  function head(t, sub) { return '<div class="wrap wide"><p class="crumbs"><a href="#/">Home</a> / ' + (sub ? '<a href="#/planner">Exam planner</a> / ' + esc(sub) : "Exam planner") + "</p><h1>" + esc(t) + "</h1>"; }
  function pct(x) { return x === null ? "–" : Math.round(x * 100) + "%"; }
  function hm(m) { return m < 1 ? "–" : m < 60 ? Math.round(m) + " min" : (m / 60).toFixed(1) + " h"; }
  function day(t) { var a = new Date(t), b = new Date(); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); var n = Math.round((a - b) / DAY); return n <= 0 ? "Today" : n === 1 ? "Tomorrow" : a.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); }
  var GRADE = { got: "Got it", partly: "Partly", missed: "Missed" };
  function optIn() {
    H().setView(head("Exam planner") + "<p>Plans a weekly session so you reach at least 70% on every lecture before your exam. 80% means ready.</p>" +
      '<p class="meta">It uses the answers you give from now on. They stay on this device: no account, no sharing.</p><p class="row"><button class="btn primary" type="button" id="pl-on">Start the planner</button></p></div>', "Exam planner");
    document.getElementById("pl-on").onclick = function () { set("on", 1); route([]); };
  }
  function home() {
    var B = build(), s = get("sess", null), open = s && !s.cardDone && now() - s.t < 2 * DAY, max = Math.max.apply(null, B.list.map(function (x) { return x.p; }).concat(0.0001));
    var ready = B.list.filter(function (x) { return x.t.state === "ready"; }).length, low = B.list.filter(function (x) { return x.t.state === "minimum"; }).length;
    var h = head("Exam planner") + '<p class="meta">' + (B.exam ? esc(B.exam.title) + ": " + day(dateMs(B.exam.date)) + ". " : "No exam date yet, so scores are projected two weeks ahead. ") +
      ready + " of " + B.list.length + " lectures ready, " + low + " more above 70%.</p>" +
      '<p class="row"><a class="btn primary" href="#/planner/session">' + (open ? "Continue the session" : "Start this week's session") + "</a></p>";
    h += '<div class="pl-tw"><table class="pl-t"><thead><tr><th scope="col">Lecture</th><th scope="col">Accuracy</th><th scope="col">Projected at exam</th><th scope="col">Coverage</th><th scope="col">Hours</th><th scope="col">Priority</th><th scope="col">Next session</th></tr></thead><tbody>' +
      B.list.map(function (x) {
        var t = x.t, v = Math.round(t.proj * 100);
        var note = [t.counts ? { ready: "Ready", minimum: "Above 70%", below: "Below 70%" }[t.state] : t.n + " of " + t.need + " answers", "Explain it: " + (t.explain ? GRADE[t.explain.g] + ", " + day(t.explain.t).replace("Today", "today or earlier") : "not done")];
        if (t.explain) note[1] = "Explain it: " + GRADE[t.explain.g] + " on " + new Date(t.explain.t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
        if (t.explain && t.counts) note.push("overall " + pct(t.readiness));
        return '<tr><td><a href="#/lecture/' + x.id + '">' + esc(x.title) + "</a>" + (x.scope ? ' <span class="pill mid">Midterm</span>' : "") +
          '<div class="pl-bar" role="progressbar" aria-label="Projected at exam" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + v + '"><i style="width:' + v + '%"></i><b></b></div><span class="pl-s">' + esc(note.join(" · ")) + "</span></td>" +
          '<td data-h="Accuracy">' + pct(t.acc) + '</td><td data-h="Projected">' + (t.acc === null ? "–" : pct(t.proj)) + '</td><td data-h="Coverage">' + pct(t.cov) + '</td><td data-h="Hours">' + hm(t.minutes) + '</td><td data-h="Priority">' + Math.round(100 * x.p / max) +
          '<span class="pl-s">' + (x.week ? Math.round(x.week) + " min/week" : "") + '</span></td><td data-h="Next">' + day(x.next) + "</td></tr>";
      }).join("") + "</tbody></table></div><p class=\"meta\">The line on each bar marks 80%. Only first answers count, or a re-test 21 days later. Priority is relative to your most urgent lecture.</p>";
    h += '<details class="pl-set"><summary>Planner settings</summary><p><label>Minutes per week <input type="number" id="pl-w" min="30" max="3000" step="30" value="' + B.set.weekly + '"></label></p><p>' +
      subjects().map(function (s) { return '<label><input type="checkbox" data-sub="' + s.id + '"' + (B.set.subjects.indexOf(s.id) >= 0 ? " checked" : "") + "> " + esc(s.name) + "</label>"; }).join("") +
      '</p><p class="row"><button class="btn" type="button" id="pl-save">Save</button><button class="btn" type="button" id="pl-off">Turn off</button><button class="btn" type="button" id="pl-del">Delete planner history</button></p></details></div>';
    H().setView(h, "Exam planner");
    document.getElementById("pl-save").onclick = function () {
      var a = []; document.querySelectorAll("[data-sub]").forEach(function (c) { if (c.checked) a.push(c.dataset.sub); });
      set("set", { weekly: Math.max(30, Math.min(3000, +document.getElementById("pl-w").value || 300)), subjects: a }); home();
    };
    document.getElementById("pl-off").onclick = function () { set("on", 0); route([]); };
    document.getElementById("pl-del").onclick = function () { if (!window.confirm("Delete your planner history on this device? This cannot be undone.")) return; ["ev", "min", "ex", "sess"].forEach(function (n) { try { localStorage.removeItem(key(n)); } catch (e) {} }); home(); };
  }

  /* ---------- session ---------- */
  function startSession(B) {
    B.list.forEach(function (x) { x.qs = H().shuffle(x.qs.slice()); });
    var p = P.session(B.list, B.lastSeen, now()), f = function (a) { return a.map(function (x) { return [x.id, x.q.k]; }); };
    var s = { t: now(), recall: p.recall, mid: f(p.mid), gap: f(p.gap) }; set("sess", s); return s;
  }
  function current() { var s = get("sess", null), B = build(); if (!s || s.cardDone || now() - s.t > 2 * DAY) s = startSession(B); return { s: s, B: B }; }
  function steps() {
    var c = current(), s = c.s, row = function (n, href, label, k) { return "<li>" + (s[k + "Done"] ? "Done: " + label : '<a href="#/planner/session/' + href + '">' + label + "</a>") + "</li>"; };
    H().setView(head("This week's session", "Session") + '<ol class="pl-steps">' + row(1, "recall", "Explain " + s.recall.length + " lectures from memory (about 10 min)", "recall") +
      row(2, "mid", s.mid.length ? s.mid.length + " midterm questions" : "Midterm questions: none to pick right now", "mid") +
      row(3, "gap", s.gap.length + " questions on your gaps", "gap") + row(4, "card", "What to do next", "card") + "</ol></div>", "Session");
  }
  function title(id) { return H().lectureTitle(id) || (S.lectures[id] || {}).title || id; }
  function recall() {
    var s = current().s, i = s.recall.findIndex(function (id) { return S.lectures[id] && (s.graded || []).indexOf(id) < 0; });
    if (i < 0) { s.recallDone = 1; set("sess", s); location.replace("#/planner/session/mid"); return; }
    var id = s.recall[i], L = S.lectures[id];
    H().setView(head(title(id), "Explain it") + '<p class="meta">' + (i + 1) + " of " + s.recall.length + '. No notes: say it aloud or write it. What you write is not saved.</p><ol><li>What is it?</li><li>What does it do?</li><li>How does it work?</li></ol>' +
      '<div class="pl-x"><label for="pl-ta">Your explanation (optional)</label><textarea id="pl-ta" rows="5"></textarea><p class="row"><button class="btn primary" type="button" id="pl-show">Compare with the key points</button></p><div id="pl-sum" hidden><h2>Key points</h2><ul>' +
      (L.exam || []).slice(0, 12).map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul><p><a href="#/lecture/' + id + '/summary" target="_blank" rel="noopener">Open the full summary</a></p><p>How did it go?</p><p class="row">' +
      Object.keys(GRADE).map(function (g) { return '<button class="btn" type="button" data-g="' + g + '">' + GRADE[g] + "</button>"; }).join("") + "</p></div></div></div>", "Explain it");
    document.getElementById("pl-show").onclick = function () { this.hidden = true; document.getElementById("pl-sum").hidden = false; };
    document.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { var e = get("ex", {}); e[id] = { g: b.dataset.g, t: now() }; set("ex", e); s.graded = (s.graded || []).concat(id); set("sess", s); recall(); }; });
  }
  var live = null, ANG = { recall: 0, "recall-image": 0, relationship: 1, integration: 1, application: 2, "clinical-reasoning": 2 };
  function level(q) { var d = window.SINA_SMART && SINA_SMART[q._lid], k = q._k, df = d && d.difficulty && d.difficulty[k], m = d && d.meta && d.meta[k]; return df ? { easy: 0, medium: 1, hard: 2 }[df] : m ? ANG[m.a] || 0 : 0; }
  function loadSmart(ids, cb) {
    var todo = ids.filter(function (x, i) { return ids.indexOf(x) === i && !(window.SINA_SMART && SINA_SMART[x]); }), n = todo.length, over = false;
    function done() { if (!over) { over = true; cb(); } }
    if (!n) return done();
    setTimeout(done, 4000);   /* offline or slow: the block still starts, without difficulty steps */
    todo.forEach(function (id) { var s = document.createElement("script"); s.src = "js/data/smart/" + id + ".js"; s.onload = s.onerror = function () { if (!--n) done(); }; document.head.appendChild(s); });
  }
  function block(kind) {
    var s = current().s, here = location.hash;
    loadSmart(s[kind].map(function (x) { return x[0]; }), function () {
      if (location.hash !== here) return;
      var seen = {}; get("ev", []).forEach(function (r) { if (r.t >= s.t) seen[r.k] = 1; });
      var qs = s[kind].map(function (x) {
        var L = S.lectures[x[0]], d = window.SINA_SMART && SINA_SMART[x[0]], st = d && d.status && d.status[x[1]];
        var q = L && L.mcqs.filter(function (y) { return H().qKey(y) === x[1]; })[0];
        if (!q || seen[x[1]] || st === "flagged" || st === "suspended" || st === "retired") return null;
        var c = H().shuffleQ(q), o = {}; for (var k in c) o[k] = c[k];
        o._k = x[1]; o._lid = x[0]; o._from = title(x[0]); o._fig = L.visual && L.visual.figure; return o;
      }).filter(Boolean);
      var next = kind === "mid" ? "gap" : "card";
      if (!qs.length) {
        s[kind + "Done"] = 1; set("sess", s);
        H().setView(head(kind === "mid" ? "Midterm questions" : "Your gaps", "Session") + '<p class="empty-note">No question to ask here right now.</p><p class="row"><a class="btn primary" href="#/planner/session/' + next + '">Continue</a></p></div>', "Session"); return;
      }
      H().setView(head(kind === "mid" ? "Midterm questions" : "Your gaps", "Session") + '<div id="plq"></div></div>', "Session");
      live = kind === "gap" ? { qs: qs, run: [] } : null;
      H().questionsPanel(document.getElementById("plq"), { id: "mix:plan-" + kind + ":smart", _title: "Exam planner", mcqs: qs });
    });
  }
  function card() {
    var c = current(), top = c.B.list.filter(function (x) { return x.p > 0; }).slice(0, 3), t = now();
    c.s.cardDone = 1; c.s.end = t; set("sess", c.s);
    /* weekly by default, earlier when one of the three is due sooner, never after the exam */
    var next = Math.min.apply(null, [t + 7 * DAY].concat(top.map(function (x) { return Math.max(x.next, t + DAY); })));
    if (c.B.exam && dateMs(c.B.exam.date) > t) next = Math.min(next, Math.max(t, dateMs(c.B.exam.date) - DAY));
    H().setView(head("What to do next", "Session") + (top.length ? top.map(function (x) {
      var why = "", r = P.reasons(x), L = S.lectures[x.id], m = x.t.misc[0];
      if (m) { var q = original(x.id, m.split("#")[0]); if (q) why = "<p><strong>" + esc(q.q) + "</strong><br>You chose: " + esc(q.options[+m.split("#")[1]]) + ". " + esc((q.notes || [])[+m.split("#")[1]] || q.why || "") + "</p>"; }
      var res = (L.resources || []).filter(function (y) { return /^https:/.test(y.url || ""); })[0];
      return '<div class="pl-x"><h2>' + esc(x.title) + "</h2><p>" + esc(r.length ? r.join(", ").replace(/^./, function (y) { return y.toUpperCase(); }) + "." : "") + "</p>" + why +
        '<p><a href="#/lecture/' + x.id + '/summary">Read the explanation</a>' + (res ? ' · <a href="' + esc(res.url) + '" target="_blank" rel="noopener">' + esc(res.title) + "</a>" : "") + "</p></div>";
    }).join("") : "<p>Every lecture is projected at 80% or more.</p>") + "<p><strong>Next session: " + day(next) + "</strong></p>" + '<p class="row"><a class="btn primary" href="#/planner">See your progress</a></p></div>', "Session");
  }
  function route(p) {
    if (!H()) { setTimeout(function () { route(p); }, 0); return; }   /* a page opened directly on #/planner routes before the app has finished starting */
    css(); live = null; bank = {};
    if (!on()) return optIn();
    if (p[0] !== "session") return home();
    if (p[1] === "recall") return recall();
    if (p[1] === "mid" || p[1] === "gap") return block(p[1]);
    if (p[1] === "card") return card();
    return steps();
  }
  window.SinaPlanner = { route: route, on: on, _debug: { build: build, freq: freq, get: get, set: set } };
})();
