(function () {
  "use strict";
  var S = window.SINA;
  /* subjects marked "later" stay listed but closed until their content is checked */
  (S.subjects || []).forEach(function (x) { if (x.status === "later" && x.groups) { x.laterGroups = x.groups; delete x.groups; } });
  /* past-paper quizzes, picture and flowchart questions and covered-label questions are prepared at build time: build/prep.cjs */
  var app = document.getElementById("app");

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} syncTouch(k); },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} syncTouch(k); }
  };
  /* ---------- account sync: which saved keys travel between devices ---------- */
  var SYNC_SKIP = /^sina:(fdev|akkey|dev|remind|lb|lbPending|midsheet|acct|mt|welcomed|psaDismissed|ann\w*|lang|sumLang|cdDay)$/;
  function syncable(k) { return /^sina:/.test(k) && !SYNC_SKIP.test(k.split(":").slice(0, 2).join(":")) && !SYNC_SKIP.test(k); }
  var syncTimer = 0;
  function syncTouch(k) {
    if (!syncable(k)) return;
    try { var mt = JSON.parse(localStorage.getItem("sina:mt") || "{}"); mt[k] = Date.now(); localStorage.setItem("sina:mt", JSON.stringify(mt)); } catch (e) {}
    if (window.SinaSync && SinaSync.on()) { clearTimeout(syncTimer); syncTimer = setTimeout(function () { SinaSync.run(); }, 15000); }
  }
  function subjectById(id) { return S.subjects.filter(function (s) { return s.id === id; })[0]; }
  /* which subject a lecture belongs to, so a card or a tile can say where it comes from */
  function subjectOfLecture(lid) {
    var subs = S.subjects || [];
    for (var i = 0; i < subs.length; i++) {
      var g = subs[i].groups || [];
      for (var j = 0; j < g.length; j++) for (var k = 0; k < g[j].items.length; k++) if (g[j].items[k].id === lid) return subs[i];
    }
    return null;
  }
  var T = S.t || function (k) { return k; };
  /* ---------- year / program ---------- */
  var PROGS = S.programs || [{ id: "y3-anglo" }];
  function progValid(id) { return PROGS.some(function (p) { return p.id === id; }); }
  var PROG = store.get("sina:program", null);
  if (!progValid(PROG)) PROG = S.DEFAULT_PROGRAM || PROGS[PROGS.length - 1].id;
  function progName(id) { return T("program." + (id || PROG)); }
  function progSubjects() { return S.subjects.filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === PROG; }); }
  function progSemesters() {
    var seen = []; progSubjects().forEach(function (x) { if (seen.indexOf(x.semester) < 0) seen.push(x.semester); });
    return seen.sort();
  }
  function readyCount(sub) {
    var n = 0;
    (sub.groups || []).forEach(function (g) { g.items.forEach(function (it) { if (S.lectures[it.id]) n++; }); });
    return n;
  }
  function totalCount(sub) {
    if (!sub.groups) return sub.count || 0;
    var n = 0; sub.groups.forEach(function (g) { n += g.items.length; }); return n;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* pictures that fail to load: data-fail="remove" takes the picture away, data-fail="parent" its container.
     One listener for the whole page, because the content security policy blocks inline onerror="" handlers. */
  document.addEventListener("error", function (e) {
    var el = e.target, how = el && el.getAttribute && el.tagName === "IMG" && el.getAttribute("data-fail");
    if (how === "remove") el.remove(); else if (how === "parent" && el.parentNode) el.parentNode.remove();
    /* offline: a slide or question picture that is not saved on this device says so, instead of a broken image */
    else if (el && el.tagName === "IMG" && navigator.onLine === false && !el.dataset.offmsg && el.closest && el.closest(".slides, .slide, .qimg, .qfig, .diagram-box, .sl-car, figure")) {
      el.dataset.offmsg = "1";
      var note = document.createElement("p"); note.className = "off-pic"; note.textContent = "This picture needs internet. It will show once you're back online.";
      el.style.display = "none"; el.parentNode.insertBefore(note, el.nextSibling);
    }
  }, true);

  /* ---------- settings menu (light or dark) and suggestion button ---------- */
  window.SinaT = function (k) { return T(k); };
  var setBtn = document.getElementById("settings-btn"), setMenu = document.getElementById("settings-menu");
  /* the choice is light, dark or auto (follows the phone or computer); the page itself is always drawn light or dark */
  function applyTheme(c) {
    var t = c === "auto" ? (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : c;
    document.documentElement.setAttribute("data-theme", t);
    document.querySelectorAll("[data-theme-choice]").forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.themeChoice === c)); });
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#1b1d20" : "#faf8f3");
  }
  var dotBtn = document.getElementById("theme-dot");
  /* the circle reveal, from the button that was pressed: the theme dot, the menu's Light, Dark, Auto, or Customize */
  function themeReveal(next, el) {
    var eff = next === "auto" ? (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : next;
    if (eff === document.documentElement.getAttribute("data-theme")) return setTheme(next);
    circleReveal(function () { setTheme(next); }, el);
  }
  /* the same circle, for any change of look: the new look grows out of the button that was pressed */
  function circleReveal(go, el) {
    if (!el || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-less-motion")) return go();
    var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var vt = document.startViewTransition(go);
    vt.ready.then(function () { document.documentElement.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] }, { duration: 650, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" }); });
  }
  if (dotBtn) dotBtn.addEventListener("click", function () {
    themeReveal(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", dotBtn);
  });
  /* floating header: tucks away while scrolling down, returns on scroll up */
  (function () { var hd = document.querySelector(".site-header"), last = scrollY, tick = false;
    addEventListener("scroll", function () { if (tick) return; tick = true; requestAnimationFrame(function () { var y = scrollY, dn = y > last + 6, up = y < last - 6; if (y < 80 || up || document.body.classList.contains("menu-open")) hd.classList.remove("hdr-hide"); else if (dn && !hd.contains(document.activeElement)) hd.classList.add("hdr-hide"); document.documentElement.classList.toggle("hdr-off", hd.classList.contains("hdr-hide")); if (dn || up) last = y; tick = false; }); }, { passive: true }); })();
  var theme = store.get("sina:theme", "auto");
  if (["light", "dark", "auto"].indexOf(theme) < 0) theme = "auto";
  applyTheme(theme);
  if (window.matchMedia) { var mqd = matchMedia("(prefers-color-scheme: dark)"); (mqd.addEventListener ? mqd.addEventListener.bind(mqd, "change") : mqd.addListener.bind(mqd))(function () { if (theme === "auto") applyTheme("auto"); }); }
  function setTheme(c) { theme = c; store.set("sina:theme", c); applyTheme(c); }
  function openSettings(open) {
    setMenu.hidden = !open;
    setBtn.setAttribute("aria-expanded", String(open));
    if (open) { var cur = setMenu.querySelector('[aria-checked="true"]') || setMenu.querySelector("button"); cur.focus(); }
  }
  setBtn.addEventListener("click", function (e) { e.stopPropagation(); openSettings(setMenu.hidden); });
  setMenu.querySelectorAll("[data-theme-choice]").forEach(function (b) {
    b.addEventListener("click", function () {
      themeReveal(b.dataset.themeChoice, b);
    });
  });
  setMenu.addEventListener("keydown", function (e) {
    var items = [].slice.call(setMenu.querySelectorAll("button:not([disabled])")), k = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(k + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(k - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener("click", function (e) { if (!setMenu.hidden && !setMenu.contains(e.target)) openSettings(false); });
  window.addEventListener("hashchange", function () { if (!setMenu.hidden) openSettings(false); });
  setMenu.addEventListener("click", function (e) { if (e.target.closest("a")) openSettings(false); });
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
        var f = [].slice.call(box.querySelectorAll("button, a[href]")), i = f.indexOf(document.activeElement);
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

  /* ---------- language (Settings) ---------- */
  var LANGS = S.languages || [{ id: "en", label: "English", available: true }];
  S.lang = store.get("sina:lang", "en");
  if (!LANGS.some(function (l) { return l.id === S.lang && l.available; })) S.lang = "en";
  document.documentElement.setAttribute("lang", S.lang);
  function applyI18n() { document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = T(el.getAttribute("data-i18n")); }); var si = document.getElementById("search-input"); if (si) { si.placeholder = T("search.placeholder"); } }
  var langBox = document.getElementById("lang-items");
  if (langBox) {
    langBox.innerHTML = LANGS.map(function (l) {
      return '<button type="button" role="menuitemradio" data-lang="' + l.id + '" aria-checked="' + (l.id === S.lang) + '"' + (l.available ? "" : ' disabled aria-disabled="true"') + '><span class="sm-ico" aria-hidden="true">' + l.id.toUpperCase() + "</span>" + esc(l.label) +
        (l.available ? "" : '<span class="pm-soon">' + esc(T("settings.soon")) + "</span>") + '<span class="sm-tick" aria-hidden="true">&#10003;</span></button>';
    }).join("");
    langBox.querySelectorAll("[data-lang]:not([disabled])").forEach(function (b) {
      b.addEventListener("click", function () {
        S.lang = b.dataset.lang; store.set("sina:lang", S.lang); document.documentElement.setAttribute("lang", S.lang);
        langBox.querySelectorAll("[data-lang]").forEach(function (x) { x.setAttribute("aria-checked", String(x.dataset.lang === S.lang)); });
        applyI18n(); renderProgMenu(); if (typeof renderDrawer === "function") renderDrawer(); route(); openSettings(false);
      });
    });
  }
  applyI18n();

  var sugBtn = document.getElementById("suggest-btn"), formUrl = (sugBtn.getAttribute("data-form") || "").trim();
  if (/^https?:\/\//.test(formUrl)) sugBtn.href = formUrl;
  else sugBtn.addEventListener("click", function (e) {
    e.preventDefault();
    var t = document.getElementById("toast") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "toast", className: "toast", role: "status" }));
    t.textContent = "The suggestion form is coming soon."; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  });

  /* ---------- orbit diagram (schematic, right orbit, front view) ---------- */
  var RIM = "M 140 75 H 420 Q 480 75 480 135 V 325 Q 480 385 420 385 H 140 Q 80 385 80 325 V 135 Q 80 75 140 75 Z";
  var WALLS = {
    roof: "80,75 480,75 360,245", floor: "80,385 480,385 360,245",
    lateral: "80,75 80,385 360,245", medial: "480,75 480,385 360,245"
  };
  var ARROWS = {
    "optic-canal": [{ t: [360, 245], d: [64, 54] }],
    sof: [{ t: [296, 206], d: [-12, -66] }],
    iof: [{ t: [258, 296], d: [-30, 60] }],
    supraorbital: [{ t: [347, 75], d: [0, -54] }],
    infraorbital: [{ t: [335, 418], d: [-64, 14] }],
    ethmoid: [{ t: [434, 140], d: [58, -30] }, { t: [408, 177], d: [70, 10] }],
    "lacrimal-fossa": [{ t: [458, 300], d: [58, 44] }],
    "trochlear-fossa": [{ t: [432, 100], d: [56, -40] }]
  };
  function arrowSVG(a) {
    var sx = a.t[0] + a.d[0], sy = a.t[1] + a.d[1];
    var dx = a.t[0] - sx, dy = a.t[1] - sy, len = Math.sqrt(dx * dx + dy * dy);
    var ux = dx / len, uy = dy / len, gap = 12;
    var ex = a.t[0] - ux * gap, ey = a.t[1] - uy * gap;
    var px = -uy, py = ux, hl = 14, hw = 7;
    var bx = ex - ux * hl, by = ey - uy * hl;
    var pts = ex + "," + ey + " " + (bx + px * hw) + "," + (by + py * hw) + " " + (bx - px * hw) + "," + (by - py * hw);
    return '<path class="arrow-halo" d="M ' + sx + " " + sy + " L " + bx + " " + by + '"/><path class="arrow-line" d="M ' + sx + " " + sy + " L " + bx + " " + by + '"/><polygon class="arrow-head" points="' + pts + '"/>';
  }
  function orbitSVG(cfg) {
    var quiz = cfg.mode === "quiz";
    var cls = "orbit " + (quiz ? "quiz" : "explore layer-" + (cfg.layer || "walls"));
    var out = '<svg class="' + cls + '" viewBox="-20 0 600 450" role="img" aria-label="' + esc(cfg.aria || "Schematic of the right orbit seen from the front") + '"><defs><clipPath id="rimclip' + (cfg.uid || "") + '"><path d="' + RIM + '"/></clipPath></defs>';
    out += '<g clip-path="url(#rimclip' + (cfg.uid || "") + ')">';
    Object.keys(WALLS).forEach(function (id) {
      out += '<polygon class="wall' + (quiz && cfg.target === id ? " hl" : "") + '" data-id="' + id + '" points="' + WALLS[id] + '"/>';
    });
    out += "</g>";
    out += '<path class="rim" d="' + RIM + '"/>';
    // margins
    var M = { "m-sup": [140, 75, 420, 75], "m-lat": [80, 135, 80, 325], "m-inf": [140, 385, 420, 385], "m-med": [480, 135, 480, 325] };
    Object.keys(M).forEach(function (id) {
      var m = M[id];
      out += '<g class="margin" data-id="' + id + '"><line class="hit" x1="' + m[0] + '" y1="' + m[1] + '" x2="' + m[2] + '" y2="' + m[3] + '"/><line x1="' + m[0] + '" y1="' + m[1] + '" x2="' + m[2] + '" y2="' + m[3] + '"/></g>';
    });
    // openings
    out += '<g class="opening" data-id="optic-canal"><circle class="hit" cx="360" cy="245" r="20"/><circle class="shape" cx="360" cy="245" r="10"/></g>';
    out += '<g class="opening" data-id="sof"><line class="hit" x1="332" y1="228" x2="262" y2="185"/><line class="shape" x1="332" y1="228" x2="262" y2="185"/></g>';
    out += '<g class="opening" data-id="iof"><line class="hit" x1="321" y1="265" x2="196" y2="327"/><line class="shape" x1="321" y1="265" x2="196" y2="327"/></g>';
    out += '<g class="opening" data-id="supraorbital"><circle class="hit" cx="347" cy="75" r="18"/><circle class="shape" cx="347" cy="75" r="6"/></g>';
    out += '<g class="opening" data-id="infraorbital"><circle class="hit" cx="335" cy="418" r="18"/><circle class="shape" cx="335" cy="418" r="6"/></g>';
    out += '<g class="opening" data-id="ethmoid"><circle class="hit" cx="434" cy="140" r="14"/><circle class="hit" cx="408" cy="177" r="14"/><circle class="shape" cx="434" cy="140" r="5"/><circle class="shape" cx="408" cy="177" r="5"/></g>';
    // landmarks
    out += '<g class="landmark" data-id="lacrimal-fossa"><ellipse class="hit" cx="458" cy="300" rx="20" ry="32"/><ellipse class="shape" cx="458" cy="300" rx="13" ry="25"/></g>';
    out += '<g class="landmark" data-id="trochlear-fossa"><circle class="hit" cx="432" cy="100" r="16"/><circle class="shape" cx="432" cy="100" r="6"/></g>';
    out += '<g class="landmark" data-id="lacrimal-gland-fossa"><ellipse class="hit" cx="125" cy="105" rx="30" ry="20"/><ellipse class="shape" cx="125" cy="105" rx="23" ry="13"/></g>';
    // orientation tags
    out += '<text class="tag" x="14" y="20">Superior</text><text class="tag" x="14" y="442">Inferior</text><text class="tag" x="14" y="235">Lateral</text><text class="tag" x="546" y="235" text-anchor="end">Medial</text>';
    if (!quiz) {
      var L = function (layer, x, y, txt, anchor) { return '<text class="lbl lbl-' + layer + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '">' + txt + "</text>"; };
      out += L("walls", 307, 135, "Roof") + L("walls", 307, 345, "Floor") + L("walls", 175, 235, "Lateral wall") + L("walls", 428, 240, "Medial wall");
      out += L("margins", 280, 56, "Superior margin") + L("margins", 280, 372, "Inferior margin") + L("margins", 92, 300, "Lateral", "start") + L("margins", 470, 190, "Medial", "end");
      out += L("openings", 372, 274, "Optic canal", "start") + L("openings", 232, 168, "Superior orbital fissure") + L("openings", 205, 352, "Inferior orbital fissure") + L("openings", 347, 54, "Supraorbital notch") + L("openings", 335, 440, "Infraorbital foramen") + L("openings", 480, 152, "Ethmoidal", "start") + L("openings", 480, 170, "foramina", "start");
      out += L("landmarks", 486, 298, "Lacrimal", "start") + L("landmarks", 486, 316, "fossa", "start") + L("landmarks", 430, 56, "Trochlear fossa") + L("landmarks", 125, 66, "Lacrimal gland fossa");
    } else {
      (ARROWS[cfg.target] || []).forEach(function (a) { out += arrowSVG(a); });
    }
    out += "</svg>";
    return out;
  }

  /* ---------- 3D viewer (Sketchfab embed, loaded on tap) and figures ---------- */
  function viewer3dHTML(list) {
    var models = Array.isArray(list) ? list : [list], i = 0;
    var tabs = models.length > 1
      ? '<div class="model-switch" role="group" aria-label="Choose a model">' + models.map(function (m, n) {
          return '<button type="button" data-m="' + n + '" aria-pressed="' + (n === 0) + '">' + esc(m.tab || m.title) + "</button>";
        }).join("") + "</div>"
      : "";
    return '<div class="viewer3d" data-models=\'' + esc(JSON.stringify(models)).replace(/'/g, "&#39;") + '\'>' + tabs + '<div class="mbody"></div></div>';
  }
  function renderModel(box, n) {
    var models = JSON.parse(box.getAttribute("data-models").replace(/&#39;/g, "'"));
    var m = models[n];
    box.querySelector(".mbody").innerHTML = '<div class="frame" data-embed="' + esc(m.embed) + '" data-title="' + esc(m.title) + '"><button class="btn primary load3d" type="button">Load the 3D model</button></div>' +
      '<p class="how">' + esc(m.how) + '</p><p class="credit">' + esc(m.credit) + ' <a href="' + esc(m.url) + '" target="_blank" rel="noopener">Open on Sketchfab</a></p>';
    wireMedia(box);
  }
  function wireMedia(root) {
    root.querySelectorAll(".viewer3d").forEach(function (box) {
      if (box.dataset.wired) return;
      box.dataset.wired = "1";
      box.querySelectorAll(".model-switch button").forEach(function (b) {
        b.addEventListener("click", function () {
          box.querySelectorAll(".model-switch button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          renderModel(box, +b.dataset.m);
        });
      });
      renderModel(box, 0);
    });
    root.querySelectorAll(".load3d").forEach(function (b) {
      if (b.dataset.wired) return; b.dataset.wired = "1";
      b.addEventListener("click", function () {
        var f = b.parentNode; if (!f || !f.dataset) return;
        f.innerHTML = '<iframe title="3D model: ' + esc(f.dataset.title) + '" allow="autoplay; fullscreen; xr-spatial-tracking" allowfullscreen src="https://sketchfab.com/models/' + f.dataset.embed + '/embed?autostart=1&ui_infos=0&ui_ar=0&tracking=0&ui_watermark=0"></iframe>';
      });
    });
    root.querySelectorAll("figure.fig img").forEach(function (img) {
      img.addEventListener("error", function () {
        var cap = img.parentNode.querySelector("figcaption");
        img.replaceWith(Object.assign(document.createElement("p"), { className: "src", textContent: "The picture could not load. It needs an internet connection." }));
        if (cap) cap.style.display = "block";
      });
    });
  }

  /* ---------- site menu: a centered overlay over the blurred page, nested Ouroboros rings behind ---------- */
  var drawer = document.getElementById("drawer"), backdrop = document.getElementById("backdrop"), menuBtn = document.getElementById("menu-btn");
  var ouroSVG = "";
  function ouroMarkup() {
    if (ouroSVG) return ouroSVG;
    var C = 450, R0 = 330, out = "";
    [[1, 24, -90, 0.34, 1], [0.66, 16, -10, 0.44, 2], [0.38, 10, 70, 0.54, 3]].forEach(function (cfg, ri) {
      var r = R0 * cfg[0], hw = cfg[1], st = cfg[2] * Math.PI / 180, ga = cfg[3], sp = Math.PI * 2 - ga, n = 260, o = [], inn = [], ticks = "";
      function wid(t) { return hw * (0.3 + 0.7 * Math.min(1, t * 3)); }
      for (var i = 0; i <= n; i++) { var t = i / n, a = st + t * sp, w = wid(t); o.push([C + Math.cos(a) * (r + w), C + Math.sin(a) * (r + w)]); inn.push([C + Math.cos(a) * (r - w), C + Math.sin(a) * (r - w)]); }
      var d = "M" + o.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + "L" + inn.reverse().map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + "Z";
      for (var f = 4; f < n; f += 3) {
        var tf = f / n, af = st + tf * sp, wf = wid(tf), ex = 5 + (f % 2) * 4;
        [1, -1].forEach(function (sd) {
          ticks += "M" + (C + Math.cos(af) * (r + sd * wf)).toFixed(1) + " " + (C + Math.sin(af) * (r + sd * wf)).toFixed(1) + "L" + (C + Math.cos(af + 0.015) * (r + sd * (wf + ex))).toFixed(1) + " " + (C + Math.sin(af + 0.015) * (r + sd * (wf + ex))).toFixed(1);
        });
      }
      var ah = st + sp, hs = 0.45 + cfg[0] * 0.7, col = ri % 2 ? "var(--alert)" : "var(--accent)", col2 = ri % 2 ? "var(--accent)" : "var(--alert)";
      var head = '<g transform="translate(' + (C + Math.cos(ah) * r).toFixed(1) + " " + (C + Math.sin(ah) * r).toFixed(1) + ") rotate(" + ((ah + Math.PI / 2) * 180 / Math.PI).toFixed(1) + ") scale(" + hs.toFixed(2) + ')">' +
        '<path d="M-26 -18L30 -24L66 -4L30 22L-26 18Z" fill="' + col + '" stroke="var(--bg)" stroke-width="3"/>' +
        '<path d="M8 -6L34 -8L48 0L30 10L8 6Z" fill="var(--bg)" opacity=".8"/><path d="M18 -2L34 -3L40 1L28 5Z" fill="' + col2 + '"/></g>';
      out += '<g class="ouro-r r' + ri + '" style="transform-origin:450px 450px"><path d="' + d + '" fill="' + col + '"/><path d="' + ticks + '" stroke="' + col + '" stroke-width="1.6" fill="none"/>' + head + "</g>";
    });
    ouroSVG = '<svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg" focusable="false">' + out + "</svg>";
    return ouroSVG;
  }
  function smartOpen() { return !!(window.SinaSmart && SinaSmart.available && SinaSmart.available()); } /* Smart practice beta: the entry points show only while the beta is open */
  function mrow(href, label, tag, i, extra) {
    return '<a class="mrow" style="--i:' + i + '" href="' + href + '"' + (extra || "") + '><span class="ml">' + esc(label) + "</span>" + (tag ? '<span class="mtag">' + esc(tag) + "</span>" : "") + "</a>";
  }
  /* the menu is grouped: Study, Together, More (a group with no rows shows no label) */
  function mgroup(label, rows, i) { return rows ? '<p class="mgrp" style="--i:' + i + '">' + esc(label) + "</p>" + rows : ""; }
  function renderDrawer() {
    var i = 0, h = "", g, gi;
    /* phones: the year lives here, since the header has no room for it */
    h += '<button type="button" class="mrow sm m-year" style="--i:0" id="m-year"><span class="ml">' + esc(progName()) + '</span><span class="mtag">Change year</span></button>';
    h += mrow("#/", T("nav.home"), "", i++);
    gi = i++; g = '<button class="mrow" style="--i:' + (i) + '" type="button" data-go="mv-subj" aria-haspopup="true"><span class="ml">Subjects</span></button>'; i++;
    if (window.SinaPlanner && window.SinaLabs && SinaLabs.on("planner")) g += mrow("#/planner", "Exam planner", "", i++);
    g += mrow("#/prep", "Exam preparation", "", i++);
    g += mrow("#/mocks", "Mock exams", "New", i++);
    if (progMidterms().length) g += mrow("#/midterm", "Upcoming midterms", "", i++);
    var practiceSubs = progSubjects().filter(function (sb) { return practiceCount(sb).lec || practiceCount(sb).papers; });
    if (practiceSubs.length) g += mrow("#/practice", "Practice questions", "", i++);
    g += mrow("#/papers", T("nav.papers"), "", i++);
    if ((S.vbank || []).some(function (c) { return inProgram(c.lecs[0]); })) g += mrow("#/casebank", "Case bank", "", i++);
    if (wlOn()) g += mrow("#/clinidle", "Clinidle", wlCase(wlDay()) ? "Today" : "", i++);
    if (wlOn()) g += mrow("#/clinidle/run", "Long shift", "", i++);
    if (smartOpen()) g += mrow("#/smart/enable/sina-smart-beta", "Smart practice", "Beta", i++);
    h += mgroup("Study", g, gi);
    /* My work: the pages a student keeps coming back to. They used to be reachable only through a Home tile,
       and the tiles only appear when they have something in them, so a student with no mistakes yet had no way
       to reach their progress at all. */
    gi = i++; g = "";
    var dueN = allDue(), mkN = mistakeList().length, svN = savedList().length;
    g += mrow("#/cards", "Flashcards", dueN ? String(dueN) : "", i++);   /* the badge still counts what is due; the queue itself is one tap further in */
    g += mrow("#/mistakes", "Redo my mistakes", mkN ? String(mkN) : "", i++);
    g += mrow("#/saved", "Saved questions", svN ? String(svN) : "", i++);
    if (wrShown()) g += mrow("#/wrapped", "Sina Wrapped", "", i++);
    g += mrow("#/weak", "Weak spots", "", i++);
    g += mrow("#/progress", "My progress", "", i++);
    h += mgroup("My work", g, gi);
    gi = i++; g = "";
    if (window.SinaFriends && SinaFriends.on()) g += mrow("#/friends", "Friends", SinaFriends.badge() ? "New" : "", i++);
    if (window.SinaChat && SinaChat.configured()) { var oc = (SinaChat.counts() || {}).all || 0; g += mrow("#/chat", "Chat", oc ? oc + " online" : "", i++); }
    h += mgroup("Together", g, gi);
    gi = i++; g = mrow("#/apps", T("nav.apps"), "", i++);
    if (S.usmle) g += mrow("#/usmle", "USMLE prep", "", i++);
    g += mrow("#/account", (window.SinaSync && SinaSync.acc && SinaSync.acc()) ? "My account" : "Create an account", "", i++);
    g += mrow("#/updates", T("nav.updates"), newBadge() ? "New" : "", i++);
    h += mgroup("More", g, gi);
    var subj = '<button class="mback" type="button" data-go="mv-main">← Back</button>', j = 0;
    progSemesters().forEach(function (sem) {
      subj += '<p class="msem">' + esc(T("home.semester", { n: sem.replace(/^S/, "") })) + "</p>";
      progSubjects().filter(function (x) { return x.semester === sem; }).forEach(function (sb) {
        if (!sb.groups) subj += '<span class="mrow sm soon" aria-disabled="true"><span class="ml">' + esc(sb.name) + '</span><span class="mtag">' + (sb.status === "later" ? "After S3 exams" : sb.status === "next" ? "Up next" : "Planned") + "</span></span>";
        else subj += '<a class="mrow sm" href="#/subject/' + sb.id + '"><span class="ml">' + esc(sb.name) + "</span></a>";
      });
    });
    drawer.innerHTML = '<div class="ouro" aria-hidden="true">' + ouroMarkup() + '</div><div class="mstack"><div class="mview cur" id="mv-main">' + h + '</div><div class="mview" id="mv-subj">' + subj + '</div></div><p class="mhint" aria-hidden="true">Esc to close</p>';
    drawer.scrollTop = 0;
    drawer.querySelectorAll("a.mrow").forEach(function (a) { a.addEventListener("click", closeDrawer); });
    drawer.querySelectorAll("[data-go]").forEach(function (b) {
      b.addEventListener("click", function () {
        drawer.querySelectorAll(".mview").forEach(function (v) { v.classList.toggle("cur", v.id === b.getAttribute("data-go")); });
        var f = drawer.querySelector(".mview.cur .mrow:not(.soon), .mview.cur .mback"); if (f) f.focus({ preventScroll: true });
        tabSync();
      });
    });
  }
  function isOpen() { return drawer.classList.contains("is-open"); }
  function showDrawer(on, withBackdrop) {
    drawer.classList.toggle("is-open", on);
    drawer.setAttribute("aria-hidden", String(!on));
    document.body.classList.toggle("menu-open", on);
  }
  function openDrawer() {
    renderDrawer();
    showDrawer(true, true);
    var my = document.getElementById("m-year"); if (my) my.onclick = function () { closeDrawer(); tabSync(); yearChooser(); };
    document.body.classList.add("noscroll");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
    var f = drawer.querySelector(".mrow"); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 60);
  }
  function closeDrawer() {
    if (!isOpen()) return;
    showDrawer(false, false);
    document.body.classList.remove("noscroll");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    tabSync();
  }
  /* ---------- phones: bottom tab bar (Home, Subjects, Practice, Friends, More) ---------- */
  var tabbar = document.getElementById("tabbar");
  function tabSync() {
    if (!tabbar) return;
    var h = location.hash, on = isOpen() ? (drawer.querySelector("#mv-subj.cur") ? "subj" : "more")
      : /^#\/?$/.test(h) || !h ? "home" : /^#\/(subject|lecture|find)\//.test(h) ? "subj" : /^#\/(practice|papers|paper|mistakes|saved|weak|review|progress|midterm|resume)\b/.test(h) ? "prac" : /^#\/prep\b/.test(h) ? "prep" : "";
    tabbar.querySelectorAll(".tb").forEach(function (b) { if (b.dataset.t === on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); });
    var fd = tabbar.querySelector('[data-t="fr"] .ndot'); if (fd) fd.hidden = !(window.SinaFriends && SinaFriends.badge && SinaFriends.badge());
    var md = tabbar.querySelector('[data-t="more"] .ndot'); if (md) md.hidden = !newBadge();
    document.body.classList.toggle("no-tabbar", /^#\/chat\b/.test(h));   /* the chat keeps its message box at the bottom */
  }
  window.SinaTabs = { sync: tabSync };
  if (tabbar) {
    tabbar.querySelector('[data-t="more"]').addEventListener("click", function () { if (isOpen() && !drawer.querySelector("#mv-subj.cur")) closeDrawer(); else { openDrawer(); } tabSync(); });
    tabbar.querySelector('[data-t="subj"]').addEventListener("click", function () {
      if (isOpen() && drawer.querySelector("#mv-subj.cur")) { closeDrawer(); tabSync(); return; }
      if (!isOpen()) openDrawer();
      var g = drawer.querySelector('[data-go="mv-subj"]'); if (g) g.click(); tabSync();
    });
    tabbar.addEventListener("click", function (e) { var a = e.target.closest("a.tb"); if (a && isOpen()) closeDrawer(); });
    window.addEventListener("hashchange", tabSync);
    /* hide the bar while typing, so it never sits on top of the keyboard */
    document.addEventListener("focusin", function (e) { if (e.target.matches && e.target.matches("input:not([type=checkbox]):not([type=radio]), textarea, select")) document.body.classList.add("kb-open"); });
    document.addEventListener("focusout", function () { setTimeout(function () { var a = document.activeElement; if (!(a && a.matches && a.matches("input:not([type=checkbox]):not([type=radio]), textarea, select"))) document.body.classList.remove("kb-open"); }, 50); });
  }
  /* kept for the code that still calls it: the menu is always an overlay */
  function applyLayout() { document.body.classList.remove("pinned"); }
  menuBtn.addEventListener("click", function () { if (isOpen()) { closeDrawer(); menuBtn.focus({ preventScroll: true }); } else openDrawer(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (isOpen()) { closeDrawer(); menuBtn.focus({ preventScroll: true }); } hideSearch(); }
    if (e.key === "Tab" && isOpen()) {
      var els = [menuBtn].concat([].slice.call(drawer.querySelectorAll(".mview.cur .mrow:not(.soon), .mview.cur .mback")));
      var k = els.indexOf(document.activeElement);
      if (e.shiftKey && k <= 0) { e.preventDefault(); els[els.length - 1].focus(); }
      else if (!e.shiftKey && k === els.length - 1) { e.preventDefault(); els[0].focus(); }
    }
  });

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
        out.push({ kind: "Flashcard", deep: 1, title: cardPlain(c.front), sub: it.title, href: "#/find/c/" + it.id + "/" + encodeURIComponent(c.id), hay: cardPlain(c.front + " " + (c.back || "")) });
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
  function fold(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/ae/g, "e").replace(/oe/g, "e").replace(/our\b/g, "or"); }
  /* French words students type, turned into the English used on the site (hand-made list, longest phrases first) */
  var FR_EN = [["nerfs craniens", "cranial nerves"], ["nerf cranien", "cranial nerve"], ["tronc cerebral", "brainstem"], ["moelle epiniere", "spinal cord"], ["liquide cephalo-rachidien", "csf"], ["liquide cephalorachidien", "csf"],
    ["sinus paranasaux", "paranasal sinuses"], ["cavite buccale", "oral cavity"], ["fosses nasales", "nasal cavity"], ["globe oculaire", "eyeball"], ["voies descendantes", "descending tracts"], ["voies ascendantes", "ascending tracts"],
    ["glande thyroide", "thyroid"], ["insuffisance cardiaque", "heart failure"], ["insuffisance renale", "kidney injury"], ["arret cardiaque", "cardiac arrest"], ["equilibre acido-basique", "acid-base"], ["equilibre acido basique", "acid-base"],
    ["filtration glomerulaire", "glomerular filtration"], ["douleur thoracique", "chest pain"], ["hemorragie digestive", "gastrointestinal bleeding"], ["premiers secours", "first aid"], ["histoire de la medecine", "history of medicine"],
    ["cervelet", "cerebellum"], ["cerveau", "cerebrum"], ["diencephale", "diencephalon"], ["ventricules", "ventricles"], ["oreille", "ear"], ["larynx", "larynx"], ["pharynx", "pharynx"], ["orbite", "orbit"], ["paupiere", "eyelid"],
    ["muscles oculaires", "ocular muscles"], ["crane", "skull"], ["visage", "face"], ["langue", "tongue"], ["palais", "palate"], ["nerf", "nerve"], ["nerfs", "nerves"], ["artere", "artery"], ["arteres", "arteries"], ["veine", "vein"],
    ["muscle", "muscle"], ["os", "bone"], ["rein", "kidney"], ["reins", "kidneys"], ["coeur", "heart"], ["poumon", "lung"], ["poumons", "lungs"], ["foie", "liver"], ["estomac", "stomach"], ["intestin", "intestine"],
    ["vision", "vision"], ["audition", "hearing"], ["gout", "taste"], ["odorat", "olfaction"], ["olfaction", "olfaction"], ["douleur", "pain"], ["sommeil", "sleep"], ["reflexe", "reflex"], ["reflexes", "reflexes"],
    ["ictere", "jaundice"], ["ascite", "ascites"], ["diarrhee", "diarrhoea"], ["vomissements", "vomiting"], ["constipation", "constipation"], ["dysphagie", "dysphagia"], ["hepatomegalie", "hepatomegaly"], ["dyspnee", "dyspnoea"],
    ["toux", "cough"], ["angine de poitrine", "angina"], ["arythmie", "arrhythmia"], ["diabete", "diabetes"], ["surrenale", "adrenal"], ["hypophyse", "pituitary"], ["parathyroide", "parathyroid"], ["fer", "iron"], ["calcium", "calcium"],
    ["choc", "shock"], ["brulure", "burn"], ["brulures", "burns"], ["saignement", "bleeding"], ["hemorragie", "bleeding"], ["etouffement", "choking"]];
  function frToEn(q) {
    var f = " " + fold(q).replace(/\s+/g, " ").trim() + " ", hit = false;
    FR_EN.forEach(function (p) { var k = " " + fold(p[0]) + " "; if (f.indexOf(k) > -1) { f = f.split(k).join(" " + p[1] + " "); hit = true; } });
    return hit ? f.trim() : null;
  }
  function searchHits(q, noFr) {
    var raw = String(q || "").toLowerCase();
    var en = noFr ? null : frToEn(q);
    if (en && en !== fold(q).replace(/\s+/g, " ").trim()) { var hits0 = searchHits(en, true); if (hits0.length) { hits0.q = raw; hits0.fr = en; return hits0; } }
    q = fold(q);
    if (!IDX) { IDX = searchIndex(); IDX.forEach(function (r) { r.ft = fold(r.title); r.fh = fold(r.hay); }); }
    var words = q.split(/\s+/), scored = [], deepN = { Question: 0, Flashcard: 0 };
    var rx = words.map(function (w) { return new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![0-9])", "i"); });
    var rs = words.map(function (w) { return new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"); });
    IDX.forEach(function (r) {
      if (r.deep) {
        if (!rx.every(function (x) { return x.test(r.fh); })) return;
        scored.push({ r: r, score: 3 + (rx.every(function (x) { return x.test(r.ft); }) ? 0 : 0.5) + (r.kind === "Flashcard" ? 0.2 : 0) });
        return;
      }
      var title = r.ft, hay = r.fh;
      /* words match from their start ("cranial" finds "cranial nerves", not "intracranial") */
      var inTitle = rs.every(function (x) { return x.test(title); });
      var inAll = rs.every(function (x) { return x.test(hay); });
      var anyTitle = rs.some(function (x) { return x.test(title); });
      if (!inTitle && !inAll && !anyTitle) return;
      var score = inTitle ? 0 : anyTitle ? 1 : 2;
      /* whole words first: "cranial nerves" should find the cranial nerves before "intracranial pressure" */
      if (rx.every(function (x) { return x.test(title); })) score -= 0.75; else if (rx.every(function (x) { return x.test(hay); })) score -= 0.25;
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
    var hs = searchHits(q);
    sRes.innerHTML = (hs.fr ? '<p class="sgrp">Results for \u201c' + esc(hs.fr) + '\u201d</p>' : "") + hitsHTML(hs);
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

  /* ---------- generic labelled figure (schematic, drawn for this site) ---------- */
  function figArrow(a) {
    var sx = a.t[0] + a.d[0], sy = a.t[1] + a.d[1];
    var dx = a.t[0] - sx, dy = a.t[1] - sy, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len, uy = dy / len, gap = a.gap || 10;
    var ex = a.t[0] - ux * gap, ey = a.t[1] - uy * gap;
    var px = -uy, py = ux, hl = 13, hw = 6.5;
    var bx = ex - ux * hl, by = ey - uy * hl;
    return '<path class="arrow-halo" d="M ' + sx + " " + sy + " L " + bx + " " + by + '"/><path class="arrow-line" d="M ' + sx + " " + sy + " L " + bx + " " + by + '"/><polygon class="arrow-head" points="' + ex + "," + ey + " " + (bx + px * hw) + "," + (by + py * hw) + " " + (bx - px * hw) + "," + (by - py * hw) + '"/>';
  }
  /* wide box diagrams scroll sideways on phones: bring the target box into view */
  function centerTarget(root) {
    (root || document).querySelectorAll(".diagram-box").forEach(function (b) {
      var t = b.querySelector(".fpart.hl"); if (!t || b.scrollWidth <= b.clientWidth) return;
      var br = b.getBoundingClientRect(), tr = t.getBoundingClientRect();
      b.scrollLeft += (tr.left + tr.width / 2) - (br.left + br.width / 2);
    });    (root || document).querySelectorAll(".occ-scroll").forEach(function (b) {
      var t = b.querySelector(".otile.q"); if (!t || b.scrollWidth <= b.clientWidth) return;
      requestAnimationFrame(function () { var br = b.getBoundingClientRect(), tr = t.getBoundingClientRect(); b.scrollLeft += (tr.left + tr.width / 2) - (br.left + br.width / 2); });
    });
  }
  /* real anatomy pictures (js/data/photos.js): arrow on the structure for questions, numbered markers for the Visual tab */
  function photoFor(lid, target) { var ph = S.photos && S.photos[lid]; return ph && (!target || ph.pts[target]) ? ph : null; }
  function photoQ(lid, target) {
    var ph = photoFor(lid, target); if (!ph) return "";
    var p = ph.pts[target], X = p[0] * ph.w / 100, Y = p[1] * ph.h / 100, cx = ph.w / 2, cy = ph.h / 2;
    var dx = X - cx, dy = Y - cy, L = Math.sqrt(dx * dx + dy * dy) || 1, len = Math.max(ph.w, ph.h) * 0.13;
    var ux = L > 5 ? dx / L : -0.7, uy = L > 5 ? dy / L : -0.7;
    var tx = X + ux * len, ty = Y + uy * len;
    if (tx < 8 || tx > ph.w - 8 || ty < 8 || ty > ph.h - 8) { ux = -ux; uy = -uy; tx = X + ux * len; ty = Y + uy * len; }
    var gap = Math.max(ph.w, ph.h) * 0.012, hx = X + ux * gap, hy = Y + uy * gap, sw = Math.max(ph.w, ph.h) / 180;
    var hl = sw * 4.2, hw = sw * 2.6, bx = hx + ux * hl, by = hy + uy * hl, px = -uy, py = ux;
    var head = hx + "," + hy + " " + (bx + px * hw) + "," + (by + py * hw) + " " + (bx - px * hw) + "," + (by - py * hw);
    var arrow = '<line x1="' + tx + '" y1="' + ty + '" x2="' + bx + '" y2="' + by + '" class="pa-o" stroke-width="' + sw * 2.4 + '"/><polygon points="' + head + '" class="pa-o" stroke-width="' + sw * 1.4 + '"/>' +
      '<line x1="' + tx + '" y1="' + ty + '" x2="' + bx + '" y2="' + by + '" class="pa" stroke-width="' + sw + '"/><polygon points="' + head + '" class="pa-f"/>';
    return '<figure class="photo-q"><div class="photo-wrap"><img src="' + esc(ph.src) + '" alt="Anatomy picture with an arrow" width="' + ph.w + '" height="' + ph.h + '"><svg viewBox="0 0 ' + ph.w + " " + ph.h + '" aria-hidden="true">' + arrow + "</svg></div><figcaption>" + esc(ph.credit) + "</figcaption></figure>";
  }
  function photoLabelled(lid, fig) {
    var ph = photoFor(lid); if (!ph) return "";
    var ids = Object.keys(fig.parts).filter(function (id) { return ph.pts[id]; }), r = Math.max(ph.w, ph.h) / 60;
    var marks = ids.map(function (id, n) { var p = ph.pts[id], X = p[0] * ph.w / 100, Y = p[1] * ph.h / 100;
      return '<circle cx="' + X + '" cy="' + Y + '" r="' + r + '" class="pm"/><text x="' + X + '" y="' + (Y + r * 0.42) + '" font-size="' + r * 1.25 + '" class="pmt">' + (n + 1) + "</text>"; }).join("");
    return '<figure class="photo-q"><div class="photo-wrap"><img src="' + esc(ph.src) + '" alt="Labelled anatomy picture" width="' + ph.w + '" height="' + ph.h + '"><svg viewBox="0 0 ' + ph.w + " " + ph.h + '" aria-hidden="true">' + marks + "</svg></div><figcaption>" + esc(ph.credit) + "</figcaption></figure>" +
      '<ol class="photo-legend">' + ids.map(function (id) { return "<li>" + esc([].concat(fig.parts[id].label || id).join(" ")) + "</li>"; }).join("") + "</ol>";
  }
  function isBoxFig(fig) { var ks = Object.keys(fig.parts || {}); return ks.length > 0 && ks.every(function (id) { return /^\s*<rect/.test(fig.parts[id].shape || ""); }); }
  function figQText(q, fig) { if (q.chart && q.chart.ask) return q.chart.ask; return q.target && fig && isBoxFig(fig) && /at the arrow\?$/.test(q.q) ? "Which element belongs in the box marked \u201c?\u201d?" : String(q.q).replace(/\s*\(choose all\)\s*$/i, ""); }
  function normLbl(x) { return String(Array.isArray(x) ? x.join(" ") : x || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  /* word stems (first 4 letters) of a label or option, without small words */
  function lblStems(x) { return normLbl(x).split(" ").filter(function (w) { return w.length > 2 && ["the", "and", "for", "from", "with", "into", "its"].indexOf(w) < 0; }).map(function (w) { return w.slice(0, 4); }); }
  /* does this box's label carry at least half the words of any answer option? */
  function lblMatchesOpt(label, optStems) {
    var ls = lblStems(label); if (!ls.length) return false;
    return optStems.some(function (os) { if (!os.length) return false; var hit = os.filter(function (w) { return ls.indexOf(w) > -1; }).length; return hit / os.length >= 0.5; });
  }
  function figureSVG(fig, cfg) {
    cfg = cfg || {};
    var quiz = cfg.mode === "quiz", uid = cfg.uid || "f";
    /* box diagrams (flowcharts, timelines): in a quiz, show every label except the target, which shows "?" */
    var boxes = quiz && isBoxFig(fig);
    var optStems = (cfg.options || []).map(lblStems);
    var out = '<svg class="fig-svg' + (quiz ? " quiz" : "") + (isBoxFig(fig) ? " boxfig" : "") + '" viewBox="' + fig.viewBox + '" role="img" aria-label="' + esc(fig.alt || "Schematic diagram") + '">';
    out += fig.base || "";
    Object.keys(fig.parts).forEach(function (id) {
      var pt = fig.parts[id];
      var on = quiz && cfg.target === id;
      out += '<g class="fpart' + (on ? " hl" : "") + '" data-id="' + id + '">' + (pt.shape || "") + "</g>";
    });
    if (!quiz || boxes) {
      Object.keys(fig.parts).forEach(function (id) {
        var pt = fig.parts[id];
        if (boxes && id === cfg.target) { out += '<text class="flbl qmark" x="' + pt.lx + '" y="' + (pt.ly + (Array.isArray(pt.label) && pt.label.length > 1 ? 8 : 0)) + '" text-anchor="' + (pt.anchor || "middle") + '">?</text>'; return; }
        /* a box whose label is one of the answer options is blanked too, or the one missing label would give the answer away */
        if (boxes && lblMatchesOpt(pt.label, optStems)) { out += '<text class="flbl qmark dim" x="' + pt.lx + '" y="' + (pt.ly + (Array.isArray(pt.label) && pt.label.length > 1 ? 8 : 0)) + '" text-anchor="' + (pt.anchor || "middle") + '">…</text>'; return; }
        if (!pt.label) return;
        if (pt.lead) out += '<path class="guide" d="M ' + pt.lead.map(function (q) { return q[0] + " " + q[1]; }).join(" L ") + '"/>';
        (Array.isArray(pt.label) ? pt.label : [pt.label]).forEach(function (line, i) {
          out += '<text class="flbl" x="' + pt.lx + '" y="' + (pt.ly + i * 16) + '" text-anchor="' + (pt.anchor || "middle") + '">' + esc(line) + "</text>";
        });
      });
    }
    if (quiz && !boxes) {
      ((fig.arrows && fig.arrows[cfg.target]) || []).forEach(function (a) { out += figArrow(a); });
    }
    return out + "</svg>";
  }

  /* ---------- views ---------- */
  var lastView = { hash: null, title: null };
  function setView(html, title) {
    /* the same page drawn again (a toggle, a tick box, a filter): keep the scroll position and the focused control,
       no page-in animation, so picking an option does not flash the page back to the top */
    var same = lastView.hash === location.hash && lastView.title === title && app.firstChild;
    lastView = { hash: location.hash, title: title };
    if (same) {
      var y = window.scrollY, ae = document.activeElement, sel = null;
      if (ae && ae !== document.body && app.contains(ae)) {
        if (ae.id) sel = "#" + CSS.escape(ae.id);
        else if (ae.dataset && ae.dataset.v != null && ae.parentNode && ae.parentNode.dataset && ae.parentNode.dataset.k) sel = '[data-k="' + ae.parentNode.dataset.k + '"] [data-v="' + ae.dataset.v + '"]';
        else if (ae.value && ae.type === "checkbox") sel = 'input[type="checkbox"][value="' + CSS.escape(ae.value) + '"]';
        else if (ae.tagName === "BUTTON" && ae.dataset && Object.keys(ae.dataset).length) sel = "button" + Object.keys(ae.dataset).map(function (k) { return "[data-" + k.replace(/[A-Z]/g, function (c) { return "-" + c.toLowerCase(); }) + '="' + CSS.escape(ae.dataset[k]) + '"]'; }).join("");   /* a tick chip such as a block or a source */
      }
      app.classList.remove("page-in");   /* otherwise every redrawn part replays the page entrance and the page jumps */
      app.innerHTML = html;
      document.title = (title ? title + " | " : "") + "Sina";
      window.scrollTo(0, y);
      var f = sel && app.querySelector(sel); if (f) f.focus({ preventScroll: true });
      return;
    }
    app.innerHTML = html;
    app.classList.remove("page-in"); void app.offsetWidth; app.classList.add("page-in");
    document.title = (title ? title + " | " : "") + "Sina";
    window.scrollTo(0, 0);
    var h = app.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  function appsHTML() {
    var list = S.usefulApps || []; if (!list.length) return "";
    return '<ul class="apps-grid">' + list.map(function (a) {
      var mono = esc(a.name.charAt(0));
      return '<li class="app-card"><div class="app-top"><span class="app-icon" aria-hidden="true"><span class="mono">' + mono + '</span>' +
        (a.domain ? '<img alt="" loading="lazy" src="https://www.google.com/s2/favicons?domain=' + esc(a.domain) + '&sz=64" data-fail="remove">' : "") + "</span>" +
        '<span class="app-head"><span class="app-name">' + esc(a.name) + '</span><span class="app-kind">' + esc(a.kind || "") + "</span></span></div>" +
        '<p class="app-desc">' + esc(a.desc) + "</p>" +
        '<div class="app-plat">' + (a.platforms || []).map(function (p) { return '<span class="chip">' + esc(p) + "</span>"; }).join("") + "</div>" +
        '<div class="app-actions">' + a.links.map(function (l, n) { return '<a class="btn' + (n === 0 ? " primary" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div></li>";
    }).join("") + "</ul>";
  }
  function appsView() {
    setView('<div class="wrap wide"><p class="crumbs"><a href="#/">Home</a> / Useful apps</p><h1>Useful apps and resources</h1><p class="meta">Apps and websites recommended for medical students. They open in a new tab.</p>' + appsHTML() + "</div>", "Useful apps");
  }

  /* ---------- USMLE prep ---------- */
  function usmleView() {
    var U = S.usmle || { sections: [] };
    var COST = { "Free": "free", "Free trial": "trial", "Paid": "paid" };
    var html = '<div class="wrap wide"><p class="crumbs"><a href="#/">Home</a> / USMLE prep</p><h1>USMLE Step 1 prep</h1>' +
      '<p class="lede">Resources for students preparing for the USMLE Step 1 alongside the medical school curriculum. Start with the free ones; the paid ones are listed so you know what people mean when they mention them.</p>';
    html += '<div class="usmle-drive usmle-ak"><div><h2>AnKing Step 1</h2><p>All AnKing Step 1 flashcards as MCQs or Anki flashcards, with pictures.<br>Needs password.</p></div><a class="btn primary" href="#/anking">Open</a></div>';
    if (U.drive) html += '<div class="usmle-drive"><div><h2>Shared PDF folder</h2><p>High-yield PDFs and documents collected for the promo, all in one Google Drive folder. New files are added regularly.</p></div><a class="btn primary" href="' + esc(U.drive) + '" target="_blank" rel="noopener">Open the Drive folder</a></div>';
    U.sections.forEach(function (sec) {
      html += "<h2>" + esc(sec.title) + '</h2><ul class="apps-grid">' + sec.items.map(function (a) {
        return '<li class="app-card"><div class="app-top"><span class="app-icon" aria-hidden="true"><span class="mono">' + esc(a.name.charAt(0)) + '</span>' +
          (a.domain ? '<img alt="" loading="lazy" src="https://www.google.com/s2/favicons?domain=' + esc(a.domain) + '&sz=64" data-fail="remove">' : "") + "</span>" +
          '<span class="app-head"><span class="app-name">' + esc(a.name) + '</span><span class="app-kind">' + esc(a.kind || "") + "</span></span></div>" +
          '<div class="app-plat"><span class="chip cost-' + (COST[a.cost] || "paid") + '">' + esc(a.cost) + "</span></div>" +
          '<p class="app-desc">' + esc(a.desc) + "</p>" +
          '<div class="app-actions">' + a.links.map(function (l, n) { return '<a class="btn' + (n === 0 ? " primary" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div></li>";
      }).join("") + "</ul>";
    });
    html += '<p class="src" style="margin-top:1.6rem">Links open the official sites in a new tab. Suggestions for this page are welcome through the feedback form.</p>';
    setView(html + "</div>", "USMLE prep");
  }

  /* ---------- flashcard scheduling (FSRS, js/fsrs.js from src/fsrs.ts), shared by AnKing, lecture flashcards and misconception reviews ----------
     entry = [due day, interval in days (0 = still learning), 250, lapses, fsrs state]; entries saved before FSRS are converted on their next review */
  function srsNext(e, g) { return window.SinaFSRS.next(e, g, Date.now()); }
  function rateHTML(e) {
    var pv = window.SinaFSRS.preview(e, Date.now());   /* the real time each button gives, like Anki: <1m, <6m, <10m, 8d */
    return '<div class="fc-rate" role="group" aria-label="How well did you know it?">' + [[1, "Again", "r1"], [2, "Hard", "r2"], [3, "Good", "r3"], [4, "Easy", "r4"]].map(function (b) {
      return '<button type="button" class="btn ' + b[2] + '" data-g="' + b[0] + '"><span>' + b[1] + "</span><small>" + window.SinaFSRS.label(pv[b[0] - 1]) + "</small></button>";
    }).join("") + "</div>";
  }
  function akLog(k) { var l = store.get("sina:aklog", {}), d = dayNo(); l[d] = l[d] || [0, 0]; l[d][k]++; var ks = Object.keys(l); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(function (x) { delete l[x]; }); store.set("sina:aklog", l); }
  function fcLog() { var l = store.get("sina:fclog", {}), d = dayNo(); l[d] = (l[d] || 0) + 1; var ks = Object.keys(l); if (ks.length > 400) ks.sort().slice(0, ks.length - 400).forEach(function (x) { delete l[x]; }); store.set("sina:fclog", l); }
  /* Anki-style review heatmap: the last year, one square per day, darker = more reviews */
  function heatHTML(cnt, what, due) {
    var d = dayNo(), start = d - 364, MS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    start -= (new Date(start * 864e5).getUTCDay() + 6) % 7;
    var mx = 0, tot = 0, act = 0, first = null, best = 0, run = 0;
    for (var x = start; x <= d; x++) { var v = cnt[x] || 0; if (v > mx) mx = v; tot += v; if (v) { act++; if (first === null) first = x; run++; if (run > best) best = run; } else run = 0; }
    var cur = 0; for (var y = d; cnt[y]; y--) cur++; if (!cur) for (var z = d - 1; cnt[z]; z--) cur++;
    var cols = "", months = "";
    for (var c = start, ci = 0; c <= d; c += 7, ci++) {
      var col = "";
      for (var k = 0; k < 7; k++) {
        var day = c + k;
        if (day === d + 1 && due) { var td = new Date(day * 864e5), nd = due(day); col += '<i class="hm-fut" data-h="Tomorrow, ' + td.getUTCDate() + " " + MS[td.getUTCMonth()] + ": " + nd + " due" + '" title="Tomorrow: ' + nd + ' due"></i>'; continue; }
        if (day > d) { col += '<i class="hm-x"></i>'; continue; }
        var n = cnt[day] || 0, lv = n ? Math.min(4, Math.ceil(n / Math.max(mx, 1) * 4)) : 0, dt = new Date(day * 864e5);
        col += '<i class="hm-' + lv + (day === d ? " hm-today" : "") + '" data-h="' + (day === d ? "Today: " + n + " " + what + " studied" + (due ? " · " + due(d + 1) + " due tomorrow" : "") : dt.getUTCDate() + " " + MS[dt.getUTCMonth()] + " " + dt.getUTCFullYear() + ": " + n + " " + what) + '" title="' + dt.getUTCDate() + " " + MS[dt.getUTCMonth()] + ": " + n + '"></i>';
      }
      var m0 = new Date(c * 864e5), m6 = new Date(Math.min(c + 6, d) * 864e5);
      months += "<span>" + (ci === 0 || m6.getUTCMonth() !== m0.getUTCMonth() || m0.getUTCDate() === 1 ? MS[m6.getUTCMonth()] : "") + "</span>";
      cols += '<div class="hm-col">' + col + "</div>";
    }
    var span = first === null ? 0 : d - first + 1;
    return '<div class="hm"><div class="hm-scroll"><div class="hm-months">' + months + '</div><div class="hm-grid">' + cols + "</div></div>" +
      '<p class="hm-tip" aria-live="polite">' + (due && (tot || due(d + 1)) ? "Today: " + (cnt[d] || 0) + " " + what + " studied · " + due(d + 1) + " due tomorrow" : tot ? "Tap a day to see its count." : "Each square is a day. It fills in as you study.") + "</p>" +
      '<div class="hm-stats"><div><b>' + (act ? Math.round(tot / act) : 0) + '</b><span>daily average</span></div><div><b>' + (span ? Math.round(act / span * 100) : 0) + '%</b><span>days studied</span></div><div><b>' + best + '</b><span>longest flashcard streak</span></div><div><b>' + cur + '</b><span>current flashcard streak</span></div></div>' +
      '<div class="hm-key" aria-hidden="true">Less <i class="hm-0"></i><i class="hm-1"></i><i class="hm-2"></i><i class="hm-3"></i><i class="hm-4"></i> More</div></div>';
  }
  function heatWire(root) {
    root.querySelectorAll(".hm").forEach(function (h) {
      var sc = h.querySelector(".hm-scroll"), tip = h.querySelector(".hm-tip"); sc.scrollLeft = sc.scrollWidth;
      var g = h.querySelector(".hm-grid"), base = tip.textContent, pick = null;
      g.addEventListener("click", function (e) { var c = e.target.closest("[data-h]"); if (!c) return; h.querySelectorAll(".hm-sel").forEach(function (x) { x.classList.remove("hm-sel"); }); c.classList.add("hm-sel"); pick = c.dataset.h; tip.textContent = pick; });
      /* mouse: the line under the grid follows the pointer, and goes back when it leaves */
      g.addEventListener("mouseover", function (e) { var c = e.target.closest("[data-h]"); if (c) tip.textContent = c.dataset.h; });
      g.addEventListener("mouseleave", function () { tip.textContent = pick || base; });
    });
  }
  function akDue(day) { var a = store.get("sina:aksrs", {}), n = 0; if (day == null) day = dayNo(); Object.keys(a).forEach(function (f) { var m = a[f]; for (var k in m) if (m[k][0] <= day) n++; }); return n; }
  /* a saved card that no longer exists (card set replaced) is not counted as due; lectures not loaded yet are trusted */
  function fcLive(k) { var i = k.indexOf("|"), L = S.lectures[k.slice(0, i)], id = k.slice(i + 1); return !L || L._stub || !L.cards || L.cards.some(function (c) { return c && c.id === id; }) || (/^my-/.test(id) && myCards(L.id).some(function (c) { return c.id === id; })); }
  /* Anki-style suspend. One map of "lectureId|cardId" keys; a lecture switch just sets or clears every key
     for that lecture, so a student who turns one card off costs one entry rather than a list per lecture. */
  function fcOffMap() { return store.get("sina:fcoff", {}); }
  function fcOff(k) { return !!fcOffMap()[k]; }
  function fcCardsOf(lid) { var L = S.lectures[lid]; return (L && L.cards ? L.cards : []).concat(myCards(lid)); }
  function fcSetCard(lid, cid, off) {
    var m = fcOffMap(), k = lid + "|" + cid;
    if (off) m[k] = 1; else delete m[k];
    store.set("sina:fcoff", m);
  }
  function fcSetLecture(lid, off) {
    var m = fcOffMap();
    fcCardsOf(lid).forEach(function (c) { var k = lid + "|" + c.id; if (off) m[k] = 1; else delete m[k]; });
    store.set("sina:fcoff", m);
  }
  function fcLecOff(lid) {   /* a lecture counts as off only when every one of its cards is */
    var cs = fcCardsOf(lid); if (!cs.length) return false;
    var m = fcOffMap();
    return cs.every(function (c) { return m[lid + "|" + c.id]; });
  }
  function fcOffCount(lid) { var m = fcOffMap(); return fcCardsOf(lid).filter(function (c) { return m[lid + "|" + c.id]; }).length; }
  function fcDue(day) { var a = store.get("sina:fcsrs", {}), n = 0; if (day == null) day = dayNo(); for (var k in a) if (a[k][0] <= day && inProgram(k.split("|")[0]) && fcLive(k) && !fcOff(k)) n++; return n; }
  function allDue(day) { return dueList(day).length + akDue(day) + fcDue(day); }
  var remT; function remindSoon() { clearTimeout(remT); remT = setTimeout(remindSync, 4000); }
  /* keyboard for the card on screen: space or Enter flips, 1-4 rates */
  var FCK = null;
  /* quiz keys on a laptop: A to H (or 1 to 8) pick an option, up and down arrows move between options and Space ticks,
     left and right arrows change question, Enter checks or goes on, S saves the question.
     Only on the question screens, never while typing, in a dialog, or on the one-page exam screen. */
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (document.querySelector(".rdlg, .coach, #year-chooser, .yc-backdrop, #drawer.is-open") || document.querySelector("#app .evb")) return;
    var opts = [].slice.call(document.querySelectorAll("#app .opt:not(.static)")).filter(function (o) { return !o.closest(".follow") && o.offsetParent; });
    if (!opts.length && !document.querySelector("#app #qnext, #app #xn, #app #fwd, #app #prev")) return;
    /* arrows: up and down move between the options (Space ticks the highlighted one), left and right go to the previous or next question */
    if (/^Arrow(Up|Down|Left|Right)$/.test(e.key) && !(e.target.closest && e.target.closest(".sl-car, .qgrid, .gal, [role=tablist], [role=listbox]"))) {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        if (!opts.length) return;
        var at = opts.indexOf(document.activeElement), to = at < 0 ? (e.key === "ArrowDown" ? 0 : opts.length - 1) : Math.max(0, Math.min(opts.length - 1, at + (e.key === "ArrowDown" ? 1 : -1)));
        e.preventDefault(); opts[to].focus(); return;
      }
      var nb = e.key === "ArrowLeft" ? document.querySelector("#app #prev:not([disabled]), #app #xp:not([disabled])") : document.querySelector("#app #qnext, #app #fwd, #app #xn");
      if (nb) { e.preventDefault(); nb.click(); } return;
    }
    var k = e.key.toLowerCase(), n = "abcdefgh".indexOf(k); if (n < 0 && /^[1-8]$/.test(k)) n = +k - 1;
    if (n >= 0 && k.length === 1) { var o = opts[n]; if (o && !o.disabled) { e.preventDefault(); o.click(); } return; }
    if (e.key === "Enter") {
      if (document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== document.body && !document.activeElement.classList.contains("opt")) return;   /* a focused button keeps its own Enter */
      var b = document.querySelector("#app #chk:not([disabled])") || document.querySelector("#app #qnext") || document.querySelector("#app #xn");
      if (b) { e.preventDefault(); b.click(); } return;
    }
    if (k === "s") { var sv = document.querySelector("#app #qmark"); if (sv) { e.preventDefault(); sv.click(); } }
  });
  document.addEventListener("keydown", function (e) {
    if (!FCK || !document.body.contains(FCK.el) || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    FCK.key(e);
  });
  function fcKeys(el, shown, flip, rate) {
    FCK = { el: el, key: function (e) {
      if ((e.key === "f" || e.key === "F") && document.getElementById("fcfs")) { e.preventDefault(); document.getElementById("fcfs").click(); return; }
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
  var BMK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.6-6.5 4.6v-16a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  /* save: the Mark button becomes Save, which keeps the question in Saved questions (sina:saved) after the quiz */
  function qbarHTML(i, n, marked, fwdLab, primary, sticky, save) {
    return '<div class="qbar' + (sticky ? " sticky" : "") + '"><button class="btn qb-prev" id="prev" type="button"' + (i ? "" : " disabled") + ' aria-label="Previous question">&larr;<span class="qb-l"> Previous</span></button>' +
      '<button type="button" class="qb-pos" id="qgrid" aria-expanded="false" aria-controls="qgridp"></button>' +
      (save ? '<button type="button" class="qb-mark save" id="qmark" aria-pressed="' + !!marked[i] + '" title="Save this question to find it later in Saved questions">' + BMK + "<span>" + (marked[i] ? "Saved" : "Save") + "</span></button>"
        : '<button type="button" class="qb-mark" id="qmark" aria-pressed="' + !!marked[i] + '" title="Mark this question to come back to it">' + CHK + "<span>" + (marked[i] ? "Marked" : "Mark") + "</span></button>") +
      '<button class="btn qb-next' + (primary ? " primary" : "") + '" id="fwd" type="button">' + fwdLab + " &rarr;</button></div>" +
      '<div class="qgrid" id="qgridp" hidden></div>';
  }
  function qbarWire(root, o) {
    var mb = root.querySelector("#qmark"), gb = root.querySelector("#qgrid"), gp = root.querySelector("#qgridp");
    function cnt() { var m = 0; for (var k in o.marked) if (o.marked[k]) m++; return m; }
    function lab() { var m = cnt(); gb.innerHTML = "<span>" + (o.i + 1) + " / " + o.n + "</span>" + (m ? '<span class="qb-mn' + (o.save ? " save" : "") + '">' + (o.save ? BMK : CHK) + m + "</span>" : "") + '<svg class="qb-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'; gb.setAttribute("aria-label", "Question " + (o.i + 1) + " of " + o.n + (m ? ", " + m + " marked" : "") + ". Show all questions"); }
    function fill() {
      /* a legend, so the colours and the tick mean something at a glance */
      var h = '<p class="qg-h">Tap a number to go to that question.</p><ul class="qg-legend" aria-label="Legend"><li><i class="qg-sw"></i>Not answered</li><li><i class="qg-sw ok"></i>Right</li><li><i class="qg-sw bad"></i>Wrong</li><li><i class="qg-sw mk"></i>' + (o.save ? "Saved" : "Marked") + '</li><li><i class="qg-sw cur"></i>This question</li></ul><div class="qg-list">';
      for (var k = 0; k < o.n; k++) h += '<button type="button" class="qg ' + o.state(k) + (o.marked[k] ? " mk" : "") + (k === o.i ? " cur" : "") + '" data-k="' + k + '">' + (k + 1) + "</button>";
      gp.innerHTML = h + "</div>";
      gp.querySelectorAll("[data-k]").forEach(function (b) { b.onclick = function () { o.go(+b.dataset.k); }; });
    }
    mb.onclick = function () { var on = !o.marked[o.i]; o.marked[o.i] = on; mb.setAttribute("aria-pressed", String(on)); mb.querySelector("span").textContent = o.save ? (on ? "Saved" : "Save") : on ? "Marked" : "Mark"; lab(); if (!gp.hidden) fill(); if (o.onMark) o.onMark(o.i, on); };
    gb.onclick = function () { var op = gp.hidden; gp.hidden = !op; gb.setAttribute("aria-expanded", String(op)); if (op) fill(); };
    lab();
  }
  /* case-bank marks last beyond the block, so a student can come back to them from the case bank page */
  function vbMark(qs) { return function (k, on) { var q = qs[k]; if (!q || !q.case || !q.case.v) return; var m = store.get("sina:vbmark", {}); if (on) m[q.case.id] = 1; else delete m[q.case.id]; store.set("sina:vbmark", m); }; }
  function vbMarked(qs, marked) { var m = store.get("sina:vbmark", {}); qs.forEach(function (q, k) { if (q.case && q.case.v && m[q.case.id]) marked[k] = true; }); }
  function markedList(m) { return Object.keys(m).filter(function (k) { return m[k]; }).map(Number).sort(function (a, b) { return a - b; }); }

  /* ---------- AnKing Step 1 as MCQs: password-locked, everything stored encrypted (files/ak) ----------
     Key = PBKDF2-SHA256(password, salt) -> AES-GCM. The key (not the password) is kept on the device after the first unlock. */
  var AK = { meta: null, key: null, subs: {}, img: {} }, LET = "abcdefgh";
  function akHex(h) { var a = new Uint8Array(h.length / 2); for (var i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16); return a; }
  function akDec(buf) { var b = new Uint8Array(buf); return crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, AK.key, b.slice(12)); }
  function akText(hex) { return akDec(akHex(hex)).then(function (x) { return new TextDecoder().decode(x); }); }
  function akMeta() { return AK.meta ? Promise.resolve(AK.meta) : fetch("files/ak/meta.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (m) { AK.meta = m; return m; }); }
  /* the password unlocks the data key (meta.wrap); curly quotes from phone keyboards count as straight ones */
  function akPw(p) { return String(p).trim().replace(/[\u2018\u2019\u201B\u2032`\u00B4]/g, "'"); }
  function akUnlock(pw) {
    return akMeta().then(function (m) {
      return crypto.subtle.importKey("raw", new TextEncoder().encode(akPw(pw)), "PBKDF2", false, ["deriveKey"]).then(function (base) {
        return crypto.subtle.deriveKey({ name: "PBKDF2", salt: akHex(m.wsalt), iterations: m.iter, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      }).then(function (kek) { var w = akHex(m.wrap); return crypto.subtle.decrypt({ name: "AES-GCM", iv: w.slice(0, 12) }, kek, w.slice(12)); })
        .then(function (raw) { return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, true, ["decrypt"]); });
    }).then(function (k) { AK.key = k; return akText(AK.meta.check); }).then(function (t) {
      if (t !== "sina-ak-ok") throw new Error("bad");
      return crypto.subtle.exportKey("raw", AK.key).then(function (raw) { store.set("sina:akkey", Array.prototype.map.call(new Uint8Array(raw), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("")); });
    });
  }
  function akSaved() {
    var h = store.get("sina:akkey", ""); if (!h || !window.crypto || !crypto.subtle) return Promise.reject();
    return akMeta().then(function () { return crypto.subtle.importKey("raw", akHex(h), { name: "AES-GCM" }, true, ["decrypt"]); })
      .then(function (k) { AK.key = k; return akText(AK.meta.check); }).then(function (t) { if (t !== "sina-ak-ok") throw new Error("bad"); });
  }
  function akSubject(s) {
    if (AK.subs[s.f]) return Promise.resolve(AK.subs[s.f]);
    return fetch("files/ak/q/" + s.f + ".bin").then(function (r) { if (!r.ok) throw new Error("net"); return r.arrayBuffer(); }).then(akDec).then(function (gz) {
      return new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    }).then(function (t) { var a = JSON.parse(t); a.forEach(function (q) { q._f = s.f; }); AK.subs[s.f] = a; return a; });
  }
  var AK_MEDIA = "https://sina-med.github.io/ak-media/i/";
  function akImages(root) {
    root.querySelectorAll("img[data-ak], img[data-akr]").forEach(function (im) {
      var r = im.hasAttribute("data-akr"), id = im.getAttribute(r ? "data-akr" : "data-ak"); im.removeAttribute(r ? "data-akr" : "data-ak"); im.className = "ak-img"; im.loading = "lazy";
      if (AK.img[id]) { im.src = AK.img[id]; return; }
      fetch((r ? AK_MEDIA : "files/ak/i/") + id + ".bin").then(function (r) { if (!r.ok) throw new Error("net"); return r.arrayBuffer(); }).then(akDec)
        .then(function (b) { AK.img[id] = URL.createObjectURL(new Blob([b], { type: r ? "image/avif" : "image/webp" })); im.src = AK.img[id]; })
        .catch(function () { im.remove(); });
    });
  }
  /* question HTML was cleaned at build time; strip anything but simple formatting again here */
  function akSafe(h) { return String(h || "").replace(/<(\/?)([a-z0-9]+)([^>]*)>/gi, function (m, c, n, rest) { n = n.toLowerCase(); if (n === "img") { var d = /data-ak="([0-9a-f]+)"/.exec(rest); return d ? '<img data-ak="' + d[1] + '" alt="">' : ""; } if (n === "span" && !c) return /ak-blank/.test(rest) ? '<span class="ak-blank">' : "<span>"; return /^(b|i|u|sub|sup|br|ul|ol|li|table|tbody|thead|tr|td|th|span)$/.test(n) ? "<" + c + n + ">" : ""; }); }
  /* Sketchy / Pixorize / Physeo pictures: one slider, swipe or arrows, tap a picture to enlarge it */
  function akCarousel(res) {
    var sl = [], names = [];
    (res || []).forEach(function (r) {
      var ids = r[1].filter(function (x) { return /^[0-9a-f]+$/.test(x); }); if (!ids.length) return;
      names.push(r[0] + " (" + ids.length + ")");
      ids.forEach(function (id, n) { sl.push({ id: id, cap: r[0] + (ids.length > 1 ? " · " + (n + 1) + " of " + ids.length : "") }); });
    });
    if (!sl.length) return "";
    return '<section class="ak-car" aria-label="Pictures"><div class="ak-car-head"><span class="ak-car-t">' + esc(names.join(" · ")) + '</span><span class="ak-car-n" aria-live="polite">1 / ' + sl.length + "</span></div>" +
      '<div class="ak-car-track" tabindex="0" aria-label="Pictures, swipe to see the next one">' + sl.map(function (x) { return '<figure class="ak-slide" data-id="' + x.id + '"><div class="ak-slide-img"><span class="ak-car-load">Loading…</span></div><figcaption>' + esc(x.cap) + "</figcaption></figure>"; }).join("") + "</div>" +
      (sl.length > 1 ? '<button type="button" class="ak-car-b prev" aria-label="Previous picture">&lsaquo;</button><button type="button" class="ak-car-b next" aria-label="Next picture">&rsaquo;</button>' + (sl.length <= 20 ? '<div class="ak-car-dots" aria-hidden="true">' + sl.map(function (x, j) { return "<i" + (j ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") : "") + "</section>";
  }
  function akCarInit(root) {
    root.querySelectorAll(".ak-car").forEach(function (c) {
      if (c._on) return; c._on = 1;
      var tr = c.querySelector(".ak-car-track"), sl = tr.children, cnt = c.querySelector(".ak-car-n"), dots = c.querySelectorAll(".ak-car-dots i"), cur = -1;
      function load(k) { var f = sl[k]; if (!f || f.dataset.l) return; f.dataset.l = "1"; var box = f.querySelector(".ak-slide-img"); box.innerHTML = '<img data-akr="' + f.dataset.id + '" alt="' + esc(f.querySelector("figcaption").textContent) + '">'; akImages(box); }
      function at() {
        var k = Math.max(0, Math.min(sl.length - 1, Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)))); if (k === cur) return; cur = k;
        load(k); load(k + 1); cnt.textContent = (k + 1) + " / " + sl.length;
        dots.forEach(function (d, j) { d.classList.toggle("on", j === k); });
        var pv = c.querySelector(".prev"), nx = c.querySelector(".next"); if (pv) pv.disabled = k === 0; if (nx) nx.disabled = k === sl.length - 1;
      }
      function go(k) { k = Math.max(0, Math.min(sl.length - 1, k)); load(k); tr.scrollTo({ left: k * tr.clientWidth, behavior: REDUCE ? "auto" : "smooth" }); }
      tr.addEventListener("scroll", function () { clearTimeout(tr._t); tr._t = setTimeout(at, 60); }, { passive: true });
      var pv = c.querySelector(".prev"), nx = c.querySelector(".next");
      if (pv) pv.onclick = function () { go(cur - 1); }; if (nx) nx.onclick = function () { go(cur + 1); };
      tr.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); } });
      tr.addEventListener("click", function (e) { var im = e.target.closest("img"); if (im && im.src) akZoom(im.src, im.alt); });
      at();
    });
  }
  function akZoom(src, alt) {
    var o = document.createElement("div"); o.className = "ak-zoom"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Picture");
    o.innerHTML = '<button type="button" class="ak-zoom-x" aria-label="Close">&times;</button><div class="ak-zoom-in"><img alt=""></div><p class="ak-zoom-tip">Tap the picture to zoom in or out</p>';
    var im = o.querySelector("img"); im.src = src; im.alt = alt || "";
    document.body.appendChild(o); document.body.style.overflow = "hidden";
    function close() { o.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", k); window.removeEventListener("hashchange", close); }
    function k(e) { if (e.key === "Escape") close(); }
    o.querySelector(".ak-zoom-x").onclick = close; document.addEventListener("keydown", k); window.addEventListener("hashchange", close);
    o.addEventListener("click", function (e) { if (e.target === o || e.target.classList.contains("ak-zoom-in")) close(); });
    im.onclick = function () { im.classList.toggle("big"); };
    o.querySelector(".ak-zoom-x").focus();
  }
  /* the answer filled into the blanks, for the back of a flashcard */
  function akFill(q) {
    var h = akSafe(q.q), parts = String(q.options[q.answer]).split(" … "), n = (h.match(/<span class="ak-blank">[^<]*<\/span>/g) || []).length, k = 0;
    if (parts.length !== n) parts = [q.options[q.answer]];
    return h.replace(/<span class="ak-blank">[^<]*<\/span>/g, function () { var p = parts[k++]; return p === undefined ? "" : '<span class="ak-ans">' + esc(p) + "</span>"; });
  }
  function akBase() { return '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/usmle">USMLE prep</a> / AnKing</p><h1>AnKing Step 1</h1>'; }
  function akFail() { setView('<div class="wrap"><p>Could not load these cards. Check the connection and try again.</p><p><a class="btn" href="#/anking">Back</a></p></div>', "AnKing"); }
  function akGoHome() { if (location.hash === "#/anking") akHome(); else location.hash = "#/anking"; }
  function ankingView(sub) {
    var base = akBase(), go = sub === "review" ? akReviewAll : akHome;
    if (!window.crypto || !crypto.subtle || typeof DecompressionStream === "undefined") { setView(base + "<p>This browser is too old for this section. Update it, or open the site in a recent Chrome or Safari.</p></div>", "AnKing"); return; }
    setView(base + '<p class="meta">Loading…</p></div>', "AnKing");
    akSaved().then(go, function () { akLock(base, null, go); });
  }
  function akLock(base, err, go) {
    setView(base + '<p class="lede-s">This section is private. Enter the password you were given.</p>' +
      '<form id="akf" class="ak-lock"><input id="akpw" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password"><button class="btn primary" type="submit">Unlock</button></form>' +
      (err ? '<p class="ak-err" role="alert">' + esc(err) + "</p>" : "") + "</div>", "AnKing");
    var f = document.getElementById("akf"), pw = document.getElementById("akpw"); pw.focus();
    f.onsubmit = function (e) {
      e.preventDefault(); if (!pw.value) { pw.setCustomValidity("Type the password first."); pw.reportValidity(); pw.oninput = function () { pw.setCustomValidity(""); }; return; }
      f.querySelector("button").disabled = true; f.querySelector("button").textContent = "Checking…";
      akUnlock(pw.value).then(function () { ev("anking-unlock"); (go || akHome)(); }, function () { akLock(base, "Wrong password.", go); });
    };
  }
  function akLabels() { return Promise.all(AK.meta.subjects.map(function (s) { return s.label ? s.label : akText(s.name).then(function (t) { s.label = t; return t; }); })); }
  function akCards_() { return store.get("sina:akmode", "q") === "c"; }
  function akToolsHTML() {
    var cm = akCards_(), cnt = store.get("sina:akcount", "20");
    return '<div class="ak-tools"><div class="lang-tog ak-mode" role="group" aria-label="Study mode"><button type="button" data-mode="q" aria-pressed="' + !cm + '">Questions</button><button type="button" data-mode="c" aria-pressed="' + cm + '">Flashcards</button></div>' +
      '<div class="chips quick" role="group" aria-label="' + (cm ? "New cards per session" : "Number of questions") + '">' + ["10", "20", "40", "100"].map(function (n) { return '<button type="button" data-c="' + n + '"' + (n === cnt ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ">" + n + (cm ? " new cards" : " questions") + "</button>"; }).join("") + "</div></div>";
  }
  function akToolsWire(redraw) {
    app.querySelectorAll("[data-mode]").forEach(function (b) { b.onclick = function () { store.set("sina:akmode", b.dataset.mode); redraw(); }; });
    app.querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () { store.set("sina:akcount", b.dataset.c); app.querySelectorAll("[data-c]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); }); }; });
  }
  function akDueHTML() {
    var due = akDue();
    return '<div class="ak-due' + (due ? " hot" : "") + '"><div><strong>' + (due ? due.toLocaleString("en") + " flashcard" + (due > 1 ? "s" : "") + " due today" : "No flashcards due today") + "</strong><span>" +
      (due ? "From every chapter you have started." : "Cards you study come back here when they are due.") + "</span></div>" +
      (due ? '<a class="btn primary" href="#/anking/review">Review now</a>' : '<a class="btn" href="#/reminders">Daily reminder</a>') + "</div>";
  }
  /* progress tracker: cards learned, questions seen, accuracy, streak, the next 7 days and each chapter */
  function akTrackHTML() {
    var m = AK.meta, seen = store.get("sina:akseen", {}), sr = store.get("sina:aksrs", {}), log = store.get("sina:aklog", {}), d = dayNo();
    var learned = 0, studied = 0, qs = 0, ok = 0, fc = [0, 0, 0, 0, 0, 0, 0], rows = [];
    m.subjects.forEach(function (s) {
      var a = seen[s.f] || {}, b = sr[s.f] || {}, cov = {};
      for (var k in a) { qs++; if (a[k]) ok++; cov[k] = 1; }
      for (var k2 in b) { studied++; if (b[k2][1] > 0) learned++; cov[k2] = 1; var dd = Math.max(0, b[k2][0] - d); if (dd < 7) fc[dd]++; }
      var n = Object.keys(cov).length; if (n) rows.push({ s: s, n: n, pct: Math.round(n / s.n * 100) });
    });
    var streak = 0; for (var x = d; log[x] && (log[x][0] || log[x][1]); x--) streak++;
    if (!streak && log[d - 1]) for (var y = d - 1; log[y] && (log[y][0] || log[y][1]); y--) streak++;
    var today = log[d] || [0, 0], C = 2 * Math.PI * 42, tot = m.total;
    function ring(pct, cls, lab) { return '<div class="ak-ring"><svg class="pring ' + cls + '" viewBox="0 0 100 100" aria-hidden="true"><circle class="bg" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + (C * (1 - Math.min(100, pct) / 100)) + '"/><text x="50" y="57">' + (pct < 1 && pct > 0 ? "<1" : Math.round(pct)) + "%</text></svg><span>" + lab + "</span></div>"; }
    var mx = Math.max.apply(null, fc.concat([1])), DN = ["Today", "Tomorrow"];
    var wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], now = new Date();
    if (!studied && !qs) return '<section class="ak-track empty"><p><strong>Your AnKing progress</strong> shows up here once you start: cards learned, questions seen, accuracy, your streak and what is due this week.</p></section>';
    rows.sort(function (a, b) { return b.pct - a.pct; });
    return '<section class="ak-track" aria-label="Your AnKing progress"><div class="ak-track-top">' +
      ring(learned / tot * 100, "ak-r1", learned.toLocaleString("en") + (learned === 1 ? " card" : " cards") + " learned") + ring(qs / tot * 100, "ak-r2", qs.toLocaleString("en") + (qs === 1 ? " question" : " questions") + " seen") +
      '<div class="ak-stats"><div><b>' + (qs ? Math.round(ok / qs * 100) + "%" : "–") + "</b><span>questions right</span></div><div><b>" + akDue().toLocaleString("en") + "</b><span>cards due today</span></div>" +
      "<div><b>" + (today[0] + today[1]) + "</b><span>done today</span></div><div><b>" + streak + '</b><span>day streak</span></div></div></div>' +
      (function () { var c = {}; for (var k in log) c[k] = (log[k][0] || 0) + (log[k][1] || 0); return '<div class="ak-heat"><p class="ak-fc-h">Review heatmap</p>' + heatHTML(c, "cards and questions", akDue) + "</div>"; })() +
      (studied ? '<div class="ak-fc"><p class="ak-fc-h">Cards due, next 7 days</p><div class="ak-fc-bars">' + fc.map(function (v, k) { var dt = new Date(now.getTime() + k * 864e5); return '<div class="ak-fc-col" title="' + v + ' due"><span class="ak-fc-v">' + (v || "") + '</span><span class="ak-fc-b" style="height:' + Math.max(v ? 6 : 2, Math.round(v / mx * 56)) + 'px"></span><span class="ak-fc-d">' + (DN[k] || wd[dt.getDay()]) + "</span></div>"; }).join("") + "</div></div>" : "") +
      (rows.length ? '<details class="ak-chaps"><summary>By chapter (' + rows.length + ' started)</summary><ul class="pbars">' + rows.map(function (r) {
        return '<li><a href="#/anking" data-tr="' + r.s.f + '"><span class="pb-name">' + esc(r.s.label) + '</span><span class="pb-num">' + (r.pct ? r.pct : "<1") + "% · " + r.n.toLocaleString("en") + "/" + r.s.n.toLocaleString("en") + '</span><span class="pb-track"><span class="pb-fill ' + (r.pct >= 60 ? "good" : r.pct >= 25 ? "mid" : "low") + '" style="--w:' + Math.max(1, r.pct) + '%"></span></span></a></li>';
      }).join("") + "</ul></details>" : "") + "</section>";
  }
  /* several chapters at once, each whole or only some of its parts. sina:akmix = { f: null (whole chapter) | [section names] } */
  function akMixSel() { var v = store.get("sina:akmix", {}); if (Array.isArray(v)) { var o = {}; v.forEach(function (f) { o[f] = null; }); v = o; } return v; }
  function akMixHTML() {
    var sel = akMixSel(), cm = akCards_(), any = Object.keys(sel).length;
    return '<details class="ak-mix"' + (any ? " open" : "") + '><summary>Mix several chapters</summary><p class="meta">Tick the chapters to ' + (cm ? "study" : "be quizzed on") + ' together. Open a chapter with the arrow to pick only some of its parts.</p><ul class="mx-list">' +
      AK.meta.subjects.map(function (s) {
        var on = s.f in sel, part = on && sel[s.f] !== null;
        return '<li class="mx-row" data-row="' + s.f + '"><div class="mx-top"><label class="mx-ch"><input type="checkbox" data-mx="' + s.f + '"' + (on ? " checked" : "") + '><span>' + esc(s.label.replace(/ \(no First Aid chapter\)/, "")) + '</span></label>' +
          '<span class="mx-n">' + (part ? sel[s.f].length + " part" + (sel[s.f].length > 1 ? "s" : "") : s.n.toLocaleString("en")) + '</span><button type="button" class="mx-exp" aria-expanded="false" aria-label="Choose parts of ' + esc(s.label) + '"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="mx-secs" hidden></div></li>';
      }).join("") + '</ul><div class="row mx-acts"><button class="btn primary" id="mxgo" type="button"></button><button class="btn" id="mxall" type="button">Select all</button><button class="btn" id="mxnone" type="button">Clear</button></div></details>';
  }
  function akMixWire() {
    var go = document.getElementById("mxgo"); if (!go) return;
    var sel = akMixSel();
    function save() { store.set("sina:akmix", sel); }
    function row(f) { return app.querySelector('[data-row="' + f + '"]'); }
    function sync(f) {
      var r = row(f), cb = r.querySelector("[data-mx]"), n = r.querySelector(".mx-n"), s = AK.meta.subjects.filter(function (x) { return x.f === f; })[0];
      var on = f in sel, part = on && sel[f] !== null;
      cb.checked = on && !part; cb.indeterminate = part;
      n.textContent = part ? sel[f].length + " part" + (sel[f].length > 1 ? "s" : "") : s.n.toLocaleString("en");
      r.querySelectorAll("[data-ms]").forEach(function (x) { x.checked = on && (!part || sel[f].indexOf(x.dataset.ms) > -1); });
    }
    function upd() {
      var fs = Object.keys(sel); save(); go.disabled = !fs.length;
      go.textContent = fs.length ? (akCards_() ? "Study " : "Quiz me on ") + fs.length + " chapter" + (fs.length > 1 ? "s" : "") : "Tick at least one chapter";
    }
    app.querySelectorAll("[data-mx]").forEach(function (cb) { cb.onchange = function () { var f = cb.dataset.mx; if (cb.checked) sel[f] = null; else delete sel[f]; sync(f); upd(); }; });
    app.querySelectorAll(".mx-exp").forEach(function (b) { b.onclick = function () {
      var r = b.closest(".mx-row"), f = r.dataset.row, box = r.querySelector(".mx-secs"), op = box.hidden;
      box.hidden = !op; b.setAttribute("aria-expanded", String(op)); r.classList.toggle("open", op);
      if (!op || box.dataset.l) return; box.dataset.l = "1"; box.innerHTML = '<p class="meta">Loading parts…</p>';
      var s = AK.meta.subjects.filter(function (x) { return x.f === f; })[0];
      akSubject(s).then(function (all) {
        box.innerHTML = akSecList(all).map(function (x) { return '<label class="mx-sec"><input type="checkbox" data-ms="' + esc(x[0]) + '"><span>' + esc(x[0]) + '</span><span class="mx-n">' + x[1].toLocaleString("en") + "</span></label>"; }).join("");
        box.querySelectorAll("[data-ms]").forEach(function (x) { x.onchange = function () {
          var all2 = Array.prototype.map.call(box.querySelectorAll("[data-ms]"), function (y) { return y.dataset.ms; });
          var cur = f in sel ? (sel[f] === null ? all2.slice() : sel[f].slice()) : [];
          if (x.checked) { if (cur.indexOf(x.dataset.ms) < 0) cur.push(x.dataset.ms); } else cur = cur.filter(function (y) { return y !== x.dataset.ms; });
          if (!cur.length) delete sel[f]; else sel[f] = cur.length === all2.length ? null : cur;
          sync(f); upd();
        }; });
        sync(f);
      }, function () { box.innerHTML = '<p class="meta">Could not load. Check the connection.</p>'; delete box.dataset.l; });
    }; });
    document.getElementById("mxall").onclick = function () { AK.meta.subjects.forEach(function (s) { sel[s.f] = null; sync(s.f); }); upd(); };
    document.getElementById("mxnone").onclick = function () { Object.keys(sel).forEach(function (f) { delete sel[f]; sync(f); }); upd(); };
    go.onclick = function () {
      var subs = AK.meta.subjects.filter(function (s) { return s.f in sel; }); if (!subs.length) return;
      var pick = {}; subs.forEach(function (s) { pick[s.f] = sel[s.f]; });
      var partial = subs.some(function (s) { return pick[s.f] !== null; });
      var filt = partial ? function (q) { var p = pick[q._f]; return p === null || p.indexOf(q.s || "General") > -1; } : null;
      var lab = subs.length === AK.meta.subjects.length && !partial ? "All chapters" : subs.map(function (s) { return s.label.split(/[ ,]/)[0] + (pick[s.f] ? " (" + pick[s.f].join(", ") + ")" : ""); }).join(", ");
      Promise.all(subs.map(akSubject)).then(function (ls) { ls.forEach(akNorm);
        if (akCards_()) akCardStart(subs, filt, lab, akGoHome);
        else akStart(subs, +store.get("sina:akcount", "20"), filt, lab, akGoHome);
      }, akFail);
    };
    app.querySelectorAll("[data-tr]").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var s = AK.meta.subjects.filter(function (x) { return x.f === a.dataset.tr; })[0]; if (s) akChapter(s); }; });
    upd();
  }
  /* counts shown next to a chapter, section or topic */
  function akFrac(o, cm) {
    if (cm) return '<span class="qn">' + (o.du ? '<b class="ak-dn">' + o.du.toLocaleString("en") + " due</b> · " : "") + (o.st ? o.st.toLocaleString("en") + " / " : "") + o.n.toLocaleString("en") + "</span>";
    return '<span class="qn">' + (o.d ? o.d.toLocaleString("en") + " / " : "") + o.n.toLocaleString("en") + "</span>";
  }
  function akHome() {
    var m = AK.meta;
    akLabels().then(function () {
      var seen = store.get("sina:akseen", {}), sr = store.get("sina:aksrs", {}), day = dayNo(), cm = akCards_();
      var h = akBase() +
        '<p class="lede-s">All AnKing Step 1 flashcards as MCQs or Anki flashcards, with pictures.</p>' +
        akTrackHTML() + akToolsHTML() + akDueHTML() + akMixHTML() +
        '<ul class="lec-list ak-subs">' + m.subjects.map(function (s, n) {
          var o = { n: s.n, d: seen[s.f] ? Object.keys(seen[s.f]).length : 0, st: 0, du: 0 }, mm = sr[s.f] || {};
          for (var k in mm) { o.st++; if (mm[k][0] <= day) o.du++; }
          return '<li><a href="#/anking" data-s="' + n + '"><span>' + esc(s.label) + "</span>" + akFrac(o, cm) + "</a></li>";
        }).join("") + '</ul><p class="src"><button type="button" class="linkbtn" id="akout">Lock this section on this device</button></p></div>';
      setView(h, "AnKing"); animateRings(); heatWire(app);
      akToolsWire(akHome); akMixWire();
      app.querySelectorAll("[data-s]").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); akChapter(m.subjects[+a.dataset.s]); }; });
      document.getElementById("akout").onclick = function () { store.del("sina:akkey"); AK.key = null; ankingView(); };
    });
  }
  /* one First Aid chapter: its sections (Pathology, Physiology...) and their topics */
  function akChapter(s) {
    setView('<div class="wrap"><p class="meta">Loading ' + esc(s.label) + "…</p></div>", "AnKing");
    akSubject(s).then(function (all) {
      var seen = (store.get("sina:akseen", {})[s.f]) || {}, srm = store.get("sina:aksrs", {})[s.f] || {}, day = dayNo(), cm = akCards_(), secs = {}, order = [];
      function add(o, q) { o.n++; if (seen[q.id] !== undefined) o.d++; var e = srm[q.id]; if (e) { o.st++; if (e[0] <= day) o.du++; } }
      all.forEach(function (q) {
        var sec = q.s || "General", top = q.t || "";
        if (!secs[sec]) { secs[sec] = { n: 0, d: 0, st: 0, du: 0, tops: {}, to: [] }; order.push(sec); }
        var S2 = secs[sec]; add(S2, q);
        if (top) { if (!S2.tops[top]) { S2.tops[top] = { n: 0, d: 0, st: 0, du: 0 }; S2.to.push(top); } add(S2.tops[top], q); }
      });
      /* tiny sections (a handful of mis-tagged cards) join "More topics" */
      if (!all._norm) { akNorm(all); return akChapter(s); }
      order.sort(function (a, b) { return a === "More topics" ? 1 : b === "More topics" ? -1 : secs[b].n - secs[a].n; });
      var tot = { n: all.length, d: 0, st: 0, du: 0 }; order.forEach(function (k) { tot.d += secs[k].d; tot.st += secs[k].st; tot.du += secs[k].du; });
      var h = '<div class="wrap"><p class="crumbs"><a href="#/anking">AnKing</a> / ' + esc(s.label) + "</p><h1>" + esc(s.label) + "</h1>" + akToolsHTML() +
        '<p class="ak-whole"><button class="btn primary" type="button" data-go="">' + (cm ? "Study the whole chapter" : "Whole chapter") + "</button>" + akFrac(tot, cm) + "</p>" +
        order.map(function (k, si) {
          var o = secs[k];
          return '<details class="ak-sec"><summary><span>' + esc(k) + "</span>" + akFrac(o, cm) + '</summary><ul class="lec-list"><li><a href="#/anking" data-go="' + si + '"><span><strong>All of ' + esc(k) + "</strong></span>" + akFrac(o, cm) + "</a></li>" +
            o.to.sort(function (a, b) { return o.tops[b].n - o.tops[a].n; }).map(function (t, ti) { return '<li><a href="#/anking" data-go="' + si + ":" + ti + '"><span>' + esc(t) + "</span>" + akFrac(o.tops[t], cm) + "</a></li>"; }).join("") + "</ul></details>";
        }).join("") + "</div>";
      setView(h, "AnKing");
      akToolsWire(function () { akChapter(s); });
      app.querySelectorAll("[data-go]").forEach(function (a) { a.onclick = function (e) {
        e.preventDefault(); var g = a.dataset.go, filt = null, lab = s.label;
        if (g !== "") { var pr = g.split(":"), sec = order[+pr[0]], top = pr.length > 1 ? secs[sec].to[+pr[1]] : null; lab = s.label + " · " + (top || sec);
          filt = function (q) { return (q.s || "General") === sec && (!top || q.t === top); }; }
        if (akCards_()) akCardStart([s], filt, lab, function () { akChapter(s); });
        else akStart([s], +store.get("sina:akcount", "20"), filt, lab, function () { akChapter(s); });
      }; });
    }, akFail);
  }
  function akNorm(all) {
    if (all._norm) return all; var cnt = {};
    all.forEach(function (q) { var k = q.s || "General"; cnt[k] = (cnt[k] || 0) + 1; });
    var ks = Object.keys(cnt);
    if (ks.length > 1) all.forEach(function (q) { var k = q.s || "General"; if (k !== "More topics" && cnt[k] < 10) { q.t = q.t || k; q.s = "More topics"; } });
    all._norm = 1; return all;
  }
  function akSecList(all) {
    var c = {}; akNorm(all).forEach(function (q) { var k = q.s || "General"; c[k] = (c[k] || 0) + 1; });
    return Object.keys(c).sort(function (a, b) { return a === "More topics" ? 1 : b === "More topics" ? -1 : c[b] - c[a]; }).map(function (k) { return [k, c[k]]; });
  }
  function akStart(subs, n, filt, lab, back) {
    setView('<div class="wrap"><p class="meta">Loading questions…</p></div>', "AnKing");
    Promise.all(subs.map(akSubject)).then(function (lists) {
      var all = [].concat.apply([], lists); if (filt) all = all.filter(filt);
      var seen = store.get("sina:akseen", {});
      function sn(q) { return (seen[q._f] || {})[q.id] !== undefined; }
      var fresh = shuffle(all.filter(function (q) { return !sn(q); })), old = shuffle(all.filter(sn));
      akQuiz(subs, fresh.concat(old).slice(0, n), filt, lab, back);
    }, akFail);
  }
  function akQuiz(subs, qs, filt, lab, back) {
    var i = 0, score = 0, done = [], marked = {}, onlyMk = false, byF = {}, one = subs.length === 1;
    subs.forEach(function (x) { byF[x.f] = x; });
    function mark(q, ok) { var seen = store.get("sina:akseen", {}); seen[q._f] = seen[q._f] || {}; seen[q._f][q.id] = ok ? 1 : 0; store.set("sina:akseen", seen); akLog(1); }
    function nextIdx(k) { if (!onlyMk) return k + 1; for (var j = k + 1; j < qs.length; j++) if (marked[j]) return j; return qs.length; }
    function render() {
      if (i >= qs.length) {
        var mk = markedList(marked);
        setView('<div class="wrap"><p class="crumbs"><a href="#/anking">AnKing</a> / ' + esc(lab) + "</p><h1>" + score + " / " + qs.length + "</h1>" +
          '<div class="row">' + (mk.length ? '<button class="btn primary" id="akmk">Go back to marked questions (' + mk.length + ")</button>" : "") +
          '<button class="btn' + (mk.length ? "" : " primary") + '" id="akmore">' + qs.length + ' more</button><button class="btn" id="akback">' + (one ? "Back to " + esc(subs[0].label) : "Back") + '</button><a class="btn" href="#/anking">AnKing home</a></div></div>', "AnKing");
        if (mk.length) document.getElementById("akmk").onclick = function () { onlyMk = true; i = mk[0]; render(); window.scrollTo(0, 0); };
        document.getElementById("akmore").onclick = function () { akStart(subs, qs.length, filt, lab, back); };
        document.getElementById("akback").onclick = back;
        return;
      }
      var q = qs[i], d = done[i], last = nextIdx(i) >= qs.length;
      var h = '<div class="wrap"><p class="crumbs"><a href="#/anking">AnKing</a> / ' + esc(lab) + "</p>" +
        qbarHTML(i, qs.length, marked, last ? "Finish" : d ? "Next" : "Skip", !!d, true) +
        ecgProgress(done.filter(Boolean).length / qs.length) + (one ? "" : '<p class="ak-from">' + esc((byF[q._f] || {}).label || "") + (q.t ? " · " + esc(q.t) : "") + "</p>") + '<div class="qtext ak-q">' + akSafe(q.q) + "</div>" +
        q.options.map(function (o, n) {
          var cls = d ? (n === q.answer ? " correct" : n === d.c ? " wrong" : "") : "";
          return '<button class="opt' + cls + '" data-n="' + n + '"' + (d ? " disabled" : "") + '><span class="letter">' + LET[n].toUpperCase() + "</span><span>" + esc(o) + "</span></button>";
        }).join("") +
        (d ? '<div class="why"><strong>' + (d.c === q.answer ? "Correct." : "Not quite.") + "</strong> Answer: " + esc(q.options[q.answer]) + "." + (q.extra ? '<div class="ak-extra">' + akSafe(q.extra) + "</div>" : "") + "</div>" + akCarousel(q.res) : "") + "</div>";
      setView(h, "AnKing"); akImages(app); akCarInit(app);
      app.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () { if (done[i]) return; var c = +b.dataset.n; done[i] = { c: c }; if (c === q.answer) score++; mark(q, c === q.answer); var y = window.scrollY; render(); window.scrollTo(0, y); };
      });
      function goTo(k) { i = k; render(); window.scrollTo(0, 0); }
      qbarWire(app, { i: i, n: qs.length, marked: marked, state: function (k) { var x = done[k]; return x ? (x.c === qs[k].answer ? "ok" : "bad") : ""; }, go: function (k) { onlyMk = false; goTo(k); } });
      document.getElementById("prev").onclick = function () { if (i) goTo(i - 1); };
      document.getElementById("fwd").onclick = function () { goTo(nextIdx(i)); };
    }
    render();
  }
  /* ---------- AnKing flashcards (Anki-style scheduling, stored per device in sina:aksrs) ---------- */
  function akCardStart(subs, filt, lab, back, nNew) {
    setView('<div class="wrap"><p class="meta">Loading cards…</p></div>', "AnKing flashcards");
    if (nNew == null) nNew = +store.get("sina:akcount", "20");
    Promise.all(subs.map(akSubject)).then(function (lists) {
      var sr = store.get("sina:aksrs", {}), day = dayNo(), due = [], nw = [];
      lists.forEach(function (all, k) {
        var s = subs[k], m = sr[s.f] || {};
        all.forEach(function (q) { if (filt && !filt(q)) return; var e = m[q.id]; if (e) { if (e[0] <= day) due.push({ s: s, q: q }); } else nw.push({ s: s, q: q }); });
      });
      akCards(shuffle(due).concat(shuffle(nw).slice(0, nNew)), lab, back);
    }, akFail);
  }
  function akReviewAll() {
    akLabels().then(function () {
      var sr = store.get("sina:aksrs", {}), day = dayNo();
      var subs = AK.meta.subjects.filter(function (s) { var m = sr[s.f] || {}; for (var k in m) if (m[k][0] <= day) return true; return false; });
      if (!subs.length) { setView(akBase() + '<p class="empty-note">No AnKing flashcards are due today. Study new cards from a chapter.</p><p><a class="btn" href="#/anking">Back to AnKing</a></p></div>', "AnKing flashcards"); return; }
      akCardStart(subs, null, "All due cards", akGoHome, 0);
    });
  }
  function akCards(queue, lab, back) {
    var shown = false, nDone = 0, total = queue.length;
    function render() {
      if (!queue.length) {
        remindSoon();
        var left = akDue();
        setView('<div class="wrap"><p class="crumbs"><a href="#/anking">AnKing</a> / ' + esc(lab) + "</p><h1>" + (total ? "Done for now" : "Nothing to study here") + '</h1><p class="lede-s">' +
          (total ? nDone + " card" + (nDone === 1 ? "" : "s") + " studied. They will come back when they are due." : "No cards are due here and there are no new cards left.") + (left ? " " + left + " more card" + (left > 1 ? "s are" : " is") + " due in other chapters." : "") + "</p>" +
          '<div class="row">' + (left && location.hash !== "#/anking/review" ? '<a class="btn primary" href="#/anking/review">Review the other due cards</a>' : "") + '<button class="btn" id="akbk" type="button">Back</button></div></div>', "AnKing flashcards");
        document.getElementById("akbk").onclick = back;
        return;
      }
      var sr = store.get("sina:aksrs", {}), it = queue[0], q = it.q, e = (sr[it.s.f] || {})[q.id], nN = 0, nL = 0, nR = 0;
      queue.forEach(function (x) { var y = (sr[x.s.f] || {})[x.q.id]; if (!y) nN++; else if (!y[1]) nL++; else nR++; });
      var h = '<div class="wrap"><p class="crumbs"><a href="#/anking">AnKing</a> / ' + esc(lab) + "</p>" +
        '<div class="ak-cbar"><span class="ak-cn"><b class="c-new">' + nN + '</b> new · <b class="c-lrn">' + nL + '</b> learning · <b class="c-rev">' + nR + '</b> to review</span><button class="linkbtn" id="akstop" type="button">End session</button></div>' +
        '<div class="fc-stage"><div class="fcard flip3d ak-card' + (shown ? " flipped" : "") + '" aria-live="polite"><div class="fc-face fc-front"><div class="kind">' + esc(it.s.label + (q.t ? " · " + q.t : "")) + (e ? "" : ' <span class="ak-newtag">New</span>') + '</div><div class="qtext ak-q">' + akSafe(q.q) + '</div><p class="fc-tap">Tap to flip</p></div>' +
        '<div class="fc-face fc-back"><div class="kind">Answer</div><div class="qtext ak-q">' + akFill(q) + "</div>" + (q.extra ? '<div class="ak-extra">' + akSafe(q.extra) + "</div>" : "") + "</div></div></div>" +
        '<div class="fc-actions" id="fcact"></div><div id="akcar"' + (shown ? "" : " hidden") + ">" + akCarousel(q.res) + "</div>" +
        '<p class="fc-swipe">Tap the card to flip it. Then swipe right for Good, left for Again.</p></div>';
      setView(h, "AnKing flashcards"); akImages(app);
      var card = app.querySelector(".fcard"), act = document.getElementById("fcact"), car = document.getElementById("akcar");
      function acts() {
        act.innerHTML = shown ? rateHTML(e) : '<button class="btn primary fc-show" id="fcshow" type="button">Show answer</button>';
        act.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { rate(+b.dataset.g); }; });
        var sb = document.getElementById("fcshow"); if (sb) sb.onclick = flip;
      }
      function flip() { shown = !shown; card.classList.toggle("flipped", shown); car.hidden = !shown; if (shown) akCarInit(car); acts(); }
      function rate(g) {
        var s2 = store.get("sina:aksrs", {}), nx = srsNext(e, g); s2[it.s.f] = s2[it.s.f] || {}; s2[it.s.f][q.id] = nx; store.set("sina:aksrs", s2); akLog(0);
        queue.shift(); if (!nx[1]) queue.splice(Math.min(4, queue.length), 0, it); else nDone++;
        fcOut(card, g === 1 ? -1 : 1, function () { shown = false; render(); window.scrollTo(0, 0); });
      }
      acts(); if (shown) akCarInit(car);
      fcWire(card, function () { return shown; }, flip, function (dir) { rate(dir > 0 ? 3 : 1); });
      fcKeys(card, function () { return shown; }, flip, rate);
      document.getElementById("akstop").onclick = function () { remindSoon(); back(); };
    }
    render();
  }

  function firstLecture() {
    var subs = progSubjects().filter(function (x) { return x.groups; });
    for (var i = 0; i < subs.length; i++) for (var j = 0; j < subs[i].groups.length; j++) for (var k = 0; k < subs[i].groups[j].items.length; k++) { var id = subs[i].groups[j].items[k].id; if (S.lectures[id]) return id; }
    return "";
  }
  /* home: one slim line, streak · cards today · due tomorrow, and this week as 7 squares; tap for My progress.
     Hidden until the student has studied at least once, so a new visitor never sees an empty grid. */
  function todayStrip() {
    var days = store.get("sina:days", []), fl = store.get("sina:fclog", {}), al = store.get("sina:aklog", {}), d = dayNo();
    function cardsOn(x) { var a = al[x] || [0, 0]; return (fl[x] || 0) + (a[0] || 0) + (a[1] || 0); }
    function dateOf(x) { var t = new Date(x * 864e5); return t.getUTCFullYear() + "-" + ("0" + (t.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + t.getUTCDate()).slice(-2); }
    var any = days.length || Object.keys(fl).length || Object.keys(al).length; if (!any) return "";
    var stk = streakDays(), today0 = cardsOn(d), due = fcDue(d + 1) + akDue(d + 1);
    var mon = d - ((new Date(d * 864e5).getUTCDay() + 6) % 7), DN = ["M", "T", "W", "T", "F", "S", "S"], sq = "";
    for (var i = 0; i < 7; i++) {
      var x = mon + i, n = cardsOn(x) + (days.indexOf(dateOf(x)) > -1 ? 1 : 0);
      sq += '<i class="ts-d' + (x > d ? " fut" : n ? (n >= 20 ? " l2" : " l1") : "") + (x === d ? " now" : "") + '" title="' + DN[i] + '"></i>';
    }
    return '<a class="today-strip" href="#/progress" aria-label="Your week: ' + stk + " day streak, " + today0 + " cards today, " + due + ' due tomorrow. Open My progress.">' +
      '<span class="ts-t">' + (stk ? '<b>' + stk + "-day streak</b> · " : "") + today0 + " card" + (today0 === 1 ? "" : "s") + " today · " + due + " due tomorrow</span>" +
      '<span class="ts-w" aria-hidden="true">' + sq + "</span></a>";
  }
  /* Home hero, right of the search box: half a year of flashcard days (Saad, 15 Dec).
     It replaces the week strip, so it carries the same line and costs the page almost no height.
     A student with no history gets nothing here, the same rule the tiles follow. */
  var HEAT_WEEKS = 26;
  function heatMini() {
    var days = store.get("sina:days", []), fl = store.get("sina:fclog", {}), al = store.get("sina:aklog", {}), d = dayNo();
    function cardsOn(x) { var a = al[x] || [0, 0]; return (fl[x] || 0) + (a[0] || 0) + (a[1] || 0); }
    function dateOf(x) { var t = new Date(x * 864e5); return t.getUTCFullYear() + "-" + ("0" + (t.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + t.getUTCDate()).slice(-2); }
    if (!(days.length || Object.keys(fl).length || Object.keys(al).length)) return "";
    var WK = HEAT_WEEKS, mon = d - ((new Date(d * 864e5).getUTCDay() + 6) % 7), start = mon - (WK - 1) * 7, cells = "", tot = 0;
    for (var w = 0; w < WK; w++) for (var i = 0; i < 7; i++) {
      var x = start + w * 7 + i, n = cardsOn(x) + (days.indexOf(dateOf(x)) > -1 ? 1 : 0);
      if (x <= d) tot += n;
      cells += '<i class="hm-d' + (x > d ? " fut" : n ? (n >= 20 ? " l3" : n >= 8 ? " l2" : " l1") : "") + (x === d ? " now" : "") + '" style="grid-column:' + (w + 1) + ";grid-row:" + (i + 1) + '"></i>';
    }
    var due = fcDue(d + 1) + akDue(d + 1), tod = cardsOn(d);
    return '<a class="hero-heat" href="#/progress" aria-label="Your last ' + WK + ' weeks of flashcards. Open My progress."><span class="hm-g" style="grid-template-columns:repeat(' + WK + ',minmax(0,1fr))">' + cells + "</span>" +
      '<span class="hm-c">' + (streakDays() ? "<b>" + streakDays() + "-day streak</b> \u00b7 " : "") + tod + " card" + (tod === 1 ? "" : "s") + " today \u00b7 " + due + " due tomorrow</span></a>";
  }
  function heroSide() { var h = heatMini(); return h ? '<div class="hero-art hero-side">' + h + "</div>" : ""; }
  function homeView() {
    var sems = {}, semList = progSemesters();
    semList.forEach(function (k) { sems[k] = []; });
    progSubjects().forEach(function (s) { sems[s.semester].push(s); });
    function row(s) {
      var tag, inner, n = totalCount(s), r = s.groups ? readyCount(s) : 0;
      if (s.groups) tag = '<span class="tag live">' + (r === n ? n + " lectures" : r + " of " + n + " ready") + "</span>";
      else if (s.status === "next") tag = '<span class="tag">Up next</span>';
      else if (s.status === "later") tag = '<span class="tag">After S3 exams</span>';
      else tag = '<span class="tag">Planned</span>';
      inner = '<span><span class="name">' + esc(s.name) + '</span>' + (s.blurb ? '<span class="desc">' + esc(s.blurb) + "</span>" : "") + "</span>" + tag;
      if (s.groups && s.groups.length > 1 && /^(anatomy|physiology|semiology)/i.test(s.name)) {
        var subs = s.groups.map(function (g, gi) {
          var ready = g.items.filter(function (it) { return S.lectures[it.id]; }).length;
          return '<a class="subgroup" href="#/subject/' + s.id + "/lectures/g" + gi + '"><span>' + esc(g.name) + '</span><span class="sg-n">' + (ready === g.items.length ? ready : ready + " of " + g.items.length) + " lecture" + (g.items.length > 1 ? "s" : "") + "</span></a>";
        }).join("");
        return '<li class="has-sub"><div class="sub-row"><a href="#/subject/' + s.id + '">' + inner + '</a><button type="button" class="sub-toggle" aria-expanded="false" aria-label="Show ' + esc(s.name) + ' sections"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="sub-list"><div class="sub-inner">' + subs + "</div></div></li>";
      }
      return s.groups ? '<li><a href="#/subject/' + s.id + '">' + inner + "</a></li>" : '<li><span class="static planned">' + inner + "</span></li>";
    }
    var mids = progMidterms(), midHTML = "";
    /* several midterms: one card at a time, "Next: …" at the top right cycles through them (the choice is remembered on this device) */
    var midAt = 0; try { midAt = Math.min(mids.length - 1, Math.max(0, +localStorage.getItem("sinaui:mid") || 0)); } catch (e) {}
    mids.forEach(function (m, mi) {
      var n = 0; m.groups.forEach(function (g) { n += g.items.length; });
      var dl = midDaysLeft(m), cram = dl !== null && dl >= 0 && dl <= 7, nx = mids[(mi + 1) % mids.length], nxSub = nx && subjectById(nx.subject);
      var swap = mids.length > 1 ? '<button type="button" class="mid-next" data-go="' + ((mi + 1) % mids.length) + '" aria-label="Show the next midterm: ' + esc(nx.title) + " (" + (mi + 1) + " of " + mids.length + ')"><span class="mn-n">' + (mi + 1) + "/" + mids.length + '</span><span class="mn-t">Next: ' + esc(nx.title) + '</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : "";
      midHTML += '<div class="mid-card' + (cram ? " cram" + (dl <= 1 ? " cram-red" : "") : "") + (mids.length > 1 ? " mid-swap" : "") + '" data-mid="' + mi + '"' + (mids.length > 1 && mi !== midAt ? " hidden" : "") + ">" + '<div class="mid-main"><div class="mid-top"><p class="mid-eyebrow">' + (cram ? (dl === 0 ? "Midterm today" : dl === 1 ? "Midterm tomorrow" : "Midterm week") : "Upcoming") + '</p>' + swap + '</div><h2>' + esc(m.title) + '</h2>' + examNote(m) + midCountdown(m) + '<p class="meta">' + esc(midLine(m)) + '</p><div class="row">' +
        (n === 1 ? '<a class="btn primary" href="#/lecture/' + m.groups[0].items[0] + '">Revise the lecture</a>' : '<a class="btn primary" href="#/midterm/' + mi + '">Revise the lectures</a>') + midSubs(m).map(function (sid) { var sb = subjectById(sid); return '<a class="btn" href="#/practice/' + sid + '/lectures/midterm">' + (midSubs(m).length > 1 && sb ? esc(sb.name) + " questions" : "Practice questions") + "</a>"; }).join("") + '<a class="btn" href="#/weak/midterm">Weak-spot quiz</a>' +
        (midSubs(m).length === 1 && (S.papers || []).some(function (x) { return x.subject === m.subject; }) ? '<a class="btn" href="#/practice/' + m.subject + '/papers">Past papers as quizzes</a>' : "") + (midSubs(m).length === 1 && S.subjects.some(function (x) { return x.id === m.subject && mockBlocks(x).blocks.length; }) ? '<a class="btn" href="#/mocks/' + m.subject + '">Mock exams</a>' : "") + "</div></div>" + midWidgets(m) + shiftStrip(m) + (cram ? cramPlan(m, dl) : "") + "</div>";
    });
    if (!mids.length) midHTML = revCardHTML();
    var html = '<div class="wrap wide"><section class="hero slim"><div class="hero-grid"><div class="hero-text"><h1 class="hero-brand"><span class="hb-s">S</span>ina<span class="hb-dot">.</span></h1>' +
      '<div class="home-search"><input id="home-search" type="search" placeholder="Search a lecture, subject or past paper" aria-label="Search lectures, subjects and past papers" autocomplete="off"><div class="home-results" id="home-results" hidden></div></div></div>' + heroSide() + "</div>" +
      (heatMini() ? "" : todayStrip()) + midHTML + quickTiles() + "</section>" +
      '<h2 id="subjects">' + esc(T("home.subjects")) + ' <span class="prog-tag">' + esc(progName()) + '</span></h2>' +
      (semList.length ? semList.map(function (k, si) {
        /* the semester being studied is open; the others fold away, so the page does not end in a long list
           of subjects that are not in front of the student yet (the choice is remembered on this device) */
        var title = esc(T("home.semester", { n: k.replace(/^S/, "") })), list = '<ul class="subject-list">' + sems[k].map(row).join("") + "</ul>";
        if (si === 0) return '<h3 class="sem-title">' + title + "</h3>" + list;
        var open = false; try { open = localStorage.getItem("sinaui:sem" + k) === "1"; } catch (e) {}
        return '<details class="sem-fold" data-sem="' + esc(k) + '"' + (open ? " open" : "") + '><summary><span class="sf-t">' + title + '</span><span class="sf-n">' + sems[k].length + " subject" + (sems[k].length === 1 ? "" : "s") + '</span><svg class="sf-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>' + list + "</details>";
      }).join("")
        : '<div class="empty-prog"><h3>' + esc(T("home.empty.title", { name: progName() })) + '</h3><p>' + esc(T("home.empty.body")) + '</p></div>') +
      "</div>";
    setView(html, "");
    startCaduceus(document.getElementById("cad")); animateRings(); flipCountdowns();
    var stk = streakDays(); if (stk >= 2) { try { remindNudge(app.querySelector(".hero"), "home", stk); } catch (e) {} }
    revealOnScroll(app.querySelectorAll(".subject-list > li, .sem-title"));
    app.querySelectorAll("details.sem-fold").forEach(function (d) {
      d.addEventListener("toggle", function () { try { localStorage.setItem("sinaui:sem" + d.dataset.sem, d.open ? "1" : "0"); } catch (e) {} });
    });
    app.querySelectorAll(".sub-toggle").forEach(function (b) { b.onclick = function () { var li = b.closest("li"), o = !li.classList.contains("open"); li.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); }; });
    app.querySelectorAll(".mid-next").forEach(function (b) {
      b.onclick = function () {
        var to = +b.dataset.go, next = app.querySelector('.mid-card[data-mid="' + to + '"]'), cur = b.closest(".mid-card"); if (!next) return;
        cur.hidden = true; next.hidden = false; next.classList.remove("mid-in"); void next.offsetWidth; next.classList.add("mid-in");
        try { localStorage.setItem("sinaui:mid", String(to)); } catch (e) {}
        var nb = next.querySelector(".mid-next"); if (nb) nb.focus({ preventScroll: true });
      };
    });
    wireRevCard();
    app.querySelectorAll(".cram-bar:not(.rev-bar)").forEach(function (b) { b.onclick = function () { var pl = b.closest(".cram-plan"), o = !pl.classList.contains("open"); pl.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); store.set("sina:cramOpen", o); }; });
    var art = app.querySelector(".hero-art"), cvh = document.getElementById("cad");
    if (art && cvh) { var excite = function () { art.classList.add("excited"); cvh.dataset.fast = "1"; clearTimeout(art._t); art._t = setTimeout(function () { art.classList.remove("excited"); delete cvh.dataset.fast; }, 2500); }; art.addEventListener("mouseenter", excite); art.addEventListener("click", excite); }
    var hi = document.getElementById("home-search"), hr = document.getElementById("home-results");
    function hs() {
      var q = hi.value.trim();
      if (q.length < 2) { hr.hidden = true; return; }
      hr.innerHTML = hitsHTML(searchHits(q)); hr.hidden = false;
    }
    hi.addEventListener("input", hs);
  }


  /* no midterm coming up for this year: the card lets you pick a subject and shows all its lectures, with how many
     of each lecture's questions you have right (the same counts as the midterm card) */
  /* The subjects this student sits in the January exams: this semester only, S1 for 1st year and S3
     for 2nd year. One definition, used by the revise card, the exam-prep checklist and the long shift,
     so the three cannot drift apart. */
  function examSubjects(all) {
    var subs = (all || progSubjects()).filter(function (s) { return subLectures(s).length; });
    var sem = subs.filter(function (x) { return x.semester === "S1" || x.semester === "S3"; });
    return sem.length ? sem : subs;
  }
  /* The card below carries the home page from the last midterm all the way to the January papers, so a fixed
     "Exam week" is wrong for most of that stretch. Same count and wording as the Exam preparation header. */
  function examEyebrow() {
    var when = nextExam(); if (!when) return "Revision";
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var d = Math.round((when - t0) / 864e5);
    if (d < 0) return "Revision";
    if (d === 0) return "Exam today";
    return (d === 1 ? "1 day" : d + " days") + " until " + examWhich(when);
  }
  function revSubjects() { return examSubjects(progSubjects().filter(function (s) { return s.groups && s.groups.some(function (g) { return g.items.some(function (it) { return S.lectures[it.id]; }); }); })); }
  function revCardHTML(sid) {
    var subs = revSubjects(); if (!subs.length) return "";
    if (!sid) { try { sid = localStorage.getItem("sinaui:revsub") || ""; } catch (e) {} }
    var s = subs.filter(function (x) { return x.id === sid; })[0] || subs[0];
    var m = { subject: s.id, subjects: [s.id], groups: s.groups.map(function (g) { return { name: g.name, items: g.items.filter(function (it) { return S.lectures[it.id]; }).map(function (it) { return it.id; }) }; }) };
    var rows = midRows(m), byId = {}, total = 0, done = 0; rows.forEach(function (r) { byId[r.id] = r; total += r.total; done += r.right; });
    var pct = !total ? 0 : done && done < total ? Math.min(99, Math.max(1, Math.round(done / total * 100))) : Math.round(done / total * 100);
    /* where to start: lectures on the final only, the least covered first, weighted by how much of the paper their block is worth */
    var wOf = {}; try { mockBlocks(s).blocks.forEach(function (b) { var per = (b.w || 0) / Math.max(1, b.lecs.length); b.lecs.forEach(function (l) { wOf[l] = per; }); }); } catch (e) {}
    var weak = rows.filter(function (r) { return r.cov < 1 && !lecOffFin(r.id); }).sort(function (a, b) { return (1 - b.cov) * (wOf[b.id] || 1) - (1 - a.cov) * (wOf[a.id] || 1); })[0];
    var openList = store.get("sina:revOpen", !(window.matchMedia && matchMedia("(max-width: 700px)").matches)), multi = m.groups.filter(function (g) { return g.items.length; }).length > 1;
    var list = m.groups.map(function (g) {
      if (!g.items.length) return "";
      return (multi ? '<h3 class="rev-g">' + esc(g.name) + "</h3>" : "") + '<ol class="cram-list">' + g.items.map(function (id) {
        var r = byId[id]; if (!r) return "";
        return '<li><a href="#/subject/' + s.id + "/questions/" + id + '"><span class="cl-t">' + esc(r.title) + '</span><span class="cl-bar"><i style="width:' + (r.total ? Math.round(r.cov * 100) : 0) + '%"></i></span><span class="cl-m">' + (r.total ? r.right + "/" + r.total : "No questions yet") + "</span></a></li>";
      }).join("") + "</ol>";
    }).join("");
    var hasPapers = (S.papers || []).some(function (x) { return x.subject === s.id; });
    return '<div class="mid-card rev-card" id="rev-card"><div class="mid-main"><p class="mid-eyebrow">' + esc(examEyebrow()) + '</p><h2>Revise by subject</h2>' +
      '<div class="rev-pick"><select id="rev-sub" aria-label="Subject">' + subs.map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? " selected" : "") + ">" + esc(x.name) + "</option>"; }).join("") + '</select><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<p class="meta">' + rows.length + " lecture" + (rows.length === 1 ? "" : "s") + " in " + esc(s.name) + '</p><div class="row"><a class="btn primary" href="#/subject/' + s.id + '">Open ' + esc(s.name) + '</a><a class="btn" href="#/practice/' + s.id + '">Practice questions</a>' + (hasPapers ? '<a class="btn" href="#/practice/' + s.id + '/papers">Past papers as quizzes</a>' : "") + (mockBlocks(s).blocks.length ? '<a class="btn" href="#/mocks/' + s.id + '">Mock exams</a>' : "") + "</div></div>" +
      '<div class="mid-side"><div class="mid-ring">' + heartRing(pct, done) + "<span>" + done + " of " + total + " questions right</span></div></div>" +
      '<div class="cram-plan rev-list' + (openList ? " open" : "") + '"><button type="button" class="cram-bar rev-bar" aria-expanded="' + openList + '"><span class="cb-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h7M10 18h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>' +
      '<span class="cb-txt"><span class="cb-t">All ' + rows.length + " lectures</span><span class=\"cb-s\">" + (weak ? "Next up: " + esc(weak.title) : "Every question answered right") + '</span></span><svg class="cb-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="cram-body"><div class="cram-inner">' + list + "</div></div></div>" +
      (weak ? '<a class="rev-next" href="#/subject/' + s.id + "/questions/" + weak.id + '">Start ' + esc(weak.title) + ' <span aria-hidden="true">&rarr;</span></a>' : "") + "</div>";
  }
  function wireRevCard() {
    var card = document.getElementById("rev-card"); if (!card) return;
    var sel = card.querySelector("#rev-sub");
    if (sel) sel.onchange = function () {
      try { localStorage.setItem("sinaui:revsub", sel.value); } catch (e) {}
      var tmp = document.createElement("div"); tmp.innerHTML = revCardHTML(sel.value);
      var nc = tmp.firstChild; card.replaceWith(nc); wireRevCard(); animateRings();
      var ns = nc.querySelector("#rev-sub"); if (ns) ns.focus({ preventScroll: true });
    };
    var bar = card.querySelector(".rev-bar");
    if (bar) bar.onclick = function () { var pl = bar.closest(".cram-plan"), o = !pl.classList.contains("open"); pl.classList.toggle("open", o); bar.setAttribute("aria-expanded", String(o)); store.set("sina:revOpen", o); };
  }

  /* Midterms */
  function examNote(m) { var t = (S.examNotes || {})[m.title]; return t ? '<p class="meta">' + esc(t) + "</p>" : ""; }
  function progMidterms() { var t = today(); return (S.midterms || []).filter(function (m) { return (m.program || S.DEFAULT_PROGRAM) === PROG && (!m.date || m.date >= t); }); }
  function midSubs(m) { return m.subjects || [m.subject]; }
  /* "Endocrine: 4 lectures set. Digestive: exact lectures not announced yet." */
  function midLine(m) {
    var n = 0; m.groups.forEach(function (g) { n += g.items.length; });
    if (m.tbc) return "Exact lectures not announced yet. For now this covers " + midScope(m) + ".";
    if (!m.part) return (n === 1 ? "1 lecture" : n + " lectures") + " on this exam.";
    return m.groups.map(function (g) { return g.name + ": " + (g.tbc ? "exact lectures not announced yet" : g.items.length + (g.items.length === 1 ? " lecture set" : " lectures set")); }).join(". ") + ".";
  }
  function midScope(m) {
    var subs = midSubs(m).map(subjectById).filter(Boolean), n = 0; m.groups.forEach(function (g) { n += g.items.length; });
    var what = m.auto ? "all of " + subs.map(function (x) { return x.name; }).join(" and ") : "the " + m.groups.map(function (g) { return g.name; }).join(" and ") + " chapter" + (m.groups.length > 1 ? "s" : "");
    return what + " (" + n + " lecture" + (n === 1 ? "" : "s") + ")";
  }
  function onMidterm(id) { return progMidterms().some(function (m) { return m.groups.some(function (g) { return g.items.indexOf(id) >= 0; }); }); }
  function lectureTitle(id) {
    var t = "";
    S.subjects.forEach(function (s) { (s.groups || []).forEach(function (g) { g.items.forEach(function (it) { if (it.id === id) t = it.title; }); }); });
    return t || (S.lectures[id] ? S.lectures[id].title : id);
  }
  /* #/midterm, #/midterm/<n>: one upcoming midterm at a time. Left: your preparation and the lectures; right: what classmates noted (js/community.js) */
  function midtermView(which) {
    var ms = progMidterms();
    if (!ms.length) { setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Midterms</p><h1>Midterms</h1><p>No midterm is listed for this year yet.</p></div>', "Midterms"); return; }
    var at = which != null && which !== "" && !isNaN(+which) ? +which : (function () { try { return +localStorage.getItem("sinaui:mid") || 0; } catch (e) { return 0; } })();
    at = Math.max(0, Math.min(ms.length - 1, at));
    try { localStorage.setItem("sinaui:mid", String(at)); } catch (e) {}
    var m = ms[at], dl = midDaysLeft(m), st = midStats(m), plan = midPlan(m, dl), nt = m.notes || {};
    var lids = []; m.groups.forEach(function (g) { g.items.forEach(function (id) { if (lids.indexOf(id) < 0) lids.push(id); }); });
    var tabs = ms.length > 1 ? '<div class="mt-tabs" role="tablist" aria-label="Upcoming midterms">' + ms.map(function (x, i) {
      return '<a role="tab" class="mt-tab" href="#/midterm/' + i + '" aria-selected="' + (i === at) + '"' + (i === at ? ' aria-current="page"' : "") + ">" + esc(x.title) + "</a>"; }).join("") + "</div>" : "";
    var when = "";
    if (m.date) { var dp = m.date.split("-"), dd = new Date(+dp[0], +dp[1] - 1, +dp[2]); when = dd.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
    var exam = dl !== null && dl >= 0 ? '<div class="mt-exam"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span><b>' +
      (dl === 0 ? "Exam today" : dl === 1 ? "Exam tomorrow" : "Exam in " + dl + " days") + "</b><span>" + esc(when) + "</span></span></div>" : "";
    var C = 2 * Math.PI * 42, frac = st.total ? st.done / st.total : 0;
    var ring = '<div class="mt-ring"><svg viewBox="0 0 100 100" role="img" aria-label="' + st.done + " of " + st.total + ' questions answered right"><circle cx="50" cy="50" r="42" class="bg"/><circle cx="50" cy="50" r="42" class="fg" stroke-dasharray="' + (C * frac).toFixed(1) + " " + C.toFixed(1) + '"/><text x="50" y="56">' + st.done + " / " + st.total + "</text></svg><span>answered right</span></div>";
    var first = plan.weak[0], sub = first && S.lectures[first.id] ? S.lectures[first.id].subject || m.subject : m.subject;
    var prepT = dl === 0 ? "Exam day" : !plan.left ? "Everything answered right once" : "Today: " + plan.weak.map(function (r) { return r.title; }).join(" and ");
    var prepL = dl === 0 ? "Skim the summaries and high-yield tabs; no new material." : dl === 1 ? "Last day: redo your mistakes and do one past paper in Exam mode." :
      !plan.left ? "Keep going with past papers in Exam mode." : "About " + plan.perDay + " questions a day covers every midterm question before the exam.";
    var papers = midSubs(m).length === 1 && (S.papers || []).some(function (x) { return x.subject === m.subject; });
    var prep = '<section class="mt-card" aria-labelledby="mt-prep"><p class="mt-k">Your preparation</p><div class="mt-prep">' + ring + '<div class="mt-plan"><h2 id="mt-prep">' + esc(prepT) + "</h2><p>" + esc(prepL) + '</p><div class="row">' +
      (first ? '<a class="btn primary" href="#/subject/' + sub + "/questions/" + first.id + '">Start today\u2019s session</a>' : '<a class="btn primary" href="#/practice/' + m.subject + '/lectures/midterm">Practise</a>') +
      '<a class="btn" href="#/weak/midterm">Weak-spot quiz</a>' + (papers ? '<a class="btn" href="#/practice/' + m.subject + '/papers">Past papers</a>' : "") + "</div></div></div></section>";
    var byId = {}; plan.rows.forEach(function (r) { byId[r.id] = r; });
    var lec = '<section class="mt-card" aria-labelledby="mt-lec"><h2 id="mt-lec">Lectures in this midterm</h2>' + (m.tbc || m.part ? '<p class="meta">' + esc(midLine(m)) + "</p>" : "") +
      m.groups.map(function (g) {
        return (m.groups.length > 1 ? '<p class="mt-grp">' + esc(g.name) + "</p>" : "") + '<ul class="mt-lecs">' + g.items.map(function (id) {
          var r = byId[id], note = nt[id] ? '<span class="mid-note">Only: ' + esc(nt[id]) + "</span>" : "";
          if (!S.lectures[id]) return '<li><span class="mt-lec soon"><b>' + esc(lectureTitle(id)) + "</b><span>Coming</span></span></li>";
          return '<li><a class="mt-lec" href="#/lecture/' + id + '"><b>' + esc(lectureTitle(id)) + "</b>" + note + "<span>" + (r ? r.total + " questions \u00b7 " + r.right + " right" : "") + '</span></a><span class="mt-chip" data-lec="' + esc(id) + '"></span></li>';
        }).join("") + "</ul>";
      }).join("") + "</section>";
    setView('<div class="wrap mt-page"><p class="crumbs"><a href="#/">Home</a> / Midterms</p>' + tabs +
      '<div class="mt-head"><div><h1>' + esc(m.title) + '</h1><p class="mt-meta">' + lids.length + (lids.length === 1 ? " lecture" : " lectures") + " \u00b7 " + st.total + " practice questions</p>" + examNote(m) + "</div>" + exam + "</div>" +
      '<div class="mt-grid"><div class="mt-col">' + prep + lec + '</div><div class="mt-talk-box" data-l="' + esc(lids.join(",")) + '"></div></div></div>', m.title);
    var box = app.querySelector(".mt-talk-box");
    if (window.SinaChat && SinaChat.midCard) SinaChat.midCard(box, lids); else box.remove();
  }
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
  /* final-exam scope: whole lectures in SINA.offExam, and questions on greyed-out slide content in SINA.finOff */
  var FOFF = null;
  function lecOffFin(lid) { return (S.offExam || []).indexOf(lid) > -1; }
  function qOffFin(lid, q) { if (lecOffFin(lid)) return true; if (!FOFF) { FOFF = {}; Object.keys(S.finOff || {}).forEach(function (l) { FOFF[l] = {}; S.finOff[l].forEach(function (k) { FOFF[l][k] = 1; }); }); } return !!(FOFF[lid] && FOFF[lid][qKey(q)]); }
  function newCount(ids) { var a = store.get("sina:asked", {}), n = 0; ids.forEach(function (id) { (S.lectures[id].mcqs || []).forEach(function (q) { if (!a[qKey(q)]) n++; }); }); return n; }
  function pickFresh(pool, want) {
    /* not-asked first, oldest-asked next, and each chosen lecture gets its fair share of the quiz */
    var a = store.get("sina:asked", {}), by = {}, ids = [], quota = {}, given = 0, rem = [], out = [];
    want = Math.min(want, pool.length);
    pool.forEach(function (q) { var id = q._lid || q._vl || "x"; if (!by[id]) { by[id] = []; ids.push(id); } by[id].push(q); });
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
    var finAll = store.get("sina:finAll", true), with3d = store.get("sina:m3dq", true), withDg = store.get("sina:diagq", true), has3d = s.groups.some(function (g) { return g.items.some(function (it) { return S.lectures[it.id] && (S.lectures[it.id].mcqs || []).some(function (q) { return q.m3d; }); }); });
    /* a lecture's questions: its own, then the past-paper questions on it that came up in 2 or more exams */
    function lecQs(id) { return (S.lectures[id].mcqs || []).concat((S.repeatByLec || {})[id] || []); }
    function qsOf(id) { return lecQs(id).filter(function (q) { return !(midOnly && ML[id] && qOffMid(id, q)) && !(q.m3d && !with3d) && !(isDiagQ(q) && !withDg) && !(!finAll && !lecOffFin(id) && qOffFin(id, q)); }); }
    /* a question shared by two lectures (e.g. one labelled picture for both ear lectures) counts once */
    function uniq(ids) { var seen = new Set(), out = []; ids.forEach(function (id) { qsOf(id).forEach(function (q) { if (!seen.has(q)) { seen.add(q); out.push(q); } }); }); return out; }
    function nQ(ids) { return uniq(ids).length; }
    function freshQ(ids) { var a = store.get("sina:asked", {}), n = 0; uniq(ids).forEach(function (q) { if (!a[qKey(q)]) n++; }); return n; }
    /* the picker: lecture groups with progress on the left; options (pick, which questions, how many, mode) in a panel
       on the right. On a phone the panel is a sheet that opens from the Start bar at the bottom. */
    var which = store.get("sina:pwhich", "all"), mode = store.get("sina:pmode", "practice");
    if (["10", "20", "40", "all"].indexOf(count) < 0) count = "20";
    function qState() { return { rt: store.get("sina:right", {}), asked: store.get("sina:asked", {}) }; }
    function keep(q, st) { var k = qKey(q); if (qIgnored(k)) return false; return which === "new" ? !st.asked[k] : which === "wrong" ? !!st.asked[k] && !st.rt[k] : which === "rep" ? !!(S.repeatSeen || {})[k] : true; }
    function lecStat(id, st) { var r = { total: 0, right: 0, asked: 0 }, seen = new Set(); qsOf(id).forEach(function (q) { if (seen.has(q)) return; seen.add(q); var k = qKey(q); r.total++; if (st.rt[k]) r.right++; if (st.asked[k]) r.asked++; }); return r; }
    function picker() {
      var st = qState(), stats = {}, ids = lecs.map(function (x) { return x.id; });
      ids.forEach(function (id) { stats[id] = lecStat(id, st); });
      var weakIds = ids.filter(function (id) { var r = stats[id]; return r.asked && r.right / r.total < 0.6; }), newIds = ids.filter(function (id) { return !stats[id].asked; });
      var CHEV = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var seg = function (k, opts, cur) { return '<div class="pq-seg" role="group" data-k="' + k + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + "</button>"; }).join("") + "</div>"; };
      var h = resumeBanner(function (r) { return /^mix:/.test(r.id) && r.id.slice(4).split(":")[0].split("+").every(function (x) { return S.lectures[x] && S.lectures[x].subject === s.id; }); }) + '<div class="pq-grid"><div class="pq-main">';
      s.groups.forEach(function (g, gi) {
        var its = g.items.filter(function (it) { return S.lectures[it.id]; });
        if (!its.length) return;
        var open = its.some(function (it) { return picked.indexOf(it.id) > -1; }) || !picked.length;
        h += '<section class="pq-g' + (open ? " open" : "") + '" data-g="' + gi + '"><div class="pq-gh"><input type="checkbox" class="gchk" data-g="' + gi + '" aria-label="All of ' + esc(g.name) + '"><button type="button" class="pq-gt" aria-expanded="' + open + '"><span class="pq-gn">' + esc(g.name) + '</span><span class="pq-gs" data-gs="' + gi + '"></span>' + CHEV + "</button></div>" +
          '<div class="pq-gl"><div class="pq-gi">' + its.map(function (it) {
            var r = stats[it.id], pc = r.total ? Math.round(r.right / r.total * 100) : 0;
            return '<label class="pq-l" data-id="' + it.id + '"><input type="checkbox" class="lchk" data-g="' + gi + '" value="' + it.id + '"' + (picked.indexOf(it.id) > -1 ? " checked" : "") + '><span class="pq-lt">' + esc(it.title) + (lecOffFin(it.id) ? ' <span class="qoff">Not on the final</span>' : "") + '</span><span class="pq-lm">' + r.right + "/" + r.total + '</span><span class="cl-bar"><i style="width:' + pc + '%"></i></span></label>';
          }).join("") + "</div></div></section>";
      });
      var hasSpot = spotTasks(ids).length, hasCase = casesOf(ids).length;
      h += '</div><aside class="pq-panel" id="pq-panel" aria-label="Practice options"><div class="pq-sh"><strong>Practice options</strong><button type="button" class="pq-x" aria-label="Close">&times;</button></div>' +
        '<p class="pq-sum"><strong id="pq-n"></strong><span id="pq-q"></span></p>' +
        '<p class="pq-k">Select lectures</p><div class="pq-chips">' + (mid ? '<button type="button" data-q="mid">Midterm lectures</button>' : "") + '<button type="button" data-q="weak">My weak lectures</button><button type="button" data-q="new">Lectures not started</button><button type="button" data-q="all">Every lecture</button></div>' +
        '<p class="pq-k">Questions from those lectures</p>' + seg("which", [["all", "All"], ["new", "Not seen"], ["wrong", "Still wrong"], ["rep", "Repeated in past papers"]], which) +
        '<p class="pq-k">How many</p>' + seg("count", [["10", "10"], ["20", "20"], ["40", "40"], ["all", "All"]], count) +
        '<p class="pq-k">Mode</p>' + seg("mode", [["practice", "Practice"], ["exam", "Exam"]], mode) +
        '<button class="btn primary pq-go" id="qstart" type="button">Start</button><p class="pq-hint" id="pq-hint" role="status"></p>' +
        '<div class="pq-more"><button type="button" class="pq-link" id="qmiss" hidden></button>' + (hasSpot ? '<button type="button" class="pq-link" id="qspot">Spotter: tap the structure</button>' : "") + (hasCase ? '<button type="button" class="pq-link" id="qcase">Clinical cases</button><p class="pq-hint pq-vb" id="pq-vb"></p>' : "") + '<button type="button" class="pq-link" data-q="none">Clear selection</button></div></aside></div>' +
        '<div class="pq-bar"><span class="pq-bt" id="pq-bt"></span><button class="btn primary" id="pq-open" type="button">Start</button></div><div class="pq-scrim" id="pq-scrim" hidden></div>';
      p.innerHTML = h;
      var boxes = p.querySelectorAll(".lchk"), panel = p.querySelector("#pq-panel"), grid = p.querySelector(".pq-grid"), scrim = p.querySelector("#pq-scrim"), hint = p.querySelector("#pq-hint");
      function q$(sel) { return panel.querySelector(sel) || p.querySelector(sel); }
      function sync() {
        picked = []; boxes.forEach(function (b) { if (b.checked) picked.push(b.value); });
        p.querySelectorAll(".pq-g").forEach(function (sec) {
          var gi = sec.dataset.g, mine = [].filter.call(boxes, function (b) { return b.dataset.g === gi; }), on = mine.filter(function (b) { return b.checked; }), g = sec.querySelector(".gchk");
          g.checked = on.length === mine.length && on.length > 0; g.indeterminate = on.length > 0 && on.length < mine.length;
          var t = 0, r = 0; mine.forEach(function (b) { t += stats[b.value].total; r += stats[b.value].right; });
          sec.querySelector(".pq-gs").textContent = (on.length ? on.length + " of " + mine.length + " picked · " : mine.length + " lecture" + (mine.length > 1 ? "s" : "") + " · ") + (t ? Math.round(r / t * 100) : 0) + "% right";
        });
        /* the weakest picked lecture gets a red dot: start there */
        var worst = picked.slice().sort(function (a, b) { var A = stats[a], B = stats[b]; return A.right / (A.total || 1) - B.right / (B.total || 1); })[0];
        p.querySelectorAll(".pq-l").forEach(function (l) { l.classList.toggle("first", picked.length > 1 && l.dataset.id === worst && stats[worst].right < stats[worst].total); });
        var pool = uniq(picked), n = pool.length, right = 0, avail = 0; pool.forEach(function (q) { var k = qKey(q); if (st.rt[k]) right++; if (keep(q, st)) avail++; });
        var go = count === "all" ? avail : Math.min(avail, +count);
        q$("#pq-n").textContent = picked.length ? picked.length + " lecture" + (picked.length > 1 ? "s" : "") : "No lecture picked";
        q$("#pq-q").textContent = picked.length ? n + " questions · " + right + " right" + (which !== "all" ? " · " + avail + (which === "new" ? " not seen" : which === "rep" ? " repeated in past papers" : " still wrong") : "") : "Tick lectures on the left, or use a quick pick.";
        q$("#qstart").textContent = !picked.length ? "Pick a lecture first" : !avail ? "No questions match" : (mode === "exam" ? "Start exam: " : "Start ") + go + " question" + (go === 1 ? "" : "s");
        p.querySelector("#pq-bt").textContent = picked.length ? picked.length + " lecture" + (picked.length > 1 ? "s" : "") + " · " + (which === "all" ? n : avail) + " questions" : "No lecture picked";
        var nm = picked.length ? missedDue(picked, lecQs).length : 0, qm = q$("#qmiss"); qm.hidden = !nm; qm.textContent = "Review missed (" + nm + ")";
        var qs2 = q$("#qspot"); if (qs2) qs2.hidden = !spotTasks(picked).length;
        var qc2 = q$("#qcase"), cpk = casesOf(picked), vbk = cpk.filter(function (c) { return S.vbank && S.vbank.indexOf(c) > -1; });
        if (qc2) { qc2.hidden = !cpk.length; qc2.textContent = vbk.length ? "Clinical case block (" + Math.min(40, vbk.length) + " of " + vbk.length + ")" : "Clinical cases"; }
        var vbp = q$("#pq-vb"); if (vbp) { var vst = store.get("sina:vb", {}), dn = 0, rt0 = 0; vbk.forEach(function (c) { var e = vst[c.id]; if (e) { dn++; rt0 += e[0]; } });
          vbp.textContent = vbk.length ? "Case bank: " + dn + " of " + vbk.length + " done" + (dn ? ", " + Math.round(rt0 / dn * 100) + "% right the first time" : "") : ""; vbp.hidden = !vbk.length; }
        hint.textContent = "";
      }
      /* on a phone the sheet is moved to <body> while open, so it sits above the header and tab bar; dock() puts it back */
      function outside(e) { if (panel.classList.contains("open") && !panel.contains(e.target)) { e.preventDefault(); e.stopPropagation(); openSheet(false); } }
      function dock() {
        document.removeEventListener("pointerdown", outside, true); window.removeEventListener("hashchange", dock);
        panel.classList.remove("open"); scrim.hidden = true; document.body.classList.remove("noscroll", "pq-open");
        if (panel.parentNode === document.body) { if (grid.isConnected) { grid.appendChild(panel); p.appendChild(scrim); } else { panel.remove(); scrim.remove(); } }
      }
      function openSheet(o) {
        if (!o) { dock(); var ob = p.querySelector("#pq-open"); if (ob) ob.focus({ preventScroll: true }); return; }
        document.body.appendChild(scrim); document.body.appendChild(panel); void panel.offsetWidth;
        panel.classList.add("open"); scrim.hidden = false; document.body.classList.add("noscroll", "pq-open");
        document.addEventListener("pointerdown", outside, true); window.addEventListener("hashchange", dock);
        var f = panel.querySelector(".pq-x"); if (f) f.focus({ preventScroll: true });
      }
      boxes.forEach(function (b) { b.addEventListener("change", sync); });
      p.querySelectorAll(".gchk").forEach(function (g) { g.addEventListener("change", function () { boxes.forEach(function (b) { if (b.dataset.g === g.dataset.g) b.checked = g.checked; }); var sec = g.closest(".pq-g"); if (g.checked) { sec.classList.add("open"); sec.querySelector(".pq-gt").setAttribute("aria-expanded", "true"); } sync(); }); });
      p.querySelectorAll(".pq-gt").forEach(function (b) { b.addEventListener("click", function () { var sec = b.closest(".pq-g"), o = !sec.classList.contains("open"); sec.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); }); });
      p.querySelectorAll("[data-q]").forEach(function (b) {
        b.addEventListener("click", function () {
          var q = b.dataset.q, want = q === "all" ? ids : q === "mid" ? [].concat.apply([], mid.groups.map(function (g) { return g.items; })) : q === "weak" ? weakIds : q === "new" ? newIds : [];
          if ((q === "weak" || q === "new") && !want.length) { sync(); hint.textContent = q === "weak" ? "No weak lecture yet: a lecture counts as weak once you have answered some of its questions and got under 60% right." : "You have started every lecture."; return; }
          boxes.forEach(function (x) { x.checked = want.indexOf(x.value) > -1; });
          p.querySelectorAll(".pq-g").forEach(function (sec) { var o = [].some.call(sec.querySelectorAll(".lchk"), function (x) { return x.checked; }); if (want.length) { sec.classList.toggle("open", o); sec.querySelector(".pq-gt").setAttribute("aria-expanded", String(o)); } });
          sync();
        });
      });
      p.querySelectorAll(".pq-seg").forEach(function (sg) {
        sg.querySelectorAll("button").forEach(function (b) {
          b.addEventListener("click", function () {
            sg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
            var k = sg.dataset.k, v = b.dataset.v;
            if (k === "which") { which = v; store.set("sina:pwhich", v); } else if (k === "count") { count = v; store.set("sina:qcount", v); } else { mode = v; store.set("sina:pmode", v); }
            sync();
          });
        });
      });
      q$("#qstart").addEventListener("click", function () {
        if (!picked.length) { hint.textContent = "Tick at least one lecture first."; return; }
        var stt = qState(); if (!uniq(picked).some(function (q) { return keep(q, stt); })) { hint.textContent = which === "new" ? "You have seen every question in these lectures. Switch to All or Still wrong." : "Nothing left to redo here: every question you answered, you got right at least once. Switch to All or Not seen."; return; }
        dock(); start(mode === "exam");
      });
      p.querySelector("#pq-open").addEventListener("click", function () { openSheet(true); });
      p.querySelector(".pq-x").addEventListener("click", function () { openSheet(false); });
      panel.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) openSheet(false); });
      q$("#qmiss").addEventListener("click", function () { dock(); startMissed(); });
      var qsp = q$("#qspot"); if (qsp) qsp.addEventListener("click", function () {
        dock(); store.set(key, picked);
        p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">&larr; Change lectures</button><span class="meta">Spotter · ' + esc(picked.length === 1 ? lectureTitle(picked[0]) : picked.length + " lectures") + '</span></div><div id="quiz"></div>';
        p.querySelector("#qback").addEventListener("click", picker);
        spotterPanel(p.querySelector("#quiz"), picked, picker); window.scrollTo(0, 0);
      });
      var qcs = q$("#qcase"); if (qcs) qcs.addEventListener("click", function () { dock(); startCases(); });
      sync();
    }
    /* clinical cases: each patient's questions stay together, the patients come in a random order */
    function typeOpts() {
      var o = [["all", "All types"], ["new", "Not seen"], ["wrong", "Still wrong"], ["rep", "Repeated in past papers"]];
      var nc = casesOf(picked).length; if (nc) o.push(["cases", "Clinical cases (" + nc + ")"]);
      return o;
    }
    function startCases() {
      store.set(key, picked);
      var pool = [], vbs = [], cs = casesOf(picked);
      shuffle(cs).forEach(function (c) {
        if (c.qs.length === 1 && S.vbank && S.vbank.indexOf(c) > -1) { vbs.push(c); return; }
        c.qs.forEach(function (q, j) { var d = shuffleQ(q); d.case = { id: c.id, title: c.title, stem: c.stem, img: c.img, n: j + 1, of: c.qs.length, src: c.source, dx: c.dx }; d._from = lectureTitle(c.lecs[0]); pool.push(d); });
      });
      /* the bank: a block of up to 40 vignettes, not seen first, each lecture getting its fair share */
      var vq = vbs.map(function (c) { var q = c.qs[0], d = {}; for (var k in q) d[k] = q[k]; d._k = qKey(q); d._vl = c.lecs[0]; d.case = { id: c.id, v: 1, teach: !!c.teach, title: c.title, stem: c.stem, img: c.img, n: 1, of: 1, src: c.source, dx: c.dx, off: vbOff(c), mix: vbMix(c) }; d._from = lectureTitle(c.lecs[0]); return d; });
      if (vq.length) pool = pickFresh(vq, 40).map(shuffleQ).concat(pool);
      p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">&larr; Change lectures</button><span class="meta">' + (vq.length ? "Clinical case block, " + pool.length + " questions" : "Clinical cases") + '</span></div><div id="quiz"></div>';
      p.querySelector("#qback").addEventListener("click", picker);
      /* the same type menu as the practice set, so a student can switch back to the lecture questions */
      var cqt = p.querySelector(".quiz-top"), csel = document.createElement("select");
      csel.className = "qt-count qt-which"; csel.setAttribute("aria-label", "Type of questions");
      typeOpts().forEach(function (o) { var e = document.createElement("option"); e.value = o[0]; e.textContent = o[1]; if (o[0] === "cases") e.selected = true; csel.appendChild(e); });
      csel.addEventListener("change", function () { which = csel.value; store.set("sina:pwhich", which); start(mode === "exam"); });
      cqt.insertBefore(csel, cqt.querySelector(".meta"));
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
      /* leaving out questions not on the final never empties a set: lectures picked that are wholly off the final keep theirs */
      var finSkip = !finAll && picked.some(function (id) { return lecQs(id).some(function (q) { return !qOffFin(id, q); }); });
      picked.forEach(function (id) {
        var L = S.lectures[id], fig = L.visual && L.visual.figure;
        lecQs(id).forEach(function (q) {
          if (q.target && !fig) return;
          if (seenQ.has(q)) return; seenQ.add(q);
          if (qIgnored(qKey(q))) return;
          if (q.m3d && !with3d) return;
          if (isDiagQ(q) && !withDg) return;
          var off = ML[id] && qOffMid(id, q), fin = qOffFin(id, q);
          if (off && midOnly) return;
          if (fin && finSkip) return;
          var c = {}; for (var k in q) c[k] = q[k];
          if (off) c._off = 1;
          if (fin) c._fin = 1;
          c._fig = fig; c._lid = id; c._from = picked.length > 1 ? lectureTitle(id) : ""; pool.push(c);
        });
      });
      if (which !== "all") { var stq = qState(), kept = pool.filter(function (q) { return keep(q, stq); }); if (kept.length) pool = kept; }
      var cand = pool.slice();
      pool = pickFresh(pool, count === "all" ? pool.length : Math.max(1, +count || 20));
      var seenKey = "sina:seen:" + picked.slice().sort().join("+");
      pool = pool.map(shuffleQ); store.set(seenKey, true);   /* always mix the option order, so the right answer is not always in the same place */
      /* questions you got wrong and are due again come first in the set, so a session opens with the revision
         rather than burying it behind twenty new questions */
      if (!exam) {
        var dueK = {}; missedDue(picked, lecQs).forEach(function (q) { dueK[qKey(q)] = 1; });
        if (Object.keys(dueK).length) {
          var first = [], rest = [];
          pool.forEach(function (q) { (dueK[qKey(q)] ? first : rest).push(q); });
          pool = first.concat(rest);
        }
      }
      p.innerHTML = '<div class="quiz-top"><button class="btn small-btn" id="qback" type="button">' + (picked.length === 1 ? "+ Add more lectures" : "&larr; Change lectures") + '</button><span class="meta"' + (picked.length > 1 ? ' title="' + esc(picked.map(lectureTitle).join(", ")) + '"' : "") + ">" + (picked.length === 1 ? esc(lectureTitle(picked[0])) : "") + '</span></div><div id="quiz"></div>';
      p.querySelector("#qback").addEventListener("click", function () { lecDialog(exam); });
      /* Which questions are in the set, shown in the quiz itself: a student who comes straight from the Exam prep
         checklist never passes through the picker. Which mode is set there and not repeated here. */
      (function () {
        var qt = p.querySelector(".quiz-top");
        var mk = function (cls, label, opts, cur, onPick) {
          var sel2 = document.createElement("select");
          sel2.className = cls; sel2.setAttribute("aria-label", label);
          opts.forEach(function (o) { var e = document.createElement("option"); e.value = o[0]; e.textContent = o[1]; if (o[0] === cur) e.selected = true; sel2.appendChild(e); });
          sel2.addEventListener("change", function () { if (onPick(sel2.value) !== false) start(mode === "exam"); });
          qt.insertBefore(sel2, qt.querySelector(".meta"));
        };
        /* left: which kind of questions, right: how many, so the two never read the same */
        mk("qt-count qt-which", "Type of questions", typeOpts(), which,
          function (v) { if (v === "cases") { startCases(); return false; } which = v; store.set("sina:pwhich", v); });
        mk("qt-count", "Number of questions", [["10", "10 questions"], ["20", "20 questions"], ["40", "40 questions"], ["all", "All " + cand.length + " questions"]], count,
          function (v) { count = v; store.set("sina:qcount", v); });
      })();
      /* 3D model questions on or off, from inside the quiz */
      if (picked.some(function (id) { return (S.lectures[id].mcqs || []).some(function (q) { return q.m3d; }); })) {
        var qt3 = p.querySelector(".quiz-top"), tb = document.createElement("button");
        tb.className = "btn small-btn m3d-tgl" + (with3d ? " on" : ""); tb.type = "button"; tb.setAttribute("aria-pressed", String(with3d));
        tb.textContent = "3D questions: " + (with3d ? "on" : "off");
        tb.addEventListener("click", function () { with3d = !with3d; store.set("sina:m3dq", with3d); start(exam); });
        qt3.insertBefore(tb, qt3.querySelector(".meta"));
      }
      /* questions built on a diagram: some students would rather go without them */
      if (picked.some(function (id) { return lecQs(id).some(isDiagQ); }) || !withDg) {
        var qtd = p.querySelector(".quiz-top"), db = document.createElement("button");
        db.className = "btn small-btn m3d-tgl dg-tgl" + (withDg ? " on" : ""); db.type = "button"; db.setAttribute("aria-pressed", String(withDg));
        db.textContent = "Diagram questions: " + (withDg ? "on" : "off");
        db.addEventListener("click", function () { withDg = !withDg; store.set("sina:diagq", withDg); start(exam); });
        qtd.insertBefore(db, qtd.querySelector(".meta"));
      }
      /* questions not on the final: shown with a label, or left out */
      if (picked.some(function (id) { return lecQs(id).some(function (q) { return qOffFin(id, q); }); }) && picked.some(function (id) { return lecQs(id).some(function (q) { return !qOffFin(id, q); }); })) {
        var qtf = p.querySelector(".quiz-top"), fb = document.createElement("button");
        fb.className = "btn small-btn m3d-tgl fin-tgl" + (finAll ? " on" : ""); fb.type = "button"; fb.setAttribute("aria-pressed", String(!finAll));
        fb.textContent = finAll ? "Leave out questions not on the final" : "Show questions not on the final";
        fb.addEventListener("click", function () { finAll = !finAll; store.set("sina:finAll", finAll); start(exam); });
        qtf.insertBefore(fb, qtf.querySelector(".meta"));
      }
      var nMiss = missedDue(picked, lecQs).length;
      if (nMiss && !exam) { var qtm = p.querySelector(".quiz-top"), mb2 = document.createElement("button"); mb2.className = "btn small-btn qt-miss"; mb2.type = "button"; mb2.textContent = "Review missed (" + nMiss + ")"; mb2.addEventListener("click", startMissed); qtm.insertBefore(mb2, qtm.querySelector(".meta")); }
      var set = { id: "mix:" + picked.slice().sort().join("+") + ":" + count + (with3d ? "" : ":no3d") + (withDg ? "" : ":nodg") + (finAll ? "" : ":nofin") + (which !== "all" ? ":" + which : ""), mcqs: pool };
      /* warm-up: only for practice (never an exam), and only when the lectures have enough flashcards */
      var nCards = 0; picked.forEach(function (id) { (S.lectures[id].cards || []).forEach(function (c) { if (c && (c.type === "text" || c.type === "cloze")) nCards++; }); });
      if (!exam && nCards >= 4 && cand.length >= 4) {
        var qtw = p.querySelector(".quiz-top"), wb = document.createElement("button");
        wb.className = "btn small-btn"; wb.type = "button"; wb.id = "wubtn"; wb.textContent = "Warm up first";
        wb.addEventListener("click", function () {
          wb.remove();
          warmUp(p.querySelector("#quiz"), picked, cand, pool.length, function (wpool) {
            if (!wpool) { questionsPanel(p.querySelector("#quiz"), set); return; }
            questionsPanel(p.querySelector("#quiz"), { id: "warm:" + picked.slice().sort().join("+"), _title: "Quiz after warm-up", mcqs: wpool });
            window.scrollTo(0, 0);
          });
          window.scrollTo(0, 0);
        });
        qtw.insertBefore(wb, qtw.querySelector(".meta"));
      }
      tidyBar(p, picked);
      if (exam) examIntro(p.querySelector("#quiz"), set, picker); else questionsPanel(p.querySelector("#quiz"), set);
      window.scrollTo(0, 0);
    }
    /* the bar keeps the two lists, the rest goes under one "Options" button with a line on what each does */
    function isDiagQ(q) { return !!(q && (q.target || q.flow || q.occ)); }
    function tidyBar(p, picked) {
      var qt = p.querySelector(".quiz-top"), meta = qt.querySelector(".meta");
      var lec = document.createElement("p"); lec.className = "qt-lec";
      lec.textContent = picked.length === 1 ? lectureTitle(picked[0]) : picked.length + " lectures";
      if (picked.length > 1) lec.title = picked.map(lectureTitle).join(", ");
      qt.parentNode.insertBefore(lec, qt);
      if (meta) meta.remove();
      var notes = [
        ["#qback", picked.length === 1 ? "Practise this lecture together with other ones." : "Pick other lectures for this quiz."],
        [".fin-tgl", "Questions on parts the teacher said won't be asked."],
        ["#wubtn", "A few flashcards before the quiz so the lecture is fresh in your head."],
        [".dg-tgl", "Questions where you name a part of a diagram. Turn them off if you'd rather have only text."],
        [".m3d-tgl:not(.fin-tgl):not(.dg-tgl)", "Questions where you name parts on a 3D model."],
        [".qt-miss", "Questions you got wrong before that are due for another try."]
      ];
      var box = document.createElement("div"); box.className = "qt-opts"; box.id = "qt-opts"; box.hidden = true;
      notes.forEach(function (n) {
        var b = qt.querySelector(n[0]); if (!b) return;
        var row = document.createElement("div"); row.className = "qt-opt";
        var d = document.createElement("span"); d.className = "meta"; d.textContent = n[1];
        row.appendChild(b); row.appendChild(d); box.appendChild(row);
        if (b.id === "wubtn") b.addEventListener("click", function () { row.remove(); box.hidden = true; ob.setAttribute("aria-expanded", "false"); });
      });
      var ob = document.createElement("button"); ob.type = "button"; ob.className = "btn small-btn qt-optbtn"; ob.textContent = "Options";
      ob.setAttribute("aria-controls", "qt-opts"); ob.setAttribute("aria-expanded", "false");
      ob.addEventListener("click", function () { box.hidden = !box.hidden; ob.setAttribute("aria-expanded", String(!box.hidden)); });
      qt.appendChild(ob); qt.appendChild(box);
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
    var expSync = function () { var ds = p.querySelectorAll(".lec-acc"), n = 0; ds.forEach(function (d) { if (d.open) n++; }); p.querySelectorAll(".exp button").forEach(function (x) { x.disabled = x.dataset.x === "1" ? n === ds.length : n === 0; }); };   /* grey out the button that would change nothing */
    p.querySelectorAll(".exp button").forEach(function (b) { b.addEventListener("click", function () { p.querySelectorAll(".lec-acc").forEach(function (d) { d.open = b.dataset.x === "1"; }); expSync(); }); });
    p.querySelectorAll(".lec-acc").forEach(function (d) { d.addEventListener("toggle", expSync); }); expSync();
    if (arg) { var t = document.getElementById("acc-" + arg); if (t) setTimeout(function () { t.scrollIntoView({ block: "start" }); }, 30); }
  }
  /* High yield: one lecture at a time. The list is an index of lectures that have notes; opening one shows that
     lecture's notes on their own, instead of every lecture's notes stacked on one page. */
  function subHighYieldPanel(p, s, arg) {
    var lecs = subLectures(s).filter(function (x) { var l = S.lectures[x.id]; return l && l.highYield && l.highYield.length; });
    var one = arg && lecs.filter(function (x) { return x.id === arg; })[0];
    if (one) {
      var lec = S.lectures[one.id], i = lecs.indexOf(one), prev = lecs[i - 1], next = lecs[i + 1];
      var back = "#/subject/" + s.id + "/highyield";
      p.innerHTML = '<p class="hy-back"><a href="' + back + '">\u2190 All high yield in ' + esc(s.name || s.id) + "</a></p>" +
        '<h2 class="hy-h">' + esc(one.title) + "</h2>" +
        '<p class="meta hy-sub">' + lec.highYield.length + " note" + (lec.highYield.length === 1 ? "" : "s") +
          ' \u00b7 <a href="#/lecture/' + esc(one.id) + '">Open the lecture</a></p>' +
        '<div id="hy-one"></div>' +
        '<nav class="hy-nav">' + (prev ? '<a class="btn" href="#/subject/' + s.id + "/highyield/" + esc(prev.id) + '">\u2190 ' + esc(prev.title) + "</a>" : "") +
          (next ? '<a class="btn" href="#/subject/' + s.id + "/highyield/" + esc(next.id) + '">' + esc(next.title) + " \u2192</a>" : "") + "</nav>";
      highYieldPanel(p.querySelector("#hy-one"), lec, true);
      return;
    }
    var lastG = null, h = '<p class="lede-s">Quick revision notes, one lecture at a time: key facts, clinical links and memory aids.</p><ul class="hy-index">';
    lecs.forEach(function (x) {
      if (x.group !== lastG) { h += '</ul><h2 class="group-title">' + esc(x.group) + '</h2><ul class="hy-index">'; lastG = x.group; }
      var n = S.lectures[x.id].highYield.length;
      h += '<li><a href="#/subject/' + s.id + "/highyield/" + esc(x.id) + '"><span class="hyi-t">' + esc(x.title) + '</span><span class="qn">' + n + " note" + (n === 1 ? "" : "s") + "</span></a></li>";
    });
    p.innerHTML = h + "</ul>";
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
    if (sub && sub.status === "later") {   /* closed subjects open again after the S3 exams */
      setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a></p><h1>' + esc(sub.name) + '</h1><p class="lede">This subject opens after the S3 exams, once its lectures are checked against this year\'s course.</p><p><a class="btn" href="#/">Back to home</a></p></div>', sub.name); return;
    }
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
      /* the Revised button sits on its own line, so joining it with a middot left a separator dangling
         at the end of the professor's name */
      '<p class="meta lec-meta">' + [who ? '<span class="lm-who">' + esc(who) + "</span>" : "", onMidterm(id) ? '<span class="pill mid">Midterm</span>' : ""].filter(Boolean).join("") + revisedHTML(id, false) + "</p>" +
      '<div class="tabs sticky" role="tablist" aria-label="Lecture sections">' + TABS.map(function (t) {
        return '<button class="tab" role="tab" id="tab-' + t[0] + '" aria-selected="' + (t[0] === tab) + '" data-tab="' + t[0] + '">' + t[1] + "</button>";
      }).join("") + '</div><div id="panel" role="tabpanel" aria-labelledby="tab-' + tab + '"></div>' + prevNextHTML(sub, id) + psaHTML() + "</div>";
    setView(html, lec.title);
    wireTabs(app); wireRevised(app.querySelector(".lec-meta"), id);
    var panel = document.getElementById("panel");
    ({ summary: summaryPanel, cards: cardsPanel, deeper: deeperPanel })[tab](panel, lec, secN);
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
      /* the filter only earns its place when there is more than one kind of note to filter */
      (Object.keys(counts).length > 1 ? '<div class="hy-filter" role="group" aria-label="Show">' +
        '<button class="chip hy-f" data-f="all" aria-pressed="true">All (' + lec.highYield.length + ')</button>' +
        order.filter(function (t) { return counts[t]; }).map(function (t) {
          return '<button class="chip hy-f" data-f="' + t + '" aria-pressed="false"><span class="hy-dot hy-' + t + '"></span>' + HYT[t] + " (" + counts[t] + ")</button>";
        }).join("") + "</div>" : "") +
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
      /* the long note at the foot of the page says this too, so only one of them is shown: the short
         line takes over once the student has closed that one for good */
      '<div id="sum-body">' + (store.get("sina:psaDismissed", false) ? '<p class="buildnote">' + ICON.info + "Built from the lecture slides. If your professor says otherwise, trust your professor.</p>" : "") + slideNotesHTML(lec.id);
    if (lec.summary.length > 3) h += '<details class="toc"><summary>On this page</summary><ol>' + lec.summary.map(function (s, i) { return '<li><button type="button" data-to="sec-' + i + '">' + esc(s.title) + "</button></li>"; }).join("") + '<li><button type="button" data-to="sec-key">Key points</button></li></ol></details>';
    lec.summary.forEach(function (s, i) { h += '<h2 id="sec-' + i + '">' + esc(s.title) + "</h2>" + s.html + sumClipsHTML(s); });
    h += "<h2 id='sec-key'>Key points</h2><ul class='exam-list'>" + lec.exam.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
    h += (lec.sources && lec.sources.length)
      ? '<div class="foot"><p>Facts on this page were checked against these references' + (lec.verified ? " (last check " + esc(lec.verified) + ")" : "") + ". Student flashcard sets were used only as a secondary consistency check.</p><ul class='sources'>" + lec.sources.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + "</a></li>"; }).join("") + "</ul></div>"
      : '<div class="foot"><p>Built from the lecture slides' + (lec.verified ? " (last check " + esc(lec.verified) + ")" : "") + ". Outside references will be added with the full version.</p></div>";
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

  /* ---------- reference pictures: a small carousel, broken pictures drop out ---------- */

  /* Source slides: Drive preview can fail on big or heavy files (often PowerPoints),
     so every Drive source also gets a direct download link. */
  function driveId(u) { var m = /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,})/.exec(u || ""); return m ? m[1] : ""; }
  /* One "Download lecture" button instead of the long source line. The professor's name
     (taken from the source note) sits beside it in small text. */
  function lecturer(lec) {
    var m = /\(([^()]*)\)\s*$/.exec(lec.sourceFile || "");
    if (!m) return "";
    var p = m[1].split(/,\s*/).filter(function (x) { return /^(Prof|Pr|Dr)\b/.test(x); });
    return p.join(", ");
  }
  function sourceLine(lec) {
    var who = lecturer(lec);
    var id = driveId(lec.sourceUrl), ppt = /\.pptx?\b/i.test(lec.sourceFile || "");
    if (!id && !lec.sourcePdf) return who ? '<p class="meta">' + esc(who) + "</p>" : "";
    if (lec.sourcePdf) ppt = false;
    var fname = (lectureTitle(lec.id) || lec.title || "lecture").replace(/[\\/:*?"<>|]+/g, "") + ".pdf";
    return '<p class="srcline"><a class="dlbtn" href="' + (lec.sourcePdf ? esc(lec.sourcePdf) : "https://drive.google.com/uc?export=download&amp;id=" + esc(id)) + '"' + (lec.sourcePdf ? ' data-pdf="' + esc(lec.sourcePdf) + '" data-name="' + esc(fname) + '" download="' + esc(fname) + '"' : ' target="_blank" rel="noopener"') + ' title="' + esc(lec.sourceFile || "") + '">' +
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>' +
      "Download lecture" + (ppt ? " (PowerPoint)" : "") + "</a>" + (who ? '<span class="srcwho">' + esc(who) + "</span>" : "") + "</p>";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-pdf]"); if (!a || !window.fetch || !window.Blob) return;
    e.preventDefault(); if (a.dataset.busy) return;
    var lab = a.lastChild, old = lab && lab.nodeType === 3 ? lab.nodeValue : null; a.dataset.busy = "1";
    function say(t) { if (old !== null) lab.nodeValue = t; }
    function done() { delete a.dataset.busy; if (old !== null) lab.nodeValue = old; }
    say("Preparing the PDF…");
    fetch(a.dataset.pdf).then(function (r) { if (!r.ok) throw new Error("net"); return r.blob(); }).then(function (b) {
      var name = a.dataset.name || "lecture.pdf", file = null;
      try { file = new File([b], name, { type: "application/pdf" }); } catch (err) {}
      var touch = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) || /Android/.test(navigator.userAgent);
      if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file] }).catch(function (err) { if (!err || err.name !== "AbortError") throw err; });
      }
      var u = URL.createObjectURL(b), l = document.createElement("a"); l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
    }).then(done, function () { done(); window.open(a.getAttribute("href"), "_blank"); });
  });
  function galleryImages(v) { return (v.images && v.images.length ? v.images : (v.image ? [v.image] : [])).filter(function (im) { return im && im.src; }); }
  function galleryHTML(v) {
    var ims = galleryImages(v); if (!ims.length) return "";
    return "<h2 style='margin-top:0'>Reference pictures</h2><div class='gallery' data-ims='" + esc(JSON.stringify(ims)).replace(/'/g, "&#39;") + "'></div>";
  }
  function commonsPage(src) { var m = /Special:FilePath\/([^?]+)/.exec(src); return m ? "https://commons.wikimedia.org/wiki/File:" + m[1] : src; }
  function wireGallery(root) {
    root.querySelectorAll(".gallery").forEach(function (g) {
      if (g.dataset.wired) return; g.dataset.wired = "1";
      var ims = JSON.parse(g.getAttribute("data-ims").replace(/&#39;/g, "'")), i = 0, x0 = null;
      function draw() {
        if (!ims.length) { g.innerHTML = "<p class='src'>The pictures could not load. They need an internet connection.</p>"; return; }
        if (i >= ims.length) i = 0;
        var im = ims[i], many = ims.length > 1;
        g.innerHTML = "<figure class='fig gfig'><div class='gstage'>" +
          (many ? "<button type='button' class='gnav prev' aria-label='Previous picture'>&#8249;</button>" : "") +
          "<img src='" + esc(im.src) + "' alt='" + esc(im.alt || im.caption || "") + "'>" +
          (many ? "<button type='button' class='gnav next' aria-label='Next picture'>&#8250;</button>" : "") +
          "</div><figcaption>" + (many ? "<span class='gcount'>" + (i + 1) + " / " + ims.length + "</span>" : "") + esc(im.caption || "") +
          " <a href='" + esc(commonsPage(im.src)) + "' target='_blank' rel='noopener'>Full size</a>" + (im.credit ? "<span class='gcredit'>" + esc(im.credit) + "</span>" : "") + "</figcaption>" +
          (many ? "<div class='gdots' role='group' aria-label='Choose a picture'>" + ims.map(function (m, n) { return "<button type='button' data-n='" + n + "' aria-label='Picture " + (n + 1) + ": " + esc(m.caption || "") + "' aria-pressed='" + (n === i) + "'></button>"; }).join("") + "</div>" : "") +
          "</figure>";
        var img = g.querySelector("img");
        img.addEventListener("error", function () { ims.splice(i, 1); draw(); });
        var pv = g.querySelector(".prev"), nx = g.querySelector(".next");
        if (pv) pv.addEventListener("click", function () { go(-1); });
        if (nx) nx.addEventListener("click", function () { go(1); });
        g.querySelectorAll(".gdots button").forEach(function (b) { b.addEventListener("click", function () { i = +b.dataset.n; draw(); }); });
      }
      function go(d) { i = (i + d + ims.length) % ims.length; draw(); var b = g.querySelector(d < 0 ? ".prev" : ".next"); if (b) b.focus(); }
      g.addEventListener("keydown", function (e) { if (ims.length < 2) return; if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1); });
      g.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      g.addEventListener("touchend", function (e) { if (x0 === null || ims.length < 2) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1); x0 = null; });
      draw();
    });
  }

  /* mind map: root + colour-coded branches; nodes are "text" or ["text", [children]] */
  function mmNode(n, depth) {
    var label = Array.isArray(n) ? n[0] : n, kids = Array.isArray(n) ? (n[1] || []) : [];
    if (!kids.length) return '<li class="mm-leaf">' + esc(label) + "</li>";
    return '<li class="mm-sub"><button type="button" class="mm-tog" aria-expanded="false"><span class="mm-caret" aria-hidden="true"></span>' + esc(label) +
      '</button><ul class="mm-kids" hidden>' + kids.map(function (k) { return mmNode(k, depth + 1); }).join("") + "</ul></li>";
  }
  function mindmapHTML(mm) {
    if (!mm || !mm.branches) return "";
    return '<h2 style="margin-top:0">Mind map</h2><p class="meta">The whole lecture at a glance. Tap a branch to open it.</p>' +
      '<div class="mm"><div class="mm-tools"><button type="button" class="btn mm-all" data-open="1">Expand all</button><button type="button" class="btn mm-all" data-open="0">Collapse all</button></div>' +
      '<div class="mm-root">' + esc(mm.root) + '</div><div class="mm-branches">' +
      mm.branches.map(function (b, i) {
        var label = Array.isArray(b) ? b[0] : b, kids = Array.isArray(b) ? (b[1] || []) : [];
        return '<div class="mm-branch" style="--mmc:var(--mm' + (i % 6 + 1) + ')"><button type="button" class="mm-head mm-tog" aria-expanded="false"><span class="mm-caret" aria-hidden="true"></span>' + esc(label) +
          (kids.length ? '<span class="mm-n">' + kids.length + "</span>" : "") + '</button><ul class="mm-kids" hidden>' + kids.map(function (k) { return mmNode(k, 1); }).join("") + "</ul></div>";
      }).join("") + "</div></div>";
  }
  function wireMindmap(p) {
    function set(btn, open) { btn.setAttribute("aria-expanded", String(open)); var ul = btn.nextElementSibling; if (ul) ul.hidden = !open; }
    p.querySelectorAll(".mm-tog").forEach(function (b) { b.addEventListener("click", function () { set(b, b.getAttribute("aria-expanded") !== "true"); }); });
    p.querySelectorAll(".mm-all").forEach(function (b) { b.addEventListener("click", function () { var o = b.dataset.open === "1"; p.querySelectorAll(".mm-tog").forEach(function (t) { set(t, o); }); }); });
  }


  /* ---------- mind map: radial map (M1) and focus cards (M3) ---------- */
  function mmFlat(n) { if (!Array.isArray(n)) return String(n); var k = (n[1] || []).map(mmFlat); return n[0] + (k.length ? ": " + k.join("; ") : ""); }
  function mmData(mm) { return { root: mm.root, b: (mm.branches || []).map(function (b) { return Array.isArray(b) ? [b[0], (b[1] || []).map(mmFlat)] : [b, []]; }) }; }
  function mmRadialSVG(d) {
    var W = 1080, H = 660, cx = W / 2, cy = H / 2, n = d.b.length, s = '<svg class="mm-radial" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mind map: ' + esc(d.root) + '">';
    d.b.forEach(function (b, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, bx = cx + Math.cos(a) * 175, by = cy + Math.sin(a) * 150, col = "var(--mm" + (i % 6 + 1) + ")";
      s += '<g class="mmr-br" data-i="' + i + '"><path class="mmr-bl" style="stroke:' + col + '" d="M' + cx + " " + cy + " Q" + (cx + Math.cos(a) * 80) + " " + (cy + Math.sin(a) * 90) + " " + bx + " " + by + '"/>';
      var m = b[1].length;
      b[1].forEach(function (l, j) {
        var aa = a + (m > 1 ? (j - (m - 1) / 2) * 0.88 / (m - 1) * 1.6 : 0), lx = cx + Math.cos(aa) * 290, ly = cy + Math.sin(aa) * 265, right = Math.cos(aa) > 0.05, left = Math.cos(aa) < -0.05;
        var txt = l.length > 32 ? l.slice(0, 31) + "…" : l;
        s += '<g class="mmr-leaf"><title>' + esc(l) + '</title><path class="mmr-ll" style="stroke:' + col + '" d="M' + bx + " " + by + " Q" + (bx + (lx - bx) * 0.5) + " " + by + " " + lx + " " + ly + '"/><circle cx="' + lx + '" cy="' + ly + '" r="3.5" style="fill:' + col + '"/><text class="mmr-lt" x="' + (lx + (right ? 7 : left ? -7 : 0)) + '" y="' + (ly + 4) + '" text-anchor="' + (right ? "start" : left ? "end" : "middle") + '">' + esc(txt) + "</text></g>";
      });
      var tw = Math.min(260, b[0].length * 7.6 + 28);
      s += '<rect x="' + (bx - tw / 2) + '" y="' + (by - 17) + '" width="' + tw + '" height="34" rx="17" class="mmr-bn" style="stroke:' + col + '"/><text class="mmr-bt" x="' + bx + '" y="' + (by + 5) + '" text-anchor="middle">' + esc(b[0].length > 32 ? b[0].slice(0, 31) + "…" : b[0]) + "</text></g>";
    });
    var words = d.root.split(" "), l1 = "", l2 = "", pm = /^(.*?)\s*\((.*)\)\s*$/.exec(d.root);
    if (pm && pm[1].length <= 28) { l1 = pm[1]; l2 = pm[2]; }
    else words.forEach(function (w) { if ((l1 + " " + w).trim().length <= 24 && !l2) l1 = (l1 + " " + w).trim(); else l2 = (l2 + " " + w).trim(); });
    if (l2.length > 28) l2 = l2.slice(0, 27) + "…";
    s += '<rect class="mmr-root" x="' + (cx - 135) + '" y="' + (cy - 32) + '" width="270" height="64" rx="32"/><text class="mmr-rt" x="' + cx + '" y="' + (cy + (l2 ? -4 : 6)) + '" text-anchor="middle">' + esc(l1) + "</text>" + (l2 ? '<text class="mmr-rt2" x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle">' + esc(l2) + "</text>" : "");
    return s + "</svg>";
  }
  function mindmap2HTML(mm) {
    if (!mm || !mm.branches) return "";
    var d = mmData(mm), total = d.b.reduce(function (a, b) { return a + b[1].length; }, 0), view = store.get("sina:mmView", window.innerWidth < 700 ? "cards" : "map");
    return '<h2 style="margin-top:0">Mind map</h2><div class="mm2" data-view="' + view + '"><div class="mm2-bar"><div class="lang-tog" role="group" aria-label="Mind map view"><button type="button" data-v="map" aria-pressed="' + (view === "map") + '">Map</button><button type="button" data-v="cards" aria-pressed="' + (view === "cards") + '">Cards</button></div><button type="button" class="tg mm2-test" aria-pressed="false">Test me</button></div>' +
      '<div class="mm2-map"><div class="mm2-scroll">' + mmRadialSVG(d) + '</div><p class="mm2-hint">Tap a branch to focus it and read its details below.</p><div class="mm2-focus"></div></div>' +
      '<div class="mm2-cards"><div class="mm2-hero"><b>' + esc(d.root) + "</b><span>" + d.b.length + " branches · " + total + ' details</span></div><div class="mm2-chips">' +
      d.b.map(function (b, i) { return '<button type="button" class="mm2-chip" style="--cc:var(--mm' + (i % 6 + 1) + ')" data-i="' + i + '">' + esc(b[0]) + "</button>"; }).join("") + '</div><div class="mm2-leaves"></div><p class="mm2-prog"></p></div></div>';
  }
  function wireMindmap2(p, mm) {
    var box = p.querySelector(".mm2"); if (!box) return;
    var d = mmData(mm), cur = 0, rec = false, shown = {}, total = d.b.reduce(function (a, b) { return a + b[1].length; }, 0);
    var leaves = box.querySelector(".mm2-leaves"), chips = box.querySelectorAll(".mm2-chip"), prog = box.querySelector(".mm2-prog"), focus = box.querySelector(".mm2-focus");
    function cards() {
      chips.forEach(function (c, i) { c.classList.toggle("on", i === cur); });
      var b = d.b[cur]; leaves.classList.toggle("recall", rec);
      leaves.innerHTML = b[1].map(function (l, j) { var k = cur + "-" + j; return '<div class="mm2-leaf' + (shown[k] ? " shown" : "") + '" style="--cc:var(--mm' + (cur % 6 + 1) + ')" data-k="' + k + '"><span class="k">' + esc(b[0]) + " · " + (j + 1) + '</span><span class="t">' + esc(l) + "</span></div>"; }).join("") || '<p class="src">No details on this branch.</p>';
      leaves.querySelectorAll(".mm2-leaf").forEach(function (c) { c.onclick = function () { if (!rec) return; shown[c.dataset.k] = 1; c.classList.add("shown"); pg(); }; });
      pg();
    }
    function pg() { prog.textContent = rec ? Object.keys(shown).length + " of " + total + " details revealed" : ""; }
    chips.forEach(function (c) { c.onclick = function () { cur = +c.dataset.i; cards(); }; });
    var foc = -1;
    box.querySelectorAll(".mmr-br").forEach(function (g) {
      g.addEventListener("click", function () {
        var i = +g.dataset.i; foc = foc === i ? -1 : i;
        box.querySelectorAll(".mmr-br").forEach(function (h) { h.classList.toggle("dim", foc > -1 && +h.dataset.i !== foc); });
        focus.innerHTML = foc < 0 ? "" : '<div class="mm2-fhead" style="--cc:var(--mm' + (foc % 6 + 1) + ')">' + esc(d.b[foc][0]) + "</div><ul>" + d.b[foc][1].map(function (l) { return "<li" + (rec ? ' class="hid"' : "") + ">" + esc(l) + "</li>"; }).join("") + "</ul>";
        focus.querySelectorAll("li.hid").forEach(function (li) { li.onclick = function () { li.classList.remove("hid"); }; });
      });
    });
    box.querySelectorAll(".mm2-bar [data-v]").forEach(function (b) { b.onclick = function () { box.dataset.view = b.dataset.v; store.set("sina:mmView", b.dataset.v); box.querySelectorAll(".mm2-bar [data-v]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); }; });
    var t = box.querySelector(".mm2-test");
    t.onclick = function () { rec = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", String(rec)); shown = {}; box.classList.toggle("testing", rec); cards(); foc = -1; focus.innerHTML = ""; box.querySelectorAll(".mmr-br").forEach(function (h) { h.classList.remove("dim"); }); };
    cards();
  }
  /* ---------- pathway as a metro line (P2) ---------- */
  function metroHTML(f) {
    return '<div class="metro"><div class="metro-scroll"><div class="metro-line" style="--n:' + f.steps.length + '"><div class="metro-fill"></div>' + f.steps.map(function (st, i) { return '<button type="button" class="metro-stop" data-i="' + i + '"><i></i><span>' + esc(st.name) + "</span></button>"; }).join("") +
      '</div></div><div class="metro-det" aria-live="polite"></div><div class="metro-nav"><button type="button" class="btn" data-d="-1">&larr; Previous</button><button type="button" class="btn" data-d="1">Next &rarr;</button></div></div>';
  }
  function wireMetro(p, f) {
    var m = p.querySelector(".metro"); if (!m) return;
    var k = 0, stops = m.querySelectorAll(".metro-stop"), sc = m.querySelector(".metro-scroll"), fill = m.querySelector(".metro-fill"), det = m.querySelector(".metro-det");
    function show() {
      stops.forEach(function (s, i) { s.classList.toggle("past", i < k); s.classList.toggle("cur", i === k); });
      var a = stops[0], c = stops[k]; fill.style.width = (c.offsetLeft + c.offsetWidth / 2 - (a.offsetLeft + a.offsetWidth / 2)) + "px";
      det.innerHTML = "<small>Step " + (k + 1) + " of " + f.steps.length + "</small><h3>" + esc(f.steps[k].name) + "</h3>" + (f.steps[k].desc ? "<p>" + esc(f.steps[k].desc) + "</p>" : "");
      sc.scrollTo({ left: c.offsetLeft - sc.clientWidth / 2 + c.offsetWidth / 2, behavior: "smooth" });
      m.querySelector('[data-d="-1"]').disabled = k === 0; m.querySelector('[data-d="1"]').disabled = k === f.steps.length - 1;
    }
    stops.forEach(function (s) { s.onclick = function () { k = +s.dataset.i; show(); }; });
    m.querySelectorAll("[data-d]").forEach(function (b) { b.onclick = function () { k = Math.max(0, Math.min(f.steps.length - 1, k + +b.dataset.d)); show(); }; });
    requestAnimationFrame(show);
  }
  /* ---------- anatomy: real labelled plate with a "Hide labels" switch ---------- */
  function plateFor(lid) { var out = null; Object.keys(S.occl || {}).forEach(function (k) { if (!out && S.occl[k].lecs.indexOf(lid) > -1) out = S.occl[k]; }); return out; }
  function plateHTML(f) {
    return '<div class="plate"><div class="mm2-bar"><button type="button" class="tg plate-tog" aria-pressed="false">Hide labels</button><span class="src">Hide the labels, name each structure, then tap a tile to check it.</span></div><div class="occ"><div class="occ-scroll"><div class="occ-wrap plate-wrap" style="aspect-ratio:' + f.w + "/" + f.h + '"><img src="' + esc(f.src) + '" alt="Labelled anatomy picture" width="' + f.w + '" height="' + f.h + '" loading="lazy">' +
      f.labels.map(function (b) { return '<span class="otile ptile" style="left:' + b[0] + "%;top:" + b[1] + "%;width:" + b[2] + "%;height:" + b[3] + '%"></span>'; }).join("") + "</div></div><figcaption>" + esc(f.credit) + "</figcaption></div></div>";
  }
  function wirePlate(p) {
    var pl = p.querySelector(".plate"); if (!pl) return;
    var t = pl.querySelector(".plate-tog");
    t.onclick = function () { var on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", String(on)); pl.classList.toggle("hiding", on); t.textContent = on ? "Show labels" : "Hide labels"; pl.querySelectorAll(".ptile").forEach(function (x) { x.classList.remove("peek"); }); };
    pl.querySelectorAll(".ptile").forEach(function (x) { x.addEventListener("click", function (e) { if (!pl.classList.contains("hiding")) return; e.stopPropagation(); x.classList.toggle("peek"); }); });
  }

  function visualPanel(p, lec) {
    var v = lec.visual, layer = "walls";
    var hints = { walls: "Tap a wall to see which bones form it.", margins: "Tap a green edge to see which bones form that part of the rim.", openings: "Tap a dark opening to see what passes through it.", landmarks: "Tap a dashed outline to see what it is." };
    if (!v.regions) {
      var h2 = v.model3d ? "<h2 style='margin-top:0'>3D model</h2>" + viewer3dHTML(v.models || v.model3d) : "";
      var gal = galleryHTML(v);
      if (gal) h2 = gal + h2;
      var mmh = mindmap2HTML(v.mindmap);
      if (mmh) h2 = mmh + (h2 ? h2.replace("<h2 style='margin-top:0'>", "<h2>").replace('<h2 style="margin-top:0">', "<h2>") : "");
      var plate = plateFor(lec.id), hd = function (t) { return "<h2" + (h2 ? "" : " style='margin-top:0'") + ">" + t + "</h2>"; };
      if (plate) h2 += hd("Labelled picture") + plateHTML(plate);
      else if (v.figure && photoFor(lec.id)) h2 += hd("Labelled picture") + photoLabelled(lec.id, v.figure);
      if (v.figure && lec.flow) h2 += hd("Pathway") + "<p>" + esc(v.figure.caption || lec.flow.title || "") + "</p>" + metroHTML(lec.flow);
      else if (v.figure && !plate) h2 += hd(photoFor(lec.id) ? "Schematic" : "Labelled schematic") + "<p>" + esc(v.figure.caption || "Schematic drawn for this site, not to scale.") + '</p><div class="diagram-box">' + figureSVG(v.figure, { uid: "vis" }) + "</div>";
      var mx = M3D_FOR[lec.id];
      if (mx && S.m3d) h2 = "<h2" + (h2 ? "" : " style='margin-top:0'") + ">Interactive 3D model</h2><p>Turn the model and tap any structure to see its name.</p>" +
        (mx.length > 1 ? '<div class="model-switch" role="group" aria-label="Choose a model">' + mx.map(function (m, n) { return '<button type="button" data-x3="' + m + '" aria-pressed="' + (n === 0) + '">' + esc(M3D_TITLE[m]) + "</button>"; }).join("") + "</div>" : "") +
        '<div class="m3d m3d-x"><button class="btn primary m3d-go" type="button">Load the 3D model</button></div><p class="m3d-credit">3D model: <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy" target="_blank" rel="noopener">Z-Anatomy</a> (from BodyParts3D), CC BY-SA 4.0</p>' + h2;
      p.innerHTML = h2 || "<p>No visual for this lecture yet.</p>";
      if (mx && S.m3d) wireExplorer(p, mx);
      wireMedia(p); wireGallery(p); wireMindmap2(p, v.mindmap); wirePlate(p); if (lec.flow) wireMetro(p, lec.flow);
      return;
    }
    var gal0 = galleryHTML(v);
    var m3 = gal0 + (v.model3d ? "<h2" + (gal0 ? "" : " style='margin-top:0'") + ">3D model</h2>" + viewer3dHTML(v.models || v.model3d) : "") + ((gal0 || v.model3d) ? "<h2>Labelled schematic</h2>" : "");
    p.innerHTML = m3 + "<p>" + esc(v.intro) + '</p><div class="layer-switch" role="group" aria-label="Diagram layer">' + ["walls", "margins", "openings", "landmarks"].map(function (l) { return '<button data-layer="' + l + '" aria-pressed="' + (l === layer) + '">' + l.charAt(0).toUpperCase() + l.slice(1) + "</button>"; }).join("") +
      '</div><div class="diagram-box" id="dia"></div><div class="info" id="info" aria-live="polite"></div>';
    wireGallery(p);
    var dia = document.getElementById("dia"), info = document.getElementById("info");
    function drawDia() { dia.innerHTML = orbitSVG({ mode: "explore", layer: layer, uid: "vis" }); info.innerHTML = "<p>" + hints[layer] + "</p>"; wire(); }
    function select(id) {
      var r = v.regions[id]; if (!r || r.layer !== layer) return;
      dia.querySelectorAll(".sel").forEach(function (e) { e.classList.remove("sel"); });
      var el = dia.querySelector('[data-id="' + id + '"]'); if (el) { el.classList.add("sel"); el.querySelectorAll && el.querySelectorAll(".shape, line:not(.hit)").forEach(function (e) { e.classList.add("sel"); }); }
      info.innerHTML = "<h3>" + esc(r.title) + "</h3>" + r.body;
    }
    function wire() {
      dia.querySelectorAll("[data-id]").forEach(function (el) {
        var r = v.regions[el.dataset.id];
        if (r && r.layer === layer) { el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); el.setAttribute("aria-label", r.title); }
        el.addEventListener("click", function () { select(el.dataset.id); });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(el.dataset.id); } });
      });
    }
    p.querySelectorAll(".layer-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        layer = b.dataset.layer;
        p.querySelectorAll(".layer-switch button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        drawDia();
      });
    });
    drawDia();
    wireMedia(p);
  }

  /* Lecture slide(s) that prove an answer: collapsed until opened, then click to see full size. */
  function qKey(q) { var t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; var k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
  /* the number an option stands for, or null if it is not a plain number or range ("7.35", "20 to 22 cm", "92–96%") */
  function numVal(o) {
    var m = /^\s*[<>≤≥~≈]?\s*(-?\d+(?:[.,]\d+)?)\s*(?:%|[a-zA-Zµ°\/²]+(?:\/[a-zA-Z0-9²]+)?)?\s*(?:(?:to|-|–)\s*-?\d+(?:[.,]\d+)?\s*(?:%|[a-zA-Zµ°\/²]+(?:\/[a-zA-Z0-9²]+)?)?)?\s*$/.exec(String(o).replace(/(\d),(\d{3})(?!\d)/g, "$1$2"));
    return m ? parseFloat(m[1].replace(",", ".")) : null;
  }
  /* retries: shuffle the options so answers are read, not remembered by position */
  function shuffleQ(q) {
    if (q.options.some(function (o) { return /\b(all|none|both) of the (above|options)\b/i.test(o) || /^(both )?[A-E](, [A-E])* (and|&) [A-E]\.?$/i.test(String(o).trim()); })) return q;
    var n = q.options.length, perm = [], k;
    for (k = 0; k < n; k++) perm.push(k);
    /* numbers (pH values, percentages, sizes) are shown smallest to largest, never shuffled (NBME and MCC item-writing rules) */
    var num = q.options.map(numVal);
    var unit = function (o) { return String(o).replace(/[\d.,\s<>≤≥~≈–-]|to/g, ""); }, u0 = unit(q.options[0]);
    var sorted = false;
    try { if (n >= 3 && num.every(function (v) { return v !== null; }) && q.options.every(function (o) { return unit(o) === u0; })) { perm.sort(function (a, b) { return num[a] - num[b]; }); sorted = true; } } catch (e) { sorted = false; }
    if (!sorted) for (var t = 0; t < 4; t++) { perm = shuffle(perm); if (perm.some(function (v, j) { return v !== j; })) break; }
    var c = {}; for (k in q) c[k] = q[k];
    var ans = q.answers || [q.answer];
    c.options = perm.map(function (j) { return q.options[j]; });
    if (q.notes) c.notes = perm.map(function (j) { return q.notes[j]; });
    if (q.miss) c.miss = perm.map(function (j) { return q.miss[j]; });
    var df = drillFollow(q); if (df) { var nf = {}; Object.keys(df).forEach(function (j) { nf[perm.indexOf(+j)] = df[j]; }); if (q.followUps) c.followUps = nf; else c.follow = nf; }
    var na = ans.map(function (a) { return perm.indexOf(a); }).sort(function (a, b) { return a - b; });
    if (q.answers) c.answers = na; else c.answer = na[0];
    c._k = q._k || qKey(q);
    /* second check: the reordered copy must keep every right answer and every note on its own option text.
       If anything does not match, the question is shown in its original order instead (always correct). */
    try {
      var keyOf = function (x) { return (x.answers || [x.answer]).map(function (a) { return x.options[a]; }).sort().join("\u0001"); };
      var okKey = keyOf(c) === keyOf(q) && c.options.length === n && na.every(function (a) { return a >= 0; });
      var okNotes = !q.notes || c.notes.every(function (t, j) { return t === q.notes[q.options.indexOf(c.options[j])] || q.options.indexOf(c.options[j]) !== q.options.lastIndexOf(c.options[j]); });
      if (!okKey || !okNotes) return q;
    } catch (e) { return q; }
    return c;
  }
  function slideHL(q, s) { if (store.get("sina:hlOn", true) === false) return []; var m = q && S.hl && S.hl[q._k || qKey(q)]; return (m && m[s.src]) || []; }
  function slideImg(s, unit, q) {
    var hl = slideHL(q, s);
    return '<span class="slide-img">' + snakeLoader() + '<img loading="lazy" src="' + esc(s.src) + '" alt="' + esc(s.lec) + ", " + (unit || "slide") + " " + s.n + '">' +
      hl.map(function (r) { return '<i class="hl" style="left:' + r[0] + "%;top:" + r[1] + "%;width:" + r[2] + "%;height:" + r[3] + '%"></i>'; }).join("") + "</span>";
  }
  /* full-size slide viewer with a close button (phones get stuck on a bare image tab) */
  var svOpen = null;
  function closeViewer(fromPop) {
    if (!svOpen) return;
    var v = svOpen; svOpen = null; v.remove(); document.body.classList.remove("noscroll");
    if (!fromPop && history.state && history.state.sv) history.back();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.slide-open");
    if (!a) return;
    e.preventDefault();
    var v = document.createElement("div");
    v.className = "sviewer"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", a.dataset.cap || "Slide");
    v.innerHTML = '<div class="sv-bar"><span>' + esc(a.dataset.cap || "") + '</span><button type="button" class="sv-x" aria-label="Close">&times;</button></div><div class="sv-scroll">' + a.innerHTML + '</div><p class="sv-tip">Tap the slide to zoom.</p>';
    document.body.appendChild(v); document.body.classList.add("noscroll"); svOpen = v;
    history.pushState({ sv: 1 }, "", location.href);
    v.querySelector(".sv-x").addEventListener("click", function () { closeViewer(false); });
    v.querySelector(".sv-x").focus();
    v.addEventListener("click", function (ev) { if (ev.target === v || ev.target.classList.contains("sv-scroll")) closeViewer(false); });
    v.querySelector(".slide-img").addEventListener("click", function () { v.classList.toggle("zoomed"); });
  });
  window.addEventListener("popstate", function () { if (svOpen) closeViewer(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && svOpen) closeViewer(false); });

  /* several slides behind one answer: a swipeable row with arrows and a counter, instead of a long stack */
  (function () {
    function upd(car) {
      var nav = car.nextElementSibling; if (!nav || !nav.classList.contains("sl-nav")) return;
      var n = car.children.length, i = Math.round(car.scrollLeft / Math.max(1, car.clientWidth));
      i = Math.max(0, Math.min(n - 1, i));
      nav.querySelector(".sl-pos").textContent = (i + 1) + " / " + n;
      nav.querySelector(".sl-prev").disabled = i === 0; nav.querySelector(".sl-next").disabled = i === n - 1;
    }
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".sl-prev, .sl-next"); if (!b) return;
      var car = b.parentNode.previousElementSibling; if (!car || !car.classList.contains("sl-car")) return;
      car.scrollBy({ left: (b.classList.contains("sl-next") ? 1 : -1) * car.clientWidth, behavior: "smooth" });
    });
    document.addEventListener("scroll", function (e) { var t = e.target; if (t && t.classList && t.classList.contains("sl-car")) upd(t); }, true);
    document.addEventListener("keydown", function (e) {
      var t = e.target; if (!t.classList || !t.classList.contains("sl-car") || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault(); t.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * t.clientWidth, behavior: "smooth" });
    });
  })();
  /* the reasoning behind the answer; questions without option notes already show it under the correct option */
  /* after answering: an openly licensed figure with an arrow on the answer, credited, tap to enlarge */
  function ansFigHTML(q) {
    var f = q.ansFig; if (!f || !f.src) return "";
    return '<figure class="ansfig"><a class="slide-open" href="' + esc(f.src) + '" data-cap="' + esc(f.cap) + '" title="Open full size"><img src="' + esc(f.src) + '" alt="' + esc("The arrow points to the " + f.cap.replace(/^The /, "").toLowerCase()) + '" loading="lazy" decoding="async"></a>' +
      '<figcaption><b>The arrow shows ' + esc("the " + f.cap.replace(/^the /i, "").charAt(0).toLowerCase() + f.cap.replace(/^the /i, "").slice(1)) + '.</b> Tap to enlarge.<span class="ansfig-cr">Image: <a href="' + esc(f.link) + '" target="_blank" rel="noopener">' + esc(f.credit) + '</a>, cropped, arrow added.</span></figcaption></figure>';
  }
  /* real, licensed photographs of a clinical sign; each keeps its own credit and link back.
     Nothing is drawn if the sign has no picture yet, so a half-filled catalogue is safe to ship. */
  function signHTML(ids) {
    if (!SINA.signs || !ids) return "";
    return [].concat(ids).map(function (id) {
      var g = SINA.signs[id]; if (!g || !g.imgs || !g.imgs.length) return "";
      var pics = g.imgs.map(function (im) {
        return '<figure class="sign-pic"><a class="slide-open" href="' + esc(im.src) + '" data-cap="' + esc(g.cap) + '" title="Open full size">' +
          '<img src="' + esc(im.src) + '" alt="' + esc(g.cap + ". " + g.look) + '" loading="lazy" decoding="async"></a>' +
          '<figcaption>' + (im.tone ? '<span class="sign-tone">Skin type ' + esc(im.tone) + "</span>" : "") +
          '<a href="' + esc(im.link) + '" target="_blank" rel="noopener">' + esc(im.credit) + "</a> \u00b7 " + esc(im.lic) + "</figcaption></figure>";
      }).join("");
      var body = '<div class="sign-row">' + pics + "</div>";
      if (g.graphic) body = '<div class="sign-hide"><button type="button" class="btn small-btn sign-show">Show the photo</button><div class="sign-wrap" hidden>' + body + "</div></div>";
      return '<section class="signbox"><p class="sign-h">' + esc(g.cap) + "</p><p class=\"sign-look\">" + esc(g.look) + "</p>" + body + "</section>";
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".sign-show"); if (!b) return;
    var w = b.nextElementSibling; if (w) { w.hidden = false; b.remove(); }
  });
  function whyHTML(q) {
    if (!q.why || !(q.notes && q.notes.some(function (x) { return x; })) || q.notes.indexOf(q.why) > -1) return linksHTML(q);
    return '<div class="q-why"><p class="q-why-h">How it works</p><p>' + esc(q.why) + "</p></div>" + linksHTML(q);
  }
  /* after answering: one card with the explanation, then one quiet row of links (slide, summary, original paper, video).
     The slide opens inside the card. The summary opens in a sheet over the question, so closing it brings you right back. */
  function qxHTML(q, lid, mid) {
    var why = q.why && q.notes && q.notes.some(function (x) { return x; }) && q.notes.indexOf(q.why) < 0 ? '<p class="qx-t">' + esc(q.why) + "</p>" : "";
    var sl = q.slides || [], links = [], L = S.lectures[q._lid || lid];
    if (sl.length || q.snote) {
      var unit = (sl[0] && sl[0].unit) || "slide", ns = sl.map(function (x) { return x.n; });
      var t = sl.length ? unit.charAt(0).toUpperCase() + unit.slice(1) + (ns.length > 1 ? "s " + ns.slice(0, -1).join(", ") + " and " + ns[ns.length - 1] : " " + ns[0]) + (q.snote ? " and a Sina note" : "") : "Sina note";
      links.push('<button type="button" class="qx-l qx-sl" aria-expanded="' + (store.get("sina:autoSlide", false) ? "true" : "false") + '">' + esc(t) + "</button>");
    }
    var k = lid || q._lid ? secSection(q, lid || q._lid) : -1;
    if (k > -1 && L && L.summary && L.summary[k]) links.push('<a class="qx-l qx-sum" href="#/lecture/' + esc(L.id) + "/summary/" + k + '" data-l="' + esc(L.id) + '" data-k="' + k + '">Summary</a>');
    if (q.origin && q.origin.url) links.push('<a class="qx-l" href="' + esc(q.origin.url) + '" target="_blank" rel="noopener">Original question</a>');
    if (q.clip && q.clip.url && !ytId(q.clip.url)) links.push('<a class="qx-l" href="' + esc(clipWatchURL(q.clip)) + '" target="_blank" rel="noopener">Video ' + clipRange(q.clip) + "</a>");
    var body = why + (mid || "") + linksHTML(q);
    if (!body && !links.length && !q.beyond) return "";
    return '<div class="qx">' + body + (links.length ? '<div class="qx-links">' + links.join("") + "</div>" : "") + slidesHTML(q).replace('<details class="slide-ref', '<details' + (store.get("sina:autoSlide", false) ? " open" : "") + ' class="slide-ref qx-slides') + "</div>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".qx-sl"); if (!b) return;
    var d = b.closest(".qx").querySelector("details.qx-slides"); if (!d) return;
    d.open = !d.open; b.setAttribute("aria-expanded", d.open ? "true" : "false");
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.qx-sum"); if (!a || e.ctrlKey || e.metaKey) return;
    var L = S.lectures[a.dataset.l], sec = L && L.summary && L.summary[+a.dataset.k]; if (!sec) return;
    e.preventDefault(); openSumSheet(L, +a.dataset.k, a);
  });
  /* someone who went from the sheet to the full summary page gets one button back to the question they were on */
  function backPill() {
    var to = store.get("sina:backToQ", ""), b = document.getElementById("back-q");
    if (!to || location.hash === to) { if (b) b.remove(); if (location.hash === to) store.set("sina:backToQ", ""); return; }
    if (b) return;
    b = document.createElement("button"); b.type = "button"; b.id = "back-q"; b.className = "back-q"; b.textContent = "Back to the question";
    b.addEventListener("click", function () { store.set("sina:backToQ", ""); b.remove(); if (history.length > 1) history.back(); else location.hash = to; });
    document.body.appendChild(b);
  }
  window.addEventListener("hashchange", function () { setTimeout(backPill, 0); });
  function openSumSheet(L, k, from) {
    var old = document.getElementById("sum-sheet"); if (old) old.remove();
    var sec = L.summary[k], d = document.createElement("dialog");
    d.id = "sum-sheet"; d.className = "sum-sheet"; d.setAttribute("aria-labelledby", "sum-sheet-h");
    d.innerHTML = '<div class="ss-top"><p class="ss-k">Summary of ' + esc(L.title) + '</p><button type="button" class="btn ss-x">Back to the question</button></div>' +
      '<h2 id="sum-sheet-h">' + esc(sec.title) + '</h2><div class="ss-body">' + sec.html + sumClipsHTML(sec) + "</div>" +
      '<p class="ss-foot"><a href="#/lecture/' + esc(L.id) + "/summary/" + k + '">Open the full summary page</a></p>';
    document.body.appendChild(d);
    function close() { d.close(); }
    d.addEventListener("close", function () { d.remove(); if (from && from.focus) from.focus(); });
    d.querySelector(".ss-x").addEventListener("click", close);
    d.addEventListener("click", function (e) { if (e.target === d) close(); });
    d.querySelector(".ss-foot a").addEventListener("click", function () { store.set("sina:backToQ", location.hash); close(); });
    if (typeof wireMedia === "function") wireMedia(d);
    d.showModal();
  }
  /* questions that tie this lecture to other classes: links to the lectures they draw on */
  function linksHTML(q) {
    var ls = (q.links || []).filter(function (id) { return S.lectures[id]; });
    if (!ls.length) return "";
    return '<div class="q-refs q-links"><p class="q-refs-h">Links to other classes</p><ul>' + ls.map(function (id) {
      var l = S.lectures[id], sub = (S.subjects || []).filter(function (s) { return s.id === l.subject; })[0];
      return '<li><a href="#/lecture/' + esc(id) + '">' + (sub ? esc(sub.name) + ": " : "") + esc(l.title) + "</a></li>";
    }).join("") + "</ul></div>";
  }
  /* outside sources for answers that go beyond the lecture slides */
  /* after the last question of a case built on a published report: the diagnosis and a link to the report */
  function caseSrcHTML(q) {
    var c = q.case; if (!c || !c.src || c.n !== c.of) return "";
    return '<div class="case-src"><p class="q-refs-h">The real case</p>' + (c.dx ? "<p><strong>" + esc(c.dx) + "</strong></p>" : "") +
      '<p><a href="' + esc(c.src.u) + '" target="_blank" rel="noopener">' + esc(c.src.t) + "</a>" + (c.src.j ? '<span class="case-j">' + esc(c.src.j) + "</span>" : "") + "</p></div>";
  }
  function refsHTML(q) {
    if (!q.refs || !q.refs.length) return "";
    return '<div class="q-refs"><p class="q-refs-h">Sources beyond the lecture</p><ul>' + q.refs.map(function (r) {
      return '<li><a href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.t) + "</a></li>";
    }).join("") + "</ul></div>";
  }
  function slidesHTML(q) {   /* a question whose slide only covers part of the answer says so under the slide */
    var h = slidesHTML0(q);
    return q.beyond && q.slides && q.slides.length ? h + '<p class="src q-beyond"><span class="sh-beyond">Beyond the course</span> Part of this answer is not on the slides.</p>' : h;
  }
  /* a Sina note: our own short explanation with a credited picture, for when no slide of the lecture fully backs the
     answer. It sits after the lecture slides in the same row and is labelled so nobody takes it for lecture content. */
  function noteHTML(q) {
    var n = q.snote; if (!n) return "";
    return '<figure class="snote"><p class="snote-h"><span class="snote-tag">Sina note</span> Not from the lecture</p><p class="snote-t">' + esc(n.t) + "</p>" +
      (n.img ? '<a class="slide-open snote-pic" href="' + esc(n.img) + '" data-cap="' + esc(n.alt || "Sina note") + '" title="Open full size"><span class="slide-img">' + snakeLoader() + '<img loading="lazy" src="' + esc(n.img) + '" alt="' + esc(n.alt || "") + '"></span></a>' +
        '<figcaption>Picture: <a href="' + esc(n.cu) + '" target="_blank" rel="noopener">' + esc(n.credit) + "</a></figcaption>" : "") +
      (n.src && n.src.length ? '<p class="snote-src">Sources: ' + n.src.map(function (r) { return '<a href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.t) + "</a>"; }).join(", ") + "</p>" : "") + "</figure>";
  }
  function slidesHTML0(q) {
    var sl = q.slides || [];
    if (!sl.length && !q.snote) return q.beyond ? '<p class="src q-beyond"><span class="sh-beyond">Beyond the course</span> No slide in this lecture covers this point.</p>' : "";
    var groups = [];
    sl.forEach(function (s) { var g = groups.filter(function (x) { return x.lec === s.lec; })[0]; if (g) g.n.push(s.n); else groups.push({ lec: s.lec, n: [s.n] }); });
    var unit = (sl[0] && sl[0].unit) || "slide", many = sl.length + (q.snote ? 1 : 0) > 1;
    var lbl = groups.map(function (g) { return g.lec + ", " + unit + (g.n.length > 1 ? "s " : " ") + g.n.join(" and "); }).join("; ");
    var head = sl.length ? "See the " + unit + (sl.length > 1 ? "s" : "") + " that explain" + (sl.length > 1 ? "" : "s") + " this <span>(" + esc(lbl) + (q.snote ? ", plus a Sina note" : "") + ")</span>" : "See the Sina note that explains this";
    var items = sl.map(function (s) {
        var err = S.slideErr && S.slideErr[s.src];
        return (many ? '<div class="sl-item">' : "") + (err ? '<p class="slide-err"><strong>' + (/^Note: /.test(err) ? "Note on this slide:" : "Error on this slide:") + "</strong> " + esc(err.replace(/^Note: /, "")) + "</p>" : "") + '<figure><a class="slide-open" href="' + esc(s.src) + '" data-cap="' + esc(s.lec + ", " + unit + " " + s.n) + '" title="Open full size">' + slideImg(s, unit, q) + '</a><figcaption>' + esc(s.lec) + ", " + unit + " " + s.n + "." + (slideHL(q, s).length ? " The part in green answers the question." : "") + " Tap to open full size.</figcaption></figure>" + (many ? "</div>" : "");
      });
    if (q.snote) items.push((many ? '<div class="sl-item">' : "") + noteHTML(q) + (many ? "</div>" : ""));
    var total = items.length;
    return '<details class="slide-ref' + (q.snote ? " has-snote" : "") + '"><summary>' + head + (sl.some(function (s) { return S.slideErr && S.slideErr[s.src] && !/^Note: /.test(S.slideErr[s.src]); }) ? ' <em class="slide-err-tag">slide has an error</em>' : "") + "</summary>" +
      (many ? '<div class="sl-car" tabindex="0" aria-label="Slides: swipe or use the arrows to see each one">' : "") + items.join("") +
      (many ? '</div><div class="sl-nav"><button type="button" class="sl-prev" aria-label="Previous slide" disabled>&larr;</button><span class="sl-pos" aria-live="polite">1 / ' + total + '</span><button type="button" class="sl-next" aria-label="Next slide">&rarr;</button></div>' : "") + "</details>";
  }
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

  /* ---------- warm-up: a few flashcards before a quiz; how each card goes decides which questions come first ----------
     links: a card and a question are linked when they share enough rare words of the lecture (worked out on the spot) */
  var WU_STOP = " the and for with from that this which what when where into than then them they their there these those have been being does doing also only most more less very each both other such some your over under after before about between because cause causes caused due during while true false following patient patients sign signs disease diseases syndrome type types case cases most least main often usually lecture slide slides question answer right wrong ";
  function wuTok(t) {
    var out = {}, m = String(t || "").toLowerCase().replace(/<\/?[a-z][^>]*>|\{\{c\d+::|\}\}|==/gi, " ").match(/[a-z0-9à-ÿα-ω]{3,}/g) || [];
    m.forEach(function (w) { if (WU_STOP.indexOf(" " + w + " ") < 0 && !/^\d+$/.test(w)) out[w.length > 6 ? w.slice(0, 6) : w] = 1; });
    return out;
  }
  function wuCardText(c) { return [c.front, c.back, typeof c.extra === "string" ? c.extra : (c.extra || []).map(function (x) { return x.join(" "); }).join(" ")].join(" "); }
  function wuLinks(cards, qs) {
    var df = {}, qt = qs.map(function (q) { var t = wuTok([q.q, (q.answers || [q.answer]).map(function (n) { return q.options[n]; }).join(" "), q.why].join(" ")); for (var w in t) df[w] = (df[w] || 0) + 1; return t; });
    var N = qs.length || 1, links = {};
    cards.forEach(function (c) {
      var ct = wuTok(wuCardText(c)), sc = [];
      qt.forEach(function (t, n) { var s = 0, k = 0; for (var w in ct) if (t[w]) { s += Math.log(1 + N / df[w]); k++; } if (k >= 2 && s >= 4) sc.push([n, s]); });
      sc.sort(function (a, b) { return b[1] - a[1]; });
      links[c._key] = sc.slice(0, 4).map(function (x) { return x[0]; });
    });
    return links;
  }
  /* box: where the warm-up runs; lids: the lectures of the quiz; cand: every question the quiz could use; n: quiz length; go(pool, label) starts the quiz */
  function warmUp(box, lids, cand, n, go) {
    var cards = [], byNote = {};
    lids.forEach(function (lid) {
      (S.lectures[lid].cards || []).forEach(function (c) {
        if (!c || (c.type !== "text" && c.type !== "cloze")) return;
        var note = lid + "|" + String(c.id).replace(/-c\d+$/, "");
        var cc = {}; for (var k in c) cc[k] = c[k]; cc._lid = lid; cc._key = lid + "|" + c.id;
        (byNote[note] = byNote[note] || []).push(cc);
      });
    });
    Object.keys(byNote).forEach(function (k) { var a = byNote[k]; cards.push(a[Math.floor(Math.random() * a.length)]); });
    cards = cards.filter(function (c) { return !fcOff(c._key); });   /* a suspended card stays out of the warm-up too */
    var links = wuLinks(cards, cand), sr = store.get("sina:fcsrs", {}), d = dayNo();
    /* cards that lead to questions first; among them, due and new cards first; lectures taken in turn */
    var pri = function (c) { var e = sr[c._key]; return (links[c._key].length ? 0 : 2) + (!e || e[0] <= d ? 0 : 1); };
    cards = shuffle(cards).sort(function (a, b) { return pri(a) - pri(b); });
    var max = cards.length, sizes = [5, 10, 20].filter(function (x) { return x < max; }).concat([max]).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var want = +store.get("sina:warmn", 10) || 10;
    box.innerHTML = '<div class="wu-start"><h2>Warm up first</h2><p class="meta">Flip a few flashcards. The ones you struggle with decide which questions come first.</p>' +
      '<div class="wu-sizes" role="group" aria-label="How many cards">' + sizes.map(function (x) { return '<button type="button" class="btn' + (x === Math.min(want, max) ? " primary" : "") + '" data-n="' + x + '">' + (x === max && x > 20 ? "All " + x + " cards" : x + " card" + (x === 1 ? "" : "s")) + "</button>"; }).join("") + "</div>" +
      '<p><button type="button" class="btn small-btn" id="wuskip">Skip, start the quiz</button></p></div>';
    box.querySelector("#wuskip").onclick = function () { go(null); };
    box.querySelectorAll("[data-n]").forEach(function (b) { b.onclick = function () { store.set("sina:warmn", +b.dataset.n); run(cards.slice(0, +b.dataset.n)); }; });
    function run(list) {
      var i = 0, rated = {}, shown = false;
      function render() {
        if (i >= list.length) return finish(list, rated);
        var c = list[i], e = store.get("sina:fcsrs", {})[c._key];
        var front = c.type === "cloze" ? clozeHTML(c.front, c.k || 1, false) : richText(c.front);
        var back = c.type === "cloze" ? '<div class="front">' + clozeHTML(c.front, c.k || 1, true) + "</div>" : '<div class="front small">' + richText(c.front) + '</div><div class="back"><p>' + richText(c.back) + "</p></div>";
        box.innerHTML = '<div class="wu-top"><span class="meta">Warm-up · card ' + (i + 1) + " of " + list.length + (lids.length > 1 ? " · " + esc(lectureTitle(c._lid)) : "") + '</span><button type="button" class="btn small-btn" id="wuend">Start the quiz now</button></div>' +
          '<div class="fc-stage"><div class="fcard flip3d anki' + (shown ? " flipped" : "") + '" aria-live="polite"><div class="fc-face fc-front"><div class="kind">' + (c.type === "cloze" ? "Fill in the blank" : "Text card") + '</div><div class="front">' + front + '</div><p class="fc-tap">Tap to flip</p></div>' +
          '<div class="fc-face fc-back"><div class="kind">Answer</div>' + back + extraHTML(c.extra) + cardImgs(c) + "</div></div></div>" +
          '<div class="fc-actions" id="wuact"></div>';
        var card = box.querySelector(".fcard"), act = box.querySelector("#wuact");
        box.querySelector("#wuend").onclick = function () { finish(list.slice(0, i), rated); };
        function acts() {
          act.innerHTML = shown ? rateHTML(e) : '<button class="btn primary fc-show" id="fcshow" type="button">Show answer</button>';
          act.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { rate(+b.dataset.g); }; });
          var sb = act.querySelector("#fcshow"); if (sb) sb.onclick = flip;
        }
        function flip() { shown = !shown; card.classList.toggle("flipped", shown); acts(); if (shown) { var g = act.querySelector(".r3"); if (g) g.focus({ preventScroll: true }); } }
        function rate(g) {
          /* a warm-up rating is a real review: the card's schedule moves exactly as in the flashcards tab */
          var s2 = store.get("sina:fcsrs", {}); s2[c._key] = srsNext(e, g); store.set("sina:fcsrs", s2); fcLog();
          rated[c._key] = g; i++;
          fcOut(card, g === 1 ? -1 : 1, function () { shown = false; render(); });
        }
        acts();
        fcWire(card, function () { return shown; }, flip, function (dir) { rate(dir > 0 ? 3 : 1); });
        fcKeys(card, function () { return shown; }, flip, rate);
      }
      render();
    }
    function finish(list, rated) {
      if (!Object.keys(rated).length) { go(null); return; }
      /* each question takes the weakest rating among the warm-up cards linked to it */
      var tier = {}, per = {};
      list.forEach(function (c) {
        var g = rated[c._key]; if (!g) return;
        links[c._key].forEach(function (qn) { if (tier[qn] == null || g < tier[qn]) tier[qn] = g; });
      });
      var weak = [], med = [], strong = [], rest = [];
      cand.forEach(function (q, qn) { var g = tier[qn]; (g == null ? rest : g <= 2 ? weak : g === 3 ? med : strong).push(qn); });
      var N = Math.min(n, cand.length), take = [], used = {};
      function pick(arr, k) { shuffle(arr).forEach(function (qn) { if (k > 0 && !used[qn]) { used[qn] = 1; take.push(qn); k--; } }); }
      pick(weak, Math.round(N * 0.6)); pick(med, Math.min(N - take.length, Math.round(N * 0.25))); pick(strong, N - take.length);
      pick(rest, N - take.length); pick(weak.concat(med, strong), N - take.length);
      var pool = shuffle(take).map(function (qn) { var q = shuffleQ(cand[qn]); q._wu = tier[qn] == null ? 0 : tier[qn]; return q; });
      go(pool);
    }
  }
  /* after a warm-up quiz: how the questions went for the cards that felt hard versus the ones that felt easy */
  document.addEventListener("sina:quizend", function (ev) {
    var dt = ev.detail; if (!dt || !/^warm:/.test(dt.lec)) return;
    var hard = [0, 0], easy = [0, 0];
    dt.qs.forEach(function (q, n) { var ok = dt.done[n] && dt.done[n].ok ? 1 : 0; if (q._wu && q._wu <= 2) { hard[0] += ok; hard[1]++; } else if (q._wu >= 3) { easy[0] += ok; easy[1]++; } });
    if (!hard[1] && !easy[1]) return;
    var el = document.createElement("p"); el.className = "wu-cal";
    el.innerHTML = (hard[1] ? "Questions on cards you found hard: <b>" + hard[0] + " of " + hard[1] + "</b> right. " : "") + (easy[1] ? "On cards you knew: <b>" + easy[0] + " of " + easy[1] + "</b> right." : "") +
      (hard[1] ? " The cards you missed come back in your flashcards." : "");
    var sr = dt.panel.querySelector(".recap"); if (sr) sr.parentNode.insertBefore(el, sr.nextSibling); else dt.panel.appendChild(el);
  });
  /* ---------- a student's own view of a question: ignore it, or keep an edited copy (sina:qmine, synced with the account) ----------
     { key: { ig: "course" | "wrong" | "easy", ed: { q, options, answers, why }, txt, lid, t } }
     Ignored questions leave every quiz; edited copies are shown instead of the original and never count toward
     progress, leagues, duels or the planner. Settings → Ignored questions lists both, with undo and reset. */
  function qMine() { return store.get("sina:qmine", {}); }
  function qMineSet(k, v) { var m = qMine(); if (v) m[k] = v; else m[k] = { t: Date.now(), off: 1 }; store.set("sina:qmine", m); }
  function qIgnored(k) { var e = qMine()[k]; return !!(e && !e.off && e.ig); }
  function qApply(q) {
    var k = q._k || qKey(q), e = qMine()[k];
    if (!e || e.off || !e.ed) return q;
    var c = {}; for (var x in q) c[x] = q[x];
    c.q = e.ed.q; c.options = e.ed.options.slice(); c.why = e.ed.why || "";
    if (e.ed.answers.length > 1 || q.multi) { c.answers = e.ed.answers.slice(); c.multi = true; delete c.answer; } else { c.answer = e.ed.answers[0]; delete c.answers; }
    delete c.notes; delete c.order; c._k = k; c._ed = 1;
    return c;
  }
  /* ---------- saved questions: the Save button above a question (sina:saved, synced with the account) ----------
     { key: { l: lecture or paper id, t: time saved, s: a copy, only when the question is not in the bank index } } */
  function savedAll() { return store.get("sina:saved", {}); }
  function savedSet(q, lid, on) {
    var k = q._k || qKey(q), m = savedAll();
    if (on) { var e = { l: lid, t: Date.now() }; if (!qIndex()[k]) { var c = {}; for (var x in q) if (x !== "_fig") c[x] = q[x]; e.s = c; } m[k] = e; }
    else delete m[k];
    store.set("sina:saved", m);
  }
  function savedList() {
    var m = savedAll(), idx = qIndex(), out = [];
    Object.keys(m).forEach(function (k) { var x = m[k], e = idx[k] || (x && x.s ? { q: x.s, lid: x.l } : null); if (e && inProgram(e.lid)) out.push({ k: k, t: x.t || 0, e: e }); });
    return out.sort(function (a, b) { return b.t - a.t; });
  }
  /* questions in this quiz that were saved before start out as Saved */
  function savedMarked(qs, marked) { var m = savedAll(); qs.forEach(function (q, k) { if (!(q.case && q.case.v) && m[q._k || qKey(q)]) marked[k] = true; }); }
  var IG_WHY = [["course", "Not in my course"], ["wrong", "It is wrong"], ["easy", "Too easy"]];
  /* top-right menu on a practice question: ignore (any time) and report; Edit stays under the answer because it shows the key */
  function qMenuHTML() {
    return '<div class="qmenu-w"><button type="button" class="ico-btn qmenu" id="qmenu" aria-haspopup="menu" aria-expanded="false" aria-controls="qmenu-p" aria-label="More options for this question"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button>' +
      '<div class="qmenu-p" id="qmenu-p" role="menu" hidden><button type="button" role="menuitem" data-a="mk" disabled>Make a flashcard<small>After you answer</small></button><button type="button" role="menuitem" data-a="ed" disabled>Edit your copy<small>After you answer</small></button>' +
      '<button type="button" role="menuitem" data-a="ign">Ignore this question</button><button type="button" role="menuitem" data-a="rep">Report a problem</button></div></div>';
  }
  function qMenuWire(root, q, src, onIgnore) {
    var b = root.querySelector("#qmenu"), m = root.querySelector("#qmenu-p"); if (!b || !m) return;
    var shut = function () { m.hidden = true; b.setAttribute("aria-expanded", "false"); document.removeEventListener("click", out, true); document.removeEventListener("keydown", esc_); };
    var out = function (e) { if (!m.contains(e.target) && e.target !== b && !b.contains(e.target)) shut(); };
    var esc_ = function (e) { if (e.key === "Escape") { shut(); b.focus(); } };
    b.onclick = function () {
      if (!m.hidden) { shut(); return; }
      m.hidden = false; b.setAttribute("aria-expanded", "true"); m.querySelector("button:not(:disabled)").focus();
      document.addEventListener("click", out, true); document.addEventListener("keydown", esc_);
    };
    m.querySelector('[data-a="ign"]').onclick = function () { shut(); ignoreDialog(q, src, onIgnore); };
    m.querySelector('[data-a="rep"]').onclick = function () { shut(); reportMistake(q, src); };
    root._qmShut = shut;
  }
  /* once answered, the menu's flashcard and edit items open (they show the answer, so not before) */
  function qMenuAnswered(root, acts) {
    var m = root.querySelector("#qmenu-p"); if (!m) return;
    Object.keys(acts).forEach(function (a) {
      var it = m.querySelector('[data-a="' + a + '"]'); if (!it) return;
      if (!acts[a]) { it.remove(); return; }
      it.disabled = false; var sm = it.querySelector("small"); if (sm) sm.remove();
      it.onclick = function () { if (root._qmShut) root._qmShut(); acts[a](); };
    });
  }
  function ignoreDialog(q, src, done) {
    var v = document.createElement("div"), k = q._k || qKey(q);
    v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Ignore this question");
    v.innerHTML = '<div class="rdlg-box"><h2>Ignore this question?</h2><p class="meta">It will not come up in your quizzes again. Undo any time in Settings, Ignored questions.</p><p class="rdlg-l">Why?</p>' +
      '<div class="anki-ch">' + IG_WHY.map(function (w) { return '<button type="button" class="btn" data-w="' + w[0] + '">' + w[1] + "</button>"; }).join("") + '</div>' +
      '<p class="meta">"It is wrong" also sends an anonymous note so the question gets checked.</p><div class="row"><button class="btn" id="ig-x" type="button">Cancel</button></div></div>';
    document.body.appendChild(v); document.body.classList.add("noscroll");
    var close = function () { v.remove(); document.body.classList.remove("noscroll"); };
    v.querySelector("#ig-x").onclick = close;
    v.addEventListener("click", function (e) { if (e.target === v) close(); });
    v.querySelectorAll("[data-w]").forEach(function (b) {
      b.onclick = function () {
        var m = qMine(), cur = m[k] && !m[k].off ? m[k] : {};
        cur.ig = b.dataset.w; cur.txt = String(q.q || "").slice(0, 160); cur.lid = q._lid || src; cur.t = Date.now(); delete cur.off;
        m[k] = cur; store.set("sina:qmine", m);
        if (b.dataset.w === "wrong" && S.api) {
          try { fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "report", src: q._lid || src, k: k, q: q.q, options: q.options, answer: q.answers || [q.answer], note: "[ignored as wrong]", img: "" }) }); } catch (e) {}
        }
        ev("q-ignore", b.dataset.w); close(); toast("Ignored. It won't come up again.");
        if (done) done();
      };
    });
  }
  function editQDialog(q, src, done) {
    var v = document.createElement("div"), k = q._k || qKey(q), m = qMine(), had = m[k] && !m[k].off && m[k].ed;
    var base = had ? m[k].ed : { q: q.q, options: q.options.slice(), answers: (q.answers || [q.answer]).slice(), why: q.why || "" };
    v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Edit your copy");
    v.innerHTML = '<div class="rdlg-box"><h2>Edit your copy</h2><p class="meta">Only you see it, and it no longer counts toward your progress, leagues or duels.</p>' +
      '<label class="rdlg-l" for="eq-q">Question</label><textarea id="eq-q" rows="3" maxlength="600"></textarea><p class="rdlg-l">Options (tick the right ones)</p>' +
      base.options.map(function (o, n) { return '<div class="eq-opt"><input type="checkbox" id="eq-c' + n + '"' + (base.answers.indexOf(n) > -1 ? " checked" : "") + ' aria-label="Option ' + "ABCDEFGH"[n] + ' is right"><input type="text" id="eq-o' + n + '" maxlength="300" aria-label="Option ' + "ABCDEFGH"[n] + '"></div>'; }).join("") +
      '<label class="rdlg-l" for="eq-w">Explanation</label><textarea id="eq-w" rows="3" maxlength="1200"></textarea>' +
      '<div class="row"><button class="btn primary" id="eq-s" type="button">Save my copy</button>' + (had ? '<button class="btn" id="eq-r" type="button">Reset to original</button>' : "") + '<button class="btn" id="eq-x" type="button">Cancel</button></div></div>';
    document.body.appendChild(v); document.body.classList.add("noscroll");
    v.querySelector("#eq-q").value = base.q; v.querySelector("#eq-w").value = base.why || "";
    base.options.forEach(function (o, n) { v.querySelector("#eq-o" + n).value = o; });
    var close = function () { v.remove(); document.body.classList.remove("noscroll"); };
    v.querySelector("#eq-x").onclick = close;
    v.addEventListener("click", function (e) { if (e.target === v) close(); });
    var rs = v.querySelector("#eq-r");
    if (rs) rs.onclick = function () { var mm = qMine(); if (mm[k]) { delete mm[k].ed; if (!mm[k].ig) mm[k] = { t: Date.now(), off: 1 }; store.set("sina:qmine", mm); } close(); toast("Back to the original."); if (done) done(); };
    v.querySelector("#eq-s").onclick = function () {
      var ed = { q: v.querySelector("#eq-q").value.trim(), options: base.options.map(function (o, n) { return v.querySelector("#eq-o" + n).value.trim(); }), answers: [], why: v.querySelector("#eq-w").value.trim() };
      base.options.forEach(function (o, n) { if (v.querySelector("#eq-c" + n).checked) ed.answers.push(n); });
      if (!ed.q || ed.options.some(function (o) { return !o; })) { toast("Fill in the question and every option."); return; }
      if (!ed.answers.length) { toast("Tick at least one right option."); return; }
      var mm = qMine(), cur = mm[k] && !mm[k].off ? mm[k] : {};
      cur.ed = ed; cur.txt = String(q.q || "").slice(0, 160); cur.lid = q._lid || src; cur.t = Date.now(); delete cur.off;
      mm[k] = cur; store.set("sina:qmine", mm); ev("q-edit");
      /* offer to send the change as a report, prefilled */
      var orig = { q: q.q, options: q.options, answers: q.answers || [q.answer] };
      var diff = [];
      if (ed.q !== orig.q) diff.push("Question: " + ed.q);
      ed.options.forEach(function (o, n) { if (o !== orig.options[n]) diff.push("Option " + "ABCDEFGH"[n] + ": " + o); });
      if (ed.answers.join(",") !== orig.answers.slice().sort().join(",")) diff.push("Right answer(s): " + ed.answers.map(function (n) { return "ABCDEFGH"[n]; }).join(", "));
      v.querySelector(".rdlg-box").innerHTML = '<h2>Saved</h2><p class="meta">Your copy replaces this question in your quizzes.</p>' + (diff.length ? "<p>Send this change as a report too, so the question can be fixed for everyone?</p>" : "") +
        '<div class="row">' + (diff.length ? '<button class="btn primary" id="eq-rep" type="button">Send as a report</button>' : "") + '<button class="btn" id="eq-ok" type="button">' + (diff.length ? "No thanks" : "Close") + "</button></div>";
      v.querySelector("#eq-ok").onclick = function () { close(); if (done) done(); };
      var rp = v.querySelector("#eq-rep");
      if (rp) rp.onclick = function () { close(); reportDialog(q, src, orig.answers); var nt = document.getElementById("rd-note"); if (nt) nt.value = "My correction:\n" + diff.join("\n"); if (done) done(); };
    };
  }
  function ignoredView() {
    var m = qMine(), keys = Object.keys(m).filter(function (k) { return m[k] && !m[k].off && (m[k].ig || m[k].ed); }).sort(function (a, b) { return m[b].t - m[a].t; });
    var WHY = {}; IG_WHY.forEach(function (w) { WHY[w[0]] = w[1]; });
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Ignored questions</p><h1>Ignored and edited questions</h1><p class="meta">Questions you ignored never come up in your quizzes. Edited ones show your copy and do not count toward your progress.</p>';
    html += keys.length ? '<ul class="ig-list">' + keys.map(function (k) {
      var e = m[k];
      return '<li><p class="ig-q">' + esc(e.txt || "Question") + '</p><p class="meta">' + esc(srcTitle(e.lid || "") || "") + (e.ig ? " · Ignored: " + esc(WHY[e.ig] || "") : "") + (e.ed ? " · Edited copy" : "") + "</p>" +
        '<div class="row">' + (e.ig ? '<button type="button" class="btn small-btn" data-un="' + esc(k) + '">Bring it back</button>' : "") + (e.ed ? '<button type="button" class="btn small-btn" data-rs="' + esc(k) + '">Reset to original</button>' : "") + "</div></li>";
    }).join("") + "</ul>" : '<p class="empty-note">Nothing here. Under any answered question, "Ignore" and "Edit" add it to this list.</p>';
    setView(html + "</div>", "Ignored questions");
    app.querySelectorAll("[data-un]").forEach(function (b) { b.onclick = function () { var mm = qMine(), e = mm[b.dataset.un]; if (e) { delete e.ig; if (!e.ed) mm[b.dataset.un] = { t: Date.now(), off: 1 }; store.set("sina:qmine", mm); } ignoredView(); }; });
    app.querySelectorAll("[data-rs]").forEach(function (b) { b.onclick = function () { var mm = qMine(), e = mm[b.dataset.rs]; if (e) { delete e.ed; if (!e.ig) mm[b.dataset.rs] = { t: Date.now(), off: 1 }; store.set("sina:qmine", mm); } ignoredView(); }; });
  }
  function questionsPanel(p, lec, resume) {
    var drafts = {};
    var offPics = 0;
    if (!resume && navigator.onLine === false && lec.mcqs.length > 1) {   /* pictures are not kept offline, so their questions could not be answered */
      var keep = lec.mcqs.filter(function (q) { var pic = q.img || q.occ || q.m3d; if (pic) offPics++; return !pic; });
      if (keep.length) lec = Object.assign({}, lec, { mcqs: keep }); else offPics = 0;
      if (offPics) setTimeout(function () { toast(offPics + " picture question" + (offPics > 1 ? "s were" : " was") + " left out because you're offline.", 4200); }, 400);
    }
    /* once, on a laptop: the quiz keys */
    if (!store.get("sina:keysTip", false) && window.matchMedia && matchMedia("(pointer: fine)").matches) { store.set("sina:keysTip", true); setTimeout(function () { toast("Tip: press A to E to pick an answer, Enter to check and go on, S to save.", 5200); }, 900); }
    var all = lec.mcqs.length > 1 ? lec.mcqs.filter(function (q) { return !qIgnored(q._k || qKey(q)); }).map(qApply) : lec.mcqs.map(qApply), qs = all, fullRun = true, i = 0, score = 0, wrong = [], done = [], marked = {}, key = "sina:best:" + lec.id, LET = "abcdefgh", streak = 0;
    if (resume) { qs = resume.qs; all = resume.full ? resume.qs : all; fullRun = !!resume.full; done = resume.done || []; i = 0; while (i < qs.length && done[i]) i++; if (i >= qs.length) i = qs.length - 1; }
    vbMarked(qs, marked); savedMarked(qs, marked);
    /* Save keeps a question for later; case-bank questions keep their own marks (sina:vbmark) */
    function onSave(k, on) {
      var q = qs[k]; if (!q) return;
      if (q.case && q.case.v) return vbMark(qs)(k, on);
      savedSet(q, q._lid || lec.id, on); ev(on ? "q-save" : "q-unsave");
      if (on && !store.get("sina:savedTip", 0)) { store.set("sina:savedTip", 1); toast("Saved. Find it under More, Saved questions.", 4200); }
    }
    /* resume: the unfinished quiz is saved after every answer (one at a time, the most recent) */
    var smartBeta = /^mix:[^:+]+:smart$/.test(lec.id); /* Smart MCQ beta sessions never touch the student's saved quiz (sina:resume is synced) */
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
      return qxHTML(q, lec.id, signHTML(q.sign) + ansFigHTML(q) + qClipHTML(q)) + refsHTML(q) + caseSrcHTML(q) + '<div class="rep-line q-acts"><button type="button" class="ico-btn q-rep" id="rep" aria-label="Report a mistake in this question" data-tip="Report a mistake in this question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
    }
    function render() {
      if (i >= qs.length) {
        clearResume();
        score = 0; wrong = [];
        qs.forEach(function (q, n) { var d = done[n] || { chosen: [], ok: false, pts: 0 }; score += d.ok ? 1 : (d.pts || 0); if (!d.ok) wrong.push({ q: q, n: n + 1, chosen: d.chosen }); });
        score = Math.round(score * 100) / 100;
        var full = fullRun, best = store.get(key, 0);
        if (full && score > best && !/^mix:[^:+]+:smart$/.test(lec.id)) { best = score; store.set(key, best); } /* no best-score key for Smart MCQ beta sessions */
        var missed = wrong.slice();
        /* recap: one mark per question, in order; tap one to go back to it */
        var recap = '<div class="recap" aria-label="Your answers, question by question">' + qs.map(function (q, n) {
          var d = done[n] || { skipped: true }, k = d.ok ? "ok" : d.skipped || !d.chosen || !d.chosen.length ? "skip" : d.pts > 0 ? "part" : "no";
          var lab = { ok: "right", no: "wrong", part: "partly right", skip: "not answered" }[k];
          return '<button type="button" class="recap-m ' + k + '" style="--i:' + Math.min(n, 24) + '" data-n="' + n + '" aria-label="Question ' + (n + 1) + ": " + lab + '">' + { ok: "✓", no: "×", part: "½", skip: "–" }[k] + "</button>";
        }).join("") + "</div>";
        p.innerHTML = scoreRevealHTML(score, qs.length) + recap +
          (full ? "<p>Best score on this device: " + fmtPts(best) + " / " + all.length + ".</p>" : "<p>Retry of the questions you missed.</p>") +
          '<div class="row">' + (markedList(marked).length ? '<button class="btn primary" id="gomk">Go back to saved questions (' + markedList(marked).length + ')</button>' : "") + (missed.length ? '<button class="btn primary" id="rev">Show only my wrong answers (' + missed.length + ')</button><button class="btn" id="retry">Retry only these</button>' : '<p class="src">No wrong answers. Well done.</p>') +
          '<button class="btn" id="again">' + (full ? "Try again" : "Back to the full quiz") + '</button></div>' + weakHTML(missed.map(function (w) { return { q: w.q, lid: lec.id }; })) + '<div id="review"></div>';
        scoreReveal(p, score, qs.length); streak = 0;
        p.querySelectorAll(".recap-m").forEach(function (b) { b.onclick = function () { i = +b.dataset.n; render(); window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 120); }; });
        /* Smart MCQ beta hook: lets the beta add its revision summary under the score */
        try { document.dispatchEvent(new CustomEvent("sina:quizend", { detail: { lec: lec.id, qs: qs, done: done, panel: p } })); } catch (e) {}
        var gm = p.querySelector("#gomk"); if (gm) gm.onclick = function () { i = markedList(marked)[0]; render(); window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 120); };
        p.querySelector("#again").onclick = function () { qs = all.map(shuffleQ); fullRun = true; i = 0; score = 0; wrong = []; done = []; marked = {}; vbMarked(qs, marked); savedMarked(qs, marked); render(); };
        if (missed.length) {
          p.querySelector("#retry").onclick = function () { qs = missed.map(function (w) { return shuffleQ(w.q); }); fullRun = false; i = 0; score = 0; wrong = []; done = []; marked = {}; vbMarked(qs, marked); savedMarked(qs, marked); render(); };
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
                }).join("") + qxHTML(q, lec.id, signHTML(q.sign) + ansFigHTML(q)) + "</div>";
            }).join("");
            box.scrollIntoView({ behavior: "smooth", block: "start" });
          };
        }
        return;
      }
      var q = qs[i], multi = true, shownAt = Date.now();   /* seconds on a question, for anonymous stats and mock timers */
      var qfig = q._fig || (lec.visual && lec.visual.figure);
      var qph = q.img ? qimgHTML(q) : q.m3d ? m3dHTML(q) : q.flow ? flowHTML(q, !!done[i]) : q.occ ? occHTML(q, !!done[i]) : q.target ? photoQ(q._lid || lec.id, q.target) : "";
      var pic = qph ? qph : (q.target && qfig)
        ? '<div class="diagram-box qfig">' + figureSVG(qfig, { mode: "quiz", target: q.target, uid: "q" + i, options: q.options }) + "</div>"
        : "";
      p.innerHTML = qbarHTML(i, qs.length, marked, i + 1 < qs.length ? "Next" : "Finish", false, false, true) + qMenuHTML() + '<p class="qhead">' + (q.src && srcSection(q, lec.id) < 0 ? '<span class="qsrc">' + esc(q.src) + "</span>" : "") + (q._from || q.seen ? '<span class="qfrom">' + esc(q._from || q.seen) + "</span>" : "") + (q._off ? '<span class="qoff">Not on the midterm</span>' : "") + (q._fin ? '<span class="qoff">Not on the final</span>' : "") + (q.extra ? '<span class="qoff qextra">' + esc(q.extra) + "</span>" : "") + flameHTML(streak, false) + repeatHTML(q) + '</p>' + ecgProgress(done.filter(Boolean).length / qs.length) + caseHTML(q) + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, qfig)) + "</p>" + pic +
        (q._fmt ? '<p class="src">' + (q._fmt === "single" ? "Choose one answer" : "Select all that apply") + "</p>" : "") + q.options.map(function (o, n) { return '<button class="opt" data-n="' + n + '" aria-pressed="false"><span class="letter">' + LET[n].toUpperCase() + "</span><span>" + esc(o) + "</span></button>"; }).join("") + '<p id="qsr" class="sr-only" role="status" aria-live="polite"></p><div id="fb"></div>' + (multi ? '<div class="qdock"><button class="btn primary" id="chk" type="button" disabled>Check</button></div>' : "");
      centerTarget(p); m3dMount(p, q);
      var opts = p.querySelectorAll(".opt");
      function finish(chosen, skipped) {
        var ans = q.answers || [q.answer];
        var ok = chosen.length === ans.length && chosen.every(function (n) { return ans.indexOf(n) > -1; }), pts = qPoints(q, chosen);
        var fresh = !done[i];
        if (fresh) {
          done[i] = { chosen: chosen, ok: ok, pts: pts, skipped: !!skipped };
          /* an edited copy is the student's own question: it never counts toward progress, leagues, duels or the planner */
          if (!q._ed) {
            trackAnswer(q, lec.id, ok);
            if (!skipped && !smartBeta) missRecord(q, chosen, ok, q._lid || lec.id);
            /* Smart MCQ beta hook (js/smart-beta.js listens only when the beta is switched on) */
            try { document.dispatchEvent(new CustomEvent("sina:answer", { detail: { q: q, lec: lec.id, chosen: chosen.slice(), ok: ok, skipped: !!skipped, ms: Date.now() - shownAt } })); } catch (e) {}
          }
          var was = streak; streak = ok ? streak + 1 : 0;
          var fl = p.querySelector(".streak"); if (fl) fl.outerHTML = flameHTML(streak, streak === 5 || (was >= 5 && !ok), was);
          else if (streak >= 5) p.querySelector(".qhead").insertAdjacentHTML("beforeend", flameHTML(streak, streak === 5));
        }
        opts.forEach(function (x) {
          var n = +x.dataset.n; x.disabled = true; x.classList.remove("picked");
          if (ans.indexOf(n) > -1) x.classList.add("correct"); else if (chosen.indexOf(n) > -1) x.classList.add("wrong");
          /* screen readers hear the result too, not only the colour */
          var srt = ans.indexOf(n) > -1 ? (chosen.indexOf(n) > -1 ? "Your answer, correct." : "Correct answer.") : chosen.indexOf(n) > -1 ? "Your answer, wrong." : "";
          if (srt) x.insertAdjacentHTML("beforeend", '<span class="sr-only"> ' + srt + "</span>");
          var on = optNote(q, n); if (on) x.insertAdjacentHTML("beforeend", '<span class="onote">' + (/^(correct|wrong)\b/i.test(on) ? "" : ans.indexOf(n) > -1 ? "Correct. " : "Wrong. ") + esc(on) + "</span>");
        });
        var c = p.querySelector("#chk");
        if (c) { var nx = document.createElement("button"); nx.className = "btn primary"; nx.id = "qnext"; nx.type = "button"; nx.innerHTML = (i + 1 < qs.length ? "Next question" : "See score") + " &rarr;"; nx.onclick = function () { p.querySelector("#fwd").click(); }; c.replaceWith(nx); }
        if (q.origin && !p.querySelector(".qhead .qorigin")) p.querySelector(".qhead").insertAdjacentHTML("beforeend", originHTML(q));
        if (fresh && !skipped) answerFx(opts, ans, chosen, ok);
        var ot = p.querySelector(".otile.q"); if (ot) { ot.classList.add("show"); ot.textContent = ""; }
        if (q.flow) { var fq = p.querySelector(".flowq"); if (fq) fq.outerHTML = flowHTML(q, true); }
        document.getElementById("fb").innerHTML = feedback(q, ok, skipped, (done[i] || {}).pts);
        var qsr = p.querySelector("#qsr"); if (qsr) qsr.textContent = skipped ? "Skipped. The correct answer is " + ans.map(function (n) { return LET[n].toUpperCase(); }).join(", ") + "." : ok ? "Correct." : "Wrong. The correct answer is " + ans.map(function (n) { return LET[n].toUpperCase(); }).join(", ") + ".";
        if (!skipped) followMount(document.getElementById("fb"), q);
        if (!skipped && !ok) drillMount(document.getElementById("fb"), q, chosen, q._lid || lec.id, function () { p.querySelector("#fwd").click(); });
        p.querySelector("#rep").onclick = function () { reportMistake(q, lec.id); };
        var mlid = q._lid || lec.id;
        qMenuAnswered(p, {
          mk: S.lectures[mlid] && !S.lectures[mlid]._stub ? function () { var ans = q.answers || [q.answer]; myCardDialog(mlid, { front: q.q, back: ans.map(function (n) { return q.options[n]; }).join("; "), extra: q.why || "" }); } : null,
          ed: function () { editQDialog(q, lec.id); }
        });
        /* optional written reasoning (js/reason.js): adds its box to the feedback, never touches score or progress */
        try { document.dispatchEvent(new CustomEvent("sina:feedback", { detail: { q: q, key: q._k || qKey(q), lec: q._lid || lec.id, quiz: lec.id, ed: !!q._ed, ok: ok, skipped: !!skipped, fresh: fresh, el: document.getElementById("fb") } })); } catch (e) {}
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
      qbarWire(p, { i: i, n: qs.length, marked: marked, save: true, state: function (k) { var x = done[k]; return x ? (x.ok ? "ok" : "bad") : ""; }, go: function (k) { i = k; render(); toTop(); }, onMark: onSave });
      p.querySelector("#prev").onclick = function () { if (i > 0) { i--; render(); toTop(); } };
      qMenuWire(p, q, lec.id, function () {
        /* ignored before answering: take it out of this quiz and show the next one */
        if (done[i]) return;
        var k = q._k || qKey(q), shift = function (o) { var n = {}; Object.keys(o).forEach(function (x) { x = +x; if (x < i) n[x] = o[x]; else if (x > i) n[x - 1] = o[x]; }); return n; };
        all = all.filter(function (x) { return (x._k || qKey(x)) !== k; });
        qs = qs.slice(); qs.splice(i, 1); done.splice(i, 1); drafts = shift(drafts); marked = shift(marked);
        if (!qs.length) { history.back(); return; }
        if (i >= qs.length) i = qs.length - 1;
        render(); toTop();
      });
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

  /* ---------- AnKing-style card faces ----------
     A card can be { type: "text", front, back } (as before) or carry AnKing fields:
       type "cloze": front holds {{c1::...}} blanks and k says which number this card asks; the answer shows them filled
       extra: one line, or a list of [item, reason] shown as "item : reason" under a thin line
       img: a picture (or list) shown on the answer side
     Text keeps <b>, <i>, <br>, <sub>, <sup>; everything else is escaped. */
  function richText(s) {
    return esc(s).replace(/&lt;(\/?)(b|i|br|sub|sup)\s*\/?&gt;/g, "<$1$2>").replace(/==(.+?)==/g, '<b class="hy">$1</b>');
  }
  /* card text without cloze braces or high-yield marks, for search */
  function cardPlain(t) { return String(t || "").replace(/\{\{c\d+::(.*?)(?:::.*?)?\}\}/g, "$1").replace(/==(.+?)==/g, "$1").replace(/<\/?[a-z][^>]*>/gi, ""); }
  function clozeHTML(t, k, open) {
    return richText(t).replace(/\{\{c(\d+)::(.*?)(?:::(.*?))?\}\}/g, function (_, n, ans, hint) {
      if (+n !== k) return ans;
      return open ? '<span class="cl">' + ans + "</span>" : '<span class="cl">[' + (hint || "...") + "]</span>";
    });
  }
  function extraHTML(x) {
    if (!x) return "";
    return '<div class="ak-x">' + (Array.isArray(x) ? "<ul>" + x.map(function (p) { return "<li>" + richText(p[0]) + " : " + richText(p[1]) + "</li>"; }).join("") + "</ul>" : "<p>" + richText(x) + "</p>") + "</div>";
  }
  function cardImgs(c) {
    return [].concat(c.img || []).map(function (src) { return '<img class="ak-img" src="' + esc(src) + '" alt="" loading="lazy">'; }).join("") + signHTML(c.sign);
  }
  function isAnki(c) { return c.type === "cloze" || !!c.extra || !!c.img || !!c.mine; }
  /* full-screen study: the browser's own full screen where allowed (not iPhone Safari), and a focus layout everywhere */
  function fcFull(on) {
    document.body.classList.toggle("fc-full", on);
    try {
      if (on && document.fullscreenEnabled && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {});
      if (!on && document.fullscreenElement) document.exitFullscreen().catch(function () {});
    } catch (e) {}
  }
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement) document.body.classList.remove("fc-full"); });
  window.addEventListener("hashchange", function () { if (document.body.classList.contains("fc-full")) fcFull(false); });
  var FS_IN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
  var FS_OUT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  function fsBtn() { var on = document.body.classList.contains("fc-full"); return '<button type="button" class="btn fc-fs" id="fcfs" aria-pressed="' + on + '" aria-label="' + (on ? "Exit full screen" : "Full screen") + '" title="' + (on ? "Exit full screen (F)" : "Full screen (F)") + '">' + (on ? FS_OUT : FS_IN) + "</button>"; }

  /* ---------- personal flashcards: made by the student, kept on this device (and in their Sina account), studied with the lecture's cards ----------
     sina:mycards = { id: { lid, front, back, extra, t, del } }; a deleted card keeps a stub so account sync does not bring it back */
  function myCardsAll() { return store.get("sina:mycards", {}); }
  function myCards(lid) {
    var all = myCardsAll(), out = [];
    Object.keys(all).forEach(function (id) { var c = all[id]; if (c && !c.del && c.lid === lid) out.push({ id: id, type: "text", front: c.front, back: c.back, extra: c.extra || "", mine: 1, t: c.t }); });
    return out.sort(function (a, b) { return a.t - b.t; });
  }
  /* ---------- sharing a set of your own cards in a thread (js/community.js writes it to the database) ----------
     myDecks() lists what you could share, one group per lecture; takeCards() puts a shared set into your own cards.
     An imported card is an ordinary personal card from then on: you can edit it, delete it, and it is scheduled like the rest. */
  function myDecks() {
    var all = myCardsAll(), by = {};
    Object.keys(all).forEach(function (id) {
      var c = all[id]; if (!c || c.del || !c.lid || !c.front || !c.back) return;
      (by[c.lid] = by[c.lid] || []).push({ id: id, f: c.front, b: c.back, x: c.extra || "", t: c.t || 0 });
    });
    return Object.keys(by).map(function (lid) {
      return { lid: lid, title: lectureTitle(lid) || (S.lectures[lid] || {}).title || lid, cards: by[lid].sort(function (a, b) { return a.t - b.t; }) };
    }).sort(function (a, b) { return b.cards.length - a.cards.length; });
  }
  /* the same card shared twice, or shared back to the student who wrote it, must not pile up: a card already in
     this lecture with the same front and back is skipped, whoever it came from */
  function takeCards(deck) {
    var lid = deck && deck.lid, list = (deck && deck.c) || [];
    if (!lid || !S.lectures[lid] || !list.length) return { added: 0, skipped: 0 };
    var all = myCardsAll(), have = {}, added = 0, skipped = 0;
    var norm = function (t) { return String(t || "").replace(/\s+/g, " ").trim().toLowerCase(); };
    Object.keys(all).forEach(function (id) { var c = all[id]; if (c && !c.del && c.lid === lid) have[norm(c.front) + "|" + norm(c.back)] = 1; });
    list.forEach(function (c) {
      var f = String(c && c.f || "").trim(), b = String(c && c.b || "").trim();
      if (!f || !b) return;
      var k = norm(f) + "|" + norm(b);
      if (have[k]) { skipped++; return; }
      have[k] = 1;
      all["my-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)] = {
        lid: lid, front: f.slice(0, 300), back: b.slice(0, 600), extra: String(c.x || "").slice(0, 600), t: Date.now() + added
      };
      added++;
    });
    if (added) store.set("sina:mycards", all);
    return { added: added, skipped: skipped };
  }
  function myCardDialog(lid, init, onDone) {
    var v = document.createElement("div"), isNew = !init || !init.id;
    init = init || {};
    v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", isNew ? "Make a flashcard" : "Edit your card");
    v.innerHTML = '<div class="rdlg-box"><h2>' + (isNew ? "Make a flashcard" : "Edit your card") + '</h2><p class="meta">Saved in ' + esc(lectureTitle(lid) || (S.lectures[lid] && S.lectures[lid].title) || "this lecture") + ". Only you see it.</p>" +
      '<label class="rdlg-l" for="mc-f">Front (question)</label><textarea id="mc-f" rows="3" maxlength="600"></textarea>' +
      '<label class="rdlg-l" for="mc-b">Back (answer)</label><textarea id="mc-b" rows="3" maxlength="600"></textarea>' +
      '<label class="rdlg-l" for="mc-x">Why (optional)</label><textarea id="mc-x" rows="2" maxlength="800"></textarea>' +
      '<p class="meta">Tip: write <b>==key fact==</b> to mark it in red.</p>' +
      '<div class="row"><button class="btn primary" id="mc-s" type="button">Save card</button>' + (isNew ? '<button class="btn" id="mc-o" type="button">Save and open</button>' : '<button class="btn" id="mc-d" type="button">Delete</button>') + '<button class="btn" id="mc-c" type="button">Cancel</button></div></div>';
    document.body.appendChild(v); document.body.classList.add("noscroll");
    v.querySelector("#mc-f").value = init.front || ""; v.querySelector("#mc-b").value = init.back || ""; v.querySelector("#mc-x").value = typeof init.extra === "string" ? init.extra : "";
    var close = function () { v.remove(); document.body.classList.remove("noscroll"); };
    v.querySelector("#mc-c").onclick = close;
    v.addEventListener("click", function (e) { if (e.target === v) close(); });
    v.querySelector("#mc-f").focus();
    function saveCard() {
      var f = v.querySelector("#mc-f").value.trim(), b = v.querySelector("#mc-b").value.trim();
      if (!f || !b) { toast("Write a front and a back."); return false; }
      var all = myCardsAll(), id = init.id || "my-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      all[id] = { lid: lid, front: f, back: b, extra: v.querySelector("#mc-x").value.trim(), t: (all[id] && all[id].t) || Date.now() };
      store.set("sina:mycards", all); close();
      return true;
    }
    v.querySelector("#mc-s").onclick = function () {
      if (!saveCard()) return;
      toast(isNew ? "Card saved. It is in this lecture's flashcards." : "Card updated.");
      if (onDone) onDone();
    };
    /* "Save and open" goes straight to the lecture's flashcards, showing the cards this student wrote */
    var open = v.querySelector("#mc-o");
    if (open) open.onclick = function () {
      if (!saveCard()) return;
      var want = "#/lecture/" + lid + "/cards/mine";
      if (location.hash === want) { if (onDone) onDone(); } else location.hash = want;
    };
    var del = v.querySelector("#mc-d");
    if (del) del.onclick = function () {
      var all = myCardsAll(); all[init.id] = { lid: lid, del: 1, t: Date.now() }; store.set("sina:mycards", all);
      var sr = store.get("sina:fcsrs", {}); delete sr[lid + "|" + init.id]; store.set("sina:fcsrs", sr);
      close(); toast("Card deleted."); if (onDone) onDone();
    };
  }
  /* ---------- download for Anki: builds an .apkg in the browser (js/apkg.js, from src/apkg.ts, plus sql.js), loaded only on tap ---------- */
  var apkgLoad = null;
  function loadApkg() {
    if (window.SinaApkg && window.initSqlJs) return Promise.resolve();
    if (apkgLoad) return apkgLoad;
    var v = (S.manifest && S.manifest.v) || String(Date.now());
    function one(src) { return new Promise(function (ok, no) { var t = document.createElement("script"); t.src = src + "?v=" + v; t.onload = ok; t.onerror = function () { apkgLoad = null; no(new Error("load")); }; document.head.appendChild(t); }); }
    apkgLoad = one("js/vendor/sql-asm.js").then(function () { return one("js/apkg.js"); });
    return apkgLoad;
  }
  function ankiDialog(lec) {
    var sub = subjectById(lec.subject), lids = [];
    if (sub) sub.groups.forEach(function (g) { g.items.forEach(function (it) { var L = S.lectures[it.id]; if (L && !L._stub && (L.cards || []).some(function (c) { return c && (c.type === "text" || c.type === "cloze"); })) lids.push(it.id); }); });
    var count = function (ids) { var n = 0; ids.forEach(function (id) { n += (S.lectures[id].cards || []).filter(function (c) { return c && (c.type === "text" || c.type === "cloze"); }).length + myCards(id).length; }); return n; };
    var v = document.createElement("div");
    v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Download for Anki");
    v.innerHTML = '<div class="rdlg-box"><h2>Download for Anki</h2><p class="meta">An .apkg file that opens in Anki, AnkiDroid or AnkiMobile, with the slide pictures. Your own cards are included. Your Sina progress stays here.</p>' +
      '<div class="anki-ch"><button class="btn primary" type="button" data-s="lec">This lecture (' + count([lec.id]) + " cards)</button>" +
      (sub && lids.length > 1 ? '<button class="btn" type="button" data-s="sub">All of ' + esc(sub.name) + " (" + count(lids) + " cards)</button>" : "") + "</div>" +
      '<p class="meta" id="anki-st" aria-live="polite"></p><div class="row"><button class="btn" id="anki-x" type="button">Close</button></div></div>';
    document.body.appendChild(v); document.body.classList.add("noscroll");
    var close = function () { v.remove(); document.body.classList.remove("noscroll"); };
    v.querySelector("#anki-x").onclick = close;
    v.addEventListener("click", function (e) { if (e.target === v) close(); });
    var st = v.querySelector("#anki-st");
    v.querySelectorAll("[data-s]").forEach(function (b) {
      b.onclick = function () {
        var ids = b.dataset.s === "sub" ? lids : [lec.id], name = b.dataset.s === "sub" ? sub.name : (lectureTitle(lec.id) || lec.title);
        v.querySelectorAll("[data-s]").forEach(function (x) { x.disabled = true; });
        st.textContent = "Preparing the deck…";
        loadApkg().then(function () {
          var parts = ids.map(function (id) { var L = S.lectures[id]; return { name: lectureTitle(id) || L.title, key: id, cards: (L.cards || []).concat(myCards(id)) }; });
          return window.SinaApkg.build("Sina::" + (sub ? sub.name : "Flashcards"), parts, function (t) { st.textContent = t; });
        }).then(function (blob) {
          var a = document.createElement("a"), url = URL.createObjectURL(blob);
          a.href = url; a.download = "Sina - " + name.replace(/[^A-Za-z0-9 _.-]/g, "").trim() + ".apkg"; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
          st.textContent = "Done. Open the file with Anki to import it."; ev("anki-download", b.dataset.s);
          v.querySelectorAll("[data-s]").forEach(function (x) { x.disabled = false; });
        }, function () { st.textContent = "Could not build the deck. Check your connection and try again."; v.querySelectorAll("[data-s]").forEach(function (x) { x.disabled = false; }); });
      };
    });
  }
  /* lecture flashcards, scheduled like Anki (sina:fcsrs, key "lectureId|cardId") */
  function cardsPanel(p, lec, start) {
    p.classList.add("fc-panel");
    var filter = start === "mine" && myCards(lec.id).length ? "mine" : "all", cram = false, queue = [], shown = false, done = 0, LK = lec.id + "|";
    var kinds = [];
    function setKinds() {
      var pics = lec.cards.some(function (x) { return x.type === "image"; }), mine = myCards(lec.id).length;
      kinds = pics || mine ? [["all", "All"]].concat(pics ? [["text", "Text"], ["image", "Pictures"]] : [], mine ? [["mine", "Mine (" + mine + ")"]] : []) : [];
      if (filter === "mine" && !mine) filter = "all";
    }
    setKinds();
    function pool() { var m = fcOffMap(); return lec.cards.concat(myCards(lec.id)).filter(function (c) { return !m[LK + c.id] && (filter === "all" || (filter === "mine" ? c.mine : c.type === filter && !c.mine)); }); }
    function build() {
      var sr = store.get("sina:fcsrs", {}), d = dayNo(), L = pool();
      queue = cram ? shuffle(L.slice()) : shuffle(L.filter(function (c) { var e = sr[LK + c.id]; return e && e[0] <= d; })).concat(L.filter(function (c) { return !sr[LK + c.id]; }));
    }
    function reset() { if (!confirm("Reset your progress on these cards? Their review history will be erased and can't be brought back.")) return; var sr = store.get("sina:fcsrs", {}); Object.keys(sr).forEach(function (k) { if (k.indexOf(LK) === 0) delete sr[k]; }); store.set("sina:fcsrs", sr); cram = false; done = 0; shown = false; build(); render(); }
    function render() {
      var sr = store.get("sina:fcsrs", {}), d = dayNo(), L = pool(), nN = 0, nL = 0, nR = 0;
      queue.forEach(function (c) { var e = sr[LK + c.id]; if (!e) nN++; else if (!e[1]) nL++; else nR++; });
      var learned = L.filter(function (c) { var e = sr[LK + c.id]; return e && e[1] > 0; }).length;
      var tools = '<div class="deck-tools"><div class="chips" role="group" aria-label="Card type">' + kinds.map(function (f) { return '<button data-f="' + f[0] + '" aria-pressed="' + (f[0] === filter) + '">' + f[1] + "</button>"; }).join("") +
        '</div><span class="progress-line">' + (queue.length ? nN + " new · " + nL + " learning · " + nR + " to review" : learned + " of " + L.length + " cards learned") + "</span>" +
        '<button type="button" class="btn small-btn" id="fcnew" aria-label="Make your own flashcard">+ Card</button><button type="button" class="btn small-btn" id="fcanki" aria-label="Download these flashcards for Anki">Anki</button>' + (queue.length ? fsBtn() : "") + "</div>";
      function wireChips() {
        p.querySelectorAll(".chips button").forEach(function (b) { b.onclick = function () { filter = b.dataset.f; shown = false; build(); render(); }; });
        var fs = p.querySelector("#fcfs"); if (fs) fs.onclick = function () { fcFull(!document.body.classList.contains("fc-full")); render(); };
        var nb = p.querySelector("#fcnew"); if (nb) nb.onclick = function () { myCardDialog(lec.id, null, function () { setKinds(); build(); render(); }); };
        var ab = p.querySelector("#fcanki"); if (ab) ab.onclick = function () { ankiDialog(lec); };
      }
      if (!queue.length) {
        if (document.body.classList.contains("fc-full")) fcFull(false);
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
      var anki = isAnki(c);
      var front = '<div class="kind">' + (c.mine ? "Your card" : c.type === "image" ? "Picture card" : c.type === "cloze" ? "Fill in the blank" : "Text card") + (e ? "" : ' <span class="ak-newtag">New</span>') + (c.mine ? ' <button type="button" class="linkbtn fc-edit" id="fcedit">Edit</button>' : "") + '</div><div class="front">' +
        (c.type === "cloze" ? clozeHTML(c.front, c.k || 1, false) : anki ? richText(c.front) : esc(c.type === "image" && lec.visual && lec.visual.figure ? figQText({ q: c.front, target: c.target }, lec.visual.figure) : c.front)) + "</div>" + pic;
      var backHTML = c.type === "cloze"
        ? '<div class="front">' + clozeHTML(c.front, c.k || 1, true) + "</div>" + extraHTML(c.extra) + cardImgs(c)
        : '<div class="front small">' + (anki ? richText(c.front) : esc(c.front)) + '</div><div class="back"><p>' + (anki ? richText(c.back) : esc(c.back)) + "</p></div>" + extraHTML(c.extra) + cardImgs(c);
      p.innerHTML = tools +
        '<div class="fc-stage"><div class="fcard flip3d' + (anki ? " anki" : "") + (shown ? " flipped" : "") + '" aria-live="polite"><div class="fc-face fc-front">' + front + '<p class="fc-tap">Tap to flip</p></div>' +
        '<div class="fc-face fc-back"><div class="kind">Answer</div>' + backHTML + "</div></div></div>" +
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
      var ed = p.querySelector("#fcedit");
      if (ed) ed.onclick = function (ev2) { ev2.stopPropagation(); myCardDialog(lec.id, c, function () { setKinds(); build(); shown = false; render(); }); };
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

  /* ---------- past papers ---------- */
  /* ---------- Practice: questions by lecture and past papers as quizzes, per subject ---------- */
  function practiceCount(sb) {
    var lec = 0;
    (sb.groups || []).forEach(function (g) { g.items.forEach(function (it) { var L = S.lectures[it.id]; if (L) lec += (L.mcqs || []).length; }); });
    var papers = (S.papers || []).filter(function (x) { return x.subject === sb.id && x.questions && x.questions.length; }).length;
    return { lec: lec, papers: papers };
  }
  function practiceHome() {
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Practice questions</p><h1>Practice questions</h1><p class="meta">Pick a subject, then practise by lecture or do a past paper as a quiz.</p><div class="row" style="margin:0 0 1rem"><a class="btn" href="#/progress">My progress</a>' + (S.api ? '<a class="btn" href="#/leaderboard">Leaderboard</a>' : "") + '<a class="btn" href="#/mistakes">Redo my mistakes (' + mistakeList().length + ')</a></div>';
    progSemesters().forEach(function (k) {
      var subs = progSubjects().filter(function (sb) { return sb.semester === k && (practiceCount(sb).lec || practiceCount(sb).papers); });
      if (!subs.length) return;
      html += '<h3 class="sem-title">' + esc(T("home.semester", { n: k.replace(/^S/, "") })) + '</h3><ul class="subject-list">' + subs.map(function (sb) {
        var c = practiceCount(sb), mid = subjectMid(sb);
        return '<li><a href="#/practice/' + sb.id + '"><span><span class="name">' + esc(sb.name) + "</span>" + (mid ? '<span class="desc"><span class="pill mid">Midterm</span></span>' : "") + '</span><span class="tag live">' + c.lec + " questions" + (c.papers ? " &middot; " + c.papers + " paper" + (c.papers > 1 ? "s" : "") : "") + "</span></a></li>";
      }).join("") + "</ul>";
    });
    setView(html + "</div>", "Practice questions");
  }
  function practiceView(id, sec, arg) {
    var s = subjectById(id);
    if (!s || !s.groups) return practiceHome();
    var c = practiceCount(s), papers = (S.papers || []).filter(function (x) { return x.subject === s.id; });
    var secs = [["lectures", "By lecture"]]; if (papers.length) secs.push(["papers", "Past papers"]);
    if (!secs.some(function (x) { return x[0] === sec; })) sec = "lectures";
    var html = '<div class="wrap' + (sec === "lectures" ? " pq-page" : "") + '"><p class="crumbs"><a href="#/">Home</a> / <a href="#/practice">Practice questions</a> / ' + esc(s.name) + "</p><h1>" + esc(s.name) + '</h1><p class="meta"><a href="#/subject/' + s.id + '">Open the ' + esc(s.name) + " page</a></p>" +
      '<nav class="tabs sticky" aria-label="Practice sections">' + secs.map(function (t) {
        return '<a class="tab" href="#/practice/' + s.id + "/" + t[0] + '" aria-selected="' + (t[0] === sec) + '"' + (t[0] === sec ? ' aria-current="page"' : "") + ">" + t[1] + "</a>";
      }).join("") + '</nav><div id="panel"></div></div>';
    setView(html, "Practice: " + s.name);
    wireTabs(app);
    var p = document.getElementById("panel");
    if (sec === "papers") {
      var quiz = papers.filter(function (x) { return x.questions && x.questions.length; }), pdf = papers.filter(function (x) { return !(x.questions && x.questions.length); }), parts = paperParts(papers);
      var qrow = function (x) { return '<li class="paper-row"><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '</span></a><span class="paper-btns"><a class="btn small primary" href="#/paper/' + esc(x.id) + '">Start quiz (' + x.questions.length + ")</a></span></li>"; };
      if (parts) { p.innerHTML = parts.map(function (g) { return '<h2 class="group-title">' + esc(g[0]) + '</h2><ul class="lec-list">' + g[1].map(function (x) { return x.questions && x.questions.length ? qrow(x) : paperRow(x); }).join("") + "</ul>"; }).join(""); ppWire(p); return; }
      p.innerHTML = (quiz.length ? '<h2 class="group-title">Past papers as quizzes</h2><ul class="lec-list">' + quiz.map(function (x) {
          return '<li class="paper-row"><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '</span></a><span class="paper-btns"><a class="btn small primary" href="#/paper/' + esc(x.id) + '">Start quiz (' + x.questions.length + ")</a></span></li>";
        }).join("") + "</ul>" : "") +
        (pdf.length ? '<h2 class="group-title">PDF only for now</h2><ul class="lec-list">' + pdf.map(paperRow).join("") + "</ul>" : "");
      ppWire(p);
    } else subQuestionsPanel(p, s, arg);
  }

  /* past papers: which questions are on lectures outside the next midterm of that subject */
  function nextMid(subId) {
    var t = today();
    return progMidterms().filter(function (m) { return midSubs(m).indexOf(subId) > -1 && (!m.date || m.date >= t); }).sort(function (a, b) { return (a.date || "9") < (b.date || "9") ? -1 : 1; })[0] || null;
  }
  function paperOff(x) {
    var m = x.questions && nextMid(x.subject), map = S.paperLec || {};
    if (!m) return null;
    var items = [].concat.apply([], m.groups.map(function (g) { return g.items; })), off = [];
    x.questions.forEach(function (q, i) { var l = map[qKey(q)]; if (l && items.indexOf(l) < 0) off.push(i); });
    return off.length ? { m: m, off: off } : null;
  }
  function midDate(m) { if (!m.date) return ""; var d = new Date(m.date + "T12:00:00"); return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); }
  function paperRow(x) {
    var quick = (x.links || []).filter(function (l) { return l.short; });
    if (quick.length) {
      var po1 = paperOff(x);
      return '<li class="paper-row"><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + (po1 ? '<span class="paper-off">' + (po1.off.length === x.questions.length ? "None of it is on the midterm" : po1.off.length + " of " + x.questions.length + " questions not on the midterm") + "</span>" : "") + "</span></a>" +
        '<span class="paper-btns">' + (x.questions ? '<a class="btn small primary" href="#/paper/' + esc(x.id) + '">Online quiz</a>' : "") +
        quick.map(function (l) { return '<a class="btn small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.short) + "</a>"; }).join("") + "</span></li>";
    }
    var tags = [x.questions ? "Quiz" : "", (x.pdf || x.links) ? "PDF" : ""].filter(Boolean).join(" and "), po = paperOff(x);
    if (po) return '<li><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '<span class="paper-off">' + (po.off.length === x.questions.length ? "None of it is on the midterm" : po.off.length + " of " + x.questions.length + " questions not on the midterm") + '</span></span><span class="pill">' + esc(tags || "Open") + "</span></a></li>";
    return '<li><a href="#/paper/' + esc(x.id) + '"><span>' + esc(x.title) + (x.year ? " (" + esc(x.year) + ")" : "") + '</span><span class="pill">' + esc(tags || "Open") + "</span></a></li>";
  }
  /* Inside a subject, "Sina mock: ENT 1", "Sina mock: ENT 2"… repeat the same prefix on every row and
     push the titles onto two lines. A prefix shared by three or more papers becomes a small heading and
     comes off the rows; everything else is left exactly as it is. */
  function paperGroups(list) {
    var seen = [], count = {};
    list.forEach(function (x) {
      var m = /^([^:]{2,40}):\s+\S/.exec(x.title || "");
      var k = m ? m[1] : null;
      if (k) { if (!count[k]) { count[k] = 0; seen.push(k); } count[k]++; }
    });
    var heads = seen.filter(function (k) { return count[k] >= 3; });
    if (!heads.length) return '<ul class="lec-list">' + list.map(paperRow).join("") + "</ul>";
    var out = "", open = null, buf = [];
    function flush() {
      if (!buf.length) return;
      out += (open ? '<p class="pp-sub">' + esc(open) + "</p>" : "") + '<ul class="lec-list">' + buf.join("") + "</ul>";
      buf = [];
    }
    list.forEach(function (x) {
      var m = /^([^:]{2,40}):\s+(\S.*)$/.exec(x.title || ""), k = m && heads.indexOf(m[1]) > -1 ? m[1] : null;
      if (k !== open) { flush(); open = k; }
      if (k) { var c = {}; for (var f in x) c[f] = x[f]; c.title = m[2]; buf.push(paperRow(c)); }
      else buf.push(paperRow(x));
    });
    flush();
    return out;
  }
  function papersView(subjectId) {
    var sb0 = subjectId && subjectById(subjectId);
    if (sb0 && sb0.groups) { location.replace("#/subject/" + subjectId + "/papers"); return; }
    var all = S.papers || [];
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Past papers</p><h1>Past papers</h1><p class="mk-link"><a class="btn small-btn" href="#/mocks">Mock exams, split like the real paper</a></p>';
    var any = false;
    /* 74 papers in one flat list was twelve phone screens of near-identical rows. The page is now an
       index: one line per subject, opened on tap, and what you open stays open on this device. */
    function block(key, name, list, link) {
      var head = link ? '<a class="h-link" href="' + esc(link) + '">' + esc(name) + "</a>" : esc(name);
      var body = paperGroups(list);
      var open = false; try { open = localStorage.getItem("sinaui:pp" + key) === "1"; } catch (e) {}
      return '<details class="sem-fold" data-pp="' + esc(key) + '"' + (open ? " open" : "") + '><summary><span class="sf-t">' + head +
        '</span><span class="sf-n">' + list.length + " paper" + (list.length === 1 ? "" : "s") +
        '</span><svg class="sf-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>' + body + "</details>";
    }
    progSubjects().forEach(function (sb) {
      var list = all.filter(function (x) { return x.subject === sb.id; });
      if (!list.length) return;
      any = true;
      html += block(sb.id, sb.name, list, sb.groups ? "#/subject/" + sb.id + "/papers" : "");
    });
    var others = all.filter(function (x) { return x.program === PROG && !subjectById(x.subject); });
    var groups = [];
    others.forEach(function (x) { if (groups.indexOf(x.subject) < 0) groups.push(x.subject); });
    groups.forEach(function (g) {
      any = true;
      html += block(g, (S.otherPaperGroups || {})[g] || "Other", others.filter(function (x) { return x.subject === g; }), "");
    });
    var folder = (S.papersFolders || {})[PROG] || (PROG === S.DEFAULT_PROGRAM ? S.papersFolder : "");
    if (!any) html += "<p>Past papers will be added here soon.</p>" + (folder ? '<p class="src">Meanwhile, see <a href="' + esc(folder) + '" target="_blank" rel="noopener">the Google Drive folder</a>.</p>' : "");
    else if (folder) html += '<p class="src" style="margin-top:1.6rem">All the past papers are also in <a href="' + esc(folder) + '" target="_blank" rel="noopener">this Google Drive folder</a>.</p>';
    setView(html + "</div>", "Past papers");
    ppWire(document.getElementById("app"));
    document.querySelectorAll("details.sem-fold[data-pp]").forEach(function (dd) {
      dd.addEventListener("toggle", function () { try { localStorage.setItem("sinaui:pp" + dd.dataset.pp, dd.open ? "1" : "0"); } catch (e) {} });
    });
  }
  function paperView(id) {
    var x = (S.papers || []).filter(function (q) { return q.id === id; })[0];
    if (!x) return notFound();
    var sb = subjectById(x.subject);
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="' + (sb && sb.groups ? "#/subject/" + x.subject + "/papers" : "#/papers") + '">Past papers</a></p><h1>' + esc(x.title) + '</h1><p class="meta">' + esc(sb ? sb.name : ((S.otherPaperGroups || {})[x.subject] || "")) + (x.year ? ", " + esc(x.year) : "") + (x.session ? ", " + esc(x.session) : "") + "</p>";
    var links = x.links || (x.pdf ? [{ label: "Open the paper (PDF)", url: x.pdf }] : []);
    var hasQ = x.questions && x.questions.length;
    if (links.length && hasQ) html += '<p class="pdf-links">' + links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.short || l.label) + "</a>"; }).join(" &middot; ") + "</p>";
    else if (links.length) html += '<div class="row" style="margin:0 0 1.4rem">' + links.map(function (l, n) { return '<a class="btn' + (n === 0 ? " primary" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div>";
    if (x.note && !x.repeats) html += '<p class="src">' + esc(x.note) + "</p>";   /* repeated-question sets: no long explainer */
    if (hasQ && x.keyBy === "sina") html += '<p class="src key-note">This paper came without an answer key. The answers here were written by Sina from the lectures; if one looks wrong, use Report a mistake under the question.</p>';
    else if (hasQ && x.keyBy === "part") html += '<p class="src key-note">Part of this paper came without an answer key. Sina wrote those answers from the lectures; if one looks wrong, use Report a mistake under the question.</p>';
    var po = hasQ && paperOff(x), onlyMid = false;
    if (po) html += '<div class="mid-off"><p><strong>' + (po.off.length === x.questions.length ? "None of these questions are" : po.off.length + " of " + x.questions.length + " questions are not") + " on the " + esc(po.m.title) + "</strong>" + (po.m.date ? " (" + esc(midDate(po.m)) + ")" : "") + ". They cover lectures outside the midterm and are tagged <span class=\"qoff\">Not on the midterm</span>.</p>" + (po.off.length < x.questions.length ? '<button class="btn small-btn" id="mid-only" type="button" aria-pressed="false">Only midterm questions (' + (x.questions.length - po.off.length) + ")</button>" : "") + "</div>";
    if (hasQ) html += resumeBanner(function (r) { return r.id === x.id; });
    if (hasQ) html += '<div class="row exam-row"><button class="btn" id="exam-btn" type="button">Exam mode (timed)</button></div>';
    html += '<div id="paperq"></div></div>';
    setView(html, x.title);
    function tagged(list) { return list.map(function (q, i) { var c = {}; for (var k in q) c[k] = q[k]; if (po && po.off.indexOf(i) > -1) c._off = 1; return c; }); }
    function qlist() { return tagged(x.questions).filter(function (q) { return !onlyMid || !q._off; }); }
    if (hasQ) {
      questionsPanel(document.getElementById("paperq"), { id: x.id, mcqs: qlist() });
      var mo = document.getElementById("mid-only");
      if (mo) mo.onclick = function () { onlyMid = !onlyMid; mo.setAttribute("aria-pressed", String(onlyMid)); mo.classList.toggle("primary", onlyMid); mo.textContent = onlyMid ? "Show all questions (" + x.questions.length + ")" : "Only midterm questions (" + (x.questions.length - po.off.length) + ")"; questionsPanel(document.getElementById("paperq"), { id: x.id + (onlyMid ? ":mid" : ""), mcqs: qlist() }); };
      document.getElementById("exam-btn").onclick = function () {
        this.parentNode.hidden = true;
        examIntro(document.getElementById("paperq"), { id: x.id + (onlyMid ? ":mid" : ""), paper: !onlyMid, mcqs: qlist().map(function (c) { c._lid = x.id; return c; }) }, function () { paperView(id); });
      };
      /* an unfinished exam on this paper (after a reload or a swipe back): open straight on "Resume the exam" */
      if (examSaved({ id: x.id, mcqs: qlist() })) document.getElementById("exam-btn").click();
    }
  }

  /* ---------- Sina Wrapped 2026: each student's year, built from what their own browser saved ---------- */
  var WR = { end: "2027-01-01", from: "2026-12-27", spotify: "22NHkFYbgxB2Zirj29Gbp8", at: 10, to: 0, key: "sina:wr26" };   /* the song starts at second "at" and plays once, as far as Spotify lets it; a "to" above 0 would loop it between the two */
  function wrOn() { return today() <= WR.end; }
  /* before the day in "from" the Wrapped is out of sight (no card, no menu row, no Home tile) while ordinary visits fill the podium.
     It appears by itself at midnight on that day, on each student's own clock. #/wrapped-preview opens it earlier, for checking. */
  function wrShown() { return wrOn() && today() >= WR.from; }
  function wrStats() {
    var st = store.get("sina:stats", {}), q = 0, ok = 0, bySub = {}, lecQ = [], covered = 0, totalLecs = 0;
    Object.keys(st).forEach(function (lid) {
      var e = st[lid]; if (!e || !e[0]) return;
      q += e[0]; ok += e[1] || 0; covered++;
      var sub = subjectOfLecture(lid); if (sub) { var b = bySub[sub.id] || (bySub[sub.id] = { name: sub.name, q: 0, ok: 0 }); b.q += e[0]; b.ok += e[1] || 0; }
      lecQ.push({ id: lid, q: e[0], ok: e[1] || 0 });
    });
    var mine = {}; progSubjects().forEach(function (sb) { if (sb.status === "later") return; (sb.groups || []).forEach(function (g) { g.items.forEach(function (it) { mine[it.id] = 1; totalLecs++; }); }); });
    covered = Object.keys(st).filter(function (lid) { return st[lid] && st[lid][0] && mine[lid]; }).length;
    var subs = Object.keys(bySub).map(function (k) { return bySub[k]; });
    var most = subs.slice().sort(function (a, b) { return b.q - a.q; })[0] || null;
    var strong = subs.filter(function (x) { return x.q >= 30; }).sort(function (a, b) { return b.ok / b.q - a.ok / a.q; })[0] || null;
    var topLec = lecQ.slice().sort(function (a, b) { return b.q - a.q; })[0] || null;
    var hard = lecQ.filter(function (x) { return x.q >= 10; }).sort(function (a, b) { return a.ok / a.q - b.ok / b.q; })[0] || null;
    var days = store.get("sina:days", []).slice().sort(), best = 0, run = 0, prev = null;
    days.forEach(function (d) { var t = Date.parse(d + "T00:00:00Z") / 864e5; run = prev !== null && t - prev === 1 ? run + 1 : 1; if (run > best) best = run; prev = t; });
    var fl = store.get("sina:fclog", {}), al = store.get("sina:aklog", {}), cards = 0, cardDays = {};
    Object.keys(fl).forEach(function (k) { if (fl[k]) { cards += fl[k]; cardDays[k] = 1; } });
    Object.keys(al).forEach(function (k) { var a = al[k] || [0, 0], n = (a[0] || 0) + (a[1] || 0); if (n) { cards += n; cardDays[k] = 1; } });
    var clin = 0, clinBest = 0;
    try { if (wlTrack()) { var wa = wlAll(), ks = Object.keys(wa).map(Number).sort(function (a, b) { return a - b; }), r2 = 0, pv = null;
      ks.forEach(function (k) { var x = wa[k]; if (!x || !x.done) return; clin++; if (x.live) { r2 = pv !== null && k - pv === 1 ? r2 + 1 : 1; pv = k; if (r2 > clinBest) clinBest = r2; } }); } } catch (e) {}
    var sv = store.get("sina:saved", {}), saved = Array.isArray(sv) ? sv.length : Object.keys(sv || {}).length;
    var acct = store.get("sina:acct", null);
    return { q: q, acc: q ? Math.round(ok / q * 100) : 0, covered: covered, totalLecs: totalLecs, mistakes: mistakeList().length,
      most: most, strong: strong, topLec: topLec ? lectureTitle(topLec.id) : "", hard: hard ? lectureTitle(hard.id) : "",
      days: days.length, first: days[0] || "", best: best, cards: cards, cardDays: Object.keys(cardDays).length,
      clin: clin, clinBest: clinBest, cases: Object.keys(store.get("sina:vb", {}) || {}).length, saved: saved,
      nick: store.get("sina:nick", "") || (acct && acct.user) || "" };
  }
  function wrAny(x) { return x.q > 0 || x.days > 0 || x.cards > 0 || x.clin > 0; }
  /* one line per slide, picked by where the number lands */
  function wrLine(kind, v) {
    var T = {
      q: [[100, "Every doctor started with one question. January is a fresh chart."], [500, "A solid start. Your future patients thank you already."], [1500, "Wow, that's real dedication. You've earned your white coat this year."], [3000, "Seriously impressive. The question bank fears you."], [1e9, "Legendary. Are you sure you're not the one writing the exams?"]],
      days: [[10, "Short visits count too. Come back for more in January."], [30, "You kept showing up. That's half the battle."], [60, "Wow, you really must be determined."], [1e9, "Sina basically lives in your browser history now."]],
      best: [[3, "Streaks start with a single day."], [7, "A steady rhythm, like a healthy sinus node."], [14, "A full week and more without missing a beat."], [1e9, "Your discipline has a regular rate and rhythm."]],
      acc: [[50, "Every wrong answer is one you won't get wrong again."], [70, "Getting there. Redo my mistakes is your best friend."], [85, "Strong results. The exams should be nervous."], [1e9, "Precise. Surgeons would envy those hands."]],
      extra: [[50, "Plenty left to explore. Try a Clinidle patient tomorrow."], [500, "You've been trying a bit of everything. Good instincts."], [1e9, "A true all-rounder. You don't just study, you train."]]
    }[kind];
    for (var i = 0; i < T.length; i++) if (v < T[i][0]) return T[i][1];
    return "";
  }
  function wrFmt(n) { return Number(n || 0).toLocaleString("en-US"); }
  function wrDate(d) { if (!d) return ""; var p = d.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }   /* 14/09/2026 */
  /* the card that announces it, once a visit, until it has been opened */
  function wrHome() { var h = location.hash; return !h || h === "#" || h === "#/"; }
  function wrInvite() {
    if (!wrHome()) return;   /* only on the home page, so it never sits over a quiz or a lecture */
    if (!wrShown() || store.get(WR.key + "open", false) || document.getElementById("wr-inv")) return;
    try { if (sessionStorage.getItem("sina:wrLater")) return; } catch (e) {}
    var w = document.getElementById("welcome"); if (w && !w.hidden) return;
    var x = wrStats(); if (!wrAny(x)) return;
    /* first day on Sina: no pop-up. Wrapped stays in the menu for them */
    var td = today(); if (!store.get("sina:days", []).some(function (d) { return d < td; })) return;
    var c = document.createElement("div"); c.id = "wr-inv"; c.className = "wr-inv"; c.setAttribute("role", "dialog"); c.setAttribute("aria-label", "Sina Wrapped 2026");
    c.innerHTML = '<span class="wr-inv-gift" aria-hidden="true"></span><span class="wr-inv-t"><b>Your Sina Wrapped 2026 is here!</b></span><span class="wr-inv-b"><button type="button" class="btn primary" id="wr-open">Open</button><button type="button" class="wr-later" id="wr-later">Later</button></span>';
    document.body.appendChild(c); requestAnimationFrame(function () { c.classList.add("in"); });
    c.querySelector("#wr-open").onclick = function () { c.remove(); wrOpen(); };
    c.querySelector("#wr-later").onclick = function () { try { sessionStorage.setItem("sina:wrLater", "1"); } catch (e) {} c.classList.remove("in"); setTimeout(function () { c.remove(); }, 300); };
  }
  function wrOpen() {
    if (document.getElementById("wr-ov")) return;
    store.set(WR.key + "open", true);
    var x = wrStats(), reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ov = document.createElement("div"); ov.id = "wr-ov"; ov.className = "wr-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Sina Wrapped 2026");
    document.body.appendChild(ov); document.body.classList.add("noscroll");
    var mus = { ctl: null, on: false, playing: false, started: false, seeked: false, held: false };
    ov._mus = mus;   /* lets a test read the player's state */
    /* the soundtrack: Spotify's own player, loaded while the present is still wrapped. The song starts once the box
       has opened. If the browser will not let it start by itself (some phones), the player shows so one tap plays it */
    function startSpot() {
      if (!WR.spotify) return;
      var h = document.createElement("div"); h.className = "wr-spot"; h.innerHTML = '<div id="wr-spot-el"></div>'; ov.appendChild(h);
      var boot = function (API) {
        API.createController(document.getElementById("wr-spot-el"), { uri: "spotify:track:" + WR.spotify, width: "100%", height: 80 }, function (c) {
          mus.ctl = c; if (mus.auto && !mus.started) try { c.play(); } catch (er) {}   /* the box was opened before the player was ready */
          c.addListener("playback_update", function (e) {
            var d = (e && e.data) || {}; mus.last = Date.now(); mus.playing = !d.isPaused; if (mus.playing) spotShow(false);
            if (mus.playing && d.position > 0 && mus.auto && !mus.on && !mus.held) { mus.on = true; musicBtn(); }   /* it did start by itself */
            if (mus.playing && !(d.position > 0)) return;
            var end = d.duration > 0 && d.position >= d.duration - 400;   /* Spotify stops on the last second without saying it paused */
            if (mus.playing && !end) { if (!mus.started) mus.t0 = Date.now(); mus.started = true; if (!mus.seeked) { mus.seeked = true; if (WR.at) try { c.seek(WR.at); } catch (er) {} } else if (WR.to && d.position >= WR.to * 1000) try { c.seek(WR.at || 0); } catch (er) {} }
            if (mus.on && mus.started && !mus.held && (end || (d.isPaused && d.position === 0))) {
              /* stopped at zero within the first seconds: Spotify dropped it while jumping to the start point, so start it again (three tries at most). Later than that, it has played through: it stops, and the music button starts it again */
              if (!end && Date.now() - (mus.t0 || 0) < 15000 && (mus.tries = (mus.tries || 0) + 1) <= 3) again();
              else { mus.on = false; mus.held = true; mus.started = false; mus.seeked = false; mus.auto = false; musicBtn(); }
            }
          });
          /* if the updates stop coming while the song should be playing, it has stopped: start it again */
          var dog = setInterval(function () { if (!ov.isConnected) { clearInterval(dog); return; } if (mus.on && mus.started && !mus.held && Date.now() - (mus.last || 0) > 4000 && Date.now() - (mus.t0 || 0) < 15000) again(); }, 1500);
        });
      };
      if (window.SpotifyIframeApi) boot(window.SpotifyIframeApi);
      else { window.onSpotifyIframeApiReady = function (API) { window.SpotifyIframeApi = API; boot(API); }; var sc = document.createElement("script"); sc.src = "https://open.spotify.com/embed/iframe-api/v1"; sc.async = true; document.head.appendChild(sc); }
    }
    function again() { if (Date.now() - (mus.rs || 0) < 2000 || !mus.ctl) return; mus.rs = mus.last = Date.now(); mus.seeked = false; try { mus.ctl.play(); } catch (e) {} }   /* back to the start, then the first update moves it to WR.at */
    function spotEl() { return ov.querySelector(".wr-spot"); }
    function spotShow(on) { var h = spotEl(), st = ov.querySelector(".wr-st"); if (!h) return; h.classList.toggle("show", on); if (st) st.classList.toggle("has-spot", on); }
    function play() {
      if (!mus.ctl) return;
      try { mus.ctl.play(); } catch (e) {}
      setTimeout(function () { if (mus.on && !mus.playing && ov.isConnected) spotShow(true); }, 7000);
    }
    function musicStart() { if (!WR.spotify || mus.on) return; mus.auto = true; if (mus.ctl) try { mus.ctl.play(); } catch (e) {} }   /* an attempt only: many browsers refuse sound that starts by itself, and then the music button starts it with one tap */
    function musicBtn() { var b = ov.querySelector(".wr-mus"); if (b) { b.setAttribute("aria-pressed", String(mus.on)); b.setAttribute("aria-label", mus.on ? "Pause the song" : "Play the song"); b.classList.toggle("ask", !mus.started && !mus.on); } }
    function close() { try { if (mus.ctl) mus.ctl.pause(); } catch (e) {} if (cg) { cg.destroy(); cg = null; } ov.remove(); document.body.classList.remove("noscroll"); document.removeEventListener("keydown", key); }
    function key(e) { if (e.key === "Escape") close(); if (stage === "slides") { if (e.key === "ArrowRight") { if (cg) cg.next(); else go(cur + 1); } if (e.key === "ArrowLeft") { if (cg) cg.prev(); else go(cur - 1); } } if (stage === "gift" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); if (typeof burst === "function") burst(); } }
    document.addEventListener("keydown", key);
    var stage = "gift", cur = 0;
    /* 1. the present, a scratch card: rub the wrapping off anywhere (it buzzes on Android as it tears),
       and once most of it is gone the rest explodes and the box opens up to fill the screen */
    ov.innerHTML = '<div class="wr-gift-st"><p class="wr-hint" aria-live="polite">Scratch the wrapping off</p>' +
      '<div class="wr-gift" tabindex="0" aria-label="Your present. Rub the wrapping off to open it, or press Enter."><div class="wr-box"><span class="wr-tag">2026</span></div><canvas class="wr-scr" aria-hidden="true"></canvas></div>' +
      '<button type="button" class="wr-skip">Open it straight away</button></div><button type="button" class="wr-x" aria-label="Close">×</button>';
    ov.querySelector(".wr-x").onclick = close;
    ov.querySelector(".wr-skip").onclick = function () { burst(); };
    startSpot();
    var gift = ov.querySelector(".wr-gift"), hint = ov.querySelector(".wr-hint"), cv = ov.querySelector(".wr-scr"), cx = cv.getContext("2d"), opened = false, last = null, moved = 0, buzz = 0;
    var dpr = Math.min(2, window.devicePixelRatio || 1), GW = gift.clientWidth, GH = gift.clientHeight;
    cv.width = GW * dpr; cv.height = GH * dpr; cx.scale(dpr, dpr);
    var green = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#14753f";
    (function paint() {   /* green paper with dots, a white ribbon cross and a bow */
      cx.fillStyle = green; cx.fillRect(0, 0, GW, GH);
      cx.fillStyle = "rgba(255,255,255,.16)"; for (var py = 10; py < GH; py += 24) for (var px = (py / 24 % 2) * 12 + 8; px < GW; px += 24) { cx.beginPath(); cx.arc(px, py, 2.4, 0, 6.2832); cx.fill(); }
      cx.fillStyle = "#fff"; cx.fillRect(0, GH * 0.43, GW, GH * 0.14); cx.fillRect(GW * 0.44, 0, GW * 0.12, GH);
      cx.strokeStyle = "#fff"; cx.lineWidth = 9; var bx = GW / 2, by = GH / 2;
      [-1, 1].forEach(function (d) { cx.beginPath(); cx.ellipse(bx + d * GW * 0.11, by - GH * 0.04, GW * 0.1, GH * 0.12, d * -0.5, 0, 6.2832); cx.stroke(); });
      cx.fillStyle = "#fff"; cx.beginPath(); cx.roundRect ? cx.roundRect(bx - GW * 0.055, by - GH * 0.08, GW * 0.11, GH * 0.16, 8) : cx.rect(bx - GW * 0.055, by - GH * 0.08, GW * 0.11, GH * 0.16); cx.fill();
    })();
    function vib(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
    function cleared() { var d = cx.getImageData(0, 0, cv.width, cv.height).data, n = 0, k = 0, step = 4 * Math.round(10 * dpr); for (var i = 3; i < d.length; i += step) { n++; if (d[i] < 128) k++; } return k / n; }
    function rub(x, y) {
      cx.globalCompositeOperation = "destination-out"; cx.lineCap = "round"; cx.lineJoin = "round"; cx.lineWidth = Math.max(38, GW * 0.13);
      cx.beginPath(); cx.moveTo(last ? last.x : x, last ? last.y : y); cx.lineTo(x, y); cx.stroke(); cx.globalCompositeOperation = "source-over";
      var d = last ? Math.hypot(x - last.x, y - last.y) : 0; moved += d; last = { x: x, y: y };
      gift.style.setProperty("--sh", Math.min(4, 1 + d / 12).toFixed(1) + "px");
      if (performance.now() - buzz > 90 && d > 4) { vib(12); buzz = performance.now(); }
      if (moved > 250) { moved = 0; var c = cleared(); if (c > 0.12 && !gift.classList.contains("going")) { gift.classList.add("going"); hint.textContent = "Keep going!"; } if (c > 0.4) hint.textContent = "Almost there…"; if (c > 0.6) burst(); }
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    gift.addEventListener("pointerdown", function (e) { if (opened) return; gift.setPointerCapture(e.pointerId); gift.classList.add("hold"); last = null; var p = pos(e); rub(p.x, p.y); });
    gift.addEventListener("pointermove", function (e) { if (opened || !gift.classList.contains("hold")) return; var p = pos(e); rub(p.x, p.y); });
    function up() { gift.classList.remove("hold"); gift.style.setProperty("--sh", "0px"); last = null; }
    gift.addEventListener("pointerup", up); gift.addEventListener("pointercancel", up);
    function burst() {
      if (opened) return; opened = true; up(); vib([40, 30, 80]); hint.textContent = ""; musicStart();
      var r = gift.getBoundingClientRect(), bits = document.createElement("div"); bits.className = "wr-bits";
      for (var i = 0; i < 44; i++) {   /* the rest of the wrapping flies off in pieces */
        var a = Math.random() * 6.2832, dist = 160 + Math.random() * 320, w = 14 + Math.random() * 26;
        bits.innerHTML += '<i style="left:' + (r.left + Math.random() * r.width) + "px;top:" + (r.top + Math.random() * r.height) + "px;width:" + w + "px;height:" + (w * (0.5 + Math.random())) + "px;--tx:" + Math.round(Math.cos(a) * dist) + "px;--ty:" + Math.round(Math.sin(a) * dist) + "px;--rot:" + Math.round(Math.random() * 720 - 360) + "deg;background:" + (i % 4 ? green : "#fff") + '"></i>';
      }
      ov.appendChild(bits); cv.style.opacity = "0"; gift.classList.add("open");
      var box = gift.querySelector(".wr-box"), b = box.getBoundingClientRect();   /* then the box grows to fill the screen (moved out of the gift first, so nothing around it shifts it) */
      box.classList.add("lift"); ov.appendChild(box);
      box.style.cssText = "position:fixed;left:" + b.left + "px;top:" + b.top + "px;width:" + b.width + "px;height:" + b.height + "px;z-index:6";
      void box.offsetWidth;
      setTimeout(function () { box.classList.add("full"); box.style.cssText = "position:fixed;left:0;top:0;width:" + innerWidth + "px;height:" + innerHeight + "px;z-index:6;border-radius:0"; }, reduce ? 0 : 380);
      setTimeout(function () { bits.remove(); slides(); }, reduce ? 0 : 1150);
    }
    /* 2. the story: ten slides, each with its own drawing that draws itself in */
    var SL = [];
    function rows(r, cls) { return '<div class="wr-tbl' + (cls ? " " + cls : "") + '">' + r.filter(Boolean).map(function (x, k) { return '<div class="wr-row' + (x[2] ? " wide" : "") + '" style="--k:' + k + '"><span>' + x[0] + "</span><b>" + x[1] + "</b></div>"; }).join("") + "</div>"; }
    var who = x.nick ? esc(x.nick) : "doctor";
    SL.push({ cls: "intro", art: "eye", h: '<h2 class="wr-buckle">Buckle up,<br>' + who + '.</h2><p class="wr-say">Your 2026 on Sina is ready.</p><p class="wr-tap">Tap to continue</p>' });
    SL.push({ cls: "", art: "rain", h: '<p class="wr-lab">This year</p><div class="wr-big"><span class="wr-num wr-visits" data-n="0">…</span></div><p class="wr-say">people opened Sina.<br><b>You\'re one of them.</b></p>', need: "visits" });
    SL.push({ cls: "", art: "band", h: '<p class="wr-lab">Admitted</p><h2>' + (x.first ? wrDate(x.first) : "This year") + '</h2><p class="wr-say">Your first day as a future doctor on Sina.</p>' + rows([x.nick ? ["Patient", esc(x.nick), 1] : null, x.first ? ["Admitted", wrDate(x.first)] : null, ["Discharged", "31/12/2026"]], "stack") });
    SL.push({ cls: "qs t0", art: "heart", h: '<p class="wr-lab">Questions answered</p><div class="wr-big"><span class="wr-num wr-qn" data-n="' + x.q + '" data-tiers="1">0</span></div><p class="wr-say wr-qsay">' + wrLine("q", 0) + '</p><p class="wr-pct" hidden></p>' });
    SL.push({ cls: "dark", art: "defib", h: '<p class="wr-lab">How it went</p>' + (x.q ? '<div class="wr-big"><span class="wr-num" data-n="' + x.acc + '" data-suf="%">0</span></div><p class="wr-say">answered right. ' + wrLine("acc", x.acc) + "</p>" : "<h2>Plenty of questions waiting.</h2>") +
      rows([["Lectures covered", x.covered + " of " + x.totalLecs], ["Still in Redo my mistakes", wrFmt(x.mistakes)]]) });
    SL.push({ cls: "green", art: "drip", h: '<p class="wr-lab">Days you studied</p><div class="wr-big"><span class="wr-num" data-n="' + x.days + '">0</span></div><p class="wr-say">' + wrLine("days", x.days) + "</p>" +
      rows([["Longest streak", x.best + " day" + (x.best === 1 ? "" : "s")], ["Days with flashcards", wrFmt(x.cardDays)]]) + '<p class="wr-say small">' + wrLine("best", x.best) + "</p>" });
    SL.push({ cls: "", art: "flask", h: '<p class="wr-lab">Your most practised</p>' + (x.most ? "<h2>" + esc(x.most.name) + "</h2>" + (x.topLec ? '<p class="wr-say">and the lecture you came back to most:<br><b>' + esc(x.topLec) + "</b></p>" : "") : "<h2>Still warming up</h2>") +
      rows([x.strong ? ["Strongest subject", esc(x.strong.name) + ", " + Math.round(x.strong.ok / x.strong.q * 100) + "%"] : null, x.hard ? ["Hardest lecture for you", esc(x.hard)] : null]) });
    var extra = x.cards + x.clin * 10 + x.cases * 3;
    SL.push({ cls: "", art: "monitor", h: '<p class="wr-lab">Procedures performed</p><h2>Not just questions.</h2><p class="wr-say">' + wrLine("extra", extra) + "</p>" +
      rows([["Flashcards reviewed", wrFmt(x.cards)], ["Clinidle patients seen", wrFmt(x.clin)], x.clinBest > 1 ? ["Clinidle best streak", x.clinBest + " days"] : null, ["Clinical cases solved", wrFmt(x.cases)], ["Questions saved", wrFmt(x.saved)]]) });
    SL.push({ cls: "", art: "dna", h: '<h2>Top 5 of 2026</h2><div class="wr-rank" aria-live="polite"><p class="wr-say small">Loading the ranking…</p></div>' });
    SL.push({ cls: "dark", art: "fire", h: '<div class="wr-yr">Happy<br>2027<span class="dot">.</span></div><div class="wr-note"><p>Good luck for the upcoming exams. Wishing you all a healthy year ahead, full of success, prosperity and greatness.</p><p>Love you all.</p><p class="wr-sig">-sd</p></div><button type="button" class="wr-btn light" id="wr-share">Share my Wrapped</button>' });
    /* the visitor count (GoatCounter, when its public counter is on) and the promo's anonymous question counts load once */
    var peers = null, visits = null;
    wrVisits(function (n) { visits = n; if (CD) CD.visits = n; var el = ov.querySelector(".wr-visits"); if (el) countTo(el, n); });
    wrPeers(x, function (p) { peers = p; if (CD && p.n >= 8) CD.pct = p.pct; var el = ov.querySelector(".wr-pct"); if (el && el.dataset.ready) showPct(el); });
    function showPct(el) { if (!peers || peers.n < 8) return; el.hidden = false; el.innerHTML = "More questions than <b>" + peers.pct + "%</b> of your promo."; }
    function countTo(el, to, done) {
      var t0 = performance.now(), dur = reduce ? 0 : (el.dataset.tiers ? 4200 : 2400), suf = el.dataset.suf || "", st = ov.querySelector(".wr-st"), say = ov.querySelector(".wr-qsay"), lastLine = "";
      (function f(t) {
        var p = dur ? Math.min(1, (t - t0) / dur) : 1, v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = wrFmt(v) + suf;
        if (el.dataset.tiers && st) {   /* the colour and the line change as the count climbs */
          var tier = v >= 3000 ? 4 : v >= 1500 ? 3 : v >= 500 ? 2 : v >= 100 ? 1 : 0;
          if (st.className.indexOf("t" + tier) < 0) { st.className = st.className.replace(/\bt\d\b/, "t" + tier); wrEcg(ov, tier); }
          var line = wrLine("q", v); if (say && line !== lastLine) { lastLine = line; say.textContent = line; say.classList.remove("swap"); void say.offsetWidth; say.classList.add("swap"); }
        }
        if (p < 1) requestAnimationFrame(f); else if (done) done();
      })(t0);
    }
    function slidesOld() {
      stage = "slides";
      SL = SL.filter(function (sl) { return !sl.need || sl.need !== "visits" || visits !== 0; });
      var keep = ov.querySelector(".wr-spot");
      ov.innerHTML = '<div class="wr-st"><div class="wr-bars">' + SL.map(function () { return "<i></i>"; }).join("") + '</div><div class="wr-top"><span>Sina Wrapped 2026</span><span class="wr-tbtn">' + (WR.spotify ? '<button type="button" class="wr-mus ask" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path class="off" d="M3 3l18 18"/></svg></button>' : "") + '<button type="button" class="wr-x2" aria-label="Close">×</button></span></div><div class="wr-art" aria-hidden="true"></div><div class="wr-body"></div></div>';
      if (keep) ov.appendChild(keep);
      ov.querySelector(".wr-x2").onclick = close;
      var mb = ov.querySelector(".wr-mus"); if (mb) { musicBtn(); mb.onclick = function () { mus.on = !mus.on; mus.held = !mus.on; musicBtn(); if (!mus.ctl) { if (mus.on) setTimeout(function () { if (mus.on && !mus.playing) spotShow(true); }, 3000); return; } if (mus.on) { if (mus.started) mus.ctl.resume(); else play(); } else { mus.ctl.pause(); spotShow(false); } }; }
      ov.querySelector(".wr-body").addEventListener("click", function (e) { if (e.target.closest("button, a, input, iframe, label")) return; var r = ov.getBoundingClientRect(); go(e.clientX < r.left + r.width * 0.3 ? cur - 1 : cur + 1); });
      go(0);
    }
    /* 2b. the same year told as a paper collage (js/wrapped-collage.js, one canvas, loaded on demand).
       If that file cannot be fetched (offline on a first visit), the slides above are shown instead. */
    var cg = null, CD = null;
    function slides() {
      stage = "slides";
      import(new URL("js/wrapped-collage.js", document.baseURI).href).then(function (M) { if (ov.isConnected) collage(M); }, function () { if (ov.isConnected) slidesOld(); });
    }
    function collage(M) {
      var keep = ov.querySelector(".wr-spot"), now = new Date(), fp = (x.first || "").split("-"), since = 0;
      if (fp.length === 3) since = Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(+fp[0], fp[1] - 1, +fp[2])) / 864e5));
      CD = { name: x.nick || "doctor", visits: visits || 0, since: since, ty: now.getFullYear(), tm: now.getMonth(), td: now.getDate(), q: x.q, acc: x.acc, days: x.days,
        pct: peers && peers.n >= 8 ? peers.pct : null, cards: x.cards, clin: x.clin, cases: x.cases, saved: x.saved, most: x.most ? x.most.name : "", top: null, meRank: -1 };
      [].slice.call(ov.children).forEach(function (el) { if (el !== keep) el.remove(); });   /* the song's player stays where it is: taking it out and putting it back would reload it */
      ov.insertAdjacentHTML("afterbegin", '<div class="wr-st wr-cgst dark"><div class="wr-bars"></div><div class="wr-top"><span>Sina Wrapped</span><span class="wr-tbtn">' + (WR.spotify ? '<button type="button" class="wr-mus ask" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path class="off" d="M3 3l18 18"/></svg></button>' : "") + '<button type="button" class="wr-x2" aria-label="Close">×</button></span></div><div class="wr-cg"><div class="wr-cg-ui"></div></div></div>');
      ov.querySelector(".wr-x2").onclick = close;
      var mb = ov.querySelector(".wr-mus"); if (mb) { musicBtn(); mb.onclick = function () { mus.on = !(mus.on && mus.playing); mus.held = !mus.on; mus.auto = false; musicBtn(); if (!mus.ctl) { if (mus.on) setTimeout(function () { if (mus.on && !mus.playing) spotShow(true); }, 3000); return; } if (mus.on) { if (mus.started) { try { mus.ctl.resume(); } catch (e) {} setTimeout(function () { if (mus.on && !mus.playing && ov.isConnected) play(); }, 1200); } else play(); } else { mus.ctl.pause(); spotShow(false); } }; }
      var st = ov.querySelector(".wr-st"), box = ov.querySelector(".wr-cg"), ui = ov.querySelector(".wr-cg-ui"), bars = ov.querySelector(".wr-bars"), again = false;
      var top = Math.round(ov.querySelector(".wr-top").getBoundingClientRect().bottom - box.getBoundingClientRect().top + 4);
      st.style.setProperty("--cgtop", top + "px");
      cg = M.mount(box, CD, { base: new URL("files/wrapped/", document.baseURI).href, top: top, reduce: reduce, onEnd: close, onChange: function (i, n, sc) {
        st.style.background = sc.bg;
        if (bars.children.length !== n) bars.innerHTML = new Array(n + 1).join("<i></i>");
        [].forEach.call(bars.children, function (b, k) { b.className = k < i ? "done" : k === i ? "on" : ""; });
        if (again) return;   /* the same slide starting over with the ranking that just arrived */
        ui.innerHTML = "";
        if (sc.ui === "rank") {   /* the podium shows the five highest question counts straight away, with no name; a nickname is only shown for someone who chose to add theirs */
          var sig = "", apply = function (list, me) {
            if (!list) { if (!CD.rankOff) { CD.rankOff = true; again = true; cg.redraw(); again = false; } return; }
            var rows = list.slice(0, 5).map(function (v, k) { return { name: v.n || (k === me ? "YOU" : "Anonymous"), v: v.q, me: k === me }; }), s2 = JSON.stringify(rows) + me;
            if (s2 === sig) return; sig = s2; CD.top = rows; CD.meRank = me; again = true; cg.redraw(); again = false;
          };
          ui._top = apply;
          wrTop(x, apply);
        }
      } });
    }
    function go(n) {
      if (n < 0) n = 0; if (n >= SL.length) { close(); return; }
      if (SL[n].need === "visits" && visits === 0) { SL.splice(n, 1); return go(n); }
      cur = n; var sl = SL[n], st = ov.querySelector(".wr-st"), body = ov.querySelector(".wr-body"), art = ov.querySelector(".wr-art");
      st.className = "wr-st " + sl.cls + " art-" + sl.art;
      art.innerHTML = wrArt(sl.art, x); if (sl.art === "heart") wrEcg(ov, 0); body.innerHTML = '<div class="wr-sl">' + sl.h + "</div>";
      ov.querySelectorAll(".wr-bars i").forEach(function (b, k) { b.className = k < n ? "done" : k === n ? "on" : ""; });
      body.querySelectorAll(".wr-num").forEach(function (el) {
        if (el.classList.contains("wr-visits")) { if (visits) countTo(el, visits); return; }
        countTo(el, +el.dataset.n, el.classList.contains("wr-qn") ? function () { var pc = body.querySelector(".wr-pct"); if (pc) { pc.dataset.ready = "1"; showPct(pc); } } : null);
      });
      if (sl.art === "dna") wrRank(body, x, true);
      if (sl.art === "fire") wrFireworks(art.querySelector(".wr-fw"), reduce);
      if (sl.art === "rain") wrPills(art.querySelector(".wr-pills"), reduce, true);
      if (sl.art === "heart" && !reduce) wrSpurt(art);
      if (sl.art === "defib") wrDefib(art.querySelector(".wr-fx"), x.q ? x.acc : 0, reduce);
      if (sl.art === "flask" && !reduce) wrLab(art);
      if (sl.art === "drip") wrHang(art);
      if (sl.art === "monitor") wrMonitor(art.querySelector(".wr-fx"), reduce);
      var sh = body.querySelector("#wr-share"); if (sh) sh.onclick = function () { wrShare(x, sh); };
    }
  }
  /* fireworks for the last slide: bursts of glowing sparks with short trails that slow, fall and fade, one after another */
  function wrFireworks(cv, reduce) {
    if (!cv) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, t0 = performance.now(), bursts = [];
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var tints = [[255, 204, 139], [255, 236, 196], [244, 150, 120], [200, 230, 255]];
    function add(at) { bursts.push({ x: (0.15 + Math.random() * 0.7) * w, y: (0.1 + Math.random() * 0.35) * h, t: at, s: (0.16 + Math.random() * 0.12) * w, c: tints[Math.floor(Math.random() * tints.length)], n: 42 + Math.floor(Math.random() * 18) }); }
    [0, 0.5, 1.15, 1.85].forEach(function (d) { add(d); });
    var next = 2.6;
    function paint(now) {
      if (!cv.isConnected) return;
      var t = reduce ? 1.1 : (now - t0) / 1000; ctx.clearRect(0, 0, w, h);
      if (!reduce && t > next) { add(t); next = t + 0.6 + Math.random() * 0.9; }
      bursts = bursts.filter(function (b) { return t - b.t < 2.2; });
      bursts.forEach(function (b) {
        var age = reduce ? 0.72 : t - b.t; if (age < 0) return;
        for (var i = 0; i < b.n; i++) {
          var a = i * 2.39996, sp = b.s * (0.43 + 0.57 * ((i * 37) % 47) / 46);
          var pt = function (u) { var r = sp * (1 - Math.exp(-2.6 * u)); return [b.x + Math.cos(a) * r, b.y + Math.sin(a) * r + 14 * u * u]; };
          var hd = pt(age), tl = pt(Math.max(0, age - 0.18)), al = Math.min(1, age * 8) * Math.pow(Math.max(0, 1 - age / 2.2), 1.5);
          ctx.strokeStyle = "rgba(" + b.c.join(",") + "," + al + ")"; ctx.lineWidth = i % 3 === 0 ? 1.6 : 0.9; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(tl[0], tl[1]); ctx.lineTo(hd[0], hd[1]); ctx.stroke();
          ctx.fillStyle = "rgba(255,244,214," + al + ")"; ctx.beginPath(); ctx.arc(hd[0], hd[1], 1.1, 0, 6.2832); ctx.fill();
        }
      });
      if (!reduce) requestAnimationFrame(paint);
    }
    requestAnimationFrame(paint);
  }
  /* the visitors slide: one pill for every visitor, in every colour, rain down from the top and pile up at the bottom */
  function wrPills(cv, reduce, light) {
    if (!cv) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, t0 = performance.now();
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var tones = light ? [["#1d3557", "#c8372d"], ["#d9d0bd", "#3f7fd1"], ["#f2c94c", "#e07b39"], ["#f29fb5", "#d9d0bd"], ["#1d3557", "#7b5cc4"], ["#d9d0bd", "#e0a92c"], ["#6fae7f", "#e05a73"]] : [["#f4efe4", "#c8372d"], ["#ffffff", "#3f7fd1"], ["#f2c94c", "#e07b39"], ["#f29fb5", "#ffffff"], ["#f4efe4", "#7b5cc4"], ["#ffffff", fg], ["#e9edf5", "#e05a73"]];
    var L = 30, R = 11, pills = [], cols = Math.ceil(w / (L * 0.95)) + 1, rows = Math.ceil((h + R * 2) / (R * 1.05)), k = 0;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {   /* where each pill comes to rest: a heap, higher in the middle */
      var x = (c + (r % 2) * 0.5) * L * 0.95 + (Math.random() - 0.5) * 10, mound = Math.sin(Math.min(1, Math.max(0, x / w)) * Math.PI) * h * 0.06;
      var y = h - R * 0.6 - r * R * 1.05 - mound + (Math.random() - 0.5) * 6;
      if (y < -R) continue;
      pills.push({ x: x, y: y, a: (Math.random() - 0.5) * 2.6, c: tones[k++ % tones.length], d: r * 0.06 + Math.random() * 0.45, h0: 40 + Math.random() * 160 });
    }
    var still = document.createElement("canvas"); still.width = w * dpr; still.height = h * dpr; var sc2 = still.getContext("2d"); sc2.setTransform(dpr, 0, 0, dpr, 0, 0);
    function draw(p, y, a, into) {
      var c0 = ctx; if (into) ctx = sc2;
      ctx.save(); ctx.translate(p.x, y); ctx.rotate(a);
      var hl = L / 2, rr = R / 2;
      ctx.beginPath(); ctx.moveTo(0, -rr); ctx.lineTo(-hl + rr, -rr); ctx.arc(-hl + rr, 0, rr, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(0, rr); ctx.closePath(); ctx.fillStyle = p.c[0]; ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -rr); ctx.lineTo(hl - rr, -rr); ctx.arc(hl - rr, 0, rr, -Math.PI / 2, Math.PI / 2); ctx.lineTo(0, rr); ctx.closePath(); ctx.fillStyle = p.c[1]; ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-hl + rr, -rr + 2, L - R, 1.6);
      if (light) { ctx.beginPath(); ctx.moveTo(-hl + rr, -rr); ctx.lineTo(hl - rr, -rr); ctx.arc(hl - rr, 0, rr, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-hl + rr, rr); ctx.arc(-hl + rr, 0, rr, Math.PI / 2, -Math.PI / 2); ctx.strokeStyle = "rgba(20,36,59,.18)"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore(); ctx = c0;
    }
    var G = 2600;   /* gravity, px per second squared */
    function paint(now) {
      if (!cv.isConnected) return;
      var t = reduce ? 99 : (now - t0) / 1000, busy = false; ctx.clearRect(0, 0, w, h); ctx.drawImage(still, 0, 0, w, h);
      pills.forEach(function (p) {
        if (p.done) return;
        var fall = p.y + p.h0 + 40, tf = Math.sqrt(2 * fall / G), u = t - p.d, y, a = p.a;
        if (u < 0) { busy = true; return; }
        if (u < tf) { y = p.y - fall + 0.5 * G * u * u; a = p.a + (tf - u) * 2; busy = true; }
        else { var b = u - tf; if (b >= 0.22) { p.done = true; draw(p, p.y, p.a, true); draw(p, p.y, p.a); return; } y = p.y - Math.sin(b / 0.22 * Math.PI) * 9; busy = true; }
        draw(p, y, a);
      });
      if (busy) requestAnimationFrame(paint);
    }
    requestAnimationFrame(paint);
  }
  /* the questions slide: with every beat the heart pushes out a few drops of blood that arc away and fade */
  function wrSpurt(art) {
    var ig = art.querySelector("svg.beat .hrt") || art.querySelector("svg.beat .ig"), svg = art.querySelector("svg.beat"); if (!ig || !svg) return;
    var mouths = [[86.5, 13, -0.45], [119.5, 7, 0], [147.5, 10, 0.35], [203, 69, 0.9], [207, 91, 1.4]];   /* the two vessels at the top of the drawing, and roughly which way each points */
    function squirt() {
      var st = art.closest(".wr-st"); if (!art.isConnected || !st || / t0\b/.test(" " + st.className)) return;
      var m = svg.getScreenCTM(), box = art.getBoundingClientRect(); if (!m) return;
      mouths.forEach(function (o, j) {
        var pt = new DOMPoint(o[0], o[1]).matrixTransform(m), n = Math.max(1, (+((st.className.match(/\bt(\d)\b/) || [0, 1])[1]) || 1) - 1 + Math.round(Math.random() * 2));
        for (var i = 0; i < n; i++) {
          var dr = document.createElement("i"), ang = -Math.PI / 2 + o[2] + (Math.random() - 0.5) * 0.9, sp = 60 + Math.random() * 110, sz = 6 + Math.random() * 7;
          dr.className = "wr-drop";
          dr.style.cssText = "left:" + (pt.x - box.left) + "px;top:" + (pt.y - box.top) + "px;width:" + sz + "px;height:" + sz * 1.25 + "px;--dx:" + Math.round(Math.cos(ang) * sp) + "px;--dy:" + Math.round(Math.sin(ang) * sp) + "px;--fall:" + Math.round(40 + Math.random() * 50) + "px;--rot:" + Math.round(ang * 57.3 + 90) + "deg;animation-delay:" + (i * 0.03).toFixed(2) + "s";
          dr.addEventListener("animationend", function () { this.remove(); });
          art.appendChild(dr);
        }
      });
    }
    /* each squeeze of the beat animation pushes the blood out at its strongest point */
    ig.addEventListener("animationiteration", function () { var d = parseFloat(getComputedStyle(ig).animationDuration) || 1; setTimeout(squirt, d * 220); });
    ig.addEventListener("animationstart", function () { setTimeout(squirt, 150); });
  }
  /* How it went: defibrillator paddles rubbed together, then pulled apart. The better the score, the more electricity
     arcs between them; under 10% they splutter, glow red hot and smoke */
  function wrDefib(cv, acc, reduce) {
    if (!cv) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, t0 = performance.now();
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var cxm = w / 2, cy = h * 0.84, ph = Math.min(74, w * 0.19), gap = Math.min(110, w * 0.3), dead = acc < 10, power = Math.max(0, (acc - 10) / 90);
    var arcs = [], arcT = 0, smoke = [], sparks = [], flash = 0, lastFlash = 0;
    var ink = "rgba(244,239,228,.62)";
    function rr(x, y, ww, hh, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + ww, y, x + ww, y + hh, r); ctx.arcTo(x + ww, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + ww, y, r); ctx.closePath(); }
    function paddle(side, fx, fy, heat, glow) {   /* side -1: plate faces right; +1: plate faces left. fx,fy: centre of the plate face */
      var pw = ph * 0.2, px = side < 0 ? fx - pw : fx, gx = side < 0 ? px - ph * 0.9 : px + pw, gw = ph * 0.9;
      ctx.lineWidth = 1.6; ctx.strokeStyle = ink;
      ctx.beginPath(); ctx.moveTo(side < 0 ? gx : gx + gw, fy); ctx.bezierCurveTo(side < 0 ? gx - ph * 0.6 : gx + gw + ph * 0.6, fy, side < 0 ? gx - ph * 0.2 : gx + gw + ph * 0.2, h, side < 0 ? gx - ph * 0.9 : gx + gw + ph * 0.9, h + 10); ctx.stroke();   /* the cable */
      rr(gx, fy - ph * 0.14, gw, ph * 0.28, ph * 0.12); ctx.stroke();   /* the grip */
      ctx.beginPath(); for (var k = 1; k < 4; k++) { var gxk = gx + gw * k / 4; ctx.moveTo(gxk, fy - ph * 0.08); ctx.lineTo(gxk, fy + ph * 0.08); } ctx.stroke();
      rr(px, fy - ph / 2, pw, ph, pw * 0.4);
      if (heat > 0) { ctx.fillStyle = "rgba(255," + Math.round(120 - heat * 60) + "," + Math.round(60 - heat * 40) + "," + (heat * 0.75).toFixed(2) + ")"; ctx.fill(); }
      if (glow > 0) { ctx.save(); ctx.shadowColor = "rgba(140,200,255,.9)"; ctx.shadowBlur = 18 * glow; ctx.fillStyle = "rgba(190,225,255," + (glow * 0.45).toFixed(2) + ")"; ctx.fill(); ctx.restore(); }
      ctx.stroke();
    }
    function bolt(x1, y1, x2, y2, amp, depth) {
      var pts = [[x1, y1], [x2, y2]];
      for (var it = 0; it < 5; it++) { var np = [pts[0]]; for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], off = (Math.random() - 0.5) * amp / Math.pow(1.8, it); np.push([mx - dy * off / 40, my + dx * off / 40]); np.push(b); } pts = np; }
      var o = { p: pts, br: [] };
      if (depth < 1 && Math.random() < 0.45) { var j = 8 + Math.floor(Math.random() * 16), q = pts[j]; o.br.push(bolt(q[0], q[1], q[0] + (Math.random() - 0.3) * 30, q[1] + (Math.random() - 0.5) * 50, amp * 0.6, depth + 1)); }
      return o;
    }
    function drawBolt(o, wd, al) { ctx.beginPath(); o.p.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.lineWidth = wd; ctx.strokeStyle = "rgba(225,242,255," + al + ")"; ctx.stroke(); o.br.forEach(function (b) { drawBolt(b, wd * 0.6, al * 0.8); }); }
    function frame(now) {
      if (!cv.isConnected) return;
      var t = reduce ? 6 : (now - t0) / 1000; ctx.clearRect(0, 0, w, h);
      var open = t < 1.7 ? 0 : Math.min(1, (t - 1.7) / 0.45), e = 1 - Math.pow(1 - open, 3), g = 1 + e * gap;
      var rub = t < 1.7 ? Math.sin(t * 15) * ph * 0.16 * Math.min(1, t * 2) : 0;
      var charge = t < 1.7 ? 0 : Math.min(1, (t - 1.7) / 0.6);
      var heat = dead ? Math.max(0, Math.min(1, (t - 3) / 2.5)) : 0, shake = dead && t > 3 ? (Math.random() - 0.5) * 2.5 * heat : 0;
      var lx = cxm - g / 2, rx = cxm + g / 2, ly = cy + rub + shake, ry = cy - rub - shake;
      if (t < 1.7 && Math.random() < 0.25) sparks.push({ x: cxm, y: cy + (Math.random() - 0.5) * ph * 0.7, vx: (Math.random() - 0.5) * 160, vy: -40 - Math.random() * 120, l: 0.4 });
      var live = !dead && t > 2.1;
      if (dead && (Math.abs(t - 2.4) < 0.03 || Math.abs(t - 2.85) < 0.03)) arcs = [bolt(lx, ly, rx, ry, g * 0.3, 1)], arcT = t;   /* two weak sputters */
      if (live && t - arcT > 0.05 + (1 - power) * 0.1) { arcT = t; arcs = []; var n = 1 + Math.round(power * 6); for (var i = 0; i < n; i++) { var off = (Math.random() - 0.5) * ph * 0.8; arcs.push(bolt(lx, ly + off, rx, ry + (Math.random() - 0.5) * ph * 0.8, g * (0.25 + power * 0.35), 0)); } }
      if (live && power > 0.85 && t - lastFlash > 1.6 && Math.random() < 0.04) { flash = 1; lastFlash = t; }
      if (flash > 0) { ctx.fillStyle = "rgba(200,230,255," + (flash * 0.18).toFixed(3) + ")"; ctx.fillRect(0, 0, w, h); flash = Math.max(0, flash - 0.08); }
      var glow = live ? 0.3 + power * 0.7 : dead ? 0 : charge * 0.4;
      paddle(-1, lx, ly, heat, glow); paddle(1, rx, ry, heat, glow);
      var fade = dead ? Math.max(0, 1 - (t - arcT) * 4) : 1;
      if (arcs.length && fade > 0) { ctx.save(); ctx.shadowColor = "rgba(120,190,255,1)"; ctx.shadowBlur = 10 + power * 14; arcs.forEach(function (o) { drawBolt(o, 1.2 + power * 1.6, (0.55 + power * 0.45) * fade); }); ctx.restore(); }
      if (dead && t > 3.4 && Math.random() < 0.25) [lx - ph * 0.1, rx + ph * 0.1].forEach(function (sx) { smoke.push({ x: sx + (Math.random() - 0.5) * 14, y: cy - ph * 0.4, r: 4 + Math.random() * 5, a: 0.08 + heat * 0.1, vx: (Math.random() - 0.5) * 22, vy: -30 - Math.random() * 34 }); });
      if (dead && t > 4 && Math.random() < 0.12) sparks.push({ x: cxm + (Math.random() < 0.5 ? -g / 2 : g / 2), y: cy - ph * 0.3, vx: (Math.random() - 0.5) * 60, vy: -60 - Math.random() * 80, l: 0.7, hot: 1 });
      smoke = smoke.filter(function (p) { p.x += p.vx / 60; p.y += p.vy / 60; p.r += 0.35; p.a -= 0.0028; if (p.a <= 0) return false; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fillStyle = "rgba(170,176,188," + p.a.toFixed(3) + ")"; ctx.fill(); return true; });
      sparks = sparks.filter(function (p) { p.x += p.vx / 60; p.y += p.vy / 60; p.vy += 5; p.l -= 1 / 60; if (p.l <= 0) return false; ctx.fillStyle = p.hot ? "rgba(255,150,70," + p.l + ")" : "rgba(230,245,255," + Math.min(1, p.l * 2) + ")"; ctx.fillRect(p.x, p.y, 2, 2); return true; });
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  /* Your most practised: a bench of glassware bubbling away. Then two of them start to rattle and give off vapour
     until fog fills the whole screen; it clears, and the lab settles again */
  function wrLab(art) {
    var svg = art.querySelector("svg.lab2"), cv = art.querySelector(".wr-fx"), st = art.closest(".wr-st"); if (!svg || !cv) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, t0 = performance.now(), last = 0, boomed = false;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var spr = document.createElement("canvas"); spr.width = spr.height = 128; var sx = spr.getContext("2d"), gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(190,184,208,1)"); gr.addColorStop(0.5, "rgba(190,184,208,.55)"); gr.addColorStop(1, "rgba(190,184,208,0)"); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
    var fog = []; for (var i = 0; i < 32; i++) fog.push({ x: Math.random() * w, y: h * (0.1 + Math.random() * 0.95), r: 90 + Math.random() * 160, vx: (Math.random() - 0.5) * 14, vy: -5 - Math.random() * 9, d: Math.random() });
    var wisps = [], bits = [], shakers = [].slice.call(svg.querySelectorAll(".shaker")), others = [].slice.call(svg.querySelectorAll(".gl:not(.shaker)")), tBoom = -9;
    var KIT = [{ m: [44, 20], c: [44, 46], col: getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#14753f" }, { m: [70, 24], c: [70, 48], col: "#7b5cc4" }];
    var ink = getComputedStyle(st).getPropertyValue("--mut").trim() || "#5a6178";
    function at(pt) { var m = svg.getScreenCTM(), box = art.getBoundingClientRect(), q = new DOMPoint(pt[0], pt[1]).matrixTransform(m); return [q.x - box.left, q.y - box.top, m.a]; }
    function boom(now) {
      tBoom = now; boomed = true;
      KIT.forEach(function (k) {
        var c = at(k.c), mo = at(k.m), sc = c[2];
        bits.push({ k: "cap", x: mo[0], y: mo[1], vx: (Math.random() - 0.5) * 220, vy: -520 - Math.random() * 200, r: 0, vr: (Math.random() - 0.5) * 18, s: sc * 7, life: 2.4 });
        for (var i = 0; i < 16; i++) { var a = Math.random() * 6.2832, v = 160 + Math.random() * 360; bits.push({ k: "glass", x: c[0], y: c[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160, r: Math.random() * 6, vr: (Math.random() - 0.5) * 14, s: sc * (1.4 + Math.random() * 2.6), life: 1.7 }); }
        for (var j = 0; j < 30; j++) { var b = Math.random() * 6.2832, u = 80 + Math.random() * 380; bits.push({ k: "drop", x: c[0], y: c[1], vx: Math.cos(b) * u, vy: Math.sin(b) * u - 200, s: 2 + Math.random() * 5, col: k.col, life: 1.4 }); }
      });
      shakers.forEach(function (g) { g.classList.add("gone"); });
      try { if (navigator.vibrate) navigator.vibrate([60, 40, 120]); } catch (e) {}
    }
    var CYCLE = 15;
    function frame(now) {
      if (!cv.isConnected) { if (st) st.classList.remove("quake", "quake2"); return; }
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
      var el = (now - t0) / 1000, t = el % CYCLE;
      if (t < 0.5 && boomed) { boomed = false; shakers.forEach(function (g) { g.classList.remove("gone"); }); }   /* a fresh pair for the next round */
      var shake = t > 3 && t < 7.4, hard = t > 4.8 && t < 7.4;
      shakers.forEach(function (g) { g.classList.toggle("rattle", shake && !hard); g.classList.toggle("rattle2", hard); });
      others.forEach(function (g, i) { g.classList.toggle("tremor", shake && !hard && t > 3.6 + i * 0.15); g.classList.toggle("rattle", hard); });   /* the bench shakes, so the rest of the glassware shakes too */
      if (st) { st.classList.toggle("quake", t > 6 && t < 7.4); st.classList.toggle("quake2", t >= 7.4 && t < 7.9); }
      if (t >= 7.4 && !boomed) boom(now);
      /* smoke: wisps leak out while they rattle; after the blast it fills the screen, holds, then clears */
      var f = t < 7.4 ? 0 : t < 8.6 ? (t - 7.4) / 1.2 : t < 11 ? 1 : t < 13.8 ? 1 - (t - 11) / 2.8 : 0; f = f * f * (3 - 2 * f);
      if (shake) KIT.forEach(function (k) { if (Math.random() < (hard ? 0.6 : 0.2)) { var p = at(k.m); wisps.push({ x: p[0] + (Math.random() - 0.5) * 6, y: p[1], r: 5 + Math.random() * 7, vx: (Math.random() - 0.5) * 30, vy: -40 - Math.random() * 50, life: 2.2 }); } });
      ctx.clearRect(0, 0, w, h);
      wisps = wisps.filter(function (p) { p.life -= dt; if (p.life <= 0) return false; p.x += p.vx * dt; p.y += p.vy * dt; p.r += 24 * dt; ctx.globalAlpha = 0.4 * Math.min(1, p.life / 1.4); ctx.drawImage(spr, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); return true; });
      if (f > 0.001) fog.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.y < -p.r) p.y = h + p.r; if (p.x < -p.r) p.x = w + p.r; if (p.x > w + p.r) p.x = -p.r; ctx.globalAlpha = Math.max(0, f * (0.55 + 0.35 * Math.sin(now / 1400 + p.d * 6))); ctx.drawImage(spr, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); });
      var age = (now - tBoom) / 1000;
      if (age >= 0 && age < 0.7) KIT.forEach(function (k) {   /* flash and shock ring from each flask */
        var c = at(k.c), g2 = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], 50 + age * 340);
        g2.addColorStop(0, "rgba(255,252,240," + (0.95 * (1 - age / 0.7)).toFixed(2) + ")"); g2.addColorStop(1, "rgba(255,252,240,0)");
        ctx.globalAlpha = 1; ctx.fillStyle = g2; ctx.fillRect(0, 0, w, h);
        ctx.beginPath(); ctx.arc(c[0], c[1], 20 + age * 480, 0, 6.2832); ctx.strokeStyle = "rgba(90,97,120," + (0.4 * (1 - age / 0.7)).toFixed(2) + ")"; ctx.lineWidth = 2.5; ctx.stroke();
      });
      bits = bits.filter(function (p) {
        p.life -= dt; if (p.life <= 0) return false;
        p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; var al = Math.min(1, p.life * 1.5);
        ctx.save(); ctx.translate(p.x, p.y);
        if (p.k === "drop") { ctx.globalAlpha = 0.5 * al; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 6.2832); ctx.fill(); }
        else { p.r += p.vr * dt; ctx.rotate(p.r); ctx.globalAlpha = 0.75 * al; ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
          if (p.k === "cap") { ctx.fillStyle = "rgba(201,162,122,.75)"; ctx.beginPath(); ctx.moveTo(-p.s / 2, -p.s * 0.33); ctx.lineTo(p.s / 2, -p.s * 0.33); ctx.lineTo(p.s * 0.4, p.s * 0.33); ctx.lineTo(-p.s * 0.4, p.s * 0.33); ctx.closePath(); ctx.fill(); ctx.stroke(); }
          else { ctx.beginPath(); ctx.moveTo(-p.s / 2, 0); ctx.lineTo(p.s / 2, p.s * 0.18); ctx.stroke(); } }
        ctx.restore(); return true;
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  /* Procedures performed: a bedside monitor. Four traces sweep across the screen the way a real one does, leaving a gap
     where the new trace overwrites the old; the numbers drift a little and the heart symbol flashes with each beat */
  function wrMonitor(cv, reduce) {
    if (!cv) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, t0 = performance.now(), last = 0;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var font = getComputedStyle(document.body).fontFamily, stc = getComputedStyle(cv.closest(".wr-st")), mut = stc.getPropertyValue("--mut").trim() || "#5a6178", fg = stc.getPropertyValue("--fg").trim() || "#1a2238";
    var mw = Math.min(w * 0.9, 430), mh = Math.min(h * 0.235, mw * 0.56), mx = (w - mw) / 2, my = h - mh - Math.max(16, h * 0.03);
    var sx = mx + 10, sy = my + 10, sw = mw - 20, sh = mh - 26, tw = sw * 0.66, rowH = sh / 4;
    var HR = 72, beat = 60 / HR;
    var TR = [
      { n: "II", c: fg, f: function (t) { var p = (t % beat) / beat; return (p > 0.1 && p < 0.18 ? Math.sin((p - 0.1) / 0.08 * Math.PI) * 0.12 : 0) + (p > 0.24 && p < 0.26 ? -(p - 0.24) / 0.02 * 0.15 : 0) + (p >= 0.26 && p < 0.29 ? -0.15 + (p - 0.26) / 0.03 * 1.15 : 0) + (p >= 0.29 && p < 0.32 ? 1 - (p - 0.29) / 0.03 * 1.3 : 0) + (p >= 0.32 && p < 0.34 ? -0.3 + (p - 0.32) / 0.02 * 0.3 : 0) + (p > 0.45 && p < 0.62 ? Math.sin((p - 0.45) / 0.17 * Math.PI) * 0.26 : 0); } },
      { n: "Pleth", c: fg, f: function (t) { var p = ((t - 0.22) % beat + beat) % beat / beat; return p < 0.22 ? Math.sin(p / 0.22 * Math.PI / 2) : Math.max(0, Math.cos((p - 0.22) / 0.78 * Math.PI / 2)) * (1 - 0.18 * Math.exp(-Math.pow((p - 0.48) / 0.05, 2))) ; } },
      { n: "ART", c: fg, f: function (t) { var p = ((t - 0.12) % beat + beat) % beat / beat; return p < 0.12 ? Math.pow(p / 0.12, 0.7) : (1 - (p - 0.12) / 0.88) * (0.9 + 0.12 * Math.exp(-Math.pow((p - 0.34) / 0.04, 2))) ; } },
      { n: "Resp", c: fg, f: function (t) { return 0.5 + 0.5 * Math.sin(t / 4 * 6.2832); } }];
    var buf = TR.map(function () { return new Float32Array(Math.ceil(tw)); }), filled = 0, speed = tw / 5.2, lastX = 0;
    var vals = { hr: HR, sp: 98, sys: 118, dia: 76, rr: 15 }, nextVal = 1.5, flash = 0, lastBeat = -1;
    function rr(x, y, ww, hh, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + ww, y, x + ww, y + hh, r); ctx.arcTo(x + ww, y + hh, x, y + hh, r); ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + ww, y, r); ctx.closePath(); }
    function frame(now) {
      if (!cv.isConnected) return;
      var t = reduce ? 5.2 : (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = mut; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(w / 2 - 6, my + mh); ctx.lineTo(w / 2 - 6, h + 4); ctx.moveTo(w / 2 + 6, my + mh); ctx.lineTo(w / 2 + 6, h + 4); ctx.stroke();   /* the pole */
      rr(mx, my, mw, mh, 14); ctx.stroke(); ctx.globalAlpha = 1;
      rr(sx, sy, sw, sh, 8); ctx.globalAlpha = 0.35; ctx.strokeStyle = mut; ctx.lineWidth = 1; ctx.stroke(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(mx + mw - 16, my + mh - 8, 2.6, 0, 6.2832); ctx.fillStyle = fg; ctx.globalAlpha = Math.floor(t * 1.2) % 2 ? 0.8 : 0.25; ctx.fill(); ctx.globalAlpha = 1;   /* status light */
      /* the sweep: write new samples up to the cursor */
      var x = Math.floor((t * speed) % tw);
      var steps = reduce ? tw : ((x - lastX + tw) % tw) || 0;
      for (var k = 1; k <= steps; k++) { var col = (lastX + k) % Math.ceil(tw), tt = t - (steps - k) / speed; TR.forEach(function (tr, i) { buf[i][col] = tr.f(tt); }); filled = Math.max(filled, col); }
      lastX = x;
      TR.forEach(function (tr, i) {
        var top = sy + i * rowH + 6, amp = rowH - 14, base = top + amp + 2;
        ctx.save(); ctx.beginPath(); ctx.rect(sx + 4, sy, tw, sh); ctx.clip();
        ctx.strokeStyle = tr.c; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.4; ctx.beginPath();
        var pen = false;
        for (var c = 0; c < buf[i].length; c++) {
          var gap = (c - x + tw) % tw; if ((gap > 0 && gap < 14) || (!reduce && c > filled && t * speed < tw)) { pen = false; continue; }
          var yy = base - buf[i][c] * amp * (i === 0 ? 0.85 : 0.8);
          if (pen) ctx.lineTo(sx + 4 + c, yy); else { ctx.moveTo(sx + 4 + c, yy); pen = true; }
        }
        ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1;
        ctx.fillStyle = tr.c; ctx.globalAlpha = 0.6; ctx.font = "600 " + Math.round(rowH * 0.22 + 4) + "px " + font; ctx.fillText(tr.n, sx + 8, top + 8); ctx.globalAlpha = 1;
      });
      /* the numbers on the right */
      if (!reduce && t > nextVal) { nextVal = t + 1.6 + Math.random(); vals.hr = HR + Math.round((Math.random() - 0.5) * 4); vals.sp = 97 + Math.round(Math.random() * 2); vals.sys = 116 + Math.round(Math.random() * 5); vals.dia = 74 + Math.round(Math.random() * 4); vals.rr = 14 + Math.round(Math.random() * 2); }
      var bi = Math.floor(t / beat); if (bi !== lastBeat) { lastBeat = bi; flash = 1; } flash = Math.max(0, flash - 0.06);
      var nx = sx + tw + 10, big = Math.round(rowH * 0.7 + 2), small = Math.round(rowH * 0.18 + 4);
      [["HR", String(vals.hr), fg], ["SpO\u2082", String(vals.sp), fg], ["NIBP", vals.sys + "/" + vals.dia, fg], ["RR", String(vals.rr), fg]].forEach(function (v, i) {
        var top = sy + i * rowH; ctx.fillStyle = v[2];
        ctx.globalAlpha = 0.8; ctx.font = "600 " + small + "px " + font; ctx.fillText(v[0], nx, top + small + 4);
        ctx.globalAlpha = 1; ctx.font = "700 " + (i === 2 ? Math.round(big * 0.7) : big) + "px " + font; ctx.textAlign = "right"; ctx.fillText(v[1], sx + sw - 8, top + rowH - 5); ctx.textAlign = "left";
        if (i === 0) { ctx.globalAlpha = 0.35 + flash * 0.65; ctx.font = "700 " + small + "px " + font; ctx.fillText("\u2665", nx + ctx.measureText("HR ").width + 6, top + small + 4); ctx.globalAlpha = 1; }
      });
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  /* Days studied: the IV bag hangs from the close button at the top right and swings a little, like it was just hung there */
  function wrHang(art) {
    var svg = art.querySelector("svg.iv"), x = art.closest(".wr-st") && art.closest(".wr-st").querySelector(".wr-x2"); if (!svg || !x) return;
    function place() {
      var a = art.getBoundingClientRect(), b = x.getBoundingClientRect(), hgt = svg.getBoundingClientRect().height, wd = hgt * 0.4;
      svg.style.left = (b.left + b.width / 2 - a.left - wd * 0.5) + "px"; svg.style.right = "auto";
      svg.style.top = (b.bottom - a.top - hgt * 0.02 - 1) + "px";
    }
    place(); svg.classList.add("hung");
    var ro = window.ResizeObserver ? new ResizeObserver(function () { if (!svg.isConnected) ro.disconnect(); else place(); }) : null; if (ro) ro.observe(art);
  }
  /* the trace under the heart: a flat line while the count is low, then beats that come faster tier by tier */
  function wrEcg(ov, tier) {
    var p = ov.querySelector(".ecgp"); if (!p) return;
    var beats = [0, 2, 3, 4, 6][tier] || 0, d = "M0 40", w = 800;
    if (!beats) d += " H" + w;
    else { var gap = w / (beats * 2); for (var i = 0; i < beats * 2; i++) { var x0 = i * gap; d += " H" + (x0 + gap * 0.45).toFixed(1) + " l6 -6 l6 6 l5 0 l6 -30 l7 52 l6 -22 H" + (x0 + gap).toFixed(1); } }
    p.setAttribute("d", d); p.parentNode.classList.toggle("flat", !beats);
  }
  /* the year's visitors from GoatCounter's public counter; 0 when it is not switched on, so that slide is left out */
  function wrVisits(cb) {
    var done = false, t = setTimeout(function () { if (!done) { done = true; cb(0); } }, 4000);
    fetch("https://kejjja1.goatcounter.com/counter/TOTAL.json?start=2026-01-01", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (done) return; done = true; clearTimeout(t);
      var n = d ? parseInt(String(d.count_unique || d.count || "0").replace(/\D/g, ""), 10) : 0; cb(n || 0);
    }, function () { if (!done) { done = true; clearTimeout(t); cb(0); } });
  }
  /* the podium should not depend on who has opened their Wrapped: during the Wrapped period any visit to the site, once a day,
     puts the student's question count on the board, with their username when they have one (usernames, not real names) */
  var wrPubDone = false;
  function wrPublish() {
    if (wrPubDone || !wrOn() || !window.SinaFB || !SinaFB.on()) return; wrPubDone = true;
    var day = today(); if (store.get(WR.key + "pub", "") === day) return;
    var x = wrStats(); if (!x.q) return;
    var yr = store.get("sina:program", "") || "";
    SinaFB.ready().then(function (c) {
      var t = c.fb.database.ServerValue.TIMESTAMP, q = Math.min(30000, x.q), un = String(x.nick || "").replace(/\s+/g, " ").trim().slice(0, 20);
      c.db.ref("wr26q/" + c.uid).set({ q: q, y: yr, t: t }).then(function () { store.set(WR.key + "pub", day); }).catch(function () {});
      if (un.length >= 2 && !store.get(WR.key + "off", false)) c.db.ref("wrapped26/" + c.uid).set({ n: un, q: q, y: yr, t: t }).catch(function () {});
    }).catch(function () {});
  }
  /* every student who opens their Wrapped adds their question count, with no name, so each can see where they stand */
  function wrPeers(x, cb) {
    if (!window.SinaFB || !SinaFB.on()) return;
    var yr = store.get("sina:program", "") || "";
    SinaFB.ready().then(function (c) {
      c.db.ref("wr26q/" + c.uid).set({ q: x.q, y: yr, t: c.fb.database.ServerValue.TIMESTAMP }).catch(function () {});
      return c.db.ref("wr26q").once("value").then(function (sn) {
        var all = sn.val() || {}, qs = [];
        Object.keys(all).forEach(function (k) { var v = all[k] || {}; if (k !== c.uid && (!yr || !v.y || String(v.y).slice(0, 2) === yr.slice(0, 2))) qs.push(+v.q || 0); });
        var below = qs.filter(function (q) { return q < x.q; }).length;
        cb({ n: qs.length, pct: qs.length ? Math.round(below / qs.length * 100) : 0 });
      });
    }).catch(function () {});
  }
  /* thin line drawings: the heart from Healthicons (healthicons.org, CC0), the rest from Tabler Icons (tabler.io, MIT) */
  var WR_ICON = {"heart": ["0 0 48 48", "<path d=\"M20.0003 6H24.0003V8.64383C25.2726 8.56635 26.5058 8.64043 27.6139 8.87435C22.9135 10.7244 20.7509 15.4788 20.3968 16.2574L20.375 16.3051C19.2264 16.1307 17.982 15.9857 16.8045 15.9965C15.5911 16.0999 14.4138 16.2792 12.4749 17.3713C12.2015 17.5645 11.8329 17.8814 11.332 18.3646C11.2956 18.3384 11.2566 18.3141 11.2056 18.2822C11.1648 18.2567 11.1161 18.2264 11.0549 18.1864C10.778 18.0055 10.3737 17.7607 9.8807 17.5162C8.86512 17.0123 7.61933 16.5826 6.39844 16.5826V12.7043C8.50949 12.7043 10.4075 13.421 11.7027 14.0636C12.152 14.2865 12.5463 14.5093 12.8726 14.7073C13.1613 14.0911 13.5422 13.518 13.9976 12.9896L11.801 9.54272L15.322 7.25618L17.3485 10.4363C18.1831 10.0059 19.0783 9.64876 20.0003 9.36808V6Z\"/> <path d=\"M30.7567 14.691C29.299 15.3667 28.0372 16.4774 26.8996 18.6154C26.8996 18.6154 24.3757 17.4612 22.3281 16.8613C23.8996 13.6753 25.7283 11.8827 28.425 10.6327C31.0336 9.42353 34.1456 9.11392 37.8425 9.24167L37.6675 14.0001C34.2564 13.8822 32.3024 13.9745 30.7567 14.691Z\"/> <path d=\"M13.281 19.2195C6.01833 25.6975 16.3935 41.8925 24.6938 41.8925C32.994 41.8925 44.4232 25.7119 36.1066 18.2941C35.9147 18.1229 35.7467 17.9689 35.5907 17.8259C34.9033 17.1956 34.4458 16.7762 33.1774 16.022C30.6251 16.022 29.087 18.5751 28.3868 20.1305C28.3512 20.2095 28.3073 20.2832 28.2565 20.3508L26.6423 24.8414L26.0606 26.9296C25.9992 27.1501 26.0152 27.3849 26.1061 27.595L26.7855 29.1652L30.3035 28.7569L30.5341 30.7435L27.2254 31.1276L27.4404 34.2794L25.4451 34.4155L25.1768 30.4837L24.2706 28.3892C23.9979 27.759 23.9497 27.0543 24.1339 26.3929L24.1513 26.3305L22.1173 27.2503L20.7874 30.6121L18.9276 29.8764L19.9809 27.214L16.7704 26.4576L17.229 24.5109L21.2345 25.4546L24.891 23.8009L26.1206 20.3804C22.9526 18.892 16.4469 16.3956 13.281 19.2195Z\"/>"]};
  /* the drawings: line art that draws itself in (pathLength 1), one per slide */
  function wrArt(k, x) {
    var P = function (d, cls) { return '<path pathLength="1" class="' + (cls || "") + '" d="' + d + '"/>'; }, C = function (cx, cy, r, cls) { return '<circle pathLength="1" class="' + (cls || "") + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>'; };
    var svg = function (vb, inner) { return '<svg viewBox="' + vb + '" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + inner + "</svg>"; };
    if (k === "eye") return svg("0 0 200 120", P("M10 60 Q100 -8 190 60 Q100 128 10 60 Z", "lid") + C(100, 60, 30, "iris") + '<circle class="pupil" cx="100" cy="60" r="12" fill="currentColor"/>' + P("M100 18 L100 8 M62 26 L56 16 M138 26 L144 16 M30 40 L22 32 M170 40 L178 32", "lash"));
    if (k === "band") return svg("0 0 240 90", P("M6 30 Q6 18 18 18 H222 Q234 18 234 30 V60 Q234 72 222 72 H18 Q6 72 6 60 Z") + P("M70 28 H170 V62 H70 Z") + C(30, 45, 5) + C(48, 45, 5) + P("M84 40 H150 M84 50 H130"));
    var ico = function (name, cls) { return '<svg class="thin ' + (cls || "") + '" viewBox="' + WR_ICON[name][0] + '" aria-hidden="true"><g class="ig">' + WR_ICON[name][1] + "</g></svg>"; };
    if (k === "heart") return '<svg class="pic beat grip" viewBox="-10 0 300 300" aria-hidden="true"><g class="ig">' +   /* a heart cupped in a gloved hand: fingers behind it, thumb in front, pumping it like open cardiac massage */
      '<g class="hand-b"><g class="tb "><path class="tbo" d="M214 214L380 380" style="stroke-width:50"/><path class="tbi" d="M214 214L380 380" style="stroke-width:46"/></g><path class="oc" d="M118 152C150 134 196 140 218 166C236 188 234 222 210 236C182 252 136 246 112 226Z"/><g class="fingers"><g class="tb f1"><path class="tbo" d="M130 150C100 140 62 136 34 150" style="stroke-width:19"/><path class="tbi" d="M130 150C100 140 62 136 34 150" style="stroke-width:15"/></g><g class="tb f2"><path class="tbo" d="M126 170C96 162 56 160 28 172" style="stroke-width:20"/><path class="tbi" d="M126 170C96 162 56 160 28 172" style="stroke-width:16"/></g><g class="tb f3"><path class="tbo" d="M124 190C94 184 56 184 30 196" style="stroke-width:20"/><path class="tbi" d="M124 190C94 184 56 184 30 196" style="stroke-width:16"/></g><g class="tb f4"><path class="tbo" d="M124 210C98 206 66 208 42 218" style="stroke-width:18"/><path class="tbi" d="M124 210C98 206 66 208 42 218" style="stroke-width:14"/></g></g><path class="hatch" d="M246 238l-24 24M258 250l-24 24M270 262l-22 22"/></g><g class="hrt"><g class="ves"><path class="oc" d="M48 196V226h18V196z"/><ellipse class="op" cx="57" cy="226" rx="9" ry="3.5"/><path class="oc" d="M60 112V40h22V104z"/><ellipse class="op" cx="71" cy="40" rx="11" ry="4"/><path class="oc" d="M92 56L80 16L93 12L106 50z"/><ellipse class="op" cx="86.5" cy="14" rx="7" ry="3" transform="rotate(-17 86.5 14)"/><path class="oc" d="M114 46V8h11V44z"/><ellipse class="op" cx="119.5" cy="8" rx="5.5" ry="2.4"/><path class="oc" d="M134 46L142 10L153 13L146 50z"/><ellipse class="op" cx="147.5" cy="11.5" rx="6" ry="2.5" transform="rotate(15 147.5 11.5)"/><path class="oc" d="M94 124C90 70 100 42 128 38C156 34 176 50 178 82V120H160V86C160 66 150 58 132 60C114 62 112 80 114 124Z"/><path class="hatch" d="M100 100C98 74 106 54 126 48M168 70C166 58 158 50 146 46"/><path class="oc" d="M182 82L198 66L207 74L194 88z"/><ellipse class="op" cx="202.5" cy="70" rx="3" ry="6.5" transform="rotate(45 202.5 70)"/><path class="oc" d="M100 150C98 120 108 98 132 88C150 80 176 78 206 82V100C182 97 162 99 150 106C134 116 128 132 128 150Z"/><ellipse class="op" cx="206" cy="91" rx="4" ry="9"/><path class="hatch" d="M108 128C108 112 116 100 132 94M150 92C166 88 182 87 198 88"/></g><g class="body"><path class="oc" d="M70 108C48 116 36 146 40 176C44 206 80 236 124 254C140 260 152 252 160 238C182 204 196 168 192 136C190 120 180 110 166 106C150 100 134 104 124 110C108 102 88 100 70 108Z"/><path class="hatch" d="M50 150C46 170 52 190 64 205M58 142C54 166 60 188 74 206M184 150C182 175 172 200 158 225M176 142C176 168 166 196 150 222M92 234C106 244 118 249 132 251"/><path d="M98 132C80 140 66 156 62 180C60 196 64 210 72 222M64 170l10 6M66 196l9 3"/><path d="M142 122C138 150 140 190 128 240M147 124C143 152 145 192 133 242"/><path d="M140 160l-14 10l-6 12M139 185l-16 8M141 150l12 10M138 205l12 8M150 120C160 126 170 134 176 150"/><path class="oc" d="M88 104C70 96 50 104 46 122C44 132 50 140 58 140C54 148 58 156 66 154C66 160 74 164 80 158C86 150 92 136 96 124Z"/><path class="hatch" d="M58 120c6-6 16-8 26-6M62 132c6-4 14-6 22-4"/><path class="oc" d="M164 118C172 108 192 110 194 124C196 132 190 136 186 136C190 142 186 150 178 148C174 152 166 150 164 144C158 138 158 126 164 118Z"/></g></g><g class="thumb"><g class="tb "><path class="tbo" d="M228 220C220 206 210 196 198 186" style="stroke-width:30"/><path class="tbi" d="M228 220C220 206 210 196 198 186" style="stroke-width:26"/></g><g class="tb "><path class="tbo" d="M200 188C188 176 176 164 162 154" style="stroke-width:22"/><path class="tbi" d="M200 188C188 176 176 164 162 154" style="stroke-width:18"/></g><path class="hatch" d="M190 172q-10 2-10 13M214 214c-8-2-14 2-16 8"/></g></g></svg>' +
      '<svg class="ecg-run" viewBox="0 0 400 80" preserveAspectRatio="none"><path class="ecgp" d=""/></svg>';
    if (k === "defib") return '<canvas class="wr-fx"></canvas>';
    if (k === "rain") return '<canvas class="wr-pills"></canvas>';
    if (k === "drip") { var dr = Math.max(0.5, Math.min(1.8, 1.8 - ((x && x.days) || 0) / 70)).toFixed(2);
      return '<svg class="thin iv" viewBox="0 0 40 100" style="--dr:' + dr + 's" aria-hidden="true"><defs><clipPath id="wr-ivbag"><path d="M13 7h14a5 5 0 0 1 5 5v23a5 5 0 0 1 -5 5h-14a5 5 0 0 1 -5 -5v-23a5 5 0 0 1 5 -5z"/></clipPath><clipPath id="wr-ivch"><path d="M16.5 52h7v11a3.5 3.5 0 0 1 -7 0z"/></clipPath></defs><g class="ig">' +
      '<g clip-path="url(#wr-ivbag)"><g class="ivfl"><rect x="6" y="14" width="28" height="30"/><path class="ivsurf" d="M0 14q2 -.8 4 0t4 0t4 0t4 0t4 0t4 0t4 0t4 0t4 0t4 0t4 0v1h-44z"/></g><circle class="ivb" cx="14" cy="38" r=".8"/><circle class="ivb b2" cx="24" cy="38" r=".6"/><circle class="ivb b3" cx="19" cy="38" r=".7"/></g>' +
      '<g clip-path="url(#wr-ivch)"><rect class="ivpool" x="15" y="61" width="10" height="6"/><ellipse class="ivrip" cx="20" cy="61.2" rx="2.6" ry=".5"/><circle class="ivdrop" cx="20" cy="53.5" r="1.3"/></g>' +
      '<path d="M20 2v5"/><path d="M13 7h14a5 5 0 0 1 5 5v23a5 5 0 0 1 -5 5h-14a5 5 0 0 1 -5 -5v-23a5 5 0 0 1 5 -5z"/><path d="M11.5 15h4M11.5 20h3M11.5 25h4"/>' +
      '<path d="M18.5 28h9.5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-9.5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z"/><text class="ivtx" x="19" y="32">Rx</text><text class="ivtx sm" x="19" y="34.2">Sina 2026</text>' +
      '<path d="M18 40v4h4v-4"/><path d="M20 44v8"/><path d="M16.5 52h7v11a3.5 3.5 0 0 1 -7 0z"/><path d="M20 66.5v9q0 7 8 8.5t24 1.5h12"/><path class="ivflow" d="M20 66.5v9q0 7 8 8.5t24 1.5h12"/></g></svg>'; }
    if (k === "flask") {   /* a bench of glassware: a rack of test tubes, a round flask, a conical flask, a beaker and a measuring cylinder */
      var G = [
        { id: "t1", o: "M6.5 30v24a2.5 2.5 0 0 0 5 0v-24", c: "#c8372d", lv: 42, bx: [6.5, 11.5], x: "M4.5 30h9" },
        { id: "t2", o: "M14.5 30v24a2.5 2.5 0 0 0 5 0v-24", c: "#3f7fd1", lv: 36, bx: [14.5, 19.5], x: "M12.5 30h9" },
        { id: "t3", o: "M22.5 30v24a2.5 2.5 0 0 0 5 0v-24", c: "#e0a92c", lv: 46, bx: [22.5, 27.5], x: "M20.5 30h9" },
        { id: "rf", o: "M41 22v16.5a11 11 0 1 0 6 0V22", c: "var(--accent)", lv: 44, bx: [33, 55], sh: 1 },
        { id: "ef", o: "M67 26v10L58.2 56.8a2 2 0 0 0 1.8 3.2h20a2 2 0 0 0 1.8 -3.2L73 36V26", c: "#7b5cc4", lv: 46, bx: [58, 82], sh: 1 },
        { id: "bk", o: "M88 36V58a2 2 0 0 0 2 2h14a2 2 0 0 0 2 -2V36", c: "#e05a73", lv: 47, bx: [88, 106], x: "M87 35l1 1M90 42h3M90 48h4M90 54h3" },
        { id: "gc", o: "M110 20V60h6V20", c: "#2f9c8f", lv: 34, bx: [110, 116], x: "M110 20h6M107 60h12M111.5 28h2M111.5 36h2M111.5 44h2M111.5 52h2" }];
      var defs = "", body = "", tops = "";
      G.forEach(function (g, i) {
        defs += '<clipPath id="wr-lab-' + g.id + '"><path d="' + g.o + 'z"/></clipPath>';
        var bub = ""; for (var j = 0; j < 3; j++) { var bx = g.bx[0] + (g.bx[1] - g.bx[0]) * (0.3 + j * 0.2); bub += '<circle class="bub" cx="' + bx.toFixed(1) + '" cy="58" r="' + (g.bx[1] - g.bx[0] > 8 ? 0.9 : 0.6) + '" style="--bd:' + (i * 0.37 + j * 0.9).toFixed(2) + 's"/>'; }
        var cap = g.id === "rf" ? '<g class="cap"><path d="M40.6 17.6h6.8l-.7 4.6h-5.4z"/></g>' : g.id === "ef" ? '<g class="cap"><path d="M66.6 21.6h6.8l-.7 4.6h-5.4z"/></g>' : "";
        body += '<g class="gl' + (g.sh ? " shaker" : "") + '" data-g="' + g.id + '">' + cap + '<g clip-path="url(#wr-lab-' + g.id + ')"><g class="liq" style="--lv:' + g.lv + 'px;fill:' + g.c + '"><path class="wave" d="M0 0q1.5 -.8 3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0t3 0V40H0z"/></g><g style="color:' + g.c + '">' + bub + '</g></g><path d="' + g.o + '"/>' + (g.x ? '<path d="' + g.x + '"/>' : "") + '</g>';
      });
      tops = '<g class="gl rack"><path d="M3 44h27M5 44v16M28 44v16M3 52h27"/></g><path class="bench" d="M-4 60.5H124"/>';
      return '<svg class="thin lab2" viewBox="0 0 120 64" aria-hidden="true"><defs>' + defs + '</defs><g class="ig">' + body + tops + '</g></svg><canvas class="wr-fx"></canvas>';
    }
    if (k === "monitor") return '<canvas class="wr-fx"></canvas>';
    if (k === "dna") { var a = "", b = "", rg = ""; for (var y = 0; y <= 300; y += 6) { var t = y / 300 * Math.PI * 4, xa = 50 + Math.sin(t) * 34, xb = 50 - Math.sin(t) * 34; a += (y ? "L" : "M") + xa.toFixed(1) + " " + y; b += (y ? "L" : "M") + xb.toFixed(1) + " " + y; if (y % 18 === 0) rg += "M" + xa.toFixed(1) + " " + y + "L" + xb.toFixed(1) + " " + y; }
      return svg("0 0 100 300", '<g class="spin">' + P(a) + P(b) + P(rg, "rung") + "</g>"); }
    if (k === "fire") return '<canvas class="wr-fw"></canvas>';
    return "";
  }
  function wrShare(x, btn) {
    var t = "My Sina Wrapped 2026: " + wrFmt(x.q) + " questions answered, " + x.days + " days of studying, longest streak " + x.best + " days. Happy 2027! " + location.origin + location.pathname;
    if (navigator.share) { navigator.share({ title: "Sina Wrapped 2026", text: t }).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { btn.textContent = "Copied, paste it anywhere"; }, function () { btn.textContent = "Could not copy"; });
  }
  /* the question counts every student's Wrapped already shares without a name (wr26q), highest first, with the nickname of those who chose to add one (wrapped26) */
  function wrTop(x, cb) {
    var yr = store.get("sina:program", "") || "";
    if (!window.SinaFB || !SinaFB.on()) { cb(null); return; }
    SinaFB.ready().then(function (c) {
      /* the board of usernames the students already show each other (hall) fills in the name of anyone who has not opened the site since */
      return Promise.all([c.db.ref("wr26q").once("value"), c.db.ref("wrapped26").once("value"), c.db.ref("hall").once("value").then(function (h) { return h.val() || {}; }, function () { return {}; })]).then(function (r) {
        var all = r[0].val() || {}, nm = r[1].val() || {}, hl = r[2] || {}, list = [], me = -1;
        if (!all[c.uid]) all[c.uid] = { q: x.q, y: yr };
        /* a student's username goes on the board by itself (usernames, not real names), unless they took it off; without a username they stay anonymous */
        var un = String(x.nick || "").replace(/\s+/g, " ").trim().slice(0, 20), mine = nm[c.uid];
        if (!mine && un.length >= 2 && !store.get(WR.key + "off", false)) { mine = nm[c.uid] = { n: un, q: x.q }; c.db.ref("wrapped26/" + c.uid).set({ n: un, q: Math.min(30000, x.q), y: yr, t: c.fb.database.ServerValue.TIMESTAMP }).catch(function () {}); }
        else if (mine && mine.n && (+mine.q || 0) < x.q) c.db.ref("wrapped26/" + c.uid).set({ n: String(mine.n), q: Math.min(30000, x.q), y: yr, t: c.fb.database.ServerValue.TIMESTAMP }).catch(function () {});
        Object.keys(all).forEach(function (k) { var v = all[k] || {}; if (k !== c.uid && yr && v.y && String(v.y).slice(0, 2) !== yr.slice(0, 2)) return; list.push({ uid: k, q: k === c.uid ? Math.max(+v.q || 0, x.q) : +v.q || 0, n: nm[k] && nm[k].n ? String(nm[k].n) : hl[k] && hl[k].n ? String(hl[k].n).slice(0, 20) : "" }); });
        /* the board only carries students with a username, so every place on it is a real name. the student looking at it always counts, named or not */
        list = list.filter(function (v) { return v.n || v.uid === c.uid; });
        list.sort(function (a, b) { return b.q - a.q; });
        /* one student on two devices is two entries under the same username: keep the higher one, so nobody holds two places */
        var seen = {}; list = list.filter(function (v) { var key = String(v.n || "").toLowerCase().trim(); if (!key) return true; if (seen[key]) { if (v.uid === c.uid) seen[key].uid = c.uid; return false; } seen[key] = v; return true; });
        list.forEach(function (v, k) { if (v.uid === c.uid) me = k; });
        cb(list, me);
      });
    }).catch(function () { cb(null); });
  }
  /* the promo top 5: only students who chose to join, under a nickname */
  function wrRank(body, x, full) {
    var box = body.querySelector(".wr-rank"), flag = body.querySelector(".wr-flag"), yr = store.get("sina:program", "") || "";
    if (!window.SinaFB || !SinaFB.on()) { if (box) box.innerHTML = '<p class="wr-say small">The ranking is not available right now.</p>'; return; }
    SinaFB.ready().then(function (c) {
      return c.db.ref("wrapped26").once("value").then(function (sn) {
        var all = sn.val() || {}, mine = all[c.uid] || null, list = Object.keys(all).map(function (k) { var v = all[k]; return { uid: k, n: String(v.n || ""), q: +v.q || 0, y: v.y || "" }; }).filter(function (v) { return !yr || !v.y || v.y.slice(0, 2) === yr.slice(0, 2); });
        if (mine && mine.q < x.q) { c.db.ref("wrapped26/" + c.uid).set({ n: mine.n, q: x.q, y: yr, t: c.fb.database.ServerValue.TIMESTAMP }).catch(function () {}); list.forEach(function (v) { if (v.uid === c.uid) v.q = x.q; }); }
        list.sort(function (a, b) { return b.q - a.q; });
        if (flag && list.length >= 5) { var qs = list.map(function (v) { return v.q; }).sort(function (a, b) { return a - b; }), med = qs[Math.floor(qs.length / 2)]; if (x.q > med) flag.hidden = false; }
        if (!full || !box) return;
        var me = -1; list.forEach(function (v, k) { if (v.uid === c.uid) me = k; });
        if (body._rankCb) body._rankCb(list, me);   /* the collage draws its podium from the same list */
        var h = list.length ? '<div class="wr-tbl">' + list.slice(0, 5).map(function (v, k) { return '<div class="wr-row' + (k === me ? " me" : "") + '" style="--k:' + k + '"><span><i class="wr-n">' + (k + 1) + "</i>" + esc(v.n) + (k === me ? " (you)" : "") + "</span><b>" + wrFmt(v.q) + "</b></div>"; }).join("") +
          (me >= 5 ? '<div class="wr-row me" style="--k:5"><span><i class="wr-n">' + (me + 1) + "</i>" + esc(list[me].n) + " (you)</span><b>" + wrFmt(list[me].q) + "</b></div>" : "") + "</div>" : '<p class="wr-say small">Nobody has joined yet. Be the first.</p>';
        if (me < 0) h += '<label class="wr-nick">Your nickname<input id="wr-nick" maxlength="20" autocomplete="off" value="' + esc(x.nick) + '"></label><button type="button" class="wr-btn" id="wr-join">Add me to the ranking</button><button type="button" class="wr-btn ghost" id="wr-no">Stay off it</button><p class="wr-say small">Only your nickname and question count are shared.</p>';
        else h += '<button type="button" class="wr-btn ghost" id="wr-leave">Take me off the ranking</button>';
        box.innerHTML = h;
        var j = box.querySelector("#wr-join"), no = box.querySelector("#wr-no"), lv = box.querySelector("#wr-leave");
        if (j) j.onclick = function () { var n = (box.querySelector("#wr-nick").value || "").replace(/\s+/g, " ").trim().slice(0, 20); if (n.length < 2) { box.querySelector("#wr-nick").focus(); return; } j.disabled = true; store.set("sina:nick", n); store.set(WR.key + "off", false); c.db.ref("wrapped26/" + c.uid).set({ n: n, q: x.q, y: yr, t: c.fb.database.ServerValue.TIMESTAMP }).then(function () { wrRank(body, x, true); }, function () { j.disabled = false; j.textContent = "Could not join, try again"; }); };
        if (no) no.onclick = function () { box.querySelector(".wr-nick").remove(); j.remove(); no.remove(); };
        if (lv) lv.onclick = function () { store.set(WR.key + "off", true); c.db.ref("wrapped26/" + c.uid).remove().then(function () { wrRank(body, x, true); }); };
      });
    }).catch(function () { if (box && full) box.innerHTML = '<p class="wr-say small">The ranking is not available right now.</p>'; });
  }

  /* ---------- several past papers as one session ---------- */
  var PP_PICK = "sina:ppPick", PP_OPT = "sina:ppOpt";
  function ppPapers() { var ids = store.get(PP_PICK, []); return ids.map(function (id) { return (S.papers || []).filter(function (x) { return x.id === id && x.questions && x.questions.length; })[0]; }).filter(Boolean); }
  function ppOpts() { var o = store.get(PP_OPT, {}) || {}; return { rep: o.rep || "remove", n: o.n || "all", order: o.order || "mix", mode: o.mode || "tutor", timed: o.timed || "timed" }; }
  function ppLabel(x) { return x.title + (x.year && String(x.title).indexOf(x.year) < 0 ? ", " + x.year : ""); }
  function ppBuild(papers, o) {
    var list = [], seen = {}, removed = 0;
    papers.forEach(function (x) {
      x.questions.forEach(function (q) {
        var k = qKey(q);
        if (o.rep === "remove" && seen[k]) { removed++; return; }
        seen[k] = 1;
        var d = {}; for (var f in q) d[f] = q[f];
        d._k = k; d._lid = x.id; d._pp = x.id; d._from = ppLabel(x); d.seen = d._from;
        list.push(d);
      });
    });
    var total = list.length;
    if (o.order === "mix") list = shuffle(list);
    if (o.n !== "all") list = list.slice(0, +o.n);
    return { list: list, total: total, removed: removed };
  }
  /* the tick boxes on past paper lists, and the bar that starts a session */
  function ppWire(root) {
    var pick = store.get(PP_PICK, []).filter(function (id) { return (S.papers || []).some(function (x) { return x.id === id; }); });
    root.querySelectorAll('.lec-list li').forEach(function (li) {
      var a = li.querySelector('a[href^="#/paper/"]'); if (!a || li.querySelector(".pp-chk")) return;
      var id = a.getAttribute("href").slice(8), x = (S.papers || []).filter(function (y) { return y.id === id; })[0];
      if (!x || !x.questions || !x.questions.length) return;
      var lab = document.createElement("label"); lab.className = "pp-chk"; lab.title = "Add to a combined session";
      lab.innerHTML = '<input type="checkbox" value="' + esc(id) + '"' + (pick.indexOf(id) > -1 ? " checked" : "") + ' aria-label="Pick ' + esc(ppLabel(x)) + '"><span class="pp-box" aria-hidden="true"></span>';
      li.classList.add("pp-li"); li.insertBefore(lab, li.firstChild);
    });
    var wrap = root.querySelector(".wrap") || root; if (!root.querySelector(".pp-chk")) return;
    var bar = document.createElement("div"); bar.className = "cb-go-bar ppx-bar"; wrap.appendChild(bar);
    function sync() {
      var ps = ppPapers(), o = ppOpts();
      root.querySelectorAll(".pp-chk input").forEach(function (i) { i.checked = store.get(PP_PICK, []).indexOf(i.value) > -1; i.closest("li").classList.toggle("pp-on", i.checked); });
      root.querySelectorAll("details.sem-fold[data-pp]").forEach(function (d) { var n = d.querySelectorAll(".pp-chk input:checked").length, sn = d.querySelector(".sf-n");
        if (sn) { if (!sn.dataset.base) sn.dataset.base = sn.textContent; sn.textContent = n ? n + " of " + sn.dataset.base : sn.dataset.base; } });
      bar.hidden = !ps.length;
      if (!ps.length) return;
      var b = ppBuild(ps, { rep: o.rep, n: "all", order: "paper" });
      bar.innerHTML = '<span class="cb-sum">' + ps.length + " paper" + (ps.length > 1 ? "s" : "") + " · " + b.total + " questions" + (b.removed ? '<small>' + b.removed + " repeat" + (b.removed > 1 ? "s" : "") + " removed</small>" : "") + '</span><span class="pp-acts"><button type="button" class="btn small pp-clear">Clear</button><a class="btn" href="#/pastmix">Options</a><a class="btn primary" href="#/pastmix/run">Start</a></span>';
      bar.querySelector(".pp-clear").onclick = function () { store.set(PP_PICK, []); sync(); };
    }
    root.addEventListener("change", function (e) {
      var i = e.target.closest && e.target.closest(".pp-chk input"); if (!i) return;
      var ids = store.get(PP_PICK, []).filter(function (x) { return x !== i.value; }); if (i.checked) ids.push(i.value);
      store.set(PP_PICK, ids); sync();
    });
    sync();
  }
  function pastMixView(sub) {
    var ps = ppPapers(), o = ppOpts();
    var head = '<div class="wrap cb"><p class="crumbs"><a href="#/">Home</a> / <a href="#/papers">Past papers</a> / Combined session</p>';
    if (!ps.length) { setView(head + '<h1>Combined session</h1><p>Tick two or more past papers on the <a href="#/papers">Past papers</a> page, then come back here.</p></div>', "Past papers"); return; }
    if (sub === "run") {
      var b = ppBuild(ps, o), el;
      setView(head + '<h1>Past papers</h1><p class="meta">' + ps.length + " paper" + (ps.length > 1 ? "s" : "") + " · " + b.list.length + " question" + (b.list.length > 1 ? "s" : "") + (b.removed ? " · " + b.removed + " repeats removed" : "") + '</p><div id="ppq"></div></div>', "Past papers");
      el = document.getElementById("ppq");
      if (o.mode === "exam") { try { localStorage.removeItem(EXAM_KEY); } catch (e) {} examPanel(el, { id: "pastmix", paper: false, mcqs: b.list, secsPer: o.timed === "timed" ? 60 : 0 }, function () { location.hash = "#/pastmix"; }); }
      else questionsPanel(el, { id: "pastmix", mcqs: b.list });
      return;
    }
    function seg(k, opts, cur) { return '<div class="pq-seg" role="group" data-k="' + k + '">' + opts.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (x[0] === cur) + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
    function draw() {
      ps = ppPapers(); o = ppOpts();
      if (!ps.length) { pastMixView(); return; }
      var all = ppBuild(ps, { rep: o.rep, n: "all", order: "paper" }), go = o.n === "all" ? all.total : Math.min(+o.n, all.total);
      setView(head + '<h1>Combined session</h1>' +
        '<section class="cb-box"><div class="cb-h"><h2>Your papers</h2><a class="pq-link" href="#/papers">Add papers</a></div><ul class="pp-picked">' +
        ps.map(function (x) { return '<li><span>' + esc(ppLabel(x)) + '<small>' + esc((subjectById(x.subject) || {}).name || "") + " · " + x.questions.length + ' questions</small></span><button type="button" class="pp-x" data-id="' + esc(x.id) + '" aria-label="Remove ' + esc(ppLabel(x)) + '">Remove</button></li>'; }).join("") + "</ul></section>" +
        '<section class="cb-box cb-set"><h2>Your session</h2>' +
        '<div class="cb-row"><span class="cb-l">Repeats</span>' + seg("rep", [["remove", "Remove repeats"], ["keep", "Keep every copy"]], o.rep) + "</div>" +
        '<div class="cb-row"><span class="cb-l">Questions</span>' + seg("n", [["all", "All " + all.total], ["20", "20"], ["40", "40"]], o.n) + "</div>" +
        '<div class="cb-row"><span class="cb-l">Order</span>' + seg("order", [["mix", "Shuffled"], ["paper", "Paper by paper"]], o.order) + "</div>" +
        '<div class="cb-row"><span class="cb-l">Mode</span>' + seg("mode", [["tutor", "Tutor: answer after each question"], ["exam", "Exam: answers at the end"]], o.mode) + "</div>" +
        (o.mode === "exam" ? '<div class="cb-row"><span class="cb-l">Timer</span>' + seg("timed", [["timed", "Timed: 1 min a question"], ["untimed", "Untimed"]], o.timed) + "</div>" : "") +
        '<p class="src">' + (o.rep === "remove" ? (all.removed ? all.removed + " questions appear in more than one of these papers. Each shows once, with the papers it came up in." : "None of these papers share a question.") : "Questions that appear in several papers show every time.") + "</p></section>" +
        '<div class="cb-go-bar"><span class="cb-sum">' + go + " question" + (go > 1 ? "s" : "") + " · " + (o.mode === "tutor" ? "Tutor" : "Exam · " + (o.timed === "timed" ? "Timed" : "Untimed")) + '</span><a class="btn primary cb-go" href="#/pastmix/run">Start</a></div></div>', "Past papers");
      document.querySelectorAll(".pq-seg button").forEach(function (bt) { bt.onclick = function () { var oo = ppOpts(); oo[bt.parentNode.dataset.k] = bt.dataset.v; store.set(PP_OPT, oo); draw(); }; });
      document.querySelectorAll(".pp-x").forEach(function (bt) { bt.onclick = function () { store.set(PP_PICK, store.get(PP_PICK, []).filter(function (x) { return x !== bt.dataset.id; })); draw(); }; });
    }
    draw();
  }
  /* results of a combined session: score by paper and the weakest lectures */
  function ppResults(qs, oks, panel, anchor) {
    var byP = {}, orderP = [], byL = {};
    qs.forEach(function (q, n) {
      var ok = !!oks[n], pid = q._pp; if (!pid) return;
      if (!byP[pid]) { byP[pid] = [0, 0]; orderP.push(pid); } byP[pid][1]++; if (ok) byP[pid][0]++;
      var l = (S.paperLec || {})[q._k || qKey(q)]; if (l) { if (!byL[l]) byL[l] = [0, 0]; byL[l][1]++; if (ok) byL[l][0]++; }
    });
    if (!orderP.length) return;
    var row = function (name, r) { var pc = Math.round(r[0] / r[1] * 100); return '<li><span class="cbr-n">' + esc(name) + '</span><span class="cbr-bar"><i style="width:' + pc + '%"></i></span><span class="cbr-s">' + r[0] + " / " + r[1] + "</span></li>"; };
    var weak = Object.keys(byL).filter(function (l) { return byL[l][1] >= 2 && byL[l][0] < byL[l][1]; }).sort(function (a, b) { return byL[a][0] / byL[a][1] - byL[b][0] / byL[b][1]; }).slice(0, 5);
    var box = document.createElement("div"); box.className = "cb-res";
    box.innerHTML = "<h2>By paper</h2><ul>" + orderP.map(function (pid) { var x = (S.papers || []).filter(function (y) { return y.id === pid; })[0]; return row(x ? ppLabel(x) : pid, byP[pid]); }).join("") + "</ul>" +
      (weak.length ? "<h2>Lectures to go back to</h2><ul>" + weak.map(function (l) { return row(lectureTitle(l) || (S.lectures[l] || {}).title || l, byL[l]); }).join("") + "</ul>" : "") +
      '<div class="row"><a class="btn primary" href="#/pastmix">New session</a><a class="btn" href="#/papers">Pick other papers</a></div>';
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling); else panel.appendChild(box);
  }
  document.addEventListener("sina:quizend", function (ev) {
    var d = ev.detail || {}; if (d.lec !== "pastmix" || !d.panel) return;
    [].forEach.call(d.panel.querySelectorAll("p"), function (x) { if (/^Best score on this device/.test(x.textContent)) x.remove(); });
    var ag = d.panel.querySelector("#again");
    ppResults(d.qs || [], (d.qs || []).map(function (q, n) { return !!(d.done[n] && d.done[n].ok); }), d.panel, ag && ag.closest(".row"));
  });
  document.addEventListener("sina:examend", function (ev) {
    var d = ev.detail || {}; if (d.lec !== "pastmix" || !d.panel) return;
    var r = d.panel.querySelector("#xr-wrong"); ppResults(d.qs || [], d.oks || [], d.panel, r && r.closest(".row"));
  });

  function notFound() {
    var lec = /^#\/lecture\//.test(location.hash);
    setView('<div class="wrap"><h1>' + (lec ? "Not built yet" : "Page not found") + '</h1><p>' + (lec ? "This lecture is on the list, but its page is not ready." : "This page does not exist or is not open yet.") + ' <a href="#/">Back to the home page</a>.</p></div>', lec ? "Not ready" : "Not found");
  }

  /* ---------- what's new ---------- */
  document.addEventListener("click", function (e) { var x = e.target.closest && e.target.closest(".cl-x, .cl-go"); if (!x) return; store.set("sina:clIntro", true); if (x.classList.contains("cl-x")) { var b = x.closest(".cl-ban"); if (b) b.remove(); } });
  function updateNewsDot() {
    /* What's new lives in the menu: its dot shows on the menu button */
    if (window.SinaTabs) SinaTabs.sync();
    var d = document.querySelector("#menu-btn .mdot"); if (d) { d.hidden = !newBadge(); document.getElementById("menu-btn").setAttribute("aria-label", newBadge() ? "Open menu, What's new has news" : "Open menu"); }
    var w = document.getElementById("wl-btn"); if (!w) return;   /* Wardle button: shown when this year has a series; dot until today's case is done */
    var on = wlOn(); w.hidden = !on;
    if (on) { var td = wlAll()[wlDay()]; w.querySelector(".ndot").hidden = !wlCase(wlDay()) || !!(td && td.done); }
  }
  /* home: quick access (continue, mistakes, progress, leaderboard) */
  function quickTiles() {
    var last = store.get("sina:last", null), mk = mistakeList().length, st = store.get("sina:stats", {}), seen = 0, ok = 0;
    Object.keys(st).forEach(function (lid) { if (!inProgram(lid)) return; seen += st[lid][0]; ok += st[lid][1]; });
    var ico = {
      go: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
      redo: '<path d="M4 12a8 8 0 1 0 2.4-5.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      prog: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2" opacity=".3"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M7 12.5h2.5l1.5-3 2 6 1.5-3H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
      weak: '<path d="M6.5 7.5v9M17.5 7.5v9M3.5 10v4M20.5 10v4M6.5 12h11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      wl: '<path d="M6 3v6a5 5 0 0 0 10 0V3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M11 14v2a4 4 0 0 0 8 0v-3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="19" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="2.1"/>',
      lb: '<path d="M7 4h10v4a5 5 0 0 1-10 0z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      cards: '<rect x="3.5" y="7.5" width="12.5" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M8 4.5h10.5a2 2 0 0 1 2 2V17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      fr: '<circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><circle cx="16.5" cy="9" r="2.6" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M16 14.2a4.6 4.6 0 0 1 5 4.8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      paper: '<path d="M7 3h7l4 4v14H7z" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M14 3v4h4M10 12h5M10 16h5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      /* a clipboard with a medical cross: the case bank */
      cases: '<rect x="5" y="4.5" width="14" height="16.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M9 4.5V3.5h6v1" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M12 9.5v6M9 12.5h6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>',
      /* a wrapped present: the year in review, to watch again */
      wr: '<rect x="4.5" y="10" width="15" height="10.5" rx="1.8" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M3.5 7h17v3h-17zM12 7v13.5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/><path d="M12 7c-1.2-3.4-5.2-3.2-4.4-.9.5 1.2 2.6 1.1 4.4.9zm0 0c1.2-3.4 5.2-3.2 4.4-.9-.5 1.2-2.6 1.1-4.4.9z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>'
    };
    var t = function (href, k, title, sub, cls) { return '<a class="qtile' + (cls ? " " + cls : "") + '" href="' + href + '"><span class="qt-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ico[k] + '</svg></span><span class="qt-t">' + title + '</span><span class="qt-s">' + sub + "</span></a>"; };
    var h = "";
    /* one-time banner announcing Clinidle; gone once dismissed or once a case has been played */
    if (wlOn() && !store.get("sina:clIntro", false) && !Object.keys(wlAll()).length)
      h += '<div class="cl-ban" role="region" aria-label="New: Clinidle"><div class="cl-txt"><p class="cl-k"><span>New</span> Clinidle</p><p>Test your medical knowledge, one case at a time.</p></div>' +
        '<div class="cl-act"><a class="cl-go" href="#/clinidle">Play today\'s patient</a><button type="button" class="cl-x" aria-label="Dismiss">Not now</button></div></div>';
    h += '<nav class="quick" aria-label="Quick access">';
    /* eight tiles, so they fill 4 columns on a computer and 2 on a phone:
       row 1 study (continue, flashcards or review due, past papers, Clinidle), row 2 practise and track (mistakes, weak spots, progress, leaderboard) */
    var rs = resumeInfo();
    if (rs) h += t("#/resume", "go", "Resume quiz", esc(rs.title) + " · " + rs.n + "/" + rs.qs.length, "qt-go");
    else if (last && last.h) h += t(last.h, "go", "Continue", esc(last.t), "qt-go");
    var due = allDue();
    if (due) h += t("#/review", "cards", "Review due", due + " review" + (due > 1 ? "s" : "") + " for today", "qt-hot");
    else {   /* nothing due yet: point at the cards of whatever they are reading, so the tile is never missing */
      /* flashcards of the lecture being studied, else of the first lecture of the year */
      var hasCards = function (id) { return id && S.lectures[id] && (S.lectures[id].cards || []).length; };
      var lm = last && last.h && /^#\/lecture\/([^/]+)/.exec(last.h), fcId = lm && S.lectures[lm[1]] && inProgram(lm[1]) ? lm[1] : firstLecture();
      /* the lecture being read, or the first of the year, can have no cards of its own: fall back to the first
         one in the year that has some, so the tile is there on the first visit like every other tile */
      if (!hasCards(fcId)) {
        var subs2 = progSubjects().filter(function (x) { return x.groups; });
        for (var si = 0; si < subs2.length && !hasCards(fcId); si++)
          for (var gi = 0; gi < subs2[si].groups.length && !hasCards(fcId); gi++)
            for (var ii = 0; ii < subs2[si].groups[gi].items.length; ii++) { var cid = subs2[si].groups[gi].items[ii].id; if (hasCards(cid)) { fcId = cid; break; } }
      }
      if (hasCards(fcId)) {
        var fcSub = subjectOfLecture(fcId);   /* the lecture alone does not say which subject the cards are from */
        h += t("#/lecture/" + fcId + "/cards", "cards", "Flashcards", (fcSub ? esc(fcSub.name) + " \u00b7 " : "") + esc(lectureTitle(fcId) || S.lectures[fcId].title), "");
      } else h += t("#/review", "cards", "Flashcards", "Spaced repetition, built from the lectures", "");
    }
    var pids = progSubjects().map(function (x) { return x.id; }), pq = (S.papers || []).filter(function (x) { return pids.indexOf(x.subject) > -1 && x.questions && x.questions.length; }).length;
    if (pq) h += t("#/papers", "paper", "Past papers", pq + " paper" + (pq > 1 ? "s" : "") + " as quizzes", "");
    var vbN = (S.vbank || []).filter(function (c) { return inProgram(c.lecs[0]) && !vbOff(c); }).length;
    if (vbN) { var vbD = 0, vbS = store.get("sina:vb", {}); (S.vbank || []).forEach(function (c) { if (vbS[c.id]) vbD++; }); h += t("#/casebank", "cases", "Case bank", vbD ? vbD + " of " + vbN + " cases done" : vbN + " clinical cases", ""); }
    if (wlOn()) { var wd = wlDay(), wS = wlAll()[wd], wNew = !!wlCase(wd); h += t("#/clinidle", "wl", wNew ? "Clinidle #" + wd : "Clinidle", !wNew ? "Replay past patients" : wS && wS.done ? "Done today · " + fmtPts(wS.score) + " / " + wlCase(wd).stages.length : "Today's patient", wNew && !(wS && wS.done) ? "qt-hot" : ""); }
    /* every tile shows from the first visit, empty or not: a student who has never seen "Weak spots" does not
       know it exists, and hiding it until they have answered six questions is how a useful page stays unfound.
       What changes with use is the line underneath: what it says now, or what it is for. */
    h += t("#/mistakes", "redo", "Redo my mistakes", mk ? mk + " question" + (mk > 1 ? "s" : "") + " to redo" : "Questions you got wrong come back here", mk ? "qt-hot" : "");
    h += t("#/weak", "weak", "Weak spots", seen >= 6 ? "Quiz your 5 weakest lectures" : "Finds the lectures you score lowest on", "");
    h += t("#/progress", "prog", "My progress", seen ? Math.round(ok / seen * 100) + "% accuracy · " + seen + " answered" : "Accuracy, streak and flashcard heatmap");
    if (window.SinaFriends && SinaFriends.on()) {
      var fs = SinaFriends.summary ? SinaFriends.summary() : { req: 0, n: 0 };
      if (fs.req) h += t("#/friends", "fr", "Friends", fs.req + " friend request" + (fs.req > 1 ? "s" : ""), "qt-hot");
      else h += t("#/friends", "fr", "Friends", fs.n ? fs.n + " friend" + (fs.n > 1 ? "s" : "") + " \u00b7 duels and leagues" : "Add classmates, duel, league table", "");
    }
    /* Sina Wrapped: once the present has been opened the invitation card stops coming, so this tile is the way back to it until the Wrapped period ends */
    if (wrShown() && store.get(WR.key + "open", false)) h += t("#/wrapped", "wr", "Sina Wrapped", "Watch your 2026 again", "qt-wr");
    return h + "</nav>";
  }
  function newBadge() {
    var u0 = S.updates && S.updates[0]; var latest = u0 ? (u0.id || u0.date) : null;
    return latest ? store.get("sina:seenUpdate", null) !== latest : false;
  }
  function updatesView() {
    var list = S.updates || [];
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / What\'s new</p><h1>What\'s new</h1>' +
      (S.updated ? '<p class="meta">Last updated ' + esc(S.updated) + ".</p>" : "");
    if (!list.length) html += "<p>No updates recorded yet.</p>";
    list.forEach(function (u, i) {
      html += '<div class="upd' + (i === 0 ? " latest" : "") + '"><h2>' + esc(u.date) + "</h2><ul>" +
        u.items.map(function (x) {
          if (typeof x === "string") return "<li>" + esc(x) + "</li>";
          var t = esc(x.t), w = x.confetti ? esc(x.confetti) : "";
          /* { t, link: { text, href } }: the words in text become a link inside the line, in the accent colour */
          if (x.link && x.link.text && /^#\//.test(x.link.href || "")) {
            /* the link words are found whatever their capitals; if they are not in the line, the link goes at its end */
            var lt = esc(x.link.text), at = t.toLowerCase().indexOf(lt.toLowerCase()), a = function (s) { return '<a class="upd-link" href="' + esc(x.link.href) + '">' + s + "</a>"; };
            return "<li>" + (at >= 0 ? t.slice(0, at) + a(t.slice(at, at + lt.length)) + t.slice(at + lt.length) : t + " " + a(lt)) + "</li>";
          }
          if (!w) return "<li>" + t + "</li>";   /* only the confetti line is bold */
          if (t.indexOf(w) >= 0) t = t.replace(w, '<button type="button" class="upd-pop">' + w + "</button>");
          return '<li class="upd-cheer">' + t + "</li>";
        }).join("") + "</ul></div>";
    });
    html += '<p class="src">If the site looks out of date on your device, close the tab and open it again.</p>';
    setView(html + "</div>", "What's new");
    if (list[0]) store.set("sina:seenUpdate", list[0].date);
    document.querySelectorAll(".upd-pop").forEach(function (b) { b.addEventListener("click", function () { confetti(b); }); });
  }

  /* a burst of confetti from an element; a short, small burst when reduced motion is on */
  function confetti(el) {
    var r = el.getBoundingClientRect(), reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var c = document.createElement("canvas"), dpr = window.devicePixelRatio || 1, W = innerWidth, H = innerHeight;
    c.className = "confetti"; c.width = W * dpr; c.height = H * dpr; document.body.appendChild(c);
    var g = c.getContext("2d"); g.scale(dpr, dpr);
    var cols = ["#e0453a", "#f2b632", "#2f9e6e", "#2f6fd6", "#9b59d0", "#ff7aa8"], n = reduce ? 30 : 140, ps = [];
    var x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1, v = 6 + Math.random() * 9;
      ps.push({ x: x0, y: y0, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 5 + Math.random() * 5, h: 3 + Math.random() * 4,
        r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[i % cols.length] });
    }
    var t0 = performance.now(), life = reduce ? 900 : 2600;
    (function step(now) {
      var k = now - t0; g.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - k / life);
        g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); g.restore();
      });
      if (k < life) requestAnimationFrame(step); else c.remove();
    })(t0);
  }

  /* ---------- welcome screen ---------- */
  function showWelcome() {
    var w = document.getElementById("welcome");
    if (!w) return;
    /* returning visitors who already picked a year: the intro still plays, but no year choice; the year is remembered (change it from the year button in the header) */
    var returning = !!(store.get("sina:program", null) && store.get("sina:welcomed", null));
    /* the intro plays once, on the first visit to Home: returning students and shared links go straight in */
    var deep = location.hash && !/^#\/?$/.test(location.hash);
    if (returning || deep) { w.remove(); return; }
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var box = w.querySelector(".wbox"), h1 = box.querySelector("h1");
    /* First Beat: one ECG sweep that ends at the wordmark, then its dot beats once (about 1.2 s). Taps work from the start. */
    h1.outerHTML = '<svg class="w-beat" viewBox="0 0 230 95" aria-hidden="true"><path pathLength="1" d="M8 52H70l12-15 10 26 15-49 13 62 12-24h85"/></svg>' +
      '<p class="w-brand" aria-label="Sina">Sina<span class="dot">.</span></p><h1 class="w-title">Where future doctors study.</h1>';
    var eb = box.querySelector(".weyebrow"), tt = box.querySelector(".w-title"); if (eb && tt) tt.after(eb);
    w.hidden = false; w.classList.add("intro", "beat");
    if (reduce) w.classList.add("skip");
    document.body.classList.add("noscroll");
    setTimeout(function () { w.classList.add("ready"); }, reduce ? 0 : 1100);
    var btn = w.querySelector("#enter");
    function leave() {
      store.set("sina:welcomed", true); store.set("sina:yearAsked", "1");
      w.classList.add("leaving");
      document.body.classList.remove("noscroll");
      setTimeout(wrInvite, 2200);
      setTimeout(function () { w.remove(); try { document.dispatchEvent(new CustomEvent("sina:entered")); } catch (e) {} }, 260);   /* js/tour.js starts the first-visit tour on this */
    }
    /* after the animation: pick the year (the current one is marked) to enter */
    if (returning) {
      btn.outerHTML = '<p class="w-tap">tap anywhere to enter</p>';
      w.addEventListener("click", function () { if (w.classList.contains("ready")) leave(); });
      document.addEventListener("keydown", function k2(e) { if (!document.body.contains(w)) { document.removeEventListener("keydown", k2); return; } if (w.classList.contains("ready") && (e.key === "Enter" || e.key === " " || e.key === "Escape")) { e.preventDefault(); leave(); } });
    } else if (PROGS.length > 1) {
      var last = store.get("sina:program", null);
      btn.outerHTML = '<p class="w-pick">Choose your year</p><div class="w-years">' + PROGS.map(function (p) {
        var n = S.subjects.filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === p.id && x.groups; }).length;
        return '<button type="button" class="w-year' + (p.id === last ? " on" : "") + '" data-year="' + p.id + '"><span class="yc-name">' + esc(progName(p.id)) + '</span><span class="yc-meta">' + (p.id === last ? "Last used · " : "") + esc(n ? T("welcome.ready", { n: n }) : T("settings.soon")) + "</span></button>";
      }).join("") + "</div>";
      w.querySelectorAll("[data-year]").forEach(function (b) {
        b.addEventListener("click", function (e) { e.stopPropagation(); leave(); setProgram(b.dataset.year, true); });
      });
      var cur = w.querySelector(".w-year.on") || w.querySelector(".w-year"); if (cur) cur.focus({ preventScroll: true });
    } else {
      btn.focus({ preventScroll: true });
      btn.addEventListener("click", leave);
    }
  }
  showWelcome();

  applyLayout();

  /* sticky tabs sit right under the header, whatever its height */
  var hdrEl = document.querySelector(".site-header");
  function setHdr() { if (hdrEl) document.documentElement.style.setProperty("--hdr", (hdrEl.offsetHeight + (parseFloat(getComputedStyle(hdrEl).top) || 0)) + "px"); }
  setHdr(); window.addEventListener("resize", setHdr);
  /* the header can change height without a resize (fonts loading, buttons added, the year label changing): keep the tabs right under it */
  if (hdrEl && window.ResizeObserver) new ResizeObserver(setHdr).observe(hdrEl);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHdr);

  /* ---------- back to top (long pages) ---------- */
  var toTop = document.createElement("button");
  toTop.className = "to-top"; toTop.type = "button"; toTop.setAttribute("aria-label", "Back to top"); toTop.hidden = true;
  toTop.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(toTop);
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  window.addEventListener("scroll", function () { toTop.hidden = window.scrollY < 900; }, { passive: true });

  /* ---------- router ---------- */
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.remove("no-anim"); }); });

  /* ---------- visitor statistics (GoatCounter) ---------- */
  var gcLast = "", gcQueue = [];
  function gcSend(item) {
    if (window.goatcounter && typeof window.goatcounter.count === "function") { try { window.goatcounter.count(item); } catch (e) {} return true; }
    return false;
  }
  function gcFlush(tries) {
    while (gcQueue.length && gcSend(gcQueue[0])) gcQueue.shift();
    if (gcQueue.length && tries < 40) setTimeout(function () { gcFlush(tries + 1); }, 250);
  }
  function track(path, title, isEvent) {
    var item = { path: path, title: title || path, event: !!isEvent };
    gcQueue.push(item); gcFlush(0);
  }
  /* ---------- usage events: which actions people use (one count per action, no personal data) ---------- */
  var evSeen = {};
  window.addEventListener("hashchange", function () { evSeen = {}; });
  function ev(name, extra, once) {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean), where = parts[0] === "subject" && parts[3] ? parts[3] : parts[0] === "lecture" && parts[1] ? parts[1] : parts[0] === "subject" || parts[0] === "paper" || parts[0] === "practice" ? parts.slice(0, 2).join("-") : (parts[0] || "home");
    /* the page goes in the path itself (GoatCounter merges hits by path and keeps one title), so the usage sheet can split each action by lecture */
    var path = "/event/" + name + (extra ? "/" + extra : "") + "@" + where;
    if (once && evSeen[path]) return; evSeen[path] = 1;
    track(path, name.replace(/-/g, " ") + (extra ? ": " + extra : "") + " · " + where + " | " + progName(), true);
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("a, button, summary"); if (!el) return;
    var id = el.id, m;
    try {
      if (id === "qstart") ev("quiz-start");
      else if (id === "xgo") ev("exam-start");
      else if (id === "xsub") ev("exam-submit");
      else if (id === "wk-go") ev("weak-quiz");
      else if (id === "mk-all" || el.classList.contains("mk-row")) ev("redo-mistakes");
      else if (id === "rv-go") ev("review-start");
      else if (id === "fcshow" || el.closest(".fcard")) ev("flashcards", "", true);
      else if (id === "rep") ev("report-open");
      else if (id === "rd-send") ev("report-sent");
      else if (el.hasAttribute("data-pdf")) ev("pdf-download");
      else if (el.tagName === "SUMMARY" && el.parentNode.classList.contains("slide-ref")) ev("slide-explain", "", true);
      else if (el.classList.contains("qx-sl") && el.getAttribute("aria-expanded") !== "true") ev("slide-explain", "quiz");   /* the slides button under a quiz answer (it replaced the summary line on 29 Dec), counted each time it opens */
      else if (el.dataset && el.dataset.mode) ev("anking-mode", el.dataset.mode === "c" ? "flashcards" : "questions");
      else if (el.dataset && el.dataset.themeChoice) ev("theme", el.dataset.themeChoice);
      else if (el.classList.contains("qtile")) ev("home-tile", (el.getAttribute("href") || "").replace(/^#\/?/, "").split("/")[0] || "continue");
      else if (el.closest("#search-results")) ev("search-open");
      else if (el.tagName === "A" && /^https?:/.test(el.getAttribute("href") || "") && (m = el.hostname) && m !== location.hostname) ev("out", m.replace(/^www\./, ""));
    } catch (err) {}
  }, true);
  function trackView() {
    var path = "/" + location.hash.replace(/^#\/?/, "");
    if (path === gcLast) return;
    gcLast = path;
    var parts = path.split("/").filter(Boolean), title = "Home";
    if (parts[0] === "lecture" && S.lectures[parts[1]]) title = S.lectures[parts[1]].title + (parts[2] ? " (" + parts[2] + ")" : "");
    else if (parts[0] === "subject") { var sb = subjectById(parts[1]); title = sb ? sb.name : path; }
    else if (parts.length) title = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
    track(path, title + " | " + progName(), false);
  }


  /* ---------- study tracking: per-lecture accuracy, mistakes to redo, active days (all on this device) ---------- */
  function toast(msg, ms) {
    var t = document.getElementById("toast") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "toast", className: "toast", role: "status" }));
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, ms || 2800);
  }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  /* the anonymous stats ask whether a question was ever answered before, on any of the student's devices (the history syncs with the account).
     The history is stamped with today before the stats see the answer, so the earlier value is kept here for them. */
  window.SinaPrevAsked = window.SinaPrevAsked || {};
  function prevAsk(k, v) { window.SinaPrevAsked[k] = v === undefined ? null : v; }
  function trackAnswer(q, src, ok) {
    if (/^mix:[^:+]+:smart$/.test(src)) return; /* Smart MCQ beta sessions keep their own local history: never touch synced progress */
    var k = q._k || qKey(q), lid = q._lid || src;
    if (q.case && q.case.v) { var vb = store.get("sina:vb", {}), e0 = vb[q.case.id]; vb[q.case.id] = e0 ? [e0[0], ok ? 1 : 0, e0[2] + 1, q._vl] : [ok ? 1 : 0, ok ? 1 : 0, 1, q._vl]; store.set("sina:vb", vb); lid = "";
      var asked0 = store.get("sina:asked", {}); prevAsk(k, asked0[k]); asked0[k] = dayNo(); store.set("sina:asked", asked0); return; }
    var asked = store.get("sina:asked", {}); prevAsk(k, asked[k]); asked[k] = dayNo(); store.set("sina:asked", asked);
    if (!lid || /^mix:|^mistakes/.test(lid)) return;
    var st = store.get("sina:stats", {}), e = st[lid] || (st[lid] = [0, 0]); e[0]++; if (ok) e[1]++; store.set("sina:stats", st);
    var mk = store.get("sina:mistakes", {}); if (ok) delete mk[k]; else mk[k] = { l: lid, t: Date.now() }; store.set("sina:mistakes", mk);
    /* spaced repetition: a missed question comes back tomorrow, then after 3, 7, 16 and 35 days each time it is answered right */
    var sr = store.get("sina:srs", {}), INT = [1, 3, 7, 16, 35];
    if (!ok) sr[k] = [0, dayNo() + 1, lid];
    else if (sr[k]) { var bx = sr[k][0] + 1; if (bx >= INT.length) delete sr[k]; else sr[k] = [bx, dayNo() + INT[bx], lid]; }
    store.set("sina:srs", sr);
    if (ok) { var rt = store.get("sina:right", {}); if (!rt[k]) { rt[k] = lid; store.set("sina:right", rt); } }
    var days = store.get("sina:days", []), d = today(); if (days[days.length - 1] !== d) { days.push(d); store.set("sina:days", days.slice(-120)); }
  }
  var QIDX = null;
  function qIndex() {
    if (QIDX) return QIDX;
    QIDX = {};
    Object.keys(S.lectures).forEach(function (lid) { var L = S.lectures[lid], fig = L.visual && L.visual.figure; (L.mcqs || []).forEach(function (q) { if (q.target && !fig && !photoFor(lid, q.target)) return; QIDX[qKey(q)] = { q: q, lid: lid, fig: fig }; }); });
    (S.papers || []).forEach(function (p) { (p.questions || []).forEach(function (q) { QIDX[qKey(q)] = { q: q, lid: p.id }; }); });
    return QIDX;
  }
  function srcTitle(lid) { if (S.lectures[lid]) return lectureTitle(lid) || S.lectures[lid].title || lid; var p = (S.papers || []).filter(function (x) { return x.id === lid; })[0]; return p ? p.title + (p.year ? " (" + p.year + ")" : "") : lid; }
  function srcSubject(lid) { if (S.lectures[lid]) return S.lectures[lid].subject; var p = (S.papers || []).filter(function (x) { return x.id === lid; })[0]; return p ? p.subject : ""; }
  function inProgram(lid) { var sb = subjectById(srcSubject(lid)); return sb && (sb.program || S.DEFAULT_PROGRAM) === PROG; }
  function mistakeList() {
    var mk = store.get("sina:mistakes", {}), idx = qIndex(), out = [];
    Object.keys(mk).forEach(function (k) { var e = idx[k]; if (e && inProgram(e.lid)) out.push({ k: k, e: e }); });
    return out;
  }
  /* ---------- add Sina to the home screen ---------- */
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; var b = document.getElementById("inst-now"); if (b) b.hidden = false; });
  function installView() {
    var ua = navigator.userAgent, ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), droid = /Android/.test(ua);
    var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
    var share = '<svg class="inst-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
    var dots = '<svg class="inst-ico" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-label="Menu"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
    var iosSteps = '<ol class="inst-steps">' +
      '<li>Open <b>sina-med.github.io</b> in <b>Safari</b>.</li>' +
      '<li>Tap the <b>Share</b> button ' + share + ' (bottom of the screen on iPhone, top right on iPad, next to the address).</li>' +
      '<li>Scroll down and tap <b>Add to Home Screen</b>. If you don’t see it, tap <b>Edit Actions</b> at the bottom and add it.</li>' +
      '<li>Keep the name <b>Sina</b> and tap <b>Add</b>.</li>' +
      '<li>Open Sina from the new icon. It opens full screen, like an app.</li></ol>' +
      '<p class="meta">On iPhone and iPad the icon keeps its own saved progress, separate from Safari. Add it once and keep using the icon.</p>';
    var droidSteps = '<ol class="inst-steps">' +
      '<li>Open <b>sina-med.github.io</b> in <b>Chrome</b>.</li>' +
      '<li>Tap the menu ' + dots + ' at the top right.</li>' +
      '<li>Tap <b>Add to Home screen</b> (on some phones it says <b>Install app</b>).</li>' +
      '<li>Tap <b>Install</b> or <b>Add</b>, then confirm.</li>' +
      '<li>Open Sina from the new icon on your home screen.</li></ol>' +
      '<p class="meta">Samsung Internet: tap the menu ≡ at the bottom, then <b>Add page to</b> → <b>Home screen</b>.</p>';
    var html = '<div class="wrap inst"><p class="crumbs"><a href="#/">Home</a> / Add to home screen</p><h1>Add Sina to your home screen</h1>' +
      '<p class="meta">Sina then opens like an app, full screen, and works offline once loaded.</p>' +
      (standalone ? '<p class="inst-ok">You’re already using Sina from your home screen.</p>' : "") +
      '<button class="btn primary" id="inst-now"' + (installEvt ? "" : " hidden") + '>Install Sina</button>' +
      '<div class="inst-tabs" role="tablist"><button role="tab" data-os="ios">iPhone &amp; iPad</button><button role="tab" data-os="android">Android</button></div>' +
      '<section class="inst-pane" data-os="ios">' + iosSteps + '</section><section class="inst-pane" data-os="android">' + droidSteps + '</section>' + '</div>';
    setView(html, "Add to home screen");
    function pick(os) {
      document.querySelectorAll(".inst-tabs button").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.os === os)); });
      document.querySelectorAll(".inst-pane").forEach(function (p) { p.hidden = p.dataset.os !== os; });
    }
    document.querySelectorAll(".inst-tabs button").forEach(function (b) { b.addEventListener("click", function () { pick(b.dataset.os); }); });
    pick(droid ? "android" : "ios");
    var ib = document.getElementById("inst-now");
    ib.addEventListener("click", function () { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.then(function () { installEvt = null; ib.hidden = true; }); });
  }

  /* ---------- spaced repetition: reviews due today ---------- */
  function dueList(day) {
    var sr = store.get("sina:srs", {}), idx = qIndex(), d = day == null ? dayNo() : day, out = [];
    Object.keys(sr).forEach(function (k) { var e = idx[k]; if (e && sr[k][1] <= d && inProgram(e.lid)) out.push({ k: k, e: e, box: sr[k][0] }); });
    return out;
  }
  function fcDueHTML() {
    var a = akDue(), sr = store.get("sina:fcsrs", {}), d = dayNo(), by = {};
    for (var k in sr) if (sr[k][0] <= d && fcLive(k) && !fcOff(k)) { var lid = k.split("|")[0]; if (inProgram(lid)) by[lid] = (by[lid] || 0) + 1; }
    var ls = Object.keys(by);
    if (!a && !ls.length) return "";
    return '<h2 class="rev-h">Flashcards due</h2><ul class="lec-list fc-due-list">' + (a ? '<li><a href="#/anking/review"><span>AnKing Step 1</span><span class="qn">' + a + "</span></a></li>" : "") +
      ls.map(function (lid) { return '<li><a href="#/lecture/' + lid + '/cards"><span>' + esc(lectureTitle(lid) || (S.lectures[lid] && S.lectures[lid].title) || lid) + '</span><span class="qn">' + by[lid] + "</span></a></li>"; }).join("") + "</ul>";
  }
  /* Flashcards: every deck on the site, the way Anki's browser works. Search over subject and lecture names,
     year and semester filters, and a switch per lecture. Studying still happens on the lecture's own page. */
  var FCB = { q: "", prog: "", sem: "" };
  function fcAllSubjects() { return (S.subjects || []).filter(function (x) { return x.groups; }); }
  function cardsView(lid) {
    if (lid) return cardsLectureView(lid);
    if (!FCB.prog) FCB.prog = PROG;
    var progs = [];
    fcAllSubjects().forEach(function (x) { var p = x.program || S.DEFAULT_PROGRAM; if (progs.indexOf(p) < 0) progs.push(p); });
    progs.sort();
    var mine = fcAllSubjects().filter(function (x) { return (x.program || S.DEFAULT_PROGRAM) === FCB.prog; });
    /* the other year's packs are not fetched at boot, so its lectures are title-only stubs with no cards.
       Ask for them once, then draw again; until they arrive the page says so rather than showing an empty year. */
    var waitIds = mine.map(function (x) { return x.id; }).filter(function (id) { return !(S.loadedSubjects || {})[id]; });
    if (waitIds.length && S.loadSubjects && !FCB.waiting) {
      FCB.waiting = FCB.prog;
      S.loadSubjects(waitIds).then(function () { FCB.waiting = ""; if ((location.hash || "").indexOf("#/cards") === 0) cardsView(); })
        .catch(function () { FCB.waiting = ""; });
    }
    var loading = waitIds.length && FCB.waiting === FCB.prog;
    var sems = []; mine.forEach(function (x) { if (sems.indexOf(x.semester) < 0) sems.push(x.semester); }); sems.sort();
    if (FCB.sem && sems.indexOf(FCB.sem) < 0) FCB.sem = "";
    var q = FCB.q.trim().toLowerCase();
    var secs = "", nLec = 0, nCard = 0, nSend = 0, shown = [];
    /* cards due today, per lecture, so a student can start the day's reviews from here */
    var dueBy = {}, srD = store.get("sina:fcsrs", {}), dNow = dayNo();
    for (var dk in srD) if (srD[dk][0] <= dNow && fcLive(dk) && !fcOff(dk)) { var dl = dk.split("|")[0]; dueBy[dl] = (dueBy[dl] || 0) + 1; }
    mine.forEach(function (sub) {
      if (FCB.sem && sub.semester !== FCB.sem) return;
      var subHit = sub.name && sub.name.toLowerCase().indexOf(q) > -1;
      var rows = "";
      sub.groups.forEach(function (g) {
        (g.items || []).forEach(function (it) {
          var L = S.lectures[it.id]; if (!L) return;
          var title = lectureTitle(it.id) || L.title || it.id;
          if (q && !subHit && title.toLowerCase().indexOf(q) < 0) return;
          var n = fcCardsOf(it.id).length; if (!n) return;
          var off = fcOffCount(it.id), allOff = off >= n;
          nLec++; nCard += n - off;
          var m0 = fcOffMap(), send = fcCardsOf(it.id).filter(function (c) {
            /* picture cards are drawn by the site itself, so they cannot travel inside an .apkg */
            return !m0[it.id + "|" + c.id] && (c.type === "text" || c.type === "cloze");
          });
          if (send.length) { shown.push({ name: lectureTitle(it.id) || L.title || it.id, key: it.id, cards: send }); nSend += send.length; }
          rows += '<li class="fcb-row' + (allOff ? " off" : "") + '"><a href="#/cards/' + it.id + '"><span class="fcb-t">' + esc(title) + '</span>' +
            '<span class="fcb-n">' + (off ? (n - off) + " of " + n : n) + " card" + (n === 1 ? "" : "s") + (dueBy[it.id] ? ' · <b class="fcb-due">' + dueBy[it.id] + " due</b>" : "") + "</span></a>" +
            '<button type="button" class="pp-tg fcb-sw' + (allOff ? "" : " on") + '" role="switch" aria-checked="' + (!allOff) + '" data-lec="' + it.id + '" aria-label="Use these cards"></button></li>';
        });
      });
      if (rows) secs += '<section class="fcb-sub"><h2>' + esc(sub.name || sub.id) + ' <span class="prog-tag">' + esc(sub.semester || "") + "</span></h2><ul class=\"fcb-list\">" + rows + "</ul></section>";
    });
    var chips = function (name, cur, opts) {
      return '<div class="chips" role="group" aria-label="' + name + '">' + opts.map(function (o) {
        return '<button data-fc' + name + '="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + esc(o[1]) + "</button>";
      }).join("") + "</div>";
    };
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Flashcards</p><h1>Flashcards</h1>' +
      '<p class="meta">Every deck on the site. Open a lecture to study it, or switch one off to keep it out of your reviews.</p>' +
      (function () { var ids = Object.keys(dueBy).filter(function (l) { return inProgram(l); }), tot = ids.reduce(function (a, l) { return a + dueBy[l]; }, 0);
        if (!tot) return "";
        ids.sort(function (a, b) { return dueBy[b] - dueBy[a]; });
        return '<section class="fcb-today"><div><b>' + tot + " card" + (tot > 1 ? "s" : "") + " due today</b> in " + ids.length + " lecture" + (ids.length > 1 ? "s" : "") + '</div><a class="btn primary" href="#/lecture/' + ids[0] + '/cards">Review due cards</a>' +
          (ids.length > 1 ? '<ul class="fcb-today-list">' + ids.slice(0, 8).map(function (l) { return '<li><a href="#/lecture/' + l + '/cards">' + esc(lectureTitle(l) || l) + "</a> <span>" + dueBy[l] + "</span></li>"; }).join("") + "</ul>" : "") + "</section>"; })() +
      '<div class="fcb-tools"><label class="fcb-find"><span class="sr-only">Search lectures and subjects</span>' +
      '<input id="fcb-q" type="search" placeholder="Search a lecture or subject" autocomplete="off" value="' + esc(FCB.q) + '"></label>' +
      chips("prog", FCB.prog, progs.map(function (p2) { return [p2, progName(p2)]; })) +
      (sems.length > 1 ? '<span class="fcb-sep" aria-hidden="true"></span>' + chips("sem", FCB.sem, [["", "All"]].concat(sems.map(function (x) { return [x, x]; }))) : "") + "</div>" +
      '<p class="meta fcb-count">' + (nLec ? nLec + " lecture" + (nLec === 1 ? "" : "s") + " · " + nCard + " card" + (nCard === 1 ? "" : "s") + " in use" : "") + "</p>" +
      (nSend ? '<div class="row fcb-dl"><button type="button" class="btn" id="fcb-anki">Download ' + nSend + " card" + (nSend === 1 ? "" : "s") + ' for Anki</button><span class="meta" id="fcb-st" aria-live="polite"></span></div>' : "") +
      (secs || '<p class="empty-note">' + (loading ? "Loading this year's cards\u2026" : "No lecture matches that.") + "</p>") + "</div>";
    setView(html, "Flashcards");
    var qi = document.getElementById("fcb-q");
    if (qi) {
      qi.oninput = function () { FCB.q = qi.value; var at = qi.selectionStart; cardsView(); var n = document.getElementById("fcb-q"); if (n) { n.focus(); try { n.setSelectionRange(at, at); } catch (e) {} } };
    }
    var v = document.querySelector("main");
    v.querySelectorAll("[data-fcprog]").forEach(function (btn) { btn.onclick = function () { FCB.prog = btn.getAttribute("data-fcprog"); FCB.sem = ""; cardsView(); }; });
    v.querySelectorAll("[data-fcsem]").forEach(function (btn) { btn.onclick = function () { FCB.sem = btn.getAttribute("data-fcsem"); cardsView(); }; });
    v.querySelectorAll(".fcb-sw").forEach(function (sw) {
      sw.onclick = function () { var id = sw.getAttribute("data-lec"); fcSetLecture(id, !fcLecOff(id)); cardsView(); };
    });
    var dl = document.getElementById("fcb-anki"), st = document.getElementById("fcb-st");
    if (dl) dl.onclick = function () {
      dl.disabled = true; st.textContent = "Preparing the deck\u2026";
      loadApkg().then(function () {
        return window.SinaApkg.build("Sina::Flashcards", shown, function (t) { st.textContent = t; });
      }).then(function (blob) {
        var a = document.createElement("a"), url = URL.createObjectURL(blob);
        a.href = url; a.download = "Sina - Flashcards.apkg"; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
        st.textContent = "Done. Open the file with Anki to import it."; dl.disabled = false; ev("anki-download", "browse");
      }).catch(function () { st.textContent = "That did not work. Try a smaller set \u2014 one subject or one semester."; dl.disabled = false; });
    };
  }
  /* one lecture's cards, listed, each with its own switch */
  function cardsLectureView(lid) {
    var L = S.lectures[lid];
    if (!L || !L.cards) { setView('<div class="wrap"><p class="crumbs"><a href="#/cards">Flashcards</a></p><p class="empty-note">That lecture has no cards.</p></div>', "Flashcards"); return; }
    var cs = fcCardsOf(lid), m = fcOffMap(), title = lectureTitle(lid) || L.title || lid;
    var rows = cs.map(function (c, i) {
      var off = !!m[lid + "|" + c.id];
      var face = cardPlain(c.q || c.front || c.text || "").replace(/\{\{c\d+::(.*?)(?:::.*?)?\}\}/g, "[$1]").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
      return '<li class="fcc-row' + (off ? " off" : "") + '"><span class="fcc-i">' + (i + 1) + '</span><span class="fcc-q">' + esc(face || "(picture card)") + "</span>" +
        '<button type="button" class="pp-tg fcc-sw' + (off ? "" : " on") + '" role="switch" aria-checked="' + (!off) + '" data-card="' + esc(c.id) + '" aria-label="Use this card"></button></li>';
    }).join("");
    var nOff = fcOffCount(lid), allOff = fcLecOff(lid);   /* the button follows the action it performs, not whether any card is off */
    setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/cards">Flashcards</a> / ' + esc(title) + "</p>" +
      "<h1>" + esc(title) + "</h1><p class=\"meta\">" + (cs.length - nOff) + " of " + cs.length + " card" + (cs.length === 1 ? "" : "s") + " in use. Switching one off keeps it out of your reviews and the warm-up; nothing is deleted.</p>" +
      '<div class="row" style="margin:.2rem 0 1rem"><a class="btn primary" href="#/lecture/' + lid + '/cards">Study these</a>' +
      '<button type="button" class="btn" id="fcc-all">' + (allOff ? "Turn all on" : "Turn all off") + "</button></div>" +
      '<ul class="fcc-list">' + rows + "</ul></div>", title + " flashcards");
    var v = document.querySelector("main");
    var all = document.getElementById("fcc-all");
    if (all) all.onclick = function () { fcSetLecture(lid, !fcLecOff(lid)); cardsLectureView(lid); };
    v.querySelectorAll(".fcc-sw").forEach(function (sw) {
      sw.onclick = function () { var cid = sw.getAttribute("data-card"); fcSetCard(lid, cid, sw.getAttribute("aria-checked") === "true"); cardsLectureView(lid); };
    });
  }
  function reviewView() {
    var list = dueList(), sr = store.get("sina:srs", {}), later = Object.keys(sr).length - list.length, fch = fcDueHTML();
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Review</p><h1>Review due today</h1>' +
      '<p class="meta">Questions you missed come back after 1 day, then 3, 7, 16 and 35 days each time you get them right. Miss one again and it starts over.</p>';
    if (!list.length) { setView(html + fch + (fch ? '<h2 class="rev-h">Questions due</h2>' : "") + '<p class="empty-note">' + (fch ? "No questions due today." : "Nothing due today.") + (later > 0 ? " " + later + " question" + (later > 1 ? "s are" : " is") + " scheduled for later days." : " Questions you miss will be scheduled here.") + '</p><p><a class="btn" href="#/reminders">Set a daily reminder</a></p></div>', "Review"); return; }
    html += fch + (fch ? '<h2 class="rev-h">Questions due</h2>' : "") + '<div class="row" style="margin:.4rem 0 1rem"><button class="btn primary" id="rv-go">Review ' + list.length + " question" + (list.length > 1 ? "s" : "") + '</button><a class="btn" href="#/reminders">Reminders</a></div><div id="rvq"></div></div>';
    setView(html, "Review");
    document.getElementById("rv-go").onclick = function () {
      var pool = shuffle(list).map(function (m) { var c = shuffleQ(m.e.q), d = {}; for (var k in c) d[k] = c[k]; d._k = m.k; d._lid = m.e.lid; d._fig = m.e.fig; d._from = srcTitle(m.e.lid); return d; });
      this.parentNode.hidden = true;
      questionsPanel(document.getElementById("rvq"), { id: "mistakes-review", mcqs: pool });
    };
  }

  /* ---------- study reminders (Web Push) ---------- */
  function b64u(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); var r = atob(s + "===".slice((s.length + 3) % 4)), a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function pushOK() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function standalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone; }
  /* the next dated midterm of this year, so the reminder can say "Physiology midterm in 3 days".
     It rides inside the subscription JSON (the Push tab keeps that column whole; the push service ignores extra keys). */
  function remindMid() {
    var t = today(), m = (typeof progMidterms === "function" ? progMidterms() : []).filter(function (x) { return x.date && x.date >= t; })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; })[0];
    return m ? { mid: /midterm/i.test(m.title) ? m.title : m.title + " midterm", md: m.date } : null;
  }
  function remindPost(r, sub) {
    var x = remindMid(); if (x) sub.sina = x; else delete sub.sina;
    return fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "sub", sub: sub, h: r.h, m: r.m, tz: new Date().getTimezoneOffset(), daily: r.daily, review: r.review, due: remindDue(r) }) });
  }
  /* what will be due at the next reminder: today's if it has not gone off yet, otherwise tomorrow's */
  function remindDue(r) { var n = new Date(), past = n.getHours() * 60 + n.getMinutes() >= (r.h || 0) * 60 + (r.m || 0); return allDue(dayNo() + (past ? 1 : 0)); }
  function remindSync() {
    var r = store.get("sina:remind", null);
    if (!r || !r.on || !S.api || !pushOK() || Notification.permission !== "granted") return;
    var due = remindDue(r), mk = JSON.stringify(remindMid()); if (r.synced === today() && r.sdue === due && r.smid === mk) return;
    navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
      if (!sub) return;
      remindPost(r, sub.toJSON()).then(function () { r.synced = today(); r.sdue = due; r.smid = mk; store.set("sina:remind", r); });
    }).catch(function () {});
  }
  function hhmm(r) { return ("0" + r.h).slice(-2) + ":" + ("0" + r.m).slice(-2); }
  function remindTurnOn(r) {
    return Notification.requestPermission().then(function (p) {
      if (p !== "granted") throw new Error("Notifications were not allowed.");
      return navigator.serviceWorker.ready;
    }).then(function (reg) {
      return reg.pushManager.getSubscription().then(function (s) { return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(S.vapid) }); });
    }).then(function (sub) { return remindPost(r, sub.toJSON()); }).then(function () {
      r.on = true; r.synced = today(); r.sdue = remindDue(r); r.smid = JSON.stringify(remindMid()); store.set("sina:remind", r);
    });
  }

  /* ---------- reminder nudge: offered at a good moment (a finished quiz, a streak), never more than once a day,
     not for a week after "Not now", and never again after three "Not now"s ---------- */
  function remindNudgeOK() {
    var r = store.get("sina:remind", null), n = store.get("sina:rnudge", {});
    if ((r && r.on) || !S.api || !S.vapid || (n.no || 0) >= 3 || n.d === today()) return false;
    if (n.x && dayNo() - n.x < 7) return false;
    if (isIOS() && !standalone()) return true;   /* offer the home-screen step instead */
    return pushOK() && Notification.permission !== "denied";
  }
  /* the time they are studying now, as tomorrow's reminder: rounded to the half hour, between 07:00 and 22:00 */
  function remindSlot() {
    var d = new Date(), t = Math.round((d.getHours() * 60 + d.getMinutes()) / 30) * 30;
    t = Math.max(7 * 60, Math.min(22 * 60, t)); return { h: Math.floor(t / 60), m: t % 60 };
  }
  function remindNudge(after, where, streak) {
    if (!after || !remindNudgeOK()) return;
    var n = store.get("sina:rnudge", {}); n.d = today(); store.set("sina:rnudge", n);
    var sl = remindSlot(), r = { on: false, h: sl.h, m: sl.m, daily: true, review: true };
    var m = remindMid(), dl = m ? midDaysLeft({ date: m.md }) : null, due = allDue(dayNo() + 1), bits = [];
    if (m && dl !== null && dl >= 1 && dl <= 14) bits.push(esc(m.mid) + (dl === 1 ? " is tomorrow" : " in " + dl + " days"));
    if (due) bits.push(due + " review" + (due > 1 ? "s" : "") + " due tomorrow");
    var ios = isIOS() && !standalone();
    var head = streak >= 2 ? "Keep your " + streak + "-day streak going" : "Study at this time tomorrow?";
    var body = ios ? "On iPhone, reminders work once Sina is on your home screen."
      : "One notification a day at <b>" + hhmm(r) + "</b>" + (bits.length ? ": " + bits.join(" · ") : ", with what is due that day") + ".";
    after.insertAdjacentHTML("afterend", '<div class="rnudge" role="region" aria-label="Study reminder"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.6L4.3 16h15.4L18 12.6V9a6 6 0 0 0-6-6Zm-2 15a2 2 0 0 0 4 0"/></svg>' +
      '<div class="rn-t"><p class="rn-h">' + head + '</p><p class="rn-b">' + body + '</p><div class="row">' +
      (ios ? '<a class="btn primary small" href="#/install">Add to home screen</a>' : '<button type="button" class="btn primary small rn-on">Remind me at ' + hhmm(r) + '</button><a class="linkbtn rn-other" href="#/reminders">Other time</a>') +
      '<button type="button" class="linkbtn rn-no">Not now</button></div><p class="rn-msg" role="status"></p></div></div>');
    var box = after.nextElementSibling;
    try { ev("remind-nudge", where); } catch (e) {}
    box.querySelector(".rn-no").onclick = function () {
      var n2 = store.get("sina:rnudge", {}); n2.x = dayNo(); n2.no = (n2.no || 0) + 1; store.set("sina:rnudge", n2);
      try { ev("remind-dismiss", where); } catch (e) {}
      box.remove();
    };
    var on = box.querySelector(".rn-on");
    if (on) on.onclick = function () {
      on.disabled = true; box.querySelector(".rn-msg").textContent = "Turning on…";
      remindTurnOn(r).then(function () {
        try { ev("remind-on", where); } catch (e) {}
        box.querySelector(".rn-t").innerHTML = '<p class="rn-h">Reminders on</p><p class="rn-b">Every day at ' + hhmm(r) + '. Change it any time in <a href="#/reminders">Reminders</a>.</p>';
      }).catch(function (e) { on.disabled = false; box.querySelector(".rn-msg").textContent = (e && e.message) || "Could not turn reminders on."; });
    };
  }
  /* ---------- Customize: every preference in one place, each one takes effect straight away ---------- */
  function customizeView() {
    var D = document.documentElement;
    function seg(k, label, opts, cur) {
      return '<div class="cz-row"><span class="cz-l" id="cz-' + k + '">' + esc(label) + '</span><div class="cz-seg" role="radiogroup" aria-labelledby="cz-' + k + '">' + opts.map(function (o) {
        return '<button type="button" role="radio" data-seg="' + k + '" data-v="' + o[0] + '" aria-checked="' + (String(cur) === o[0]) + '">' + esc(o[1]) + "</button>";
      }).join("") + "</div></div>";
    }
    function sw(k, key, def) {
      var on = store.get(k, def), id = "lb-" + k.replace(":", "-");
      return '<div class="cz-row"><span class="cz-l" id="' + id + '">' + esc(T(key)) + "<small>" + esc(T(key + ".d")) + '</small></span><button type="button" role="switch" class="cz-sw" data-k="' + k + '" aria-checked="' + on + '" aria-labelledby="' + id + '"><i></i></button></div>';
    }
    var FONTS = [["sina", "Instrument Sans"], ["atkinson", "Atkinson Hyperlegible"], ["lexend", "Lexend"], ["serif", "Fraunces"]];
    var COLS = [["green", "#14753f", "#2f9e5f"], ["teal", "#0f766e", "#14a397"], ["blue", "#1d5fb3", "#3b82d6"], ["purple", "#6a3fb5", "#8b5cf6"], ["rose", "#b8336a", "#d6457f"], ["orange", "#c2410c", "#d9480f"], ["amber", "#a16207", "#c98a0c"]];
    /* ready-made looks: a light mode colour and a dark mode colour picked together (the dark ones won the Dec 2026 poll) */
    var PRESETS = [["original", "green", "orange", "#14753f", "#d9480f", "grey"], ["night", "purple", "night", "#6a3fb5", "#8b5cf6", "black"], ["night-gold", "amber", "night-gold", "#a16207", "#d4a72c", "black"], ["night-orange", "orange", "night-orange", "#c2410c", "#f76707", "black"]];
    var font = store.get("sina:font", "sina"), accL = store.get("sina:accentLight", "green"), accD = store.get("sina:accentDark", "orange");
    var langs = S.languages || [{ id: "en", label: "English", available: true }];
    var html = '<div class="wrap cz"><p class="crumbs"><a href="#/">' + esc(T("nav.home")) + "</a> / " + esc(T("cz.crumb")) + "</p><h1>" + esc(T("cz.title")) + '</h1><p class="meta">' + esc(T("cz.meta")) + "</p>" +
      '<section class="cz-sec" id="cz-look"><h2>' + esc(T("cz.look")) + "</h2>" +
        seg("theme", T("cz.theme"), [["light", T("menu.light")], ["dark", T("menu.dark")], ["auto", T("menu.auto")]], theme) +
        '<div class="cz-blk"><span class="cz-l" id="cz-font">' + esc(T("cz.font")) + '</span><div class="cz-pick" role="radiogroup" aria-labelledby="cz-font">' + FONTS.map(function (f) {
          return '<button type="button" role="radio" data-pick="font" data-v="' + f[0] + '" aria-checked="' + (font === f[0]) + '" style="font-family:' + (f[0] === "system" ? "system-ui, sans-serif" : '\'' + f[1] + '\', sans-serif') + '"><b>Aa</b>' + esc(T("cz.f." + f[0])) + "</button>";
        }).join("") + "</div></div>" +
        (function () {
          function row(mode, cur, idx) {
            return '<div class="cz-acc-row"><span class="cz-acc-m" id="cz-acc-' + mode + '">' + esc(T(mode === "l" ? "cz.accL" : "cz.accD")) + '</span><div class="cz-sw-row cz-sw-' + mode + '" role="radiogroup" aria-labelledby="cz-acc-' + mode + '">' + COLS.filter(function (c) { return c[idx]; }).map(function (c) {
              var def = (mode === "l" ? "green" : "orange") === c[0];
              return '<button type="button" role="radio" class="cz-dot" data-pick="acc-' + mode + '" data-v="' + c[0] + '" aria-checked="' + (cur === c[0]) + '" aria-label="' + esc(T("cz.c." + c[0]) + (def ? ", " + T("cz.default") : "")) + '" data-tip="' + esc(T("cz.c." + c[0]) + (def ? ", " + T("cz.default") : "")) + '" style="background:' + c[idx] + '"></button>';
            }).join("") + '<button type="button" role="radio" class="cz-dot cz-rainbow" data-pick="acc-' + mode + '" data-v="custom" aria-checked="' + (cur === "custom") + '" aria-label="' + esc(T("cz.c.custom")) + '" data-tip="' + esc(T("cz.c.custom")) + '"></button></div></div>' +
              '<div class="cz-hue" id="cz-hue-' + mode + '"' + (cur === "custom" ? "" : " hidden") + '><input type="range" min="0" max="359" step="1" value="' + store.get(mode === "l" ? "sina:hueL" : "sina:hueD", 200) + '" data-hue="' + mode + '" aria-label="' + esc(T("cz.hue")) + '"><span class="cz-hue-t">' + esc(T("cz.hue")) + "</span></div>";
          }
          var dbg = store.get("sina:darkBg", "grey");
          var pcur = PRESETS.filter(function (x) { return x[1] === accL && x[2] === accD && x[5] === dbg; })[0];
          var pre = '<div class="cz-acc-row"><span class="cz-acc-m" id="cz-acc-p">' + esc(T("cz.ready")) + '</span><div class="cz-presets" role="radiogroup" aria-labelledby="cz-acc-p">' + PRESETS.map(function (x) {
            return '<button type="button" role="radio" class="cz-dot cz-preset" data-preset="' + x[0] + '" aria-checked="' + (pcur === x) + '" aria-label="' + esc(T("cz.p." + x[0])) + '" data-tip="' + esc(T("cz.p." + x[0])) + '" style="background:linear-gradient(90deg,' + x[3] + ' 50%,' + x[4] + ' 50%)"></button>';
          }).join("") + "</div></div>";
          var bgrow = '<div class="cz-acc-row"><span class="cz-acc-m" id="cz-acc-bg">' + esc(T("cz.darkBg")) + '</span><div class="cz-seg cz-bgseg" role="radiogroup" aria-labelledby="cz-acc-bg">' + [["grey", T("cz.bg.grey")], ["black", T("cz.bg.black")]].map(function (o) { return '<button type="button" role="radio" data-bg="' + o[0] + '" aria-checked="' + (dbg === o[0]) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div></div>";
          return '<div class="cz-blk"><span class="cz-l">' + esc(T("cz.accent")) + "</span>" + pre + row("l", accL, 1) + row("d", accD, 2) + bgrow +
            '<button type="button" class="btn cz-reset" id="cz-reset"' + (accL === "green" && accD === "orange" && dbg === "grey" ? " hidden" : "") + ">" + esc(T("cz.reset")) + "</button></div>";
        })() +
        seg("text", T("cz.text"), [["s", T("cz.small")], ["m", T("cz.medium")], ["l", T("cz.large")]], store.get("sina:textSize", "m")) +
        seg("spacing", T("cz.spacing"), [["normal", T("cz.normal")], ["roomy", T("cz.roomy")]], store.get("sina:spacing", "normal")) +
        sw("sina:serifHeads", "cz.serifHeads", true) + sw("sina:contrast", "cz.contrast", false) + sw("sina:lessMotion", "cz.motion", false) + "</section>" +
      '<section class="cz-sec" id="cz-q"><h2>' + esc(T("cz.questions")) + "</h2>" +
        sw("sina:autoSlide", "cz.autoSlide", false) + sw("sina:hlOn", "cz.hl", true) + sw("sina:diagq", "cz.diag", true) + sw("sina:m3dq", "cz.m3d", true) + "</section>" +
      '<section class="cz-sec" id="cz-lang"><h2>' + esc(T("cz.lang")) + "</h2>" +
        seg("lang", T("cz.menus"), langs.filter(function (l) { return l.available; }).map(function (l) { return [l.id, (l.label || l.id) + (l.beta ? " " + T("lang.beta") : "")]; }), S.lang) +
        '<p class="cz-note">' + esc(T("cz.frNote")) + "</p></section>" +
      '<section class="cz-sec" id="cz-priv"><h2>' + esc(T("cz.privacy")) + '</h2><div id="cz-stats"></div></section></div>';
    setView(html, T("cz.crumb"));
    var app = document.getElementById("app");
    function attr(n, v, off) { if (v === off || v === false || v == null) D.removeAttribute(n); else D.setAttribute(n, v === true ? "" : v); }
    function syncColours() {
      var l = store.get("sina:accentLight", "green"), d = store.get("sina:accentDark", "orange");
      app.querySelectorAll('[data-pick="acc-l"]').forEach(function (x) { x.setAttribute("aria-checked", String(x.dataset.v === l)); });
      app.querySelectorAll('[data-pick="acc-d"]').forEach(function (x) { x.setAttribute("aria-checked", String(x.dataset.v === d)); });
      app.querySelectorAll(".cz-preset").forEach(function (x) { var p = PRESETS.filter(function (y) { return y[0] === x.dataset.preset; })[0]; x.setAttribute("aria-checked", String(p[1] === l && p[2] === d)); });
      var bg = store.get("sina:darkBg", "grey");
      app.querySelectorAll("[data-bg]").forEach(function (x) { x.setAttribute("aria-checked", String(x.dataset.bg === bg)); });
      app.querySelectorAll(".cz-preset").forEach(function (x) { var p = PRESETS.filter(function (y) { return y[0] === x.dataset.preset; })[0]; x.setAttribute("aria-checked", String(p[1] === l && p[2] === d && p[5] === bg)); });
      var rs = document.getElementById("cz-reset"); if (rs) rs.hidden = l === "green" && d === "orange" && bg === "grey";
      var hl = document.getElementById("cz-hue-l"), hd = document.getElementById("cz-hue-d");
      if (hl) hl.hidden = l !== "custom"; if (hd) hd.hidden = d !== "custom";
    }
    app.querySelectorAll(".cz-preset").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = PRESETS.filter(function (y) { return y[0] === b.dataset.preset; })[0];
        applyLook(p[1], p[2], p[5], b);
      });
    });
    /* sets both mode colours and the dark background at once: the ready-made looks and "Back to the original colours" */
    function applyLook(l, d, bg, el) {
      var dark = D.getAttribute("data-theme") === "dark";
      var same = dark ? (store.get("sina:accentDark", "orange") === d && store.get("sina:darkBg", "grey") === bg) : store.get("sina:accentLight", "green") === l;
      store.set("sina:accentLight", l); store.set("sina:accentDark", d); store.set("sina:darkBg", bg); syncColours();
      var change = function () { attr("data-acc-l", l, "green"); attr("data-acc-d", d, "orange"); attr("data-dark-bg", bg, "grey"); };
      if (!same) circleReveal(change, el); else change();
    }
    var rsb = document.getElementById("cz-reset"); if (rsb) rsb.onclick = function () { applyLook("green", "orange", "grey", rsb); };
    app.querySelectorAll("[data-bg]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.dataset.bg; if (v === store.get("sina:darkBg", "grey")) return;
        store.set("sina:darkBg", v); syncColours();
        var change = function () { attr("data-dark-bg", v, "grey"); };
        if (D.getAttribute("data-theme") === "dark") circleReveal(change, b); else change();
      });
    });
    app.querySelectorAll("[data-hue]").forEach(function (r) {
      r.addEventListener("input", function () {
        var lt = r.dataset.hue === "l", h = +r.value;
        store.set(lt ? "sina:hueL" : "sina:hueD", h);
        if (window.SinaHue) SinaHue(lt ? "l" : "d", h);
      });
    });
    app.querySelectorAll(".cz-seg button, [data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.seg || b.dataset.pick, v = b.dataset.v;
        b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
        if (k === "theme") themeReveal(v, b);
        else if (k === "text") { store.set("sina:textSize", v); attr("data-text", v, "m"); }
        else if (k === "spacing") { store.set("sina:spacing", v); attr("data-spacing", v, "normal"); }
        else if (k === "font") { store.set("sina:font", v); attr("data-font", v, "sina"); }
        else if (k === "acc-l" || k === "acc-d") {
          var lt = k === "acc-l", was = store.get(lt ? "sina:accentLight" : "sina:accentDark", lt ? "green" : "orange");
          store.set(lt ? "sina:accentLight" : "sina:accentDark", v);
          if (v === "custom" && window.SinaHue) SinaHue(lt ? "l" : "d", store.get(lt ? "sina:hueL" : "sina:hueD", 200));
          syncColours();
          var change = function () { attr(lt ? "data-acc-l" : "data-acc-d", v, lt ? "green" : "orange"); };
          /* the colour grows out of the dot when it changes the page you are looking at; the other mode's row just saves */
          if (v !== was && (D.getAttribute("data-theme") === "dark") !== lt) circleReveal(change, b); else change();
        }
        else if (k === "lang" && v !== S.lang) { S.lang = v; store.set("sina:lang", v); D.setAttribute("lang", v); applyI18n(); acctLabel(); renderProgMenu(); if (typeof renderDrawer === "function") renderDrawer(); customizeView(); }
      });
    });
    app.querySelectorAll(".cz-sw").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.k, on = b.getAttribute("aria-checked") !== "true";
        b.setAttribute("aria-checked", String(on)); store.set(k, on);
        if (k === "sina:hlOn") attr("data-no-hl", !on);
        if (k === "sina:contrast") attr("data-contrast", on);
        if (k === "sina:serifHeads") attr("data-plain-heads", !on);
        /* Less motion reaches into every animation and the smooth scrolling, which are set up when the page loads,
           so the page reloads once, right here, with the switch already in its new place */
        if (k === "sina:lessMotion") setTimeout(function () { location.reload(); }, 150);
      });
    });
    if (window.SinaStats && SinaStats.renderSetting) SinaStats.renderSetting(); else { var cs = document.getElementById("cz-priv"); if (cs) cs.remove(); }
    var czSteps = function () { return [
        { el: "#cz-look", t: T("cz.t1"), b: T("cz.t1b") },
        { el: "#cz-q", t: T("cz.t2"), b: T("cz.t2b") },
        { el: "#cz-lang", t: T("cz.t3"), b: T("cz.t3b") }
      ]; };
    var czh = app.querySelector(".cz h1");
    if (czh) { var czb = document.createElement("button"); czb.type = "button"; czb.className = "pq-link tour-again"; czb.textContent = "How it works"; czb.onclick = function () { coach("customize2", czSteps(), true); }; czh.insertAdjacentElement("afterend", czb); }
  }
  function remindersView() {
    var r = store.get("sina:remind", null) || { on: false, h: 19, m: 0, daily: true, review: true };
    var html = '<div class="wrap rem"><p class="crumbs"><a href="#/">Home</a> / Reminders</p><h1>Study reminders</h1>' +
      '<p class="meta">One notification a day at the time you choose: your reviews when some are due, otherwise a nudge for daily practice. Only this device gets them.</p>';
    var block = "";
    if (!S.api || !S.vapid) block = "Reminders are not available yet.";
    else if (isIOS() && !standalone()) block = 'On iPhone and iPad, notifications only work when Sina is opened from the home screen. <a href="#/install">Add Sina to your home screen</a>, open it from the icon, then come back here.';
    else if (!pushOK()) block = "This browser cannot show notifications. Try Chrome, or Safari from the home screen.";
    else if (Notification.permission === "denied") block = "Notifications are blocked for Sina. Allow them in your browser or phone settings, then reload this page.";
    var t = ("0" + r.h).slice(-2) + ":" + ("0" + r.m).slice(-2);
    html += (block ? '<p class="rem-block">' + block + "</p>" : "") +
      '<div class="rem-card"' + (block ? ' aria-disabled="true"' : "") + '><label class="rem-row"><span>Remind me at</span><input type="time" id="rm-t" value="' + t + '"' + (block ? " disabled" : "") + "></label>" +
      '<label class="rem-row"><input type="checkbox" id="rm-rv"' + (r.review ? " checked" : "") + (block ? " disabled" : "") + '><span>Reviews due: questions and flashcards (spaced repetition)</span></label>' +
      '<label class="rem-row"><input type="checkbox" id="rm-dl"' + (r.daily ? " checked" : "") + (block ? " disabled" : "") + '><span>Daily practice, on days with nothing to review</span></label>' +
      '<div class="row"><button class="btn primary" id="rm-on"' + (block ? " disabled" : "") + ">" + (r.on ? "Save" : "Turn on reminders") + "</button>" + (r.on ? '<button class="btn" id="rm-test">Send a test</button><button class="btn" id="rm-off">Turn off</button>' : "") + "</div>" +
      '<p class="meta" id="rm-msg">' + (r.on ? "Reminders are on at " + t + "." : "") + "</p></div>" +
      '<p class="meta">Due today: ' + allDue() + ' (questions and flashcards). <a href="#/review">Open the review</a>.</p></div>';
    setView(html, "Reminders");
    var msg = document.getElementById("rm-msg");
    function read() { var v = (document.getElementById("rm-t").value || "19:00").split(":"); r.h = +v[0] || 0; r.m = +v[1] || 0; r.review = document.getElementById("rm-rv").checked; r.daily = document.getElementById("rm-dl").checked; }
    var on = document.getElementById("rm-on");
    if (on) on.onclick = function () {
      read(); msg.textContent = "Turning on…";
      remindTurnOn(r).then(function () {
        remindersView();
        toast("Reminders on. You'll get one a day at " + hhmm(r) + ".");
      }).catch(function (e) { msg.textContent = (e && e.message) || "Could not turn reminders on."; });
    };
    var tb = document.getElementById("rm-test");
    if (tb) tb.onclick = function () { navigator.serviceWorker.ready.then(function (reg) { reg.showNotification("Sina: test reminder", { body: "This is how your reminder will look.", icon: "icons/icon-192.png", badge: "icons/icon-192.png", data: { url: "#/review" } }); }); };
    var off = document.getElementById("rm-off");
    if (off) off.onclick = function () {
      navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
        if (sub) { fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "unsub", endpoint: sub.endpoint }) }); return sub.unsubscribe(); }
      }).catch(function () {}).then(function () { r.on = false; store.set("sina:remind", r); remindersView(); toast("Reminders off."); });
    };
  }

  function mistakesView() {
    var list = mistakeList(), by = {};
    list.forEach(function (m) { (by[m.e.lid] = by[m.e.lid] || []).push(m); });
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/progress">My progress</a> / Redo my mistakes</p><h1>Redo my mistakes</h1>' + myQTabs("mistakes", list.length) +
      '<p class="meta">Every question you got wrong, from any quiz. Answer it right and it leaves the list.</p>';
    if (!list.length) { setView(html + '<p class="empty-note">No mistakes to redo. Do some quizzes and the ones you miss will show up here.</p></div>', "Redo my mistakes"); return; }
    /* topics you keep missing: wrong questions grouped by the summary section that teaches them (2 or more) */
    var topics = {};
    list.forEach(function (m) {
      var L = S.lectures[m.e.lid], k = L && L.summary ? secSection(m.e.q, m.e.lid) : -1; if (k < 0) return;
      var id = m.e.lid + "#" + k; (topics[id] = topics[id] || { lid: m.e.lid, k: k, items: [] }).items.push(m);
    });
    var tops = Object.keys(topics).map(function (id) { return topics[id]; }).filter(function (t) { return t.items.length >= 2; })
      .sort(function (a, b) { return b.items.length - a.items.length; }).slice(0, 8);
    if (tops.length) html += '<section class="mk-topics" aria-labelledby="mk-top-h"><h2 id="mk-top-h">Topics you keep missing</h2><p class="meta">The same idea, missed in several questions.</p><ul>' +
      tops.map(function (t, i) {
        var L = S.lectures[t.lid];
        return '<li><div class="mt-t"><b>' + esc(L.summary[t.k].title) + "</b><span>" + esc(srcTitle(t.lid)) + " \u00b7 " + t.items.length + ' questions wrong</span></div><div class="mt-b"><a class="btn small" href="#/lecture/' + esc(t.lid) + "/summary/" + t.k + '">Read it</a><button class="btn small primary" type="button" data-top="' + i + '">Drill these</button></div></li>';
      }).join("") + "</ul></section>";
    html += '<div class="row" style="margin:0.4rem 0 1rem"><button class="btn primary" id="mk-all">Redo all ' + list.length + '</button><button class="btn" id="mk-clear">Clear the list</button></div><ul class="mk-list">' +
      Object.keys(by).sort(function (a, b) { return by[b].length - by[a].length; }).map(function (lid) {
        return '<li><button class="mk-row" data-l="' + esc(lid) + '"><span>' + esc(srcTitle(lid)) + '</span><span class="qn">' + by[lid].length + "</span></button></li>";
      }).join("") + '</ul><div id="mkq"></div></div>';
    setView(html, "Redo my mistakes"); myQTabsWire(mistakesView);
    function start(items) {
      var pool = shuffle(items).map(function (m) { var c = shuffleQ(m.e.q); var d = {}; for (var k in c) d[k] = c[k]; d._k = m.k; d._lid = m.e.lid; d._fig = m.e.fig; d._from = srcTitle(m.e.lid); return d; });
      var box = document.getElementById("mkq"); app.querySelectorAll(".mk-list, .row, .mk-topics").forEach(function (el) { el.hidden = true; });
      questionsPanel(box, { id: "mistakes", mcqs: pool }); box.scrollIntoView({ block: "start" });
    }
    document.getElementById("mk-all").onclick = function () { start(list); };
    document.getElementById("mk-clear").onclick = function () { if (confirm("Clear all saved mistakes?")) { store.set("sina:mistakes", {}); mistakesView(); } };
    app.querySelectorAll(".mk-row").forEach(function (b) { b.onclick = function () { start(by[b.dataset.l]); }; });
    app.querySelectorAll("[data-top]").forEach(function (b) { b.onclick = function () { start(tops[+b.dataset.top].items); }; });
  }

  /* Mistakes and Saved questions: two tabs of one place */
  function myQTabs(on, n) {
    var mk = on === "mistakes" ? n : mistakeList().length, sv = on === "saved" ? n : savedList().length;
    return '<nav class="tabs myq-tabs" aria-label="My questions">' + [["mistakes", "Mistakes", mk], ["saved", "Saved", sv]].map(function (t) {
      return '<a class="tab" href="#/' + t[0] + '" aria-selected="' + (t[0] === on) + '"' + (t[0] === on ? ' aria-current="page"' : "") + ">" + t[1] + (t[2] ? ' <span class="myq-n">' + t[2] + "</span>" : "") + "</a>";
    }).join("") + "</nav>";
  }
  /* the tab of the page you are on starts it over, also from inside a quiz on that page */
  function myQTabsWire(again) { app.querySelectorAll('.myq-tabs a[aria-current="page"]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); again(); window.scrollTo(0, 0); }; }); }
  function savedView() {
    var list = savedList(), by = {}, order = [], LET = "abcdefgh";
    list.forEach(function (m) { if (!by[m.e.lid]) { by[m.e.lid] = []; order.push(m.e.lid); } by[m.e.lid].push(m); });
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/progress">My progress</a> / Saved questions</p><h1>Saved questions</h1>' + myQTabs("saved", list.length) +
      '<p class="meta">Questions you saved with the Save button above a question. Newest first.</p>';
    if (!list.length) { setView(html + '<p class="empty-note">Nothing saved yet. Tap Save above any question in a quiz and it shows up here.</p></div>', "Saved questions"); return; }
    html += '<div class="row" style="margin:0.4rem 0 1rem"><button class="btn primary" id="sv-all" type="button">Practise all ' + list.length + "</button></div>" +
      order.map(function (lid, g) {
        return '<section class="sv-grp"><div class="sv-h"><h2>' + esc(srcTitle(lid)) + ' <span class="qn">' + by[lid].length + '</span></h2><button class="btn small" type="button" data-g="' + g + '">Practise these</button></div><ul class="sv-list">' +
          by[lid].map(function (m) {
            var q = m.e.q, ans = q.answers || [q.answer];
            return '<li><details class="sv-q"><summary>' + esc(figQText(q, m.e.fig)) + "</summary>" +
              q.options.map(function (o, n) { var a = ans.indexOf(n) > -1; return '<div class="opt static' + (a ? " correct" : "") + '"><span class="letter">' + LET[n].toUpperCase() + "</span><span>" + esc(o) + "</span>" + (a ? '<span class="rev-tag">Correct answer</span>' : "") + (optNote(q, n) ? '<span class="onote">' + esc(optNote(q, n)) + "</span>" : "") + "</div>"; }).join("") +
              whyHTML(q) + '<div class="sv-acts">' + (S.lectures[lid] && !S.lectures[lid]._stub ? '<a class="pq-link" href="#/lecture/' + esc(lid) + '">Open the lecture</a>' : "") + '<button type="button" class="pq-link" data-un="' + esc(m.k) + '">Remove from saved</button></div></details></li>';
          }).join("") + "</ul></section>";
      }).join("") + '<div id="svq"></div></div>';
    setView(html, "Saved questions"); myQTabsWire(savedView);
    function start(items) {
      var pool = shuffle(items).map(function (m) { var c = shuffleQ(m.e.q), d = {}; for (var k in c) d[k] = c[k]; d._k = m.k; d._lid = m.e.lid; d._fig = m.e.fig; d._from = srcTitle(m.e.lid); return d; });
      var box = document.getElementById("svq"); app.querySelectorAll(".sv-grp, .row").forEach(function (el) { el.hidden = true; });
      ev("saved-start"); questionsPanel(box, { id: "saved", mcqs: pool }); box.scrollIntoView({ block: "start" });
    }
    document.getElementById("sv-all").onclick = function () { start(list); };
    app.querySelectorAll("[data-g]").forEach(function (b) { b.onclick = function () { start(by[order[+b.dataset.g]]); }; });
    app.querySelectorAll("[data-un]").forEach(function (b) { b.onclick = function () { var m = savedAll(); delete m[b.dataset.un]; store.set("sina:saved", m); ev("q-unsave"); savedView(); toast("Removed from saved."); }; });
  }

  /* ---------- weak spots: the lectures you get wrong most, then a quiz built from them ---------- */
  function weakData(onlyMid) {
    var st = store.get("sina:stats", {}), mk = store.get("sina:mistakes", {}), rt = store.get("sina:right", {}), idx = qIndex(), mid = progMidterms()[0], scope = null;
    if (onlyMid && mid) { scope = {}; mid.groups.forEach(function (g) { g.items.forEach(function (id) { scope[id] = 1; }); }); }
    var byL = {};
    Object.keys(idx).forEach(function (k) { var e = idx[k]; if (!S.lectures[e.lid] || !inProgram(e.lid) || (scope && (!scope[e.lid] || qOffMid(e.lid, e.q)))) return; (byL[e.lid] = byL[e.lid] || []).push(k); });
    var rows = Object.keys(byL).filter(function (lid) { return st[lid] && st[lid][0] >= 3; }).map(function (lid) {
      var a = st[lid][0], r = st[lid][1], miss = byL[lid].filter(function (k) { return mk[k]; }).length;
      return { lid: lid, a: a, r: r, pct: Math.round(r / a * 100), score: (r + 1) / (a + 2), miss: miss, keys: byL[lid] };
    }).sort(function (x, y) { return x.score - y.score || y.miss - x.miss; });
    var untried = Object.keys(byL).filter(function (lid) { return !st[lid] || st[lid][0] < 3; });
    return { rows: rows, weak: rows.filter(function (x) { return x.pct < 90; }).slice(0, 5), untried: untried, mid: mid, scope: !!scope, mk: mk, rt: rt, idx: idx, lids: Object.keys(byL) };
  }
  function weakView(arg) {
    var mid = progMidterms()[0], only = arg === "midterm" || (arg !== "all" && !!mid && store.get("sina:weakMid", true));
    var W = weakData(only), N = 20;
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/progress">My progress</a> / Weak spots</p><h1>Weak spots</h1>' +
      '<p class="lede-s">Your 5 lectures with the lowest score so far, and a quiz built from them: your past mistakes first, then questions you have not got right yet.</p>';
    if (mid) html += '<div class="chips quick wk-scope" role="group" aria-label="Which lectures"><button type="button" data-w="midterm" aria-pressed="' + only + '"' + (only ? ' class="on"' : "") + ">" + esc(mid.title) + ' lectures</button><button type="button" data-w="all" aria-pressed="' + !only + '"' + (!only ? ' class="on"' : "") + ">All lectures</button></div>";
    if (!W.weak.length) {
      html += '<p class="empty-note">' + (W.rows.length ? "No weak spots: you score 90% or more in every lecture you have practised" + (W.scope ? " for this midterm" : "") + ". Well done." : "Not enough answers yet. Answer at least 3 questions in a few lectures" + (W.scope ? " from this midterm" : "") + " and your weak spots will show here.") + "</p>";
      if (W.untried.length) html += '<p class="meta">Fewer than 3 answers so far: ' + W.untried.slice(0, 8).map(function (lid) { return '<a href="#/subject/' + S.lectures[lid].subject + "/questions/" + lid + '">' + esc(lectureTitle(lid) || S.lectures[lid].title) + "</a>"; }).join(", ") + (W.untried.length > 8 ? "…" : "") + ".</p>";
      setView(html + "</div>", "Weak spots"); wkWire(); lvMount(W); return;
    }
    html += '<ol class="wk-list">' + W.weak.map(function (x) {
      var tone = x.pct < 50 ? "low" : x.pct < 75 ? "mid" : "good";
      return '<li><a href="#/subject/' + S.lectures[x.lid].subject + "/questions/" + x.lid + '"><span class="wk-name">' + esc(lectureTitle(x.lid) || S.lectures[x.lid].title) + '</span><span class="wk-num">' + x.pct + "% right · " + x.r + "/" + x.a + (x.miss ? " · " + x.miss + " to redo" : "") + '</span><span class="pb-track"><span class="pb-fill ' + tone + '" style="--w:' + Math.max(2, x.pct) + '%"></span></span></a><label class="wk-pick"><input type="checkbox" class="wk-chk" value="' + x.lid + '" checked><span>Quiz</span></label></li>';
    }).join("") + "</ol>" +
      '<p class="meta wk-hint">Tick the lectures to include in the quiz, or tap a lecture to practise it on its own.</p><div class="row"><button class="btn primary" id="wk-go" type="button">Start the weak-spot quiz (' + N + " questions)</button></div>" +
      (W.untried.length ? '<p class="meta">Fewer than 3 answers so far' + (W.scope ? " in this midterm" : "") + ": " + W.untried.slice(0, 6).map(function (lid) { return '<a href="#/subject/' + S.lectures[lid].subject + "/questions/" + lid + '">' + esc(lectureTitle(lid) || S.lectures[lid].title) + "</a>"; }).join(", ") + (W.untried.length > 6 ? "…" : "") + ".</p>" : "") +
      '<div id="wkq"></div></div>';
    setView(html, "Weak spots"); wkWire(); animateRings(); lvMount(W);
    var goB = document.getElementById("wk-go");
    function chosen() { var on = {}; app.querySelectorAll(".wk-chk").forEach(function (c) { if (c.checked) on[c.value] = 1; }); return W.weak.filter(function (x) { return on[x.lid]; }); }
    function wkLabel() { var c = chosen(), n = Math.min(N, c.reduce(function (a, x) { return a + x.keys.length; }, 0)); goB.disabled = !c.length; goB.textContent = c.length ? "Start the weak-spot quiz (" + n + " questions" + (c.length < W.weak.length ? ", " + c.length + " lecture" + (c.length > 1 ? "s" : "") : "") + ")" : "Tick at least one lecture"; }
    app.querySelectorAll(".wk-chk").forEach(function (c) { c.onchange = wkLabel; }); wkLabel();
    goB.onclick = function () {
      /* weakest lectures get more questions: weights 5,4,3,2,1 */
      var picked = chosen(), tot = 0, ws = picked.map(function (x, i) { var w = picked.length - i; tot += w; return w; }), pool = [], used = {};
      picked.forEach(function (x, i) {
        var want = Math.max(1, Math.round(N * ws[i] / tot));
        var miss = shuffle(x.keys.filter(function (k) { return W.mk[k]; })), notyet = shuffle(x.keys.filter(function (k) { return !W.mk[k] && !W.rt[k]; })), rest = shuffle(x.keys.filter(function (k) { return !W.mk[k] && W.rt[k]; }));
        miss.concat(notyet, rest).slice(0, want).forEach(function (k) { if (!used[k]) { used[k] = 1; pool.push(k); } });
      });
      pool = shuffle(pool).slice(0, N).map(function (k) { var e = W.idx[k], c = shuffleQ(e.q), d = {}; for (var j in c) d[j] = c[j]; d._k = k; d._lid = e.lid; d._fig = e.fig; d._from = lectureTitle(e.lid) || S.lectures[e.lid].title; return d; });
      var box = document.getElementById("wkq"); app.querySelectorAll(".wk-list, .row, .wk-scope, .lede-s, .wrap > .meta, .wk-hint, #lv").forEach(function (el) { el.hidden = true; });
      questionsPanel(box, { id: "weak", _title: "Weak-spot quiz", mcqs: pool }); box.scrollIntoView({ block: "start" });
    };
  }
  /* Topics: the level engine (js/engine.js) works out each topic's level from the student's answers, on this device.
     Shown on the Weak spots page for subjects with reviewed topic tags; the lecture list below stays for the rest. */
  function lvMount(W) {
    var E = window.SinaEngine; if (!E || !W.lids) return;
    /* the subjects' questions may still be on their way (first visit, or opened straight from a link): fetch them, then draw again */
    var need = progSubjects().map(function (x) { return x.id; }).filter(function (id) { return E.has(id) && !(S.loadedSubjects || {})[id]; });
    if (need.length && S.loadSubjects && !lvMount.wait) {
      lvMount.wait = 1;
      S.loadSubjects(need).then(function () { lvMount.wait = 0; QIDX = null; if (/^#\/weak/.test(location.hash || "")) weakView((location.hash.split("/")[2]) || ""); }).catch(function () { lvMount.wait = 0; });
      return;
    }
    var lids = W.lids.filter(function (lid) { return S.lectures[lid] && E.has(S.lectures[lid].subject); });
    if (!lids.length) return;
    var subs = lids.map(function (lid) { return S.lectures[lid].subject; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var box = document.createElement("section"); box.id = "lv"; box.className = "lv"; box.setAttribute("aria-label", "Topics");
    var after = app.querySelector(".wk-scope") || app.querySelector(".lede-s"); if (!after) return;
    after.parentNode.insertBefore(box, after.nextSibling);
    E.ready(subs, function () {
      if (!document.body.contains(box)) return;
      var T = E.topics(lids), weak = T.filter(function (t) { return t.label === "weak"; }).sort(function (a, b) { return a.p - b.p; }),
        ms = T.filter(function (t) { return t.label === "mastered"; }).length, seen = T.filter(function (t) { return t.n > 0; }).length;
      if (!T.length) { box.remove(); return; }
      var ld = app.querySelector(".lede-s"); if (ld) ld.textContent = "Your weakest topics and lectures so far, and practice built from them.";
      var h = '<h2 class="group-title">Topics</h2><p class="meta lv-sum"><b>' + weak.length + "</b> weak · <b>" + ms + "</b> mastered · <b>" + (T.length - weak.length - ms) + "</b> not sure yet, of " + T.length + " topics</p>";
      if (weak.length) h += '<ol class="wk-list lv-list">' + weak.slice(0, 8).map(function (t) {
        return '<li><a href="#/subject/' + S.lectures[t.lid].subject + "/questions/" + t.lid + '"><span class="wk-name">' + esc(t.name) + '</span><span class="wk-num">' + esc(lectureTitle(t.lid) || S.lectures[t.lid].title) + "</span></a></li>";
      }).join("") + "</ol>";
      else h += '<p class="empty-note">' + (seen ? "No weak topics so far. A topic is only called weak after about 5 answers on it." : "Sina finds your weak topics from your answers. Answer some questions and they show up here.") + "</p>";
      h += '<div class="row"><button class="btn primary" id="lv-go" type="button">Practice at my level (20 questions)</button></div><h2 class="group-title lv-by">By lecture</h2>';
      box.innerHTML = h;
      document.getElementById("lv-go").onclick = function () {
        var pool = E.pick(lids, 20).map(function (c) { var x = shuffleQ(c.q), d = {}; for (var j in x) d[j] = x[j]; d._k = c.k; d._lid = c.lid; d._from = lectureTitle(c.lid) || S.lectures[c.lid].title; return d; });
        if (!pool.length) { toast("No questions found for these lectures yet."); return; }
        var q = document.getElementById("wkq"); if (!q) { q = document.createElement("div"); q.id = "wkq"; app.querySelector(".wrap").appendChild(q); }
        app.querySelectorAll(".wk-list, .row, .wk-scope, .lede-s, .wrap > .meta, .wk-hint, .empty-note, #lv").forEach(function (el) { el.hidden = true; });
        questionsPanel(q, { id: "mix:level+" + subs.join("+") + ":smart", _title: "Practice at my level", mcqs: pool }); q.scrollIntoView({ block: "start" });
      };
      if (window.SinaTour && SinaTour.run && !SinaTour.seen("sina:levelsTour")) setTimeout(function () {
        if (!document.getElementById("lv-go")) return;
        SinaTour.run([
          { el: ".lv-sum", t: "Your topics", b: "<p>Sina now follows each topic of a lecture, not just the lecture as a whole. Every answer you give moves that topic's level a little.</p><p>A topic is called <b>weak</b> only after about 5 answers, and <b>mastered</b> only once you also get it right on another day.</p>" },
          { el: "#lv-go", t: "Practice at your level", b: "<p>20 questions picked for you: mostly your weak topics, some review of what you know, and a few harder ones.</p><p>Your levels stay with your account. Nothing here is shared.</p>" }
        ], "sina:levelsTour");
      }, 600);
    });
  }
  function wkWire() { app.querySelectorAll("[data-w]").forEach(function (b) { b.onclick = function () { store.set("sina:weakMid", b.dataset.w === "midterm"); weakView(b.dataset.w); }; }); }

  /* ---------- My progress ---------- */
  function streakDays() {
    var days = store.get("sina:days", []), n = 0, d = new Date();
    if (days[days.length - 1] !== today()) d.setDate(d.getDate() - 1);
    for (;;) { var s = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); if (days.indexOf(s) < 0) break; n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  /* what js/friends.js needs from the app: read-only views of progress, never the answers themselves */
  window.SinaApp = {
    prog: function () { return PROG; }, streak: function () { return streakDays(); }, today: function () { return today(); },
    subjects: function () { return progSubjects(); }, midterms: function () { return progMidterms(); },
    lectureTitle: function (id) { return lectureTitle(id) || (S.lectures[id] || {}).title || id; },
    qKey: function (q) { return qKey(q); }, toast: function (m, ms) { toast(m, ms); }, redraw: function () { try { renderDrawer(); } catch (e) {} },
    myDecks: function () { return myDecks(); }, takeCards: function (d) { return takeCards(d); },
    hasLecture: function (lid) { return !!S.lectures[lid]; },
    clinidle: function () { try { if (!wlOn()) return null; var n = wlDay(), st = wlAll()[n]; return st && st.done && st.live ? { day: n, score: st.score, squares: wlSquares(st) } : null; } catch (e) { return null; } }
  };
  function ringSVG(pct, label) {
    var C = 2 * Math.PI * 42;
    return '<svg class="pring" viewBox="0 0 100 100" aria-label="' + esc(label) + '"><circle class="bg" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" data-to="' + (C * (1 - (pct || 0) / 100)) + '"/><text x="50" y="57"' + (pct === null ? ' class="pr-none"' : "") + ">" + (pct === null ? "–" : pct + "%") + "</text></svg>";
  }
  function progressView() {
    var st = store.get("sina:stats", {}), seen = 0, ok = 0, rows = [];
    Object.keys(st).forEach(function (lid) { if (!inProgram(lid)) return; seen += st[lid][0]; ok += st[lid][1]; rows.push({ lid: lid, n: st[lid][0], ok: st[lid][1], pct: Math.round(st[lid][1] / st[lid][0] * 100) }); });
    var acc = seen ? Math.round(ok / seen * 100) : 0, mk = mistakeList().length, streak = streakDays();
    var html = '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / My progress</p><h1>My progress</h1><p class="meta">' + (window.SinaSync && SinaSync.acc() ? "Saved on this device and synced to your Sina account." : 'Saved on this device only. <a href="#/account">Create an account</a> to keep it on all your devices.') + '</p>' +
      '<div class="prog-top"><div class="prog-card">' + ringSVG(seen ? acc : null, seen ? "Overall accuracy" : "No answers yet") + '<span>' + (seen ? "Overall accuracy" : "No answers yet") + '</span></div>' +
      '<div class="prog-card"><b class="big">' + seen + '</b><span>questions answered</span></div>' +
      '<div class="prog-card"><b class="big">' + streak + '</b><span>day' + (streak === 1 ? "" : "s") + " in a row</span></div>" +
      '<div class="prog-card"><b class="big">' + mk + '</b><span>mistakes to redo</span>' + (mk ? '<a class="btn small primary" href="#/mistakes">Redo them</a>' : "") + "</div></div>" +
      '<h2>Flashcard heatmap</h2><p class="meta">Lecture flashcards you rated each day. ' + (fcDue() ? '<a href="#/review">' + fcDue() + " due today</a>." : "") + "</p>" + heatHTML(store.get("sina:fclog", {}), "flashcards", fcDue);
    if (!rows.length) { setView(html + '<p class="empty-note">Nothing yet. Answer some questions and your scores per lecture will appear here.</p></div>', "My progress"); animateRings(); heatWire(app); return; }
    var weak = rows.filter(function (r) { return r.n >= 5; }).sort(function (a, b) { return a.pct - b.pct; }).slice(0, 5);
    if (weak.length) html += '<h2>Weakest lectures</h2><p class="meta">Lowest accuracy, at least 5 questions answered.</p>' + barList(weak);
    var subs = {};
    rows.forEach(function (r) { var s = srcSubject(r.lid); (subs[s] = subs[s] || []).push(r); });
    Object.keys(subs).forEach(function (sid) {
      var sb = subjectById(sid); html += "<h2>" + esc(sb ? sb.name : sid) + "</h2>" + barList(subs[sid].sort(function (a, b) { return a.pct - b.pct; }));
    });
    setView(html + '<p class="row" style="margin-top:1.2rem"><a class="btn" href="#/weak">Weak spots: quiz my 5 weakest lectures</a></p><p class="src" style="margin-top:1.5rem"><button class="btn small" id="prog-reset">Reset my progress</button></p></div>', "My progress");
    animateRings(); heatWire(app);
    document.getElementById("prog-reset").onclick = function () { if (confirm("Reset all progress saved on this device?")) { ["sina:stats", "sina:mistakes", "sina:days"].forEach(function (k) { store.set(k, k === "sina:days" ? [] : {}); }); progressView(); } };
    function barList(list) {
      return '<ul class="pbars">' + list.map(function (r) {
        var href = S.lectures[r.lid] ? "#/practice/" + srcSubject(r.lid) + "/lectures/" + r.lid : "#/paper/" + r.lid;
        var tone = r.pct >= 80 ? "good" : r.pct >= 60 ? "mid" : "low";
        return '<li><a href="' + href + '"><span class="pb-name">' + esc(srcTitle(r.lid)) + '</span><span class="pb-num">' + r.pct + "% · " + r.ok + "/" + r.n + '</span><span class="pb-track"><span class="pb-fill ' + tone + '" style="--w:' + r.pct + '%"></span></span></a></li>';
      }).join("") + "</ul>";
    }
  }
  function animateRings() {
    requestAnimationFrame(function () { app.querySelectorAll(".pring .fg").forEach(function (c) { c.style.strokeDashoffset = c.getAttribute("data-to"); }); app.querySelectorAll(".pb-fill").forEach(function (f) { f.classList.add("go"); }); });
  }

  /* ---------- report a mistake ---------- */
  /* report dialog: a note and, optionally, a picture (screenshot or photo of the slide) */
  function shrinkImage(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var img = new Image();
      img.onload = function () {
        var k = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL("image/jpeg", 0.72));
      };
      img.onerror = function () { cb(null); };
      img.src = fr.result;
    };
    fr.onerror = function () { cb(null); };
    fr.readAsDataURL(file);
  }
  function reportDialog(q, src, ans) {
    var pic = null, v = document.createElement("div");
    v.className = "rdlg"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Report a mistake");
    v.innerHTML = '<div class="rdlg-box"><h2>Report a mistake</h2><p class="meta">' + esc(q.q) + '</p>' +
      '<label class="rdlg-l" for="rd-note">What is wrong?</label><textarea id="rd-note" rows="4" placeholder="For example: answer B is also correct, see slide 12."></textarea>' +
      '<div class="rdlg-pic"><label class="btn small-btn" for="rd-file">Add a picture (optional)</label><input id="rd-file" type="file" accept="image/*" hidden><span id="rd-pn" class="meta"></span></div><img id="rd-prev" alt="" hidden>' +
      '<div class="row"><button class="btn primary" id="rd-send" type="button">Send report</button><button class="btn" id="rd-x" type="button">Cancel</button></div></div>';
    document.body.appendChild(v); document.body.classList.add("noscroll");
    var close = function () { v.remove(); document.body.classList.remove("noscroll"); };
    v.querySelector("#rd-x").onclick = close;
    v.addEventListener("click", function (e) { if (e.target === v) close(); });
    v.querySelector("#rd-note").focus();
    v.querySelector("#rd-file").onchange = function () {
      var f = this.files && this.files[0]; if (!f) return;
      v.querySelector("#rd-pn").textContent = "Preparing the picture…";
      shrinkImage(f, function (d) {
        pic = d; var pv = v.querySelector("#rd-prev");
        if (d) { pv.src = d; pv.hidden = false; v.querySelector("#rd-pn").textContent = f.name; } else v.querySelector("#rd-pn").textContent = "This picture could not be read.";
      });
    };
    v.querySelector("#rd-send").onclick = function () {
      var b = this; b.disabled = true; b.textContent = "Sending…";
      if (window.SinaReports && window.SinaLabs && SinaLabs.on("planner")) {
        SinaReports.report({ k: q._k || qKey(q), src: q._lid || src, q: q.q, options: q.options, answer: ans, note: v.querySelector("#rd-note").value }, pic || "").then(function (r) {
          if (r === "sent") { close(); toast("Thanks, the report was sent."); }
          else if (r === "pending") { close(); toast("Pending send: saved on this device. Retry it in Exam planner, My reports." + (pic ? " The picture was not kept: report this question again to add it." : ""), 6000); }
          else { b.disabled = false; b.textContent = "Send report"; toast("Could not save the report on this device."); }
        });
        return;
      }
      fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "report", src: q._lid || src, k: q._k || qKey(q), q: q.q, options: q.options, answer: ans, note: v.querySelector("#rd-note").value, img: pic || "" }) })
        .then(function () { close(); toast("Thanks, the report was sent."); }, function () { b.disabled = false; b.textContent = "Send report"; toast("Could not send. Check your connection."); });
    };
  }
  function reportMistake(q, src) {
    var ans = q.answers || [q.answer], LT = "ABCDEFGH";
    var txt = "[Sina report] " + srcTitle(q._lid || src) + "\nQ: " + q.q + "\n" + q.options.map(function (o, n) { return LT[n] + ". " + o; }).join("\n") + "\nSite answer: " + ans.map(function (n) { return LT[n]; }).join(", ") + "\nWhat is wrong: ";
    var form = (document.getElementById("suggest-btn") || {}).href;
    if (S.api) { reportDialog(q, src, ans); return; }
    var done = function () { toast("Question copied. Paste it in the form and say what's wrong.", 4200); if (form && /^https?:/.test(form)) window.open(form, "_blank", "noopener"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else done();
  }

  /* a picture that belongs to the question itself (graph, table, screenshot from a paper) */
  /* clinical cases: the one-vignette bank (S.vbank) replaces the older story-plus-questions cases subject by subject */
  /* ---------- footer pages: privacy, terms, credits ---------- */
  function legalView(which) {
    var F = "https://forms.gle/F8G5jWpr6S1NoMmdA", fl = '<a href="' + F + '" target="_blank" rel="noopener">feedback form</a>';
    var P = {
      privacy: ["Privacy", "<p>Sina is a free study site run by students for the UM6SS promo. It shows no ads and sells nothing, and no one's data is sold or shared for marketing.</p>" +
        "<h2>What stays on your device</h2><p>Your answers, progress, flashcard reviews, marks and settings are kept in your browser's storage on this device. Nobody else can see them. Clearing the site's data in your browser deletes them.</p>" +
        "<h2>What leaves your device, and only if you use the feature</h2><ul>" +
        "<li><strong>Sina Wrapped 2026:</strong> opening your Wrapped shares your question count with no name attached, so you can see how you compare with your promo. Your nickname is only shared if you choose to join the top 5.</li>" +
        "<li><strong>Sina account:</strong> if you create one, your username, a protected form of your password and your progress are stored so they sync between your devices.</li>" +
        "<li><strong>Chat, threads and friends:</strong> if you use them, your chat name, your messages, the pictures you post and your friend list are stored in a Google Firebase database so other students can see them. Messages can be removed by the moderator.</li>" +
        "<li><strong>Promo answer percentages:</strong> when you answer a case bank question, the option you picked is added to an anonymous count for that question, with no name or account attached.</li>" +
        "<li><strong>Anonymous answer counts:</strong> Sina counts which option you pick. This is how we find questions with a wrong answer or confusing wording, and learn how hard each question really is, so Sina can give you questions that match your level. Nobody looks at what one student answered. Answers from the same device are grouped under a random code that changes every semester. No answer sent records your name, account or email. You can turn this off in Settings > Customize Sina.</li>" +
        "<li><strong>Study reminders:</strong> if you turn them on, your browser's notification address and the times you chose are stored so the reminder can be sent.</li></ul>" +
        "<h2>Visit counts</h2><p>Sina counts page visits with GoatCounter, which uses no cookies and does not track you across sites. Firebase App Check, from Google, checks that requests to the chat database come from the real site.</p>" +
        "<h2>Questions or deletion</h2><p>To ask what is stored about you, or to have your account or messages deleted, write through the " + fl + ".</p><p class=\"meta\">Last updated 31 December 2026.</p>"],
      terms: ["Terms of use", "<p>Sina is a study aid. It is not medical advice and must never be used to care for a real patient.</p>" +
        "<h2>Your exams come first</h2><p>The summaries, questions and cases are written from your lectures and checked carefully, but mistakes can remain. When Sina and your professor disagree, trust your professor and your official course material. Slides known to contain an error carry a warning.</p>" +
        "<h2>Using the site</h2><ul><li>Sina is free and meant for students of the promo.</li><li>In the chat and threads, be respectful, post nothing you do not have the right to share, and no personal details of patients or other people.</li><li>Accounts or posts that break these rules can be removed.</li></ul>" +
        "<h2>Reporting a problem</h2><p>Use the flag on any question, or the " + fl + ". Every report is read.</p><p class=\"meta\">Last updated 22 December 2026.</p>"],
      credits: ["Credits", "<h2>Course material</h2><p>Lecture slides and their content belong to their authors, the professors of the Faculty of Medicine Mohammed VI, UM6SS, Casablanca. They are shown to students of the promo for revision only.</p>" +
        "<h2>Clinical cases</h2><p>Real cases in the case bank are retold from published case reports. Each case names its journal and links to the original article, which remains the work and copyright of its authors and publisher. Teaching cases are written from the lectures.</p>" +
        "<h2>Pictures</h2><p>Photos of clinical signs come from openly licensed sources such as Wikimedia Commons. Each picture shows its author, licence and a link to the original. 3D models are embedded from Sketchfab and keep their authors' credits.</p>" +
        "<h2>Software</h2><ul><li>GSAP, by GreenSock, for animation</li><li>Lenis, for smooth scrolling</li><li>three.js, for 3D views</li><li>sql.js, to build Anki decks</li><li>QR Code Generator, by Kazuhiko Arase</li><li>The FSRS scheduling method, by the Open Spaced Repetition project</li><li>Google Firebase, for the chat, and GoatCounter, for visit counts</li></ul>" +
        "<p>Suggestions are welcome through the " + fl + ".</p>"]
    }, x = P[which] || P.privacy;
    setView('<div class="wrap narrow legal"><p class="crumbs"><a href="#/">Home</a> / ' + x[0] + "</p><h1>" + x[0] + "</h1>" + x[1] + "</div>", x[0]);
  }
  /* ---------- case bank: its own page, set up like a question bank (subjects, filters, tutor or exam, timed or not) ---------- */
  /* a case's subjects (a mixed case links two) and whether its lectures are missing from this year's Canvas */
  function vbSubs(c) { var o = [c.subject]; c.lecs.forEach(function (l) { var s = subjectOfLecture(l); if (s && o.indexOf(s.id) < 0) o.push(s.id); }); return o; }
  function vbOff(c) { var o = S.offExam || []; return c.lecs.every(function (l) { return o.indexOf(l) > -1; }); }
  function vbMix(c) { var o = vbSubs(c); return o.length > 1 ? o.map(function (x) { return (subjectById(x) || {}).name || x; }).join(" + ") : ""; }
  function vbItem(c) {
    var q = c.qs[0], d = {}; for (var k in q) d[k] = q[k];
    d._k = qKey(q); d._vl = c.lecs[0]; d._from = (subjectById(c.subject) || {}).name || "";
    d.case = { id: c.id, v: 1, teach: !!c.teach, title: c.title, stem: c.stem, img: c.img, n: 1, of: 1, src: c.source, dx: c.dx, off: vbOff(c), mix: vbMix(c) };
    return d;
  }
  function caseBankView() {
    var all = (S.vbank || []).filter(function (c) { return inProgram(c.lecs[0]) && !vbOff(c); });
    if (!all.length) { setView('<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / Case bank</p><h1>Case bank</h1><p>The case bank covers the second year subjects. Switch your year in the menu to see it.</p></div>', "Case bank"); return; }
    var subs = [], bySub = {};
    all.forEach(function (c) { vbSubs(c).forEach(function (sid) { if (!bySub[sid]) { bySub[sid] = []; subs.push(sid); } bySub[sid].push(c); }); });
    var cfg = store.get("sina:cbcfg", {}), pick = (cfg.subs || subs).filter(function (x) { return bySub[x]; });
    var filt = cfg.filt || ["unseen"], mode = cfg.mode || "tutor", timed = cfg.timed || "untimed", size = cfg.size || 20, off = cfg.off || [];
    /* topics: a subject's sub-modules (Neurophysiology, Renal physiology...), all on unless the student turns one off */
    function grps(sid) { return ((subjectById(sid) || {}).groups || []).filter(function (g) { return (g.items || []).length; }); }
    function grpNames(sid, c) { return grps(sid).filter(function (g) { return g.items.some(function (it) { return c.lecs.indexOf(it.id) > -1; }); }).map(function (g) { return g.name; }); }
    function grpOn(sid, c) { var n = grpNames(sid, c); return !n.length || n.some(function (g) { return off.indexOf(sid + "|" + g) < 0; }); }
    function inPick(c) { return vbSubs(c).some(function (sid) { return pick.indexOf(sid) > -1 && grpOn(sid, c); }); }
    function st() { return { vb: store.get("sina:vb", {}), mk: store.get("sina:vbmark", {}) }; }
    function kind(c, x) { var e = x.vb[c.id]; return { unseen: !e, wrong: !!e && !e[1], marked: !!x.mk[c.id], all: true }; }
    function pool() { var x = st(); return all.filter(function (c) { if (!inPick(c)) return false; var k = kind(c, x); return filt.indexOf("all") > -1 || filt.some(function (f) { return k[f]; }); }); }
    function seg(k, opts, cur) { return '<div class="pq-seg" role="group" data-k="' + k + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === String(cur)) + '">' + o[1] + "</button>"; }).join("") + "</div>"; }
    function draw() {
      var x = st(), done = 0, first = 0, rows = "";
      all.forEach(function (c) { var e = x.vb[c.id]; if (e) { done++; first += e[0]; } });   /* each case once, even a mixed one listed under two subjects */
      subs.forEach(function (sid) {
        var cs = bySub[sid], d = 0, r = 0; cs.forEach(function (c) { var e = x.vb[c.id]; if (e) { d++; r += e[0]; } });
        rows += '<label class="cb-sub"><input type="checkbox" value="' + sid + '"' + (pick.indexOf(sid) > -1 ? " checked" : "") + '><span class="cb-sn">' + esc((subjectById(sid) || {}).name || sid) + '</span><span class="cb-sm">' + d + " of " + cs.length + " done" + (d ? " · " + Math.round(r / d * 100) + "% right" : "") + '</span><span class="cb-bar" aria-hidden="true"><i style="width:' + Math.round(d / cs.length * 100) + '%"></i></span></label>';
      });
      var cnt = { unseen: 0, wrong: 0, marked: 0, all: 0 };
      all.forEach(function (c) { if (!inPick(c)) return; var k = kind(c, x); for (var f in cnt) if (k[f]) cnt[f]++; });
      var topics = "";
      pick.forEach(function (sid) {
        var gs = grps(sid).map(function (g) { return { name: g.name, n: bySub[sid].filter(function (c) { return grpNames(sid, c).indexOf(g.name) > -1; }).length }; }).filter(function (g) { return g.n; });
        if (gs.length < 2) return;
        topics += '<div class="cb-row"><span class="cb-l">' + esc((subjectById(sid) || {}).name || sid) + '</span><div class="cb-fs" role="group" aria-label="' + esc((subjectById(sid) || {}).name || sid) + ' topics">' +
          gs.map(function (g) { return '<button type="button" class="cb-t" data-k="' + esc(sid + "|" + g.name) + '" aria-pressed="' + (off.indexOf(sid + "|" + g.name) < 0) + '">' + esc(g.name) + " <span>" + g.n + "</span></button>"; }).join("") + "</div></div>";
      });
      var fl = [["unseen", "Unseen"], ["wrong", "Incorrect"], ["marked", "Marked"], ["all", "All"]].map(function (f) {
        return '<button type="button" class="cb-f" data-f="' + f[0] + '" aria-pressed="' + (filt.indexOf(f[0]) > -1) + '">' + f[1] + ' <span>' + cnt[f[0]] + "</span></button>"; }).join("");
      var n = pool().length, go = Math.min(n, size);
      var pct = Math.round(done / all.length * 100), modeTxt = (mode === "tutor" ? "Tutor" : "Exam") + " · " + (timed === "timed" ? "90 s a case" : "Untimed");
      setView('<div class="wrap cb"><p class="crumbs"><a href="#/">Home</a> / Case bank</p>' +
        '<header class="cb-head"><h1>Case bank</h1><p class="lede">Short clinical cases, one question each, from all five S3 subjects.</p>' +
        '<div class="cb-prog"><div class="cb-prog-t"><span><b>' + done + "</b> of " + all.length + " cases done</span>" + (done ? "<span><b>" + Math.round(first / done * 100) + "%</b> right the first time</span>" : "") + '</div><span class="cb-bar big" aria-hidden="true"><i style="width:' + pct + '%"></i></span></div></header>' +
        '<section class="cb-box"><div class="cb-h"><h2>Subjects</h2><button type="button" class="pq-link" id="cb-allsub">' + (pick.length === subs.length ? "Clear all" : "Pick all") + '</button></div><div class="cb-subs">' + rows + "</div></section>" +
        (topics ? '<section class="cb-box cb-set cb-topics"><div class="cb-h"><h2>Topics</h2><button type="button" class="pq-link" id="cb-alltop">' + (off.length ? "Pick all" : "Clear all") + '</button></div>' + topics + "</section>" : "") +
        '<section class="cb-box cb-set"><h2>Your block</h2>' +
        '<div class="cb-row"><span class="cb-l">Cases</span><div class="cb-fs" role="group" aria-label="Which cases">' + fl + "</div></div>" +
        '<div class="cb-row"><span class="cb-l">Mode</span>' + seg("mode", [["tutor", "Tutor: answer after each case"], ["exam", "Exam: answers at the end"]], mode) + "</div>" +
        '<div class="cb-row"><span class="cb-l">Timer</span>' + seg("timed", [["untimed", "Untimed"], ["timed", "Timed: 90 s a case"]], timed) + "</div>" +
        '<div class="cb-row"><span class="cb-l">Block size</span>' + seg("size", [["10", "10"], ["20", "20"], ["40", "40"]], size) + "</div>" +
        '<p class="src">Marked cases are the ones you tick with Mark during a block.</p></section>' +
        '<div class="cb-go-bar"><span class="cb-sum">' + (go ? go + " case" + (go > 1 ? "s" : "") + " · " + modeTxt : n ? "" : "No case matches these choices") + '</span><button type="button" class="btn primary cb-go" id="cb-go"' + (go ? "" : " disabled") + ">" + (go ? "Start block" : pick.length ? "Change your choices" : "Pick a subject first") + "</button></div></div>", "Case bank");
      var root = document.querySelector(".cb");
      root.querySelectorAll(".cb-sub input").forEach(function (b) { b.onchange = function () { pick = [].filter.call(root.querySelectorAll(".cb-sub input"), function (y) { return y.checked; }).map(function (y) { return y.value; }); save(); draw(); }; });
      root.querySelector("#cb-allsub").onclick = function () { pick = pick.length === subs.length ? [] : subs.slice(); save(); draw(); };
      root.querySelectorAll(".cb-t").forEach(function (b) { b.onclick = function () { var k = b.dataset.k, at = off.indexOf(k); if (at > -1) off.splice(at, 1); else off.push(k); save(); draw(); }; });
      var allTop = root.querySelector("#cb-alltop");
      if (allTop) allTop.onclick = function () {
        if (off.length) off = []; else pick.forEach(function (sid) { grps(sid).forEach(function (g) { off.push(sid + "|" + g.name); }); });
        save(); draw(); };
      root.querySelectorAll(".cb-f").forEach(function (b) { b.onclick = function () {
        var f = b.dataset.f;
        if (f === "all") filt = ["all"]; else { filt = filt.filter(function (y) { return y !== "all"; }); var at = filt.indexOf(f); if (at > -1) filt.splice(at, 1); else filt.push(f); if (!filt.length) filt = ["all"]; }
        save(); draw(); }; });
      root.querySelectorAll(".pq-seg").forEach(function (sg) { sg.querySelectorAll("button").forEach(function (b) { b.onclick = function () {
        var k = sg.dataset.k, v = b.dataset.v; if (k === "mode") mode = v; else if (k === "timed") timed = v; else size = +v; save(); draw(); }; }); });
      root.querySelector("#cb-go").onclick = start;
    }
    function save() { store.set("sina:cbcfg", { subs: pick, filt: filt, mode: mode, timed: timed, size: size, off: off }); }
    function start() {
      var qs = pickFresh(pool().map(vbItem), size).map(shuffleQ);
      if (!qs.length) return;
      /* the block gets its own address, so "Case bank" and the browser's Back button return to this page */
      try { history.pushState(null, "", "#/casebank/block"); } catch (e) {}
      var lbl = pick.length === subs.length ? "All subjects" : pick.map(function (x) { return (subjectById(x) || {}).name || x; }).join(", ");
      setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/casebank">Case bank</a> / Block</p><div class="quiz-top"><a class="btn small-btn" href="#/casebank">&larr; Case bank</a><span class="meta">' + esc(lbl) + " · " + qs.length + " cases · " + (mode === "exam" ? "exam" : "tutor") + (timed === "timed" ? ", timed" : "") + '</span><span class="cb-clock" id="cb-clock" hidden></span></div><div id="quiz"></div></div>', "Case bank block");
      var box = document.getElementById("quiz"), set = { id: "casebank", mcqs: qs, _title: "Case bank: " + lbl, secsPer: timed === "timed" ? 90 : 0, single: true };
      if (mode === "exam") { examPanel(box, set, function () { location.hash = "#/casebank"; }); return; }
      questionsPanel(box, set);
      if (timed === "timed") {   /* tutor and timed: a countdown for the block that turns red at zero but never stops the student */
        var clk = document.getElementById("cb-clock"), end = Date.now() + qs.length * 90 * 1000; clk.hidden = false;
        var t = setInterval(function () { if (!clk.isConnected) { clearInterval(t); return; } var l = Math.round((end - Date.now()) / 1000), a = Math.abs(l);
          clk.textContent = (l < 0 ? "Over by " : "") + Math.floor(a / 60) + ":" + ("0" + (a % 60)).slice(-2); clk.classList.toggle("low", l < 120); }, 1000);
      }
    }
    draw();
  }
  /* case bank tutor block: under the score, the result by subject and a way to start the next block */
  document.addEventListener("sina:quizend", function (ev) {
    var d = ev.detail || {}; if (d.lec !== "casebank" || !d.panel) return;
    var by = {}, order = [];
    (d.qs || []).forEach(function (q, n) {
      var c = q.case && (S.vbank || []).filter(function (x) { return x.id === q.case.id; })[0]; if (!c) return;
      var ok = !!(d.done[n] && d.done[n].ok);
      vbSubs(c).forEach(function (sid) { if (!by[sid]) { by[sid] = [0, 0]; order.push(sid); } by[sid][1]++; if (ok) by[sid][0]++; });
    });
    [].forEach.call(d.panel.querySelectorAll("p"), function (x) { if (/^Best score on this device/.test(x.textContent)) x.remove(); });   /* every block is a new random set */
    if (!order.length) return;
    var rows = order.map(function (sid) { var r = by[sid], pc = Math.round(r[0] / r[1] * 100);
      return '<li><span class="cbr-n">' + esc((subjectById(sid) || {}).name || sid) + '</span><span class="cbr-bar"><i style="width:' + pc + '%"></i></span><span class="cbr-s">' + r[0] + " / " + r[1] + "</span></li>"; }).join("");
    var box = document.createElement("div"); box.className = "cb-res";
    box.innerHTML = "<h2>By subject</h2><ul>" + rows + '</ul><p class="src">A mixed case counts for both of its subjects.</p><a class="btn" href="#/casebank">New block</a>';
    var ag = d.panel.querySelector("#again"), row = ag && ag.closest(".row"); if (row && row.parentNode) row.parentNode.insertBefore(box, row.nextSibling); else d.panel.appendChild(box);
  });
  function casesOf(ids) {
    var hit = function (c) { return c.lecs.some(function (l) { return ids.indexOf(l) > -1; }); };
    var vb = (S.vbank || []).filter(hit), subj = {};
    vb.forEach(function (c) { subj[c.subject] = 1; });
    return vb.concat((S.cases || []).filter(function (c) { return hit(c) && !subj[c.subject]; }));
  }
  /* case questions with several numbers: show the patient's values as a small chart above the question, so they are easy to read */
  function chartHTML(q) {
    var c = q.chart; if (!c) return "";
    var h = '<div class="qchart">' + (c.who ? '<p class="qc-who">' + esc(c.who) + "</p>" : "");
    if (c.cols) h += '<div class="qc-tw"><table class="qc-t"><thead><tr>' + c.cols.map(function (x) { return "<th scope=\"col\">" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      c.rows.map(function (r) { return "<tr>" + r.map(function (x, k) { return k ? "<td>" + esc(x) + "</td>" : "<th scope=\"row\">" + esc(x) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    else h += '<dl class="qc-v">' + c.rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
    return h + "</div>";
  }
  /* a short follow-up on the same patient, shown once the main question is answered (not scored) */
  function followMount(box, q) {
    var f = q.follow; if (!f || !f.options || !box) return;   /* the per-option drill-down shape is handled by drillMount */
    var ord = f.options.map(function (o, n) { return n; }); for (var k = ord.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = ord[k]; ord[k] = ord[j]; ord[j] = t; }
    var L2 = "ABCDEFGH", w = document.createElement("div"); w.className = "follow";
    w.innerHTML = '<p class="fu-h">Follow-up <span>same patient, not scored</span></p><p class="fu-q">' + esc(f.q) + "</p>" +
      ord.map(function (n, k) { return '<button type="button" class="opt" data-n="' + n + '"><span class="letter">' + L2[k] + "</span><span>" + esc(f.options[n]) + "</span></button>"; }).join("") + '<div class="fu-fb"></div>';
    box.insertBefore(w, box.firstChild);
    var bs = w.querySelectorAll(".opt");
    bs.forEach(function (b) { b.addEventListener("click", function () {
      var pick = +b.dataset.n;
      bs.forEach(function (x) {
        var n = +x.dataset.n; x.disabled = true;
        if (n === f.answer) x.classList.add("correct"); else if (n === pick) x.classList.add("wrong");
        var on = f.notes && f.notes[n]; if (on) x.insertAdjacentHTML("beforeend", '<span class="onote">' + (n === f.answer ? "Correct. " : "Wrong. ") + esc(on) + "</span>");
      });
      if (f.slides) w.querySelector(".fu-fb").innerHTML = slidesHTML({ slides: f.slides });
    }); });
  }
  function caseHTML(q) {
    var c = q.case; if (!c) return "";
    return '<div class="case-box"><p class="case-h"><span>' + esc(c.title) + "</span>" + (c.of > 1 ? "<span>" + c.n + " of " + c.of + "</span>" : "") + '</p>' + (c.mix || c.off ? '<p class="case-tags">' + (c.mix ? "<span>" + esc(c.mix) + "</span>" : "") + (c.off ? '<span class="case-off">Lecture not on the final</span>' : "") + "</p>" : "") + '<p class="case-stem">' + esc(c.stem) + "</p>" +
      (c.src ? '<p class="case-real">A real patient, published in ' + esc(c.src.pub || "a medical journal") + (c.of > 1 ? ". The article and the diagnosis come after the last question.</p>" : ". The article and the diagnosis appear after you answer.</p>") : "") +
      (c.teach ? '<p class="case-real case-teach">Teaching case, built from your lectures.</p>' : "") +
      (c.v && !c.img ? "" : '<figure class="qimg case-img"><img src="' + esc(c.img || "files/cases/" + c.id + ".jpg") + '" alt="Picture for this case" loading="lazy" data-fail="parent"><figcaption>Tap the picture to enlarge it.</figcaption></figure>') + "</div>";
  }
  function qimgHTML(q) {
    return [].concat(q.img).map(function (src) { return '<figure class="qimg"><img src="' + esc(src) + '" alt="Picture for this question" loading="lazy"><figcaption>Tap the picture to enlarge it.</figcaption></figure>'; }).join("");
  }
  document.addEventListener("click", function (e) { var im = e.target.closest && e.target.closest(".qimg img"); if (im) { e.preventDefault(); akZoom(im.src, im.alt); } });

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
    var marks = resume && resume.marks ? resume.marks : [];   /* "Mark" = come back to this question before submitting; kept with the unfinished exam */
    /* set.secsPer: seconds per question (60 by default); 0 means untimed, the clock then counts up */
    var per = set.secsPer == null ? 60 : set.secsPer, untimed = !per, t0 = resume && resume.t0 || Date.now();
    var secs = n * (per || 60), end = resume ? resume.end : Date.now() + secs * 1000, timer = null, over = false, keys = qs.map(qKey).join("|");
    function save() { try { localStorage.setItem(EXAM_KEY, JSON.stringify({ id: set.id, keys: keys, sel: sel, i: i, end: end, t0: t0, marks: marks, m: set.m || null })); } catch (e) {} }
    function leaving(e) { if (!over && document.body.contains(p)) { e.preventDefault(); e.returnValue = ""; } }
    window.addEventListener("beforeunload", leaving);
    function fmt(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60); return m + ":" + ("0" + (s % 60)).slice(-2); }
    function multi(q) { return !set.single && !(q && q.case && q.case.v); }   /* the case bank has one right answer per case: a tap picks it */
    var evb = set.layout === "evalbox", lastSave = new Date();
    if (evb) {
      var offFull = function () { if (!document.body.contains(p) || over) { leaveFull(); window.removeEventListener("hashchange", offFull); } };
      window.addEventListener("hashchange", offFull);
    }
    function fmtH(s) { s = Math.max(0, Math.round(s)); return ("0" + Math.floor(s / 3600)).slice(-2) + ":" + ("0" + Math.floor(s % 3600 / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2); }
    function clock() { return untimed ? (Date.now() - t0) / 1000 : (end - Date.now()) / 1000; }
    function picFor(q, k) {
      var qph = q.img ? qimgHTML(q) : q.m3d ? m3dHTML(q) : q.flow ? flowHTML(q, false) : q.occ ? occHTML(q, false) : q.target ? photoQ(q._lid || set.id, q.target) : "";
      return qph || (q.target && q._fig ? '<div class="diagram-box qfig">' + figureSVG(q._fig, { mode: "quiz", target: q.target, uid: "x" + k, options: q.options }) + "</div>" : "");
    }
    /* EvalBox-style screen: every question on one page, square tick boxes, a pin to come back, Comment opens the report box.
       Ticking only updates the box and the counters, so the page never redraws or jumps. */
    function renderEvb() {
      save();
      var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3l6 6-3 1-4 4 1 5-2 2-4-4-5 5-1-1 5-5-4-4 2-2 5 1 4-4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      var h = '<div class="evb"><div class="evb-top"><div class="evb-head"><div class="evb-who"><span class="evb-name">' + esc(evbUser()) + '</span></div>' +
        '<span class="evb-time" id="xt">' + fmtH(clock()) + '</span><span class="evb-cnt"><b id="evb-n" class="' + (answered() ? "" : "zero") + '">' + answered() + "</b> / " + n + ' questions</span><button type="button" class="evb-fin" id="xsub">Finalize exam &raquo;</button></div>' +
        '<div class="evb-nums">' + qs.map(function (_, k) { return '<button type="button" class="evb-num' + (sel[k].length ? " ok" : "") + (marks[k] ? " pin" : "") + '" data-k="' + k + '">' + (k + 1) + "</button>"; }).join("") + "</div></div>";
      qs.forEach(function (q, k) {
        h += '<section class="evb-q" id="evbq' + k + '" data-k="' + k + '"><div class="evb-qh"><span class="evb-dash"></span><span class="evb-qn">Question ' + (k + 1) + " / " + n + '</span><button type="button" class="evb-pin" data-pin="' + k + '" aria-pressed="' + !!marks[k] + '" aria-label="Pin question ' + (k + 1) + ' to come back to it">' + PIN + '</button><span class="evb-line"></span><span class="evb-type">' + (multi(q) ? "Multiple choice" : "Single choice") + "</span></div>" +
          caseHTML(q) + chartHTML(q) + picFor(q, k) + '<p class="evb-text">' + esc(figQText(q, q._fig)) + "</p>" +
          q.options.map(function (o, m) { var on = sel[k].indexOf(m) > -1; return '<label class="evb-opt"><input type="checkbox" data-q="' + k + '" data-m="' + m + '"' + (on ? " checked" : "") + "><span>" + esc(o) + "</span></label>"; }).join("") +
          '<div class="evb-acts"><button type="button" class="evb-cm" data-cm="' + k + '">Comment <span aria-hidden="true">&#8964;</span></button><button type="button" class="evb-down" data-down="' + k + '" aria-label="Next question">&#xFE3E;</button></div></section>';
      });
      p.innerHTML = h + "</div>";
      centerTarget(p);
      qs.forEach(function (q, k) { if (q.m3d) m3dMount(p.querySelector("#evbq" + k), q); });
      p.querySelectorAll(".evb-opt input").forEach(function (c) { c.onchange = function () {
        var k = +c.dataset.q, m = +c.dataset.m, s = sel[k];
        if (multi(qs[k])) { var at = s.indexOf(m); if (c.checked && at < 0) s.push(m); else if (!c.checked && at > -1) s.splice(at, 1); }
        else { sel[k] = c.checked ? [m] : []; p.querySelectorAll('.evb-opt input[data-q="' + k + '"]').forEach(function (x) { if (x !== c) x.checked = false; }); }
        i = k; lastSave = new Date(); save();
        var nb = p.querySelector("#evb-n"), a = answered(); nb.textContent = a; nb.classList.toggle("zero", !a);
        p.querySelector('.evb-num[data-k="' + k + '"]').classList.toggle("ok", sel[k].length > 0);
      }; });
      p.querySelectorAll(".evb-pin").forEach(function (b) { b.onclick = function () { var k = +b.dataset.pin, on = !marks[k]; marks[k] = on; save(); b.setAttribute("aria-pressed", String(on)); p.querySelector('.evb-num[data-k="' + k + '"]').classList.toggle("pin", on); }; });
      p.querySelectorAll(".evb-cm").forEach(function (b) { b.onclick = function () { var q = qs[+b.dataset.cm]; reportMistake(q, q._lid || set.id); }; });
      function goQ(k) { var el = p.querySelector("#evbq" + k); if (!el) return; var top = p.querySelector(".evb-top").getBoundingClientRect().height; window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - top - 10, behavior: REDUCE ? "auto" : "smooth" }); }
      p.querySelectorAll(".evb-num").forEach(function (b) { b.onclick = function () { goQ(+b.dataset.k); }; });
      p.querySelectorAll(".evb-down").forEach(function (b) { b.onclick = function () { goQ(Math.min(n - 1, +b.dataset.down + 1)); }; });
      p.querySelector("#xsub").onclick = function () { submit(false); };
      /* the number of the question in view is underlined, as on the exam platform */
      function spy() {
        if (!p.isConnected || over) { window.removeEventListener("scroll", spy); return; }
        var top = p.querySelector(".evb-top"); if (!top) return; var lim = top.getBoundingClientRect().bottom + 40, cur = 0;
        p.querySelectorAll(".evb-q").forEach(function (q) { if (q.getBoundingClientRect().top <= lim) cur = +q.dataset.k; });
        p.querySelectorAll(".evb-num").forEach(function (b) { b.classList.toggle("cur", +b.dataset.k === cur); });
      }
      window.addEventListener("scroll", spy, { passive: true }); spy();
    }
    function answered() { return sel.filter(function (s) { return s.length; }).length; }
    /* the name on the bar: the Sina account username, otherwise User + a number from 1 to 1000 kept on this device */
    function evbUser() {
      var a = store.get("sina:acct", null); if (a && a.user) return a.user;
      var u = store.get("sina:evbUser", null);
      if (!u) { u = "User" + (1 + Math.floor(Math.random() * 1000)); store.set("sina:evbUser", u); }
      return u;
    }
    function render() {
      if (evb) return renderEvb();
      save();
      var q = qs[i], qfig = q._fig, qph = q.img ? qimgHTML(q) : q.m3d ? m3dHTML(q) : q.flow ? flowHTML(q, false) : q.occ ? occHTML(q, false) : q.target ? photoQ(q._lid || set.id, q.target) : "";
      var pic = qph || (q.target && qfig ? '<div class="diagram-box qfig">' + figureSVG(qfig, { mode: "quiz", target: q.target, uid: "x" + i, options: q.options }) + "</div>" : "");
      p.innerHTML = '<div class="exam-bar"><span class="exam-time" id="xt">' + (untimed ? fmt((Date.now() - t0) / 1000) : fmt((end - Date.now()) / 1000)) + '</span><span class="meta"></span><button class="btn small primary" id="xsub">Submit</button></div>' +
        '<div class="exam-grid">' + qs.map(function (_, k) { return '<button class="xg' + (k === i ? " cur" : "") + (sel[k].length ? " done" : "") + (marks[k] ? " mk" : "") + '" data-k="' + k + '"' + (marks[k] ? ' aria-label="Question ' + (k + 1) + ', marked"' : "") + '>' + (k + 1) + "</button>"; }).join("") + "</div>" +
        '<div class="xtools"><button type="button" class="qb-mark" id="xmark" aria-pressed="' + !!marks[i] + '" title="Mark this question to come back to it before you submit">' + CHK + "<span>" + (marks[i] ? "Marked" : "Mark") + '</span></button></div>' +
        (q._off || q._fin || q.extra || (q.src && srcSection(q, set.id) < 0) || repeatHTML(q) ? '<p class="qhead">' + (q.src && srcSection(q, set.id) < 0 ? '<span class="qsrc">' + esc(q.src) + "</span>" : "") + (q.seen ? '<span class="qfrom">' + esc(q.seen) + "</span>" : "") + (q._off ? '<span class="qoff">Not on the midterm</span>' : "") + (q._fin ? '<span class="qoff">Not on the final</span>' : "") + (q.extra ? '<span class="qoff qextra">' + esc(q.extra) + "</span>" : "") + repeatHTML(q) + "</p>" : "") + caseHTML(q) + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, qfig)) + "</p>" + pic +
        q.options.map(function (o, k) { var on = sel[i].indexOf(k) > -1; return '<button class="opt' + (on ? " picked" : "") + '" data-n="' + k + '" aria-pressed="' + on + '"><span class="letter">' + LET[k].toUpperCase() + "</span><span>" + esc(o) + "</span></button>"; }).join("") +
        '<div class="qnav"><button class="btn" id="xp"' + (i ? "" : " disabled") + '>&larr; Previous</button><button class="btn" id="xn">' + (i + 1 < n ? "Next &rarr;" : "Review and submit") + "</button></div>" +
        '<div class="rep-line x-rep"><button type="button" class="ico-btn q-rep" id="xrep" aria-label="Report a mistake in this question" data-tip="Report a mistake in this question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
      centerTarget(p); m3dMount(p, q);
      p.querySelectorAll(".opt").forEach(function (b) { b.onclick = function () {
        var k = +b.dataset.n, s = sel[i];
        if (multi(qs[i])) { var at = s.indexOf(k); if (at > -1) s.splice(at, 1); else s.push(k); } else sel[i] = s[0] === k ? [] : [k];
        render(); }; });
      p.querySelectorAll(".xg").forEach(function (b) { b.onclick = function () { i = +b.dataset.k; render(); }; });
      /* Mark changes only the button and the grid square, so nothing on the page moves */
      p.querySelector("#xmark").onclick = function () {
        var on = !marks[i]; marks[i] = on; save();
        this.setAttribute("aria-pressed", String(on)); this.querySelector("span").textContent = on ? "Marked" : "Mark";
        var g = p.querySelector('.xg[data-k="' + i + '"]'); if (g) { g.classList.toggle("mk", on); if (on) g.setAttribute("aria-label", "Question " + (i + 1) + ", marked"); else g.removeAttribute("aria-label"); }
      };
      /* the report box shows only the question, never the answer, so it can be used during the exam */
      p.querySelector("#xrep").onclick = function () { reportMistake(qs[i], qs[i]._lid || set.id); };
      p.querySelector("#xp").onclick = function () { i--; render(); };
      p.querySelector("#xn").onclick = function () { if (i + 1 < n) { i++; render(); } else submit(false); };
      p.querySelector("#xsub").onclick = function () { submit(false); };
    }
    function tick() { var left = (end - Date.now()) / 1000, el = document.getElementById("xt"); if (!el) { clearInterval(timer); return; }
      if (untimed) { el.textContent = evb ? fmtH((Date.now() - t0) / 1000) : fmt((Date.now() - t0) / 1000); return; }
      el.textContent = evb ? fmtH(left) : fmt(left); el.classList.toggle("low", left < 120); if (left <= 0 && !over) submit(true); }
    function submit(auto) {
      if (!auto) {
        var blank = sel.filter(function (s) { return !s.length; }).length, mk = marks.filter(Boolean).length;
        var warn = (blank ? blank + " question" + (blank > 1 ? "s are" : " is") + " unanswered. " : "") + (mk ? mk + " question" + (mk > 1 ? "s are" : " is") + " still marked. " : "");
        if (!confirm(warn ? warn + "Submit anyway?" : "Submit the exam?")) return;
      }
      over = true; clearInterval(timer); window.removeEventListener("beforeunload", leaving); if (evb) leaveFull();
      try { localStorage.removeItem(EXAM_KEY); } catch (e) {}
      var score = 0, used = untimed ? (Date.now() - t0) / 1000 : secs - Math.max(0, (end - Date.now()) / 1000);
      var res = qs.map(function (q, k) { var ans = q.answers || [q.answer], s = sel[k], ok = s.length === ans.length && s.every(function (x) { return ans.indexOf(x) > -1; }); score += qPoints(q, s); if (s.length) trackAnswer(q, set.id, ok); return ok; });   /* a question left blank was never answered: it is not saved as a mistake */
      score = Math.round(score * 100) / 100;
      var pct = Math.round(score / n * 100);
      p.innerHTML = '<div class="exam-result"><p class="meta">' + (auto ? "Time is up." : "Exam submitted.") + " Time used: " + fmt(used) + '</p>' + scoreRevealHTML(score, n) +
        '<div class="row"><button class="btn primary" id="xr-wrong">Show wrong answers (' + res.filter(function (x) { return !x; }).length + ')</button><button class="btn" id="xr-all">Show all answers</button>' + (res.some(function (x, k) { return !x && sel[k].length; }) ? '<button class="btn" id="xr-redo">Redo my mistakes as a quiz</button>' : "") + (back ? '<button class="btn" id="xr-back">Back</button>' : "") + '</div>' + (S.api && set.paper ? lbPostHTML() : "") + weakHTML(qs.filter(function (q, k) { return !res[k] && sel[k].length; }).map(function (q) { return { q: q, lid: set.id }; })) + '</div><div id="xrev"></div>';
      if (S.api && set.paper) lbPostWire(p, set.id, score, n, Math.round(used));
      try { document.dispatchEvent(new CustomEvent("sina:examend", { detail: { lec: set.id, qs: qs, oks: res, sel: sel, paper: !!set.paper || set.id === "pastmix", panel: p } })); } catch (e) {}
      scoreReveal(p, score, n);
      function review(onlyWrong) {
        p.querySelector("#xrev").innerHTML = qs.map(function (q, k) {
          if (onlyWrong && res[k]) return "";
          var ans = q.answers || [q.answer], s = sel[k];
          return '<div class="rev-item"><p class="qhead">Question ' + (k + 1) + (s.length ? "" : " · not answered") + (marks[k] ? " · marked" : "") + '<button type="button" class="ico-btn q-rep xr-rep" data-rk="' + k + '" aria-label="Report a mistake in question ' + (k + 1) + '" data-tip="Report a mistake in this question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></p>' + caseHTML(q) + chartHTML(q) + '<p class="qtext">' + esc(figQText(q, q._fig)) + "</p>" + (q.flow ? flowHTML(q, true) : q.occ ? occHTML(q, true) : "") +
            q.options.map(function (o, m) { var om = optMark(ans, s, m), cls = om.cls, tag = om.tag;
              return '<div class="opt static' + cls + '"><span class="letter">' + LET[m].toUpperCase() + "</span><span>" + esc(o) + "</span>" + tag + (optNote(q, m) ? '<span class="onote">' + esc(optNote(q, m)) + "</span>" : "") + "</div>"; }).join("") +
            qxHTML(q, q._lid, caseSrcHTML(q) + signHTML(q.sign) + ansFigHTML(q)) + "</div>";
        }).join("") || '<p class="src">No wrong answers. Well done.</p>';
        p.querySelectorAll(".xr-rep").forEach(function (b) { b.onclick = function () { var q = qs[+b.dataset.rk]; reportMistake(q, q._lid || set.id); }; });
      }
      p.querySelector("#xr-wrong").onclick = function () { review(true); };
      /* the wrong and blank questions again, as a normal quiz: answer, then the explanation after each one */
      var rd = p.querySelector("#xr-redo");
      if (rd) rd.onclick = function () {
        var miss = qs.filter(function (q, k) { return !res[k] && sel[k].length; }).map(function (q) { var c = {}; for (var f in q) c[f] = q[f]; return c; });
        p.innerHTML = '<div class="xredo"><h2>Redo your mistakes</h2><p class="meta">' + miss.length + " question" + (miss.length > 1 ? "s" : "") + " you got wrong. Each one shows the answer and the explanation once you check it.</p><div id=\"xredo\"></div></div>";
        questionsPanel(p.querySelector("#xredo"), { id: set.id + ":redo", mcqs: miss, _title: "Mistakes from your " + (set.title || "exam").toLowerCase() });
        window.scrollTo(0, p.getBoundingClientRect().top + window.scrollY - 90);
      };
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




  /* ---------- Mock exams (#/mocks): a new paper on every start, split like the real one (js/data/blueprint.js) ----------
     Fresh: questions that never came up in a past paper. Likely: questions from 2+ past exams first. Clinical: case bank only.
     My weak spots: the student's wrong answers, then their lowest-scoring lectures. Build your own: blocks, length, sources. */
  var MOCK_MODES = [
    { id: "fresh", t: "Fresh", d: "Questions that target topics which never came up in past papers. Testing your comprehension of the subject instead of what you remember." },
    { id: "likely", t: "Likely", d: "Questions that came up in two or more past exams first, then other past paper questions." },
    { id: "clinical", t: "Clinical", d: "Clinical cases from the case bank, one question each." },
    { id: "weak", t: "My weak spots", d: "Questions you got wrong + the lectures you scored the lowest in." }
  ];
  var mockLast = null;
  function mockLayout() { return store.get("sina:mocklayout", "sina") === "evalbox" ? "evalbox" : "sina"; }
  function mockBlocks(sb) {
    var bp = (S.blueprint || {})[sb.id], off = S.offExam || [], groups = sb.groups || [];
    function ok(id) { return !!S.lectures[id] && off.indexOf(id) < 0; }
    if (!bp) {   /* no repartition for this subject: one block per lecture group, sharing the paper evenly */
      var gs = groups.filter(function (g) { return (g.items || []).some(function (it) { return ok(it.id); }); });
      return { n: 50, known: false, blocks: gs.map(function (g) { return { name: g.name, w: 100 / gs.length, lecs: g.items.map(function (it) { return it.id; }).filter(ok) }; }) };
    }
    return { n: bp.n, known: true, blocks: bp.blocks.map(function (b) {
      var lecs = (b.l || []).slice();
      if (b.g) groups.forEach(function (g) { if (b.g.indexOf(g.name) > -1) (g.items || []).forEach(function (it) { if (lecs.indexOf(it.id) < 0) lecs.push(it.id); }); });
      return { name: b.name, w: b.w, lecs: lecs.filter(ok) };
    }).filter(function (b) { return b.lecs.length; }) };
  }
  /* how many questions each block gets out of n, by its weight (largest remainder, so they always add up to n) */
  function mockQuota(blocks, n) {
    var tw = blocks.reduce(function (a, b) { return a + b.w; }, 0) || 1, out = [], given = 0, rem = [];
    blocks.forEach(function (b, i) { var x = n * b.w / tw; out[i] = Math.floor(x); given += out[i]; rem.push({ i: i, r: x - out[i] }); });
    rem.sort(function (a, b) { return b.r - a.r; }).forEach(function (x) { if (given < n) { out[x.i]++; given++; } });
    return out;
  }
  function mockPools(sb) {
    var B = mockBlocks(sb), rs = S.repeatSeen || {}, lecBlk = {}, seen = {}, stems = {};
    B.blocks.forEach(function (b, bi) { b.fresh = []; b.past = []; b.rep = []; b.cases = []; b.lecs.forEach(function (l) { lecBlk[l] = bi; }); });
    function put(q, lid, from) {
      var bi = lecBlk[lid]; if (bi == null || !q.options || q.options.length < 3 || q.flow || q.occ || q.m3d) return;   /* yes/no items (from practice tests) are not exam questions */
      var k = qKey(q); if (seen[k] || qIgnored(k) || qOffFin(lid, q)) return; seen[k] = 1;
      /* one question per stem in a mock: past papers repeat the same stem with reworded options across years, and the lecture bank keeps copies */
      var st = String(q.q || "").toLowerCase().replace(/^regarding\s+/, "").replace(/[^a-z0-9]+/g, " ").trim();
      if (stems[st]) return; stems[st] = 1;
      var d = {}; for (var f in q) d[f] = q[f];
      d._k = k; d._lid = lid; d._blk = bi; if (from) { d._from = from; d.seen = from; }
      var b = B.blocks[bi];
      (rs[k] && rs[k].n >= 2 ? b.rep : from || q.origin || rs[k] ? b.past : b.fresh).push(d);
    }
    /* past papers first, so a question asked in an exam keeps the name of its paper */
    (S.papers || []).forEach(function (x) {
      if (x.subject !== sb.id || /-sina-/.test(x.id) || !x.questions) return;
      x.questions.forEach(function (q) { var lid = (S.paperLec || {})[qKey(q)]; if (lid) put(q, lid, ppLabel(x)); });
    });
    B.blocks.forEach(function (b) { b.lecs.forEach(function (l) { (S.lectures[l].mcqs || []).concat((S.repeatByLec || {})[l] || []).forEach(function (q) { put(q, l, null); }); }); });
    (S.vbank || []).forEach(function (c) {
      var bi = lecBlk[c.lecs[0]]; if (bi == null || vbOff(c)) return;
      var d = vbItem(c); d._blk = bi; d._lid = c.lecs[0]; B.blocks[bi].cases.push(d);
    });
    return B;
  }
  /* takes up to want questions, spread over the lectures in turn, questions not yet seen first */
  function mockTake(list, want, used) {
    var a = store.get("sina:asked", {}), by = {}, ids = [], out = [], i = 0;
    list.forEach(function (q) { if (used[q._k]) return; if (!by[q._lid]) { by[q._lid] = []; ids.push(q._lid); } by[q._lid].push(q); });
    ids = shuffle(ids);
    ids.forEach(function (id) { by[id] = shuffle(by[id]).sort(function (x, y) { return (a[x._k] || 0) - (a[y._k] || 0); }); });
    while (out.length < want && ids.length) {
      var at = i % ids.length, q = by[ids[at]].shift();
      if (!q) { ids.splice(at, 1); continue; }
      if (!used[q._k]) { used[q._k] = 1; out.push(q); }
      i++;
    }
    return out;
  }
  function mockAnswered(B) {
    var st = store.get("sina:stats", {}), n = 0;
    B.blocks.forEach(function (b) { b.lecs.forEach(function (l) { if (st[l]) n += st[l][0]; }); });
    return n;
  }
  function mockMake(sb, mode, cfg) {
    var B = mockPools(sb), used = {}, out = [], n = cfg && cfg.n || B.n, info = { rep: 0 };
    var pick = B.blocks.map(function (b, i) { return i; }).filter(function (i) { return !cfg || !cfg.blocks || cfg.blocks.indexOf(i) > -1; });
    var blocks = pick.map(function (i) { return B.blocks[i]; });
    if (mode === "weak") {
      var mk = store.get("sina:mistakes", {}), st = store.get("sina:stats", {}), all = [], lecs = [];
      blocks.forEach(function (b) { all = all.concat(b.fresh, b.past, b.rep); });
      out = mockTake(all.filter(function (q) { return mk[q._k]; }), n, used);
      info.wrong = out.length;
      blocks.forEach(function (b) { b.lecs.forEach(function (l) { var e = st[l]; if (e && e[0] >= 5) lecs.push({ l: l, a: e[1] / e[0] }); }); });
      lecs.sort(function (x, y) { return x.a - y.a; });
      var low = lecs.slice(0, Math.max(3, Math.ceil(lecs.length / 3))).map(function (x) { return x.l; });
      if (out.length < n) out = out.concat(mockTake(all.filter(function (q) { return low.indexOf(q._lid) > -1; }), n - out.length, used));
      if (out.length < n) out = out.concat(mockTake(all, n - out.length, used));
    } else {
      var quota = mockQuota(blocks, n);
      blocks.forEach(function (b, j) {
        var src = cfg && cfg.src || [], order;
        if (mode === "fresh") order = [b.fresh, b.past, b.rep];
        else if (mode === "likely") order = [b.rep, b.past, b.fresh];
        else if (mode === "clinical") order = [b.cases];
        else order = [src.indexOf("rep") > -1 ? b.rep : [], src.indexOf("past") > -1 ? b.past : [], src.indexOf("fresh") > -1 ? b.fresh : [], src.indexOf("cases") > -1 ? b.cases : []];
        var got = [];
        if (mode === "build") got = mockTake([].concat.apply([], order), quota[j], used);   /* sources mixed in the proportions they have */
        else order.forEach(function (L) { if (got.length < quota[j]) got = got.concat(mockTake(L, quota[j] - got.length, used)); });
        out = out.concat(got);
      });
    }
    var rs = S.repeatSeen || {};
    out.forEach(function (q) { if (rs[q._k] && rs[q._k].n >= 2) info.rep++; });
    return { qs: shuffle(out).map(shuffleQ), blocks: B.blocks, info: info };
  }
  function mockStart(sb, mode, cfg) {
    var m = mockMake(sb, mode, cfg), title = mode === "build" ? "Your mock" : MOCK_MODES.filter(function (x) { return x.id === mode; })[0].t + " mock";
    if (!m.qs.length) return;
    if (mockLayout() === "evalbox") goFull();   /* EvalBox style runs full screen, like the exam; it closes when the exam is submitted or left */
    try { history.pushState(null, "", "#/mocks/run"); } catch (e) {}
    setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/mocks">Mock exams</a> / ' + esc(title) + '</p><div class="quiz-top"><a class="btn small-btn" href="#/mocks">&larr; Mock exams</a><span class="meta">' + esc(sb.name || sb.id) + " · " + m.qs.length + " questions" +
      (mode === "likely" ? " · " + m.info.rep + " came up in 2+ exams" : "") + '</span></div><div id="quiz"></div></div>', title);
    try { localStorage.removeItem(EXAM_KEY); } catch (e) {}
    /* the questions exactly as shown (options already shuffled), so an unfinished mock can be resumed later */
    try { localStorage.setItem(MOCK_QS, JSON.stringify({ id: "mock:" + sb.id + ":" + mode, qs: m.qs })); } catch (e) {}
    mockLast = { sid: sb.id, mode: mode, names: m.blocks.map(function (b) { return b.name; }) };
    examPanel(document.getElementById("quiz"), { id: "mock:" + sb.id + ":" + mode, mcqs: m.qs, secsPer: cfg && cfg.untimed ? 0 : 60, single: mode === "clinical", layout: mockLayout(), title: title,
      m: { sid: sb.id, mode: mode, names: mockLast.names, secsPer: cfg && cfg.untimed ? 0 : 60, single: mode === "clinical", layout: mockLayout(), title: title } }, function () { location.hash = "#/mocks"; });
  }
  /* an unfinished mock (the student went to another page): rebuilt from the saved question keys, answers and timer kept */
  var MOCK_QS = "sinaui:mockqs";
  function mockSaved() {
    var sv = null, mq = null; try { sv = JSON.parse(localStorage.getItem(EXAM_KEY) || "null"); mq = JSON.parse(localStorage.getItem(MOCK_QS) || "null"); } catch (e) {}
    if (!sv || !/^mock:/.test(sv.id || "") || !sv.m || !sv.sel || !mq || mq.id !== sv.id || !mq.qs || mq.qs.length !== sv.sel.length) return null;
    if (mq.qs.map(qKey).join("|") !== sv.keys) return null;   /* the saved answers belong to exactly these questions */
    var sb = (examSubjects() || []).filter(function (x) { return x.id === sv.m.sid; })[0]; if (!sb) return null;
    return { sv: sv, sb: sb, qs: mq.qs };
  }
  function mockResume(r) {
    var m = r.sv.m;
    try { history.pushState(null, "", "#/mocks/run"); } catch (e) {}
    setView('<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / <a href="#/mocks">Mock exams</a> / ' + esc(m.title) + '</p><div class="quiz-top"><a class="btn small-btn" href="#/mocks">&larr; Mock exams</a><span class="meta">' + esc(r.sb.name || r.sb.id) + '</span></div><div id="quiz"></div></div>', m.title);
    if (m.layout === "evalbox") goFull();
    mockLast = { sid: m.sid, mode: m.mode, names: m.names || [] };
    examPanel(document.getElementById("quiz"), { id: r.sv.id, mcqs: r.qs, secsPer: m.secsPer, single: m.single, layout: m.layout, title: m.title, m: m }, function () { location.hash = "#/mocks"; }, r.sv);
  }
  /* after a mock: the score by exam block, and where the most points were lost */
  document.addEventListener("sina:examend", function (e) {
    var d = e.detail || {}; if (!/^mock:/.test(d.lec || "") || !mockLast) return;
    var rows = {}, order = [], worst = null;
    /* points as the faculty marks them (1, 0.5 or 0), and blanks counted apart, so an unfinished mock reads honestly */
    var sel0 = d.sel || [], pts = function (x) { return Math.round(x * 10) / 10; };
    d.qs.forEach(function (q, k) { var b = q._blk; if (b == null) return; if (!rows[b]) { rows[b] = { n: 0, p: 0, blank: 0 }; order.push(b); } rows[b].n++; var s0 = sel0[k] || []; if (!s0.length) rows[b].blank++; else rows[b].p += qPoints(q, s0); });
    order.sort(function (a, b) { return a - b; });
    order.forEach(function (b) { var lost = rows[b].n - rows[b].blank - rows[b].p; if (lost > 0 && (!worst || lost > worst.lost)) worst = { b: b, lost: lost }; });
    var html = '<section class="mk-res"><h2>By exam block</h2><table class="pp-tbl"><thead><tr><th scope="col">Block</th><th scope="col">Points</th></tr></thead><tbody>' +
      order.map(function (b) { var r = rows[b]; return '<tr><th scope="row">' + esc(mockLast.names[b] || "") + "</th><td>" + pts(r.p) + " / " + r.n + " (" + Math.round(r.p / r.n * 100) + "%)" + (r.blank ? ' <span class="meta">· ' + r.blank + " left blank</span>" : "") + "</td></tr>"; }).join("") + "</tbody></table>" +
      (worst ? '<p class="mk-worst">Among the questions you answered, you lost the most points in <b>' + esc(mockLast.names[worst.b] || "") + "</b>: " + pts(worst.lost) + " of " + (rows[worst.b].n - rows[worst.b].blank) + ".</p>" : "") + "</section>";
    var box = d.panel && d.panel.querySelector(".exam-result .row");
    if (box) box.insertAdjacentHTML("beforebegin", html);
    var right = d.oks.filter(Boolean).length, hist = store.get("sina:mocks", []);
    hist.unshift({ s: mockLast.sid, m: mockLast.mode, r: right, n: d.qs.length, t: Date.now() }); store.set("sina:mocks", hist.slice(0, 30));
  });
  var MOCK_SRC = [["rep", "Repeated in exams"], ["past", "Past papers"], ["fresh", "Never in a past paper"], ["cases", "Clinical cases"]];
  function mocksView() {
    var subs = examSubjects().filter(function (s) { return mockBlocks(s).blocks.length; });
    var head = '<div class="wrap cb mk"><p class="crumbs"><a href="#/">Home</a> / Mock exams</p>';
    if (!subs.length) { setView(head + "<h1>Mock exams</h1><p>No subject of this year has questions to build a mock from yet.</p></div>", "Mock exams"); return; }
    var pickId = store.get("sina:mocksub", ""), sb = subs.filter(function (x) { return x.id === pickId; })[0] || subs[0];
    var cfg = store.get("sina:mockcfg", {}) || {}, B = mockPools(sb), quota = mockQuota(B.blocks, B.n);
    if (cfg.sid !== sb.id) cfg = { sid: sb.id, blocks: B.blocks.map(function (b, i) { return i; }), n: B.n, src: ["rep", "past", "fresh"], untimed: false };
    function tot(f) { return B.blocks.reduce(function (a, b) { return a + b[f].length; }, 0); }
    var nFresh = tot("fresh"), nRep = tot("rep"), nPast = tot("past"), nCases = tot("cases"), answered = mockAnswered(B), last = store.get("sina:mocks", []).filter(function (x) { return x.s === sb.id; })[0];
    var avail = {
      fresh: [nFresh > 0, nFresh + " questions to draw from." + (nFresh < B.n ? " Past paper questions fill the rest." : "")],
      likely: [nRep + nPast > 0, !(nRep + nPast) ? "No past paper questions for this subject yet" : !nRep ? "No question has come up in 2+ exams yet. It draws from " + nPast + " past paper questions." : nRep + " questions came up in 2+ exams." + (nRep < B.n ? " The rest come from past papers." : "")],
      clinical: [nCases > 0, nCases ? nCases + " cases to draw from." : "No clinical cases for this subject yet."],
      weak: [answered >= 20, answered >= 20 ? "Built from your answers so far." : "Answer at least 20 questions in this subject first. You have answered " + answered + "."]
    };
    function seg(k, opts, cur) { return '<div class="pq-seg" role="group" data-k="' + k + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (String(o[0]) === String(cur)) + '">' + o[1] + "</button>"; }).join("") + "</div>"; }
    var bq = mockQuota(cfg.blocks.map(function (i) { return B.blocks[i]; }).filter(Boolean), cfg.n);
    var html = head + '<h1>Mock exams</h1><button type="button" class="pq-link tour-again" id="mk-how">How it works</button>' +
      '<label class="mk-sub"><span class="cb-l">Subject</span><select id="mk-sub">' + subs.map(function (x) { return '<option value="' + x.id + '"' + (x === sb ? " selected" : "") + ">" + esc(x.name || x.id) + "</option>"; }).join("") + "</select></label>" +
      '<div class="mk-sub mk-lay"><span class="cb-l">Exam screen</span>' + seg("lay", [["sina", "Sina"], ["evalbox", "EvalBox style"]], mockLayout()) + '<span class="meta">' + (mockLayout() === "evalbox" ? "All questions just like the real exam." : "One question at a time.") + "</span></div>" +
      '<section class="cb-box mk-bp"><h2>The real paper</h2><p>' + (B.known ? "This is how the real paper splits its questions, as of 28 Dec 2026." : "There is no official split for this subject yet. The blocks share the questions evenly.") + '</p><p class="meta">' + B.n + ' questions split into the following:</p><div class="mk-bar">' +
      B.blocks.map(function (b, i) { var tw = B.blocks.reduce(function (a, x) { return a + x.w; }, 0) || 1; return '<span class="mk-seg" style="flex:' + quota[i] + '"><span class="mk-num"><b>' + quota[i] + "</b><small>" + Math.round(b.w / tw * 100) + "%</small></span>" + esc(b.name) + "</span>"; }).join("") + "</div>" +
      (last ? '<p class="meta">Your last mock in this subject: ' + last.r + " / " + last.n + ".</p>" : "") + "</section>" +
      '<div class="mk-cards">' + MOCK_MODES.map(function (m) { var a = avail[m.id];
        return '<section class="cb-box mk-card"><div class="mk-ct"><h2>' + m.t + "</h2><p>" + m.d + '</p><p class="meta">' + esc(a[1]) + '</p></div><button type="button" class="btn primary mk-go" data-m="' + m.id + '"' + (a[0] ? "" : " disabled") + ">Start</button></section>"; }).join("") + "</div>" +
      '<section class="cb-box mk-build"><h2>Build your own</h2>' +
      '<div class="cb-row"><span class="cb-l">Blocks</span><div class="cb-fs">' + B.blocks.map(function (b, i) { var on = cfg.blocks.indexOf(i) > -1; return '<button type="button" class="cb-t" data-b="' + i + '" aria-pressed="' + on + '"><span>' + esc(b.name) + "</span></button>"; }).join("") + "</div></div>" +
      '<div class="cb-row"><span class="cb-l">Questions</span>' + seg("n", [[25, "25"], [50, "50"]], cfg.n) + "</div>" +
      '<div class="cb-row"><span class="cb-l">From</span><div class="cb-fs">' + MOCK_SRC.map(function (x) { var on = cfg.src.indexOf(x[0]) > -1; return '<button type="button" class="cb-t" data-s="' + x[0] + '" aria-pressed="' + on + '"><span>' + x[1] + "</span></button>"; }).join("") + "</div></div>" +
      '<div class="cb-row"><span class="cb-l">Timer</span>' + seg("t", [["timed", "1 min a question"], ["untimed", "Untimed"]], cfg.untimed ? "untimed" : "timed") + "</div>" +
      '<p class="meta">' + (cfg.blocks.length ? cfg.blocks.map(function (i, j) { return bq[j] + " " + esc(B.blocks[i].name); }).join(", ") : "Pick at least one block") + '</p>' +
      '<div class="row"><button type="button" class="btn primary" id="mk-build"' + (cfg.blocks.length && cfg.src.length ? "" : " disabled") + ">Start my mock</button></div></section>" +
      '<p class="src">Every mock is new and puts the questions you have not seen first. Answers and your score per block come at the end.</p></div>';
    setView(html, "Mock exams");
    var root = document.querySelector(".mk");
    var unf = mockSaved();
    if (unf) {
      var sv = unf.sv, done = sv.sel.filter(function (x) { return x && x.length; }).length, left = sv.m.secsPer ? Math.round((sv.end - Date.now()) / 1000) : null;
      var bar = document.createElement("section"); bar.className = "mk-unf"; bar.setAttribute("role", "status");
      bar.innerHTML = "<div><b>You have an unfinished mock.</b> " + esc(sv.m.title) + " · " + esc(unf.sb.name || unf.sb.id) + " · " + done + " of " + sv.sel.length + " answered" +
        (left === null ? "" : left > 0 ? " · " + Math.floor(left / 60) + " min left" : " · time is up") + '</div><div class="row"><button type="button" class="btn primary" id="mk-res">' + (left !== null && left <= 0 ? "See my result" : "Resume") + '</button><button type="button" class="btn" id="mk-drop">Discard</button></div>';
      var h1 = root.querySelector("h1"); h1.parentNode.insertBefore(bar, h1.nextSibling);
      bar.querySelector("#mk-res").onclick = function () { mockResume(unf); };
      bar.querySelector("#mk-drop").onclick = function () { if (!confirm("Discard this mock? Your answers in it will be lost.")) return; try { localStorage.removeItem(EXAM_KEY); } catch (e) {} bar.remove(); };
    }
    function save() { store.set("sina:mockcfg", cfg); }
    root.querySelector("#mk-sub").onchange = function () { store.set("sina:mocksub", this.value); mocksView(); };
    root.querySelectorAll(".mk-lay .pq-seg button").forEach(function (b) { b.onclick = function () { store.set("sina:mocklayout", b.dataset.v); mocksView(); }; });
    root.querySelectorAll(".mk-go").forEach(function (b) { b.onclick = function () { mockStart(sb, b.dataset.m); }; });
    root.querySelectorAll(".mk-build .cb-t").forEach(function (b) { b.onclick = function () {
      var list = b.dataset.b != null ? cfg.blocks : cfg.src, v = b.dataset.b != null ? +b.dataset.b : b.dataset.s, at = list.indexOf(v);
      if (at > -1) list.splice(at, 1); else list.push(v); list.sort(); save(); mocksView(); }; });
    root.querySelectorAll(".mk-build .pq-seg").forEach(function (sg) { sg.querySelectorAll("button").forEach(function (b) { b.onclick = function () {
      if (sg.dataset.k === "n") cfg.n = +b.dataset.v; else cfg.untimed = b.dataset.v === "untimed"; save(); mocksView(); }; }); });
    root.querySelector("#mk-build").onclick = function () { save(); mockStart(sb, "build", cfg); };
    root.querySelector("#mk-how").onclick = function () { coach("mocks", MOCK_TOUR, true); };
    coach("mocks", MOCK_TOUR);
  }
  var MOCK_TOUR = [
    { t: "Mock exams", b: "Mock exams are built so you can practise every point the exam can ask about and do well across the whole subject." },
    { el: ".mk-bp", t: "The real paper", b: "This is how the questions are shared out on the real paper. Every mock keeps the same split." },
    { el: ".mk-cards", t: "Four ready-made mocks", b: '"Fresh" tests your understanding. "Likely" drills the questions that keep coming back. "Clinical" uses cases. "My weak spots" goes after your mistakes.' },
    { el: ".mk-build", t: "Build your own", b: "Pick the blocks you want, the number of questions and where they come from." },
    { t: "Your result", b: "At the end you get your score per block and the block where you lost the most points. Here is an example.",
      x: '<table class="pp-tbl coach-ex"><thead><tr><th scope="col">Block</th><th scope="col">Right</th></tr></thead><tbody><tr><th scope="row">Neuroanatomy</th><td>18 / 25 (72%)</td></tr><tr><th scope="row">ENT</th><td>7 / 10 (70%)</td></tr><tr><th scope="row">Maxillofacial</th><td>6 / 8 (75%)</td></tr><tr><th scope="row">Eye</th><td>4 / 7 (57%)</td></tr></tbody></table><p class="mk-worst">You lost the most points in <b>Neuroanatomy</b>: 7 of 25.</p>' }
  ];

  /* ---------- tours for the main features: each runs once, the first time its page opens ---------- */
  function tourOpen(sel) { var e = document.querySelector(sel); if (e && e.options) { e.size = e.options.length; e.classList.add("tour-open"); } }
  function tourOpts(on) { var b = document.getElementById("qt-opts"), o = document.querySelector(".qt-optbtn"); if (b && o) { b.hidden = !on; o.setAttribute("aria-expanded", String(on)); } }
  function tourShut(sel) { var e = document.querySelector(sel); if (e) { e.removeAttribute("size"); e.classList.remove("tour-open"); } }
  var TOURS = [
    { key: "practice", when: function (h) { return /^#\/(subject\/[^/]+\/questions|practice\/)/.test(h) && document.querySelector(".qt-which"); }, steps: [
      { el: ".qt-which", pre: function () { tourOpen(".qt-which"); }, post: function () { tourShut(".qt-which"); }, t: "Which questions", b: 'Pick which questions you get. "Not seen" gives you the ones you haven\'t done yet. "Still wrong" brings back the ones you missed.' },
      { el: ".qt-which", pre: function () { tourOpen(".qt-which"); }, post: function () { tourShut(".qt-which"); }, t: "Repeated in past papers", b: '"Repeated in past papers" keeps only the questions that already came up in exams.' },
      { el: ".qt-opts", opt: true, pre: function () { tourOpts(true); }, post: function () { tourOpts(false); }, t: "Options", b: '"Options" has the rest. Each one has a line under it that says what it does.' },
      { el: ".fin-tgl", opt: true, pre: function () { tourOpts(true); }, post: function () { tourOpts(false); }, t: "Not on the final", b: '"Leave out questions not on the final" hides what the teacher said won\'t be asked.' },
      { el: "#wubtn", opt: true, pre: function () { tourOpts(true); }, post: function () { tourOpts(false); }, t: "Warm up first", b: '"Warm up first" runs a few flashcards before the quiz so the lecture is fresh in your head.' },
      { el: "#qmenu", opt: true, t: "The ⋯ button", b: 'The "⋯" button on a question lets you make a flashcard from it, edit your own copy, hide it or report a mistake.' },
      { el: "#qmark", opt: true, t: "Save", b: '"Save" keeps a question in your "Saved" list so you can come back to it later.' }
    ] },
    { key: "casebank", when: function (h) { return /^#\/casebank\/?$/.test(h) && document.querySelector(".cb-head"); }, steps: [
      { el: ".cb-head", t: "Case bank", b: "Short clinical cases with one question each. Most are real patients from published case reports." },
      { el: ".cb .cb-box", t: "Subjects and topics", b: "Pick your subjects, then turn off any topics you don't want." },
      { el: '.cb .pq-seg[data-k="mode"]', opt: true, t: "Tutor or Exam", b: '"Tutor" shows the answer after each case. "Exam" keeps the answers for the end.' },
      { el: ".cb-set:not(.cb-topics) .cb-row", opt: true, t: "Mark", b: 'Tap "Mark" on a case during a block. You\'ll find it again here under "Marked".' }
    ] },
    { key: "papers", when: function (h) { return /^#\/papers\/?$/.test(h) && document.querySelector(".sem-fold"); }, steps: [
      { el: ".sem-fold", t: "Past papers", b: 'Every paper can be done as a quiz. "PDF" opens the original.' },
      { el: ".sem-fold .pp-chk", pre: function () { var d = document.querySelector(".sem-fold"); if (d) d.open = true; }, opt: true, t: "Combined session", b: 'Tick several papers to do them all in one combined session. There you can pick "Remove repeats" so the same question doesn\'t come up twice.' }
    ] },
    { key: "cards", when: function (h) { return /\/cards$/.test(h) && document.querySelector(".fc-stage"); }, steps: [
      { el: ".fc-stage", t: "Rate each card", b: "After each card, rate how well you knew it. Sina uses that to decide when to show it again." },
      { el: ".fc-stage", t: "Again or Easy", b: '"Again" brings it back today. "Easy" pushes it far into the future.' },
      { el: "#fcnew", opt: true, t: "Your own cards", b: '"+ Card" lets you write your own cards. "Anki" downloads the deck for Anki.' }
    ] },
    { key: "prep", anchor: [".pp-head", "afterend"], when: function (h) { return /^#\/prep\/?$/.test(h) && document.querySelector(".pp-tbl"); }, steps: [
      { el: ".pp-list", t: "Your lectures", b: "Every lecture of the subject you pick, with your progress." },
      { el: ".pp-tbl thead", t: "Revised and Right", b: 'Tick "Revised" when you\'ve gone through a lecture. "Right" shows how many of its questions you got right.' },
      { el: "#pp-q", t: "Can explain", b: 'Tick "Can explain" when you\'re able to explain the lecture to yourself or to someone else without your notes. The goal is to make sure you understand what you\'ve learned.' },
      { el: "#pp-hall", opt: true, t: "Studying with you", b: '"Studying with you" shows who else is revising right now.' },
      { el: ".pp-mock", opt: true, t: "Mock exams", b: '"Mock exams" gives you full papers split like the real one.' }
    ] },
    { key: "clinidle", anchor: ["#wl-box", "beforebegin"], when: function (h) { return /^#\/clinidle\/?$/.test(h) && document.querySelector(".wl-menu"); }, steps: [
      { el: ".wl-menu", t: "Clinidle", b: "One patient a day. Guess the diagnosis in as few clues as you can." },
      { el: ".wl-menu-b .wl-btn:not(.primary)", opt: true, t: "Clues", b: 'Every wrong guess unlocks a new clue. "How to play" explains the rest.' },
      { el: 'a[href="#/clinidle/run"]', soft: true, t: "Long shift", b: '"Long shift" lets you play a run of patients from one subject whenever you want.' }
    ] },
    { key: "myq", manual: true, when: function (h) { return /^#\/(mistakes|saved)\/?$/.test(h) && document.querySelector(".myq-tabs"); }, steps: [
      { el: ".myq-tabs", t: "Redo my mistakes", b: "Questions you get wrong come back after 1 day, then 3, 7, 16 and 35 days until you get them right." },
      { el: ".myq-tabs", t: "Saved", b: 'The "Saved" tab has the questions you kept with the "Save" button. They\'re grouped by lecture.' }
    ] }
  ];
  /* after a page opens: start its tour once, and put a "How it works" link next to its title to replay it */
  function tourCheck() {
    var h = location.hash || "#/", t = TOURS.filter(function (x) { return x.when(h); })[0];
    if (!t || document.querySelector(".welcome:not([hidden]), #welcome:not([hidden])") || document.querySelector(".coach")) return;
    var busy = document.body.classList.contains("noscroll") || document.querySelector("#drawer.is-open, .rdlg");   /* a menu or pop-up is open: the tour waits for the next visit */
    var at = t.anchor ? document.querySelector(t.anchor[0]) : document.querySelector("main h1, #app h1, .wrap h1");
    /* a title that shares its row with buttons: the link goes under the whole row */
    if (!t.anchor && at && at.parentNode && /flex|grid/.test(getComputedStyle(at.parentNode).display) && !at.parentNode.matches("#app, main, .wrap")) at = at.parentNode;
    if (at && !document.querySelector(".tour-again")) {
      var b = document.createElement("button"); b.type = "button"; b.className = "pq-link tour-again"; b.textContent = "How it works";
      b.onclick = function () { coach(t.key, t.steps, true); };
      at.insertAdjacentElement(t.anchor ? t.anchor[1] : "afterend", b);
    }
    if (busy || t.manual) return;   /* manual: only the "How it works" link opens it */
    coach(t.key, t.steps);
  }

  /* ---------- a short tutorial for a new feature (the rule from Dec 2026: every new feature gets one) ----------
     The page is frozen while it runs: no scrolling, no taps. Everything is dimmed except the part being explained.
     Shown once per device; "again" replays it. Steps: { el, t, b, x } where x is extra HTML such as an example. */
  function coach(key, steps, again) {
    var K = "sina:coach:" + key;
    if (!again && (store.get(K, 0) || store.get("sina:noTours", false))) return;   /* "Don't show me other tutorials" turns off every tutorial that opens by itself */
    steps = steps.filter(function (s) { return !(s.el && s.opt && !document.querySelector(s.el)) || s.pre; });
    if (!steps.length) return;
    document.querySelectorAll(".coach, .coach-dim").forEach(function (x) { x.remove(); });
    var i = 0, cur = null, root = document.documentElement, dim = document.createElement("div"), box = document.createElement("div");
    dim.className = "coach-dim"; box.className = "coach"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    document.body.appendChild(dim); document.body.appendChild(box);
    function lock(on) { root.classList.toggle("coach-lock", on); document.body.classList.toggle("noscroll", on || !!document.querySelector("#drawer.is-open, .rdlg")); }   /* noscroll also pauses the smooth scroller */
    lock(true);
    function stopOut(e) { if (!box.contains(e.target)) e.preventDefault(); }
    window.addEventListener("wheel", stopOut, { passive: false, capture: true }); window.addEventListener("touchmove", stopOut, { passive: false, capture: true });
    function place() {
      if (!cur) { dim.style.cssText = ""; dim.classList.add("full"); return; }
      dim.classList.remove("full");
      var r = cur.getBoundingClientRect(), pad = 6, top = Math.max(r.top - pad, 8), bottom = Math.min(r.bottom + pad, innerHeight - box.offsetHeight - 16);
      dim.style.cssText = "left:" + (r.left - pad) + "px;top:" + top + "px;width:" + (r.width + pad * 2) + "px;height:" + Math.max(40, bottom - top) + "px";
    }
    function close() {
      post(); var no = box.querySelector("#coach-no"); if (no && no.checked) store.set("sina:noTours", true); dim.remove(); box.remove(); lock(false); store.set(K, 1);
      document.removeEventListener("keydown", keys, true); window.removeEventListener("resize", place); window.removeEventListener("wheel", stopOut, true); window.removeEventListener("touchmove", stopOut, true); window.removeEventListener("hashchange", close);
    }
    function keys(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } else if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key) && !box.contains(e.target)) e.preventDefault(); }
    var lastS = null;
    function post() { if (lastS && lastS.post) try { lastS.post(); } catch (e) {} lastS = null; }
    function show() {
      post();
      var s = steps[i]; lastS = s;
      if (s.pre) try { s.pre(); } catch (e) {}
      cur = s.el ? [].filter.call(document.querySelectorAll(s.el), function (e) { var r = e.getBoundingClientRect(); return r.width && r.height && r.right > 0 && r.left < innerWidth && !e.closest("[hidden], #drawer:not(.is-open)"); })[0] || null : null;
      if (s.el && !cur && s.opt) { if (i + 1 < steps.length) { i++; show(); } else close(); return; }
      lock(false);   /* scroll the part into place, then freeze the page again */
      if (cur) { var r = cur.getBoundingClientRect(); window.scrollTo({ top: Math.max(0, scrollY + r.top - 90), behavior: "instant" }); }
      lock(true);
      var keepNo = box.querySelector("#coach-no"), noOn = keepNo ? keepNo.checked : false;
      box.innerHTML = '<p class="coach-n">' + (i + 1) + " of " + steps.length + '</p><h2>' + esc(s.t) + "</h2><p>" + esc(s.b) + "</p>" + (s.x || "") +
        (again ? "" : '<label class="coach-no"><input type="checkbox" id="coach-no"' + (noOn ? " checked" : "") + '> Don\'t show me tutorials for other features</label>') + '<div class="row">' +
        (i + 1 < steps.length ? '<button type="button" class="btn" id="coach-x">Skip</button><button type="button" class="btn primary" id="coach-n">Next</button>' : '<button type="button" class="btn primary" id="coach-n">Got it</button>') + "</div>";
      var x = box.querySelector("#coach-x"); if (x) x.onclick = close;
      box.querySelector("#coach-n").onclick = function () { if (i + 1 < steps.length) { i++; show(); } else close(); };
      place();
      box.querySelector("#coach-n").focus({ preventScroll: true });
    }
    document.addEventListener("keydown", keys, true); window.addEventListener("resize", place); window.addEventListener("hashchange", close);
    show();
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
  /* ---------- points, as the faculty marks them ----------
     All the right answers and no wrong one: 1. Exactly one right answer missing, no wrong one: 0.5
     (1 of 2, or 2 of 3). Anything else, or any wrong option picked: 0. */
  function qPoints(q, chosen) {
    var ans = q.answers || [q.answer];
    var r = 0, w = 0; chosen.forEach(function (c) { if (ans.indexOf(c) > -1) r++; else w++; });
    if (w || !r) return 0;
    if (r === ans.length) return 1;
    return ans.length >= 2 && r === ans.length - 1 ? 0.5 : 0;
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
    if (id === "saved") return "Saved questions";
    if (/^cases:/.test(id)) { var cl = id.slice(6).split("+"); return "Clinical cases: " + (cl.length === 1 ? lectureTitle(cl[0]) : cl.length + " lectures"); }
    var x = (S.papers || []).filter(function (y) { return y.id === id; })[0]; if (x) return x.title;
    var t = lectureTitle(id); if (t && t !== id) return t;
    /* never show an internal id: a mixed set of lectures gets a plain count */
    var parts = String(id).replace(/^[a-z]+:/, "").split("+");
    return parts.length > 1 ? parts.length + " lectures mixed" : "Your last quiz";
  }
  function resumeInfo() {
    var r = store.get("sina:resume", null);
    if (!r || !r.qs || !r.qs.length || Date.now() - r.t > 14 * 864e5) return null;
    var n = (r.done || []).filter(Boolean).length; r.n = n;
    /* quizzes saved before titles were fixed may carry an internal id as their title */
    if (!r.title || /^[a-z0-9]+:|[+]/.test(r.title)) r.title = resumeTitle(r.id || r.title || "");
    return n ? r : null;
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
        w.querySelector(".fu-fb").innerHTML = whyHTML(fq) + signHTML(fq.sign) + slidesHTML(fq) +
          '<p class="fu-end">' + (ok ? "Right. Back to the main questions." : more ? "Not yet. One more on the same idea." : "That was the last follow-up. It is on your missed list and will come back.") + "</p>" +
          '<div class="row">' + (more ? '<button class="btn primary" type="button" data-dr="more">Next follow-up</button>' : "") + '<button class="btn' + (more ? "" : " primary") + '" type="button" data-dr="next">Next question &rarr;</button></div>';
        var m = w.querySelector("[data-dr=more]"); if (m) m.onclick = function () { step++; show(); };
        w.querySelector("[data-dr=next]").onclick = next;
        (m || w.querySelector("[data-dr=next]")).focus({ preventScroll: true });
      };
      w.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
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
    /* the reminder offer goes under the buttons and results, not between the score and what it means */
    try { var rAfter = p.querySelector(".exam-result > .row:last-of-type") || p.querySelector(".score-reveal ~ .row") || p.querySelector(".score-reveal"); remindNudge(rAfter, "quiz", 0); } catch (e) {}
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


  /* ---------- accounts: synced progress across devices (Apps Script + one private Drive file per user) ---------- */
  var SinaSync = window.SinaSync = (function () {
    function acc() { return store.get("sina:acct", null); }
    function on() { return !!(S.api && acc() && acc().token); }
    function call(op, body) {
      return fetch(S.api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(Object.assign({ type: "acct", op: op }, body || {})) })
        .then(function (r) { return r.json(); });
    }
    function snapshot() {
      var v = {}, mt = store.get("sina:mt", {});
      for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (syncable(k)) v[k] = localStorage.getItem(k); }
      Object.keys(mt).forEach(function (k) { if (!(k in v) && syncable(k)) v[k] = null; });   /* deleted keys travel as null */
      return { v: v, mt: mt, at: Date.now() };
    }
    function isObj(x) { return x && typeof x === "object" && !Array.isArray(x); }
    /* both devices changed the same key since the last sync: combine instead of picking one */
    function union(a, b, bNewer) {
      if (isObj(a) && isObj(b)) { var o = {}; Object.keys(a).forEach(function (k) { o[k] = a[k]; }); Object.keys(b).forEach(function (k) { o[k] = k in a ? union(a[k], b[k], bNewer) : b[k]; }); return o; }
      if (Array.isArray(a) && Array.isArray(b)) {
        if (a.length === b.length && a.concat(b).every(function (x) { return typeof x === "number"; })) return a.map(function (x, i) { return Math.max(x, b[i]); });
        var seen = {}, out = []; a.concat(b).forEach(function (x) { var k = JSON.stringify(x); if (!seen[k]) { seen[k] = 1; out.push(x); } });
        return out.every(function (x) { return typeof x === "string"; }) ? out.sort() : out;
      }
      if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
      return bNewer ? b : a;
    }
    var LWW = /^sina:(mistakes|saved|resume|program|theme|qcount|pwhich|pmode|midOnly|m3dq|finAll|nick|akmode|akmix|akcount|mmView|cramOpen|last|pos|weakMid|yearAsked)$/;
    function merge(remote) {
      var a = acc(), since = (a && a.syncedAt) || 0, mt = store.get("sina:mt", {}), changed = 0;
      Object.keys(remote.v || {}).forEach(function (k) {
        if (!syncable(k)) return;
        var rt = (remote.mt || {})[k] || 0, lt = mt[k] || 0, lv = localStorage.getItem(k), rv = remote.v[k];
        if (rv === lv) return;
        var take;
        if (lv === null && !(k in mt)) take = rv;                 /* this device never had it */
        else if (rt <= since && lt > since) return;              /* only this device changed it */
        else if (lt <= since) take = rv;                         /* only the other device changed it */
        else if (LWW.test(k.split(":").slice(0, 2).join(":")) || rv === null || lv === null) take = rt > lt ? rv : lv;
        else { try { take = JSON.stringify(union(JSON.parse(lv), JSON.parse(rv), rt > lt)); } catch (e) { take = rt > lt ? rv : lv; } }
        if (take === lv) return;
        try { if (take === null) localStorage.removeItem(k); else localStorage.setItem(k, take); } catch (e) {}
        mt[k] = Math.max(rt, lt); changed++;
      });
      try { localStorage.setItem("sina:mt", JSON.stringify(mt)); } catch (e) {}
      return changed;
    }
    var busy = null;
    function run(first) {
      if (!on()) return Promise.resolve({ ok: false });
      if (busy) return busy;
      var a = acc();
      if (!a.syncedAt) {   /* first sync on this device: everything already here counts as new, so it is combined with the account */
        var mt0 = store.get("sina:mt", {}), now0 = Date.now();
        for (var i = 0; i < localStorage.length; i++) { var k0 = localStorage.key(i); if (syncable(k0) && !mt0[k0]) mt0[k0] = now0; }
        try { localStorage.setItem("sina:mt", JSON.stringify(mt0)); } catch (e) {}
      }
      busy = call("pull", { user: a.user, token: a.token }).then(function (r) {
        if (!r.ok) { if (r.error === "token" || r.error === "nouser") { store.del("sina:acct"); acctLabel(); } throw new Error(r.error || "pull"); }
        var remote = {}; try { remote = JSON.parse(r.data || "{}"); } catch (e) {}
        var changed = merge(remote);
        return call("push", { user: a.user, token: a.token, data: JSON.stringify(snapshot()) }).then(function (p) {
          if (!p.ok) throw new Error(p.error || "push");
          var a2 = acc(); if (a2) { a2.syncedAt = Date.now(); a2.ver = p.ver; store.set("sina:acct", a2); }
          if (changed && first) route();
          return { ok: true, changed: changed };
        });
      }).then(function (x) { busy = null; return x; }, function (e) { busy = null; return { ok: false, error: String(e && e.message || e) }; });
      return busy;
    }
    return { on: on, run: run, call: call, acc: acc, touch: syncTouch };   /* touch(key): other scripts record a change so the sync keeps it */
  })();
  function acctLabel() {
    var l = document.getElementById("acct-label"), sub = document.getElementById("acct-sub"), av = document.getElementById("acct-av"), a = SinaSync.acc();
    if (l) l.textContent = a ? a.user : T("menu.account");
    if (sub) { sub.textContent = a ? T("menu.account") : T("menu.accountSub"); if (a) sub.removeAttribute("data-i18n"); else sub.setAttribute("data-i18n", "menu.accountSub"); }
    if (av) { av.classList.toggle("on", !!a); if (a) av.textContent = String(a.user).charAt(0).toUpperCase(); }
  }
  acctLabel();
  if (SinaSync.on()) setTimeout(function () { SinaSync.run(true); }, 1500);
  document.addEventListener("visibilitychange", function () {
    var a = SinaSync.acc();
    if (document.visibilityState === "visible" && SinaSync.on() && Date.now() - ((a && a.syncedAt) || 0) > 60000) SinaSync.run(true);
  });
  var ACCT_ERR = { name: "Usernames are 3 to 24 characters: letters, numbers, dots, dashes or underscores.", taken: "That username is taken. Try another.", pass: "Passwords need at least 6 characters.",
    nouser: "No account with that username.", wrong: "Wrong password.", locked: "Too many wrong tries. Wait 15 minutes and try again.", big: "Your progress is too large to sync.", token: "Your session ended. Log in again." };
  /* ---------- account page: who you are, your numbers, shortcuts, then the account settings ----------
     Every number is read from this device; the account only adds sync. */
  function acctNumbers() {
    var st = store.get("sina:stats", {}), asked = 0, right = 0;
    Object.keys(st).forEach(function (lid) { if (S.lectures[lid] && inProgram(lid)) { asked += st[lid][0]; right += st[lid][1]; } });
    var sr = store.get("sina:srs", {}), now = dayNo(), due = 0;
    Object.keys(sr).forEach(function (k) { if (sr[k][1] <= now && sr[k][2] && inProgram(sr[k][2])) due++; });
    var r = store.get("sina:remind", null);
    return { streak: streakDays(), asked: asked, pct: asked ? Math.round(right / asked * 100) : null, cards: fcDue(), due: due, saved: savedList().length,
      remind: r && r.on ? "Every day at " + ("0" + r.h).slice(-2) + ":" + ("0" + r.m).slice(-2) : "Off", exam: examEyebrow() };
  }
  function acctHead(a) {
    var n = acctNumbers(), nf = function (x) { return x.toLocaleString("en-US"); };
    var stats = [["Streak", n.streak === 1 ? "1 day" : n.streak + " days", "#/progress"], ["Answered", nf(n.asked), "#/progress"], ["Right answers", n.pct == null ? "None yet" : n.pct + "%", "#/progress"], ["Cards due", nf(n.cards), "#/review"]];
    var links = [["#/progress", "chart", "My progress", "By subject and lecture"], ["#/mistakes", "redo", "Redo my mistakes", n.due ? n.due + " waiting today" : "Nothing waiting today"],
      ["#/saved", "save", "Saved", n.saved === 1 ? "1 question" : n.saved + " questions"], ["#/reminders", "bell", "Reminders", n.remind],
      ["#/customize", "palette", "Customize", "Colours, font, text size"], ["#/prep", "target", "Exam preparation", n.exam]];
    var ico = { chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', redo: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>', save: '<path d="M6 3h12v18l-6-4-6 4z"/>',
      bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.1-.9-1.4-.9-2.4 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>' };
    return '<div class="ac-stats">' + stats.map(function (x) { return '<a class="ac-stat" href="' + x[2] + '"><span>' + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></a>"; }).join("") + "</div>" +
      (a ? "" : '<p class="ac-local">These numbers are on this device only.</p>') +
      '<div class="ac-links">' + links.map(function (x) { return '<a class="ac-link" href="' + x[0] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ico[x[1]] + '</svg><span><b>' + esc(x[2]) + "</b><small>" + esc(x[3]) + "</small></span></a>"; }).join("") + "</div>";
  }
  function acctSheet(id, title, body) {
    return '<dialog class="sum-sheet ac-sheet" id="' + id + '"><div class="ac-sh-top"><h2>' + esc(title) + '</h2><button type="button" class="pq-link" data-close>Close</button></div>' + body + "</dialog>";
  }
  function accountView() {
    var a = window.SinaSync && SinaSync.acc ? SinaSync.acc() : null;
    var h = '<div class="wrap narrow ac"><p class="crumbs"><a href="#/">Home</a> / Account</p><h1>My account</h1>';
    if (!S.api) { setView(h + "<p>Accounts are not available yet.</p>" + acctHead(null) + "</div>", "Account"); return; }
    if (a) {
      h += '<div class="ac-top"><span class="ac-av" aria-hidden="true">' + esc(a.user.charAt(0).toUpperCase()) + '</span><span class="ac-who"><b>' + esc(a.user) + "</b><small>" + esc(progName()) + "</small></span>" +
        '<span class="ac-sync"><span class="ac-badge" id="acct-status">' + (a.syncedAt ? "Synced " + agoTxt(a.syncedAt) : "Not synced yet") + '</span><button class="btn small-btn" id="acct-sync" type="button">Sync</button></span></div>' +
        (a.reset ? '<p class="ac-warn">Your password was reset. <button type="button" class="pq-link" data-open="acct-pw">Choose a new one</button></p>' : "") +
        acctHead(a) +
        '<div class="ac-rows"><h2>Account</h2>' +
        '<button type="button" class="ac-row" data-open="acct-pw"><span>Change password</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>' +
        '<button type="button" class="ac-row" id="acct-out"><span>Log out on this device</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/></svg></button>' +
        '<button type="button" class="ac-row danger" data-open="acct-delsh"><span>Delete my account</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button></div>' +
        acctSheet("acct-pw", "Change password", '<label class="fld">Current password<input type="password" id="acct-old" autocomplete="current-password"></label><label class="fld">New password<input type="password" id="acct-new" autocomplete="new-password" minlength="6"></label>' +
          '<label class="fld">Repeat new password<input type="password" id="acct-new2" autocomplete="new-password"></label><button class="btn primary" id="acct-chg" type="button">Change password</button><p class="meta" id="acct-cmsg" aria-live="polite"></p>') +
        acctSheet("acct-delsh", "Delete my account", '<p class="meta">This deletes your account and the copy of your progress saved online. Progress on this device stays.</p>' +
          '<label class="fld">Password<input type="password" id="acct-dpass" autocomplete="current-password"></label><button class="btn danger" id="acct-del" type="button">Delete account</button><p class="meta" id="acct-dmsg" aria-live="polite"></p>');
      setView(h + "</div>", "Account");
      acctWireSheets();
      if (a.reset) {   /* logged in with a temporary password: a new one has to be chosen before anything else */
        var pw = document.getElementById("acct-pw");
        pw.querySelector("[data-close]").hidden = true;
        pw.addEventListener("cancel", function (e) { e.preventDefault(); });
        pw.querySelector("h2").textContent = "Choose your new password";
        var m0 = document.getElementById("acct-cmsg"); m0.textContent = "You logged in with a temporary password. Pick your own to keep using your account.";
        if (a.tmp) { var old0 = document.getElementById("acct-old"); old0.value = a.tmp; old0.closest(".fld").hidden = true; }
        if (pw.showModal) pw.showModal(); document.getElementById("acct-new").focus();
      }
      var st = document.getElementById("acct-status");
      document.getElementById("acct-sync").onclick = function () {
        st.textContent = "Syncing…";
        SinaSync.run(true).then(function (r) { st.textContent = r.ok ? "Synced just now" + (r.changed ? ", " + r.changed + " update" + (r.changed > 1 ? "s" : "") : "") : "Couldn't sync"; if (!r.ok) toast(ACCT_ERR[r.error] || "Check your connection."); });
      };
      document.getElementById("acct-chg").onclick = function () {
        var m = document.getElementById("acct-cmsg"), np = document.getElementById("acct-new").value;
        if (np.length < 6) { m.textContent = ACCT_ERR.pass; return; }
        if (np !== document.getElementById("acct-new2").value) { m.textContent = "The two new passwords are different."; return; }
        m.textContent = "Changing…";
        SinaSync.call("passwd", { user: a.user, pass: document.getElementById("acct-old").value, newpass: np }).then(function (r) {
          if (!r.ok) { m.textContent = ACCT_ERR[r.error] || "Could not change it."; return; }
          var a2 = SinaSync.acc(); if (a2) { delete a2.reset; delete a2.tmp; store.set("sina:acct", a2); }
          if (a.reset) { a.reset = 0; var pw2 = document.getElementById("acct-pw"); pw2.querySelector("[data-close]").hidden = false; setTimeout(function () { if (pw2.open) pw2.close(); accountView(); toast("New password saved."); }, 900); }
          m.textContent = "Password changed."; ["acct-old", "acct-new", "acct-new2"].forEach(function (id) { document.getElementById(id).value = ""; });
        }, function () { m.textContent = "Could not reach Sina. Check your connection."; });
      };
      document.getElementById("acct-out").onclick = function () { store.del("sina:acct"); acctLabel(); accountView(); };
      document.getElementById("acct-del").onclick = function () {
        var m = document.getElementById("acct-dmsg"); m.textContent = "Deleting…";
        SinaSync.call("delete", { user: a.user, pass: document.getElementById("acct-dpass").value }).then(function (r) {
          if (!r.ok) { m.textContent = ACCT_ERR[r.error] || "Could not delete."; return; }
          store.del("sina:acct"); acctLabel(); accountView();
        }, function () { m.textContent = "Could not reach Sina. Check your connection."; });
      };
      return;
    }
    h += '<div id="ac-reset"></div><div class="ac-top ac-in">' +
      '<div class="ac-form"><div class="tabs acct-tabs" role="tablist"><button role="tab" type="button" data-m="login" aria-selected="true">Log in</button><button role="tab" type="button" data-m="signup" aria-selected="false">Create account</button></div>' +
      '<form id="acct-form" class="acct-form"><label class="fld">Username<input id="acct-user" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required></label>' +
      '<label class="fld">Password<input id="acct-pass" type="password" autocomplete="current-password" minlength="6" required></label>' +
      '<label class="fld" id="acct-p2w" hidden>Repeat password<input id="acct-pass2" type="password" autocomplete="new-password"></label>' +
      '<button class="btn primary" type="submit" id="acct-go">Log in</button><p class="meta" id="acct-msg" aria-live="polite"></p></form>' +
      '<button type="button" class="pq-link ac-forgot" id="acct-forgot" aria-expanded="false">Forgot your password?</button>' +
      '<div class="ac-forgot-t" id="acct-forgot-t" hidden><p>Send a reset request. Once it\'s approved, a temporary password shows up on this page, on this device.</p>' +
      '<div class="ac-fg-row"><input id="acct-fuser" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" placeholder="Your username" aria-label="Your username"><button class="btn" type="button" id="acct-fsend">Send request</button></div><p class="meta" id="acct-fmsg" aria-live="polite"></p></div>' +
      '<details class="ac-why"><summary>Why make an account?</summary><ul><li>Sync across your phone and laptop</li><li>Keep your streak and your mistakes list</li><li>Nothing lost if you clear your browser</li></ul></details></div></div>' +
      acctHead(null) + '<p class="ac-foot">No email needed. Progress on this device joins your account when you log in.</p>';
    setView(h + "</div>", "Account");
    var fg = document.getElementById("acct-forgot"); fg.onclick = function () {
      var t = document.getElementById("acct-forgot-t"); t.hidden = !t.hidden; fg.setAttribute("aria-expanded", String(!t.hidden));
      var fu = document.getElementById("acct-fuser"); if (!t.hidden) { fu.value = fu.value || document.getElementById("acct-user").value.trim(); fu.focus(); }
    };
    document.getElementById("acct-fsend").onclick = function () {
      var fm = document.getElementById("acct-fmsg"), u = document.getElementById("acct-fuser").value.trim().toLowerCase();
      if (!/^[a-z0-9._-]{3,24}$/.test(u)) { fm.textContent = ACCT_ERR.name; return; }
      var c = ""; var rnd = new Uint8Array(24); crypto.getRandomValues(rnd); rnd.forEach(function (x) { c += "abcdefghijklmnopqrstuvwxyz0123456789".charAt(x % 36); });
      fm.textContent = "Sending…"; fm.classList.remove("ac-err");
      SinaSync.call("resetreq", { user: u, claim: c }).then(function (r) {
        if (r && r.error === "nouser") { fm.textContent = "No account with the username " + u + ". Check the spelling."; fm.classList.add("ac-err"); return; }
        if (!r || !r.ok) { fm.textContent = "Resets aren't switched on yet. Try again later."; return; }
        store.set("sina:resetReq", { user: u, claim: c, at: Date.now() });
        document.getElementById("acct-forgot-t").hidden = true; fg.setAttribute("aria-expanded", "false");
        resetBox();
      }, function () { fm.textContent = "Could not reach Sina. Check your connection."; });
    };
    resetBox();
    var mode = "login", form = document.getElementById("acct-form"), msg = document.getElementById("acct-msg");
    document.querySelectorAll(".acct-tabs [data-m]").forEach(function (b) {
      b.onclick = function () {
        mode = b.dataset.m; document.querySelectorAll(".acct-tabs [data-m]").forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
        document.getElementById("acct-p2w").hidden = mode !== "signup"; document.getElementById("acct-go").textContent = mode === "signup" ? "Create account" : "Log in";
        document.getElementById("acct-pass").setAttribute("autocomplete", mode === "signup" ? "new-password" : "current-password"); msg.textContent = "";
      };
    });
    form.onsubmit = function (e) {
      e.preventDefault();
      var user = document.getElementById("acct-user").value.trim().toLowerCase(), pass = document.getElementById("acct-pass").value;
      if (!/^[a-z0-9._-]{3,24}$/.test(user)) { msg.textContent = ACCT_ERR.name; return; }
      if (pass.length < 6) { msg.textContent = ACCT_ERR.pass; return; }
      if (mode === "signup" && pass !== document.getElementById("acct-pass2").value) { msg.textContent = "The two passwords are different."; return; }
      var go = document.getElementById("acct-go"); go.disabled = true; msg.textContent = mode === "signup" ? "Creating your account…" : "Logging in…";
      SinaSync.call(mode, { user: user, pass: pass }).then(function (r) {
        if (!r.ok) { go.disabled = false; msg.textContent = ACCT_ERR[r.error] || "Something went wrong. Try again."; return; }
        store.set("sina:acct", { user: r.user, token: r.token, syncedAt: 0, reset: r.reset ? 1 : undefined, tmp: r.reset ? pass : undefined }); acctLabel();
        var rq = store.get("sina:resetReq", null); if (rq && rq.user === r.user) store.del("sina:resetReq");
        msg.textContent = "Syncing your progress…";
        SinaSync.run(false).then(function () { accountView(); });
      }, function () { go.disabled = false; msg.textContent = "Could not reach Sina. Check your connection."; });
    };
  }
  function acctWireSheets() {
    document.querySelectorAll("[data-open]").forEach(function (b) { b.onclick = function () { var d = document.getElementById(b.dataset.open); if (d && d.showModal) { d.showModal(); var i = d.querySelector("input"); if (i) i.focus(); } }; });
    document.querySelectorAll(".ac-sheet").forEach(function (d) {
      d.querySelector("[data-close]").onclick = function () { d.close(); };
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    });
  }
  /* the reset request this device sent: waiting for approval, or the temporary password once it's approved */
  var RESET_T = 0;
  function resetBox() {
    var box = document.getElementById("ac-reset"), q = store.get("sina:resetReq", null);
    clearTimeout(RESET_T);
    if (!box) return;
    if (!q) { box.innerHTML = ""; return; }
    function cancel() { var x = document.getElementById("ac-rcancel"); if (x) x.onclick = function () { store.del("sina:resetReq"); resetBox(); }; }
    if (q.temp) {
      box.innerHTML = '<div class="ac-rbox ready"><b>Your temporary password</b><div class="ac-rtemp"><code id="ac-rcode">' + esc(q.temp) + '</code><button type="button" class="btn small-btn" id="ac-rcopy">Copy</button></div>' +
        '<p>Log in as <b>' + esc(q.user) + '</b> with it, then choose your own password.</p><div class="row"><button type="button" class="btn primary" id="ac-ruse">Log in with it</button><button type="button" class="pq-link" id="ac-rcancel">Cancel</button></div></div>';
      cancel();
      document.getElementById("ac-rcopy").onclick = function () { var b = this; (navigator.clipboard ? navigator.clipboard.writeText(q.temp) : Promise.reject()).then(function () { b.textContent = "Copied"; }, function () { b.textContent = "Select it"; }); };
      document.getElementById("ac-ruse").onclick = function () {
        var lt = document.querySelector('.acct-tabs [data-m="login"]'); if (lt) lt.click();
        document.getElementById("acct-user").value = q.user; document.getElementById("acct-pass").value = q.temp;
        document.getElementById("acct-form").requestSubmit();
      };
      return;
    }
    box.innerHTML = '<div class="ac-rbox"><b>Reset request sent for ' + esc(q.user) + '</b><p id="ac-rstate">Waiting for approval. Keep this page handy: your temporary password shows up here once it\'s approved.</p><button type="button" class="pq-link" id="ac-rcancel">Cancel request</button></div>';
    cancel();
    SinaSync.call("resetpoll", { user: q.user, claim: q.claim }).then(function (r) {
      var cur = store.get("sina:resetReq", null); if (!cur || cur.claim !== q.claim) return;
      if (r && r.ok && r.state === "ready" && r.temp) { cur.temp = r.temp; store.set("sina:resetReq", cur); resetBox(); return; }
      if (r && r.ok && (r.state === "expired" || r.state === "used")) {
        var st = document.getElementById("ac-rstate"); if (st) st.textContent = r.state === "used" ? "This request was already used. Send a new one if you still can't log in." : "This request expired. Send a new one if you still need it.";
        store.del("sina:resetReq"); return;
      }
      if (document.getElementById("ac-reset")) RESET_T = setTimeout(resetBox, 30000);   /* look again every 30 s while the page is open */
    }, function () { if (document.getElementById("ac-reset")) RESET_T = setTimeout(resetBox, 60000); });
  }
  function agoTxt(t) {
    var m = Math.round((Date.now() - t) / 6e4);
    if (m < 1) return "just now"; if (m < 60) return m + " min ago";
    var hh = Math.round(m / 60); if (hh < 24) return hh + " h ago";
    var dd = Math.round(hh / 24); return dd === 1 ? "yesterday" : dd + " days ago";
  }

  /* ---------- Wardle: one patient a day (js/wardle.js plays the case; Sina keeps the daily, streak, sharing and leaderboard) ---------- */
  function wlTrack() { var y = String(PROG || "").split("-")[0]; return S.wardle && S.wardle.tracks[y] || null; }   /* one daily series per year */
  /* ---------- Clinidle: a long run by subject ---------- */
  /* Every Clinidle case already names the lectures it was written from, stage by stage, so a case's
     subjects are read off those lectures rather than tagged by hand. A case that draws on two courses
     shows up under both. */
  function wlSubjects() {
    var t = wlTrack(), out = {};
    if (!t) return out;
    t.cases.forEach(function (c, i) {
      var seen = {};
      (c.stages || []).forEach(function (st) {
        (st.src || []).forEach(function (r) {
          var L = S.lectures[r[0]];
          if (!L || !L.subject || seen[L.subject]) return;
          seen[L.subject] = 1;
          (out[L.subject] = out[L.subject] || []).push(i + 1);
        });
      });
    });
    return out;
  }
  function wlRunState() { return store.get("sina:wlrun", null); }
  function wlRunSave(r) { store.set("sina:wlrun", r); }
  function wlRunClear() { store.set("sina:wlrun", null); }

  /* The picker: which subject, and how many patients. Only subjects that actually have cases are offered. */
  function wlRunPick() {
    if (!wlOn()) { location.replace("#/clinidle"); return; }
    /* only the subjects this student is examined on: a second year has no use for a shift filed under
       Anatomy 1, even where one of their patients draws on it */
    var by = wlSubjects(), ok = {};
    examSubjects().forEach(function (x) { ok[x.id] = 1; });
    var subs = Object.keys(by).filter(function (k) { return ok[k]; })
      .sort(function (a, b) { return by[b].length - by[a].length; });
    var run = wlRunState();
    var h = '<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle">Clinidle</a> / Long shift</p>' +
      '<h1>Long shift</h1><p class="meta">A run of patients from one subject, one after another. It does not touch your daily streak.</p>';
    if (run && run.ns && run.i < run.ns.length) {
      var sbr = subjectById(run.sub);
      h += '<div class="wl-resume"><p><strong>You are part way through a ' + esc(sbr ? sbr.name : run.sub) + ' shift</strong> — patient ' + (run.i + 1) + " of " + run.ns.length + '.</p>' +
        '<div class="row"><a class="btn primary" href="#/clinidle/run/go">Carry on</a><button class="btn" type="button" id="wl-drop">Start a different one</button></div></div>';
    }
    if (!subs.length) h += "<p>No patients are tagged to a subject yet.</p>";
    else {
      /* two subjects can share a name across the years (Physiology is both S1 and S3), so the semester
         is added only where it is needed to tell them apart */
      var seen = {};
      subs.forEach(function (k) { var n = subjectById(k).name; seen[n] = (seen[n] || 0) + 1; });
      function row(k) {
        var sb = subjectById(k), nm = esc(sb.name) + (seen[sb.name] > 1 && sb.semester ? ' <span class="ws-s">' + esc(sb.semester) + "</span>" : "");
        return '<li><button type="button" data-sub="' + esc(k) + '"><span class="ws-n">' + nm + '</span><span class="ws-c">' + by[k].length + " patient" + (by[k].length === 1 ? "" : "s") + "</span></button></li>";
      }
      /* a one- or two-patient subject is not a shift; those stay out of the way until asked for */
      var main = subs.filter(function (k) { return by[k].length >= 3; }), rest = subs.filter(function (k) { return by[k].length < 3; });
      h += '<h2 class="wl-h2">Pick a subject</h2><ul class="wl-subs">' + main.map(row).join("") + "</ul>";
      if (rest.length) h += '<details class="wl-more"><summary>' + rest.length + ' subject' + (rest.length === 1 ? "" : "s") + ' with one or two patients</summary><ul class="wl-subs">' + rest.map(row).join("") + "</ul></details>";
    }
    setView(h + "</div>", "Long shift");
    var drop = document.getElementById("wl-drop");
    if (drop) drop.onclick = function () { wlRunClear(); wlRunPick(); };
    app.querySelectorAll(".wl-subs button").forEach(function (b) {
      b.onclick = function () { wlRunLen(b.dataset.sub, by[b.dataset.sub]); };
    });
  }
  function wlRunLen(sub, ns) {
    var sb = subjectById(sub), max = ns.length;
    var opts = [3, 5, 10].filter(function (n) { return n < max; }).concat([max]);
    var h = '<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle">Clinidle</a> / <a href="#/clinidle/run">Long shift</a></p>' +
      "<h1>" + esc(sb ? sb.name : sub) + '</h1><p class="meta">' + max + " patient" + (max === 1 ? "" : "s") + ' in this subject. How long a shift?</p>' +
      '<ul class="wl-subs">' + opts.map(function (n) {
        return '<li><button type="button" data-len="' + n + '"><span class="ws-n">' + (n === max ? "All " + n : n) + " patient" + (n === 1 ? "" : "s") + '</span><span class="ws-c">' + (n === max ? "the whole subject" : "about " + Math.round(n * 4) + " min") + "</span></button></li>";
      }).join("") + "</ul></div>";
    setView(h, "Long shift");
    app.querySelectorAll(".wl-subs button").forEach(function (b) {
      b.onclick = function () {
        var len = +b.dataset.len, pick = ns.slice();
        for (var i = pick.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = pick[i]; pick[i] = pick[j]; pick[j] = t; }
        wlRunSave({ sub: sub, ns: pick.slice(0, len), i: 0, done: [], eng: null });
        location.hash = "#/clinidle/run/go";
      };
    });
  }
  /* The run itself: the same engine as the daily patient, played back to back. */
  function wlRunPlay() {
    var run = wlRunState();
    if (!wlOn() || !run || !run.ns || !run.ns.length) { location.replace("#/clinidle/run"); return; }
    if (run.i >= run.ns.length) return wlRunEnd(run);
    var n = run.ns[run.i], c = wlCase(n), sb = subjectById(run.sub);
    if (!c) { run.i++; wlRunSave(run); return wlRunPlay(); }
    /* short crumbs: the subject and the patient number are the kicker and the title right below, and the
       picker already says a shift does not touch the streak, so repeating all three here only crowded the page */
    setView('<div class="wrap narrow wl-host"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle">Clinidle</a> / <a href="#/clinidle/run">Long shift</a></p>' +
      '<div id="wl-box"></div></div>', "Long shift");
    window.SinaWardle.play(document.getElementById("wl-box"), c, {
      title: "Patient " + (run.i + 1) + " of " + run.ns.length, kicker: sb ? sb.name : "Long shift",
      lists: S.wardle.lists, attr: S.wardle.attr, slips: S.wardle.slips,
      load: function () { var r = wlRunState(); return (r && r.eng) || null; },
      save: function (e) { var r = wlRunState(); if (!r) return; r.eng = e; wlRunSave(r); },
      beyond: function (list, name) { var W = S.wardle, y = String(PROG || "").split("-")[0]; return (list === "dx" || list === "gdx") && (W.added || []).indexOf(name) > -1 && !((W.inCourse || {})[y] || {})[name]; },
      inLecture: function (list, name) { var y = String(PROG || "").split("-")[0], id = ((S.wardle.inCourse || {})[y] || {})[name]; return id && S.lectures[id] ? { title: lectureTitle(id) || S.lectures[id].title, href: "#/lecture/" + id } : null; },
      done: function (res) {
        var r = wlRunState(); if (!r) return;
        r.done.push({ n: n, score: res.score, total: c.stages.length, sq: res.squares, title: c.title || c.dx || ("Patient " + n) });
        r.i++; r.eng = null; wlRunSave(r);
      },
      end: function (x) {
        if (!x) return;
        var r = wlRunState(), last = r && r.i >= r.ns.length;
        x.innerHTML = '<button class="wl-btn" id="wl-next" type="button">' + (last ? "See the handover" : "Next patient") + "</button>";
        x.querySelector("#wl-next").onclick = function () { if (last) wlRunEnd(wlRunState()); else wlRunPlay(); };
      },
    });
  }
  function wlRunEnd(run) {
    var sb = subjectById(run.sub), got = 0, tot = 0, lecs = {};
    run.done.forEach(function (d) {
      got += d.score; tot += d.total;
      var c = wlCase(d.n);
      (c && c.stages || []).forEach(function (st) { (st.src || []).forEach(function (s2) { if (S.lectures[s2[0]]) lecs[s2[0]] = 1; }); });
    });
    var ids = Object.keys(lecs);
    var h = '<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle/run">Long shift</a> / Handover</p>' +
      "<h1>Handover</h1>" +
      '<p class="wl-tot"><strong>' + fmtPts(got) + " of " + tot + '</strong> across ' + run.done.length + " patient" + (run.done.length === 1 ? "" : "s") + " in " + esc(sb ? sb.name : run.sub) + ".</p>" +
      '<ul class="wl-run-list">' + run.done.map(function (d, i) {
        return "<li><span>" + (i + 1) + ". " + esc(d.title) + '</span><span class="wl-sq">' + wlSquares(d) + "</span><span>" + fmtPts(d.score) + " / " + d.total + "</span></li>";
      }).join("") + "</ul>";
    if (ids.length) h += '<h2 class="wl-h2">The lectures these patients came from</h2><ul class="lec-list">' + ids.map(function (id) {
      return '<li><a href="#/lecture/' + id + '"><span>' + esc(lectureTitle(id) || S.lectures[id].title) + "</span></a></li>";
    }).join("") + "</ul>";
    h += '<div class="row" style="margin-top:1.4rem"><a class="btn primary" href="#/clinidle/run">Another shift</a><a class="btn" href="#/clinidle">Today\'s patient</a></div></div>';
    setView(h, "Handover");
    wlRunClear();
  }

  function wlDay() {   /* today's case number, counted from the track's start date in local time */
    var s = wlTrack().start.split("-"), d = new Date();
    return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(+s[0], s[1] - 1, +s[2])) / 864e5) + 1;
  }
  function wlOn() { return !!(window.SinaWardle && wlTrack() && wlTrack().cases.length && wlDay() >= 1); }
  function wlCase(n) { return wlTrack().cases[n - 1] || null; }
  function wlAll() { return store.get(wlTrack().key, {}); }
  function wlStreak() {
    var a = wlAll(), n = wlDay(), k = a[n] && a[n].done && a[n].live ? n : n - 1, s = 0;
    while (k >= 1 && a[k] && a[k].done && a[k].live) { s++; k--; }
    return s;
  }
  function wlSquares(st) { return (st.sq || []).map(function (c) { return { g: "🟩", y: "🟨", r: "🟥", k: "⬛" }[c]; }).join(""); }
  /* the On-call shift card under today's patient, when this year has a shift */
  function shiftCardHTML() {
    var X = shiftFor(), st = X && window.SinaShift && SinaShift.strip({ lectures: X.lectures });
    if (!st) return "";
    return '<a class="sh-card" href="' + st.href + '"><span class="sh-card-t"><b>On-call shift</b><span class="sh-new">New</span></span>' +
      '<span class="sh-card-s">A night of patients from your ' + esc(X.title) + ' midterm. ' + esc(st.sub) + '</span><span class="btn primary">' + esc(st.cta) + "</span></a>";
  }
  function wardleView(arg) {
    if (!wlOn()) return notFound();
    var today = wlDay();
    if (arg === "archive") return wardleArchive();
    var n = arg ? parseInt(arg, 10) : today;
    if (!(n >= 1 && n <= today)) { location.replace("#/clinidle"); return; }
    if (!wlCase(n)) {
      setView('<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / Clinidle</p><h1>Clinidle</h1><p>The next patient is on the way. Meanwhile, take a long shift on one subject, or replay a past patient.</p><p><a class="btn primary" href="#/clinidle/run">Long shift</a></p><p><a class="btn" href="#/clinidle/archive">Past patients</a></p></div>', "Clinidle");
      return;
    }
    var c = wlCase(n), all = wlAll(), st = all[n] || { live: n === today, t0: Date.now() }, streak = wlStreak();
    function save() { var a = wlAll(); a[n] = st; store.set(wlTrack().key, a); }
    setView('<div class="wrap narrow wl-host"><p class="crumbs"><a href="#/">Home</a> / Clinidle · ' + (n === today ? "today's patient" : "past patient, not counted") + (streak ? " · " + streak + "-day streak" : "") + ' · <a href="#/clinidle/archive">Past patients</a> · <a class="cl-hl" href="#/clinidle/run">Long shift</a>' + (shiftFor() ? ' · <a href="#/clinidle/shift">On-call shift</a>' : "") + '</p><div id="wl-box"></div>' + shiftCardHTML() + '</div>', "Clinidle");
    function post(nick, then) {
      nick = nick.replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 20); if (!nick || !S.api) return;
      store.set("sina:nick", nick);
      fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "score", nick: nick, device: lbDevice(), paper: wlTrack().paper + n, score: st.score, total: c.stages.length, secs: Math.max(st.secs || 0, 15) }) })
        .then(function () { st.posted = nick; save(); sessionStorage.removeItem("sina:lb"); if (then) then(); });
    }
    function extras(x) {
      if (!x) return;
      var mid = new Date(); mid.setHours(24, 0, 0, 0); var left = mid - Date.now();
      x.innerHTML = '<button class="wl-btn" id="wl-share" type="button">Share my result</button><p class="src" id="wl-msg"></p>' +
        (st.live && S.api ? (st.posted ? "" : '<div class="rd-nick"><input id="wl-nick" maxlength="20" placeholder="Nickname for the leaderboard" value="' + esc(store.get("sina:nick", "")) + '"><button class="wl-btn" style="width:auto;padding:0 16px" id="wl-post" type="button">Post</button></div>') + '<div id="wl-lb"></div>' : "") +
        (n === today ? '<p class="meta">Next patient in ' + Math.floor(left / 36e5) + " h " + Math.floor(left % 36e5 / 6e4) + " min.</p>" : "");
      var msg = x.querySelector("#wl-msg");
      x.querySelector("#wl-share").onclick = function () {
        var t = "Clinidle " + (wlTrack().paper === "wardle1-" ? "1st year " : "") + "#" + n + " " + fmtPts(st.score) + "/" + c.stages.length + "\n" + wlSquares(st) + "\n" + location.origin + location.pathname + "#/clinidle";
        if (navigator.share) navigator.share({ text: t }).catch(function () {});
        else navigator.clipboard.writeText(t).then(function () { msg.textContent = "Copied. Paste it in the group chat."; }, function () { msg.textContent = t; });
      };
      var pb = x.querySelector("#wl-post"); if (pb) pb.onclick = function () { pb.disabled = true; post(x.querySelector("#wl-nick").value, function () { extras(x); }); };
      var lb = x.querySelector("#wl-lb"); if (lb) lbFetch(function (d) {
        if (!d || !d.ok || !document.body.contains(lb)) return;
        var tot = {}, me = (store.get("sina:nick", "") || "").toLowerCase();
        Object.keys(d.papers || {}).forEach(function (p) { var m = p.indexOf(wlTrack().paper) === 0 && /^\d+$/.test(p.slice(wlTrack().paper.length)) ? [p, p.slice(wlTrack().paper.length)] : null; if (!m || +m[1] <= today - 7) return; d.papers[p].forEach(function (r) { var k = String(r.nick).toLowerCase(), o = tot[k] = tot[k] || { nick: r.nick, s: 0, n: 0 }; o.s += +r.score; o.n++; }); });
        if (st.posted && !tot[me]) tot[me] = { nick: st.posted, s: st.score, n: 1 };
        var list = Object.keys(tot).map(function (k) { return tot[k]; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 10);
        if (list.length) lb.innerHTML = '<p class="wl-lab" style="margin-top:12px">Last 7 days</p><ol class="rd-lb">' + list.map(function (r) { return '<li' + (String(r.nick).toLowerCase() === me ? ' class="me"' : "") + "><span>" + esc(r.nick) + "</span><span>" + fmtPts(r.s) + " pts · " + r.n + " day" + (r.n > 1 ? "s" : "") + "</span></li>"; }).join("") + "</ol>";
      });
    }
    window.SinaWardle.play(document.getElementById("wl-box"), c, {
      title: "Clinidle #" + n, kicker: n === today ? "Today's patient" : "Past patient", lists: S.wardle.lists, attr: S.wardle.attr, slips: S.wardle.slips,
      load: function () { return st.eng || null; },
      save: function (e) { st.eng = e; save(); },
      beyond: function (list, name) { var W = S.wardle, y = String(PROG || "").split("-")[0]; return (list === "dx" || list === "gdx") && (W.added || []).indexOf(name) > -1 && !((W.inCourse || {})[y] || {})[name]; },
      inLecture: function (list, name) { var y = String(PROG || "").split("-")[0], id = ((S.wardle.inCourse || {})[y] || {})[name]; return id && S.lectures[id] ? { title: lectureTitle(id) || S.lectures[id].title, href: "#/lecture/" + id } : null; },
      lec: function (id) { return S.lectures[id] ? { title: lectureTitle(id) || S.lectures[id].title, href: "#/lecture/" + id } : null; },
      done: function (r) {
        st.done = true; st.score = r.score; st.sq = r.squares; st.secs = Math.round((Date.now() - st.t0) / 1000); save();
        if (st.live && !st.posted && store.get("sina:nick", "")) post(store.get("sina:nick", ""));
      },
      end: extras
    });
  }
  function wardleArchive() {
    var today = wlDay(), a = wlAll(), h = "";
    for (var n = Math.min(today, wlTrack().cases.length); n >= 1; n--) {
      var st = a[n];
      h += '<li><a href="#/clinidle/' + n + '"><span>Clinidle #' + n + (n === today ? " · today" : "") + "</span><span>" + (st && st.done ? fmtPts(st.score) + " / " + (wlCase(n) ? wlCase(n).stages.length : 5) : st ? "Started" : "Not played") + "</span></a></li>";
    }
    setView('<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle">Clinidle</a> / Past patients</p><h1>Past patients</h1><ol class="wl-arch">' + h + "</ol></div>", "Past patients");
  }

  /* ---------- leaderboard (best exam-mode score per nickname and past paper) ---------- */
  function lbDevice() { var d = store.get("sina:dev", ""); if (!d) { d = Math.random().toString(36).slice(2, 12); store.set("sina:dev", d); } return d; }
  function lbPostHTML() {
    return '<div class="lb-post"><p><strong>Leaderboard</strong> · post this score under a nickname (no real names needed).</p><div class="row"><input id="lb-nick" maxlength="20" placeholder="Nickname" value="' + esc(store.get("sina:nick", "")) + '"><button class="btn primary" id="lb-send">Post my score</button></div><p class="src" id="lb-msg"></p></div>';
  }
  function lbPostWire(p, paper, score, total, secs) {
    var b = p.querySelector("#lb-send"), inp = p.querySelector("#lb-nick"), msg = p.querySelector("#lb-msg");
    b.onclick = function () {
      var nick = inp.value.replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 20);
      if (!nick) { msg.textContent = "Pick a nickname first."; inp.focus(); return; }
      if (secs < total * 3) { msg.textContent = "Finished too fast to count (under 3 seconds per question)."; return; }
      store.set("sina:nick", nick); b.disabled = true; msg.textContent = "Sending…";
      fetch(S.api, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "score", nick: nick, device: lbDevice(), paper: paper, score: Math.round(score * 100) / 100, total: total, secs: secs }) })
        .then(function () { msg.innerHTML = 'Posted. <a href="#/leaderboard/' + paper + '">See the leaderboard</a>'; sessionStorage.removeItem("sina:lb"); store.set("sina:lbPending", { nick: nick, paper: paper, score: Math.round(score * 100) / 100, total: total, secs: secs, t: Date.now() }); }, function () { b.disabled = false; msg.textContent = "Could not send. Check your connection."; });
    };
  }
  function lbFetch(cb, fresh) {
    try { var c = JSON.parse(sessionStorage.getItem("sina:lb") || "null"); if (!fresh && c && Date.now() - c.t < 1e4) return cb(c.d); } catch (e) {}
    var save = function (d) { if (d && d.ok) { try { sessionStorage.setItem("sina:lb", JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} } cb(d); };
    /* plain fetch first (Apps Script answers with open CORS); JSONP only as a fallback */
    fetch(S.api, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) { if (d && d.ok) save(d); else jsonp(); }, jsonp);
    function jsonp() {
    var name = "sinaLb" + Date.now(), sc = document.createElement("script"), done = false;
    var fin = function (d) { if (done) return; done = true; try { delete window[name]; } catch (e) { window[name] = undefined; } sc.remove(); save(d); };
    window[name] = fin;
    sc.src = S.api + (S.api.indexOf("?") > -1 ? "&" : "?") + "callback=" + name;
    sc.onerror = function () { fin(null); };
    setTimeout(function () { fin(null); }, 15000);
    document.head.appendChild(sc);
    }
  }
  function leaderboardView(sel) {
    if (!S.api) return notFound();
    var frHead = window.SinaFriends && SinaFriends.on() && SinaFriends.header ? SinaFriends.header("board") : "";
    setView((frHead ? '<div class="wrap narrow fr">' + frHead + '<h2>Past paper leaderboard</h2>' : '<div class="wrap"><p class="crumbs"><a href="#/">Home</a> / Leaderboard</p><h1>Leaderboard</h1>') + '<p class="meta">Best exam-mode score per nickname on each past paper this week. Ties go to the faster time. Resets every Tuesday at 23:00.</p><div id="lb"><div class="loading-row">' + snakeLoader() + '<span>Loading the leaderboard…</span></div></div></div>', "Leaderboard");
    var cur = null, last = 0, timer = null;
    function load(fresh) { lbFetch(show, fresh); }
    timer = setInterval(function () { if (!document.getElementById("lb")) { clearInterval(timer); return; } if (!document.hidden) load(true); }, 15000);
    function show(d) {
      var box = document.getElementById("lb"); if (!box) return;
      var quiet = !!last; last = Date.now();
      if ((!d || !d.ok) && quiet) return;
      if (!d || !d.ok) { box.innerHTML = '<p class="src">Could not load the leaderboard. Try again later.' + (d && d.error ? " (" + esc(d.error) + ")" : "") + "</p>"; return; }
      var papers = JSON.parse(JSON.stringify(d.papers || {})), pend = store.get("sina:lbPending", null);
      /* your own score shows straight away, before the Sheet answers */
      if (pend && Date.now() - pend.t < 5 * 6e4) {
        var lst = papers[pend.paper] = papers[pend.paper] || [], mine = lst.filter(function (r) { return String(r.nick).toLowerCase() === pend.nick.toLowerCase(); })[0];
        if (!mine || mine.score / mine.total < pend.score / pend.total) { if (mine) lst.splice(lst.indexOf(mine), 1); lst.push({ nick: pend.nick, paper: pend.paper, score: pend.score, total: pend.total, secs: pend.secs }); lst.sort(function (a, b) { return b.score / b.total - a.score / a.total || a.secs - b.secs; }); }
        else if (mine && Math.abs(mine.score - pend.score) < 0.01) store.del("sina:lbPending");
      }
      var ids = Object.keys(papers).filter(function (id) { return (S.papers || []).some(function (x) { return x.id === id; }); });
      var me = (store.get("sina:nick", "") || "").toLowerCase(), title = function (id) { var x = (S.papers || []).filter(function (y) { return y.id === id; })[0]; return x ? x.title : id; };
      var overall = {};
      ids.forEach(function (id) { papers[id].forEach(function (r) { var k = String(r.nick).toLowerCase(), o = overall[k] = overall[k] || { nick: r.nick, score: 0, total: 0, n: 0, secs: 0 }; o.score += +r.score; o.total += +r.total; o.n++; o.secs += +r.secs; }); });
      if (cur === null || (cur !== "all" && !papers[cur])) cur = sel && papers[sel] ? sel : "all";
      function rows() {
        var list = cur === "all" ? Object.keys(overall).map(function (k) { return overall[k]; }).sort(function (a, b) { return b.score - a.score || a.secs - b.secs; }) : papers[cur];
        if (!list || !list.length) return '<p class="src">No scores yet. Do a past paper in Exam mode and post your score.</p>';
        var top = Math.max.apply(null, list.map(function (r) { return cur === "all" ? r.score : r.score / r.total; })) || 1;
        return '<ol class="lb-list">' + list.slice(0, 100).map(function (r, i) {
          var val = cur === "all" ? r.score : r.score / r.total, medal = ["🥇", "🥈", "🥉"][i] || (i + 1);
          var right = cur === "all" ? fmtPts(r.score) + " pts · " + r.n + " paper" + (r.n > 1 ? "s" : "") : fmtPts(r.score) + " / " + r.total + " · " + Math.floor(r.secs / 60) + ":" + ("0" + (r.secs % 60)).slice(-2);
          return '<li class="' + (String(r.nick).toLowerCase() === me ? "me" : "") + '" style="--d:' + (i * 0.04) + 's"><span class="lb-rank">' + medal + '</span><span class="lb-nick">' + esc(r.nick) + '</span><span class="lb-val">' + right + '</span><span class="lb-bar"><i style="--w:' + Math.round(val / top * 100) + '%"></i></span></li>';
        }).join("") + "</ol>";
      }
      function draw() {
        box.innerHTML = '<div class="lb-tabs"><button class="chip' + (cur === "all" ? " on" : "") + '" data-p="all">Overall</button>' + ids.map(function (id) { return '<button class="chip' + (cur === id ? " on" : "") + '" data-p="' + id + '">' + esc(title(id)) + "</button>"; }).join("") + "</div>" +
          '<p class="lb-live"><i></i>Live · refreshes every 15 seconds</p>' + (cur === "all" ? '<p class="src">Overall = sum of best scores across papers.</p>' : '<p class="src"><a href="#/paper/' + cur + '">Do this paper</a></p>') + rows();
        box.classList.toggle("quiet", quiet);
        box.querySelectorAll(".chip").forEach(function (c) { c.onclick = function () { cur = c.getAttribute("data-p"); draw(); }; });
        requestAnimationFrame(function () { box.querySelectorAll(".lb-bar i").forEach(function (i) { i.classList.add("go"); }); });
      }
      draw();
    }
    load(false);
  }

  /* ---------- Clinidle on-call shift: a run of patients from the lectures of an exam (js/data/shift-*.js).
     Each patient is a short Clinidle case (js/wardle.js plays it), then one question from the bank on the same lecture.
     A patient is discharged when every stage is solved and the question is right; the others come back the next day. ---------- */
  function shiftFor(prog) {
    var y = String(prog || PROG || "").split("-")[0], all = S.shifts || {}, ids = Object.keys(all).filter(function (k) { return all[k].program === y; });
    return ids.length ? all[ids[0]] : null;
  }
  function shiftKey(X) { return "sina:shift:" + X.id; }
  function dayStr(d) { d = d || new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function shiftSeed(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1e6) / 1e6; }; }
  /* today's ward: patients missed on earlier days first, then ones never seen, then the rest; fixed for the day */
  /* today's ward, or null until the student picks how many patients (size) */
  function shiftToday(X, size) {
    var D = store.get(shiftKey(X), { days: {}, out: {} }), today = dayStr();
    if (D.days[today]) return { D: D, day: D.days[today] };
    if (!size) return { D: D, day: null };
    D.last = size;
    var ids = X.patients.map(function (p) { return p.pid; }), rnd = shiftSeed(X.id + today);
    var shuffled = ids.slice().sort(function () { return rnd() - 0.5; });
    var missed = shuffled.filter(function (id) { return D.out[id] === "missed"; }), fresh = shuffled.filter(function (id) { return !D.out[id]; }), done = shuffled.filter(function (id) { return D.out[id] === "ok"; });
    var day = { list: missed.concat(fresh, done).slice(0, size), res: {} };
    D.days[today] = day; store.set(shiftKey(X), D);
    return { D: D, day: day };
  }
  function shiftSave(X, D) { store.set(shiftKey(X), D); }
  function shiftPatient(X, pid) { return X.patients.filter(function (p) { return p.pid === pid; })[0]; }
  function shiftMCQ(p) {
    if (!p.mq) return null; var L = S.lectures[p.mq[0]]; if (!L) return null;
    return (L.mcqs || []).filter(function (q) { return String(q.q).indexOf(p.mq[1]) === 0; })[0] || null;
  }
  function shiftLists(X) {
    var W = S.wardle, lists = {}, attr = {}, XL = X.lists || {}, XA = X.attr || {};
    Object.keys(W.lists).concat(Object.keys(XL)).forEach(function (k) {
      if (lists[k]) return;
      var own = XL[k] || [], have = {};
      own.forEach(function (e) { have[e[0]] = 1; });
      lists[k] = (W.lists[k] || []).filter(function (e) { return !have[e[0]]; }).concat(own);
    });
    Object.keys(lists).forEach(function (k) {
      var a = W.attr[k] || {}, ex = XA[k] || {}, v = {};
      [a.v || {}, ex.v || {}].forEach(function (src) { Object.keys(src).forEach(function (n) { v[n] = src[n]; }); });
      attr[k] = { cols: ex.cols || a.cols, v: v, near: (a.near || []).concat(ex.near || []) };
    });
    return { lists: lists, attr: attr };
  }
  function shiftState(r) { return !r || !r.done ? "wait" : r.ok ? "ok" : "missed"; }
  function shiftView(sub) {
    var X = shiftFor();
    if (!X || !window.SinaWardle) return notFound();
    var T = shiftToday(X), D = T.D, day = T.day;
    if (!day) return shiftPick(X, D);
    if (sub && shiftPatient(X, sub) && day.list.indexOf(sub) > -1) return shiftBed(X, D, day, sub);
    var res = day.res, done = day.list.filter(function (id) { return res[id] && res[id].done; }), ok = done.filter(function (id) { return res[id].ok; });
    var next = day.list.filter(function (id) { return !(res[id] && res[id].done); })[0];
    var pts = done.reduce(function (s, id) { return s + (res[id].score || 0) + (res[id].mq ? 1 : 0); }, 0);
    var h = '<div class="wrap narrow sh"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle">Clinidle</a> / On-call shift</p>' +
      '<p class="sh-k">' + esc(X.title) + " midterm · " + X.lectures.length + " lectures</p><h1>On-call shift</h1>" +
      '<p class="meta">' + day.list.length + " patients tonight. Anyone you miss comes back next shift.</p>" +
      '<div class="sh-stats"><span class="sh-pill ok">' + ok.length + " discharged</span>" + (done.length - ok.length ? '<span class="sh-pill no">' + (done.length - ok.length) + " back next shift</span>" : "") + '<span class="sh-pill">' + fmtPts(pts) + " pts</span></div>" +
      '<ol class="sh-ward">' + day.list.map(function (id, i) {
        var p = shiftPatient(X, id), r = res[id], s = shiftState(r), sub2 = s === "ok" ? "Discharged" : s === "missed" ? "Missed, back next shift" : (D.out[id] === "missed" ? "Back from earlier · " : "") + p.c.tag + " · " + p.c.line.split(". ")[0].replace(/\.$/, "") + ".";
        return '<li class="sh-bed ' + s + (id === next ? " next" : "") + '"><a href="#/clinidle/shift/' + id + '"><i aria-hidden="true"></i><span><b>Bed ' + (i + 1) + " · " + esc(p.name) + ", " + p.age + "</b><small>" + esc(sub2) + "</small></span></a></li>";
      }).join("") + "</ol>";
    if (next) h += '<a class="btn primary sh-go" href="#/clinidle/shift/' + next + '">' + (done.length ? "Next patient" : "Start the shift") + "</a>";
    else h += shiftHandover(X, D, day);
    setView(h + "</div>", "On-call shift");
    var sb = document.getElementById("sh-share");
    if (sb) sb.onclick = function () {
      var sq = day.list.map(function (id) { return res[id] && res[id].ok ? "🟩" : "🟥"; }).join("");
      var t = "Clinidle on-call shift · " + X.title + "\n" + ok.length + "/" + day.list.length + " discharged · " + fmtPts(pts) + " pts\n" + sq + "\n" + location.origin + location.pathname + "#/clinidle/shift", m = document.getElementById("sh-msg");
      if (navigator.share) navigator.share({ text: t }).catch(function () {});
      else navigator.clipboard.writeText(t).then(function () { m.textContent = "Copied. Paste it in the group chat."; }, function () { m.textContent = t; });
    };
  }
  /* start of a night: the student picks the ward size; the last choice is preselected */
  function shiftPick(X, D) {
    var sizes = X.sizes || [3, 5, 8], names = { 3: "Short", 5: "Normal", 8: "Long" }, mins = { 3: "about 15 minutes", 5: "about 25 minutes", 8: "about 45 minutes" }, def = D.last || X.size || sizes[1];
    var back = Object.keys(D.out).filter(function (id) { return D.out[id] === "missed"; }).length;
    var h = '<div class="wrap narrow sh"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle">Clinidle</a> / On-call shift</p>' +
      '<p class="sh-k">' + esc(X.title) + " midterm · " + X.lectures.length + " lectures</p><h1>On-call shift</h1>" +
      '<p class="meta">Solve each patient step by step, then answer two quick questions. Get everything right and they go home. Miss something and they come back next shift.</p>' +
      (back ? '<p class="sh-back">' + back + (back === 1 ? " patient is" : " patients are") + " back from an earlier night. They come first.</p>" : "") +
      '<h2 class="sh-h2">How long is tonight\u2019s shift?</h2><div class="sh-sizes" role="group" aria-label="Shift length">' +
      sizes.map(function (n) { return '<button type="button" class="sh-size' + (n === def ? " on" : "") + '" data-n="' + n + '"><b>' + (names[n] || n) + "</b><span>" + n + " patients</span><small>" + (mins[n] || "") + "</small></button>"; }).join("") + "</div></div>";
    setView(h, "On-call shift");
    document.querySelectorAll(".sh-size").forEach(function (b) { b.onclick = function () { shiftToday(X, +b.dataset.n); shiftView(); }; });
  }
  function shiftHandover(X, D, day) {
    var res = day.res, missed = day.list.filter(function (id) { return !res[id].ok; }), lecs = {};
    day.list.forEach(function (id) { lecs[shiftPatient(X, id).lec] = 1; });
    var h = '<section class="sh-hand"><h2>Handover</h2><p class="meta">' + (day.list.length - missed.length) + " of " + day.list.length + " discharged." + (missed.length ? " Back next shift:" : " Clean shift.") + "</p>";
    missed.forEach(function (id) {
      var p = shiftPatient(X, id), r = res[id], st0 = p.c.stages[0], wrongStage = p.c.stages.filter(function (s, i) { return (r.solved || [])[i] === -1; })[0];
      h += '<div class="sh-miss"><b>' + esc(p.name) + " · " + esc(p.c.dx) + "</b>" +
        (wrongStage ? "<p>Not found: " + esc(wrongStage.label.toLowerCase()) + ", " + esc(wrongStage.answer) + ". " + esc(wrongStage.why) + "</p>" : r.kc === false ? "<p>Missed the detail: " + esc(p.k.o[p.k.a]) + ".</p>" : r.mq === false ? "<p>Right diagnosis, but the exam question was missed.</p>" : "<p>" + esc(st0.why) + "</p>") +
        '<a href="#/lecture/' + p.lec + '">' + esc(lectureTitle(p.lec) || p.lec) + "</a></div>";
    });
    h += '<p class="sh-lecs">Lectures on tonight’s ward: ' + Object.keys(lecs).map(function (l) { return '<a href="#/lecture/' + l + '">' + esc(lectureTitle(l) || l) + "</a>"; }).join(", ") + "</p>" +
      '<button class="btn primary" id="sh-share" type="button">Share my shift</button><p class="src" id="sh-msg"></p><p class="meta">A new ward opens tomorrow.</p></section>';
    return h;
  }
  function shiftBed(X, D, day, pid) {
    var p = shiftPatient(X, pid), bed = day.list.indexOf(pid) + 1, r = day.res[pid] = day.res[pid] || {}, L = shiftLists(X), q = shiftMCQ(p);
    var nextId = day.list.filter(function (id) { return id !== pid && !(day.res[id] && day.res[id].done); })[0];
    function save() { shiftSave(X, D); }
    setView('<div class="wrap narrow wl-host sh"><p class="crumbs"><a href="#/">Home</a> / <a href="#/clinidle/shift">On-call shift</a> / Bed ' + bed + '</p><div id="wl-box"></div></div>', "Bed " + bed);
    function finish() {
      var solvedAll = (r.solved || []).every(function (s) { return s !== -1 && s !== null; });
      r.ok = solvedAll && r.kc !== false && r.mq !== false; r.done = true; D.out[pid] = r.ok ? "ok" : "missed"; save();
    }
    function navHTML() { return '<a class="wl-btn primary" href="#/clinidle/shift' + (nextId ? "/" + nextId : "") + '">' + (nextId ? "Next patient" : "Back to the ward") + '</a><a class="wl-btn" href="#/clinidle/shift">The ward</a>'; }
    function verdict() { return '<p class="sh-qd ' + (r.ok ? "ok" : "no") + '">' + (r.ok ? "Discharged." : "Back next shift.") + "</p>"; }
    /* the two questions after the round: the detail this patient hides, then one exam question from the bank */
    /* options shuffled the same way every time for this patient, so the answer is not always first */
    var K = null;
    if (p.k) { var ord = p.k.o.map(function (o, i) { return i; }), rn = shiftSeed(pid); ord.sort(function () { return rn() - 0.5; });
      K = { q: p.k.q, options: ord.map(function (i) { return p.k.o[i]; }), notes: ord.map(function (i) { return p.k.n[i]; }), answer: ord.indexOf(p.k.a) }; }
    function srcLine(k) {
      return k.b ? '<p class="sh-src"><span class="sh-beyond">Beyond the course</span> Source: <a href="' + esc(k.u) + '" target="_blank" rel="noopener">' + esc(k.ut) + "</a></p>"
        : '<p class="sh-src">From the lecture: <a href="#/lecture/' + k.lec + '">' + esc(lectureTitle(k.lec) || k.lec) + "</a></p>";
    }
    function ask(x, Q, key, lab, extra, then) {
      var ans = Q.answers || [Q.answer], pick = null;
      x.innerHTML = '<section class="sh-q"><p class="wl-lab">' + lab + '</p><h2 class="wl-q">' + esc(Q.q) + "</h2>" +
        '<div class="sh-opts">' + Q.options.map(function (o, n) { return '<button type="button" class="opt" aria-pressed="false" data-n="' + n + '"><span class="letter">' + "ABCDEFG"[n] + "</span><span>" + esc(o) + "</span></button>"; }).join("") + "</div>" +
        '<p class="wl-note" id="sh-note" role="status"></p><button type="button" class="wl-btn primary" id="sh-chk">Check</button><div id="sh-fb"></div></section>';
      var opts = x.querySelectorAll(".sh-opts .opt"), chk = x.querySelector("#sh-chk");
      opts.forEach(function (bt) { bt.onclick = function () { pick = +bt.dataset.n; opts.forEach(function (o) { o.classList.toggle("picked", o === bt); o.setAttribute("aria-pressed", String(o === bt)); }); x.querySelector("#sh-note").textContent = ""; }; });
      chk.onclick = function () {
        if (pick === null) { x.querySelector("#sh-note").textContent = "Pick an answer first."; return; }
        r[key] = ans.indexOf(pick) > -1; save();
        opts.forEach(function (o, n) {
          o.disabled = true; o.classList.remove("picked"); o.classList.add(ans.indexOf(n) > -1 ? "correct" : n === pick ? "wrong" : "dim");
          var on = Q.notes && Q.notes[n]; if (on) o.insertAdjacentHTML("beforeend", '<span class="onote">' + (/^(right|correct|wrong)\b/i.test(on) ? "" : ans.indexOf(n) > -1 ? "Correct. " : "Wrong. ") + esc(on) + "</span>");
        });
        chk.remove();
        x.querySelector("#sh-fb").innerHTML = (Q.why ? '<p class="wl-why">' + esc(Q.why) + "</p>" : "") + (extra || "") + '<button type="button" class="wl-btn primary" id="sh-on">Continue</button>';
        x.querySelector("#sh-on").onclick = function () { then(x); x.scrollIntoView({ block: "start", behavior: "smooth" }); };
      };
    }
    function recap() {
      var h = "";
      if (K && r.kc !== undefined) h += '<p class="sh-qd">' + (r.kc ? "The detail: caught." : "The detail: missed.") + "</p>";
      if (q && r.mq !== undefined) h += '<p class="sh-qd">' + (r.mq ? "Exam question: right." : "Exam question: missed.") + "</p>";
      return h;
    }
    /* called each time the engine draws its end screen */
    function examQ(x) {
      if (!x) return;
      if (K && r.kc === undefined) return ask(x, K, "kc", "The detail · read the case closely", srcLine(p.k), examQ);
      if (q && r.mq === undefined) return ask(x, q, "mq", "Exam question · " + esc(lectureTitle(p.lec) || ""), "", examQ);
      if (!r.done) finish();
      x.innerHTML = recap() + verdict() + navHTML();
    }
    window.SinaWardle.play(document.getElementById("wl-box"), p.c, {
      title: "Bed " + bed + " · " + p.name, kicker: "On-call shift · " + X.title, lists: L.lists, attr: L.attr, slips: S.wardle.slips,
      load: function () { return r.eng || null; },
      save: function (e) { r.eng = e; r.solved = e.solved; save(); },
      beyond: function (list, name) { return ((X.beyond || {})[list] || []).indexOf(name) > -1; },
      inLecture: function () { return null; },
      lec: function (id) { return S.lectures[id] ? { title: lectureTitle(id) || S.lectures[id].title, href: "#/lecture/" + id } : null; },
      done: function (res) { r.score = res.score; r.sq = res.squares; save(); },
      end: examQ
    });
  }

  /* read by the On-call strip on the midterm card: what to show for this midterm, or null when it has no shift */
  window.SinaShift = {
    strip: function (m) {
      var X = shiftFor(); if (!X || !m) return null;
      var ids = [].concat.apply([], (m.groups || []).map(function (g) { return g.items || []; })).concat(m.lectures || []);
      if (!X.lectures.some(function (l) { return ids.indexOf(l) > -1; })) return null;
      var D = store.get(shiftKey(X), { days: {}, out: {} }), day = D.days[dayStr()];
      if (!day) return { href: "#/clinidle/shift", sub: "Pick a short, normal or long night.", cta: "Start shift", badge: "New" };
      var res = day.res, done = day.list.filter(function (id) { return res[id] && res[id].done; }).length, ok = day.list.filter(function (id) { return res[id] && res[id].ok; }).length;
      return { href: "#/clinidle/shift", sub: "Tonight's ward: " + ok + " of " + day.list.length + " patients discharged", cta: done === day.list.length ? "See handover" : done ? "Continue" : "Start shift", badge: "New" };
    }
  };
  /* ---------- #/prep, #/prep/<n>: Exam preparation ----------
     Left: the lecture checklist of an upcoming midterm (revised and questions right fill in by themselves; "can explain" is ticked by hand).
     Right: a pomodoro with an optional focus mode, and the students studying on Sina, by year (js/community.js, SinaHall). */
  var POMO = "sinaui:pomo", FOCUS_MIN = 25, BREAK_MIN = 5, pomoTick = 0, prepStop = null;
  function pomo() { return store.get(POMO, null); }
  function pomoSet(p) { if (p) store.set(POMO, p); else { try { localStorage.removeItem(POMO); } catch (e) {} } pomoPaint(); }
  function pomoLeft(p) { return p ? Math.max(0, Math.round(((p.pausedLeft != null ? p.pausedLeft : p.end - Date.now())) / 1000)) : FOCUS_MIN * 60; }
  function mmss(s) { return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + s % 60).slice(-2); }
  function focusOn() { var p = pomo(); document.documentElement.classList.toggle("focus-mode", !!(p && p.focus && p.phase === "focus" && p.pausedLeft == null)); }
  /* the small timer that follows the student to the lecture, with pause and stop */
  function pomoPaint() {
    var p = pomo(), pill = document.getElementById("pomo-pill");
    focusOn();
    if (!p) { if (pill) pill.remove(); clearInterval(pomoTick); pomoTick = 0; leaveFull(); paintPrepClock(); return; }
    if (!pomoTick) pomoTick = setInterval(pomoStep, 1000);
    if (p.bar === false) { if (pill) pill.remove(); paintPrepClock(); return; }   /* hidden with its x: the timer keeps running */
    if (!pill) {
      pill = document.createElement("div"); pill.id = "pomo-pill"; pill.className = "pomo-pill"; pill.setAttribute("role", "timer");
      pill.innerHTML = '<a class="pp-t" href="#/prep" aria-label="Open Exam preparation"><span class="pp-k"></span><b></b></a><button type="button" class="pp-b pp-pause"></button><button type="button" class="pp-b pp-x" aria-label="Hide the timer (it keeps running)" title="Hide the timer (it keeps running)">×</button>';
      document.body.appendChild(pill);
      pill.querySelector(".pp-pause").onclick = pomoToggle;
      pill.querySelector(".pp-x").onclick = function () { var q = pomo(); if (q) { q.bar = false; pomoSet(q); toast("Timer hidden. It keeps running; Exam preparation shows it."); } };
    }
    var left = pomoLeft(p);
    pill.querySelector(".pp-k").textContent = p.phase === "focus" ? "Focus" : "Break";
    pill.querySelector("b").textContent = mmss(left);
    var pb = pill.querySelector(".pp-pause"); pb.textContent = p.pausedLeft != null ? "Resume" : "Pause";
    pill.classList.toggle("brk", p.phase !== "focus");
    paintPrepClock();
  }
  function pomoStep() {
    var p = pomo(); if (!p) return pomoPaint();
    if (p.pausedLeft == null && Date.now() >= p.end) {
      if (p.phase === "focus") { p.phase = "break"; p.end = Date.now() + BREAK_MIN * 6e4; p.done = (p.done || 0) + 1; awayEnd(p);
        if (p.lec) { var pn = store.get("sina:pomoN", {}); pn[p.lec] = (pn[p.lec] || 0) + 1; store.set("sina:pomoN", pn); }   /* focus sessions per lecture, shown on the checklist */ var on = Math.max(0, Math.round(FOCUS_MIN - (p.away || 0) / 6e4)); toast("Focus session done: " + on + " of " + FOCUS_MIN + " minutes on Sina. Take a " + BREAK_MIN + "-minute break.", 6000); p.away = 0; leaveFull(); }
      else { toast("Break over. Start another focus session when you’re ready."); return pomoSet(null); }
      store.set(POMO, p);
    }
    pomoPaint();
  }
  function pomoToggle() {
    var p = pomo(); if (!p) return;
    if (p.pausedLeft != null) { p.end = Date.now() + p.pausedLeft; delete p.pausedLeft; if (p.focus && p.phase === "focus") goFull(); } else { p.pausedLeft = Math.max(0, p.end - Date.now()); leaveFull(); }
    pomoSet(p);
  }
  function paintPrepClock() {
    var c = document.getElementById("pomo-clk"); if (!c) return;
    var p = pomo(), go = document.getElementById("pomo-go"), ph = document.getElementById("pomo-ph");
    c.textContent = mmss(pomoLeft(p));
    if (ph) ph.textContent = !p ? FOCUS_MIN + " min focus · " + BREAK_MIN + " min break" : p.phase === "focus" ? "Focus" + (p.pausedLeft != null ? " (paused)" : "") + " · " + p.title : "Break · " + BREAK_MIN + " min";
    if (go) go.textContent = !p ? "Start focus session" : p.pausedLeft != null ? "Resume" : "Pause";
    var st = document.getElementById("pomo-stop"); if (st) st.hidden = !p;
    var sb = document.getElementById("pomo-bar"); if (sb) sb.hidden = !(p && p.bar === false);
  }
  window.addEventListener("load", function () { if (pomo()) pomoPaint(); });
  /* focus mode: full screen while the session runs (the student can still leave it; a website cannot lock the browser),
     and the time spent on other tabs or apps is counted and shown when they come back and at the end */
  var wentFull = false;
  function goFull() { var d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (f && !document.fullscreenElement) { try { var r = f.call(d); wentFull = true; if (r && r.catch) r.catch(function () { wentFull = false; }); } catch (e) { wentFull = false; } } }
  function leaveFull() { wentFull = false; var x = document.exitFullscreen || document.webkitExitFullscreen; if (x && (document.fullscreenElement || document.webkitFullscreenElement)) { try { var r = x.call(document); if (r && r.catch) r.catch(function () {}); } catch (e) {} } }
  function awayEnd(p) { if (p && p.awaySince) { p.away = (p.away || 0) + (Date.now() - p.awaySince); delete p.awaySince; } }
  document.addEventListener("visibilitychange", function () {
    var p = pomo(); if (!p || p.phase !== "focus" || p.pausedLeft != null || !p.focus) return;
    if (document.visibilityState === "hidden") { p.awaySince = Date.now(); store.set(POMO, p); return; }
    var gone = p.awaySince ? Date.now() - p.awaySince : 0; awayEnd(p); store.set(POMO, p);
    if (gone >= 1e4) toast("You were away for " + (gone < 6e4 ? Math.round(gone / 1e3) + " seconds" : Math.round(gone / 6e4) + " min") + ". Your focus session is still running.", 5000);
  });

  /* ---------- the January 2027 timetable ----------
     One paper covers several subjects, so more than one subject can share a date: Chemistry and Biochemistry are
     examined together on the 12th, Cell Biology and Genetics on the 15th, and so on. Dates from the faculty's
     own schedule. Month is 0-based, so 0 is January. */
  var EXAM_DATES = {
    anat1: [2027, 0, 4], pubhealth1: [2027, 0, 6], physics1: [2027, 0, 8], biophys1: [2027, 0, 8],
    chem1: [2027, 0, 12], biochem1: [2027, 0, 12], cellbio1: [2027, 0, 15], genetics1: [2027, 0, 15], term1: [2027, 0, 18],
    anat3: [2027, 0, 4], firstaid: [2027, 0, 6], physio: [2027, 0, 8], semio: [2027, 0, 12],
    biochem: [2027, 0, 15], history: [2027, 0, 18]
  };
  function examDate(sid) { var d = EXAM_DATES[sid]; return d ? new Date(d[0], d[1], d[2]) : null; }
  /* "until Anatomy 3", or "until 4 January" when two subjects share the paper */
  function examWhich(when) {
    var on = examSubjects().filter(function (x) { var d = examDate(x.id); return d && +d === +when; });
    if (on.length === 1) return on[0].name || on[0].id;
    return when.getDate() + " " + ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][when.getMonth()];
  }
  /* the next paper this student sits, or the last one once they are all behind them */
  function nextExam() {
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var mine = examSubjects().map(function (x) { return examDate(x.id); }).filter(Boolean).sort(function (a, b) { return a - b; });
    if (!mine.length) return null;
    var soon = mine.filter(function (d) { return d >= t0; })[0];
    return soon || mine[mine.length - 1];
  }
  function prepView(which) {
    if (prepStop) { prepStop(); prepStop = null; }
    var EXAMS = nextExam() || new Date(2027, 0, 4), t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var dEx = Math.round((EXAMS - t0) / 864e5);
    var tabs = "";
    var subs = examSubjects();
    var pick = store.get("sinaui:prepSub", ""), chosen = subs[0] || null;
    subs.forEach(function (x) { if (x.id === pick) chosen = x; });
    var lm = chosen ? { subject: chosen.id, groups: [{ items: subLectures(chosen).map(function (x) { return x.id; }) }] } : null;
    var show = '<label class="pp-show"><span class="sr-only">Show lectures from</span><select id="pp-sub">' + 
      subs.map(function (x) { return '<option value="' + x.id + '"' + (chosen === x ? " selected" : "") + ">" + esc(x.name || x.id) + "</option>"; }).join("") + "</select></label>";
    var rows = lm ? midRows(lm) : [], rev = store.get("sina:revised", {}), ex = store.get("sina:explain", {}), pn = store.get("sina:pomoN", {});
    var head = '<div class="pp-head"><h1>Exam preparation</h1><a class="btn small-btn pp-mock" href="#/mocks">Mock exams</a>' +
      (dEx >= 0 ? '<div class="pp-when"><b>' + (dEx === 0 ? "Today" : dEx === 1 ? "1 day" : dEx + " days") + "</b><span>" + (dEx === 0 ? "next paper" : "until " + examWhich(EXAMS)) + "</span></div>" : "") + "</div>";
    var grp = {}, lastG = null, gset = {};
    if (chosen) subLectures(chosen).forEach(function (x) { grp[x.id] = x.group; gset[x.group] = 1; });
    var nGroups = Object.keys(gset).length;
    var nEx = rows.filter(function (r) { return ex[r.id]; }).length;
    var list = !lm ? '<p class="meta">Choose a subject above to see its lectures.</p>' :
      '<table class="pp-tbl"><thead><tr><th scope="col">Lecture</th><th scope="col">Revised</th><th scope="col" title="Questions right">Right</th><th scope="col">Explain <button type="button" class="pp-q" id="pp-q" aria-label="What Can explain means">?</button></th></tr></thead><tbody>' +
      rows.map(function (r) {
        var g = grp[r.id], gh = g && g !== lastG && nGroups > 1 ? '<tr class="pp-grp"><th colspan="4" scope="colgroup">' + esc(g) + "</th></tr>" : ""; lastG = g;
        var pct = r.total ? Math.round(r.right / r.total * 100) : 0, sub = (S.lectures[r.id] && S.lectures[r.id].subject) || lm.subject;
        return gh + '<tr><th scope="row"><a href="#/lecture/' + r.id + '">' + esc(r.title) + '</a>' + (pn[r.id] ? '<span class="pp-pn">' + pn[r.id] + " focus session" + (pn[r.id] > 1 ? "s" : "") + "</span>" : "") + '</th>' +
          '<td><button type="button" class="pp-box' + (rev[r.id] ? " on" : "") + '" data-k="revised" data-id="' + r.id + '" role="checkbox" aria-checked="' + !!rev[r.id] + '" aria-label="Revised: ' + esc(r.title) + '"></button></td>' +
          '<td>' + (r.right ? '<a class="pp-bar" href="#/subject/' + sub + "/questions/" + r.id + '" title="' + r.right + " of " + r.total + ' right"><span><i style="width:' + pct + '%"></i></span><em>' + pct + '%</em></a>'
            /* a column of 29 identical "0%" says nothing and takes width from the titles */
            : '<a class="pp-bar none" href="#/subject/' + sub + "/questions/" + r.id + '" title="No questions right yet in this lecture" aria-label="No questions right yet, practise this lecture">\u2013</a>') + "</td>" +
          '<td><button type="button" class="pp-box' + (ex[r.id] ? " on" : "") + '" data-k="explain" data-id="' + r.id + '" role="checkbox" aria-checked="' + !!ex[r.id] + '" aria-label="Can explain: ' + esc(r.title) + '"></button></td></tr>';
      }).join("") + "</tbody></table>";
    var opts = rows.map(function (r) { return '<option value="' + r.id + '">' + esc(r.title) + "</option>"; }).join("");
    var timer = '<section class="pp-card pp-pomo" aria-labelledby="pp-pomo-h"><p class="pp-k" id="pp-pomo-h">Pomodoro</p><div class="pp-clk" id="pomo-clk">25:00</div><p class="pp-ph" id="pomo-ph"></p>' +
      (opts ? '<label class="pp-lbl" for="pomo-lec">Lecture</label><select id="pomo-lec">' + opts + "</select>" : "") +
      '<div class="pp-sw"><div><b>Focus mode</b><span>Full screen, menus hidden</span></div><button type="button" class="pp-tg" id="pomo-focus" role="switch" aria-checked="false" aria-label="Focus mode"></button></div>' +
      '<button type="button" class="btn primary pp-go" id="pomo-go">Start focus session</button><div class="pp-row2"><button type="button" class="pp-stop" id="pomo-bar" hidden>Show the timer bar</button><button type="button" class="pp-stop" id="pomo-stop" hidden>Stop</button></div></section>';
    var hall = window.SinaHall && SinaHall.on() ? '<section class="pp-card pp-hall" aria-labelledby="pp-hall-h"><h2 id="pp-hall-h">Studying with you</h2><div id="pp-hall"><p class="meta">Loading…</p></div>' +
      '<div class="pp-sw pp-me"><div><b>Show me in this list</b><span id="pp-me-s"></span></div><button type="button" class="pp-tg" id="pp-me" role="switch" aria-label="Show me in this list"></button></div></section>' : "";
    setView('<div class="wrap pp-page"><p class="crumbs"><a href="#/">Home</a> / Exam preparation</p>' + tabs + head +
      '<div class="pp-grid"><section class="pp-card pp-list" aria-labelledby="pp-list-h"><div class="pp-lh"><h2 id="pp-list-h">Lecture checklist</h2>' + (lm ? '<span>' + nEx + " of " + rows.length + " explained</span>" : "") + "</div>" + show + list + "</section>" +
      '<div class="pp-side">' + timer + hall + "</div></div></div>", "Exam preparation");

    /* checklist ticks */
    app.querySelectorAll(".pp-box").forEach(function (b) {
      b.onclick = function () {
        var key = "sina:" + b.getAttribute("data-k"), id = b.getAttribute("data-id"), mm = store.get(key, {}), on = !mm[id];
        if (on) mm[id] = today(); else delete mm[id];
        store.set(key, mm); b.classList.toggle("on", on); b.setAttribute("aria-checked", String(on));
        var c = app.querySelector(".pp-lh span"); if (c) c.textContent = rows.filter(function (r) { return store.get("sina:explain", {})[r.id]; }).length + " of " + rows.length + " explained";
      };
    });
    var ps = document.getElementById("pp-sub"); if (ps) ps.onchange = function () { store.set("sinaui:prepSub", ps.value); prepView(which); };
    var pq = document.getElementById("pp-q"); if (pq) pq.onclick = function () { toast("Tick Can explain when you can teach the lecture's main idea without your notes.", 4500); };
    /* pomodoro */
    var fo = document.getElementById("pomo-focus"), sel = document.getElementById("pomo-lec"), p0 = pomo();
    var wantFocus = store.get("sinaui:focusPref", false);
    fo.classList.toggle("on", wantFocus); fo.setAttribute("aria-checked", String(wantFocus));
    fo.onclick = function () { wantFocus = !wantFocus; store.set("sinaui:focusPref", wantFocus); fo.classList.toggle("on", wantFocus); fo.setAttribute("aria-checked", String(wantFocus)); var p = pomo(); if (p) { p.focus = wantFocus; pomoSet(p); } };
    if (sel) { var weak = rows.slice().sort(function (a, b) { return a.cov - b.cov; })[0]; sel.value = p0 && p0.lec ? p0.lec : weak ? weak.id : sel.value; }
    document.getElementById("pomo-go").onclick = function () {
      var p = pomo();
      if (p) return pomoToggle();
      var lid = sel ? sel.value : "", title = lid ? lectureTitle(lid) : "Free study";
      pomoSet({ phase: "focus", end: Date.now() + FOCUS_MIN * 6e4, lec: lid, title: String(title).split(":")[0], focus: wantFocus, away: 0 });
      if (wantFocus) goFull();
      if (lid) location.hash = "#/lecture/" + lid;
    };
    document.getElementById("pomo-stop").onclick = function () { pomoSet(null); };
    document.getElementById("pomo-bar").onclick = function () { var q = pomo(); if (q) { delete q.bar; pomoSet(q); } };
    paintPrepClock();

    /* studying with you */
    var box = document.getElementById("pp-hall"); if (!box) return;
    var me = document.getElementById("pp-me"), meS = document.getElementById("pp-me-s");
    function paintMe() {
      var hid = SinaHall.hidden(), nm = SinaHall.name();
      me.classList.toggle("on", !hid && !!nm); me.setAttribute("aria-checked", String(!hid && !!nm));
      meS.innerHTML = !nm ? 'Choose a chat name to appear: <a href="#/chat">open the chat</a>' : hid ? "Hidden from this list" : "Shown as " + esc(nm);
    }
    paintMe();
    me.onclick = function () { if (!SinaHall.name()) { location.hash = "#/chat"; return; } SinaHall.setHidden(!SinaHall.hidden()); paintMe(); };
    if (!store.get("sina:hallSeen", false)) {
      store.set("sina:hallSeen", true);
      box.insertAdjacentHTML("beforebegin", '<p class="pp-notice">New: students with a chat name are listed here so you can see who else is studying. Don’t want to be listed? Turn off <b>Show me in this list</b> below.</p>');
    }
    var DAY = 864e5;
    prepStop = SinaHall.watch(function (H, P, myUid) {
      if (!document.body.contains(box)) { if (prepStop) { prepStop(); prepStop = null; } return; }
      if (!H) { box.innerHTML = '<p class="meta">The list isn’t available right now.</p>'; return; }
      var by = { y1: {}, y2: {} }, now = Date.now();
      Object.keys(H).forEach(function (u) {
        var e = H[u] || {}; if (!by[e.y] || !e.n || now - (e.t || 0) > 60 * DAY) return;
        if (u === myUid && SinaHall.hidden()) return;
        var k = String(e.n).toLowerCase(), cur = by[e.y][k];
        var on = !!P[u], mine = u === myUid;
        if (!cur) by[e.y][k] = { n: e.n, on: on, me: mine, t: e.t || 0 };
        else { cur.on = cur.on || on; cur.me = cur.me || mine; cur.t = Math.max(cur.t, e.t || 0); }
      });
      var yr = String(PROG || "").split("-")[0], order = yr === "y1" ? ["y1", "y2"] : ["y2", "y1"];
      box.innerHTML = order.map(function (y) {
        var L = Object.keys(by[y]).map(function (k) { return by[y][k]; }).sort(function (a, b) { return b.me - a.me || b.on - a.on || b.t - a.t; });
        var nOn = L.filter(function (x) { return x.on; }).length;
        return '<div class="pp-yr"><p class="pp-yh">' + (y === "y1" ? "1st year" : "2nd year") + " · " + L.length + (nOn ? ' \u00b7 <span class="pp-on">' + nOn + " online</span>" : "") + "</p>" +
          (L.length ? '<ul class="pp-names">' + L.map(function (x) { return '<li' + (x.on ? ' class="on"' : "") + ">" + (x.on ? '<i aria-label="online"></i>' : "") + esc(x.n) + (x.me ? " <small>(you)</small>" : "") + "</li>"; }).join("") + "</ul>" : '<p class="meta">No one yet.</p>') + "</div>";
      }).join("");
    });
  }
  /* ---------- a one-time note from Saad, shown on Home after the welcome and the first tour; X closes it for good ----------
     NOT SHOWN at the moment: nothing calls homeNote. The text below is the last one written, kept as the shape for the next.
     To bring a note back: rewrite the paragraphs, give NOTE_KEY a new name (or students who closed the last one never see it),
     and call homeNote from the Home route. */
  var NOTE_KEY = "sina:note:bigupdate-dec26";
  function homeNote() {
    if (store.get(NOTE_KEY, null) || !store.get("sina:welcomed", null) || !store.get("sina:tourDone", null)) return;
    if (document.getElementById("note-dlg") || document.getElementById("welcome")) return;
    var h = '<div class="rdlg note-dlg" id="note-dlg" role="dialog" aria-modal="true" aria-labelledby="note-h"><div class="rdlg-box note-box">' +
      '<button type="button" class="note-x" id="note-x" aria-label="Close and don\u2019t show again">\u00d7</button>' +
      '<h2 id="note-h" tabindex="-1">A quick note</h2>' +
      "<p>Hey everyone, hope revision is going alright.</p>" +
      "<p>Sina has had its biggest update yet, in time for January. It <b>opens in about two seconds</b> now instead of sixteen, and works with no signal.</p>" +
      "<p><b>Every option of every question</b> now explains itself, not just the right one, and <b>1,499 more questions show the slide</b> behind the answer, with the important lines highlighted.</p>" +
      "<p><b>Flashcards</b> have been rebuilt: proper spaced repetition, full screen, a warm-up before a quiz, your own cards, and an Anki download. You can now <b>share a set of your cards in a thread</b> for anyone to add to theirs.</p>" +
      "<p>There is also a new <b>Long shift</b> in Clinidle, a new <b>Blood supply of the CNS</b> lecture, and Exam prep now counts down to your next paper.</p>" +
      "<p>Good luck in January.</p>" +
      '<p class="note-sign">- sd</p>' +
      '<div class="row"><a class="btn primary" href="#/updates" data-go>See what changed</a><a class="btn" href="#/prep" data-go>Exam prep</a></div></div></div>';
    document.body.insertAdjacentHTML("beforeend", h);
    var d = document.getElementById("note-dlg"), x = document.getElementById("note-x");
    function close() { store.set(NOTE_KEY, 1); d.remove(); document.removeEventListener("keydown", esc2); }
    function esc2(e) { if (e.key === "Escape") close(); }
    x.onclick = close;
    d.querySelectorAll("[data-go]").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", esc2);
    document.getElementById("note-h").focus({ preventScroll: true });
  }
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
        return '<li' + (isWeak ? ' class="weak"' : "") + '><a href="#/subject/' + (S.lectures[r.id].subject || m.subject) + "/questions/" + r.id + '" title="' + (r.acc !== null ? r.acc + "% accuracy" : "Not started") + '"><span class="cl-t">' + (isWeak ? '<span class="cl-dot" title="Suggested" role="img" aria-label="Suggested"></span>' : "") + esc(r.title) + '</span><span class="cl-bar"><i style="width:' + (r.total ? Math.round(r.cov * 100) : 0) + '%"></i></span><span class="cl-m">' + (r.total ? r.right + "/" + r.total : "No questions yet") + "</span></a></li>";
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
    setTimeout(tourCheck, 1200);
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    document.body.setAttribute("data-route", parts[0] || "home");   /* lets CSS tell Home from the rest */
    if (parts[0] !== "year") setTimeout(trackView, 0);
    if (isOpen()) closeDrawer();
    closePhoneSearch();
    if (parts[0] !== "wrapped") setTimeout(wrInvite, 1600);
    if (!wrHome()) { var wrCard = document.getElementById("wr-inv"); if (wrCard) wrCard.remove(); }
    if (!wrPubDone) setTimeout(wrPublish, 6000);   /* Sina Wrapped 2026: the card once a visit until it is opened */
    if (parts[0] === "wrapped" || parts[0] === "wrapped-preview") { var wrPrev = parts[0] === "wrapped-preview"; location.replace("#/"); setTimeout(function () { if (wrPrev ? wrOn() : wrShown()) wrOpen(); }, 400); return; }
    if (!parts.length) { homeView(); return; }   /* no note this release: to show one again, write it in homeNote, give it a fresh NOTE_KEY and call it here */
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
    if (parts[0] === "saved") return savedView();
    if (parts[0] === "weak") return weakView(parts[1]);
    if (parts[0] === "cards") return cardsView(parts[1]);
    if (parts[0] === "review") return reviewView();
    if (parts[0] === "reminders") return remindersView();
    if (parts[0] === "customize") return customizeView();
    if (parts[0] === "ignored") return ignoredView();
    if (parts[0] === "leaderboard") return leaderboardView(parts[1]);
    if (parts[0] === "clinidle" && parts[1] === "shift") return shiftView(parts[2]);
    if (parts[0] === "clinidle" && parts[1] === "run") return parts[2] === "go" ? wlRunPlay() : wlRunPick();
    if (parts[0] === "clinidle" || parts[0] === "curdle" || parts[0] === "cura" || parts[0] === "wardle" || parts[0] === "rounds") return wardleView(parts[1]);
    if (parts[0] === "casebank") return caseBankView();
    if (parts[0] === "mocks") { if (parts[1]) { store.set("sina:mocksub", parts[1]); history.replaceState(null, "", "#/mocks"); } return mocksView(); }
    if (parts[0] === "privacy" || parts[0] === "terms" || parts[0] === "credits") return legalView(parts[0]);
    if (parts[0] === "resume") return resumeView();
    if (parts[0] === "install") return installView();
    if (parts[0] === "tour" && window.SinaTour) { location.replace("#/"); SinaTour.open(); return; }
    if (parts[0] === "chat" && window.SinaChat) return SinaChat.view(setView, parts[1], parts.slice(2));
    if (parts[0] === "friends" && window.SinaFriends) return SinaFriends.view(setView, parts[1], parts[2]);
    if (parts[0] === "find") return findView(parts[1], parts[2], decodeURIComponent(parts[3] || ""));
    if (parts[0] === "practice") return parts[1] ? practiceView(parts[1], parts[2], parts[3]) : practiceHome();
    if (parts[0] === "pastmix") return pastMixView(parts[1]);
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
      /* a new version took over: it loads by itself at a safe moment: right away if the tab is in the background,
         otherwise when the student comes back to the tab or moves to a page with nothing in progress (home, lists,
         progress...). Never during a quiz, flashcards, a paper, a game, the chat or a form, so nothing is lost.
         Urgent releases (urgent.json "until" in the future, set only for an urgent fix) may also load between two
         practice questions: when "Next" is pressed after an answer, the quiz is saved and reopens on the next question. */
      var updReady = false, updUrgent = false;
      function updSafe() {
        var p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
        var safe = !p.length || ["updates", "apps", "progress", "leaderboard", "papers", "privacy", "terms", "credits", "install", "reminders", "ignored", "customize"].indexOf(p[0]) >= 0 ||
          (p[0] === "subject" && (!p[2] || p[2] === "resources" || p[2] === "papers"));
        if (!safe) return false;
        if (document.querySelector("#app .qbar, #app .opt, #app .fc-stage, #app .exam-time")) return false;   /* a quiz, flashcards or an exam is on screen */
        return calm();
      }
      function calm() {
        var a = document.activeElement;
        if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.isContentEditable)) return false;   /* someone is typing */
        if (document.querySelector(".rdlg, .fc-full, .coach, #welcome:not([hidden])") || document.body.classList.contains("noscroll")) return false;   /* a box or overlay is open */
        return true;
      }
      function updGuard() {
        try {   /* never more than one automatic reload in 10 minutes, so a problem can never cause a reload loop */
          var last = +sessionStorage.getItem("sina:autoReload") || 0;
          if (Date.now() - last < 10 * 60 * 1000) return false;
          sessionStorage.setItem("sina:autoReload", String(Date.now()));
          return true;
        } catch (e) { return false; }
      }
      function updLoad() {
        if (!updReady || !updSafe() || !updGuard()) return;
        location.reload();
      }
      /* urgent mode only: "Next" after an answered practice question saves the quiz one question ahead and reloads into it */
      document.addEventListener("click", function (e) {
        if (!updReady || !updUrgent) return;
        var btn = e.target && e.target.closest && e.target.closest("#app #fwd, #app #qnext");
        if (!btn) return;
        var p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
        if (["subject", "lecture", "practice", "mistakes", "saved", "weak", "resume"].indexOf(p[0]) < 0) return;
        if (!document.querySelector("#app .qbar") || !document.querySelector("#app .opt.correct") || document.querySelector("#app .exam-time") || !calm()) return;
        var r = store.get("sina:resume", null);
        if (!r || !r.qs || (r.back !== location.hash && p[0] !== "resume") || Date.now() - r.t > 60 * 60 * 1000 || r.i + 1 >= r.qs.length) return;   /* last question: the score page comes next, leave it alone */
        if (!updGuard()) return;
        e.preventDefault(); e.stopImmediatePropagation();
        r.i = r.i + 1; r.t = Date.now(); store.set("sina:resume", r);
        location.replace(location.href.split("#")[0] + "#/resume");
        location.reload();
      }, true);
      window.addEventListener("hashchange", function () { setTimeout(function () { updLoad(); }, 300); });
      document.addEventListener("visibilitychange", function () { if (document.hidden || !updReady) return; updLoad(); });
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadSW) { hadSW = true; return; }
        updReady = true;
        if (document.hidden) updLoad();
        /* is this release marked urgent? a tiny file read from the network, never from the offline copy */
        try {
          fetch("urgent.json?t=" + Date.now(), { cache: "no-store" }).then(function (res) { return res.ok ? res.json() : null; }).then(function (u) {
            if (u && u.until && Date.parse(u.until) > Date.now()) updUrgent = true;
          }).catch(function () {});
        } catch (err) {}
      });
    });
  }
  /* Smart MCQ beta: read-only access to the question renderer and helpers (used by js/smart-beta.js only) */
  window.SinaBeta = { store: store, qKey: qKey, questionsPanel: questionsPanel, setView: setView, esc: esc, shuffle: shuffle, shuffleQ: shuffleQ, toast: toast, lectureTitle: lectureTitle,
    program: function () { return PROG; }, midterms: progMidterms, reportMistake: reportMistake, drawer: renderDrawer, reindex: function () { IDX = null; QIDX = null; } };   /* also used by the exam planner */
})();
