/* Sina remodel: motion layer.
   - Lenis: smooth mouse-wheel scrolling on desktop (touch keeps native scrolling).
   - GSAP: one authored moment, the home hero entrance with an ECG trace drawn under the headline.
   Needs js/vendor/gsap.min.js and js/vendor/lenis.min.js loaded first. Everything here is optional:
   if a library is missing or the visitor prefers reduced motion, the site works exactly as before. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  if (!app) return;
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  var gsap = window.gsap;
  /* Less motion (Customize): GSAP tweens jump to their end */
  if (gsap && document.documentElement.hasAttribute("data-less-motion")) { try { gsap.globalTimeline.timeScale(10000); } catch (e) {} }

  /* ---------- idle: after 15 s without touch, mouse or keys, the decorative loops (heartbeat trace,
     blood cells, caduceus) pause, and they start again on the next movement. A page left open while
     reading then costs almost nothing. ---------- */
  var idleT = 0;
  function wake() {
    clearTimeout(idleT);
    idleT = setTimeout(function () { window.sinaIdle = true; document.documentElement.classList.add("sina-idle"); document.dispatchEvent(new Event("sina:idle")); }, 15000);
    if (window.sinaIdle) { window.sinaIdle = false; document.documentElement.classList.remove("sina-idle"); document.dispatchEvent(new Event("sina:active")); }
  }
  ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(function (e) { window.addEventListener(e, wake, { passive: true, capture: true }); });
  window.sinaIdle = false; wake();

  /* ---------- smooth scrolling ---------- */
  var lenis = null;
  if (!REDUCE && FINE && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.14, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, allowNestedScroll: true, autoRaf: !gsap });
    if (gsap) {
      gsap.ticker.add(function (t) { if (lenis) lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    window.sinaLenis = lenis;
    /* a scroll target that is not a number (NaN) leaves the smooth scroller stuck and the page frozen: ignore those */
    var lenisTo = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = function (t, o) { if (typeof t === "number" && !isFinite(t)) return; return lenisTo(t, o); };

    /* panels that scroll on their own keep their own wheel */
    var PREVENT = ["#drawer", ".search-results", ".home-results", ".settings-menu", ".prog-menu", "[role=dialog]", ".modal", ".ak-zoom"];
    function markPrevent(root) {
      PREVENT.forEach(function (s) { (root || document).querySelectorAll(s).forEach(function (el) { el.setAttribute("data-lenis-prevent", ""); }); });
    }
    markPrevent();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) {
        var n = ms[i].addedNodes[j];
        if (n.nodeType === 1) { if (PREVENT.some(function (s) { return n.matches(s); })) n.setAttribute("data-lenis-prevent", ""); markPrevent(n); }
      }
    }).observe(document.body, { childList: true, subtree: true });

    /* the site locks the page for menus and overlays with body.noscroll or overflow:hidden */
    function syncLock() {
      if (!lenis) return;
      var locked = document.body.classList.contains("noscroll") || document.body.style.overflow === "hidden";
      if (locked && !lenis.isStopped) lenis.stop(); else if (!locked && lenis.isStopped) lenis.start();
    }
    new MutationObserver(syncLock).observe(document.body, { attributes: true, attributeFilter: ["class", "style"] });

    /* safety net: if the wheel turns, the page has room to move and nothing has locked it, but the smooth scroller does not
       follow three times in a row, switch it off for this visit and let the browser scroll the page itself */
    var miss = 0;
    window.addEventListener("wheel", function (e) {
      if (!lenis || e.ctrlKey || !e.deltaY) return;
      if (e.target.closest && e.target.closest("[data-lenis-prevent], .wl-list")) return;
      if (document.body.classList.contains("noscroll") || document.body.style.overflow === "hidden") return;
      var max = document.documentElement.scrollHeight - innerHeight, y0 = window.scrollY;
      if ((e.deltaY > 0 && y0 >= max - 2) || (e.deltaY < 0 && y0 <= 0)) return;   /* already at the end: nothing should move */
      if (lenis.isStopped) lenis.start();
      setTimeout(function () {
        if (!lenis) return;
        if (Math.abs(window.scrollY - y0) < 1) { if (++miss >= 3) { lenis.destroy(); lenis = null; window.sinaLenis = null; document.documentElement.classList.remove("lenis", "lenis-smooth", "lenis-stopped"); } }
        else miss = 0;
      }, 260);
    }, { passive: true });
  }

  /* ---------- hero ---------- */
  /* two beats, spaced evenly (peaks at x=87 and x=295, 208 apart, and 208 again across the loop) */
  /* each QRS (+5 −24 +30 −11) returns to the baseline, so the trace ends level with the dot */
  var ECG = "M0 20 H54 l6 -3 l5 3 H76 l4 5 l7 -24 l7 30 l5 -11 H120 q8 -9 16 0 H262 l6 -3 l5 3 H284 l4 5 l7 -24 l7 30 l5 -11 H328 q8 -9 16 0 H416";
  var PEAKS_X = [87, 295];
  var SWEEP = 2.2; /* seconds for one pass: a beat every 1.1 s, about 55 a minute */
  var seenHero = false;
  try { seenHero = sessionStorage.getItem("sina:heroSeen") === "1"; } catch (e) {}

  /* ---------- live monitor: a blip runs along the trace and each spike beats ---------- */
  function startPulse(ecg) {
    if (REDUCE || !gsap || !ecg || ecg._pulse) return;
    var blip = ecg.querySelector(".ecg-blip"), dot = ecg.querySelector(".ecg-dot");
    var len = blip.getTotalLength(), seg = 48;
    /* where along the path each spike peaks */
    var peaks = PEAKS_X.map(function (x) {
      for (var l = 0; l <= len; l += 1) if (blip.getPointAtLength(l).x >= x) return l;
      return len;
    });
    blip.style.strokeDasharray = seg + " " + (len + seg);
    var prev = -Infinity;
    ecg._pulse = gsap.fromTo(blip, { strokeDashoffset: seg }, {
      strokeDashoffset: -len,
      duration: SWEEP,
      ease: "none",
      repeat: -1,
      onRepeat: function () { prev = -Infinity; },
      onUpdate: function () {
        if (!blip.isConnected) { this.kill(); return; }
        var head = -Number(gsap.getProperty(blip, "strokeDashoffset")) + seg;
        for (var i = 0; i < peaks.length; i++) if (prev < peaks[i] && head >= peaks[i]) beat();
        prev = head;
      }
    });
    /* only while the trace is on screen and someone is using the page */
    var tw = ecg._pulse, onScreen = true;
    function sync() { if (!blip.isConnected) { tw.kill(); if (io) io.disconnect(); return; } if (onScreen && !window.sinaIdle) tw.resume(); else tw.pause(); }
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; sync(); }) : null;
    if (io) io.observe(ecg);
    document.addEventListener("sina:idle", sync); document.addEventListener("sina:active", sync);
    function beat() {
      gsap.fromTo(dot, { scale: 1 }, { scale: 2, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%" });
    }
    armTachy(ecg);
  }

  /* Easter egg: five taps on the green dot of the wordmark and the trace runs tachycardic for a few seconds,
     then settles back on its own. Nothing says it is there; nothing breaks if the wordmark is not on the page. */
  function armTachy(ecg) {
    var hero = ecg.closest(".hero");
    if (!hero || hero._tachy) return;
    hero._tachy = true;
    var n = 0, last = 0, busy = false;
    hero.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".hb-dot")) return;
      var now = Date.now();
      n = now - last > 1200 ? 1 : n + 1;   /* the taps have to be a run, not five across a minute */
      last = now;
      if (n < 5 || busy || !ecg._pulse) return;
      n = 0; busy = true;
      var tw = ecg._pulse;
      gsap.to(tw, { timeScale: 4.2, duration: 0.5, ease: "power2.in" });
      gsap.to(tw, { timeScale: 1, duration: 1.4, ease: "power2.out", delay: 2.4, onComplete: function () { busy = false; } });
    });
  }

  /* ---------- blood smear: real cell types drifting behind the home hero ----------
     Drawn like a Wright-Giemsa stained smear: mostly erythrocytes and platelets, a few
     leukocytes (neutrophil, eosinophil, basophil, lymphocyte, monocyte) and one myeloblast.
     Each cell is drawn once to an offscreen sprite, then moved; the loop pauses when the
     hero is off screen or the tab is hidden, runs slower on phones, and draws one still
     frame when the visitor prefers reduced motion. */
  var STAIN = {
    rbc: "#dc8f8c", rbcEdge: "#c96f6d", pallor: "#f4d3d0",
    nuc: "#5b3d8c", nucLight: "#7a5aa8", chrom: "#9a82c4", nucleolus: "#c9b9e6",
    neuCyto: "#ecdbe6", neuGran: "#c7a3c3",
    eoGran: "#e2795f", baGran: "#3d2a6e",
    lymCyto: "#a6c8ec", monoCyto: "#c7cfe0", blastCyto: "#8fb1e2", plt: "#8a67b5",
    macCyto: "#d9d4e6", macEdge: "#b7aecb", vac: "rgba(255,255,255,.7)", plasmaCyto: "#6f8fcf", halo: "#dbe4f5",
    mastGran: "#4a2a7a", dendCyto: "#c9c2dc", gramNeg: "#d0638f"
  };
  var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(20261125);
  function blob(x, cx, cy, r, col) { x.fillStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, 6.2832); x.fill(); }
  function granules(x, n, R, rr, col) { x.fillStyle = col; for (var i = 0; i < n; i++) { var a = rnd() * 6.2832, d = Math.sqrt(rnd()) * R; x.beginPath(); x.arc(Math.cos(a) * d, Math.sin(a) * d, rr, 0, 6.2832); x.fill(); } }
  function lobes(x, pts, r) {
    x.strokeStyle = STAIN.nuc; x.lineWidth = r * 0.32; x.lineCap = "round"; x.beginPath();
    pts.forEach(function (p, i) { i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); }); x.stroke();
    pts.forEach(function (p) { blob(x, p[0], p[1], r, STAIN.nuc); });
  }
  function drawCell(x, type, r) {
    switch (type) {
      case "rbc": {
        var g = x.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
        g.addColorStop(0, STAIN.pallor); g.addColorStop(0.42, STAIN.pallor); g.addColorStop(0.75, STAIN.rbc); g.addColorStop(1, STAIN.rbcEdge);
        x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 6.2832); x.fill(); break;
      }
      case "plt": {
        x.fillStyle = STAIN.plt; x.beginPath();
        for (var k = 0; k < 7; k++) { var a = k / 7 * 6.2832, d = r * (0.7 + rnd() * 0.4); k ? x.lineTo(Math.cos(a) * d, Math.sin(a) * d) : x.moveTo(Math.cos(a) * d, Math.sin(a) * d); }
        x.closePath(); x.fill(); granules(x, 3, r * 0.45, r * 0.18, STAIN.nuc); break;
      }
      case "neu": {
        blob(x, 0, 0, r, STAIN.neuCyto); granules(x, 60, r * 0.9, r * 0.035, STAIN.neuGran);
        lobes(x, [[-r * 0.48, -r * 0.12], [-r * 0.14, r * 0.28], [r * 0.24, r * 0.12], [r * 0.42, -r * 0.3]], r * 0.24); break;
      }
      case "eo": {
        blob(x, 0, 0, r, "#f1ddd6"); granules(x, 120, r * 0.92, r * 0.06, STAIN.eoGran);
        lobes(x, [[-r * 0.33, r * 0.02], [r * 0.33, -r * 0.04]], r * 0.3); break;
      }
      case "ba": {
        blob(x, 0, 0, r, "#e3d6ea"); lobes(x, [[-r * 0.25, 0], [r * 0.25, 0.05 * r]], r * 0.3);
        granules(x, 55, r * 0.85, r * 0.08, STAIN.baGran); break;
      }
      case "lym": {
        blob(x, 0, 0, r, STAIN.lymCyto); blob(x, r * 0.06, -r * 0.04, r * 0.8, STAIN.nuc);
        x.save(); x.beginPath(); x.arc(r * 0.06, -r * 0.04, r * 0.8, 0, 6.2832); x.clip(); granules(x, 26, r * 0.78, r * 0.07, STAIN.nucLight); x.restore(); break;
      }
      case "mono": {
        blob(x, 0, 0, r, STAIN.monoCyto); granules(x, 40, r * 0.9, r * 0.025, "#b9a7c9");
        x.fillStyle = STAIN.nucLight; x.beginPath(); x.ellipse(0, r * 0.08, r * 0.6, r * 0.42, 0, 0, 6.2832); x.fill();
        blob(x, 0, -r * 0.36, r * 0.27, STAIN.monoCyto); /* the kidney notch */
        [[-r * 0.55, -r * 0.45], [r * 0.6, -r * 0.35], [r * 0.5, r * 0.55], [-r * 0.6, r * 0.5]].forEach(function (p) { blob(x, p[0], p[1], r * 0.08, "rgba(255,255,255,.75)"); });
        break;
      }
      case "plasma": {   /* plasma cell: deep blue cytoplasm, pale Golgi halo, eccentric "clock-face" nucleus */
        x.fillStyle = STAIN.plasmaCyto; x.beginPath(); x.ellipse(0, 0, r, r * 0.78, 0, 0, 6.2832); x.fill();
        blob(x, r * 0.05, -r * 0.05, r * 0.36, STAIN.halo);
        blob(x, -r * 0.42, r * 0.04, r * 0.46, STAIN.nuc);
        [[0, 0], [-0.22, -0.2], [0.2, -0.18], [-0.24, 0.2], [0.2, 0.22], [0, -0.3], [0, 0.3]].forEach(function (k) { blob(x, -r * 0.42 + k[0] * r, r * 0.04 + k[1] * r, r * 0.075, STAIN.chrom); });
        break;
      }
      case "mast": {   /* mast cell: oval, packed with dark metachromatic granules that hide the nucleus */
        x.fillStyle = "#e6dcee"; x.beginPath(); x.ellipse(0, 0, r, r * 0.8, 0.3, 0, 6.2832); x.fill();
        blob(x, 0, 0, r * 0.34, STAIN.nucLight);
        x.save(); x.beginPath(); x.ellipse(0, 0, r * 0.95, r * 0.76, 0.3, 0, 6.2832); x.clip(); granules(x, 150, r * 0.95, r * 0.07, STAIN.mastGran); x.restore();
        break;
      }
      case "dend": {   /* dendritic cell: small body with long branching processes */
        x.strokeStyle = STAIN.dendCyto; x.lineCap = "round";
        for (var dk = 0; dk < 6; dk++) {
          var da = dk / 6 * 6.2832 + rnd() * 0.5, dl = r * (0.75 + rnd() * 0.25), ex = Math.cos(da) * dl, ey = Math.sin(da) * dl;
          x.lineWidth = r * 0.13; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(Math.cos(da + 0.3) * dl * 0.5, Math.sin(da + 0.3) * dl * 0.5, ex, ey); x.stroke();
          x.lineWidth = r * 0.07; x.beginPath(); x.moveTo(ex * 0.65, ey * 0.65); x.lineTo(ex * 0.65 + Math.cos(da + 0.9) * r * 0.3, ey * 0.65 + Math.sin(da + 0.9) * r * 0.3); x.stroke();
        }
        blob(x, 0, 0, r * 0.36, STAIN.dendCyto);
        x.fillStyle = STAIN.nucLight; x.beginPath(); x.ellipse(0, 0, r * 0.22, r * 0.15, 0.6, 0, 6.2832); x.fill();
        break;
      }
      case "bact": {   /* a pair of Gram-negative rods */
        x.fillStyle = STAIN.gramNeg;
        [[-0.55, 0], [0.55, 0.08]].forEach(function (k) { x.save(); x.translate(k[0] * r, k[1] * r); x.rotate(k[1] * 2); x.beginPath(); x.ellipse(0, 0, r * 0.5, r * 0.2, 0, 0, 6.2832); x.fill(); x.restore(); });
        break;
      }
      case "blast": {
        blob(x, 0, 0, r, STAIN.blastCyto); blob(x, -r * 0.04, 0, r * 0.82, STAIN.nucLight);
        x.save(); x.beginPath(); x.arc(-r * 0.04, 0, r * 0.82, 0, 6.2832); x.clip(); granules(x, 140, r * 0.8, r * 0.035, STAIN.chrom); x.restore();
        blob(x, -r * 0.25, -r * 0.2, r * 0.11, STAIN.nucleolus); blob(x, r * 0.22, r * 0.12, r * 0.09, STAIN.nucleolus); break;
      }
    }
  }
  function startCells(hero) {
    var cv = document.createElement("canvas");
    cv.className = "hero-cells"; cv.setAttribute("aria-hidden", "true");
    hero.insertBefore(cv, hero.firstChild);
    hero.classList.add("has-cells");
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0;
    var small = window.innerWidth < 600;
    var base = small ? 14 : 20; /* erythrocyte radius in CSS px */
    /* blood cells drifting through, and the tissue side of immunity: macrophages that now and then catch a bacterium,
       a dendritic cell, a plasma cell and a mast cell */
    var plan = small
      ? [["rbc", 11, 1], ["plt", 6, 0.3], ["neu", 1, 1.4], ["lym", 1, 1.05], ["mono", 1, 1.85], ["plasma", 1, 1.25], ["dend", 1, 2.1], ["bact", 4, 0.5], ["mac", 1, 2.5]]
      : [["rbc", 20, 1], ["plt", 12, 0.3], ["neu", 2, 1.4], ["lym", 2, 1.05], ["mono", 1, 1.9], ["eo", 1, 1.4], ["ba", 1, 1.3], ["plasma", 1, 1.3], ["mast", 1, 1.5], ["dend", 1, 2.3], ["bact", 7, 0.5], ["mac", 2, 2.6]];
    var sprites = {}, cells = [];
    plan.forEach(function (p) {
      var r = base * p[2], size = Math.ceil(r * 2.4 * dpr), oc = document.createElement("canvas");
      oc.width = oc.height = size; var ox = oc.getContext("2d"); ox.translate(size / 2, size / 2); ox.scale(dpr, dpr); drawCell(ox, p[0], r);
      sprites[p[0]] = { c: oc, s: size / dpr };
      for (var i = 0; i < p[1]; i++) {
        var cell = { t: p[0], r: r, x: rnd(), y: rnd() * 0.62, z: 0.6 + rnd() * 0.55, v: 0.1 + rnd() * 0.22, a: rnd() * 6.28, spin: (rnd() - 0.5) * 0.004, bob: rnd() * 6.28, tumble: rnd() * 6.28 };
        if (p[0] === "mac") { cell.v = 0.04 + rnd() * 0.04; cell.z = 0.95 + rnd() * 0.2; cell.spin = 0; cell.cool = 120 + rnd() * 240; cell.full = 0; cell.vac = [];
          for (var vk = 0; vk < 7; vk++) { var va = rnd() * 6.28, vd = Math.sqrt(rnd()) * 0.55; cell.vac.push([Math.cos(va) * vd, Math.sin(va) * vd, 0.05 + rnd() * 0.07]); } }
        if (p[0] === "bact") { cell.v = 0.2 + rnd() * 0.25; cell.spin = (rnd() - 0.5) * 0.03; }
        cells.push(cell);
      }
    });
    cells.sort(function (p, q) { return p.z - q.z; });
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size();
    var ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(cv);
    /* a macrophage: its edge ripples, a pseudopod reaches toward the bacterium it is after, and a caught one sits in a vacuole for a while */
    function drawMac(c, px, py) {
      var r = c.r * c.z, t = c.bob * 1.6, ang = c.prey ? Math.atan2(c.prey.py - py, c.prey.px - px) : 0, reach = c.prey ? 0.45 : 0;
      ctx.save(); ctx.translate(px, py); ctx.globalAlpha = 0.6 + 0.4 * Math.min(1, (c.z - 0.6) / 0.55);
      ctx.beginPath();
      for (var k = 0; k <= 48; k++) {
        var th = k / 48 * 6.2832, rr = r * (1 + 0.1 * Math.sin(3 * th + t) + 0.07 * Math.sin(5 * th - t * 0.7));
        if (reach) rr += r * reach * Math.pow(Math.max(0, Math.cos(th - ang)), 6);
        k ? ctx.lineTo(Math.cos(th) * rr, Math.sin(th) * rr) : ctx.moveTo(Math.cos(th) * rr, Math.sin(th) * rr);
      }
      var g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.1); g.addColorStop(0, STAIN.macCyto); g.addColorStop(1, STAIN.macEdge);
      ctx.fillStyle = g; ctx.fill();
      c.vac.forEach(function (v) { ctx.fillStyle = STAIN.vac; ctx.beginPath(); ctx.arc(v[0] * r, v[1] * r, v[2] * r, 0, 6.2832); ctx.fill(); });
      ctx.fillStyle = STAIN.nucLight; ctx.beginPath(); ctx.ellipse(-r * 0.18, r * 0.08, r * 0.36, r * 0.25, 0.4, 0, 6.2832); ctx.fill();
      ctx.fillStyle = STAIN.macCyto; ctx.beginPath(); ctx.arc(-r * 0.05, -r * 0.1, r * 0.13, 0, 6.2832); ctx.fill();   /* the kidney-shaped notch */
      if (c.full > 0) {   /* a phagosome with the swallowed bacterium */
        ctx.globalAlpha *= Math.min(1, c.full / 60);
        ctx.fillStyle = STAIN.halo; ctx.beginPath(); ctx.arc(r * 0.3, -r * 0.18, r * 0.2, 0, 6.2832); ctx.fill();
        ctx.fillStyle = STAIN.gramNeg; ctx.beginPath(); ctx.ellipse(r * 0.3, -r * 0.18, r * 0.11, r * 0.045, 0.5, 0, 6.2832); ctx.fill();
      }
      ctx.restore();
    }
    function frame(step) {
      ctx.clearRect(0, 0, W, H);
      var i, c;
      for (i = 0; i < cells.length; i++) {   /* move everything first, so a macrophage knows where its bacterium is */
        c = cells[i];
        if (c.gone) { c.gone -= step; if (c.gone <= 0) { c.gone = 0; c.x = -0.08; c.y = rnd() * 0.62; } continue; }
        if (c.hunter) {   /* pulled in toward the macrophage that is catching it */
          var m = c.hunter; c.x += (m.x - c.x) * 0.012 * step; c.y += (m.y - c.y) * 0.012 * step;
        } else { c.x += c.v * c.z * step / Math.max(W, 1); if (c.x > 1.08) { c.x = -0.08; c.y = rnd() * 0.62; } }   /* the upper part of the hero: lower down, the cards cover them */
        c.a += c.spin * step; c.bob += 0.008 * step; c.tumble += 0.006 * step;
        c.px = c.x * W; c.py = c.y * H + Math.sin(c.bob) * 6;
      }
      for (i = 0; i < cells.length; i++) {
        c = cells[i]; if (c.t !== "mac") continue;
        if (c.full > 0) c.full -= step;
        if (c.prey) {
          var dx = c.prey.px - c.px, dy = c.prey.py - c.py;
          if (Math.sqrt(dx * dx + dy * dy) < c.r * c.z * 0.6) { c.prey.gone = 300 + rnd() * 300; c.prey.hunter = null; c.prey = null; c.full = 420; c.cool = 360 + rnd() * 420; }
        } else if ((c.cool -= step) <= 0) {
          var best = null, bd = c.r * c.z * 5;
          cells.forEach(function (b) { if (b.t !== "bact" || b.gone || b.hunter) return; var d = Math.sqrt(Math.pow(b.px - c.px, 2) + Math.pow(b.py - c.py, 2)); if (d < bd) { bd = d; best = b; } });
          if (best) { c.prey = best; best.hunter = c; } else c.cool = 60;
        }
      }
      for (i = 0; i < cells.length; i++) {
        c = cells[i]; if (c.gone) continue;
        if (c.t === "mac") { drawMac(c, c.px, c.py); continue; }
        var sp = sprites[c.t], s = sp.s * c.z, px = c.px, py = c.py;
        ctx.save(); ctx.translate(px, py); ctx.rotate(c.a);
        if (c.t === "rbc") ctx.scale(0.8 + 0.2 * Math.cos(c.tumble), 1); /* red cells tumble as they drift */
        ctx.globalAlpha = 0.55 + 0.45 * (c.z - 0.6) / 0.55;
        ctx.drawImage(sp.c, -s / 2, -s / 2, s, s); ctx.restore();
      }
    }
    if (REDUCE) { frame(0); return; }
    var visible = true, last = 0, skip = 2, n = 0, raf = 0;   /* 30 frames a second: the drift is slow, so it looks the same at half the work */
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }) : null;
    if (io) io.observe(cv);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(loop); });
    document.addEventListener("sina:active", function () { if (visible && !raf && cv.isConnected) { last = 0; raf = requestAnimationFrame(loop); } });
    function loop(ts) {
      raf = 0;
      if (!cv.isConnected) { if (io) io.disconnect(); if (ro) ro.disconnect(); return; }
      if (!visible || document.hidden || window.sinaIdle) return;
      var dt = last ? Math.min((ts - last) / 16.7, 4) : 1;
      if (++n % skip === 0) { frame(dt * skip); last = ts; } else if (!last) last = ts;
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }

  function enhanceHome() {
    var hero = app.querySelector(".hero.slim");
    if (!hero || hero.dataset.enhanced) return;
    hero.dataset.enhanced = "1";
    var h1 = hero.querySelector("h1");
    if (!h1) return;
    try { startCells(hero); } catch (e) { /* the molecule lattice stays as the fallback */ }

    /* the trace under the headline (decorative) */
    var live = !REDUCE && !!gsap;
    var row = '<div class="ecg-row"><svg class="hero-ecg" viewBox="0 0 416 34" preserveAspectRatio="xMinYMid meet" aria-hidden="true" focusable="false"><path class="ecg-base" d="' + ECG + '"/><path class="ecg-blip" d="' + ECG + '"/><circle class="ecg-dot" r="3.2" cx="416" cy="20"/></svg></div>';
    h1.insertAdjacentHTML("afterend", row);
    var ecg = hero.querySelector(".hero-ecg");

    if (!live) return;
    var path = ecg.querySelector(".ecg-base"), dot = ecg.querySelector(".ecg-dot");
    var len = path.getTotalLength();

    if (seenHero) {
      /* coming back home in the same visit: no show, just the trace settling in, then the monitor runs */
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.9, ease: "power3.out", onComplete: function () { startPulse(ecg); } });
      return;
    }
    try { sessionStorage.setItem("sina:heroSeen", "1"); } catch (e) {}

    /* split the headline into words, keeping any <em> */
    var words = [];
    (function split(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement("span"); o.className = "hw"; o.style.cssText = "display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em";
            var i = document.createElement("span"); i.style.display = "inline-block"; i.textContent = w;
            o.appendChild(i); frag.appendChild(o); words.push(i);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) split(c);
      });
    })(h1);
    h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());

    var rest = [].slice.call(hero.querySelectorAll(".home-search, nav.quick, .cl-ban, .mid-card"));
    var art = hero.querySelector(".hero-art");

    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(words, { yPercent: 105, duration: 1.1, stagger: { each: 0.045, ease: "power1.in" } }, 0.05)
      .fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0.35)
      .from(dot, { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, 1.6)
      .from(rest, { y: 14, opacity: 0, duration: 0.8, stagger: 0.07, clearProps: "transform,opacity" }, 0.45)
      .call(function () { startPulse(ecg); }, null, 1.9);
    if (art) tl.from(art, { opacity: 0, scale: 0.96, duration: 1.2, clearProps: "transform,opacity" }, 0.2);
  }

  /* the dot on the trace beats once when a quick tile is pressed */
  app.addEventListener("pointerdown", function (e) {
    if (REDUCE || !gsap) return;
    var t = e.target.closest && e.target.closest(".qtile");
    var dot = t && app.querySelector(".hero-ecg .ecg-dot");
    if (dot) gsap.fromTo(dot, { scale: 1 }, { scale: 1.9, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%" });
  });

  /* ---------- each new view ---------- */
  function onView() {
    if (lenis) lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    enhanceHome();
  }
  new MutationObserver(onView).observe(app, { childList: true });
  onView();
})();
