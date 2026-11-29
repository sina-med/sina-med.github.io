  /* ---------- settings menu (light or dark) and suggestion button ---------- */
  var setBtn = document.getElementById("settings-btn"), setMenu = document.getElementById("settings-menu");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    setMenu.querySelectorAll("[data-theme-choice]").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.themeChoice === t)); });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#1b1d20" : "#faf8f3");
  }
  var dotBtn = document.getElementById("theme-dot");
  if (dotBtn) dotBtn.addEventListener("click", function (e) {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    function go() { applyTheme(next); store.set("sina:theme", next); }
    var r = dotBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return go();
    var vt = document.startViewTransition(go);
    vt.ready.then(function () { document.documentElement.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] }, { duration: 650, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" }); });
  });
  /* floating header: tucks away while scrolling down, returns on scroll up */
  (function () { var hd = document.querySelector(".site-header"), last = scrollY, tick = false;
    addEventListener("scroll", function () { if (tick) return; tick = true; requestAnimationFrame(function () { var y = scrollY, dn = y > last + 6, up = y < last - 6; if (y < 80 || up || document.body.classList.contains("menu-open")) hd.classList.remove("hdr-hide"); else if (dn && !hd.contains(document.activeElement)) hd.classList.add("hdr-hide"); document.documentElement.classList.toggle("hdr-off", hd.classList.contains("hdr-hide")); if (dn || up) last = y; tick = false; }); }, { passive: true }); })();
  var theme = store.get("sina:theme", null) || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  if (theme !== "dark") theme = "light";
  applyTheme(theme);
  function openSettings(open) {
    setMenu.hidden = !open;
    setBtn.setAttribute("aria-expanded", String(open));
    if (open) { var cur = setMenu.querySelector('[aria-checked="true"]') || setMenu.querySelector("button"); cur.focus(); }
  }
  setBtn.addEventListener("click", function (e) { e.stopPropagation(); openSettings(setMenu.hidden); });
  setMenu.querySelectorAll("[data-theme-choice]").forEach(function (b) {
    b.addEventListener("click", function () {
      theme = b.dataset.themeChoice; store.set("sina:theme", theme); applyTheme(theme);
      openSettings(false); setBtn.focus();
    });
  });
  setMenu.addEventListener("keydown", function (e) {
    var items = [].slice.call(setMenu.querySelectorAll("button:not([disabled])")), k = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener("click", function (e) { if (!setMenu.hidden && !setMenu.contains(e.target)) openSettings(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !setMenu.hidden) { openSettings(false); setBtn.focus(); } });

  /* ---------- year selector (top left): opens on hover or click ---------- */
  var progBox = document.getElementById("prog"), progBtn = document.getElementById("prog-btn"), progMenu = document.getElementById("prog-menu"), progCur = document.getElementById("prog-cur"), progTimer;
  function renderProgMenu() {
    progCur.innerHTML = '<span class="pc-long">' + esc(progName()) + '</span><span class="pc-short">' + esc(PROG.replace(/^y(\d)-(\w)(\w*)$/, function (m, y, a, b) { return "Y" + y + " " + a.toUpperCase() + b; })) + "</span>";   /* short label on phones, so the header fits */
    progMenu.innerHTML = '<p class="sm-title">' + esc(T("program.choose")) + "</p>" + PROGS.map(function (p) {
      var n = S.subjects.filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === p.id && x.groups; }).length;
      return '<button type="button" role="menuitemradio" data-prog="' + p.id + '" aria-checked="' + (p.id === PROG) + '"><span class="pm-name">' + esc(progName(p.id)) + '</span>' +
        (n ? "" : '<span class="pm-soon">' + esc(T("settings.soon")) + "</span>") + '<span class="sm-tick" aria-hidden="true">&#10003;</span></button>';
    }).join("") + (S.usmle ? '<a class="pm-usmle" role="menuitem" href="#/usmle"><span class="pm-name">USMLE prep</span><span class="pm-soon">Step 1</span></a>' : "") +
      (smartOpen() ? '<a class="pm-usmle pm-smart" role="menuitem" href="#/smart/enable/sina-smart-beta"><span class="pm-name">Smart practice</span><span class="pm-soon">Beta</span></a>' : "");
    progMenu.querySelectorAll(".pm-usmle").forEach(function (pu) { pu.addEventListener("click", function () { openProg(false); }); });
    progMenu.querySelectorAll("[data-prog]").forEach(function (b) {
      b.addEventListener("click", function () { setProgram(b.dataset.prog); openProg(false); progBtn.focus(); });
    });
  }
  function openProg(open) {
    progMenu.hidden = !open; progBtn.setAttribute("aria-expanded", String(open));
  }
  function setProgram(id, quiet) {
    if (!progValid(id)) return;
    var changed = id !== PROG; PROG = id; store.set("sina:program", id); if (changed && typeof IDX !== "undefined") IDX = null;
    if (changed) { try { document.dispatchEvent(new CustomEvent("sina:program", { detail: { id: id } })); } catch (e) {} }   /* js/community.js: which year room is open */
    if (changed || quiet) { try { track("year-" + id, "Year chosen: " + progName(id), true); } catch (e) {} }
    renderProgMenu(); if (typeof renderDrawer === "function") renderDrawer();
    if (changed && !quiet) {
      var t = document.getElementById("toast") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "toast", className: "toast", role: "status" }));
      t.textContent = T("program.switched", { name: progName() }); t.classList.add("show"); setTimeout(function () { t.classList.remove("show"); }, 2200);
    }
    if (changed) { if (location.hash === "#/" || location.hash === "" ) route(); else location.hash = "#/"; }
  }
  progBtn.setAttribute("aria-label", T("program.label"));
  progBtn.addEventListener("click", function (e) { e.stopPropagation(); openProg(progMenu.hidden); if (!progMenu.hidden) { var c = progMenu.querySelector('[aria-checked="true"]'); if (c) c.focus(); } });
  if (window.matchMedia && matchMedia("(hover: hover)").matches) {
    progBox.addEventListener("mouseenter", function () { clearTimeout(progTimer); openProg(true); });
    progBox.addEventListener("mouseleave", function () { progTimer = setTimeout(function () { openProg(false); }, 180); });
  }
  progMenu.addEventListener("keydown", function (e) {
    var items = [].slice.call(progMenu.querySelectorAll("button")), k = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener("click", function (e) { if (!progMenu.hidden && !progBox.contains(e.target)) openProg(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !progMenu.hidden) { openProg(false); progBtn.focus(); } });
  renderProgMenu();

  /* ---------- first visit: ask which year the visitor is in ---------- */
  function yearChooser() {
    var box = document.createElement("div");
    box.className = "yc-backdrop"; box.id = "year-chooser";
    box.innerHTML = '<div class="yc" role="dialog" aria-modal="true" aria-labelledby="yc-title">' +
      '<p class="yc-kicker">' + esc(T("welcome.kicker")) + '</p><h2 id="yc-title">' + esc(T("welcome.title")) + '</h2><p class="yc-sub">' + esc(T("welcome.sub")) + '</p>' +
      '<div class="yc-grid">' + PROGS.map(function (p) {
        var n = S.subjects.filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === p.id && x.groups; }).length;
        return '<button type="button" class="yc-opt" data-year="' + p.id + '"><span class="yc-name">' + esc(progName(p.id)) + '</span>' +
          '<span class="yc-meta">' + esc(n ? T("welcome.ready", { n: n }) : T("settings.soon")) + "</span></button>";
      }).join("") + '</div>' + (S.usmle ? '<a class="yc-usmle" href="#/usmle">Preparing for the USMLE? Open USMLE prep</a>' : "") + '<button type="button" class="yc-skip">' + esc(T("welcome.skip")) + "</button></div>";
    document.body.appendChild(box);
    var last = document.activeElement;
    function close() { store.set("sina:yearAsked", "1"); box.remove(); document.removeEventListener("keydown", onKey, true); if (last && last.focus) last.focus(); }
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") {
        var f = [].slice.call(box.querySelectorAll("button")), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    }
    document.addEventListener("keydown", onKey, true);
    box.querySelectorAll("[data-year]").forEach(function (b) {
      b.addEventListener("click", function () { close(); setProgram(b.dataset.year, true); if (location.hash !== "#/" && location.hash !== "") location.hash = "#/"; else route(); });
    });
    box.querySelector(".yc-skip").addEventListener("click", close);
    var yu = box.querySelector(".yc-usmle"); if (yu) yu.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    var first = box.querySelector('[data-year="' + PROG + '"]') || box.querySelector("[data-year]"); if (first) first.focus();
  }
  (function () {
    var h = location.hash || "#/", deep = /^#\/(lecture|year|papers|apps|updates|usmle)\//.test(h + "/") && h !== "#/";
    if (!document.getElementById("welcome") && !store.get("sina:program", null) && !store.get("sina:yearAsked", null) && !deep) setTimeout(yearChooser, 0);
  })();

