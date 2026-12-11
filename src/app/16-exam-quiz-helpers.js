  /* ---------- exam mode: timer, no feedback until the end ---------- */
  /* an exam in progress is kept on this device (answers, question, end time), so a reload or a swipe back does not lose it;
     the exam page then offers to resume it. Cleared when the exam is submitted. */
  var EXAM_KEY = "sinaui:exam";
  function examSaved(set) {
    try {
      var x = JSON.parse(localStorage.getItem(EXAM_KEY) || "null"), keys = set.mcqs.map(qKey).join("|");
      return x && x.id === set.id && x.keys === keys && x.sel && x.sel.length === set.mcqs.length ? x : null;
    } catch (e) { return null; }
  }
  function examPanel(p, set, back, resume) {
    var qs = set.mcqs, n = qs.length, sel = resume ? resume.sel : qs.map(function () { return []; }), i = resume ? Math.min(resume.i || 0, n - 1) : 0, LET = "abcdefgh";
    var secs = n * 60, end = resume ? resume.end : Date.now() + secs * 1000, timer = null, over = false, keys = qs.map(qKey).join("|");
    function save() { try { localStorage.setItem(EXAM_KEY, JSON.stringify({ id: set.id, keys: keys, sel: sel, i: i, end: end })); } catch (e) {} }
    function leaving(e) { if (!over && document.body.contains(p)) { e.preventDefault(); e.returnValue = ""; } }
    window.addEventListener("beforeunload", leaving);
    function fmt(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60); return m + ":" + ("0" + (s % 60)).slice(-2); }
    function multi() { return true; }
    function render() {
      save();
      var q = qs[i], qfig = q._fig, qph = q.img ? qimgHTML(q) : q.m3d ? m3dHTML(q) : q.flow ? flowHTML(q, false) : q.occ ? occHTML(q, false) : q.target ? photoQ(q._lid || set.id, q.target) : "";
      var pic = qph || (q.target && qfig ? '<div class="diagram-box qfig">' + figureSVG(qfig, { mode: "quiz", target: q.target, uid: "x" + i }) + "</div>" : "");
      p.innerHTML = '<div class="exam-bar"><span class="exam-time" id="xt">' + fmt((end - Date.now()) / 1000) + '</span><span class="meta"></span><button class="btn small primary" id="xsub">Submit</button></div>' +
        '<div class="exam-grid">' + qs.map(function (_, k) { return '<button class="xg' + (k === i ? " cur" : "") + (sel[k].length ? " done" : "") + '" data-k="' + k + '">' + (k + 1) + "</button>"; }).join("") + "</div>" +
        (q._off || q.extra || (q.src && srcSection(q, set.id) < 0) || repeatHTML(q) ? '<p class="qhead">' + (q.src && srcSection(q, set.id) < 0 ? '<span class="qsrc">' + esc(q.src) + "</span>" : "") + (q.seen ? '<span class="qfrom">' + esc(q.seen) + "</span>" : "") + (q._off ? '<span class="qoff">Not on the midterm</span>' : "") + (q.extra ? '<span class="qoff qextra">' + esc(q.extra) + "</span>" : "") + repeatHTML(q) + "</p>" : "") + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, qfig)) + "</p>" + pic +
        q.options.map(function (o, k) { var on = sel[i].indexOf(k) > -1; return '<button class="opt' + (on ? " picked" : "") + '" data-n="' + k + '" aria-pressed="' + on + '"><span class="letter">' + LET[k].toUpperCase() + "</span><span>" + esc(o) + "</span></button>"; }).join("") +
        '<div class="qnav"><button class="btn" id="xp"' + (i ? "" : " disabled") + '>&larr; Previous</button><button class="btn" id="xn">' + (i + 1 < n ? "Next &rarr;" : "Review and submit") + "</button></div>";
      centerTarget(p); m3dMount(p, q);
      p.querySelectorAll(".opt").forEach(function (b) { b.onclick = function () {
        var k = +b.dataset.n, s = sel[i];
        if (multi(qs[i])) { var at = s.indexOf(k); if (at > -1) s.splice(at, 1); else s.push(k); } else sel[i] = s[0] === k ? [] : [k];
        render(); }; });
      p.querySelectorAll(".xg").forEach(function (b) { b.onclick = function () { i = +b.dataset.k; render(); }; });
      p.querySelector("#xp").onclick = function () { i--; render(); };
      p.querySelector("#xn").onclick = function () { if (i + 1 < n) { i++; render(); } else submit(false); };
      p.querySelector("#xsub").onclick = function () { submit(false); };
    }
    function tick() { var left = (end - Date.now()) / 1000, el = document.getElementById("xt"); if (!el) { clearInterval(timer); return; } el.textContent = fmt(left); el.classList.toggle("low", left < 120); if (left <= 0 && !over) submit(true); }
    function submit(auto) {
      if (!auto) { var blank = sel.filter(function (s) { return !s.length; }).length; if (!confirm(blank ? blank + " question" + (blank > 1 ? "s are" : " is") + " unanswered. Submit anyway?" : "Submit the exam?")) return; }
      over = true; clearInterval(timer); window.removeEventListener("beforeunload", leaving);
      try { localStorage.removeItem(EXAM_KEY); } catch (e) {}
      var score = 0, used = secs - Math.max(0, (end - Date.now()) / 1000);
      var res = qs.map(function (q, k) { var ans = q.answers || [q.answer], s = sel[k], ok = s.length === ans.length && s.every(function (x) { return ans.indexOf(x) > -1; }); score += qPoints(q, s); trackAnswer(q, set.id, ok); return ok; });
      score = Math.round(score * 100) / 100;
      var pct = Math.round(score / n * 100);
      p.innerHTML = '<div class="exam-result"><p class="meta">' + (auto ? "Time is up." : "Exam submitted.") + " Time used: " + fmt(used) + '</p>' + scoreRevealHTML(score, n) +
        '<div class="row"><button class="btn primary" id="xr-wrong">Show wrong answers (' + res.filter(function (x) { return !x; }).length + ')</button><button class="btn" id="xr-all">Show all answers</button>' + (back ? '<button class="btn" id="xr-back">Back</button>' : "") + '</div>' + (S.api && set.paper ? lbPostHTML() : "") + weakHTML(qs.filter(function (q, k) { return !res[k]; }).map(function (q) { return { q: q, lid: set.id }; })) + '</div><div id="xrev"></div>';
      if (S.api && set.paper) lbPostWire(p, set.id, score, n, Math.round(used));
      scoreReveal(p, score, n);
      function review(onlyWrong) {
        p.querySelector("#xrev").innerHTML = qs.map(function (q, k) {
          if (onlyWrong && res[k]) return "";
          var ans = q.answers || [q.answer], s = sel[k];
          return '<div class="rev-item"><p class="qhead">Question ' + (k + 1) + (s.length ? "" : " · not answered") + '</p>' + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, q._fig)) + "</p>" + (q.flow ? flowHTML(q, true) : q.occ ? occHTML(q, true) : "") +
            q.options.map(function (o, m) { var om = optMark(ans, s, m), cls = om.cls, tag = om.tag;
              return '<div class="opt static' + cls + '"><span class="letter">' + LET[m].toUpperCase() + "</span><span>" + esc(o) + "</span>" + tag + (optNote(q, m) ? '<span class="onote">' + esc(optNote(q, m)) + "</span>" : "") + "</div>"; }).join("") +
            whyHTML(q) + ansFigHTML(q) + slidesHTML(q) + "</div>";
        }).join("") || '<p class="src">No wrong answers. Well done.</p>';
      }
      p.querySelector("#xr-wrong").onclick = function () { review(true); };
      p.querySelector("#xr-all").onclick = function () { review(false); };
      if (back) p.querySelector("#xr-back").onclick = back;
      window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 90);
    }
    render(); timer = setInterval(tick, 1000);
  }
  function examIntro(p, set, back) {
    var n = set.mcqs.length, sv = examSaved(set);
    var svTxt = sv ? (function () { var a = sv.sel.filter(function (s) { return s.length; }).length, left = Math.max(0, Math.round((sv.end - Date.now()) / 60000));
      return '<p class="meta">You have an unfinished exam here: ' + a + " of " + n + " answered, " + (left ? "about " + left + " min left." : "time is up, so resuming shows your result.") + "</p>"; })() : "";
    p.innerHTML = '<div class="exam-intro"><h2>Exam mode</h2><p>' + n + " questions · " + n + " minute" + (n > 1 ? "s" : "") + ' (1 per question). No answers are shown until you submit. You can move freely between questions and change your answers.</p>' + svTxt + '<div class="row">' +
      (sv ? '<button class="btn primary" id="xres">Resume the exam</button><button class="btn" id="xgo">Start again</button>' : '<button class="btn primary" id="xgo">Start the exam</button>') + (back ? '<button class="btn" id="xback">Cancel</button>' : "") + "</div></div>";
    p.querySelector("#xgo").onclick = function () { try { localStorage.removeItem(EXAM_KEY); } catch (e) {} examPanel(p, set, back); };
    if (sv) p.querySelector("#xres").onclick = function () { examPanel(p, set, back, sv); };
    if (back) p.querySelector("#xback").onclick = back;
  }




  /* ---------- search result: one question or one flashcard ---------- */
  function findView(kind, lid, ref) {
    var L = S.lectures[lid];
    if (!L && kind === "q") {   /* a past-paper question linked from the chat */
      var P = (S.papers || []).filter(function (x) { return x.id === lid; })[0], pq = null;
      if (P && /^k-/.test(ref)) (P.questions || []).some(function (x) { if (qKey(x) === ref.slice(2)) { pq = x; return true; } });
      if (!pq) return notFound();
      setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/papers">Past papers</a> / <a href="#/paper/' + esc(P.id) + '">' + esc(P.title || P.id) + '</a></p><h1>Question from ' + esc(P.title || "a past paper") + '</h1><div class="panel-q" id="fq"></div><div class="row" style="margin-top:1.2rem"><a class="btn primary" href="#/paper/' + esc(P.id) + '">Open the paper</a></div></div>', "Question");
      var pc = {}; for (var pk in pq) pc[pk] = pq[pk]; pc._lid = P.id;
      questionsPanel(document.getElementById("fq"), { id: P.id, mcqs: [pc] });
      return;
    }
    if (!L) return notFound();
    var sub = subjectById(L.subject);
    var head = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/subject/' + sub.id + '">' + esc(sub.name) + '</a> / <a href="#/lecture/' + lid + '">' + esc(L.title) + "</a></p>";
    if (kind === "q") {
      /* "k-<key>": a question linked from the chat, found by its key so the link survives questions being added or removed */
      if (/^k-/.test(ref)) { var want = ref.slice(2); (L.mcqs || []).some(function (x, n) { if (qKey(x) === want) { ref = String(n); return true; } }); }
      var q = (L.mcqs || [])[+ref]; if (!q) return notFound();
      setView(head + '<h1>Question from ' + esc(L.title) + '</h1><div class="panel-q" id="fq"></div><div class="row" style="margin-top:1.2rem"><a class="btn primary" href="#/subject/' + sub.id + "/questions/" + lid + '">All questions on this lecture</a><a class="btn" href="#/lecture/' + lid + '">Open the lecture</a></div></div>', "Question");
      var c = {}; for (var k in q) c[k] = q[k]; c._lid = lid;
      questionsPanel(document.getElementById("fq"), { id: lid, mcqs: [c], visual: L.visual });
      return;
    }
    var card = (L.cards || []).filter(function (x) { return x.id === ref; })[0]; if (!card) return notFound();
    setView(head + '<h1>Flashcard from ' + esc(L.title) + '</h1><div id="fc"></div><div class="row" style="margin-top:1.2rem"><a class="btn primary" href="#/lecture/' + lid + '/cards">All flashcards on this lecture</a><a class="btn" href="#/lecture/' + lid + '">Open the lecture</a></div></div>', "Flashcard");
    cardsPanel(document.getElementById("fc"), { id: lid, cards: [card], visual: L.visual });
  }
  /* ---------- lecture: heartbeat reading line that fills as the summary is read ---------- */
  function readingLine(panel) {
    var tabs = app.querySelector(".tabs.sticky"); if (!tabs || !panel) return;
    var pts = [], x = 0;
    for (var b = 0; b < 8; b++) { pts.push(x + ",6", (x + 30) + ",6", (x + 33) + ",3", (x + 36) + ",6", (x + 39) + ",6", (x + 41) + ",0.5", (x + 44) + ",11.5", (x + 47) + ",4", (x + 49) + ",6"); x += 62; }
    pts.push("496,6");
    tabs.classList.add("has-ecg");
    var cid = "rc" + Date.now();
    tabs.insertAdjacentHTML("beforeend", '<svg class="read-ecg" viewBox="0 0 496 12" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="' + cid + '"><rect x="0" y="-2" width="0" height="16"/></clipPath></defs><polyline class="re-bg" points="' + pts.join(" ") + '"/><polyline class="re-fg" clip-path="url(#' + cid + ')" points="' + pts.join(" ") + '"/></svg>');
    var fg = tabs.querySelector("#" + cid + " rect"), ticking = false;
    function upd() {
      ticking = false;
      if (!panel.isConnected) { window.removeEventListener("scroll", onScroll); return; }
      var r = panel.getBoundingClientRect(), vh = window.innerHeight, total = r.height - vh * 0.6;
      var p = total > 0 ? Math.min(1, Math.max(0, (-r.top + vh * 0.25) / total)) : 1;
      fg.setAttribute("width", (p * 496).toFixed(1));
      tabs.classList.toggle("read-done", p >= 0.995);
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }
    window.addEventListener("scroll", onScroll, { passive: true }); upd();
  }
  /* ---------- partial credit: any wrong pick scores 0; otherwise right picks / number of right answers ---------- */
  function qPoints(q, chosen) {
    var ans = q.answers || [q.answer];
    var r = 0, w = 0; chosen.forEach(function (c) { if (ans.indexOf(c) > -1) r++; else w++; });
    return w ? 0 : r / ans.length;
  }
  /* option state in reviews: correct answers, and the student's wrong picks */
  /* per-option note; questions without notes show their explanation under the (first) correct option */
  function optNote(q, n) {
    if (q.notes && q.notes.some(function (x) { return x; })) return q.notes[n] || "";
    var ans = q.answers || [q.answer];
    return q.why && n === ans[0] ? q.why : "";
  }
  function optMark(ans, chosen, n) {
    var a = ans.indexOf(n) > -1, c = chosen.indexOf(n) > -1;
    return { cls: a ? " correct" : c ? " wrong" : "",
      tag: a ? '<span class="rev-tag">Correct answer</span>' : c ? '<span class="rev-tag">Your answer</span>' : "" };
  }
  function fmtPts(x) { var r = Math.round(x * 100) / 100; return String(r); }

  /* ---------- "Mark as revised" ---------- */
  /* tick a lecture as revised straight from the lecture list, without opening it */
  function tickLec(e) {
    var t = e.target.closest && e.target.closest(".lec-tick[data-tick]"); if (!t) return;
    if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return;
    e.preventDefault(); e.stopPropagation();
    var id = t.getAttribute("data-tick"), m = store.get("sina:revised", {}), on = !m[id];
    if (on) m[id] = today(); else delete m[id];
    store.set("sina:revised", m);
    t.setAttribute("aria-checked", String(on)); var li = t.closest("li"); if (li) li.classList.toggle("done", on);
  }
  document.addEventListener("click", tickLec, true); document.addEventListener("keydown", tickLec, true);
  function revisedOn(id) { return !!store.get("sina:revised", {})[id]; }
  function revisedHTML(id, big) {
    var on = revisedOn(id);
    return '<button type="button" class="rev-btn' + (big ? " big" : "") + (on ? " on" : "") + '" data-rev="' + id + '" aria-pressed="' + on + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path class="rv-chk" d="M7 12.5l3.2 3.2L17 9" pathLength="1"/></svg><span>' + (on ? "Revised" : "Mark as revised") + "</span></button>";
  }
  function wireRevised(root, id) {
    if (!root) return;
    root.querySelectorAll(".rev-btn").forEach(function (b) {
      b.onclick = function () {
        var m = store.get("sina:revised", {}), on = !m[id];
        if (on) m[id] = today(); else delete m[id];
        store.set("sina:revised", m);
        app.querySelectorAll('.rev-btn[data-rev="' + id + '"]').forEach(function (x) { x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); x.querySelector("span").textContent = on ? "Revised" : "Mark as revised"; if (on) { x.classList.remove("pop"); void x.offsetWidth; x.classList.add("pop"); } });
        if (on) toast("Marked as revised.");
      };
    });
  }
  /* ---------- summary in French: translated in the reader's browser, cached on the device ---------- */
  function wireFrench(p, lec) {
    var body = p.querySelector("#sum-body"), msg = p.querySelector(".lang-msg"), btns = p.querySelectorAll(".lang-tog button"), orig = null;
    function setBtn(l) { btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); }); store.set("sina:sumLang", l); }
    function nodes() { var w = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return /[A-Za-z]{2}/.test(n.nodeValue) && !n.parentNode.closest("button, .buildnote svg") ? 1 : 3; } }), out = []; while (w.nextNode()) out.push(w.currentNode); return out; }
    function tr(text) {
      return fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=" + encodeURIComponent(text)).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { return (d[0] || []).map(function (x) { return x[0]; }).join(""); });
    }
    function toFrench() {
      var key = "sina:fr:" + lec.id + ":" + (lec.verified || ""), cache = store.get(key, null), ns = nodes();
      orig = orig || ns.map(function (n) { return n.nodeValue; });
      if (cache && cache.length === ns.length) { ns.forEach(function (n, i) { n.nodeValue = cache[i]; }); body.lang = "fr"; msg.textContent = "Machine translation. Medical terms may be imperfect: check with the English."; return; }
      msg.textContent = "Translating…";
      var texts = ns.map(function (n) { return n.nodeValue; }), out = new Array(texts.length), chunks = [], cur = [], len = 0;
      texts.forEach(function (t, i) { if (len + t.length > 1500 && cur.length) { chunks.push(cur); cur = []; len = 0; } cur.push(i); len += t.length + 3; });
      if (cur.length) chunks.push(cur);
      var SEP = "\n⁂\n";
      Promise.all(chunks.map(function (c) {
        return tr(c.map(function (i) { return texts[i].replace(/\n/g, " "); }).join(SEP)).then(function (res) {
          var parts = res.split(/\s*⁂\s*/);
          if (parts.length === c.length) { c.forEach(function (i, k) { out[i] = (/^\s/.test(texts[i]) ? " " : "") + parts[k].trim() + (/\s$/.test(texts[i]) ? " " : ""); }); return; }
          return Promise.all(c.map(function (i) { return tr(texts[i]).then(function (t) { out[i] = (/^\s/.test(texts[i]) ? " " : "") + t.trim() + (/\s$/.test(texts[i]) ? " " : ""); }); }));
        });
      })).then(function () {
        if (!body.isConnected) return;
        ns.forEach(function (n, i) { if (out[i] != null) n.nodeValue = out[i]; });
        store.set(key, out); body.lang = "fr";
        msg.textContent = "Machine translation. Medical terms may be imperfect: check with the English.";
      }, function () { setBtn("en"); msg.textContent = "Translation is not available right now (needs an internet connection)."; });
    }
    function toEnglish() { if (orig) nodes().forEach(function (n, i) { if (orig[i] != null) n.nodeValue = orig[i]; }); body.lang = "en"; msg.textContent = ""; }
    btns.forEach(function (b) { b.onclick = function () { if (b.getAttribute("aria-pressed") === "true") return; setBtn(b.dataset.lang); if (b.dataset.lang === "fr") toFrench(); else toEnglish(); }; });
    if (store.get("sina:sumLang", "en") === "fr") { setBtn("fr"); toFrench(); }
  }

  /* ---------- resume an unfinished quiz ---------- */
  function resumeTitle(id) {
    if (/^mix:/.test(id)) { var ids = id.slice(4).split(":")[0].split("+"); return ids.length === 1 ? lectureTitle(ids[0]) : ids.length + " lectures mixed"; }
    if (id === "mistakes") return "Redo my mistakes";
    var x = (S.papers || []).filter(function (y) { return y.id === id; })[0]; if (x) return x.title;
    return lectureTitle(id) || id;
  }
  function resumeInfo() {
    var r = store.get("sina:resume", null);
    if (!r || !r.qs || !r.qs.length || Date.now() - r.t > 14 * 864e5) return null;
    var n = (r.done || []).filter(Boolean).length; r.n = n; return n ? r : null;
  }
  function resumeBanner(filter) {
    var r = resumeInfo(); if (!r || (filter && !filter(r))) return "";
    return '<a class="resume-bar" href="#/resume"><span class="rb-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></span><span><strong>Resume your quiz</strong><span class="rb-s">' + esc(r.title) + " · " + r.n + " of " + r.qs.length + " answered</span></span></a>";
  }
  function resumeView() {
    var r = resumeInfo(); if (!r) { location.replace("#/"); return; }
    /* the saved copy may predate a site update: take slides and explanations from the current questions */
    var idx = {};
    Object.keys(S.lectures).forEach(function (k) { (S.lectures[k].mcqs || []).forEach(function (q) { idx[qKey(q)] = q; }); });
    (S.papers || []).forEach(function (pp) { (pp.questions || []).forEach(function (q) { if (q.options) idx[qKey(q)] = q; }); });
    r.qs = r.qs.map(function (q) {
      var f = idx[q._k || qKey(q)]; if (!f) return q;
      var c = {}; for (var k in q) c[k] = q[k];
      if (f.slides) c.slides = f.slides; else delete c.slides;
      if (f.why != null) c.why = f.why;
      if (f.notes && f.notes.some(function (n) { return n; })) c.notes = c.options.map(function (o) { var j = f.options.indexOf(o); return j > -1 ? f.notes[j] : ""; }); else delete c.notes;
      return c;
    });
    setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Resume</p><h1>' + esc(r.title) + '</h1><p class="meta">Picking up where you stopped. <a href="' + esc(r.back || "#/") + '">Back to where it started</a></p><div id="rq"></div></div>', "Resume quiz");
    questionsPanel(document.getElementById("rq"), { id: r.id, mcqs: r.qs, _title: r.title }, r);
  }
  /* ---------- lecture summary: remember where the reader stopped ---------- */
  function readPos(lid, panel) {
    var key = "sina:pos", pos = store.get(key, {}), saved = pos[lid], t = null;
    if (saved && saved > 700) {
      var b = document.createElement("button"); b.type = "button"; b.className = "jump-back"; b.innerHTML = "&darr; Jump back to where you stopped";
      b.onclick = function () { window.scrollTo({ top: saved, behavior: "smooth" }); b.remove(); };
      document.body.appendChild(b); setTimeout(function () { b.classList.add("show"); }, 50);
      setTimeout(function () { if (b.isConnected) { b.classList.remove("show"); setTimeout(function () { b.remove(); }, 400); } }, 9000);
    }
    function onScroll() {
      if (!panel.isConnected) { window.removeEventListener("scroll", onScroll); var jb = document.querySelector(".jump-back"); if (jb) jb.remove(); return; }
      clearTimeout(t); t = setTimeout(function () { var p2 = store.get(key, {}); p2[lid] = Math.round(window.scrollY); store.set(key, p2); }, 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }


  /* ---------- flowchart (model D) ---------- */
  function flowHTML(q, shown) {
    var L = S.lectures[q.flow], f = L && L.flow; if (!f) return "";
    return '<div class="flowq">' + (f.title ? '<p class="flow-title">' + esc(f.title) + "</p>" : "") + f.steps.map(function (st, n) {
      var me = st.k === q.target;
      return (n ? '<div class="flow-arrow" aria-hidden="true">&darr;</div>' : "") + '<div class="flow-step' + (me ? (shown ? " filled" : " blank") : "") + '"><span class="fs-n">' + (n + 1) + '</span><div><b>' + (me && !shown ? "?" : esc(st.name)) + "</b>" + (st.desc && !(me && !shown) ? "<span>" + esc(st.desc) + "</span>" : "") + "</div></div>";
    }).join("") + "</div>";
  }

  /* ---------- quiz progress as a heartbeat trace; the beat speeds up near the end ---------- */
  function ecgPts(beats, W) { var pts = [], x = 0, step = W / beats; for (var b = 0; b < beats; b++) { var o = x + step * 0.48; pts.push(x + ",6", o + ",6", (o + 3) + ",3", (o + 6) + ",6", (o + 9) + ",6", (o + 11) + ",0.5", (o + 14) + ",11.5", (o + 17) + ",4", (o + 19) + ",6"); x += step; } pts.push(W + ",6"); return pts.join(" "); }
  function ecgProgress(frac) {
    var W = 496, id = "qp" + Math.random().toString(36).slice(2, 7), pts = ecgPts(10, W), x = Math.max(0, Math.min(1, frac)) * W;
    var dur = (1.8 - 1.4 * frac).toFixed(2) + "s";
    var sw = (0.9 + 1.6 * (1 - frac)).toFixed(2), lead = Math.max(30, x * 0.35);
    return '<div class="qecg' + (frac >= 0.8 ? " near" : "") + '" style="--beat:' + dur + '"><svg viewBox="0 0 ' + W + ' 12" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="' + id + '"><rect x="0" y="-2" width="' + x.toFixed(1) + '" height="16"/></clipPath>' +
      '<clipPath id="' + id + 's"><rect y="-2" height="16" width="' + lead.toFixed(1) + '" x="0">' + (x > 4 && !REDUCE ? '<animate attributeName="x" from="' + (-lead).toFixed(1) + '" to="' + x.toFixed(1) + '" dur="' + sw + 's" repeatCount="indefinite"/>' : "") + '</rect></clipPath>' +
      '<linearGradient id="' + id + 'g" x1="0" x2="1"><stop offset="0" stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor" stop-opacity="1"/></linearGradient></defs>' +
      '<polyline class="qe-bg" points="' + pts + '"/><g clip-path="url(#' + id + ')"><polyline class="qe-fg" points="' + pts + '"/><polyline class="qe-sweep" clip-path="url(#' + id + 's)" points="' + pts + '"/></g></svg>' +
      '<span class="qe-dot" style="left:' + (frac * 100).toFixed(2) + '%"></span></div>';
  }
  /* ---------- covered-label picture (model A) ---------- */
  /* 3D explorer on the Visual tab: which models go with which lecture */
  var M3D_FOR = { "anat3-cerebrum": ["cerebrum", "deep"], "anat3-diencephalon": ["deep", "brainstem"], "anat3-brainstem": ["brainstem"], "anat3-cerebellum": ["brainstem"],
    "anat3-ventricles": ["deep"], "anat3-spinal-cord": ["cord"], "anat3-ear-1": ["ear"], "anat3-ear-2": ["ear"], "anat3-larynx": ["larynx"], "anat3-thyroid": ["larynx"] };
  var M3D_TITLE = { cerebrum: "Cerebral hemisphere", deep: "Deep structures and ventricles", brainstem: "Brainstem, cerebellum and cranial nerves", cord: "Spinal cord section", ear: "Middle and inner ear", larynx: "Larynx and thyroid" };
  function wireExplorer(p, list) {
    var box = p.querySelector(".m3d-x"), cur = list[0], view = null;
    function go() {
      if (view) { view.destroy(); view = null; }
      box.innerHTML = "";
      var names = (S.m3d[cur] || {}).names || {};
      import(new URL("js/m3d.js", document.baseURI).href).then(function (M) {
        return M.mount(box, { model: cur, view: cur === "cerebrum" ? [1, 0.15, 0.25] : cur === "cord" ? [0, 1, 0.45] : cur === "ear" ? [1, 0.2, 0.5] : [0.4, 0.2, 1],
          pick: function (k, show) { if (view) view.setHighlight([k]); show(names[k] || ""); } });
      }).then(function (v) { view = v; }).catch(function () { box.innerHTML = '<div class="m3d-load">3D view not supported on this browser.</div>'; });
    }
    box.querySelector(".m3d-go").onclick = go;
    p.querySelectorAll("[data-x3]").forEach(function (b) { b.onclick = function () { cur = b.dataset.x3; p.querySelectorAll("[data-x3]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); go(); }; });
  }
  /* 3D questions: the model loads on demand (js/m3d.js, three.js) */
  function m3dHTML(q) {
    return '<div class="m3d" role="img" aria-label="3D model with one structure highlighted in orange. Drag to turn it."></div><p class="m3d-credit">3D model: <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy" target="_blank" rel="noopener">Z-Anatomy</a> (from BodyParts3D), CC BY-SA 4.0</p>';
  }
  function m3dMount(p, q) {
    var el = p.querySelector(".m3d"); if (!el || !q.m3d) return;
    import(new URL("js/m3d.js", document.baseURI).href).then(function (M) {
      if (!el.isConnected) return;
      M.mount(el, { model: q.m3d.m, highlight: q.m3d.hl, view: q.m3d.view, ghost: q.m3d.ghost, hide: q.m3d.hide, focus: q.m3d.focus });
    }).catch(function () { el.innerHTML = '<div class="m3d-load">3D view not supported on this browser.</div>'; });
  }
  /* questions saved before a picture was split (in a paused quiz or the mistakes list) still point at the old picture: find the tile by its name */
  function occFix(q) {
    var t = q.options[q.answers ? q.answers[0] : q.answer] || "", base = t.replace(/\s*\((posterior|lateral) view[^)]*\)\s*$/, "");
    var ok = function (f, i) { return f && f.labels[i] && (f.labels[i][4] === t || f.labels[i][4] === base); };
    if (ok(S.occl[q.occ.f], q.occ.i)) return;
    var keys = Object.keys(S.occl || {}).filter(function (k) { return k === q.occ.f || k.indexOf(q.occ.f + "-") === 0; });
    for (var n = 0; n < keys.length; n++) {
      var L = S.occl[keys[n]].labels, j = -1;
      for (var m = 0; m < L.length; m++) if (L[m][4] === t) { j = m; break; }
      if (j < 0 && base !== t && keys[n] !== q.occ.f) for (m = 0; m < L.length; m++) if (L[m][4] === base) { j = m; break; }
      if (j > -1) { q.occ = { f: keys[n], i: j }; return; }
    }
  }
  function occHTML(q, shown) {
    occFix(q);
    var f = S.occl && S.occl[q.occ.f]; if (!f) return "";
    return '<figure class="occ"><div class="occ-scroll"><div class="occ-wrap" style="aspect-ratio:' + f.w + "/" + f.h + '"><img src="' + esc(f.src) + '" alt="Anatomy picture with its labels covered" width="' + f.w + '" height="' + f.h + '" loading="lazy">' +
      f.labels.map(function (b, i) { var me = i === q.occ.i; return '<span class="otile' + (me ? " q" : "") + (me && shown ? " show" : "") + '" style="left:' + b[0] + "%;top:" + b[1] + "%;width:" + b[2] + "%;height:" + b[3] + '%">' + (me ? (shown ? "" : "?") : "") + "</span>"; }).join("") +
      '</div></div><figcaption>' + esc(f.credit) + " Tap the picture to zoom.</figcaption></figure>";
  }
  document.addEventListener("click", function (e) { var w = e.target.closest && e.target.closest(".occ-wrap"); if (w && !w.closest(".spot")) w.classList.toggle("zoom"); });
  /* ---------- spotter (model C): tap the structure ---------- */
  function spotTasks(lids) {
    var out = [];
    Object.keys(S.occl || {}).forEach(function (fk) {
      var f = S.occl[fk]; if (!f.lecs.some(function (l) { return lids.indexOf(l) > -1; })) return;
      var names = {};
      f.lecs.forEach(function (lid) { var L = S.lectures[lid]; (L && L.picMcqs || []).forEach(function (q) { var a = q.answers ? q.answers[0] : q.answer; names[q.target] = q.options[a]; }); });
      Object.keys(f.pts).forEach(function (k) { if (names[k]) out.push({ f: fk, k: k, name: names[k], pt: f.pts[k] }); });
    });
    return shuffle(out);
  }
  /* a tap on a whole area (a lobe, the cerebellum…) counts anywhere inside that area's tint, not only next to the label line */
  function isArea(name) { return /\b(lobe|lobes|cerebellum|brainstem|hemisphere|region|cortex)\b/i.test(name); }
  var pixCache = {};
  function pixels(img) {
    var k = img.src; if (pixCache[k]) return pixCache[k];
    var W = Math.min(480, img.naturalWidth), H = Math.round(W * img.naturalHeight / img.naturalWidth);
    var c = document.createElement("canvas"); c.width = W; c.height = H;
    var g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, W, H);
    return (pixCache[k] = { W: W, H: H, d: g.getImageData(0, 0, W, H).data });
  }
  function tint(P, pt, r0, r1) {   /* median colour near a point, ignoring dark outlines and leader lines */
    var cx = pt[0] / 100 * (P.W - 1), cy = pt[1] / 100 * (P.H - 1), R = [], G = [], B = [];
    for (var y = Math.floor(cy - r1); y <= cy + r1; y++) for (var x = Math.floor(cx - r1); x <= cx + r1; x++) {
      var dd = Math.hypot(x - cx, y - cy); if (dd < r0 || dd > r1 || x < 0 || y < 0 || x >= P.W || y >= P.H) continue;
      var o = (y * P.W + x) * 4; if (P.d[o] + P.d[o + 1] + P.d[o + 2] < 330) continue;
      R.push(P.d[o]); G.push(P.d[o + 1]); B.push(P.d[o + 2]);
    }
    if (R.length < 6) return null;
    var med = function (a) { a.sort(function (u, v) { return u - v; }); return a[a.length >> 1]; };
    return [med(R), med(G), med(B)];
  }
  function cdist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }
  function inArea(img, t, others, tap) {
    try {
      if (!isArea(t.name) || !img || !img.complete || !img.naturalWidth) return false;
      var P = pixels(img), me = tint(P, t.pt, 3, 10), at = tint(P, tap, 0, 5);
      if (!me || !at || me[0] + me[1] + me[2] > 735) return false;            /* white background is not an area */
      var dm = cdist(at, me); if (dm > 24) return false;
      return others.every(function (o) { var c = tint(P, o.pt, 3, 10); return !c || cdist(at, c) > dm; });
    } catch (e) { return false; }
  }
  function spotterPanel(p, lids, back) {
    var tasks = spotTasks(lids).slice(0, 20), i = 0, score = 0;
    if (!tasks.length) { p.innerHTML = '<p class="src">No spotter pictures for these lectures yet.</p>'; return; }
    function render() {
      if (i >= tasks.length) {
        p.innerHTML = scoreRevealHTML(score, tasks.length) + '<div class="row"><button class="btn primary" id="sp-again">Try again</button>' + (back ? '<button class="btn" id="sp-back">Back</button>' : "") + "</div>";
        scoreReveal(p, score, tasks.length);
        p.querySelector("#sp-again").onclick = function () { spotterPanel(p, lids, back); };
        if (back) p.querySelector("#sp-back").onclick = back;
        return;
      }
      var t = tasks[i], f = S.occl[t.f], done = false;
      p.innerHTML = '<p class="qhead">Spotter ' + (i + 1) + " of " + tasks.length + '</p><div class="bar-track"><div class="bar-fill" style="width:' + (i / tasks.length * 100) + '%"></div></div><p class="qtext">Tap the ' + esc(t.name.charAt(0).toLowerCase() + t.name.slice(1)) + ".</p>" +
        '<figure class="occ spot"><div class="occ-wrap" style="aspect-ratio:' + f.w + "/" + f.h + '"><img src="' + esc(f.src) + '" alt="Anatomy picture, labels covered" width="' + f.w + '" height="' + f.h + '">' +
        f.labels.map(function (b) { return '<span class="otile" style="left:' + b[0] + "%;top:" + b[1] + "%;width:" + b[2] + "%;height:" + b[3] + '%"></span>'; }).join("") + "</div><figcaption>" + esc(f.credit) + "</figcaption></figure>" +
        '<div id="fb"></div><div class="qnav"><span></span><button class="btn" id="sp-next" type="button">Skip &rarr;</button></div>';
      var wrap = p.querySelector(".occ-wrap"), nx = p.querySelector("#sp-next");
      function mark(cls, x, y) { var m = document.createElement("span"); m.className = cls; m.style.left = x + "%"; m.style.top = y + "%"; wrap.appendChild(m); }
      function finishSpot(x, y) {
        if (done) return; done = true;
        var ok = false;
        if (x != null) { var dx = (x - t.pt[0]) * f.w / 100, dy = (y - t.pt[1]) * f.h / 100; ok = Math.sqrt(dx * dx + dy * dy) < Math.max(f.w, f.h) * 0.07 || inArea(p.querySelector(".occ-wrap img"), t, spotTasks(lids).filter(function (o) { return o.f === t.f && o.k !== t.k && isArea(o.name); }), [x, y]); mark("spot-hit " + (ok ? "ok" : "bad"), x, y); }
        if (!ok) mark("spot-ring", t.pt[0], t.pt[1]);
        if (ok) score++;
        p.querySelector("#fb").innerHTML = '<div class="why"><strong>' + (ok ? "Correct." : x == null ? "Skipped." : "Not quite.") + "</strong> " + (ok ? "" : "The dashed circle shows the " + esc(t.name.charAt(0).toLowerCase() + t.name.slice(1)) + ".") + "</div>";
        nx.classList.add("primary"); nx.innerHTML = (i + 1 < tasks.length ? "Next" : "See score") + " &rarr;";
      }
      wrap.addEventListener("click", function (e) { var r = wrap.getBoundingClientRect(); finishSpot((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); });
      nx.onclick = function () { if (!done) { finishSpot(null, null); return; } i++; render(); };
    }
    render();
  }
