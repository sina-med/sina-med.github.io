  /* ---------- search ---------- */
  function searchIndex() {
    var out = [];
    progSubjects().forEach(function (sub) {
      out.push({ kind: "Subject", title: sub.name, sub: sub.semester, href: sub.groups ? "#/subject/" + sub.id : null, hay: sub.name + " " + (sub.blurb || "") });
      (sub.groups || []).forEach(function (g) {
        g.items.forEach(function (it) {
          var lec = S.lectures[it.id], extra = "";
          if (lec) extra = (lec.exam || []).join(" ") + " " + (lec.summary || []).map(function (x) { return x.title; }).join(" ");
          out.push({ kind: lec ? "Lecture" : "Coming soon", title: it.title, sub: sub.name + " \u00b7 " + g.name,
                     href: lec ? "#/lecture/" + it.id : null, hay: it.title + " " + g.name + " " + sub.name + " " + extra });
        });
      });
    });
    progSubjects().forEach(function (sub) { (sub.groups || []).forEach(function (g) { g.items.forEach(function (it) {
      var L = S.lectures[it.id]; if (!L) return;
      var fig = L.visual && L.visual.figure;
      (L.mcqs || []).forEach(function (q, n) {
        if (q.target && !fig) return;
        out.push({ kind: "Question", deep: 1, title: q.q.replace(/\s*\(choose all\)\s*$/i, ""), sub: it.title, href: "#/find/q/" + it.id + "/" + n, hay: q.q + " " + q.options.join(" ") + " " + (q.why || "") + " " + (q.notes || []).join(" ") });
      });
      (L.cards || []).forEach(function (c) {
        if (c.type === "image") return;
        out.push({ kind: "Flashcard", deep: 1, title: c.front, sub: it.title, href: "#/find/c/" + it.id + "/" + encodeURIComponent(c.id), hay: c.front + " " + c.back });
      });
    }); }); });
    (S.papers || []).forEach(function (x) {
      out.push({ kind: "Past paper", title: x.title, sub: (subjectById(x.subject) || {}).name || "", href: "#/paper/" + x.id, hay: x.title + " " + (x.year || "") });
    });
    return out;
  }
  var IDX = null, sBox = document.getElementById("search"), sInput = document.getElementById("search-input"), sRes = document.getElementById("search-results");
  function hideSearch() { sRes.hidden = true; sBox.classList.remove("open"); }
  /* British and American spellings find each other: haemoptysis/hemoptysis, oedema/edema, oesophagus/esophagus, tumour/tumor.
     The same folding is applied to the query and to the text searched, so it only has to be consistent, not correct English. */
  function fold(t) { return String(t || "").toLowerCase().replace(/ae/g, "e").replace(/oe/g, "e").replace(/our\b/g, "or"); }
  function searchHits(q) {
    var raw = String(q || "").toLowerCase();
    q = fold(q);
    if (!IDX) { IDX = searchIndex(); IDX.forEach(function (r) { r.ft = fold(r.title); r.fh = fold(r.hay); }); }
    var words = q.split(/\s+/), scored = [], deepN = { Question: 0, Flashcard: 0 };
    var rx = words.map(function (w) { return new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![0-9])", "i"); });
    IDX.forEach(function (r) {
      if (r.deep) {
        if (!rx.every(function (x) { return x.test(r.fh); })) return;
        scored.push({ r: r, score: 3 + (rx.every(function (x) { return x.test(r.ft); }) ? 0 : 0.5) + (r.kind === "Flashcard" ? 0.2 : 0) });
        return;
      }
      var title = r.ft, hay = r.fh;
      var inTitle = words.every(function (w) { return title.indexOf(w) > -1; });
      var inAll = words.every(function (w) { return hay.indexOf(w) > -1; });
      var anyTitle = words.some(function (w) { return title.indexOf(w) > -1; });
      if (!inTitle && !inAll && !anyTitle) return;
      var score = inTitle ? 0 : anyTitle ? 1 : 2;
      if (r.kind === "Lecture") score -= 0.5;
      scored.push({ r: r, score: score });
    });
    scored.sort(function (a, b) { return a.score - b.score; });
    var res = [];
    scored.forEach(function (x) { if (res.length >= 24) return; if (x.r.deep) { if (deepN[x.r.kind] >= (x.r.kind === "Question" ? 8 : 5)) return; deepN[x.r.kind]++; } res.push(x.r); });
    res.q = raw; return res;
  }
  function markHit(text, q) {
    var h = esc(text); if (!q) return h;
    q.split(/\s+/).filter(Boolean).forEach(function (w) { var e = esc(fold(w)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/e/g, "(?:ae|oe|e)"); h =h.replace(new RegExp("(^|[^a-z0-9&;])(" + e + ")(?![0-9])", "gi"), "$1<mark>$2</mark>"); });
    return h;
  }
  /* results grouped by type, best match first inside each group */
  function hitsHTML(hits) {
    if (!hits.length) return '<p class="none">Nothing matches \u201c' + esc(hits.q || "") + '\u201d in ' + esc(progName()) + '. Try a shorter word or check the spelling.</p>';
    var GROUPS = [["Subjects and lectures", ["Subject", "Lecture", "Coming soon"]], ["Past papers", ["Past paper"]], ["Questions", ["Question"]], ["Flashcards", ["Flashcard"]]];
    return GROUPS.map(function (g) {
      var list = hits.filter(function (r) { return g[1].indexOf(r.kind) > -1; }); if (!list.length) return "";
      return '<p class="sgrp">' + g[0] + "</p>" + list.map(function (r) {
        var tt = r.deep ? markHit(r.title.length > 110 ? r.title.slice(0, 107) + "…" : r.title, hits.q) : markHit(r.title, hits.q);
        var inner = '<span class="sk' + (r.deep ? " deep" : "") + '">' + esc(r.kind) + '</span><span class="st">' + tt + '</span><span class="ss">' + esc(r.sub) + "</span>";
        return r.href ? '<a href="' + r.href + '">' + inner + "</a>" : '<span class="dim">' + inner + "</span>";
      }).join("");
    }).join("");
  }
  function runSearch() {
    var q = sInput.value.trim();
    if (q.length < 2) { hideSearch(); return; }
    sRes.innerHTML = hitsHTML(searchHits(q));
    sRes.hidden = false; sBox.classList.add("open");
    sRes.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { sInput.value = ""; hideSearch(); closePhoneSearch(); }); });
  }
  /* On phones the header search is a magnifier button that opens a full-width bar. */
  var sToggle = document.getElementById("search-toggle");
  function closePhoneSearch() { document.body.classList.remove("search-open"); if (sToggle) sToggle.setAttribute("aria-expanded", "false"); }
  if (sToggle) sToggle.addEventListener("click", function (e) {
    e.stopPropagation();
    var on = !document.body.classList.contains("search-open");
    document.body.classList.toggle("search-open", on); sToggle.setAttribute("aria-expanded", String(on));
    if (on) sInput.focus(); else hideSearch();
  });
  sInput.addEventListener("keydown", function (e) { if (e.key === "Escape") { hideSearch(); closePhoneSearch(); sInput.blur(); } });
  sInput.addEventListener("input", runSearch);
  sInput.addEventListener("focus", runSearch);
  document.addEventListener("click", function (e) { if (!sBox.contains(e.target) && e.target !== sToggle) { hideSearch(); closePhoneSearch(); } });

