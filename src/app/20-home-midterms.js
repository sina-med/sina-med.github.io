  /* ---------- home: caduceus (two snakes winding around a winged rod) ---------- */
  function caduceusHTML() {
    var f = function (side) {
      var o = "", sx = side === "l" ? -1 : 1;
      for (var k = 0; k < 7; k++) {
        var L = 150 - k * 11, w = 13 - k * 0.7, rot = (-14 + k * 11) * (side === "l" ? 1 : -1);
        o += '<path d="M0 0 C' + sx * L * 0.3 + " " + -w + " " + sx * L * 0.8 + " " + -w * 0.9 + " " + sx * L + " 0 C" + sx * L * 0.8 + " " + w * 0.6 + " " + sx * L * 0.3 + " " + w * 0.8 + ' 0 0 Z" transform="rotate(' + rot + ')" opacity="' + (1 - k * 0.07).toFixed(2) + '"/>';
      }
      return o;
    };
    return '<div class="hero-art" aria-hidden="true"><svg class="cad-wings" viewBox="0 0 340 150"><g transform="translate(170 52)"><g class="cw l">' + f("l") + '</g><g class="cw r">' + f("r") + '</g></g></svg><canvas id="cad" width="440" height="720"></canvas></div>';
  }
  function startCaduceus(cv, opt) {
    if (!cv) return; opt = opt || {};
    /* wings: each feather is redrawn every frame. The wing rotates up and down around the shoulder
       (fast downstroke, slower upstroke), feathers fan out on the way down and fold on the way up,
       and the tips lag behind the shoulder, so it reads as a flap rather than a bounce. */
    var wsvg = cv.parentNode && cv.parentNode.querySelector(".cad-wings"), feathers = wsvg ? [].slice.call(wsvg.querySelectorAll(".cw path")) : [];
    function drawWings(ph) {
      if (!feathers.length) return;
      var T = 2.4, p = ((ph / T) % 1 + 1) % 1, f, lag;
      f = p < 0.38 ? Math.cos(Math.PI * p / 0.38) : -Math.cos(Math.PI * (p - 0.38) / 0.62);   /* 1 = top, -1 = bottom */
      var q = ((ph / T - 0.05) % 1 + 1) % 1; lag = q < 0.38 ? Math.cos(Math.PI * q / 0.38) : -Math.cos(Math.PI * (q - 0.38) / 0.62);
      if (reduce) { f = 0.2; lag = 0.2; }
      var spread = 0.98 - 0.22 * f;
      feathers.forEach(function (el, idx) {
        var side = idx < 7 ? -1 : 1, k = idx % 7;
        var base = (-16 + k * 10.5) * spread, flap = 30 * f * (0.55 + 0.45 * k / 6) + 10 * lag * (k / 6);
        var a = (base + flap) * Math.PI / 180, L = (150 - k * 11) * (0.9 + 0.1 * Math.abs(Math.cos(a))), w = 13 - k * 0.7;
        var ux = Math.cos(a) * side, uy = -Math.sin(a), nx = -uy, ny = ux, bend = -6 * lag * (k / 6) * side;
        function P(x, y) { return (ux * x + nx * y).toFixed(1) + " " + (uy * x + ny * y).toFixed(1); }
        el.setAttribute("d", "M0 0 C" + P(L * 0.3, -w * side) + " " + P(L * 0.8, -w * 0.9 * side + bend) + " " + P(L, bend * 1.4) + " C" + P(L * 0.8, w * 0.6 * side + bend) + " " + P(L * 0.3, w * 0.8 * side) + " 0 0 Z");
        el.removeAttribute("transform");
      });
    }
    var c = cv.getContext("2d"), W = cv.width, H = cv.height, t0 = performance.now(), ph0 = 0, lastT = 0, spd = 1;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* colours are read once, and again only when the theme changes (reading them every frame cost a style pass each time) */
    var cs = getComputedStyle(document.documentElement), v = function (n) { return cs.getPropertyValue(n).trim(); }, themeKey = "";
    function colours() { var k = document.documentElement.className + "|" + (document.documentElement.getAttribute("data-theme") || ""); if (k !== themeKey) { themeKey = k; cs = getComputedStyle(document.documentElement); rod = v("--muted"); col = [v("--accent"), v("--snake2") || v("--sage")]; } }
    var rod, col;
    /* runs at about 30 frames a second, and only while the caduceus is on screen and the tab is in front */
    var onScreen = true, raf = 0, lastDraw = 0;
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { onScreen = e[0].isIntersecting; if (onScreen && !raf && !reduce) raf = requestAnimationFrame(frame); }) : null;
    if (io) io.observe(cv);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && onScreen && !raf && cv.isConnected && !reduce) raf = requestAnimationFrame(frame); });
    document.addEventListener("sina:active", function () { if (onScreen && !raf && cv.isConnected && !reduce) raf = requestAnimationFrame(frame); });
    function frame(now) {
      raf = 0;
      if (!cv.isConnected) { if (io) io.disconnect(); return; }
      if (!onScreen || document.hidden || (window.sinaIdle && lastDraw)) return;   /* idle: stop after the current pose (js/motion.js) */
      if (lastDraw && now - lastDraw < 30 && !(opt.grow && (now - t0) / 1000 < (opt.delay || 0) + opt.grow)) { raf = requestAnimationFrame(frame); return; }
      lastDraw = now;
      colours();
      var t = (now - t0) / 1000, g = opt.grow ? Math.max(0, Math.min(1, (t - (opt.delay || 0)) / opt.grow)) : 1, cx = W / 2, top = H * 0.1, bot = H * 0.96, amp = W * 0.2, turns = 3.1, segs = 160;
      spd += ((cv.dataset.fast ? 3 : 1) - spd) * 0.06; ph0 += (t - lastT) * spd; lastT = t;
      drawWings(ph0);
      c.clearRect(0, 0, W, H);
      var bodies = [];
      for (var s = 0; s < 2; s++) {
        var pts = [], ph = (reduce ? 0 : ph0 * 1.6) + s * Math.PI;
        var gs = Math.max(6, Math.round(segs * (opt.grow > 1.5 ? g * (2 - g) * 0.35 + g * 0.65 : 1 - Math.pow(1 - g, 3))));
        for (var i = 0; i <= gs; i++) {
          var u = i / segs, y = bot - u * (bot - top) * 0.92, a = u * turns * 2 * Math.PI - ph * 0.35;
          var taper = u < 0.12 ? u / 0.12 : 1, tail = 1 - Math.pow(1 - u, 3);
          pts.push({ x: cx + Math.sin(a) * amp * (0.55 + 0.45 * tail), y: y, z: Math.cos(a), w: W * 0.05 * (0.35 + 0.65 * taper) * (u > 0.94 ? 1.15 : 1) });
        }
        bodies.push({ pts: pts, col: col[s] });
      }
      var seg = function (p, q, colr, back) { c.strokeStyle = colr; c.globalAlpha = back ? 0.5 : 1; c.lineWidth = (p.w + q.w) / 2; c.lineCap = "round"; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); c.globalAlpha = 1; };
      if (g === 0) bodies = [];
      bodies.forEach(function (b) { for (var i = 1; i < b.pts.length; i++) if (b.pts[i].z < 0) seg(b.pts[i - 1], b.pts[i], b.col, true); });
      c.strokeStyle = rod; c.lineWidth = W * 0.032; c.lineCap = "round"; var rg = opt.grow ? Math.min(1, t / ((opt.delay || 0) + 0.2) ) : 1; c.beginPath(); c.moveTo(cx, H * 0.99); c.lineTo(cx, H * 0.99 - (H * 0.93) * (1 - Math.pow(1 - rg, 2))); c.stroke();
      if (rg >= 1) { c.fillStyle = rod; c.beginPath(); c.arc(cx, H * 0.05, W * 0.035, 0, 7); c.fill(); }
      bodies.forEach(function (b) {
        for (var i = 1; i < b.pts.length; i++) if (b.pts[i].z >= 0) seg(b.pts[i - 1], b.pts[i], b.col, false);
        c.fillStyle = "rgba(255,255,255,.35)";
        for (var k = 8; k < b.pts.length; k += 7) { var p = b.pts[k]; if (p.z > 0.2) { c.beginPath(); c.arc(p.x, p.y, p.w * 0.16, 0, 7); c.fill(); } }
        var h = b.pts[b.pts.length - 1], g = b.pts[b.pts.length - 4];
        c.save(); c.translate(h.x, h.y); c.rotate(Math.atan2(h.y - g.y, h.x - g.x));
        if ((t % 3.2) < 0.45 && !reduce) { var L = W * 0.07 * Math.sin(((t % 3.2) / 0.45) * Math.PI); c.strokeStyle = "#d3243b"; c.lineWidth = W * 0.008; c.beginPath(); c.moveTo(h.w * 0.6, 0); c.lineTo(h.w * 0.6 + L, 0); c.lineTo(h.w * 0.6 + L + 6, -5); c.moveTo(h.w * 0.6 + L, 0); c.lineTo(h.w * 0.6 + L + 6, 5); c.stroke(); }
        c.fillStyle = b.col; c.beginPath(); c.ellipse(0, 0, h.w * 0.95, h.w * 0.62, 0, 0, 7); c.fill();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(h.w * 0.25, -h.w * 0.25, h.w * 0.16, 0, 7); c.fill();
        c.fillStyle = "#111"; c.beginPath(); c.arc(h.w * 0.29, -h.w * 0.25, h.w * 0.08, 0, 7); c.fill();
        c.restore();
      });
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  /* progress ring with a heartbeat trace; the trace pulses once when the ring has filled */
  function heartRing(pct, done) {
    var C = 2 * Math.PI * 42;
    return '<svg class="pring hring' + (done ? " alive" : "") + '" viewBox="0 0 100 100" aria-label="' + pct + '% of midterm questions answered right"><circle class="bg" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + (C * (1 - pct / 100)) + '"/>' +
      '<text x="50" y="47">' + pct + '%</text><polyline class="ecg" pathLength="100" points="24,64 38,64 42,58 46,64 50,64 53,50 57,76 61,60 64,64 76,64"/></svg>';
  }
  /* ---------- opening animation ---------- */
  function splash() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var o = document.createElement("div"); o.className = "splash"; o.setAttribute("aria-hidden", "true");
    o.innerHTML = '<div class="splash-glow"></div><div class="splash-art">' + caduceusHTML().replace('id="cad"', 'id="cad-splash"') + '</div><p class="splash-brand">' + "Sina".split("").map(function (ch, i) { return '<span style="--i:' + i + '">' + ch + "</span>"; }).join("") + '<span class="dot">.</span></p><svg class="splash-ecg" viewBox="0 0 200 30"><polyline pathLength="100" points="0,15 70,15 78,15 84,8 90,15 96,15 101,2 107,28 113,10 118,15 130,15 200,15"/></svg>';
    document.body.appendChild(o); document.documentElement.classList.add("splashing");
    startCaduceus(o.querySelector("canvas"), { grow: 1.3, delay: 0.25 });
    var done = false, end = function () { if (done) return; done = true; o.classList.add("out"); document.documentElement.classList.remove("splashing"); setTimeout(function () { o.remove(); }, 650); };
    o.addEventListener("click", end); setTimeout(end, 2900);
  }

  /* ---------- midterm-week mode: in the last 7 days the midterm card becomes a cram plan ---------- */
  function midDaysLeft(m) {
    if (!m.date) return null;
    var p = m.date.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), t = new Date(); t.setHours(0, 0, 0, 0);
    return Math.round((d - t) / 864e5);
  }
  /* the cram plan's numbers, also used by the midterm page: per lecture right/total, questions a day, the two least covered */
  /* the one set of questions a midterm counts, per lecture: the lecture's own questions, plus past-paper questions
     linked to that lecture (S.paperLec). Paper questions with no lecture link are left out: a subject's papers also
     cover chapters that are not on this midterm. Each question counts once. The ring, the plan and the midterm page all use this. */
  function midRows(m) {
    var rt = store.get("sina:right", {}), seen = {}, rows = [], at = {}, pl = S.paperLec || {};
    m.groups.forEach(function (g) { g.items.forEach(function (id) {
      var L = S.lectures[id]; if (!L || at[id]) return;
      var fig = L.visual && L.visual.figure, r = { id: id, title: lectureTitle(id) || L.title, total: 0, right: 0 };
      (L.mcqs || []).forEach(function (q) { if (q.target && !fig) return; var k = qKey(q); if (seen[k]) return; seen[k] = 1; r.total++; if (rt[k]) r.right++; });
      at[id] = r; rows.push(r);
    }); });
    (S.papers || []).forEach(function (x) {
      if (midSubs(m).indexOf(x.subject) < 0 || !x.questions) return;
      x.questions.forEach(function (q) { var k = qKey(q), r = at[pl[k]]; if (!r || seen[k]) return; seen[k] = 1; r.total++; if (rt[k]) r.right++; });
    });
    rows.forEach(function (r) { r.cov = r.total ? r.right / r.total : 1; });
    return rows;
  }
  function midPlan(m, dl) {
    var rows = midRows(m), left = 0;
    rows.forEach(function (r) { left += r.total - r.right; });
    var sorted = rows.slice().sort(function (a, b) { return a.cov - b.cov; });
    return { rows: rows, left: left, perDay: Math.ceil(left / Math.max(dl || 1, 1)), weak: sorted.filter(function (r) { return r.cov < 1; }).slice(0, 2) };
  }
  /* the On-call shift strip on a midterm card. It appears only when the shift mode has registered itself:
     window.SinaShift = { strip: function (midterm) { return { href: "#/...", sub: "Tonight's ward: 0 of 6 patients discharged", cta: "Start shift", badge: "New" } or null } }
     A midterm with no shift returns null, so the strip never links to a page that is not there. */
  function shiftStrip(m) {
    var info = null;
    try { info = window.SinaShift && typeof SinaShift.strip === "function" ? SinaShift.strip(m) : null; } catch (e) { info = null; }
    if (!info || !info.href) return "";
    return '<a class="shift-strip" href="' + esc(info.href) + '"><span class="ss-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2 12h5l2-5 3 10 2.5-7 1.5 2h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '<span class="ss-txt"><span class="ss-t">On-call shift' + (info.badge ? " <em>" + esc(info.badge) + "</em>" : "") + '</span><span class="ss-s">' + esc(info.sub || "") + '</span></span><span class="ss-go">' + esc(info.cta || "Start shift") + "</span></a>";
  }
  function cramPlan(m, dl) {
    var st = store.get("sina:stats", {}), rows = midRows(m), left = 0;
    rows.forEach(function (r) { var s2 = st[r.id] || [0, 0]; r.acc = s2[0] ? Math.round(s2[1] / s2[0] * 100) : null; left += r.total - r.right; });
    rows.sort(function (a, b) { return a.cov - b.cov || (a.acc === null ? -1 : a.acc) - (b.acc === null ? -1 : b.acc); });
    var perDay = Math.ceil(left / Math.max(dl, 1));
    /* say which days the plan counts: today up to the day before the exam */
    var DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], lastDay = new Date(); lastDay.setDate(lastDay.getDate() + Math.max(dl, 1) - 1);
    var span = dl > 1 ? " (" + dl + " days: today to " + DN[lastDay.getDay()] + ")" : "";
    var tip = dl === 0 ? "Exam day: skim the summaries and high-yield tabs; no new material." :
      dl === 1 ? "Last day: redo your mistakes and do one past paper in Exam mode." :
      left ? "Do about <strong>" + perDay + " questions a day</strong>" + span + " to cover every midterm question at least once." : "Every midterm question answered right at least once. Keep going with past papers in Exam mode.";
    var openPlan = store.get("sina:cramOpen", false), weak = rows.filter(function (r) { return r.cov < 1; }).slice(0, 2);
    var lead = dl <= 1 ? (dl === 0 ? "Exam day" : "Last day") : left ? "~" + perDay + " questions a day" : "All covered";
    var startWith = weak.length ? "Start with " + weak.map(function (r) { return r.title; }).join(" and ") : "Every lecture covered";
    var mk = mistakeList().length;
    return '<div class="cram-plan' + (openPlan ? " open" : "") + '"><button type="button" class="cram-bar" aria-expanded="' + openPlan + '"><span class="cb-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h7M10 18h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>' +
      '<span class="cb-txt"><span class="cb-t">Cram plan <em>' + lead + '</em></span><span class="cb-s">' + esc(startWith) + '</span></span><svg class="cb-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="cram-body"><div class="cram-inner"><p class="cram-tip">' + tip + '</p><ol class="cram-list">' + rows.map(function (r) {
        var isWeak = weak.indexOf(r) > -1;
        return '<li' + (isWeak ? ' class="weak"' : "") + '><a href="#/subject/' + (S.lectures[r.id].subject || m.subject) + "/questions/" + r.id + '" title="' + (r.acc !== null ? r.acc + "% accuracy" : "Not started") + '"><span class="cl-t">' + (isWeak ? '<span class="cl-dot" title="Suggested" role="img" aria-label="Suggested"></span>' : "") + esc(r.title) + '</span><span class="cl-bar"><i style="width:' + Math.round(r.cov * 100) + '%"></i></span><span class="cl-m">' + r.right + "/" + r.total + "</span></a></li>";
      }).join("") + "</ol>" + (mk ? '<a class="cram-redo" href="#/mistakes">Redo my mistakes (' + mk + ") &rarr;</a>" : "") + "</div></div></div>";
  }
  /* ---------- home: midterm countdown (flip) and progress ring ---------- */
  function midStats(m) {
    var total = 0, done = 0;
    midRows(m).forEach(function (r) { total += r.total; done += r.right; });
    return { total: total, done: done, pct: !total ? 0 : done && done < total ? Math.min(99, Math.max(1, Math.round(done / total * 100))) : Math.round(done / total * 100) };
  }
  function midWidgets(m) {
    var st = midStats(m), days = null;
    if (m.date) { var p = m.date.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), t = new Date(); t.setHours(0, 0, 0, 0); days = Math.round((d - t) / 864e5); }
    return '<div class="mid-side">' + (days !== null && days >= 0 ? '<div class="mid-count-big' + (days === 0 ? " exam-day" : "") + '"><span class="sr-only">' + days + ' </span><span class="flipnum" aria-hidden="true" data-to="' + days + '">' + Math.min(days + 3, 99) + '</span><span>' + (days === 0 ? "exam today" : days === 1 ? "day left" : "days left") + "</span></div>" : "") +
      '<div class="mid-ring">' + heartRing(st.pct, st.done) + '<span>' + st.done + " of " + st.total + " midterm questions right</span></div></div>";
  }
  function flipCountdowns() {
    /* the count-down plays once a day; after that the number simply shows */
    var today = new Date().toDateString(), played = store.get("sina:cdDay", "") === today; if (!played) store.set("sina:cdDay", today);
    app.querySelectorAll(".flipnum").forEach(function (el) {
      var to = +el.getAttribute("data-to"), cur = +el.textContent;
      if (played) { el.textContent = to; return; }
      (function step() { if (cur <= to) { el.textContent = to; return; } cur--; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); setTimeout(function () { el.textContent = cur; step2(); }, 180); })();
      function step2() { if (cur > to) setTimeout(function () { cur--; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); setTimeout(function () { el.textContent = cur; step2(); }, 180); }, 260); }
    });
  }

  function rememberPlace() {
    var h = location.hash;
    if (!/^#\/(lecture\/|subject\/[^/]+\/questions\/|paper\/)/.test(h)) return;
    var t = (document.title || "").replace(/\s*\|\s*Sina$/, "");
    if (/^#\/subject\/[^/]+\/questions\/([^/]+)/.test(h)) { var lid = RegExp.$1; t = (S.lectures[lid] ? S.lectures[lid].title : t) + " · questions"; }
    if (t) store.set("sina:last", { h: h, t: t });
  }
  function route() {
    /* never leave the page locked after an overlay (menu, slide viewer, report box, welcome) has gone */
    if (!isOpen() && !svOpen && !document.querySelector(".rdlg") && !document.querySelector("#welcome:not([hidden]):not(.leaving)")) document.body.classList.remove("noscroll");
    setTimeout(function () { rememberPlace(); updateNewsDot(); }, 0);
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (parts[0] !== "year") setTimeout(trackView, 0);
    if (isOpen()) closeDrawer();
    closePhoneSearch();
    if (!parts.length) { homeView(); setTimeout(homeNote, 600); return; }
    if (parts[0] === "updates") return updatesView();
    if (parts[0] === "apps") return appsView();
    if (parts[0] === "usmle") return usmleView();
    if (parts[0] === "anking") return ankingView(parts[1]);
    if (parts[0] === "year" && progValid(parts[1])) { setProgram(parts[1], true); location.replace("#/"); return; }
    if (prepStop && parts[0] !== "prep") { prepStop(); prepStop = null; }
    if (parts[0] === "prep") return prepView(parts[1]);
    if (parts[0] === "midterm") return midtermView(parts[1]);
    if (parts[0] === "labs" && window.SinaLabs && SinaLabs.view(setView, esc)) return;   /* only the moderator; anyone else gets "not found" */
    if (parts[0] === "planner" && window.SinaPlanner && window.SinaLabs && SinaLabs.on("planner")) return SinaPlanner.route(parts.slice(1));
    if (parts[0] === "progress") return progressView();
    if (parts[0] === "account") return accountView();
    if (parts[0] === "mistakes") return mistakesView();
    if (parts[0] === "weak") return weakView(parts[1]);
    if (parts[0] === "review") return reviewView();
    if (parts[0] === "reminders") return remindersView();
    if (parts[0] === "leaderboard") return leaderboardView(parts[1]);
    if (parts[0] === "clinidle" && parts[1] === "shift") return shiftView(parts[2]);
    if (parts[0] === "clinidle" || parts[0] === "curdle" || parts[0] === "cura" || parts[0] === "wardle" || parts[0] === "rounds") return wardleView(parts[1]);
    if (parts[0] === "resume") return resumeView();
    if (parts[0] === "install") return installView();
    if (parts[0] === "tour" && window.SinaTour) { location.replace("#/"); SinaTour.open(); return; }
    if (parts[0] === "chat" && window.SinaChat) return SinaChat.view(setView, parts[1], parts.slice(2));
    if (parts[0] === "friends" && window.SinaFriends) return SinaFriends.view(setView, parts[1], parts[2]);
    if (parts[0] === "find") return findView(parts[1], parts[2], decodeURIComponent(parts[3] || ""));
    if (parts[0] === "practice") return parts[1] ? practiceView(parts[1], parts[2], parts[3]) : practiceHome();
    if (parts[0] === "papers") return papersView(parts[1]);
    if (parts[0] === "paper") return paperView(parts[1]);
    if (parts[0] === "subject") return subjectView(parts[1], parts[2], parts[3]);
    if (parts[0] === "lecture") return lectureView(parts[1], parts[2], parts[3]);
    if (parts[0] === "smart" && window.SinaSmart && window.SinaSmart.route(parts.slice(1))) return; /* Smart MCQ beta (off by default) */
    notFound();
  }

  /* ---------- midterms from the Google Sheet ----------
     The "Midterms" tab of the Sina midterm Sheet decides which exams and lectures are on the midterm.
     Columns: Year | Subject | Exam name | Date | Lecture 1..10 (names as on the "Lectures" tab).
     If the Sheet can't be read, the last copy saved on this device is used, then the list built into the site. */
  var MID_SHEET = "https://docs.google.com/spreadsheets/d/1SOCdnq7AngYmjaqnzrTnwaxqqGTWuttRyAo-uopzIOA/gviz/tq?tqx=out:csv&sheet=Midterms";
  function csvRows(t) {
    var rows = [], row = [], f = "", q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  function norm(x) { return String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  /* Subject cell can name several subjects ("Physics / Biophysics"). A lecture cell can also be a chapter name
     ("Digestive"), meaning all its lectures. A row with no lecture cells covers the whole subject(s) and is shown
     only while it is the next midterm of its year. Both cases are marked as not announced yet (tbc). */
  function midsFromCsv(text) {
    var rows = csvRows(text), out = [];
    var progOf = { "2nd year anglo": "y2-anglo", "1st year anglo": "y1-anglo" };
    var p2 = function (x) { return ("0" + x).slice(-2); };
    rows.slice(1).forEach(function (r) {
      var prog = progOf[norm(r[0])]; if (!prog) return;
      var sbs = String(r[1] || "").split(/[\/+&,]| and /i).map(norm).filter(Boolean).map(function (nm) {
        return S.subjects.filter(function (x) { return x.program === prog && x.groups && (norm(x.name) === nm || (x.aliases || []).some(function (a) { return norm(a) === nm; })); })[0];
      }).filter(Boolean);
      if (!sbs.length) return;
      /* a lecture cell can carry the part that is on the exam: "Pituitary semiology: acromegaly, prolactinoma" */
      var want = [], wnote = {}, notes = {}, groups = [];
      r.slice(4).forEach(function (c) { c = String(c || "").trim(); if (!c) return; var k = c.indexOf(":"), t = norm(k > 0 ? c.slice(0, k) : c); want.push(t, norm(c)); /* full title too, for titles that contain a colon */ if (k > 0 && c.slice(k + 1).trim()) wnote[t] = c.slice(k + 1).trim(); });
      sbs.forEach(function (sb) { sb.groups.forEach(function (g) {
        var whole = !want.length || want.indexOf(norm(g.name)) > -1;
        var items = g.items.filter(function (it) { return whole || want.indexOf(norm(it.title)) > -1; }).map(function (it) { if (wnote[norm(it.title)]) notes[it.id] = wnote[norm(it.title)]; return it.id; });
        if (items.length) groups.push({ name: sbs.length > 1 ? sb.name + ": " + g.name : g.name, items: items, tbc: whole });
      }); });
      if (!groups.length) return;
      var raw = (r[3] || "").trim(), dm = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(raw), ym = /^(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})$/.exec(raw);
      var d = ym ? ym[1] + "-" + p2(ym[2]) + "-" + p2(ym[3]) : dm ? dm[3] + "-" + p2(dm[2]) + "-" + p2(dm[1]) : "";
      out.push({ id: sbs.map(function (x) { return x.id; }).join("-") + "-midterm", program: prog, subject: sbs[0].id, subjects: sbs.map(function (x) { return x.id; }),
        title: (r[2] || "").trim() || sbs.map(function (x) { return x.name; }).join(" and ") + " midterm", date: d, groups: groups, notes: notes,
        tbc: groups.every(function (g) { return g.tbc; }), part: groups.some(function (g) { return g.tbc; }) && !groups.every(function (g) { return g.tbc; }), auto: !want.length });
    });
    /* rows without any lecture listed: keep only the next upcoming one of each year */
    var t = today();
    return out.filter(function (m) {
      if (!m.auto) return true;
      var next = out.filter(function (x) { return x.program === m.program && (!x.date || x.date >= t); })
        .sort(function (a, b) { return (a.date || "9") < (b.date || "9") ? -1 : 1; })[0];
      return next === m;
    });
  }
  (function () {
    var cached = store.get("sina:midsheet", null);
    if (cached) S.midterms = cached;
    if (!window.fetch || !/^https?:/.test(location.protocol)) return;
    var ctl = window.AbortController ? new AbortController() : null;
    if (ctl) setTimeout(function () { ctl.abort(); }, 8000);
    fetch(MID_SHEET, { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
      if (!t || /^\s*</.test(t)) return;  /* not shared publicly: Google returns a sign-in page */
      var m = midsFromCsv(t);
      if (JSON.stringify(m) === JSON.stringify(cached)) return;
      store.set("sina:midsheet", m); S.midterms = m;
      if (typeof renderDrawer === "function") renderDrawer();
      route();
    }).catch(function () {});
  })();
  function midCountdown(m) {
    if (!m.date) return "";
    var p = m.date.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), t = new Date(); t.setHours(0, 0, 0, 0);
    var n = Math.round((d - t) / 864e5);
    if (n < 0) return "";
    var when = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    return '<p class="mid-count"><strong>' + (n === 0 ? "Today" : n === 1 ? "Tomorrow" : "In " + n + " days") + "</strong> &middot; " + esc(when) + "</p>";
  }
  window.addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener("load", function () {
      var hadSW = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        setTimeout(remindSync, 3000);
        /* look for a new version when the page comes back to the front, and every 20 minutes */
        document.addEventListener("visibilitychange", function () { if (!document.hidden) reg.update().catch(function () {}); });
        setInterval(function () { reg.update().catch(function () {}); }, 20 * 60 * 1000);
      }).catch(function () {});
      /* a new version took over: offer a refresh (never forced, so a quiz in progress is not lost) */
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadSW) { hadSW = true; return; }
        if (document.getElementById("upd-bar")) return;
        var b = document.createElement("div"); b.id = "upd-bar"; b.className = "upd-bar"; b.setAttribute("role", "status");
        b.innerHTML = '<span>Sina was updated.</span><button type="button" class="btn small primary">Refresh</button><button type="button" class="upd-x" aria-label="Later">&times;</button>';
        b.querySelector(".btn").onclick = function () { location.reload(); };
        b.querySelector(".upd-x").onclick = function () { b.remove(); };
        document.body.appendChild(b);
      });
    });
  }
  /* Smart MCQ beta: read-only access to the question renderer and helpers (used by js/smart-beta.js only) */
  window.SinaBeta = { qKey: qKey, questionsPanel: questionsPanel, setView: setView, esc: esc, shuffle: shuffle, shuffleQ: shuffleQ, toast: toast, lectureTitle: lectureTitle,
    program: function () { return PROG; }, midterms: progMidterms, reportMistake: reportMistake, drawer: renderDrawer, reindex: function () { IDX = null; QIDX = null; } };   /* also used by the exam planner */
})();
