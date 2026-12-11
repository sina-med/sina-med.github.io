  /* ---------- past papers ---------- */
  /* ---------- Practice: questions by lecture and past papers as quizzes, per subject ---------- */
  function practiceCount(sb) {
    var lec = 0;
    (sb.groups || []).forEach(function (g) { g.items.forEach(function (it) { var L = S.lectures[it.id]; if (L) lec += (L.mcqs || []).length; }); });
    var papers = (S.papers || []).filter(function (x) { return x.subject === sb.id && x.questions && x.questions.length; }).length;
    return { lec: lec, papers: papers };
  }
  function practiceHome() {
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Practice questions</p><h1>Practice questions</h1><p class="meta">Pick a subject, then practise by lecture or do a past paper as a quiz.</p><div class="row" style="margin:0 0 1rem"><a class="btn" href="#/progress">My progress</a>' + (S.api ? '<a class="btn" href="#/leaderboard">Leaderboard</a>' : "") + '<a class="btn" href="#/mistakes">Redo my mistakes (' + mistakeList().length + ')</a></div>';
    progSemesters().forEach(function (k) {
      var subs = progSubjects().filter(function (sb) { return sb.semester === k && (practiceCount(sb).lec || practiceCount(sb).papers); });
      if (!subs.length) return;
      html += '<h3 class="sem-title">' + esc(T("home.semester", { n: k.replace(/^S/, "") })) + '</h3><ul class="subject-list">' + subs.map(function (sb) {
        var c = practiceCount(sb), mid = subjectMid(sb);
        return '<li><a href="#/practice/' + sb.id + '"><span><span class="name">' + esc(sb.name) + "</span>" + (mid ? '<span class="desc"><span class="pill mid">Midterm</span></span>' : "") + '</span><span class="tag live">' + c.lec + " questions" + (c.papers ? " &middot; " + c.papers + " paper" + (c.papers > 1 ? "s" : "") : "") + "</span></a></li>";
      }).join("") + "</ul>";
    });
    setView(html + "</div>", "Practice questions");
  }
  function practiceView(id, sec, arg) {
    var s = subjectById(id);
    if (!s || !s.groups) return practiceHome();
    var c = practiceCount(s), papers = (S.papers || []).filter(function (x) { return x.subject === s.id; });
    var secs = [["lectures", "By lecture"]]; if (papers.length) secs.push(["papers", "Past papers"]);
    if (!secs.some(function (x) { return x[0] === sec; })) sec = "lectures";
    var html = '<div class="wrap' + (sec === "lectures" ? " pq-page" : "") + '"><p class="crumbs"><a href="#/">Home</a> / <a href="#/practice">Practice questions</a> / ' + esc(s.name) + "</p><h1>" + esc(s.name) + '</h1><p class="meta"><a href="#/subject/' + s.id + '">Open the ' + esc(s.name) + " page</a></p>" +
      '<nav class="tabs sticky" aria-label="Practice sections">' + secs.map(function (t) {
        return '<a class="tab" href="#/practice/' + s.id + "/" + t[0] + '" aria-selected="' + (t[0] === sec) + '"' + (t[0] === sec ? ' aria-current="page"' : "") + ">" + t[1] + "</a>";
      }).join("") + '</nav><div id="panel"></div></div>';
    setView(html, "Practice: " + s.name);
    wireTabs(app);
    var p = document.getElementById("panel");
    if (sec === "papers") {
      var quiz = papers.filter(function (x) { return x.questions && x.questions.length; }), pdf = papers.filter(function (x) { return !(x.questions && x.questions.length); }), parts = paperParts(papers);
      var qrow = function (x) { return '<li class="paper-row"><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '</span></a><span class="paper-btns"><a class="btn small primary" href="#/paper/' + esc(x.id) + '">Start quiz (' + x.questions.length + ")</a></span></li>"; };
      if (parts) { p.innerHTML = parts.map(function (g) { return '<h2 class="group-title">' + esc(g[0]) + '</h2><ul class="lec-list">' + g[1].map(function (x) { return x.questions && x.questions.length ? qrow(x) : paperRow(x); }).join("") + "</ul>"; }).join(""); return; }
      p.innerHTML = (quiz.length ? '<h2 class="group-title">Past papers as quizzes</h2><ul class="lec-list">' + quiz.map(function (x) {
          return '<li class="paper-row"><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '</span></a><span class="paper-btns"><a class="btn small primary" href="#/paper/' + esc(x.id) + '">Start quiz (' + x.questions.length + ")</a></span></li>";
        }).join("") + "</ul>" : "") +
        (pdf.length ? '<h2 class="group-title">PDF only for now</h2><ul class="lec-list">' + pdf.map(paperRow).join("") + "</ul>" : "");
    } else subQuestionsPanel(p, s, arg);
  }

  /* past papers: which questions are on lectures outside the next midterm of that subject */
  function nextMid(subId) {
    var t = today();
    return progMidterms().filter(function (m) { return midSubs(m).indexOf(subId) > -1 && (!m.date || m.date >= t); }).sort(function (a, b) { return (a.date || "9") < (b.date || "9") ? -1 : 1; })[0] || null;
  }
  function paperOff(x) {
    var m = x.questions && nextMid(x.subject), map = S.paperLec || {};
    if (!m) return null;
    var items = [].concat.apply([], m.groups.map(function (g) { return g.items; })), off = [];
    x.questions.forEach(function (q, i) { var l = map[qKey(q)]; if (l && items.indexOf(l) < 0) off.push(i); });
    return off.length ? { m: m, off: off } : null;
  }
  function midDate(m) { if (!m.date) return ""; var d = new Date(m.date + "T12:00:00"); return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); }
  function paperRow(x) {
    var quick = (x.links || []).filter(function (l) { return l.short; });
    if (quick.length) {
      var po1 = paperOff(x);
      return '<li class="paper-row"><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + (po1 ? '<span class="paper-off">' + (po1.off.length === x.questions.length ? "None of it is on the midterm" : po1.off.length + " of " + x.questions.length + " questions not on the midterm") + "</span>" : "") + "</span></a>" +
        '<span class="paper-btns">' + (x.questions ? '<a class="btn small primary" href="#/paper/' + esc(x.id) + '">Online quiz</a>' : "") +
        quick.map(function (l) { return '<a class="btn small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.short) + "</a>"; }).join("") + "</span></li>";
    }
    var tags = [x.questions ? "Quiz" : "", (x.pdf || x.links) ? "PDF" : ""].filter(Boolean).join(" and "), po = paperOff(x);
    if (po) return '<li><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '<span class="paper-off">' + (po.off.length === x.questions.length ? "None of it is on the midterm" : po.off.length + " of " + x.questions.length + " questions not on the midterm") + '</span></span><span class="pill">' + esc(tags || "Open") + "</span></a></li>";
    return '<li><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '</span><span class="pill">' + esc(tags || "Open") + "</span></a></li>";
  }
  function papersView(subjectId) {
    var sb0 = subjectId && subjectById(subjectId);
    if (sb0 && sb0.groups) { location.replace("#/subject/" + subjectId + "/papers"); return; }
    var all = S.papers || [];
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Past papers</p><h1>Past papers</h1>';
    var any = false;
    progSubjects().forEach(function (sb) {
      var list = all.filter(function (x) { return x.subject === sb.id; });
      if (!list.length) return;
      any = true;
      html += "<h2>" + (sb.groups ? '<a class="h-link" href="#/subject/' + sb.id + '/papers">' + esc(sb.name) + "</a>" : esc(sb.name)) + '</h2><ul class="lec-list">' + list.map(paperRow).join("") + "</ul>";
    });
    var others = all.filter(function (x) { return x.program === PROG && !subjectById(x.subject); });
    var groups = [];
    others.forEach(function (x) { if (groups.indexOf(x.subject) < 0) groups.push(x.subject); });
    groups.forEach(function (g) {
      any = true;
      html += "<h2>" + esc((S.otherPaperGroups || {})[g] || "Other") + '</h2><ul class="lec-list">' + others.filter(function (x) { return x.subject === g; }).map(paperRow).join("") + "</ul>";
    });
    var folder = (S.papersFolders || {})[PROG] || (PROG === S.DEFAULT_PROGRAM ? S.papersFolder : "");
    if (!any) html += "<p>Past papers will be added here soon.</p>" + (folder ? '<p class="src">Meanwhile, see <a href="' + esc(folder) + '" target="_blank" rel="noopener">the Google Drive folder</a>.</p>' : "");
    else if (folder) html += '<p class="src" style="margin-top:1.6rem">All the past papers are also in <a href="' + esc(folder) + '" target="_blank" rel="noopener">this Google Drive folder</a>.</p>';
    setView(html + "</div>", "Past papers");
  }
  function paperView(id) {
    var x = (S.papers || []).filter(function (q) { return q.id === id; })[0];
    if (!x) return notFound();
    var sb = subjectById(x.subject);
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="' + (sb && sb.groups ? "#/subject/" + x.subject + "/papers" : "#/papers") + '">Past papers</a></p><h1>' + esc(x.title) + '</h1><p class="meta">' + esc(sb ? sb.name : ((S.otherPaperGroups || {})[x.subject] || "")) + (x.year ? ", " + esc(x.year) : "") + (x.session ? ", " + esc(x.session) : "") + "</p>";
    var links = x.links || (x.pdf ? [{ label: "Open the paper (PDF)", url: x.pdf }] : []);
    var hasQ = x.questions && x.questions.length;
    if (links.length && hasQ) html += '<p class="pdf-links">' + links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.short || l.label) + "</a>"; }).join(" &middot; ") + "</p>";
    else if (links.length) html += '<div class="row" style="margin:0 0 1.4rem">' + links.map(function (l, n) { return '<a class="btn' + (n === 0 ? " primary" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div>";
    if (x.note && !x.repeats) html += '<p class="src">' + esc(x.note) + "</p>";   /* repeated-question sets: no long explainer */
    if (hasQ && x.keyBy === "sina") html += '<p class="src key-note">This paper came without an answer key. The answers here were written by Sina from the lectures; if one looks wrong, use Report a mistake under the question.</p>';
    else if (hasQ && x.keyBy === "part") html += '<p class="src key-note">Part of this paper came without an answer key. Sina wrote those answers from the lectures; if one looks wrong, use Report a mistake under the question.</p>';
    var po = hasQ && paperOff(x), onlyMid = false;
    if (po) html += '<div class="mid-off"><p><strong>' + (po.off.length === x.questions.length ? "None of these questions are" : po.off.length + " of " + x.questions.length + " questions are not") + " on the " + esc(po.m.title) + "</strong>" + (po.m.date ? " (" + esc(midDate(po.m)) + ")" : "") + ". They cover lectures outside the midterm and are tagged <span class=\"qoff\">Not on the midterm</span>.</p>" + (po.off.length < x.questions.length ? '<button class="btn small-btn" id="mid-only" type="button" aria-pressed="false">Only midterm questions (' + (x.questions.length - po.off.length) + ")</button>" : "") + "</div>";
    if (hasQ) html += resumeBanner(function (r) { return r.id === x.id; });
    if (hasQ) html += '<div class="row exam-row"><button class="btn" id="exam-btn" type="button">Exam mode (timed)</button></div>';
    html += '<div id="paperq"></div></div>';
    setView(html, x.title);
    function tagged(list) { return list.map(function (q, i) { var c = {}; for (var k in q) c[k] = q[k]; if (po && po.off.indexOf(i) > -1) c._off = 1; return c; }); }
    function qlist() { return tagged(x.questions).filter(function (q) { return !onlyMid || !q._off; }); }
    if (hasQ) {
      questionsPanel(document.getElementById("paperq"), { id: x.id, mcqs: qlist() });
      var mo = document.getElementById("mid-only");
      if (mo) mo.onclick = function () { onlyMid = !onlyMid; mo.setAttribute("aria-pressed", String(onlyMid)); mo.classList.toggle("primary", onlyMid); mo.textContent = onlyMid ? "Show all questions (" + x.questions.length + ")" : "Only midterm questions (" + (x.questions.length - po.off.length) + ")"; questionsPanel(document.getElementById("paperq"), { id: x.id + (onlyMid ? ":mid" : ""), mcqs: qlist() }); };
      document.getElementById("exam-btn").onclick = function () {
        this.parentNode.hidden = true;
        examIntro(document.getElementById("paperq"), { id: x.id + (onlyMid ? ":mid" : ""), paper: !onlyMid, mcqs: qlist().map(function (c) { c._lid = x.id; return c; }) }, function () { paperView(id); });
      };
      /* an unfinished exam on this paper (after a reload or a swipe back): open straight on "Resume the exam" */
      if (examSaved({ id: x.id, mcqs: qlist() })) document.getElementById("exam-btn").click();
    }
  }

  function notFound() {
    var lec = /^#\/lecture\//.test(location.hash);
    setView('<div class="wrap"><h1>' + (lec ? "Not built yet" : "Page not found") + '</h1><p>' + (lec ? "This lecture is on the list, but its page is not ready." : "This page does not exist or is not open yet.") + ' <a href="#/">Back to the home page</a>.</p></div>', lec ? "Not ready" : "Not found");
  }

