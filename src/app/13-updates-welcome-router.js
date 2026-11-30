  /* ---------- what's new ---------- */
  document.addEventListener("click", function (e) { var x = e.target.closest && e.target.closest(".cl-x, .cl-go"); if (!x) return; store.set("sina:clIntro", true); if (x.classList.contains("cl-x")) { var b = x.closest(".cl-ban"); if (b) b.remove(); } });
  function updateNewsDot() {
    /* What's new lives in the menu: its dot shows on the menu button */
    if (window.SinaTabs) SinaTabs.sync();
    var d = document.querySelector("#menu-btn .mdot"); if (d) { d.hidden = !newBadge(); document.getElementById("menu-btn").setAttribute("aria-label", newBadge() ? "Open menu, What's new has news" : "Open menu"); }
    var w = document.getElementById("wl-btn"); if (!w) return;   /* Wardle button: shown when this year has a series; dot until today's case is done */
    var on = wlOn(); w.hidden = !on;
    if (on) { var td = wlAll()[wlDay()]; w.querySelector(".ndot").hidden = !wlCase(wlDay()) || !!(td && td.done); }
  }
  /* home: quick access (continue, mistakes, progress, leaderboard) */
  function quickTiles() {
    var last = store.get("sina:last", null), mk = mistakeList().length, st = store.get("sina:stats", {}), seen = 0, ok = 0;
    Object.keys(st).forEach(function (lid) { if (!inProgram(lid)) return; seen += st[lid][0]; ok += st[lid][1]; });
    var ico = {
      go: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
      redo: '<path d="M4 12a8 8 0 1 0 2.4-5.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      prog: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2" opacity=".3"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M7 12.5h2.5l1.5-3 2 6 1.5-3H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
      weak: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
      wl: '<path d="M6 3v6a5 5 0 0 0 10 0V3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M11 14v2a4 4 0 0 0 8 0v-3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="19" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="2.1"/>',
      lb: '<path d="M7 4h10v4a5 5 0 0 1-10 0z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      cards: '<rect x="3.5" y="7.5" width="12.5" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M8 4.5h10.5a2 2 0 0 1 2 2V17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      fr: '<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="16.5" cy="9" r="2.6" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M16 14.2a4.6 4.6 0 0 1 5 4.8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      paper: '<path d="M7 3h7l4 4v14H7z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M14 3v4h4M10 12h5M10 16h5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>'
    };
    var t = function (href, k, title, sub, cls) { return '<a class="qtile' + (cls ? " " + cls : "") + '" href="' + href + '"><span class="qt-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ico[k] + '</svg></span><span class="qt-t">' + title + '</span><span class="qt-s">' + sub + "</span></a>"; };
    var h = "";
    /* one-time banner announcing Clinidle; gone once dismissed or once a case has been played */
    if (wlOn() && !store.get("sina:clIntro", false) && !Object.keys(wlAll()).length)
      h += '<div class="cl-ban" role="region" aria-label="New: Clinidle"><div class="cl-txt"><p class="cl-k"><span>New</span> Clinidle</p><p>Test your medical knowledge, one case at a time.</p></div>' +
        '<div class="cl-act"><a class="cl-go" href="#/clinidle">Play today\'s patient</a><button type="button" class="cl-x" aria-label="Dismiss">Not now</button></div></div>';
    h += '<nav class="quick" aria-label="Quick access">';
    /* eight tiles, so they fill 4 columns on a computer and 2 on a phone:
       row 1 study (continue, flashcards or review due, past papers, Clinidle), row 2 practise and track (mistakes, weak spots, progress, leaderboard) */
    var rs = resumeInfo();
    if (rs) h += t("#/resume", "go", "Resume quiz", esc(rs.title) + " · " + rs.n + "/" + rs.qs.length, "qt-go");
    else if (last && last.h) h += t(last.h, "go", "Continue", esc(last.t), "qt-go");
    var due = allDue();
    if (due) h += t("#/review", "cards", "Review due", due + " review" + (due > 1 ? "s" : "") + " for today", "qt-hot");
    else {
      /* flashcards of the lecture being studied, else of the first lecture of the year */
      var lm = last && last.h && /^#\/lecture\/([^/]+)/.exec(last.h), fcId = lm && S.lectures[lm[1]] && inProgram(lm[1]) ? lm[1] : firstLecture();
      if (fcId && S.lectures[fcId] && (S.lectures[fcId].cards || []).length) h += t("#/lecture/" + fcId + "/cards", "cards", "Flashcards", esc(lectureTitle(fcId) || S.lectures[fcId].title), "");
    }
    var pids = progSubjects().map(function (x) { return x.id; }), pq = (S.papers || []).filter(function (x) { return pids.indexOf(x.subject) > -1 && x.questions && x.questions.length; }).length;
    if (pq) h += t("#/papers", "paper", "Past papers", pq + " paper" + (pq > 1 ? "s" : "") + " as quizzes", "");
    if (wlOn()) { var wd = wlDay(), wS = wlAll()[wd], wNew = !!wlCase(wd); h += t("#/clinidle", "wl", wNew ? "Clinidle #" + wd : "Clinidle", !wNew ? "Replay past patients" : wS && wS.done ? "Done today · " + fmtPts(wS.score) + " / " + wlCase(wd).stages.length : "Today's patient", wNew && !(wS && wS.done) ? "qt-hot" : ""); }
    h += t("#/mistakes", "redo", "Redo my mistakes", mk ? mk + " question" + (mk > 1 ? "s" : "") + " to redo" : "No mistakes yet", mk ? "qt-hot" : "");
    h += t("#/weak", "weak", "Weak spots", seen >= 6 ? "Quiz your 5 weakest lectures" : "Shows up as you answer", "");
    h += t("#/progress", "prog", "My progress", seen ? Math.round(ok / seen * 100) + "% accuracy · " + seen + " answered" : "Start a quiz to track it");
    if (window.SinaFriends && SinaFriends.on()) { var fs = SinaFriends.summary ? SinaFriends.summary() : { req: 0, n: 0 }; h += t("#/friends", "fr", "Friends", fs.req ? fs.req + " friend request" + (fs.req > 1 ? "s" : "") : fs.n ? fs.n + " friend" + (fs.n > 1 ? "s" : "") + " · duels and leagues" : "Add classmates, duel, leagues", fs.req ? "qt-hot" : ""); }
    else if (S.api) h += t("#/leaderboard", "lb", "Leaderboard", "Best past paper scores");
    return h + "</nav>";
  }
  function newBadge() {
    var latest = (S.updates && S.updates[0] && S.updates[0].date) || null;
    return latest ? store.get("sina:seenUpdate", null) !== latest : false;
  }
  function updatesView() {
    var list = S.updates || [];
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / What\'s new</p><h1>What\'s new</h1>' +
      (S.updated ? '<p class="meta">Last updated ' + esc(S.updated) + ".</p>" : "");
    if (!list.length) html += "<p>No updates recorded yet.</p>";
    list.forEach(function (u, i) {
      html += '<div class="upd' + (i === 0 ? " latest" : "") + '"><h2>' + esc(u.date) + "</h2><ul>" +
        u.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
    });
    html += '<p class="src">If the site looks out of date on your device, close the tab and open it again.</p>';
    setView(html + "</div>", "What's new");
    if (list[0]) store.set("sina:seenUpdate", list[0].date);
  }

  /* ---------- welcome screen ---------- */
  function showWelcome() {
    var w = document.getElementById("welcome");
    if (!w) return;
    /* returning visitors who already picked a year: the intro still plays, but no year choice; the year is remembered (change it from the year button in the header) */
    var returning = !!(store.get("sina:program", null) && store.get("sina:welcomed", null));
    /* the intro plays once, on the first visit to Home: returning students and shared links go straight in */
    var deep = location.hash && !/^#\/?$/.test(location.hash);
    if (returning || deep) { w.remove(); return; }
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var box = w.querySelector(".wbox"), h1 = box.querySelector("h1");
    /* First Beat: one ECG sweep that ends at the wordmark, then its dot beats once (about 1.2 s). Taps work from the start. */
    h1.outerHTML = '<svg class="w-beat" viewBox="0 0 230 95" aria-hidden="true"><path pathLength="1" d="M8 52H70l12-15 10 26 15-49 13 62 12-24h85"/></svg>' +
      '<p class="w-brand" aria-label="Sina">Sina<span class="dot">.</span></p><h1 class="w-title">Your study buddy.</h1>';
    var eb = box.querySelector(".weyebrow"), tt = box.querySelector(".w-title"); if (eb && tt) tt.after(eb);
    w.hidden = false; w.classList.add("intro", "beat");
    if (reduce) w.classList.add("skip");
    document.body.classList.add("noscroll");
    setTimeout(function () { w.classList.add("ready"); }, reduce ? 0 : 1100);
    var btn = w.querySelector("#enter");
    function leave() {
      store.set("sina:welcomed", true); store.set("sina:yearAsked", "1");
      w.classList.add("leaving");
      document.body.classList.remove("noscroll");
      setTimeout(function () { w.remove(); try { document.dispatchEvent(new CustomEvent("sina:entered")); } catch (e) {} }, 260);   /* js/tour.js starts the first-visit tour on this */
    }
    /* after the animation: pick the year (the current one is marked) to enter */
    if (returning) {
      btn.outerHTML = '<p class="w-tap">tap anywhere to enter</p>';
      w.addEventListener("click", function () { if (w.classList.contains("ready")) leave(); });
      document.addEventListener("keydown", function k2(e) { if (!document.body.contains(w)) { document.removeEventListener("keydown", k2); return; } if (w.classList.contains("ready") && (e.key === "Enter" || e.key === " " || e.key === "Escape")) { e.preventDefault(); leave(); } });
    } else if (PROGS.length > 1) {
      var last = store.get("sina:program", null);
      btn.outerHTML = '<p class="w-pick">Choose your year</p><div class="w-years">' + PROGS.map(function (p) {
        var n = S.subjects.filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === p.id && x.groups; }).length;
        return '<button type="button" class="w-year' + (p.id === last ? " on" : "") + '" data-year="' + p.id + '"><span class="yc-name">' + esc(progName(p.id)) + '</span><span class="yc-meta">' + (p.id === last ? "Last used · " : "") + esc(n ? T("welcome.ready", { n: n }) : T("settings.soon")) + "</span></button>";
      }).join("") + "</div>";
      w.querySelectorAll("[data-year]").forEach(function (b) {
        b.addEventListener("click", function (e) { e.stopPropagation(); leave(); setProgram(b.dataset.year, true); });
      });
      var cur = w.querySelector(".w-year.on") || w.querySelector(".w-year"); if (cur) cur.focus({ preventScroll: true });
    } else {
      btn.focus({ preventScroll: true });
      btn.addEventListener("click", leave);
    }
  }
  showWelcome();

  applyLayout();

  /* sticky tabs sit right under the header, whatever its height */
  var hdrEl = document.querySelector(".site-header");
  function setHdr() { if (hdrEl) document.documentElement.style.setProperty("--hdr", (hdrEl.offsetHeight + (parseFloat(getComputedStyle(hdrEl).top) || 0)) + "px"); }
  setHdr(); window.addEventListener("resize", setHdr);
  /* the header can change height without a resize (fonts loading, buttons added, the year label changing): keep the tabs right under it */
  if (hdrEl && window.ResizeObserver) new ResizeObserver(setHdr).observe(hdrEl);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHdr);

  /* ---------- back to top (long pages) ---------- */
  var toTop = document.createElement("button");
  toTop.className = "to-top"; toTop.type = "button"; toTop.setAttribute("aria-label", "Back to top"); toTop.hidden = true;
  toTop.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(toTop);
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  window.addEventListener("scroll", function () { toTop.hidden = window.scrollY < 900; }, { passive: true });

  /* ---------- router ---------- */
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.remove("no-anim"); }); });

