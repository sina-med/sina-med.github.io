  /* ---------- class page: Lectures, Questions, Visual, High yield, Resources, Past papers ---------- */
  function subLectures(s) {
    var out = [];
    (s.groups || []).forEach(function (g) { g.items.forEach(function (it) { if (S.lectures[it.id]) out.push({ id: it.id, title: it.title, group: g.name }); }); });
    return out;
  }
  function subSections(s) {
    var L = subLectures(s).map(function (x) { return S.lectures[x.id]; });
    var secs = [["lectures", "Lectures"], ["questions", "Questions"]];
    if (L.some(function (l) { return l.visual && (l.visual.figure || l.visual.regions || l.visual.mindmap || l.visual.model3d || galleryImages(l.visual).length); })) secs.push(["visual", "Visual"]);
    if (L.some(function (l) { return l.highYield && l.highYield.length; })) secs.push(["highyield", "High yield"]);
    if (L.some(function (l) { return l.resources && l.resources.length; })) secs.push(["resources", "Resources"]);
    if ((S.papers || []).some(function (x) { return x.subject === s.id; })) secs.push(["papers", "Past papers"]);
    return secs;
  }
  function subjectMid(s) { return progMidterms().filter(function (m) { return midSubs(m).indexOf(s.id) > -1; })[0]; }
  function wireTabs(root) {
    var cur = root.querySelector('.tab[aria-selected="true"]');
    if (cur && cur.scrollIntoView) { var t = cur.parentNode; t.scrollLeft = cur.offsetLeft - (t.clientWidth - cur.clientWidth) / 2; }
  }
  function subjectView(id, sec, arg) {
    var s = subjectById(id);
    if (!s || !s.groups) return notFound();
    var secs = subSections(s);
    if (!secs.some(function (x) { return x[0] === sec; })) sec = "lectures";
    var n = totalCount(s), r = readyCount(s);
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / ' + esc(s.name) + "</p><h1>" + esc(s.name) + "</h1>" +
      '<p class="meta">' + (r === n ? n + " lectures" : r + " of " + n + " lectures ready") + (s.blurb ? ". " + esc(s.blurb) : "") + "</p>" +
      '<nav class="tabs sticky" aria-label="' + esc(s.name) + ' sections">' + secs.map(function (t) {
        return '<a class="tab" href="#/subject/' + s.id + (t[0] === "lectures" ? "" : "/" + t[0]) + '" aria-selected="' + (t[0] === sec) + '"' + (t[0] === sec ? ' aria-current="page"' : "") + ">" + t[1] + "</a>";
      }).join("") + '</nav><div id="panel"></div></div>';
    setView(html, s.name + (sec !== "lectures" ? " | " + secs.filter(function (x) { return x[0] === sec; })[0][1] : ""));
    wireTabs(app);
    var p = document.getElementById("panel");
    ({ lectures: subLecturesPanel, questions: subQuestionsPanel, visual: subVisualPanel, highyield: subHighYieldPanel, resources: subResourcesPanel, papers: subPapersPanel })[sec](p, s, arg);
  }
  function subLecturesPanel(p, s, arg) {
    var gsel = /^g(\d+)$/.test(arg || "") ? +RegExp.$1 : -1; if (!s.groups[gsel]) gsel = -1;
    var mid = subjectMid(s), h = s.groups.length > 1 ? '<div class="grp-chips" role="group" aria-label="Sections"><a class="gchip' + (gsel < 0 ? " on" : "") + '" href="#/subject/' + s.id + '">All</a>' + s.groups.map(function (g, gi) { return '<a class="gchip' + (gi === gsel ? " on" : "") + '" href="#/subject/' + s.id + "/lectures/g" + gi + '">' + esc(g.name) + "</a>"; }).join("") + "</div>" : "";
    var allIds = [].concat.apply([], s.groups.map(function (g) { return g.items.map(function (it) { return it.id; }); })).filter(function (x) { return S.lectures[x]; });
    var nRev = allIds.filter(revisedOn).length;
    h += '<p class="rev-count"><span class="rc-bar"><i style="width:' + (allIds.length ? Math.round(nRev / allIds.length * 100) : 0) + '%"></i></span>' + nRev + " of " + allIds.length + " lectures revised</p>";
    h += mid ? '<p class="mid-note"><span class="pill mid">Midterm</span> marks the lectures on the ' + esc(mid.title) + '. <a href="#/subject/' + s.id + '/questions/midterm">Practise just those</a>.</p>' : "";
    s.groups.forEach(function (g, gi) {
      if (gsel > -1 && gi !== gsel) return;
      h += '<h2 class="group-title">' + esc(g.name) + '</h2><ul class="lec-list">' + g.items.map(function (it) {
        return S.lectures[it.id]
          ? '<li' + (revisedOn(it.id) ? ' class="done"' : "") + '><a href="#/lecture/' + it.id + '"><span class="lec-tick" role="checkbox" tabindex="0" data-tick="' + it.id + '" aria-checked="' + revisedOn(it.id) + '" aria-label="Revised" title="Tap to mark as revised"></span><span>' + esc(it.title) + "</span>" + (onMidterm(it.id) ? '<span class="pill mid">Midterm</span>' : "") + "</a></li>"
          : '<li><span class="soon"><span>' + esc(it.title) + '</span><span class="pill muted">Coming</span></span></li>';
      }).join("") + "</ul>";
    });
    p.innerHTML = h;
  }
  /* Lecture picker shared by Visual (one lecture) */
  function lecSelect(s, cur, filter) {
    return '<label class="pick"><span>Lecture</span><select id="lec-pick">' + s.groups.map(function (g) {
      var its = g.items.filter(function (it) { return S.lectures[it.id] && (!filter || filter(S.lectures[it.id])); });
      return its.length ? '<optgroup label="' + esc(g.name) + '">' + its.map(function (it) { return '<option value="' + it.id + '"' + (it.id === cur ? " selected" : "") + ">" + esc(it.title) + "</option>"; }).join("") + "</optgroup>" : "";
    }).join("") + "</select></label>";
  }
  /* question count presets, and "not asked yet" first so a run of quizzes covers every question of the chosen lectures */
  var PRESETS = ["10", "20", "25", "40", "50", "70", "100"];
  function dayNo() { return Math.floor(Date.now() / 864e5); }
  /* midterm scope of lecture questions: SINA.midOff lists the questions of partly-examined lectures that are not on the midterm */
  function midLecs(s) { var m = subjectMid(s), o = {}; if (m) m.groups.forEach(function (g) { g.items.forEach(function (id) { o[id] = 1; }); }); return o; }
  var MOFF = null;
  function qOffMid(lid, q) { return false;  if (!MOFF) { MOFF = {}; Object.keys(S.midOff || {}).forEach(function (l) { MOFF[l] = {}; S.midOff[l].forEach(function (k) { MOFF[l][k] = 1; }); }); } return !!(MOFF[lid] && MOFF[lid][qKey(q)]); }
  function newCount(ids) { var a = store.get("sina:asked", {}), n = 0; ids.forEach(function (id) { (S.lectures[id].mcqs || []).forEach(function (q) { if (!a[qKey(q)]) n++; }); }); return n; }
  function pickFresh(pool, want) {
    /* not-asked first, oldest-asked next, and each chosen lecture gets its fair share of the quiz */
    var a = store.get("sina:asked", {}), by = {}, ids = [], quota = {}, given = 0, rem = [], out = [];
    want = Math.min(want, pool.length);
    pool.forEach(function (q) { var id = q._lid || "x"; if (!by[id]) { by[id] = []; ids.push(id); } by[id].push(q); });
    ids.forEach(function (id) {
      by[id] = shuffle(by[id]).sort(function (x, y) { return (a[x._k || qKey(x)] || 0) - (a[y._k || qKey(y)] || 0); });
      var x = want * by[id].length / pool.length; quota[id] = Math.floor(x); given += quota[id]; rem.push({ id: id, r: x - quota[id] });
    });
    rem.sort(function (x, y) { return y.r - x.r; }).forEach(function (x) { if (given < want) { quota[x.id]++; given++; } });
    ids.forEach(function (id) { out = out.concat(by[id].slice(0, quota[id])); });
    return shuffle(out);
  }

  function subQuestionsPanel(p, s, arg) {
    var mid = subjectMid(s), lecs = subLectures(s), key = "sina:pick:" + s.id;
    var picked = arg === "midterm" && mid ? [].concat.apply([], mid.groups.map(function (g) { return g.items; }))
      : (arg && S.lectures[arg] ? [arg] : store.get(key, []));
    picked = picked.filter(function (id) { return S.lectures[id] && S.lectures[id].subject === s.id; });
    var count = store.get("sina:qcount", "20"), ML = midLecs(s), midOnly = false;
    function hasMid(ids) { return ids.some(function (id) { return ML[id]; }); }
    var with3d = store.get("sina:m3dq", true), has3d = s.groups.some(function (g) { return g.items.some(function (it) { return S.lectures[it.id] && (S.lectures[it.id].mcqs || []).some(function (q) { return q.m3d; }); }); });
    /* a lecture's questions: its own, then the past-paper questions on it that came up in 2 or more exams */
    function lecQs(id) { return (S.lectures[id].mcqs || []).concat((S.repeatByLec || {})[id] || []); }
    function qsOf(id) { return lecQs(id).filter(function (q) { return !(midOnly && ML[id] && qOffMid(id, q)) && !(q.m3d && !with3d); }); }
    /* a question shared by two lectures (e.g. one labelled picture for both ear lectures) counts once */
    function uniq(ids) { var seen = new Set(), out = []; ids.forEach(function (id) { qsOf(id).forEach(function (q) { if (!seen.has(q)) { seen.add(q); out.push(q); } }); }); return out; }
    function nQ(ids) { return uniq(ids).length; }
    function freshQ(ids) { var a = store.get("sina:asked", {}), n = 0; uniq(ids).forEach(function (q) { if (!a[qKey(q)]) n++; }); return n; }
    /* the picker: lecture groups with progress on the left; options (pick, which questions, how many, mode) in a panel
       on the right. On a phone the panel is a sheet that opens from the Start bar at the bottom. */
    var which = store.get("sina:pwhich", "all"), mode = store.get("sina:pmode", "practice");
    if (["10", "20", "40", "all"].indexOf(count) < 0) count = "20";
    function qState() { return { rt: store.get("sina:right", {}), asked: store.get("sina:asked", {}) }; }
    function keep(q, st) { var k = qKey(q); return which === "new" ? !st.asked[k] : which === "wrong" ? !!st.asked[k] && !st.rt[k] : true; }
    function lecStat(id, st) { var r = { total: 0, right: 0, asked: 0 }, seen = new Set(); qsOf(id).forEach(function (q) { if (seen.has(q)) return; seen.add(q); var k = qKey(q); r.total++; if (st.rt[k]) r.right++; if (st.asked[k]) r.asked++; }); return r; }
    function picker() {
      var st = qState(), stats = {}, ids = lecs.map(function (x) { return x.id; });
      ids.forEach(function (id) { stats[id] = lecStat(id, st); });
      var weakIds = ids.filter(function (id) { var r = stats[id]; return r.asked && r.right / r.total < 0.6; }), newIds = ids.filter(function (id) { return !stats[id].asked; });
      var CHEV = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var seg = function (k, opts, cur) { return '<div class="pq-seg" role="group" data-k="' + k + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + "</button>"; }).join("") + "</div>"; };
      var h = resumeBanner(function (r) { return /^mix:/.test(r.id) && r.id.slice(4).split(":")[0].split("+").every(function (x) { return S.lectures[x] && S.lectures[x].subject === s.id; }); }) + '<div class="pq-grid"><div class="pq-main">';
      s.groups.forEach(function (g, gi) {
        var its = g.items.filter(function (it) { return S.lectures[it.id]; });
        if (!its.length) return;
        var open = its.some(function (it) { return picked.indexOf(it.id) > -1; }) || !picked.length;
        h += '<section class="pq-g' + (open ? " open" : "") + '" data-g="' + gi + '"><div class="pq-gh"><input type="checkbox" class="gchk" data-g="' + gi + '" aria-label="All of ' + esc(g.name) + '"><button type="button" class="pq-gt" aria-expanded="' + open + '"><span class="pq-gn">' + esc(g.name) + '</span><span class="pq-gs" data-gs="' + gi + '"></span>' + CHEV + "</button></div>" +
          '<div class="pq-gl"><div class="pq-gi">' + its.map(function (it) {
            var r = stats[it.id], pc = r.total ? Math.round(r.right / r.total * 100) : 0;
            return '<label class="pq-l" data-id="' + it.id + '"><input type="checkbox" class="lchk" data-g="' + gi + '" value="' + it.id + '"' + (picked.indexOf(it.id) > -1 ? " checked" : "") + '><span class="pq-lt">' + esc(it.title) + '</span><span class="pq-lm">' + r.right + "/" + r.total + '</span><span class="cl-bar"><i style="width:' + pc + '%"></i></span></label>';
          }).join("") + "</div></div></section>";
      });
      var hasSpot = spotTasks(ids).length, hasCase = casesOf(ids).length;
      h += '</div><aside class="pq-panel" id="pq-panel" aria-label="Practice options"><div class="pq-sh"><strong>Practice options</strong><button type="button" class="pq-x" aria-label="Close">&times;</button></div>' +
        '<p class="pq-sum"><strong id="pq-n"></strong><span id="pq-q"></span></p>' +
        '<p class="pq-k">Pick</p><div class="pq-chips">' + (mid ? '<button type="button" data-q="mid">Midterm</button>' : "") + '<button type="button" data-q="weak">Weak</button><button type="button" data-q="new">Not started</button><button type="button" data-q="all">All</button></div>' +
        '<p class="pq-k">Questions to include</p>' + seg("which", [["all", "All"], ["new", "Not seen"], ["wrong", "Still wrong"]], which) +
        '<p class="pq-k">How many</p>' + seg("count", [["10", "10"], ["20", "20"], ["40", "40"], ["all", "All"]], count) +
        '<p class="pq-k">Mode</p>' + seg("mode", [["practice", "Practice"], ["exam", "Exam"]], mode) +
        '<button class="btn primary pq-go" id="qstart" type="button">Start</button><p class="pq-hint" id="pq-hint" role="status"></p>' +
        '<div class="pq-more"><button type="button" class="pq-link" id="qmiss" hidden></button>' + (hasSpot ? '<button type="button" class="pq-link" id="qspot">Spotter: tap the structure</button>' : "") + (hasCase ? '<button type="button" class="pq-link" id="qcase">Clinical cases</button>' : "") + '<button type="button" class="pq-link" data-q="none">Clear selection</button></div></aside></div>' +
        '<div class="pq-bar"><span class="pq-bt" id="pq-bt"></span><button class="btn primary" id="pq-open" type="button">Start</button></div><div class="pq-scrim" id="pq-scrim" hidden></div>';
      p.innerHTML = h;
      var boxes = p.querySelectorAll(".lchk"), panel = p.querySelector("#pq-panel"), grid = p.querySelector(".pq-grid"), scrim = p.querySelector("#pq-scrim"), hint = p.querySelector("#pq-hint");
      function q$(sel) { return panel.querySelector(sel) || p.querySelector(sel); }
      function sync() {
        picked = []; boxes.forEach(function (b) { if (b.checked) picked.push(b.value); });
        p.querySelectorAll(".pq-g").forEach(function (sec) {
          var gi = sec.dataset.g, mine = [].filter.call(boxes, function (b) { return b.dataset.g === gi; }), on = mine.filter(function (b) { return b.checked; }), g = sec.querySelector(".gchk");
          g.checked = on.length === mine.length && on.length > 0; g.indeterminate = on.length > 0 && on.length < mine.length;
          var t = 0, r = 0; mine.forEach(function (b) { t += stats[b.value].total; r += stats[b.value].right; });
          sec.querySelector(".pq-gs").textContent = (on.length ? on.length + " of " + mine.length + " picked · " : mine.length + " lecture" + (mine.length > 1 ? "s" : "") + " · ") + (t ? Math.round(r / t * 100) : 0) + "% right";
        });
        /* the weakest picked lecture gets a red dot: start there */
        var worst = picked.slice().sort(function (a, b) { var A = stats[a], B = stats[b]; return A.right / (A.total || 1) - B.right / (B.total || 1); })[0];
        p.querySelectorAll(".pq-l").forEach(function (l) { l.classList.toggle("first", picked.length > 1 && l.dataset.id === worst && stats[worst].right < stats[worst].total); });
        var pool = uniq(picked), n = pool.length, right = 0, avail = 0; pool.forEach(function (q) { var k = qKey(q); if (st.rt[k]) right++; if (keep(q, st)) avail++; });
        var go = count === "all" ? avail : Math.min(avail, +count);
        q$("#pq-n").textContent = picked.length ? picked.length + " lecture" + (picked.length > 1 ? "s" : "") : "No lecture picked";
        q$("#pq-q").textContent = picked.length ? n + " questions · " + right + " right" + (which !== "all" ? " · " + avail + (which === "new" ? " not seen" : " still wrong") : "") : "Tick lectures on the left, or use a quick pick.";
        q$("#qstart").textContent = !picked.length ? "Pick a lecture first" : !avail ? "No questions match" : (mode === "exam" ? "Start exam: " : "Start ") + go + " question" + (go === 1 ? "" : "s");
        p.querySelector("#pq-bt").textContent = picked.length ? picked.length + " lecture" + (picked.length > 1 ? "s" : "") + " · " + (which === "all" ? n : avail) + " questions" : "No lecture picked";
        var nm = picked.length ? missedDue(picked, lecQs).length : 0, qm = q$("#qmiss"); qm.hidden = !nm; qm.textContent = "Review missed (" + nm + ")";
        var qs2 = q$("#qspot"); if (qs2) qs2.hidden = !spotTasks(picked).length;
        var qc2 = q$("#qcase"); if (qc2) qc2.hidden = !casesOf(picked).length;
        hint.textContent = "";
      }
      /* on a phone the sheet is moved to <body> while open, so it sits above the header and tab bar; dock() puts it back */
      function outside(e) { if (panel.classList.contains("open") && !panel.contains(e.target)) { e.preventDefault(); e.stopPropagation(); openSheet(false); } }
      function dock() {
        document.removeEventListener("pointerdown", outside, true); window.removeEventListener("hashchange", dock);
        panel.classList.remove("open"); scrim.hidden = true; document.body.classList.remove("noscroll", "pq-open");
        if (panel.parentNode === document.body) { if (grid.isConnected) { grid.appendChild(panel); p.appendChild(scrim); } else { panel.remove(); scrim.remove(); } }
      }
      function openSheet(o) {
        if (!o) { dock(); var ob = p.querySelector("#pq-open"); if (ob) ob.focus({ preventScroll: true }); return; }
        document.body.appendChild(scrim); document.body.appendChild(panel); void panel.offsetWidth;
        panel.classList.add("open"); scrim.hidden = false; document.body.classList.add("noscroll", "pq-open");
        document.addEventListener("pointerdown", outside, true); window.addEventListener("hashchange", dock);
        var f = panel.querySelector(".pq-x"); if (f) f.focus({ preventScroll: true });
      }
      boxes.forEach(function (b) { b.addEventListener("change", sync); });
      p.querySelectorAll(".gchk").forEach(function (g) { g.addEventListener("change", function () { boxes.forEach(function (b) { if (b.dataset.g === g.dataset.g) b.checked = g.checked; }); var sec = g.closest(".pq-g"); if (g.checked) { sec.classList.add("open"); sec.querySelector(".pq-gt").setAttribute("aria-expanded", "true"); } sync(); }); });
      p.querySelectorAll(".pq-gt").forEach(function (b) { b.addEventListener("click", function () { var sec = b.closest(".pq-g"), o = !sec.classList.contains("open"); sec.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); }); });
      p.querySelectorAll("[data-q]").forEach(function (b) {
        b.addEventListener("click", function () {
          var q = b.dataset.q, want = q === "all" ? ids : q === "mid" ? [].concat.apply([], mid.groups.map(function (g) { return g.items; })) : q === "weak" ? weakIds : q === "new" ? newIds : [];
          if ((q === "weak" || q === "new") && !want.length) { sync(); hint.textContent = q === "weak" ? "No weak lecture yet: a lecture counts as weak once you have answered some of its questions and got under 60% right." : "You have started every lecture."; return; }
          boxes.forEach(function (x) { x.checked = want.indexOf(x.value) > -1; });
          p.querySelectorAll(".pq-g").forEach(function (sec) { var o = [].some.call(sec.querySelectorAll(".lchk"), function (x) { return x.checked; }); if (want.length) { sec.classList.toggle("open", o); sec.querySelector(".pq-gt").setAttribute("aria-expanded", String(o)); } });
          sync();
        });
      });
      p.querySelectorAll(".pq-seg").forEach(function (sg) {
        sg.querySelectorAll("button").forEach(function (b) {
          b.addEventListener("click", function () {
            sg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
            var k = sg.dataset.k, v = b.dataset.v;
            if (k === "which") { which = v; store.set("sina:pwhich", v); } else if (k === "count") { count = v; store.set("sina:qcount", v); } else { mode = v; store.set("sina:pmode", v); }
            sync();
          });
        });
      });
      q$("#qstart").addEventListener("click", function () {
        if (!picked.length) { hint.textContent = "Tick at least one lecture first."; return; }
        var stt = qState(); if (!uniq(picked).some(function (q) { return keep(q, stt); })) { hint.textContent = which === "new" ? "You have seen every question in these lectures. Switch to All or Still wrong." : "Nothing left to redo here: every question you answered, you got right at least once. Switch to All or Not seen."; return; }
        dock(); start(mode === "exam");
      });
      p.querySelector("#pq-open").addEventListener("click", function () { openSheet(true); });
      p.querySelector(".pq-x").addEventListener("click", function () { openSheet(false); });
      panel.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) openSheet(false); });
      q$("#qmiss").addEventListener("click", function () { dock(); startMissed(); });
      var qsp = q$("#qspot"); if (qsp) qsp.addEventListener("click", function () {
        dock(); store.set(key, picked);
        p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">&larr; Change lectures</button><span class="meta">Spotter · ' + esc(picked.length === 1 ? lectureTitle(picked[0]) : picked.length + " lectures") + '</span></div><div id="quiz"></div>';
        p.querySelector("#qback").addEventListener("click", picker);
        spotterPanel(p.querySelector("#quiz"), picked, picker); window.scrollTo(0, 0);
      });
      var qcs = q$("#qcase"); if (qcs) qcs.addEventListener("click", function () { dock(); startCases(); });
      sync();
    }
    /* clinical cases: each patient's questions stay together, the patients come in a random order */
    function startCases() {
      store.set(key, picked);
      var pool = [];
      shuffle(casesOf(picked)).forEach(function (c) {
        c.qs.forEach(function (q, j) { var d = shuffleQ(q); d.case = { id: c.id, title: c.title, stem: c.stem, img: c.img, n: j + 1, of: c.qs.length }; d._from = lectureTitle(c.lecs[0]); pool.push(d); });
      });
      p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">&larr; Change lectures</button><span class="meta">Clinical cases</span></div><div id="quiz"></div>';
      p.querySelector("#qback").addEventListener("click", picker);
      questionsPanel(p.querySelector("#quiz"), { id: "cases:" + picked.slice().sort().join("+"), mcqs: pool }); window.scrollTo(0, 0);
    }
    /* questions answered wrong that are due again (sina:missq, spaced like the flashcards) */
    function startMissed() {
      store.set(key, picked);
      var pool = missedDue(picked, lecQs); if (!pool.length) { picker(); return; }
      p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">&larr; Change lectures</button><span class="meta">Review missed questions</span></div><div id="quiz"></div>';
      p.querySelector("#qback").addEventListener("click", picker);
      questionsPanel(p.querySelector("#quiz"), { id: "missed:" + picked.slice().sort().join("+"), _title: "Review missed questions", mcqs: pool }); window.scrollTo(0, 0);
    }
    function start(exam) {
      store.set(key, picked);
      var pool = [], seenQ = new Set();
      picked.forEach(function (id) {
        var L = S.lectures[id], fig = L.visual && L.visual.figure;
        lecQs(id).forEach(function (q) {
          if (q.target && !fig) return;
          if (seenQ.has(q)) return; seenQ.add(q);
          if (q.m3d && !with3d) return;
          var off = ML[id] && qOffMid(id, q);
          if (off && midOnly) return;
          var c = {}; for (var k in q) c[k] = q[k];
          if (off) c._off = 1;
          c._fig = fig; c._lid = id; c._from = picked.length > 1 ? lectureTitle(id) : ""; pool.push(c);
        });
      });
      if (which !== "all") { var stq = qState(), kept = pool.filter(function (q) { return keep(q, stq); }); if (kept.length) pool = kept; }
      pool = pickFresh(pool, count === "all" ? pool.length : Math.max(1, +count || 20));
      var seenKey = "sina:seen:" + picked.slice().sort().join("+");
      pool = pool.map(shuffleQ); store.set(seenKey, true);   /* always mix the option order, so the right answer is not always in the same place */
      p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">' + (picked.length === 1 ? "+ Add more lectures" : "&larr; Change lectures") + '</button><span class="meta"' + (picked.length > 1 ? ' title="' + esc(picked.map(lectureTitle).join(", ")) + '"' : "") + ">" + (picked.length === 1 ? esc(lectureTitle(picked[0])) : "") + '</span></div><div id="quiz"></div>';
      p.querySelector("#qback").addEventListener("click", function () { lecDialog(exam); });
      (function () {
        var qt = p.querySelector(".quiz-top"), total = 0, sel = document.createElement("select");
        picked.forEach(function (id) { total += qsOf(id).length; });
        sel.className = "qt-count"; sel.setAttribute("aria-label", "Number of questions");
        [10, 20, 40, 60, 100].filter(function (n) { return n < total; }).concat(["all"]).forEach(function (n) {
          var o = document.createElement("option"); o.value = String(n); o.textContent = n === "all" ? "All " + total + " questions" : n + " questions";
          if (String(n) === String(count) || (n === "all" && !(+count < total))) o.selected = true; sel.appendChild(o);
        });
        if (count !== "all" && +count < total && [10, 20, 40, 60, 100].indexOf(+count) < 0) { var o2 = document.createElement("option"); o2.value = count; o2.textContent = count + " questions"; o2.selected = true; sel.insertBefore(o2, sel.firstChild); }
        sel.addEventListener("change", function () { count = sel.value; store.set("sina:qcount", count); start(exam); });
        qt.insertBefore(sel, qt.querySelector(".meta"));
      })();
      /* 3D model questions on or off, from inside the quiz */
      if (picked.some(function (id) { return (S.lectures[id].mcqs || []).some(function (q) { return q.m3d; }); })) {
        var qt3 = p.querySelector(".quiz-top"), tb = document.createElement("button");
        tb.className = "btn small-btn m3d-tgl" + (with3d ? " on" : ""); tb.type = "button"; tb.setAttribute("aria-pressed", String(with3d));
        tb.textContent = "3D questions: " + (with3d ? "on" : "off");
        tb.addEventListener("click", function () { with3d = !with3d; store.set("sina:m3dq", with3d); start(exam); });
        qt3.insertBefore(tb, qt3.querySelector(".meta"));
      }
      var nMiss = missedDue(picked, lecQs).length;
      if (nMiss && !exam) { var qtm = p.querySelector(".quiz-top"), mb2 = document.createElement("button"); mb2.className = "btn small-btn"; mb2.type = "button"; mb2.textContent = "Review missed (" + nMiss + ")"; mb2.addEventListener("click", startMissed); qtm.insertBefore(mb2, qtm.querySelector(".meta")); }
      var set = { id: "mix:" + picked.slice().sort().join("+") + ":" + count + (with3d ? "" : ":no3d") + (which !== "all" ? ":" + which : ""), mcqs: pool };
      if (exam) examIntro(p.querySelector("#quiz"), set, picker); else questionsPanel(p.querySelector("#quiz"), set);
      window.scrollTo(0, 0);
    }
    /* the subject's lectures in a pop-up over the quiz: tick more (or fewer) and restart with them */
    function lecDialog(exam) {
      var v = document.createElement("div"), h = "";
      v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Choose lectures");
      s.groups.forEach(function (g, gi) {
        var its = g.items.filter(function (it) { return S.lectures[it.id]; });
        if (!its.length) return;
        h += '<div class="pick-group" role="group" aria-label="' + esc(g.name) + '"><label class="pick-row pick-head"><input type="checkbox" class="gchk" data-g="' + gi + '"><span>' + esc(g.name) + '</span><span class="qn">' + its.length + " lecture" + (its.length > 1 ? "s" : "") + "</span></label>" +
          its.map(function (it) { return '<label class="pick-row"><input type="checkbox" class="lchk" data-g="' + gi + '" value="' + it.id + '"' + (picked.indexOf(it.id) > -1 ? " checked" : "") + "><span>" + esc(it.title) + '</span><span class="qn">' + qsOf(it.id).length + "</span></label>"; }).join("") + "</div>";
      });
      v.innerHTML = '<div class="rdlg-box ldlg"><h2>Lectures</h2><p class="meta">Tick the lectures to practise together.</p><div class="ldlg-list">' + h + '</div>' +
        '<div class="row ldlg-foot"><button class="btn primary" id="ld-go" type="button">Start</button><button class="btn" id="ld-x" type="button">Cancel</button><span class="meta" id="ld-n"></span></div></div>';
      document.body.appendChild(v); document.body.classList.add("noscroll");
      var boxes = v.querySelectorAll(".lchk"), sel = picked.slice();
      function close() { v.remove(); document.body.classList.remove("noscroll"); }
      function sync() {
        sel = []; boxes.forEach(function (b) { if (b.checked) sel.push(b.value); });
        v.querySelectorAll(".gchk").forEach(function (g) {
          var mine = [].filter.call(boxes, function (b) { return b.dataset.g === g.dataset.g; }), on = mine.filter(function (b) { return b.checked; }).length;
          g.checked = on === mine.length && on > 0; g.indeterminate = on > 0 && on < mine.length;
        });
        v.querySelector("#ld-n").textContent = sel.length ? sel.length + " lecture" + (sel.length > 1 ? "s" : "") + ", " + nQ(sel) + " questions" : "No lecture chosen";
        v.querySelector("#ld-go").disabled = !sel.length;
      }
      boxes.forEach(function (b) { b.addEventListener("change", sync); });
      v.querySelectorAll(".gchk").forEach(function (g) { g.addEventListener("change", function () { boxes.forEach(function (b) { if (b.dataset.g === g.dataset.g) b.checked = g.checked; }); sync(); }); });
      v.querySelector("#ld-x").onclick = close;
      v.addEventListener("click", function (e) { if (e.target === v) close(); });
      v.querySelector("#ld-go").onclick = function () { picked = sel; close(); start(exam); };
      sync();
      var first = v.querySelector(".lchk:checked"); if (first) { var L = v.querySelector(".ldlg-list"); L.scrollTop = first.closest(".pick-row").offsetTop - L.offsetTop - 40; }
    }
    /* a link to one lecture (cram plan, Continue) starts that lecture's quiz right away; "Change lectures" goes back to the list */
    if (arg && arg !== "midterm" && S.lectures[arg] && picked.length === 1) start(false); else picker();
  }
  function subVisualPanel(p, s, arg) {
    var has = function (l) { return l.visual && (l.visual.figure || l.visual.regions || l.visual.mindmap || l.visual.model3d || galleryImages(l.visual).length); };
    var ids = subLectures(s).map(function (x) { return x.id; }).filter(function (id) { return has(S.lectures[id]); });
    var cur = ids.indexOf(arg) > -1 ? arg : ids[0];
    p.innerHTML = lecSelect(s, cur, has) + '<div id="vis"></div>';
    p.querySelector("#lec-pick").addEventListener("change", function () { location.replace("#/subject/" + s.id + "/visual/" + this.value); });
    visualPanel(p.querySelector("#vis"), S.lectures[cur]);
  }
  /* Collapsible list, one row per lecture: used by High yield and Resources */
  function perLecture(p, s, arg, intro, test, render, countLabel) {
    var lecs = subLectures(s).filter(function (x) { return test(S.lectures[x.id]); });
    var h = intro + '<div class="row exp"><button class="btn small-btn" type="button" data-x="1">Expand all</button><button class="btn small-btn" type="button" data-x="0">Collapse all</button></div>', lastG = "";
    lecs.forEach(function (x) {
      if (x.group !== lastG) { h += '<h2 class="group-title">' + esc(x.group) + "</h2>"; lastG = x.group; }
      h += '<details class="lec-acc" id="acc-' + x.id + '"' + (x.id === arg ? " open" : "") + '><summary><span>' + esc(x.title) + '</span><span class="qn">' + countLabel(S.lectures[x.id]) + '</span></summary><div class="acc-body" data-id="' + x.id + '"></div></details>';
    });
    p.innerHTML = h;
    function fill(d) { var b = d.querySelector(".acc-body"); if (!b.dataset.done) { b.dataset.done = "1"; render(b, S.lectures[b.dataset.id]); } }
    p.querySelectorAll(".lec-acc").forEach(function (d) { if (d.open) fill(d); d.addEventListener("toggle", function () { if (d.open) fill(d); }); });
    p.querySelectorAll(".exp button").forEach(function (b) { b.addEventListener("click", function () { p.querySelectorAll(".lec-acc").forEach(function (d) { d.open = b.dataset.x === "1"; }); }); });
    if (arg) { var t = document.getElementById("acc-" + arg); if (t) setTimeout(function () { t.scrollIntoView({ block: "start" }); }, 30); }
  }
  function subHighYieldPanel(p, s, arg) {
    perLecture(p, s, arg, '<p class="lede-s">Quick revision notes for each lecture: key facts, clinical links and memory aids. Open a lecture to see its notes.</p>',
      function (l) { return l.highYield && l.highYield.length; },
      function (b, l) { highYieldPanel(b, l, true); },
      function (l) { return l.highYield.length + " notes"; });
  }
  function resCard(r, kind) {
    return '<li class="rcard"><a class="rlink" href="' + esc(r.url) + '" target="_blank" rel="noopener"><span class="rthumb" data-host="' + esc(hostOf(r.url)) + '"><img loading="lazy" alt="" src="' + esc(previewSrc(r)) + '"><span class="rkind">' + esc(kind || r.kind) + '</span></span>' +
      '<span class="rbody"><span class="t">' + esc(r.title) + '</span><span class="w">' + esc(r.why) + '</span><span class="dom">' + esc(hostOf(r.url)) + "</span>" + (r.note ? '<span class="n">' + esc(r.note) + "</span>" : "") + "</span></a></li>";
  }
  function wireThumbs(root) {
    root.querySelectorAll(".rthumb img").forEach(function (img) {
      if (img.dataset.w) return; img.dataset.w = "1";
      img.addEventListener("error", function () {
        var box = img.parentNode; img.remove(); box.classList.add("nofoto");
        var f = document.createElement("span"); f.className = "rfallback"; f.textContent = box.dataset.host; box.insertBefore(f, box.firstChild);
      });
    });
  }
  function subResourcesPanel(p, s, arg) {
    perLecture(p, s, arg, '<p class="lede-s">Videos, websites and books chosen for each lecture. Open a lecture to see its links; they open in a new tab.</p>',
      function (l) { return l.resources && l.resources.length; },
      function (b, l) { b.innerHTML = '<ul class="rgrid">' + l.resources.map(function (r) { return resCard(r); }).join("") + "</ul>"; wireThumbs(b); },
      function (l) { return l.resources.length + " links"; });
    var chans = [], seen = {};
    [s.id].concat(subLectures(s).map(function (x) { return x.id; })).forEach(function (k) {
      ((S.channels && S.channels[k]) || []).forEach(function (r) { if (!seen[r.url]) { seen[r.url] = 1; chans.push(r); } });
    });
    var extra = "";
    if (chans.length) extra += '<details class="lec-acc"><summary><span>Channels worth following</span><span class="qn">' + chans.length + '</span></summary><div class="acc-body"><ul class="rgrid">' + chans.map(function (r) { return resCard(r, "Channel"); }).join("") + "</ul></div></details>";
    if (S.apps && S.apps.length) extra += '<details class="lec-acc"><summary><span>Apps and practice sites</span><span class="qn">' + S.apps.length + '</span></summary><div class="acc-body"><ul class="rgrid">' + S.apps.map(function (r) { return resCard(r); }).join("") + "</ul></div></details>";
    if (extra) { p.insertAdjacentHTML("beforeend", '<h2 class="group-title">For the whole class</h2>' + extra); wireThumbs(p); }
  }
  /* papers of one subject split by part (Anatomy 3: neuroanatomy, ENT, normal anatomy, mixed) */
  var PART_ORDER = ["Neuroanatomy", "ENT (ear, larynx, thyroid)", "Anatomy (face, mouth, nose, eye)", "Whole course (mixed)"];
  function paperParts(list) {
    if (!list.some(function (x) { return x.part; })) return null;
    var g = {}; list.forEach(function (x) { (g[x.part || "Other"] = g[x.part || "Other"] || []).push(x); });
    return Object.keys(g).sort(function (a, b) { var i = PART_ORDER.indexOf(a), j = PART_ORDER.indexOf(b); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); }).map(function (k) { return [k, g[k]]; });
  }
  function subPapersPanel(p, s) {
    var list = (S.papers || []).filter(function (x) { return x.subject === s.id; }), parts = paperParts(list);
    p.innerHTML = parts ? parts.map(function (g) { return '<h2 class="group-title">' + esc(g[0]) + '</h2><ul class="lec-list">' + g[1].map(paperRow).join("") + "</ul>"; }).join("") : '<ul class="lec-list">' + list.map(paperRow).join("") + "</ul>";
  }

  function psaHTML() {
    if (store.get("sina:psaDismissed", false)) return "";
    return PSA;
  }
  var PSA = '<div class="psa"><button class="psa-close" type="button" aria-label="Close this note for good">&times;</button><strong>A quick word before you close this.</strong> Everything here is a study aid built from the lecture slides, not a replacement for them. Sit in your lectures, read your professor\'s slides and your textbooks, and use this site to make sense of them, revise them and test yourself. If something here disagrees with your professor, your professor is right.</div>';
  function wirePSA(root) {
    var x = root.querySelector(".psa-close");
    if (x) x.addEventListener("click", function () { store.set("sina:psaDismissed", true); x.closest(".psa").remove(); });
  }
  var TABS = [["summary", "Summary"], ["cards", "Flashcards"], ["deeper", "Go deeper"]];
  var MOVED = { questions: "questions", visual: "visual", highyield: "highyield", resources: "resources" };

  function lectureView(id, tab, secN) {
    var lec = S.lectures[id];
    if (!lec) return notFound();
    var sub = subjectById(lec.subject);
    if (MOVED[tab]) { location.replace("#/subject/" + sub.id + "/" + MOVED[tab] + "/" + id); return; }
    tab = tab || "summary";
    if (!TABS.some(function (t) { return t[0] === tab; })) tab = "summary";
    var secs = subSections(sub).map(function (x) { return x[0]; });
    var did = driveId(lec.sourceUrl), ppt = /\.pptx?\b/i.test(lec.sourceFile || ""), who = lecturer(lec);
    var more = [];
    if (lec.sourcePdf) { var pdfName = (lectureTitle(lec.id) || lec.title || "lecture").replace(/[\\/:*?"<>|]+/g, "") + ".pdf"; more.push('<a role="menuitem" href="' + esc(lec.sourcePdf) + '" data-pdf="' + esc(lec.sourcePdf) + '" data-name="' + esc(pdfName) + '" download="' + esc(pdfName) + '">' + ICON.dl + "Download lecture (PDF)</a>"); }
    else if (did) more.push('<a role="menuitem" href="https://drive.google.com/uc?export=download&amp;id=' + esc(did) + '" target="_blank" rel="noopener">' + ICON.dl + "Download lecture" + (ppt ? " (PowerPoint)" : "") + "</a>");
    more.push('<a role="menuitem" href="#/subject/' + sub.id + "/questions/" + id + '">' + ICON.q + "Practice questions</a>");
    if (secs.indexOf("visual") > -1 && lec.visual) more.push('<a role="menuitem" href="#/subject/' + sub.id + "/visual/" + id + '">' + ICON.v + "Visual</a>");
    if (lec.highYield && lec.highYield.length) more.push('<a role="menuitem" href="#/subject/' + sub.id + "/highyield/" + id + '">' + ICON.hy + "High yield notes</a>");
    if (lec.resources && lec.resources.length) more.push('<a role="menuitem" href="#/subject/' + sub.id + "/resources/" + id + '">' + ICON.r + "Videos and websites</a>");
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/subject/' + sub.id + '">' + esc(sub.name) + "</a></p>" +
      '<div class="lec-head"><h1>' + esc(lec.title) + '</h1><div class="more"><button class="more-btn" id="more-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Lecture options">' + ICON.dots + '</button><div class="more-menu" id="more-menu" role="menu" hidden>' + more.join("") + "</div></div></div>" +
      '<p class="meta lec-meta">' + [who ? esc(who) : "", onMidterm(id) ? '<span class="pill mid">Midterm</span>' : "", revisedHTML(id, false)].filter(Boolean).join(" &middot; ") + "</p>" +
      '<div class="tabs sticky" role="tablist" aria-label="Lecture sections">' + TABS.map(function (t) {
        return '<button class="tab" role="tab" id="tab-' + t[0] + '" aria-selected="' + (t[0] === tab) + '" data-tab="' + t[0] + '">' + t[1] + "</button>";
      }).join("") + '</div><div id="panel" role="tabpanel" aria-labelledby="tab-' + tab + '"></div>' + prevNextHTML(sub, id) + psaHTML() + "</div>";
    setView(html, lec.title);
    wireTabs(app); wireRevised(app.querySelector(".lec-meta"), id);
    var panel = document.getElementById("panel");
    ({ summary: summaryPanel, cards: cardsPanel, deeper: deeperPanel })[tab](panel, lec);
    if (tab !== "cards") readingLine(panel);
    if (tab === "summary" && secN != null && document.getElementById("sec-" + secN)) setTimeout(function () { var h = document.getElementById("sec-" + secN); window.scrollTo(0, h.getBoundingClientRect().top + window.scrollY - 130); h.classList.add("sec-flash"); }, 60);
    else if (tab === "summary") readPos(id, panel);
    app.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#/lecture/" + id + (b.dataset.tab === "summary" ? "" : "/" + b.dataset.tab); });
    });
    var mb = document.getElementById("more-btn"), mm = document.getElementById("more-menu");
    function openMore(on) { mm.hidden = !on; mb.setAttribute("aria-expanded", String(on)); if (on) { var f = mm.querySelector("a"); if (f) f.focus(); } }
    mb.addEventListener("click", function (e) { e.stopPropagation(); openMore(mm.hidden); });
    mm.addEventListener("keydown", function (e) { if (e.key === "Escape") { openMore(false); mb.focus(); } });
    document.addEventListener("click", function off(e) { if (!mm.contains(e.target)) { mm.hidden = true; mb.setAttribute("aria-expanded", "false"); } if (!document.body.contains(mm)) document.removeEventListener("click", off); });
    wirePSA(app);
  }
  var ICON = {
    dots: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="19" cy="12" r="2" fill="currentColor"/></svg>',
    dl: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    q: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 11l3 3L21 5M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11"/></svg>',
    v: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 5h16v14H4zM4 15l5-5 4 4 3-3 4 4"/></svg>',
    hy: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    r: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };
  function prevNextHTML(sub, id) {
    var L = subLectures(sub), i = L.map(function (x) { return x.id; }).indexOf(id);
    if (i < 0) return "";
    var pv = L[i - 1], nx = L[i + 1];
    return '<nav class="prevnext" aria-label="Other lectures">' +
      (pv ? '<a class="pn prev" href="#/lecture/' + pv.id + '"><span class="pn-k">&larr; Previous</span><span class="pn-t">' + esc(pv.title) + "</span></a>" : "<span></span>") +
      (nx ? '<a class="pn next" href="#/lecture/' + nx.id + '"><span class="pn-k">Next &rarr;</span><span class="pn-t">' + esc(nx.title) + "</span></a>" : "<span></span>") + "</nav>";
  }

  function highYieldPanel(p, lec, noIntro) {
    var HYT = { note: "Note", clinic: "Clinical", mnemo: "Memory aid" };
    var order = ["note", "clinic", "mnemo"];
    var counts = {}; lec.highYield.forEach(function (x) { counts[x.t] = (counts[x.t] || 0) + 1; });
    var h = (noIntro ? "" : '<p class="hy-intro">Quick notes to help you revise this lecture: key facts, clinical links and a few memory aids. Nothing here is extra to learn by heart; the Summary tab has the full explanation.</p>') +
      '<div class="hy-filter" role="group" aria-label="Show">' +
      '<button class="chip hy-f" data-f="all" aria-pressed="true">All (' + lec.highYield.length + ')</button>' +
      order.filter(function (t) { return counts[t]; }).map(function (t) {
        return '<button class="chip hy-f" data-f="' + t + '" aria-pressed="false"><span class="hy-dot hy-' + t + '"></span>' + HYT[t] + " (" + counts[t] + ")</button>";
      }).join("") + "</div>" +
      '<ul class="hy-list">' + lec.highYield.map(function (x) {
        return '<li data-t="' + esc(x.t) + '"><span class="hy-tag hy-' + esc(x.t) + '">' + esc(HYT[x.t] || x.t) + "</span> " + x.html + "</li>";
      }).join("") + "</ul>";
    p.innerHTML = h;
    p.querySelectorAll(".hy-f").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.f;
        p.querySelectorAll(".hy-f").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        p.querySelectorAll(".hy-list li").forEach(function (li) { li.hidden = !(f === "all" || li.dataset.t === f); });
      });
    });
  }

  /* mistakes found in the lecture's own slides (js/data/slidenotes.js): what the slide says, what is right, and where to check it */
  function slideNotesHTML(lid) {
    var list = (S.slideNotes || {})[lid];
    if (!list || !list.length) return "";
    return '<details class="slide-err slide-notes"><summary>' + (list.length === 1 ? "1 mistake" : list.length + " mistakes") + " in this lecture's slides</summary><ul>" + list.map(function (x) {
      return "<li>" + (x.slide ? "<b>" + esc(x.slide) + ":</b> " : "") + esc(x.text) + (x.refs && x.refs.length ? ' <span class="sn-refs">' + x.refs.map(function (r) { return '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + "</a>"; }).join(" · ") + "</span>" : "") + "</li>";
    }).join("") + "</ul></details>";
  }

  function summaryPanel(p, lec) {
    var h = '<div class="lang-row"><div class="lang-tog" role="group" aria-label="Summary language"><button type="button" data-lang="en" aria-pressed="true">English</button><button type="button" data-lang="fr" aria-pressed="false">Français</button></div><span class="lang-msg" aria-live="polite"></span></div>' +
      '<div id="sum-body"><p class="buildnote">' + ICON.info + "Built from the lecture slides. If your professor says otherwise, trust your professor.</p>" + slideNotesHTML(lec.id);
    if (lec.summary.length > 3) h += '<details class="toc"><summary>On this page</summary><ol>' + lec.summary.map(function (s, i) { return '<li><button type="button" data-to="sec-' + i + '">' + esc(s.title) + "</button></li>"; }).join("") + '<li><button type="button" data-to="sec-key">Key points</button></li></ol></details>';
    lec.summary.forEach(function (s, i) { h += '<h2 id="sec-' + i + '">' + esc(s.title) + "</h2>" + s.html + sumClipsHTML(s); });
    h += "<h2 id='sec-key'>Key points</h2><ul class='exam-list'>" + lec.exam.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
    h += (lec.sources && lec.sources.length)
      ? '<div class="foot"><p>Facts on this page were checked against these references (last check ' + esc(lec.verified) + "). Student flashcard sets were used only as a secondary consistency check.</p><ul class='sources'>" + lec.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a></li>"; }).join("") + "</ul></div>"
      : '<div class="foot"><p>Built from the lecture slides (last check ' + esc(lec.verified) + "). Outside references will be added with the full version.</p></div>";
    h += "</div>" + revisedHTML(lec.id, true);
    p.innerHTML = h;
    wireRevised(p, lec.id);
    wireFrench(p, lec);
    p.querySelectorAll(".toc button").forEach(function (b) {
      b.addEventListener("click", function () { var t = document.getElementById(b.dataset.to); if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); b.closest("details").open = false; } });
    });
    wireMedia(p);
  }
  ICON.info = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

