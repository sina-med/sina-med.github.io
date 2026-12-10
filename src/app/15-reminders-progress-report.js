  /* ---------- study reminders (Web Push) ---------- */
  function b64u(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); var r = atob(s + "===".slice((s.length + 3) % 4)), a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function pushOK() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function standalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone; }
  /* the next dated midterm of this year, so the reminder can say "Physiology midterm in 3 days".
     It rides inside the subscription JSON (the Push tab keeps that column whole; the push service ignores extra keys). */
  function remindMid() {
    var t = today(), m = (typeof progMidterms === "function" ? progMidterms() : []).filter(function (x) { return x.date && x.date >= t; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; })[0];
    return m ? { mid: /midterm/i.test(m.title) ? m.title : m.title + " midterm", md: m.date } : null;
  }
  function remindPost(r, sub) {
    var x = remindMid(); if (x) sub.sina = x; else delete sub.sina;
    return fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "sub", sub: sub, h: r.h, m: r.m, tz: new Date().getTimezoneOffset(), daily: r.daily, review: r.review, due: remindDue(r) }) });
  }
  /* what will be due at the next reminder: today's if it has not gone off yet, otherwise tomorrow's */
  function remindDue(r) { var n = new Date(), past = n.getHours() * 60 + n.getMinutes() >= (r.h || 0) * 60 + (r.m || 0); return allDue(dayNo() + (past ? 1 : 0)); }
  function remindSync() {
    var r = store.get("sina:remind", null);
    if (!r || !r.on || !S.api || !pushOK() || Notification.permission !== "granted") return;
    var due = remindDue(r), mk = JSON.stringify(remindMid()); if (r.synced === today() && r.sdue === due && r.smid === mk) return;
    navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
      if (!sub) return;
      remindPost(r, sub.toJSON()).then(function () { r.synced = today(); r.sdue = due; r.smid = mk; store.set("sina:remind", r); });
    }).catch(function () {});
  }
  function hhmm(r) { return ("0" + r.h).slice(-2) + ":" + ("0" + r.m).slice(-2); }
  function remindTurnOn(r) {
    return Notification.requestPermission().then(function (p) {
      if (p !== "granted") throw new Error("Notifications were not allowed.");
      return navigator.serviceWorker.ready;
    }).then(function (reg) {
      return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(S.vapid) }); });
    }).then(function (sub) { return remindPost(r, sub.toJSON()); }).then(function () {
      r.on = true; r.synced = today(); r.sdue = remindDue(r); r.smid = JSON.stringify(remindMid()); store.set("sina:remind", r);
    });
  }

  /* ---------- reminder nudge: offered at a good moment (a finished quiz, a streak), never more than once a day,
     not for a week after "Not now", and never again after three "Not now"s ---------- */
  function remindNudgeOK() {
    var r = store.get("sina:remind", null), n = store.get("sina:rnudge", {});
    if ((r && r.on) || !S.api || !S.vapid || (n.no || 0) >= 3 || n.d === today()) return false;
    if (n.x && dayNo() - n.x < 7) return false;
    if (isIOS() && !standalone()) return true;   /* offer the home-screen step instead */
    return pushOK() && Notification.permission !== "denied";
  }
  /* the time they are studying now, as tomorrow's reminder: rounded to the half hour, between 07:00 and 22:00 */
  function remindSlot() {
    var d = new Date(), t = Math.round((d.getHours() * 60 + d.getMinutes()) / 30) * 30;
    t = Math.max(7 * 60, Math.min(22 * 60, t)); return { h: Math.floor(t / 60), m: t % 60 };
  }
  function remindNudge(after, where, streak) {
    if (!after || !remindNudgeOK()) return;
    var n = store.get("sina:rnudge", {}); n.d = today(); store.set("sina:rnudge", n);
    var sl = remindSlot(), r = { on: false, h: sl.h, m: sl.m, daily: true, review: true };
    var m = remindMid(), dl = m ? midDaysLeft({ date: m.md }) : null, due = allDue(dayNo() + 1), bits = [];
    if (m && dl !== null && dl >= 1 && dl <= 14) bits.push(esc(m.mid) + (dl === 1 ? " is tomorrow" : " in " + dl + " days"));
    if (due) bits.push(due + " review" + (due > 1 ? "s" : "") + " due tomorrow");
    var ios = isIOS() && !standalone();
    var head = streak >= 2 ? "Keep your " + streak + "-day streak going" : "Study at this time tomorrow?";
    var body = ios ? "On iPhone, reminders work once Sina is on your home screen."
      : "One notification a day at <b>" + hhmm(r) + "</b>" + (bits.length ? ": " + bits.join(" · ") : ", with what is due that day") + ".";
    after.insertAdjacentHTML("afterend", '<div class="rnudge" role="region" aria-label="Study reminder"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.6L4.3 16h15.4L18 12.6V9a6 6 0 0 0-6-6Zm-2 15a2 2 0 0 0 4 0"/></svg>' +
      '<div class="rn-t"><p class="rn-h">' + head + '</p><p class="rn-b">' + body + '</p><div class="row">' +
      (ios ? '<a class="btn primary small" href="#/install">Add to home screen</a>' : '<button type="button" class="btn primary small rn-on">Remind me at ' + hhmm(r) + '</button><a class="linkbtn rn-other" href="#/reminders">Other time</a>') +
      '<button type="button" class="linkbtn rn-no">Not now</button></div><p class="rn-msg" role="status"></p></div></div>');
    var box = after.nextElementSibling;
    try { ev("remind-nudge", where); } catch (e) {}
    box.querySelector(".rn-no").onclick = function () {
      var n2 = store.get("sina:rnudge", {}); n2.x = dayNo(); n2.no = (n2.no || 0) + 1; store.set("sina:rnudge", n2);
      try { ev("remind-dismiss", where); } catch (e) {}
      box.remove();
    };
    var on = box.querySelector(".rn-on");
    if (on) on.onclick = function () {
      on.disabled = true; box.querySelector(".rn-msg").textContent = "Turning on…";
      remindTurnOn(r).then(function () {
        try { ev("remind-on", where); } catch (e) {}
        box.querySelector(".rn-t").innerHTML = '<p class="rn-h">Reminders on</p><p class="rn-b">Every day at ' + hhmm(r) + '. Change it any time in <a href="#/reminders">Reminders</a>.</p>';
      }).catch(function (e) { on.disabled = false; box.querySelector(".rn-msg").textContent = (e && e.message) || "Could not turn reminders on."; });
    };
  }
  function remindersView() {
    var r = store.get("sina:remind", null) || { on: false, h: 19, m: 0, daily: true, review: true };
    var html = '<div class="wrap rem"><p class="crumbs"><a href="#/">Home</a> / Reminders</p><h1>Study reminders</h1>' +
      '<p class="meta">One notification a day at the time you choose: your reviews when some are due, otherwise a nudge for daily practice. Only this device gets them.</p>';
    var block = "";
    if (!S.api || !S.vapid) block = "Reminders are not available yet.";
    else if (isIOS() && !standalone()) block = 'On iPhone and iPad, notifications only work when Sina is opened from the home screen. <a href="#/install">Add Sina to your home screen</a>, open it from the icon, then come back here.';
    else if (!pushOK()) block = "This browser cannot show notifications. Try Chrome, or Safari from the home screen.";
    else if (Notification.permission === "denied") block = "Notifications are blocked for Sina. Allow them in your browser or phone settings, then reload this page.";
    var t = ("0" + r.h).slice(-2) + ":" + ("0" + r.m).slice(-2);
    html += (block ? '<p class="rem-block">' + block + "</p>" : "") +
      '<div class="rem-card"' + (block ? ' aria-disabled="true"' : "") + '><label class="rem-row"><span>Remind me at</span><input type="time" id="rm-t" value="' + t + '"' + (block ? " disabled" : "") + "></label>" +
      '<label class="rem-row"><input type="checkbox" id="rm-rv"' + (r.review ? " checked" : "") + (block ? " disabled" : "") + '><span>Reviews due: questions and flashcards (spaced repetition)</span></label>' +
      '<label class="rem-row"><input type="checkbox" id="rm-dl"' + (r.daily ? " checked" : "") + (block ? " disabled" : "") + '><span>Daily practice, on days with nothing to review</span></label>' +
      '<div class="row"><button class="btn primary" id="rm-on"' + (block ? " disabled" : "") + ">" + (r.on ? "Save" : "Turn on reminders") + "</button>" + (r.on ? '<button class="btn" id="rm-test">Send a test</button><button class="btn" id="rm-off">Turn off</button>' : "") + "</div>" +
      '<p class="meta" id="rm-msg">' + (r.on ? "Reminders are on at " + t + "." : "") + "</p></div>" +
      '<p class="meta">Due today: ' + allDue() + ' (questions and flashcards). <a href="#/review">Open the review</a>.</p></div>';
    setView(html, "Reminders");
    var msg = document.getElementById("rm-msg");
    function read() { var v = (document.getElementById("rm-t").value || "19:00").split(":"); r.h = +v[0] || 0; r.m = +v[1] || 0; r.review = document.getElementById("rm-rv").checked; r.daily = document.getElementById("rm-dl").checked; }
    var on = document.getElementById("rm-on");
    if (on) on.onclick = function () {
      read(); msg.textContent = "Turning on…";
      remindTurnOn(r).then(function () {
        remindersView();
        toast("Reminders on. You'll get one a day at " + hhmm(r) + ".");
      }).catch(function (e) { msg.textContent = (e && e.message) || "Could not turn reminders on."; });
    };
    var tb = document.getElementById("rm-test");
    if (tb) tb.onclick = function () { navigator.serviceWorker.ready.then(function (reg) { reg.showNotification("Sina: test reminder", { body: "This is how your reminder will look.", icon: "icons/icon-192.png", badge: "icons/icon-192.png", data: { url: "#/review" } }); }); };
    var off = document.getElementById("rm-off");
    if (off) off.onclick = function () {
      navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        if (sub) { fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "unsub", endpoint: sub.endpoint }) }); return sub.unsubscribe(); }
      }).catch(function () {}).then(function () { r.on = false; store.set("sina:remind", r); remindersView(); toast("Reminders off."); });
    };
  }

  function mistakesView() {
    var list = mistakeList(), by = {};
    list.forEach(function (m) { (by[m.e.lid] = by[m.e.lid] || []).push(m); });
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/progress">My progress</a> / Redo my mistakes</p><h1>Redo my mistakes</h1>' +
      '<p class="meta">Every question you got wrong, from any quiz. Answer it right and it leaves the list.</p>';
    if (!list.length) { setView(html + '<p class="empty-note">No mistakes to redo. Do some quizzes and the ones you miss will show up here.</p></div>', "Redo my mistakes"); return; }
    /* topics you keep missing: wrong questions grouped by the summary section that teaches them (2 or more) */
    var topics = {};
    list.forEach(function (m) {
      var L = S.lectures[m.e.lid], k = L && L.summary ? secSection(m.e.q, m.e.lid) : -1; if (k < 0) return;
      var id = m.e.lid + "#" + k; (topics[id] = topics[id] || { lid: m.e.lid, k: k, items: [] }).items.push(m);
    });
    var tops = Object.keys(topics).map(function (id) { return topics[id]; }).filter(function (t) { return t.items.length >= 2; })
      .sort(function (a, b) { return b.items.length - a.items.length; }).slice(0, 8);
    if (tops.length) html += '<section class="mk-topics" aria-labelledby="mk-top-h"><h2 id="mk-top-h">Topics you keep missing</h2><p class="meta">The same idea, missed in several questions.</p><ul>' +
      tops.map(function (t, i) {
        var L = S.lectures[t.lid];
        return '<li><div class="mt-t"><b>' + esc(L.summary[t.k].title) + "</b><span>" + esc(srcTitle(t.lid)) + " \u00b7 " + t.items.length + ' questions wrong</span></div><div class="mt-b"><a class="btn small" href="#/lecture/' + esc(t.lid) + "/summary/" + t.k + '">Read it</a><button class="btn small primary" type="button" data-top="' + i + '">Drill these</button></div></li>';
      }).join("") + "</ul></section>";
    html += '<div class="row" style="margin:0.4rem 0 1rem"><button class="btn primary" id="mk-all">Redo all ' + list.length + '</button><button class="btn" id="mk-clear">Clear the list</button></div><ul class="mk-list">' +
      Object.keys(by).sort(function (a, b) { return by[b].length - by[a].length; }).map(function (lid) {
        return '<li><button class="mk-row" data-l="' + esc(lid) + '"><span>' + esc(srcTitle(lid)) + '</span><span class="qn">' + by[lid].length + "</span></button></li>";
      }).join("") + '</ul><div id="mkq"></div></div>';
    setView(html, "Redo my mistakes");
    function start(items) {
      var pool = shuffle(items).map(function (m) { var c = shuffleQ(m.e.q); var d = {}; for (var k in c) d[k] = c[k]; d._k = m.k; d._lid = m.e.lid; d._fig = m.e.fig; d._from = srcTitle(m.e.lid); return d; });
      var box = document.getElementById("mkq"); app.querySelectorAll(".mk-list, .row, .mk-topics").forEach(function (el) { el.hidden = true; });
      questionsPanel(box, { id: "mistakes", mcqs: pool }); box.scrollIntoView({ block: "start" });
    }
    document.getElementById("mk-all").onclick = function () { start(list); };
    document.getElementById("mk-clear").onclick = function () { if (confirm("Clear all saved mistakes?")) { store.set("sina:mistakes", {}); mistakesView(); } };
    app.querySelectorAll(".mk-row").forEach(function (b) { b.onclick = function () { start(by[b.dataset.l]); }; });
    app.querySelectorAll("[data-top]").forEach(function (b) { b.onclick = function () { start(tops[+b.dataset.top].items); }; });
  }

  /* ---------- weak spots: the lectures you get wrong most, then a quiz built from them ---------- */
  function weakData(onlyMid) {
    var st = store.get("sina:stats", {}), mk = store.get("sina:mistakes", {}), rt = store.get("sina:right", {}), idx = qIndex(), mid = progMidterms()[0], scope = null;
    if (onlyMid && mid) { scope = {}; mid.groups.forEach(function (g) { g.items.forEach(function (id) { scope[id] = 1; }); }); }
    var byL = {};
    Object.keys(idx).forEach(function (k) { var e = idx[k]; if (!S.lectures[e.lid] || !inProgram(e.lid) || (scope && (!scope[e.lid] || qOffMid(e.lid, e.q)))) return; (byL[e.lid] = byL[e.lid] || []).push(k); });
    var rows = Object.keys(byL).filter(function (lid) { return st[lid] && st[lid][0] >= 3; }).map(function (lid) {
      var a = st[lid][0], r = st[lid][1], miss = byL[lid].filter(function (k) { return mk[k]; }).length;
      return { lid: lid, a: a, r: r, pct: Math.round(r / a * 100), score: (r + 1) / (a + 2), miss: miss, keys: byL[lid] };
    }).sort(function (x, y) { return x.score - y.score || y.miss - x.miss; });
    var untried = Object.keys(byL).filter(function (lid) { return !st[lid] || st[lid][0] < 3; });
    return { rows: rows, weak: rows.filter(function (x) { return x.pct < 90; }).slice(0, 5), untried: untried, mid: mid, scope: !!scope, mk: mk, rt: rt, idx: idx };
  }
  function weakView(arg) {
    var mid = progMidterms()[0], only = arg === "midterm" || (arg !== "all" && !!mid && store.get("sina:weakMid", true));
    var W = weakData(only), N = 20;
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/progress">My progress</a> / Weak spots</p><h1>Weak spots</h1>' +
      '<p class="lede-s">Your 5 lectures with the lowest score so far, and a quiz built from them: your past mistakes first, then questions you have not got right yet.</p>';
    if (mid) html += '<div class="chips quick wk-scope" role="group" aria-label="Which lectures"><button type="button" data-w="midterm" aria-pressed="' + only + '"' + (only ? ' class="on"' : "") + ">" + esc(mid.title) + ' lectures</button><button type="button" data-w="all" aria-pressed="' + !only + '"' + (!only ? ' class="on"' : "") + ">All lectures</button></div>";
    if (!W.weak.length) {
      html += '<p class="empty-note">' + (W.rows.length ? "No weak spots: you score 90% or more in every lecture you have practised" + (W.scope ? " for this midterm" : "") + ". Well done." : "Not enough answers yet. Answer at least 3 questions in a few lectures" + (W.scope ? " from this midterm" : "") + " and your weak spots will show here.") + "</p>";
      if (W.untried.length) html += '<p class="meta">Fewer than 3 answers so far: ' + W.untried.slice(0, 8).map(function (lid) { return '<a href="#/subject/' + S.lectures[lid].subject + "/questions/" + lid + '">' + esc(lectureTitle(lid) || S.lectures[lid].title) + "</a>"; }).join(", ") + (W.untried.length > 8 ? "…" : "") + ".</p>";
      setView(html + "</div>", "Weak spots"); wkWire(); return;
    }
    html += '<ol class="wk-list">' + W.weak.map(function (x) {
      var tone = x.pct < 50 ? "low" : x.pct < 75 ? "mid" : "good";
      return '<li><a href="#/subject/' + S.lectures[x.lid].subject + "/questions/" + x.lid + '"><span class="wk-name">' + esc(lectureTitle(x.lid) || S.lectures[x.lid].title) + '</span><span class="wk-num">' + x.pct + "% right · " + x.r + "/" + x.a + (x.miss ? " · " + x.miss + " to redo" : "") + '</span><span class="pb-track"><span class="pb-fill ' + tone + '" style="--w:' + Math.max(2, x.pct) + '%"></span></span></a><label class="wk-pick"><input type="checkbox" class="wk-chk" value="' + x.lid + '" checked><span>Quiz</span></label></li>';
    }).join("") + "</ol>" +
      '<p class="meta wk-hint">Tick the lectures to include in the quiz, or tap a lecture to practise it on its own.</p><div class="row"><button class="btn primary" id="wk-go" type="button">Start the weak-spot quiz (' + N + " questions)</button></div>" +
      (W.untried.length ? '<p class="meta">Fewer than 3 answers so far' + (W.scope ? " in this midterm" : "") + ": " + W.untried.slice(0, 6).map(function (lid) { return '<a href="#/subject/' + S.lectures[lid].subject + "/questions/" + lid + '">' + esc(lectureTitle(lid) || S.lectures[lid].title) + "</a>"; }).join(", ") + (W.untried.length > 6 ? "…" : "") + ".</p>" : "") +
      '<div id="wkq"></div></div>';
    setView(html, "Weak spots"); wkWire(); animateRings();
    var goB = document.getElementById("wk-go");
    function chosen() { var on = {}; app.querySelectorAll(".wk-chk").forEach(function (c) { if (c.checked) on[c.value] = 1; }); return W.weak.filter(function (x) { return on[x.lid]; }); }
    function wkLabel() { var c = chosen(), n = Math.min(N, c.reduce(function (a, x) { return a + x.keys.length; }, 0)); goB.disabled = !c.length; goB.textContent = c.length ? "Start the weak-spot quiz (" + n + " questions" + (c.length < W.weak.length ? ", " + c.length + " lecture" + (c.length > 1 ? "s" : "") : "") + ")" : "Tick at least one lecture"; }
    app.querySelectorAll(".wk-chk").forEach(function (c) { c.onchange = wkLabel; }); wkLabel();
    goB.onclick = function () {
      /* weakest lectures get more questions: weights 5,4,3,2,1 */
      var picked = chosen(), tot = 0, ws = picked.map(function (x, i) { var w = picked.length - i; tot += w; return w; }), pool = [], used = {};
      picked.forEach(function (x, i) {
        var want = Math.max(1, Math.round(N * ws[i] / tot));
        var miss = shuffle(x.keys.filter(function (k) { return W.mk[k]; })), notyet = shuffle(x.keys.filter(function (k) { return !W.mk[k] && !W.rt[k]; })), rest = shuffle(x.keys.filter(function (k) { return !W.mk[k] && W.rt[k]; }));
        miss.concat(notyet, rest).slice(0, want).forEach(function (k) { if (!used[k]) { used[k] = 1; pool.push(k); } });
      });
      pool = shuffle(pool).slice(0, N).map(function (k) { var e = W.idx[k], c = shuffleQ(e.q), d = {}; for (var j in c) d[j] = c[j]; d._k = k; d._lid = e.lid; d._fig = e.fig; d._from = lectureTitle(e.lid) || S.lectures[e.lid].title; return d; });
      var box = document.getElementById("wkq"); app.querySelectorAll(".wk-list, .row, .wk-scope, .lede-s, .wrap > .meta, .wk-hint").forEach(function (el) { el.hidden = true; });
      questionsPanel(box, { id: "weak", _title: "Weak-spot quiz", mcqs: pool }); box.scrollIntoView({ block: "start" });
    };
  }
  function wkWire() { app.querySelectorAll("[data-w]").forEach(function (b) { b.onclick = function () { store.set("sina:weakMid", b.dataset.w === "midterm"); weakView(b.dataset.w); }; }); }

  /* ---------- My progress ---------- */
  function streakDays() {
    var days = store.get("sina:days", []), n = 0, d = new Date();
    if (days[days.length - 1] !== today()) d.setDate(d.getDate() - 1);
    for (;;) { var s = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); if (days.indexOf(s) < 0) break; n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  /* what js/friends.js needs from the app: read-only views of progress, never the answers themselves */
  window.SinaApp = {
    prog: function () { return PROG; }, streak: function () { return streakDays(); }, today: function () { return today(); },
    subjects: function () { return progSubjects(); }, midterms: function () { return progMidterms(); },
    lectureTitle: function (id) { return lectureTitle(id) || (S.lectures[id] || {}).title || id; },
    qKey: function (q) { return qKey(q); }, toast: function (m, ms) { toast(m, ms); }, redraw: function () { try { renderDrawer(); } catch (e) {} },
    clinidle: function () { try { if (!wlOn()) return null; var n = wlDay(), st = wlAll()[n]; return st && st.done && st.live ? { day: n, score: st.score, squares: wlSquares(st) } : null; } catch (e) { return null; } }
  };
  function ringSVG(pct, label) {
    var C = 2 * Math.PI * 42;
    return '<svg class="pring" viewBox="0 0 100 100" aria-label="' + esc(label) + '"><circle class="bg" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + (C * (1 - (pct || 0) / 100)) + '"/><text x="50" y="57"' + (pct === null ? ' class="pr-none"' : "") + ">" + (pct === null ? "–" : pct + "%") + "</text></svg>";
  }
  function progressView() {
    var st = store.get("sina:stats", {}), seen = 0, ok = 0, rows = [];
    Object.keys(st).forEach(function (lid) { if (!inProgram(lid)) return; seen += st[lid][0]; ok += st[lid][1]; rows.push({ lid: lid, n: st[lid][0], ok: st[lid][1], pct: Math.round(st[lid][1] / st[lid][0] * 100) }); });
    var acc = seen ? Math.round(ok / seen * 100) : 0, mk = mistakeList().length, streak = streakDays();
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / My progress</p><h1>My progress</h1><p class="meta">' + (window.SinaSync && SinaSync.acc() ? "Saved on this device and synced to your Sina account." : 'Saved on this device only. <a href="#/account">Create an account</a> to keep it on all your devices.') + '</p>' +
      '<div class="prog-top"><div class="prog-card">' + ringSVG(seen ? acc : null, seen ? "Overall accuracy" : "No answers yet") + '<span>' + (seen ? "Overall accuracy" : "No answers yet") + '</span></div>' +
      '<div class="prog-card"><b class="big">' + seen + '</b><span>questions answered</span></div>' +
      '<div class="prog-card"><b class="big">' + streak + '</b><span>day' + (streak === 1 ? "" : "s") + " in a row</span></div>" +
      '<div class="prog-card"><b class="big">' + mk + '</b><span>mistakes to redo</span>' + (mk ? '<a class="btn small primary" href="#/mistakes">Redo them</a>' : "") + "</div></div>" +
      '<h2>Flashcard heatmap</h2><p class="meta">Lecture flashcards you rated each day. ' + (fcDue() ? '<a href="#/review">' + fcDue() + " due today</a>." : "") + "</p>" + heatHTML(store.get("sina:fclog", {}), "flashcards");
    if (!rows.length) { setView(html + '<p class="empty-note">Nothing yet. Answer some questions and your scores per lecture will appear here.</p></div>', "My progress"); animateRings(); heatWire(app); return; }
    var weak = rows.filter(function (r) { return r.n >= 5; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 5);
    if (weak.length) html += '<h2>Weakest lectures</h2><p class="meta">Lowest accuracy, at least 5 questions answered.</p>' + barList(weak);
    var subs = {};
    rows.forEach(function (r) { var s = srcSubject(r.lid); (subs[s] = subs[s] || []).push(r); });
    Object.keys(subs).forEach(function (sid) {
      var sb = subjectById(sid); html += "<h2>" + esc(sb ? sb.name : sid) + "</h2>" + barList(subs[sid].sort(function (a, b) { return a.pct - b.pct; }));
    });
    setView(html + '<p class="row" style="margin-top:1.2rem"><a class="btn" href="#/weak">Weak spots: quiz my 5 weakest lectures</a></p><p class="src" style="margin-top:1.5rem"><button class="btn small" id="prog-reset">Reset my progress</button></p></div>', "My progress");
    animateRings(); heatWire(app);
    document.getElementById("prog-reset").onclick = function () { if (confirm("Reset all progress saved on this device?")) { ["sina:stats", "sina:mistakes", "sina:days"].forEach(function (k) { store.set(k, k === "sina:days" ? [] : {}); }); progressView(); } };
    function barList(list) {
      return '<ul class="pbars">' + list.map(function (r) {
        var href = S.lectures[r.lid] ? "#/practice/" + srcSubject(r.lid) + "/lectures/" + r.lid : "#/paper/" + r.lid;
        var tone = r.pct >= 80 ? "good" : r.pct >= 60 ? "mid" : "low";
        return '<li><a href="' + href + '"><span class="pb-name">' + esc(srcTitle(r.lid)) + '</span><span class="pb-num">' + r.pct + "% · " + r.ok + "/" + r.n + '</span><span class="pb-track"><span class="pb-fill ' + tone + '" style="--w:' + r.pct + '%"></span></span></a></li>';
      }).join("") + "</ul>";
    }
  }
  function animateRings() {
    requestAnimationFrame(function () { app.querySelectorAll(".pring .fg").forEach(function (c) { c.style.strokeDashoffset = c.getAttribute("data-to"); }); app.querySelectorAll(".pb-fill").forEach(function (f) { f.classList.add("go"); }); });
  }

  /* ---------- report a mistake ---------- */
  /* report dialog: a note and, optionally, a picture (screenshot or photo of the slide) */
  function shrinkImage(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var k = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = function () { cb(null); };
      img.src = fr.result;
    };
    fr.onerror = function () { cb(null); };
    fr.readAsDataURL(file);
  }
  function reportDialog(q, src, ans) {
    var pic = null, v = document.createElement("div");
    v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Report a mistake");
    v.innerHTML = '<div class="rdlg-box"><h2>Report a mistake</h2><p class="meta">' + esc(q.q) + '</p>' +
      '<label class="rdlg-l" for="rd-note">What is wrong?</label><textarea id="rd-note" rows="4" placeholder="For example: answer B is also correct, see slide 12."></textarea>' +
      '<div class="rdlg-pic"><label class="btn small-btn" for="rd-file">Add a picture (optional)</label><input id="rd-file" type="file" accept="image/*" hidden><span id="rd-pn" class="meta"></span></div><img id="rd-prev" alt="" hidden>' +
      '<div class="row"><button class="btn primary" id="rd-send" type="button">Send report</button><button class="btn" id="rd-x" type="button">Cancel</button></div></div>';
    document.body.appendChild(v); document.body.classList.add("noscroll");
    var close = function () { v.remove(); document.body.classList.remove("noscroll"); };
    v.querySelector("#rd-x").onclick = close;
    v.addEventListener("click", function (e) { if (e.target === v) close(); });
    v.querySelector("#rd-note").focus();
    v.querySelector("#rd-file").onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      v.querySelector("#rd-pn").textContent = "Preparing the picture…";
      shrinkImage(f, function (d) {
        pic = d; var pv = v.querySelector("#rd-prev");
        if (d) { pv.src = d; pv.hidden = false; v.querySelector("#rd-pn").textContent = f.name; } else v.querySelector("#rd-pn").textContent = "This picture could not be read.";
      });
    };
    v.querySelector("#rd-send").onclick = function () {
      var b = this; b.disabled = true; b.textContent = "Sending…";
      if (window.SinaReports && window.SinaLabs && SinaLabs.on("planner")) {
        SinaReports.report({ k: q._k || qKey(q), src: q._lid || src, q: q.q, options: q.options, answer: ans, note: v.querySelector("#rd-note").value }, pic || "").then(function (r) {
          if (r === "sent") { close(); toast("Thanks, the report was sent."); }
          else if (r === "pending") { close(); toast("Pending send: saved on this device. Retry it in Exam planner, My reports." + (pic ? " The picture was not kept: report this question again to add it." : ""), 6000); }
          else { b.disabled = false; b.textContent = "Send report"; toast("Could not save the report on this device."); }
        });
        return;
      }
      fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "report", src: q._lid || src, k: q._k || qKey(q), q: q.q, options: q.options, answer: ans, note: v.querySelector("#rd-note").value, img: pic || "" }) })
        .then(function () { close(); toast("Thanks, the report was sent."); }, function () { b.disabled = false; b.textContent = "Send report"; toast("Could not send. Check your connection."); });
    };
  }
  function reportMistake(q, src) {
    var ans = q.answers || [q.answer], LT = "ABCDEFGH";
    var txt = "[Sina report] " + srcTitle(q._lid || src) + "\nQ: " + q.q + "\n" + q.options.map(function (o, n) { return LT[n] + ". " + o; }).join("\n") + "\nSite answer: " + ans.map(function (n) { return LT[n]; }).join(", ") + "\nWhat is wrong: ";
    var form = (document.getElementById("suggest-btn") || {}).href;
    if (S.api) { reportDialog(q, src, ans); return; }
    var done = function () { toast("Question copied. Paste it in the form and say what's wrong.", 4200); if (form && /^https?:/.test(form)) window.open(form, "_blank", "noopener"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
  }

  /* a picture that belongs to the question itself (graph, table, screenshot from a paper) */
  function casesOf(ids) { return (S.cases || []).filter(function (c) { return c.lecs.some(function (l) { return ids.indexOf(l) > -1; }); }); }
  /* case questions with several numbers: show the patient's values as a small chart above the question, so they are easy to read */
  function chartHTML(q) {
    var c = q.chart; if (!c) return "";
    var h = '<div class="qchart">' + (c.who ? '<p class="qc-who">' + esc(c.who) + "</p>" : "");
    if (c.cols) h += '<div class="qc-tw"><table class="qc-t"><thead><tr>' + c.cols.map(function (x) { return "<th scope=\"col\">" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      c.rows.map(function (r) { return "<tr>" + r.map(function (x, k) { return k ? "<td>" + esc(x) + "</td>" : "<th scope=\"row\">" + esc(x) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    else h += '<dl class="qc-v">' + c.rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
    return h + "</div>";
  }
  /* a short follow-up on the same patient, shown once the main question is answered (not scored) */
  function followMount(box, q) {
    var f = q.follow; if (!f || !f.options || !box) return;   /* the per-option drill-down shape is handled by drillMount */
    var ord = f.options.map(function (o, n) { return n; }); for (var k = ord.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = ord[k]; ord[k] = ord[j]; ord[j] = t; }
    var L2 = "ABCDEFGH", w = document.createElement("div"); w.className = "follow";
    w.innerHTML = '<p class="fu-h">Follow-up <span>same patient, not scored</span></p><p class="fu-q">' + esc(f.q) + "</p>" +
      ord.map(function (n, k) { return '<button type="button" class="opt" data-n="' + n + '"><span class="letter">' + L2[k] + "</span><span>" + esc(f.options[n]) + "</span></button>"; }).join("") + '<div class="fu-fb"></div>';
    box.insertBefore(w, box.firstChild);
    var bs = w.querySelectorAll(".opt");
    bs.forEach(function (b) { b.addEventListener("click", function () {
      var pick = +b.dataset.n;
      bs.forEach(function (x) {
        var n = +x.dataset.n; x.disabled = true;
        if (n === f.answer) x.classList.add("correct"); else if (n === pick) x.classList.add("wrong");
        var on = f.notes && f.notes[n]; if (on) x.insertAdjacentHTML("beforeend", '<span class="onote">' + (n === f.answer ? "Correct. " : "Wrong. ") + esc(on) + "</span>");
      });
      if (f.slides) w.querySelector(".fu-fb").innerHTML = slidesHTML({ slides: f.slides });
    }); });
  }
  function caseHTML(q) {
    var c = q.case; if (!c) return "";
    return '<div class="case-box"><p class="case-h"><span>' + esc(c.title) + "</span><span>" + c.n + " of " + c.of + '</span></p><p class="case-stem">' + esc(c.stem) + "</p>" +
      '<figure class="qimg case-img"><img src="' + esc(c.img || "files/cases/" + c.id + ".jpg") + '" alt="Picture for this case" loading="lazy" data-fail="parent"><figcaption>Tap the picture to enlarge it.</figcaption></figure></div>';
  }
  function qimgHTML(q) {
    return [].concat(q.img).map(function (src) { return '<figure class="qimg"><img src="' + esc(src) + '" alt="Picture for this question" loading="lazy"><figcaption>Tap the picture to enlarge it.</figcaption></figure>'; }).join("");
  }
  document.addEventListener("click", function (e) { var im = e.target.closest && e.target.closest(".qimg img"); if (im) { e.preventDefault(); akZoom(im.src, im.alt); } });

