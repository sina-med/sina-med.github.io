  /* ---------- Anki-style flashcard scheduling, shared by AnKing and lecture flashcards ----------
     entry = [due day, interval in days (0 = still learning), ease x100, lapses] */
  function srsNext(e, g) {
    var d = dayNo(), ivl = e ? e[1] : 0, ease = e ? e[2] : 250, lap = e ? e[3] : 0, n;
    if (g === 1) { if (ivl > 0) { lap++; ease = Math.max(130, ease - 20); } return [d, 0, ease, lap]; }
    if (ivl < 1) { if (g === 2) return [d, 0, ease, lap]; n = g === 4 ? 4 : 1; }
    else if (g === 2) { n = Math.max(ivl + 1, Math.round(ivl * 1.2)); ease = Math.max(130, ease - 15); }
    else if (g === 3) n = Math.max(ivl + 1, Math.round(ivl * ease / 100));
    else { n = Math.max(ivl + 2, Math.round(ivl * ease / 100 * 1.3)); ease += 15; }
    n = Math.min(n, 3650); return [d + n, n, ease, lap];
  }
  function srsFmt(n) { return !n ? "<10m" : n < 30 ? n + "d" : n < 365 ? Math.round(n / 30) + "mo" : Math.round(n / 36.5) / 10 + "y"; }
  function rateHTML(e) {
    return '<div class="fc-rate" role="group" aria-label="How well did you know it?">' + [[1, "Again", "r1"], [2, "Hard", "r2"], [3, "Good", "r3"], [4, "Easy", "r4"]].map(function (b) {
      return '<button type="button" class="btn ' + b[2] + '" data-g="' + b[0] + '"><span>' + b[1] + "</span><small>" + srsFmt(srsNext(e, b[0])[1]) + "</small></button>";
    }).join("") + "</div>";
  }
  function akLog(k) { var l = store.get("sina:aklog", {}), d = dayNo(); l[d] = l[d] || [0, 0]; l[d][k]++; var ks = Object.keys(l); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(function (x) { delete l[x]; }); store.set("sina:aklog", l); }
  function fcLog() { var l = store.get("sina:fclog", {}), d = dayNo(); l[d] = (l[d] || 0) + 1; var ks = Object.keys(l); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(function (x) { delete l[x]; }); store.set("sina:fclog", l); }
  /* Anki-style review heatmap: the last year, one square per day, darker = more reviews */
  function heatHTML(cnt, what) {
    var d = dayNo(), start = d - 364, MS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    start -= (new Date(start * 864e5).getUTCDay() + 6) % 7;
    var mx = 0, tot = 0, act = 0, first = null, best = 0, run = 0;
    for (var x = start; x <= d; x++) { var v = cnt[x] || 0; if (v > mx) mx = v; tot += v; if (v) { act++; if (first === null) first = x; run++; if (run > best) best = run; } else run = 0; }
    var cur = 0; for (var y = d; cnt[y]; y--) cur++; if (!cur) for (var z = d - 1; cnt[z]; z--) cur++;
    var cols = "", months = "";
    for (var c = start, ci = 0; c <= d; c += 7, ci++) {
      var col = "";
      for (var k = 0; k < 7; k++) {
        var day = c + k; if (day > d) { col += '<i class="hm-x"></i>'; continue; }
        var n = cnt[day] || 0, lv = n ? Math.min(4, Math.ceil(n / Math.max(mx, 1) * 4)) : 0, dt = new Date(day * 864e5);
        col += '<i class="hm-' + lv + (day === d ? " hm-today" : "") + '" data-h="' + dt.getUTCDate() + " " + MS[dt.getUTCMonth()] + " " + dt.getUTCFullYear() + ": " + n + " " + what + '" title="' + dt.getUTCDate() + " " + MS[dt.getUTCMonth()] + ": " + n + '"></i>';
      }
      var m0 = new Date(c * 864e5), m6 = new Date(Math.min(c + 6, d) * 864e5);
      months += "<span>" + (ci === 0 || m6.getUTCMonth() !== m0.getUTCMonth() || m0.getUTCDate() === 1 ? MS[m6.getUTCMonth()] : "") + "</span>";
      cols += '<div class="hm-col">' + col + "</div>";
    }
    var span = first === null ? 0 : d - first + 1;
    return '<div class="hm"><div class="hm-scroll"><div class="hm-months">' + months + '</div><div class="hm-grid">' + cols + "</div></div>" +
      '<p class="hm-tip" aria-live="polite">' + (tot ? "Tap a day to see its count." : "Each square is a day. It fills in as you study.") + "</p>" +
      '<div class="hm-stats"><div><b>' + (act ? Math.round(tot / act) : 0) + '</b><span>daily average</span></div><div><b>' + (span ? Math.round(act / span * 100) : 0) + '%</b><span>days studied</span></div><div><b>' + best + '</b><span>longest flashcard streak</span></div><div><b>' + cur + '</b><span>current flashcard streak</span></div></div>' +
      '<div class="hm-key" aria-hidden="true">Less <i class="hm-0"></i><i class="hm-1"></i><i class="hm-2"></i><i class="hm-3"></i><i class="hm-4"></i> More</div></div>';
  }
  function heatWire(root) {
    root.querySelectorAll(".hm").forEach(function (h) {
      var sc = h.querySelector(".hm-scroll"), tip = h.querySelector(".hm-tip"); sc.scrollLeft = sc.scrollWidth;
      h.querySelector(".hm-grid").addEventListener("click", function (e) { var c = e.target.closest("[data-h]"); if (!c) return; h.querySelectorAll(".hm-sel").forEach(function (x) { x.classList.remove("hm-sel"); }); c.classList.add("hm-sel"); tip.textContent = c.dataset.h; });
    });
  }
  function akDue(day) { var a = store.get("sina:aksrs", {}), n = 0; if (day == null) day = dayNo(); Object.keys(a).forEach(function (f) { var m = a[f]; for (var k in m) if (m[k][0] <= day) n++; }); return n; }
  function fcDue(day) { var a = store.get("sina:fcsrs", {}), n = 0; if (day == null) day = dayNo(); for (var k in a) if (a[k][0] <= day && inProgram(k.split("|")[0])) n++; return n; }
  function allDue(day) { return dueList(day).length + akDue(day) + fcDue(day); }
  var remT; function remindSoon() { clearTimeout(remT); remT = setTimeout(remindSync, 4000); }
  /* keyboard for the card on screen: space or Enter flips, 1-4 rates */
  var FCK = null;
  document.addEventListener("keydown", function (e) {
    if (!FCK || !document.body.contains(FCK.el) || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    FCK.key(e);
  });
  function fcKeys(el, shown, flip, rate) {
    FCK = { el: el, key: function (e) {
      if ((e.key === " " || e.key === "Enter") && !shown()) { if (e.target.closest && e.target.closest("button, a")) return; e.preventDefault(); flip(); }
      else if (shown() && /^[1-4]$/.test(e.key)) { e.preventDefault(); rate(+e.key); }
    } };
  }
  /* tap to show the answer; once shown, swipe right = Good, left = Again */
  function fcWire(card, shown, flip, swipe) {
    var sx = 0, sy = 0, dx = 0, drag = false, moved = false;
    card.addEventListener("touchstart", function (e) { moved = false; dx = 0; drag = shown(); if (!drag) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    card.addEventListener("touchmove", function (e) {
      if (!drag) return; dx = e.touches[0].clientX - sx; var dy = e.touches[0].clientY - sy;
      if (!moved && Math.abs(dy) > Math.abs(dx)) { drag = false; return; }
      if (Math.abs(dx) > 8) moved = true;
      card.classList.toggle("lean-r", dx > 60); card.classList.toggle("lean-l", dx < -60);
    }, { passive: true });
    card.addEventListener("touchend", function () {
      if (!drag) return; drag = false; card.classList.remove("lean-r", "lean-l");
      if (Math.abs(dx) > 90) swipe(dx > 0 ? 1 : -1);
    });
    card.addEventListener("click", function (e) { if (moved) { moved = false; return; } if (e.target.closest("a, button")) return; flip(); });
  }
  function fcOut(card, dir, done) { done(); }
  /* question bar: previous / position (opens the question map) / mark / next, right above the question */
  var CHK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function qbarHTML(i, n, marked, fwdLab, primary, sticky) {
    return '<div class="qbar' + (sticky ? " sticky" : "") + '"><button class="btn qb-prev" id="prev" type="button"' + (i ? "" : " disabled") + ' aria-label="Previous question">&larr;<span class="qb-l"> Previous</span></button>' +
      '<button type="button" class="qb-pos" id="qgrid" aria-expanded="false" aria-controls="qgridp"></button>' +
      '<button type="button" class="qb-mark" id="qmark" aria-pressed="' + !!marked[i] + '" title="Mark this question to come back to it">' + CHK + "<span>" + (marked[i] ? "Marked" : "Mark") + "</span></button>" +
      '<button class="btn qb-next' + (primary ? " primary" : "") + '" id="fwd" type="button">' + fwdLab + " &rarr;</button></div>" +
      '<div class="qgrid" id="qgridp" hidden></div>';
  }
  function qbarWire(root, o) {
    var mb = root.querySelector("#qmark"), gb = root.querySelector("#qgrid"), gp = root.querySelector("#qgridp");
    function cnt() { var m = 0; for (var k in o.marked) if (o.marked[k]) m++; return m; }
    function lab() { var m = cnt(); gb.innerHTML = "<span>" + (o.i + 1) + " / " + o.n + "</span>" + (m ? '<span class="qb-mn">' + CHK + m + "</span>" : "") + '<svg class="qb-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'; gb.setAttribute("aria-label", "Question " + (o.i + 1) + " of " + o.n + (m ? ", " + m + " marked" : "") + ". Show all questions"); }
    function fill() {
      /* a legend, so the colours and the tick mean something at a glance */
      var h = '<p class="qg-h">Tap a number to go to that question.</p><ul class="qg-legend" aria-label="Legend"><li><i class="qg-sw"></i>Not answered</li><li><i class="qg-sw ok"></i>Right</li><li><i class="qg-sw bad"></i>Wrong</li><li><i class="qg-sw mk"></i>Marked</li><li><i class="qg-sw cur"></i>This question</li></ul><div class="qg-list">';
      for (var k = 0; k < o.n; k++) h += '<button type="button" class="qg ' + o.state(k) + (o.marked[k] ? " mk" : "") + (k === o.i ? " cur" : "") + '" data-k="' + k + '">' + (k + 1) + "</button>";
      gp.innerHTML = h + "</div>";
      gp.querySelectorAll("[data-k]").forEach(function (b) { b.onclick = function () { o.go(+b.dataset.k); }; });
    }
    mb.onclick = function () { var on = !o.marked[o.i]; o.marked[o.i] = on; mb.setAttribute("aria-pressed", String(on)); mb.querySelector("span").textContent = on ? "Marked" : "Mark"; lab(); if (!gp.hidden) fill(); };
    gb.onclick = function () { var op = gp.hidden; gp.hidden = !op; gb.setAttribute("aria-expanded", String(op)); if (op) fill(); };
    lab();
  }
  function markedList(m) { return Object.keys(m).filter(function (k) { return m[k]; }).map(Number).sort(function (a, b) { return a - b; }); }

