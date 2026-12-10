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
    function picker() {
      var h = resumeBanner(function (r) { return /^mix:/.test(r.id) && r.id.slice(4).split(":")[0].split("+").every(function (x) { return S.lectures[x] && S.lectures[x].subject === s.id; }); }) + (false ? '<div class="scope-box"><p class="scope-h">Which questions?</p><div class="chips quick scope-chips" role="group" aria-label="Which questions"><button type="button" data-sc="mid" aria-pressed="' + midOnly + '"' + (midOnly ? ' class="on"' : "") + '>Midterm topics only</button><button type="button" data-sc="all" aria-pressed="' + !midOnly + '"' + (!midOnly ? ' class="on"' : "") + '>Whole lecture</button></div>' +
          '<p class="scope-list">' + esc(mid.title) + ": " + (S.midNote && S.midNote[s.id] ? S.midNote[s.id] + "</p></div>" : [].concat.apply([], mid.groups.map(function (g) { return g.items; })).filter(function (id) { return S.midOff && S.midOff[id] || /semio-endo-thyroid/.test(id); }).map(function (id) { return "<strong>" + esc(lectureTitle(id) || S.lectures[id].title) + "</strong>: " + esc((mid.notes || {})[id] || "whole lecture"); }).join(" · ") + (mid.groups.length ? " · other lectures: whole lecture" : "") + "</p></div>") : "") +
        '<div class="chips quick" role="group" aria-label="Quick choices"><button type="button" data-q="all">All lectures</button>' + (mid ? '<button type="button" data-q="mid">Midterm lectures</button>' : "") + '<button type="button" data-q="none">Clear</button></div>';
      s.groups.forEach(function (g, gi) {
        var its = g.items.filter(function (it) { return S.lectures[it.id]; });
        if (!its.length) return;
        h += '<div class="pick-group" role="group" aria-label="' + esc(g.name) + '"><label class="pick-row pick-head"><input type="checkbox" class="gchk" data-g="' + gi + '"><span>' + esc(g.name) + '</span><span class="qn">' + its.length + " lecture" + (its.length > 1 ? "s" : "") + "</span></label>" + its.map(function (it) {
          return '<label class="pick-row"><input type="checkbox" class="lchk" data-g="' + gi + '" value="' + it.id + '"' + (picked.indexOf(it.id) > -1 ? " checked" : "") + "><span>" + esc(it.title) + '</span><span class="qn">' + qsOf(it.id).length + "</span></label>";
        }).join("") + "</div>";
      });
      h += '<div class="start-bar"><label class="pick"><span>Questions</span><select id="qcount"></select></label><input id="qcustom" class="qcustom" type="number" inputmode="numeric" min="1" step="1" aria-label="Number of questions" hidden>' +
        '<button class="btn primary" id="qstart" type="button">Start</button><button class="btn" id="qexam" type="button">Exam mode</button><button class="btn" id="qmiss" type="button" hidden></button>' + (spotTasks(lecs.map(function (l) { return l.id || l; })).length ? '<button class="btn" id="qspot" type="button">Spotter: tap the structure</button>' : "") + (casesOf(lecs.map(function (l) { return l.id || l; })).length ? '<button class="btn" id="qcase" type="button">Clinical cases</button>' : "") + '<span class="qsel" id="qsel" hidden></span></div>';
      p.innerHTML = h;
      var boxes = p.querySelectorAll(".lchk");
      function sync() {
        picked = []; boxes.forEach(function (b) { if (b.checked) picked.push(b.value); });
        p.querySelectorAll(".gchk").forEach(function (g) {
          var mine = [].filter.call(boxes, function (b) { return b.dataset.g === g.dataset.g; }), on = mine.filter(function (b) { return b.checked; }).length;
          g.checked = on === mine.length && on > 0; g.indeterminate = on > 0 && on < mine.length;
        });
        var n = nQ(picked);
        p.querySelector("#qsel").textContent = picked.length ? picked.length + " lecture" + (picked.length > 1 ? "s" : "") + ", " + n + " questions" : "No lecture chosen";
        var fresh = freshQ(picked);
        if (picked.length) p.querySelector("#qsel").textContent += fresh === n ? " (all new)" : fresh ? ", " + fresh + " not asked yet" : ", all asked once (oldest come back first)";
        var sel = p.querySelector("#qcount"), cu = p.querySelector("#qcustom"), opts = PRESETS.filter(function (v) { return +v < n; }).concat(["all", "custom"]);
        var isCustom = count !== "all" && PRESETS.indexOf(count) < 0 && +count > 0 && +count < n, shown = isCustom ? "custom" : opts.indexOf(count) > -1 ? count : "all";
        sel.innerHTML = opts.map(function (v) { return '<option value="' + v + '"' + (v === shown ? " selected" : "") + ">" + (v === "all" ? "All (" + n + ")" : v === "custom" ? "Custom number…" : v) + "</option>"; }).join("");
        cu.max = n; cu.hidden = shown !== "custom"; if (isCustom) cu.value = count; else if (shown !== "custom") cu.value = "";
        p.querySelector("#qstart").disabled = !picked.length; p.querySelector("#qexam").disabled = !picked.length;
        var qs2 = p.querySelector("#qspot"); if (qs2) qs2.disabled = !spotTasks(picked).length;
        var qc2 = p.querySelector("#qcase"); if (qc2) qc2.disabled = !casesOf(picked).length;
        var nm = missedDue(picked, lecQs).length, qm = p.querySelector("#qmiss"); qm.hidden = !nm; qm.textContent = "Review missed (" + nm + ")";
      }
      boxes.forEach(function (b) { b.addEventListener("change", sync); });
      var m3c = p.querySelector("#m3dq"); if (m3c) m3c.addEventListener("change", function () { with3d = m3c.checked; store.set("sina:m3dq", with3d); sync(); });
      p.querySelectorAll("[data-sc]").forEach(function (b) { b.addEventListener("click", function () {
        midOnly = b.dataset.sc === "mid"; store.set("sina:midOnly", midOnly);
        /* Midterm topics only starts the quiz at once: the ticked midterm lectures, or all of them if none is ticked */
        if (midOnly) { var mine = picked.filter(function (id) { return ML[id]; }); picked = mine.length ? mine : Object.keys(ML).filter(function (id) { return S.lectures[id] && S.lectures[id].subject === s.id; }); if (picked.length) { start(false); return; } }
        picker();
      }); });
      p.querySelectorAll(".gchk").forEach(function (g) { g.addEventListener("change", function () { boxes.forEach(function (b) { if (b.dataset.g === g.dataset.g) b.checked = g.checked; }); sync(); }); });
      p.querySelectorAll(".quick button[data-q]").forEach(function (b) {
        b.addEventListener("click", function () {
          var ids = b.dataset.q === "all" ? lecs.map(function (x) { return x.id; }) : b.dataset.q === "mid" ? [].concat.apply([], mid.groups.map(function (g) { return g.items; })) : [];
          boxes.forEach(function (x) { x.checked = ids.indexOf(x.value) > -1; }); sync();
        });
      });
      p.querySelector("#qcount").addEventListener("change", function () {
        var cu = p.querySelector("#qcustom");
        if (this.value === "custom") { cu.hidden = false; cu.value = cu.value || Math.min(30, nQ(picked)); count = String(cu.value); cu.focus(); cu.select(); }
        else { cu.hidden = true; count = this.value; }
        store.set("sina:qcount", count);
      });
      p.querySelector("#qcustom").addEventListener("input", function () {
        var v = Math.round(+this.value), n = nQ(picked);
        if (v > 0) { count = String(Math.min(v, n)); store.set("sina:qcount", count); }
      });
      p.querySelector("#qstart").addEventListener("click", function () { start(false); });
      p.querySelector("#qexam").addEventListener("click", function () { start(true); });
      p.querySelector("#qmiss").addEventListener("click", startMissed);
      var qsp = p.querySelector("#qspot"); if (qsp) qsp.addEventListener("click", function () {
        store.set(key, picked);
        p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">&larr; Change lectures</button><span class="meta">Spotter · ' + esc(picked.length === 1 ? lectureTitle(picked[0]) : picked.length + " lectures") + '</span></div><div id="quiz"></div>';
        p.querySelector("#qback").addEventListener("click", picker);
        spotterPanel(p.querySelector("#quiz"), picked, picker); window.scrollTo(0, 0);
      });
      var qcs = p.querySelector("#qcase"); if (qcs) qcs.addEventListener("click", startCases);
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
      var set = { id: "mix:" + picked.slice().sort().join("+") + ":" + count + (with3d ? "" : ":no3d"), mcqs: pool };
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

