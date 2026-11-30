  /* ---------- animation helpers ---------- */
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function snakeLoader() {
    return '<span class="snake-load" aria-hidden="true"><svg viewBox="0 0 40 60"><line class="sl-rod" x1="20" y1="4" x2="20" y2="56"/><path class="sl-snake" pathLength="100" d="M20 54 C34 50 34 44 20 40 C6 36 6 30 20 26 C34 22 34 16 20 12"/><circle class="sl-head" r="3.2" cx="20" cy="12"/></svg></span>';
  }
  document.addEventListener("load", function (e) { var t = e.target; if (t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("slide-img")) t.parentNode.classList.add("loaded"); }, true);
  function flameHTML(n, animate, was) {
    if (n < 5 && !(animate && was >= 5)) return '<span class="streak" hidden></span>';
    var out = n < 5;
    return '<span class="streak' + (out ? " out" : animate ? " grow" : "") + '" title="' + (out ? "Streak lost" : n + " correct in a row") + '"><svg viewBox="0 0 24 32" aria-hidden="true"><path class="fl-o" d="M12 1C14 8 21 11 21 20a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 2 4 3 4C10 9 11 5 12 1z"/><path class="fl-i" d="M12 13c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1 1 2 2 3 2 0-2 0-4 0-6z"/></svg><b>' + (out ? was : n) + "</b></span>";
  }
  function answerFx(opts, ans, chosen, ok) {
    if (REDUCE) return;
    opts.forEach(function (x) {
      var n = +x.dataset.n;
      if (ok && ans.indexOf(n) > -1) { x.classList.add("fx-ok"); x.insertAdjacentHTML("beforeend", '<svg class="blip" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><polyline pathLength="100" points="0,10 38,10 42,10 46,5 50,10 54,10 57,1 61,19 65,6 68,10 100,10"/></svg>'); }
      else if (!ok && chosen.indexOf(n) > -1) x.classList.add("fx-shake");
      else if (!ok && ans.indexOf(n) > -1) x.classList.add("fx-glow");
    });
  }
  function scoreRevealHTML(score, n) {
    var pct = n ? Math.round(score / n * 100) : 0, C = 2 * Math.PI * 42;
    return '<div class="score-reveal"><svg class="pring big" viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + (C * (1 - pct / 100)) + '"/><text x="50" y="57" class="sr-pct">' + (REDUCE ? pct : 0) + '%</text></svg><div class="score"><span class="sr-n">' + (REDUCE ? fmtPts(score) : 0) + "</span> / " + n + "</div></div>" ;
  }
  function scoreReveal(p, score, n) {
    try { ev("quiz-finished"); } catch (e) {}
    try { remindNudge(p.querySelector(".score-reveal"), "quiz", 0); } catch (e) {}
    var ring = p.querySelector(".score-reveal .fg"), num = p.querySelector(".sr-n"), pc = p.querySelector(".sr-pct"), pct = n ? Math.round(score / n * 100) : 0;
    requestAnimationFrame(function () { if (ring) ring.style.strokeDashoffset = ring.getAttribute("data-to"); });
    if (REDUCE) return;
    var t0 = performance.now(), dur = 1300;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      if (num) num.textContent = k < 1 ? (score % 1 ? (score * e).toFixed(2) : Math.round(score * e)) : fmtPts(score); if (pc) pc.textContent = Math.round(pct * e) + "%";
      if (k < 1) requestAnimationFrame(step); else if (n && score === n) feathers();
    })(t0);
  }
  function feathers() {
    if (REDUCE) return;
    var box = document.createElement("div"); box.className = "feathers"; box.setAttribute("aria-hidden", "true");
    var h = "";
    for (var k = 0; k < 34; k++) {
      var ang = Math.random() * Math.PI * 2, dist = 120 + Math.random() * 260;
      h += '<i style="--x:' + Math.round(Math.cos(ang) * dist) + "px;--y:" + Math.round(Math.sin(ang) * dist - 80) + "px;--r:" + Math.round(Math.random() * 720 - 360) + "deg;--d:" + (Math.random() * 0.25).toFixed(2) + "s;--s:" + (0.6 + Math.random() * 0.8).toFixed(2) + '"><svg viewBox="0 0 10 40"><path d="M5 0C9 10 9 28 5 40C1 28 1 10 5 0Z"/><line x1="5" y1="2" x2="5" y2="40"/></svg></i>';
    }
    box.innerHTML = h; document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2600);
  }
  function revealOnScroll(els) {
    if (REDUCE || !els.length) return;
    /* items fade in as they come near the screen; anything already above the screen (a fast flick or a jump)
       is shown at once, so a list can never stay half invisible */
    var pending = [].slice.call(els), ticking = false;
    pending.forEach(function (el) { el.classList.add("reveal"); });
    function check() {
      ticking = false;
      var lim = window.innerHeight * 1.25, k = 0;
      pending = pending.filter(function (el) {
        if (!document.body.contains(el)) return false;
        var r = el.getBoundingClientRect();
        if (r.top < lim) { el.style.setProperty("--rd", (r.bottom > 0 ? Math.min(k++ * 0.04, 0.12) : 0) + "s"); el.classList.add("in"); return false; }
        return true;
      });
      if (!pending.length) { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(check); } }
    window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll);
    requestAnimationFrame(check);
    setTimeout(function () { pending.forEach(function (el) { el.classList.add("in"); }); pending = []; }, 4000);
  }


