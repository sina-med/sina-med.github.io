  /* ---------- weak spots: after a quiz, point to the part of the lecture (and the slides) behind each missed question ---------- */
  var STOP = {}; "about above after again also among and another any are because been before being between both but can cause caused causes could does doing down during each from have having here into its itself less more most much must only other over same should some such than that the their them then there these they this those through under until very what when where which while who whom why will with within without would your yours lecture slide slides following true false correct wrong statement statements regarding concerning".split(" ").forEach(function (w) { STOP[w] = 1; });
  function wTok(t) { return (String(t || "").replace(/<[^>]+>/g, " ").toLowerCase().match(/[a-z0-9à-ÿ]{3,}/g) || []).filter(function (w) { return !STOP[w]; }).map(function (w) { return w.length > 5 ? w.slice(0, 7) : w; }); }
  var SECIDX = {};
  function secIndex(lid) {
    if (SECIDX[lid]) return SECIDX[lid];
    var L = S.lectures[lid], secs = (L && L.summary) || [], df = {};
    var docs = secs.map(function (x, k) { var b = {}, ti = {}; wTok(x.html).forEach(function (w) { b[w] = (b[w] || 0) + 1; }); wTok(x.title).forEach(function (w) { ti[w] = 1; b[w] = (b[w] || 0) + 1; }); Object.keys(b).forEach(function (w) { df[w] = (df[w] || 0) + 1; }); return { k: k, title: x.title, b: b, ti: ti }; });
    return (SECIDX[lid] = { docs: docs, df: df, n: docs.length });
  }
  function bestSection(q, lids) {
    var ans = q.answers || [q.answer], words = wTok(q.q + " " + ans.map(function (n) { return q.options[n]; }).join(" ") + " " + (q.why || "") + " " + ans.map(function (n) { return (q.notes || [])[n] || ""; }).join(" "));
    var best = null;
    lids.forEach(function (lid) {
      var ix = secIndex(lid); if (!ix.n) return;
      ix.docs.forEach(function (d) {
        if (/^(key points|the big picture|overview|summary|in short|introduction)$/i.test(d.title)) return;
        var sc = 0; words.forEach(function (w) { if (d.b[w]) sc += (1 + (d.ti[w] ? 1.5 : 0)) * Math.log(1 + ix.n / ix.df[w]); });
        if (!best || sc > best.sc) best = { lid: lid, k: d.k, title: d.title, sc: sc };
      });
    });
    return best && best.sc > 1 ? best : null;
  }
  function weakHTML(missed) {
    if (!missed.length) return "";
    var byL = {}, order = [];
    missed.forEach(function (m) {
      var q = m.q, lid = q._lid || m.lid, lids = S.lectures[lid] ? [lid] : subLectures(subjectById(srcSubject(lid)) || { groups: [] }).map(function (x) { return x.id; }).filter(function (id) { return S.lectures[id]; });
      var sec = bestSection(q, lids), home = sec ? sec.lid : (S.lectures[lid] ? lid : null);
      if (!home) return;
      if (!byL[home]) { byL[home] = { secs: {}, slides: [], n: 0 }; order.push(home); }
      var e = byL[home]; e.n++;
      if (sec) { var t = e.secs[sec.k] || (e.secs[sec.k] = { k: sec.k, title: sec.title, n: 0 }); t.n++; }
      (q.slides || []).forEach(function (sl) { if (!e.slides.some(function (x) { return x.src === sl.src; })) e.slides.push({ s: sl, q: q }); });
    });
    if (!order.length) return "";
    order.sort(function (a, b) { return byL[b].n - byL[a].n; });
    return '<section class="weakbox"><h2 class="rev-h">Study next</h2><p class="meta">Where your missed questions come from. Start at the top.</p>' + order.map(function (lid) {
      var e = byL[lid], secs = Object.keys(e.secs).map(function (k) { return e.secs[k]; }).sort(function (a, b) { return b.n - a.n || a.k - b.k; });
      return '<div class="weak-l"><p class="weak-t"><a href="#/lecture/' + lid + '">' + esc(lectureTitle(lid) || S.lectures[lid].title) + '</a><span class="qn">' + e.n + " missed</span></p>" +
        (secs.length ? '<ul class="weak-s">' + secs.map(function (x) { return '<li><a href="#/lecture/' + lid + "/summary/" + x.k + '">' + esc(x.title) + "</a>" + (x.n > 1 ? ' <span class="weak-n">×' + x.n + "</span>" : "") + "</li>"; }).join("") + "</ul>" : "") +
        "</div>";
    }).join("") + "</section>";
  }

  /* a past-paper question asked in 2 or more exams: "Came up 3 times, in 4 papers" and an arrow that opens the papers
     (data from js/data/repeats.js, made by scripts/build-repeats.js; shuffled copies keep their key in _k) */
  function repeatHTML(q) {
    var r = (S.repeatSeen || {})[q._k || qKey(q)], N = S.repeatNames || {};
    if (!r) return "";
    var np = r.p.length;
    return '<span class="qrep"><span class="qrep-t">Came up ' + r.n + " times, in " + np + " paper" + (np > 1 ? "s" : "") + '</span><button class="qrep-b" type="button" aria-expanded="false" aria-label="Show the ' + np + ' papers" title="Show the papers"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<span class="qrep-l" hidden>' + r.p.map(function (id) { return '<a href="#/paper/' + esc(id) + '">' + esc(N[id] || id) + "</a>"; }).join("") + "</span></span>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".qrep-b"); if (!b) return;
    var l = b.parentNode.querySelector(".qrep-l"), on = l.hidden;
    l.hidden = !on; b.setAttribute("aria-expanded", String(on));
  });
  function questionsPanel(p, lec, resume) {
    var drafts = {};
    var all = lec.mcqs, qs = all, fullRun = true, i = 0, score = 0, wrong = [], done = [], marked = {}, key = "sina:best:" + lec.id, LET = "abcdefgh", streak = 0;
    if (resume) { qs = resume.qs; all = resume.full ? resume.qs : all; fullRun = !!resume.full; done = resume.done || []; i = 0; while (i < qs.length && done[i]) i++; if (i >= qs.length) i = qs.length - 1; }
    /* resume: the unfinished quiz is saved after every answer (one at a time, the most recent) */
    var smartBeta = /:smart$/.test(lec.id); /* Smart MCQ beta sessions never touch the student's saved quiz (sina:resume is synced) */
    function saveResume() {
      if (smartBeta || !done.some(Boolean) || i >= qs.length) return;
      var lite = qs.map(function (q) { var c = {}; for (var k in q) if (k !== "_fig") c[k] = q[k]; return c; });
      store.set("sina:resume", { id: lec.id, title: lec._title || resumeTitle(lec.id), back: location.hash, qs: lite, i: i, done: done, full: fullRun, t: Date.now() });
    }
    function clearResume() { if (smartBeta) return; var r = store.get("sina:resume", null); if (r && r.id === lec.id) store.del("sina:resume"); }
    function keyText(q) {
      var ans = q.answers || [q.answer];
      return ans.map(function (n) { return LET[n] + ". " + q.options[n]; }).join(" and ");
    }
    function feedback(q, ok, skipped, pts) {
      return whyHTML(q) + ansFigHTML(q) + qClipHTML(q) + prepLinksHTML(q, lec.id) + slidesHTML(q) + refsHTML(q) + '<div class="rep-line q-acts"><button type="button" class="ico-btn q-rep" id="rep" aria-label="Report a mistake in this question" data-tip="Report a mistake in this question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
    }
    function render() {
      if (i >= qs.length) {
        clearResume();
        score = 0; wrong = [];
        qs.forEach(function (q, n) { var d = done[n] || { chosen: [], ok: false, pts: 0 }; score += d.ok ? 1 : (d.pts || 0); if (!d.ok) wrong.push({ q: q, n: n + 1, chosen: d.chosen }); });
        score = Math.round(score * 100) / 100;
        var full = fullRun, best = store.get(key, 0);
        if (full && score > best && !/:smart$/.test(lec.id)) { best = score; store.set(key, best); } /* no best-score key for Smart MCQ beta sessions */
        var missed = wrong.slice();
        /* recap: one mark per question, in order; tap one to go back to it */
        var recap = '<div class="recap" aria-label="Your answers, question by question">' + qs.map(function (q, n) {
          var d = done[n] || { skipped: true }, k = d.ok ? "ok" : d.skipped || !d.chosen || !d.chosen.length ? "skip" : d.pts > 0 ? "part" : "no";
          var lab = { ok: "right", no: "wrong", part: "partly right", skip: "not answered" }[k];
          return '<button type="button" class="recap-m ' + k + '" style="--i:' + Math.min(n, 24) + '" data-n="' + n + '" aria-label="Question ' + (n + 1) + ": " + lab + '">' + { ok: "✓", no: "×", part: "½", skip: "–" }[k] + "</button>";
        }).join("") + "</div>";
        p.innerHTML = scoreRevealHTML(score, qs.length) + recap +
          (full ? "<p>Best score on this device: " + fmtPts(best) + " / " + all.length + ".</p>" : "<p>Retry of the questions you missed.</p>") +
          '<div class="row">' + (markedList(marked).length ? '<button class="btn primary" id="gomk">Go back to marked questions (' + markedList(marked).length + ')</button>' : "") + (missed.length ? '<button class="btn primary" id="rev">Show only my wrong answers (' + missed.length + ')</button><button class="btn" id="retry">Retry only these</button>' : '<p class="src">No wrong answers. Well done.</p>') +
          '<button class="btn" id="again">' + (full ? "Try again" : "Back to the full quiz") + '</button></div>' + weakHTML(missed.map(function (w) { return { q: w.q, lid: lec.id }; })) + '<div id="review"></div>';
        scoreReveal(p, score, qs.length); streak = 0;
        p.querySelectorAll(".recap-m").forEach(function (b) { b.onclick = function () { i = +b.dataset.n; render(); window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 120); }; });
        /* Smart MCQ beta hook: lets the beta add its revision summary under the score */
        try { document.dispatchEvent(new CustomEvent("sina:quizend", { detail: { lec: lec.id, qs: qs, done: done, panel: p } })); } catch (e) {}
        var gm = p.querySelector("#gomk"); if (gm) gm.onclick = function () { i = markedList(marked)[0]; render(); window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 120); };
        p.querySelector("#again").onclick = function () { qs = all.map(shuffleQ); fullRun = true; i = 0; score = 0; wrong = []; done = []; marked = {}; render(); };
        if (missed.length) {
          p.querySelector("#retry").onclick = function () { qs = missed.map(function (w) { return shuffleQ(w.q); }); fullRun = false; i = 0; score = 0; wrong = []; done = []; marked = {}; render(); };
          p.querySelector("#rev").onclick = function () {
            var box = p.querySelector("#review");
            if (box.innerHTML) { box.innerHTML = ""; this.textContent = "Show only my wrong answers (" + missed.length + ")"; return; }
            this.textContent = "Hide my wrong answers";
            box.innerHTML = '<h2 class="rev-h">Your wrong answers</h2>' + missed.map(function (w) {
              var q = w.q, ans = q.answers || [q.answer];
              return '<div class="rev-item"><p class="qhead">Question ' + w.n + originHTML(q) + '</p>' + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, q._fig || (lec.visual && lec.visual.figure))) + "</p>" + (q.flow ? flowHTML(q, true) : q.occ ? occHTML(q, true) : "") +
                q.options.map(function (o, n) {
                  var om = optMark(ans, w.chosen || [], n), cls = om.cls, tag = om.tag;
                  return '<div class="opt static' + cls + '"><span class="letter">' + LET[n].toUpperCase() + "</span><span>" + esc(o) + "</span>" + tag + (optNote(q, n) ? '<span class="onote">' + esc(optNote(q, n)) + "</span>" : "") + "</div>";
                }).join("") + whyHTML(q) + ansFigHTML(q) + slidesHTML(q) + "</div>";
            }).join("");
            box.scrollIntoView({ behavior: "smooth", block: "start" });
          };
        }
        return;
      }
      var q = qs[i], multi = true;
      var qfig = q._fig || (lec.visual && lec.visual.figure);
      var qph = q.img ? qimgHTML(q) : q.m3d ? m3dHTML(q) : q.flow ? flowHTML(q, !!done[i]) : q.occ ? occHTML(q, !!done[i]) : q.target ? photoQ(q._lid || lec.id, q.target) : "";
      var pic = qph ? qph : (q.target && qfig)
        ? '<div class="diagram-box qfig">' + figureSVG(qfig, { mode: "quiz", target: q.target, uid: "q" + i }) + "</div>"
        : "";
      p.innerHTML = qbarHTML(i, qs.length, marked, i + 1 < qs.length ? "Next" : "Finish", false, false) + '<p class="qhead">' + (q.src && srcSection(q, lec.id) < 0 ? '<span class="qsrc">' + esc(q.src) + "</span>" : "") + (q._from || q.seen ? '<span class="qfrom">' + esc(q._from || q.seen) + "</span>" : "") + (q._off ? '<span class="qoff">Not on the midterm</span>' : "") + (q.extra ? '<span class="qoff qextra">' + esc(q.extra) + "</span>" : "") + flameHTML(streak, false) + repeatHTML(q) + '</p>' + ecgProgress(done.filter(Boolean).length / qs.length) + caseHTML(q) + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, qfig)) + "</p>" + pic +
        (q._fmt ? '<p class="src">' + (q._fmt === "single" ? "Choose one answer" : "Select all that apply") + "</p>" : "") + q.options.map(function (o, n) { return '<button class="opt" data-n="' + n + '" aria-pressed="false"><span class="letter">' + LET[n].toUpperCase() + "</span><span>" + esc(o) + "</span></button>"; }).join("") + '<div id="fb"></div>' + (multi ? '<div class="qdock"><button class="btn primary" id="chk" type="button" disabled>Check</button></div>' : "");
      centerTarget(p); m3dMount(p, q);
      var opts = p.querySelectorAll(".opt");
      function finish(chosen, skipped) {
        var ans = q.answers || [q.answer];
        var ok = chosen.length === ans.length && chosen.every(function (n) { return ans.indexOf(n) > -1; }), pts = qPoints(q, chosen);
        var fresh = !done[i];
        if (fresh) {
          done[i] = { chosen: chosen, ok: ok, pts: pts, skipped: !!skipped }; trackAnswer(q, lec.id, ok);
          if (!skipped && !smartBeta) missRecord(q, chosen, ok, q._lid || lec.id);
          /* Smart MCQ beta hook (js/smart-beta.js listens only when the beta is switched on) */
          try { document.dispatchEvent(new CustomEvent("sina:answer", { detail: { q: q, lec: lec.id, chosen: chosen.slice(), ok: ok, skipped: !!skipped } })); } catch (e) {}
          var was = streak; streak = ok ? streak + 1 : 0;
          var fl = p.querySelector(".streak"); if (fl) fl.outerHTML = flameHTML(streak, streak === 5 || (was >= 5 && !ok), was);
          else if (streak >= 5) p.querySelector(".qhead").insertAdjacentHTML("beforeend", flameHTML(streak, streak === 5));
        }
        opts.forEach(function (x) {
          var n = +x.dataset.n; x.disabled = true; x.classList.remove("picked");
          if (ans.indexOf(n) > -1) x.classList.add("correct"); else if (chosen.indexOf(n) > -1) x.classList.add("wrong");
          var on = optNote(q, n); if (on) x.insertAdjacentHTML("beforeend", '<span class="onote">' + (/^(correct|wrong)\b/i.test(on) ? "" : ans.indexOf(n) > -1 ? "Correct. " : "Wrong. ") + esc(on) + "</span>");
        });
        var c = p.querySelector("#chk");
        if (c) { var nx = document.createElement("button"); nx.className = "btn primary"; nx.id = "qnext"; nx.type = "button"; nx.innerHTML = (i + 1 < qs.length ? "Next question" : "See score") + " &rarr;"; nx.onclick = function () { p.querySelector("#fwd").click(); }; c.replaceWith(nx); }
        if (q.origin && !p.querySelector(".qhead .qorigin")) p.querySelector(".qhead").insertAdjacentHTML("beforeend", originHTML(q));
        if (fresh && !skipped) answerFx(opts, ans, chosen, ok);
        var ot = p.querySelector(".otile.q"); if (ot) { ot.classList.add("show"); ot.textContent = ""; }
        if (q.flow) { var fq = p.querySelector(".flowq"); if (fq) fq.outerHTML = flowHTML(q, true); }
        document.getElementById("fb").innerHTML = feedback(q, ok, skipped, (done[i] || {}).pts);
        if (!skipped) followMount(document.getElementById("fb"), q);
        if (!skipped && !ok) drillMount(document.getElementById("fb"), q, chosen, q._lid || lec.id, function () { p.querySelector("#fwd").click(); });
        p.querySelector("#rep").onclick = function () { reportMistake(q, lec.id); };
        /* optional written reasoning (js/reason.js): adds its box to the feedback, never touches score or progress */
        try { document.dispatchEvent(new CustomEvent("sina:feedback", { detail: { q: q, key: q._k || qKey(q), lec: q._lid || lec.id, quiz: lec.id, ok: ok, skipped: !!skipped, fresh: fresh, el: document.getElementById("fb") } })); } catch (e) {}
        saveResume();
        var qe = p.querySelector(".qecg"); if (qe) qe.outerHTML = ecgProgress(done.filter(Boolean).length / qs.length);
        var fw = p.querySelector("#fwd"); fw.classList.add("primary"); fw.innerHTML = (i + 1 < qs.length ? "Next" : "See score") + " &rarr;";
        if (!skipped) (p.querySelector("#qnext") || fw).focus({ preventScroll: true });
      }
      if (multi) {
        opts.forEach(function (b) { b.addEventListener("click", function () { var on = b.getAttribute("aria-pressed") !== "true"; if (on && q._fmt === "single") opts.forEach(function (x) { x.setAttribute("aria-pressed", "false"); x.classList.remove("picked"); }); b.setAttribute("aria-pressed", String(on)); b.classList.toggle("picked", on); sync(); }); });
        p.querySelector("#chk").addEventListener("click", function () {
          var chosen = []; opts.forEach(function (b) { if (b.getAttribute("aria-pressed") === "true") chosen.push(+b.dataset.n); });
          finish(chosen);
        });
      } else {
        opts.forEach(function (b) { b.addEventListener("click", function () { finish([+b.dataset.n]); }); });
      }
      function toTop() { window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 120); }
      qbarWire(p, { i: i, n: qs.length, marked: marked, state: function (k) { var x = done[k]; return x ? (x.ok ? "ok" : "bad") : ""; }, go: function (k) { i = k; render(); toTop(); } });
      p.querySelector("#prev").onclick = function () { if (i > 0) { i--; render(); toTop(); } };
      p.querySelector("#fwd").onclick = function () {
        if (done[i]) { i++; render(); toTop(); return; }
        /* moving on without answering: keep any ticked options and come back to it later */
        var picked = []; opts.forEach(function (b) { if (b.getAttribute("aria-pressed") === "true") picked.push(+b.dataset.n); });
        if (picked.length) drafts[i] = picked; else delete drafts[i];
        if (i + 1 < qs.length) { i++; render(); toTop(); return; }
        /* last question: point to the unanswered ones, or show the score */
        var left = []; qs.forEach(function (x, k) { if (!done[k]) left.push(k); });
        var other = left.filter(function (k) { return k !== i; });
        document.getElementById("fb").innerHTML = '<div class="why"><strong>' + left.length + " question" + (left.length > 1 ? "s" : "") + " not answered yet.</strong> Unanswered questions count as 0 in the score." +
          '<div class="row" style="margin-top:.6rem">' + (other.length ? '<button class="btn primary" id="goleft" type="button">Go to question ' + (other[0] + 1) + "</button>" : "") + '<button class="btn" id="finnow" type="button">See score anyway</button></div></div>';
        var gl = document.getElementById("goleft"); if (gl) gl.onclick = function () { i = other[0]; render(); toTop(); };
        document.getElementById("finnow").onclick = function () { i = qs.length; render(); toTop(); };
        document.getElementById("fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      if (!done[i] && drafts[i] && multi) opts.forEach(function (b) { if (drafts[i].indexOf(+b.dataset.n) > -1) { b.setAttribute("aria-pressed", "true"); b.classList.add("picked"); } });
      /* Check stays greyed out until an option is ticked */
      function sync() { var c = p.querySelector("#chk"); if (c) c.disabled = !p.querySelector('.opt[aria-pressed="true"]'); }
      sync();
      /* coming back to an answered question: show it as answered */
      if (done[i]) finish(done[i].chosen, done[i].skipped);
    }
    render();
  }

  /* lecture flashcards, scheduled like Anki (sina:fcsrs, key "lectureId|cardId") */
  function cardsPanel(p, lec) {
    var filter = "all", cram = false, queue = [], shown = false, done = 0, LK = lec.id + "|";
    var kinds = lec.cards.some(function (x) { return x.type === "image"; }) ? [["all", "All"], ["text", "Text"], ["image", "Pictures"]] : [];
    function pool() { return lec.cards.filter(function (c) { return filter === "all" || c.type === filter; }); }
    function build() {
      var sr = store.get("sina:fcsrs", {}), d = dayNo(), L = pool();
      queue = cram ? shuffle(L.slice()) : shuffle(L.filter(function (c) { var e = sr[LK + c.id]; return e && e[0] <= d; })).concat(L.filter(function (c) { return !sr[LK + c.id]; }));
    }
    function reset() { var sr = store.get("sina:fcsrs", {}); Object.keys(sr).forEach(function (k) { if (k.indexOf(LK) === 0) delete sr[k]; }); store.set("sina:fcsrs", sr); cram = false; done = 0; shown = false; build(); render(); }
    function render() {
      var sr = store.get("sina:fcsrs", {}), d = dayNo(), L = pool(), nN = 0, nL = 0, nR = 0;
      queue.forEach(function (c) { var e = sr[LK + c.id]; if (!e) nN++; else if (!e[1]) nL++; else nR++; });
      var learned = L.filter(function (c) { var e = sr[LK + c.id]; return e && e[1] > 0; }).length;
      var tools = '<div class="deck-tools"><div class="chips" role="group" aria-label="Card type">' + kinds.map(function (f) { return '<button data-f="' + f[0] + '" aria-pressed="' + (f[0] === filter) + '">' + f[1] + "</button>"; }).join("") +
        '</div><span class="progress-line">' + (queue.length ? nN + " new · " + nL + " learning · " + nR + " to review" : learned + " of " + L.length + " cards learned") + "</span></div>";
      function wireChips() { p.querySelectorAll(".chips button").forEach(function (b) { b.onclick = function () { filter = b.dataset.f; shown = false; build(); render(); }; }); }
      if (!queue.length) {
        var nd = null; L.forEach(function (c) { var e = sr[LK + c.id]; if (e && (nd === null || e[0] < nd)) nd = e[0]; });
        var dd = nd === null ? null : nd - d;
        p.innerHTML = tools + '<div class="fc-donebox"><p><strong>' + (done ? "Done for now." : "All caught up on this lecture.") + "</strong> " +
          (dd === null ? "" : "The next card comes back " + (dd <= 0 ? "today" : dd === 1 ? "tomorrow" : "in " + dd + " days") + ".") + "</p>" +
          '<p class="meta">Cards come back just before you would forget them: rate a card Again, Hard, Good or Easy and the next time is set from that.</p>' +
          '<div class="row"><button class="btn primary" id="cram">Go through all ' + L.length + ' cards anyway</button><button class="btn" id="rst">Reset progress</button></div></div>';
        wireChips(); remindSoon();
        p.querySelector("#cram").onclick = function () { cram = true; shown = false; build(); render(); };
        p.querySelector("#rst").onclick = reset;
        return;
      }
      var c = queue[0], e = sr[LK + c.id], pic = "";
      if (c.type === "image" && photoQ(lec.id, c.target)) pic = photoQ(lec.id, c.target);
      else if (c.type === "image") {
        pic = lec.visual && lec.visual.figure
          ? '<div class="diagram-box">' + figureSVG(lec.visual.figure, { mode: "quiz", target: c.target, uid: "fc" }) + "</div>"
          : '<div class="diagram-box">' + orbitSVG({ mode: "quiz", target: c.target, uid: "fc" }) + "</div>";
      }
      var front = '<div class="kind">' + (c.type === "image" ? "Picture card" : "Text card") + (e ? "" : ' <span class="ak-newtag">New</span>') + '</div><div class="front">' + esc(c.type === "image" && lec.visual && lec.visual.figure ? figQText({ q: c.front, target: c.target }, lec.visual.figure) : c.front) + "</div>" + pic;
      p.innerHTML = tools +
        '<div class="fc-stage"><div class="fcard flip3d' + (shown ? " flipped" : "") + '" aria-live="polite"><div class="fc-face fc-front">' + front + '<p class="fc-tap">Tap to flip</p></div>' +
        '<div class="fc-face fc-back"><div class="kind">Answer</div><div class="front small">' + esc(c.front) + '</div><div class="back"><p>' + esc(c.back) + "</p></div></div></div></div>" +
        '<div class="fc-actions" id="fcact"></div><p class="fc-swipe">Tap the card to flip it. Then swipe right for Good, left for Again.</p>' +
        '<div class="row" style="margin-top:1rem"><button class="btn" id="shuf">Shuffle</button><button class="btn" id="rst">Reset progress</button></div>';
      centerTarget(p); wireChips();
      var card = p.querySelector(".fcard"), act = p.querySelector("#fcact");
      function acts() {
        act.innerHTML = shown ? rateHTML(e) : '<button class="btn primary fc-show" id="fcshow" type="button">Show answer</button>';
        act.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { rate(+b.dataset.g); }; });
        var sb = act.querySelector("#fcshow"); if (sb) sb.onclick = flip;
      }
      function flip() { shown = !shown; card.classList.toggle("flipped", shown); acts(); if (shown) { var g = act.querySelector(".r3"); if (g) g.focus({ preventScroll: true }); } }
      function rate(g) {
        var s2 = store.get("sina:fcsrs", {}), nx = srsNext(e, g); s2[LK + c.id] = nx; store.set("sina:fcsrs", s2); fcLog();
        queue.shift(); if (!nx[1]) queue.splice(Math.min(3, queue.length), 0, c); else done++;
        fcOut(card, g === 1 ? -1 : 1, function () { shown = false; render(); });
      }
      acts();
      fcWire(card, function () { return shown; }, flip, function (dir) { rate(dir > 0 ? 3 : 1); });
      fcKeys(card, function () { return shown; }, flip, rate);
      p.querySelector("#shuf").onclick = function () { queue = shuffle(queue); shown = false; render(); };
      p.querySelector("#rst").onclick = reset;
    }
    build(); render();
  }

  function deeperPanel(p, lec) {
    if (!lec.deeper || !lec.deeper.length) { p.innerHTML = '<div class="note">Extra reading for this lecture is coming with the full version. Meanwhile, the Summary, Questions and Flashcards tabs cover the lecture.</div>'; return; }
    p.innerHTML = '<div class="note">Everything here goes beyond your lecture. It is optional, sourced, and meant to help you understand the topic more deeply.</div>' +
      lec.deeper.map(function (d, n) { return "<details" + (n === 0 ? " open" : "") + "><summary>" + esc(d.title) + "</summary>" + d.html + "</details>"; }).join("");
  }

  function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
  function previewSrc(r) {
    if (r.img) return r.img;
    var m = /youtube\.com\/watch\?v=([\w-]{11})/.exec(r.url) || /youtu\.be\/([\w-]{11})/.exec(r.url);
    if (m) return "https://img.youtube.com/vi/" + m[1] + "/hqdefault.jpg";
    return "https://s.wordpress.com/mshots/v1/" + encodeURIComponent(r.url) + "?w=640&h=400";
  }
  function resourcesPanel(p, lec) {
    var noRes = !lec.resources || !lec.resources.length;
    p.innerHTML = noRes ? '<div class="note">Videos and websites for this lecture are coming with the full version.</div>' : ( '<p>Each card shows a preview of the page, video or model you will open. Links open other websites and need an internet connection. Items marked "reviewed by title and description only" were not watched in full.</p><ul class="rgrid">' +
      lec.resources.map(function (r) {
        return '<li class="rcard"><a class="rlink" href="' + esc(r.url) + '" target="_blank" rel="noopener"><span class="rthumb" data-host="' + esc(hostOf(r.url)) + '"><img loading="lazy" alt="" src="' + esc(previewSrc(r)) + '"><span class="rkind">' + esc(r.kind) + '</span></span>' +
          '<span class="rbody"><span class="t">' + esc(r.title) + '</span><span class="w">' + esc(r.why) + '</span><span class="dom">' + esc(hostOf(r.url)) + "</span>" + (r.note ? '<span class="n">' + esc(r.note) + "</span>" : "") + "</span></a></li>";
      }).join("") + "</ul>");
    var sub = subjectById(lec.subject), extra = "";
    var chans = (S.channels && (S.channels[lec.id] || S.channels[lec.subject])) || [];
    if (chans.length) extra += "<h2>Channels worth following</h2><ul class=\"rgrid\">" + chans.map(function (r) {
      return '<li class="rcard"><a class="rlink" href="' + esc(r.url) + '" target="_blank" rel="noopener"><span class="rthumb" data-host="' + esc(hostOf(r.url)) + '"><img loading="lazy" alt="" src="' + esc(previewSrc(r)) + '"><span class="rkind">Channel</span></span><span class="rbody"><span class="t">' + esc(r.title) + '</span><span class="w">' + esc(r.why) + '</span><span class="dom">' + esc(hostOf(r.url)) + "</span></span></a></li>";
    }).join("") + "</ul>";
    if (S.apps && S.apps.length) extra += "<h2>Apps and practice sites</h2><ul class=\"rgrid\">" + S.apps.map(function (r) {
      return '<li class="rcard"><a class="rlink" href="' + esc(r.url) + '" target="_blank" rel="noopener"><span class="rthumb" data-host="' + esc(hostOf(r.url)) + '"><img loading="lazy" alt="" src="' + esc(previewSrc(r)) + '"><span class="rkind">' + esc(r.kind) + '</span></span><span class="rbody"><span class="t">' + esc(r.title) + '</span><span class="w">' + esc(r.why) + '</span><span class="dom">' + esc(hostOf(r.url)) + "</span>" + (r.note ? '<span class="n">' + esc(r.note) + "</span>" : "") + "</span></a></li>";
    }).join("") + "</ul>";
    if (extra) p.insertAdjacentHTML("beforeend", extra);
    p.querySelectorAll(".rthumb img").forEach(function (img) {
      img.addEventListener("error", function () {
        var box = img.parentNode; img.remove();
        box.classList.add("nofoto");
        var f = document.createElement("span"); f.className = "rfallback"; f.textContent = box.dataset.host; box.insertBefore(f, box.firstChild);
      });
    });
  }

