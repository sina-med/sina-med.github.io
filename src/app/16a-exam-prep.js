  /* a short clip for a question that comes up often: shown under the explanation, loads only when tapped */
  function qClipHTML(q) { return q && q.clip && q.clip.url && ytId(q.clip.url) ? sumClipsHTML({ clips: [q.clip] }) : ""; }

  /* ---------- Exam Prep fields on lecture questions (tools/exam-prep/SCHEMA.md); every one is optional ---------- */
  /* followUps: { "<option index>": [mcq, ...] }. q.follow is the older single same-patient question { q, options, answer } (followMount);
     a follow in the per-option shape is still read as a fallback */
  function drillFollow(q) { var f = q && (q.followUps || q.follow); return f && typeof f === "object" && !f.options ? f : null; }
  /* the summary section that teaches a question: sec (an id from the lecture's summary), else src if it names a section.
     src is otherwise the visible source label (paper name), shown before answering as before. */
  function secOf(q, lid, id) {
    var L = id && S.lectures[q._lid || lid], secs = (L && L.summary) || [];
    for (var k = 0; k < secs.length; k++) if (secs[k].id && secs[k].id === id) return k;
    return -1;
  }
  function srcSection(q, lid) { return q && q.src ? secOf(q, lid, q.src) : -1; }
  function secSection(q, lid) { var k = q && q.sec ? secOf(q, lid, q.sec) : -1; return k > -1 ? k : srcSection(q, lid); }
  /* where a question came from (past exam, lecturer's test, mock): shown only once it is answered, in the look of "Came up N times" */
  function originHTML(q) {
    var o = q && q.origin; if (!o || !o.label) return "";
    return '<span class="qrep qorigin"><span class="qrep-t">' + esc(o.label) + "</span></span>";
  }
  function ytId(url) {
    var m = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(String(url || ""));
    return m ? m[1] : "";
  }
  function clipT(s) { s = Math.max(0, Math.round(+s || 0)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function clipRange(c) { return clipT(c.start) + (c.end ? "-" + clipT(c.end) : ""); }
  function clipWatchURL(c) {
    var id = ytId(c.url);
    return id ? "https://www.youtube.com/watch?v=" + id + (c.start ? "&t=" + Math.round(+c.start) + "s" : "") : c.url;
  }
  /* after answering: the summary section that teaches it, and a short video for concepts flagged difficult */
  function prepLinksHTML(q, lid) {
    var out = [], k = secSection(q, lid), L = S.lectures[q._lid || lid];
    if (k > -1) out.push('<li><a href="#/lecture/' + esc(L.id) + "/summary/" + k + '">Read this in the summary: ' + esc(L.summary[k].title) + "</a></li>");
    if (q.origin && q.origin.url) out.push('<li><a href="' + esc(q.origin.url) + '" target="_blank" rel="noopener">See the original question in ' + esc(q.origin.linkText || q.origin.label) + " (PDF)</a></li>");
    if (q.clip && q.clip.url && !ytId(q.clip.url)) out.push('<li><a href="' + esc(clipWatchURL(q.clip)) + '" target="_blank" rel="noopener">Watch the explanation (' + clipRange(q.clip) + ")</a></li>");
    return out.length ? '<div class="q-refs q-prep"><ul>' + out.join("") + "</ul></div>" : "";
  }
  /* summary sections with clips: a trimmed YouTube embed that loads only when tapped (privacy-enhanced youtube-nocookie.com, allowed by the CSP) */
  function sumClipsHTML(sec) {
    return (sec.clips || []).map(function (c) {
      var id = ytId(c.url); if (!id) return c.url ? '<p class="yclip-l"><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.caption || "Watch the video") + "</a></p>" : "";
      return '<figure class="yclip"><div class="yclip-f" data-yt="' + id + '" data-s="' + Math.round(+c.start || 0) + '" data-e="' + Math.round(+c.end || 0) + '" data-title="' + esc(c.caption || "Video") + '"><button class="btn primary yclip-play" type="button">Play the clip (' + clipRange(c) + ")</button></div>" +
        "<figcaption>" + (c.caption ? esc(c.caption) + " " : "") + '<a href="' + esc(clipWatchURL(c)) + '" target="_blank" rel="noopener">Open on YouTube</a></figcaption></figure>';
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".yclip-play"); if (!b) return;
    var f = b.parentNode, d = f.dataset;
    f.innerHTML = '<iframe title="' + esc(d.title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/' + esc(d.yt) + "?autoplay=1&rel=0&start=" + (+d.s || 0) + (+d.e ? "&end=" + d.e : "") + '"></iframe>';
  });

  /* ---------- weak concepts: questions answered wrong, with their misconception tags (sina:missq, synced with the account)
     entry = { l: lecture id, m: [misconception tags], t: [concept tags], s: srsNext entry }. Only questions that carry tags or miss are kept. */
  var MISSQ = "sina:missq";
  function missRecord(q, chosen, ok, lid) {
    if (!q || !(q.miss || q.tags) || !lid || /^mix:[^:+]+:smart$/.test(lid)) return;
    var Q = store.get(MISSQ, {}), k = q._k || qKey(q), e = Q[k], ans = q.answers || [q.answer];
    if (ok) {
      if (!e) return;
      e.s = srsNext(e.s, 3);
      if (e.s[1] >= 30) delete Q[k];   /* known for a month: off the list */
    } else {
      e = Q[k] || (Q[k] = { l: lid, m: [], t: q.tags || [] });
      chosen.forEach(function (n) { var m = (q.miss || [])[n]; if (ans.indexOf(n) < 0 && m && e.m.indexOf(m) < 0) e.m.push(m); });
      e.s = srsNext(e.s, 1);
    }
    store.set(MISSQ, Q);
  }
  /* a wrong follow-up adds its misconception to the main question's entry */
  function missTag(k, tag) {
    if (!tag) return;
    var Q = store.get(MISSQ, {}), e = Q[k]; if (!e || e.m.indexOf(tag) > -1) return;
    e.m.push(tag); store.set(MISSQ, Q);
  }
  /* missed questions of these lectures that are due today, ready to quiz (copies, options mixed) */
  function missedDue(ids, lecQs) {
    var Q = store.get(MISSQ, {}), d = dayNo(), out = [], seen = {};
    ids.forEach(function (id) {
      var L = S.lectures[id]; if (!L) return;
      var fig = L.visual && L.visual.figure;
      lecQs(id).forEach(function (q) {
        var k = qKey(q), e = Q[k];
        if (!e || seen[k] || !e.s || e.s[0] > d || (q.target && !fig)) return;
        seen[k] = 1;
        var c = {}; for (var x in q) c[x] = q[x];
        c._fig = fig; c._lid = id; c._from = ids.length > 1 ? lectureTitle(id) : ""; out.push(shuffleQ(c));
      });
    });
    return out;
  }

  /* ---------- drill-down: a wrong pick with follow-ups gets up to 3 short questions on that misconception (not scored) ---------- */
  function drillMount(box, q, chosen, lid, next) {
    var f = drillFollow(q); if (!f || !box) return;
    var ans = q.answers || [q.answer], wi = -1;
    chosen.some(function (n) { if (ans.indexOf(n) < 0 && f[n] && f[n].length) { wi = n; return true; } });
    if (wi < 0) return;
    var chain = f[wi].slice(0, 3), mis = (q.miss || [])[wi] || "", key = q._k || qKey(q), step = 0, LET = "abcdefgh";
    var w = document.createElement("div"); w.className = "follow drill";
    w.innerHTML = '<p class="fu-h">' + "Practise this point" + " <span>up to " + chain.length + " short question" + (chain.length > 1 ? "s" : "") + ", not scored</span></p>" +
      '<button class="btn primary" type="button" data-dr="go">Drill this</button>';
    box.appendChild(w);
    w.querySelector("[data-dr=go]").onclick = show;
    function show() {
      var fq = shuffleQ(chain[step]), fa = fq.answers || [fq.answer], one = fa.length === 1;
      w.innerHTML = '<p class="fu-h">Follow-up ' + (step + 1) + " of up to " + chain.length + " <span>not scored</span></p>" +
        '<p class="qtext fu-q">' + esc(fq.q) + "</p>" + (one ? "" : '<p class="src">Select all that apply</p>') +
        fq.options.map(function (o, n) { return '<button class="opt" type="button" data-n="' + n + '" aria-pressed="false"><span class="letter">' + LET[n].toUpperCase() + "</span><span>" + esc(o) + "</span></button>"; }).join("") +
        '<button class="btn primary" type="button" data-dr="chk">Check my answer</button><div class="fu-fb"></div>';
      var opts = w.querySelectorAll(".opt");
      opts.forEach(function (b) { b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        if (on && one) opts.forEach(function (x) { x.setAttribute("aria-pressed", "false"); x.classList.remove("picked"); });
        b.setAttribute("aria-pressed", String(on)); b.classList.toggle("picked", on);
      }); });
      w.querySelector("[data-dr=chk]").onclick = function () {
        var picked = []; opts.forEach(function (b) { if (b.getAttribute("aria-pressed") === "true") picked.push(+b.dataset.n); });
        if (!picked.length) return;
        var ok = picked.length === fa.length && picked.every(function (n) { return fa.indexOf(n) > -1; });
        opts.forEach(function (x) {
          var n = +x.dataset.n; x.disabled = true; x.classList.remove("picked");
          if (fa.indexOf(n) > -1) x.classList.add("correct"); else if (picked.indexOf(n) > -1) x.classList.add("wrong");
          var on = optNote(fq, n); if (on) x.insertAdjacentHTML("beforeend", '<span class="onote">' + (/^(correct|wrong)\b/i.test(on) ? "" : fa.indexOf(n) > -1 ? "Correct. " : "Wrong. ") + esc(on) + "</span>");
        });
        this.remove();
        if (!ok) picked.forEach(function (n) { if (fa.indexOf(n) < 0) missTag(key, (fq.miss || [])[n] || mis); });
        var more = !ok && step + 1 < chain.length;
        w.querySelector(".fu-fb").innerHTML = whyHTML(fq) + slidesHTML(fq) +
          '<p class="fu-end">' + (ok ? "Right. Back to the main questions." : more ? "Not yet. One more on the same idea." : "That was the last follow-up. It is on your missed list and will come back.") + "</p>" +
          '<div class="row">' + (more ? '<button class="btn primary" type="button" data-dr="more">Next follow-up</button>' : "") + '<button class="btn' + (more ? "" : " primary") + '" type="button" data-dr="next">Next question &rarr;</button></div>';
        var m = w.querySelector("[data-dr=more]"); if (m) m.onclick = function () { step++; show(); };
        w.querySelector("[data-dr=next]").onclick = next;
        (m || w.querySelector("[data-dr=next]")).focus({ preventScroll: true });
      };
      w.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
