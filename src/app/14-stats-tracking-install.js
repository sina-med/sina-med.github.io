  /* ---------- visitor statistics (GoatCounter) ---------- */
  var gcLast = "", gcQueue = [];
  function gcSend(item) {
    if (window.goatcounter && typeof window.goatcounter.count === "function") { try { window.goatcounter.count(item); } catch (e) {} return true; }
    return false;
  }
  function gcFlush(tries) {
    while (gcQueue.length && gcSend(gcQueue[0])) gcQueue.shift();
    if (gcQueue.length && tries < 40) setTimeout(function () { gcFlush(tries + 1); }, 250);
  }
  function track(path, title, isEvent) {
    var item = { path: path, title: title || path, event: !!isEvent };
    gcQueue.push(item); gcFlush(0);
  }
  /* ---------- usage events: which actions people use (one count per action, no personal data) ---------- */
  var evSeen = {};
  window.addEventListener("hashchange", function () { evSeen = {}; });
  function ev(name, extra, once) {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean), where = parts[0] === "subject" && parts[3] ? parts[3] : parts[0] === "lecture" || parts[0] === "subject" || parts[0] === "paper" || parts[0] === "practice" ? parts.slice(0, 2).join("-") : (parts[0] || "home");
    var path = "/event/" + name + (extra ? "/" + extra : ""), key = path + "@" + where;
    if (once && evSeen[key]) return; evSeen[key] = 1;
    track(path, name.replace(/-/g, " ") + (extra ? ": " + extra : "") + " · " + where + " | " + progName(), true);
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("a, button, summary"); if (!el) return;
    var id = el.id, m;
    try {
      if (id === "qstart") ev("quiz-start");
      else if (id === "xgo") ev("exam-start");
      else if (id === "xsub") ev("exam-submit");
      else if (id === "wk-go") ev("weak-quiz");
      else if (id === "mk-all" || el.classList.contains("mk-row")) ev("redo-mistakes");
      else if (id === "rv-go") ev("review-start");
      else if (id === "fcshow" || el.closest(".fcard")) ev("flashcards", "", true);
      else if (id === "rep") ev("report-open");
      else if (id === "rd-send") ev("report-sent");
      else if (el.hasAttribute("data-pdf")) ev("pdf-download");
      else if (el.tagName === "SUMMARY" && el.parentNode.classList.contains("slide-ref")) ev("slide-explain", "", true);
      else if (el.dataset && el.dataset.mode) ev("anking-mode", el.dataset.mode === "c" ? "flashcards" : "questions");
      else if (el.dataset && el.dataset.themeChoice) ev("theme", el.dataset.themeChoice);
      else if (el.classList.contains("qtile")) ev("home-tile", (el.getAttribute("href") || "").replace(/^#\/?/, "").split("/")[0] || "continue");
      else if (el.closest("#search-results")) ev("search-open");
      else if (el.tagName === "A" && /^https?:/.test(el.getAttribute("href") || "") && (m = el.hostname) && m !== location.hostname) ev("out", m.replace(/^www\./, ""));
    } catch (err) {}
  }, true);
  function trackView() {
    var path = "/" + location.hash.replace(/^#\/?/, "");
    if (path === gcLast) return;
    gcLast = path;
    var parts = path.split("/").filter(Boolean), title = "Home";
    if (parts[0] === "lecture" && S.lectures[parts[1]]) title = S.lectures[parts[1]].title + (parts[2] ? " (" + parts[2] + ")" : "");
    else if (parts[0] === "subject") { var sb = subjectById(parts[1]); title = sb ? sb.name : path; }
    else if (parts.length) title = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
    track(path, title + " | " + progName(), false);
  }


  /* ---------- study tracking: per-lecture accuracy, mistakes to redo, active days (all on this device) ---------- */
  function toast(msg, ms) {
    var t = document.getElementById("toast") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "toast", className: "toast", role: "status" }));
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, ms || 2800);
  }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function trackAnswer(q, src, ok) {
    if (/^mix:[^:+]+:smart$/.test(src)) return; /* Smart MCQ beta sessions keep their own local history: never touch synced progress */
    var k = q._k || qKey(q), lid = q._lid || src;
    var asked = store.get("sina:asked", {}); asked[k] = dayNo(); store.set("sina:asked", asked);
    if (!lid || /^mix:|^mistakes/.test(lid)) return;
    var st = store.get("sina:stats", {}), e = st[lid] || (st[lid] = [0, 0]); e[0]++; if (ok) e[1]++; store.set("sina:stats", st);
    var mk = store.get("sina:mistakes", {}); if (ok) delete mk[k]; else mk[k] = { l: lid, t: Date.now() }; store.set("sina:mistakes", mk);
    /* spaced repetition: a missed question comes back tomorrow, then after 3, 7, 16 and 35 days each time it is answered right */
    var sr = store.get("sina:srs", {}), INT = [1, 3, 7, 16, 35];
    if (!ok) sr[k] = [0, dayNo() + 1, lid];
    else if (sr[k]) { var bx = sr[k][0] + 1; if (bx >= INT.length) delete sr[k]; else sr[k] = [bx, dayNo() + INT[bx], lid]; }
    store.set("sina:srs", sr);
    if (ok) { var rt = store.get("sina:right", {}); if (!rt[k]) { rt[k] = lid; store.set("sina:right", rt); } }
    var days = store.get("sina:days", []), d = today(); if (days[days.length - 1] !== d) { days.push(d); store.set("sina:days", days.slice(-120)); }
  }
  var QIDX = null;
  function qIndex() {
    if (QIDX) return QIDX;
    QIDX = {};
    Object.keys(S.lectures).forEach(function (lid) { var L = S.lectures[lid], fig = L.visual && L.visual.figure; (L.mcqs || []).forEach(function (q) { if (q.target && !fig && !photoFor(lid, q.target)) return; QIDX[qKey(q)] = { q: q, lid: lid, fig: fig }; }); });
    (S.papers || []).forEach(function (p) { (p.questions || []).forEach(function (q) { QIDX[qKey(q)] = { q: q, lid: p.id }; }); });
    return QIDX;
  }
  function srcTitle(lid) { if (S.lectures[lid]) return lectureTitle(lid) || S.lectures[lid].title || lid; var p = (S.papers || []).filter(function (x) { return x.id === lid; })[0]; return p ? p.title + (p.year ? " (" + p.year + ")" : "") : lid; }
  function srcSubject(lid) { if (S.lectures[lid]) return S.lectures[lid].subject; var p = (S.papers || []).filter(function (x) { return x.id === lid; })[0]; return p ? p.subject : ""; }
  function inProgram(lid) { var sb = subjectById(srcSubject(lid)); return sb && (sb.program || S.DEFAULT_PROGRAM) === PROG; }
  function mistakeList() {
    var mk = store.get("sina:mistakes", {}), idx = qIndex(), out = [];
    Object.keys(mk).forEach(function (k) { var e = idx[k]; if (e && inProgram(e.lid)) out.push({ k: k, e: e }); });
    return out;
  }
  /* ---------- add Sina to the home screen ---------- */
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; var b = document.getElementById("inst-now"); if (b) b.hidden = false; });
  function installView() {
    var ua = navigator.userAgent, ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), droid = /Android/.test(ua);
    var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
    var share = '<svg class="inst-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
    var dots = '<svg class="inst-ico" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-label="Menu"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
    var iosSteps = '<ol class="inst-steps">' +
      '<li>Open <b>sina-med.github.io</b> in <b>Safari</b>.</li>' +
      '<li>Tap the <b>Share</b> button ' + share + ' (bottom of the screen on iPhone, top right on iPad, next to the address).</li>' +
      '<li>Scroll down and tap <b>Add to Home Screen</b>. If you don’t see it, tap <b>Edit Actions</b> at the bottom and add it.</li>' +
      '<li>Keep the name <b>Sina</b> and tap <b>Add</b>.</li>' +
      '<li>Open Sina from the new icon. It opens full screen, like an app.</li></ol>' +
      '<p class="meta">On iPhone and iPad the icon keeps its own saved progress, separate from Safari. Add it once and keep using the icon.</p>';
    var droidSteps = '<ol class="inst-steps">' +
      '<li>Open <b>sina-med.github.io</b> in <b>Chrome</b>.</li>' +
      '<li>Tap the menu ' + dots + ' at the top right.</li>' +
      '<li>Tap <b>Add to Home screen</b> (on some phones it says <b>Install app</b>).</li>' +
      '<li>Tap <b>Install</b> or <b>Add</b>, then confirm.</li>' +
      '<li>Open Sina from the new icon on your home screen.</li></ol>' +
      '<p class="meta">Samsung Internet: tap the menu ≡ at the bottom, then <b>Add page to</b> → <b>Home screen</b>.</p>';
    var html = '<div class="wrap inst"><p class="crumbs"><a href="#/">Home</a> / Add to home screen</p><h1>Add Sina to your home screen</h1>' +
      '<p class="meta">Sina then opens like an app, full screen, and works offline once loaded.</p>' +
      (standalone ? '<p class="inst-ok">You’re already using Sina from your home screen.</p>' : "") +
      '<button class="btn primary" id="inst-now"' + (installEvt ? "" : " hidden") + '>Install Sina</button>' +
      '<div class="inst-tabs" role="tablist"><button role="tab" data-os="ios">iPhone &amp; iPad</button><button role="tab" data-os="android">Android</button></div>' +
      '<section class="inst-pane" data-os="ios">' + iosSteps + '</section><section class="inst-pane" data-os="android">' + droidSteps + '</section>' + '</div>';
    setView(html, "Add to home screen");
    function pick(os) {
      document.querySelectorAll(".inst-tabs button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.os === os)); });
      document.querySelectorAll(".inst-pane").forEach(function (p) { p.hidden = p.dataset.os !== os; });
    }
    document.querySelectorAll(".inst-tabs button").forEach(function (b) { b.addEventListener("click", function () { pick(b.dataset.os); }); });
    pick(droid ? "android" : "ios");
    var ib = document.getElementById("inst-now");
    ib.addEventListener("click", function () { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.then(function () { installEvt = null; ib.hidden = true; }); });
  }

  /* ---------- spaced repetition: reviews due today ---------- */
  function dueList(day) {
    var sr = store.get("sina:srs", {}), idx = qIndex(), d = day == null ? dayNo() : day, out = [];
    Object.keys(sr).forEach(function (k) { var e = idx[k]; if (e && sr[k][1] <= d && inProgram(e.lid)) out.push({ k: k, e: e, box: sr[k][0] }); });
    return out;
  }
  function fcDueHTML() {
    var a = akDue(), sr = store.get("sina:fcsrs", {}), d = dayNo(), by = {};
    for (var k in sr) if (sr[k][0] <= d) { var lid = k.split("|")[0]; if (inProgram(lid)) by[lid] = (by[lid] || 0) + 1; }
    var ls = Object.keys(by);
    if (!a && !ls.length) return "";
    return '<h2 class="rev-h">Flashcards due</h2><ul class="lec-list fc-due-list">' + (a ? '<li><a href="#/anking/review"><span>AnKing Step 1</span><span class="qn">' + a + "</span></a></li>" : "") +
      ls.map(function (lid) { return '<li><a href="#/lecture/' + lid + '/cards"><span>' + esc(lectureTitle(lid) || (S.lectures[lid] && S.lectures[lid].title) || lid) + '</span><span class="qn">' + by[lid] + "</span></a></li>"; }).join("") + "</ul>";
  }
  function reviewView() {
    var list = dueList(), sr = store.get("sina:srs", {}), later = Object.keys(sr).length - list.length, fch = fcDueHTML();
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Review</p><h1>Review due today</h1>' +
      '<p class="meta">Questions you missed come back after 1 day, then 3, 7, 16 and 35 days each time you get them right. Miss one again and it starts over.</p>';
    if (!list.length) { setView(html + fch + (fch ? '<h2 class="rev-h">Questions due</h2>' : "") + '<p class="empty-note">' + (fch ? "No questions due today." : "Nothing due today.") + (later > 0 ? " " + later + " question" + (later > 1 ? "s are" : " is") + " scheduled for later days." : " Questions you miss will be scheduled here.") + '</p><p><a class="btn" href="#/reminders">Set a daily reminder</a></p></div>', "Review"); return; }
    html += fch + (fch ? '<h2 class="rev-h">Questions due</h2>' : "") + '<div class="row" style="margin:.4rem 0 1rem"><button class="btn primary" id="rv-go">Review ' + list.length + " question" + (list.length > 1 ? "s" : "") + '</button><a class="btn" href="#/reminders">Reminders</a></div><div id="rvq"></div></div>';
    setView(html, "Review");
    document.getElementById("rv-go").onclick = function () {
      var pool = shuffle(list).map(function (m) { var c = shuffleQ(m.e.q), d = {}; for (var k in c) d[k] = c[k]; d._k = m.k; d._lid = m.e.lid; d._fig = m.e.fig; d._from = srcTitle(m.e.lid); return d; });
      this.parentNode.hidden = true;
      questionsPanel(document.getElementById("rvq"), { id: "mistakes-review", mcqs: pool });
    };
  }

