/* First-visit guided tour: dims the page, lights up the real button for each step with an arrow,
   and opens the settings menu or the year menu when a step is about something inside them.
   Shown once per device, after the welcome screen. Replay: Settings → "How Sina works" (#/tour).
   A step whose element is missing (other page, small screen, chat off) falls back to a centred card. */
(function () {
  "use strict";
  var KEY = "sina:tourDone";
  var installEvt = null;
  window.addEventListener("beforeinstallprompt", function (e) { installEvt = e; });   /* app.js keeps its own copy for #/install */

  function done() { try { return !!JSON.parse(localStorage.getItem(KEY) || "false"); } catch (e) { return false; } }
  function markDone() { try { localStorage.setItem(KEY, "true"); } catch (e) {} }
  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function standalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone; }
  function $(s) { return document.querySelector(s); }

  /* ---------- opening and closing the site's own menus ---------- */
  function settings(open) { var m = $("#settings-menu"), b = $("#settings-btn"); if (m && b && m.hidden === open) b.click(); }
  function yearMenu(open) { var m = $("#prog-menu"), b = $("#prog-btn"); if (m && b && m.hidden === open) b.click(); }
  /* phones: the year switch, Chat and USMLE prep live in the More drawer, not in the header */
  function drawerOpen() { var d = $("#drawer"); return !!(d && d.classList.contains("is-open")); }
  function drawer(open) { if (drawerOpen() === open) return; var b = $("#menu-btn"); if (!visible(b)) b = $('#tabbar [data-t="more"]'); if (b) b.click(); }
  function closeMenus() { settings(false); yearMenu(false); drawer(false); }
  function headerIn() { var h = $(".site-header"); if (h) h.classList.remove("hdr-hide"); document.documentElement.classList.remove("hdr-off"); }
  function top() { window.scrollTo(0, 0); headerIn(); }
  function home() { if (location.hash && location.hash !== "#/" && location.hash !== "#") location.hash = "#/"; }
  /* step 7 opens a real question of the student's year; the visit must not change their "Continue" tile */
  var savedLast;
  function firstQuestions() {
    var S = window.SINA || {}, prog = null;
    try { prog = JSON.parse(localStorage.getItem("sina:program") || "null"); } catch (e) {}
    prog = prog || S.DEFAULT_PROGRAM;
    var subs = (S.subjects || []).filter(function (s) { return s.groups && (s.program || S.DEFAULT_PROGRAM) === prog; });
    for (var i = 0; i < subs.length; i++) for (var g = 0; g < subs[i].groups.length; g++) for (var k = 0; k < subs[i].groups[g].items.length; k++) {
      var id = subs[i].groups[g].items[k].id, L = S.lectures && S.lectures[id];
      if (L && (L.mcqs || []).some(function (q) { return !q.target; })) return "#/subject/" + subs[i].id + "/questions/" + id;
    }
    return null;
  }
  function toQuestion() {
    var h = firstQuestions(); if (!h) return;
    if (savedLast === undefined) savedLast = localStorage.getItem("sina:last");
    if (location.hash !== h) location.hash = h;
  }
  function restoreLast() {
    if (savedLast === undefined) return;
    var v = savedLast; savedLast = undefined;
    setTimeout(function () { try { if (v === null) localStorage.removeItem("sina:last"); else localStorage.setItem("sina:last", v); } catch (e) {} }, 300);
  }
  function leaveQuestion() { if (savedLast !== undefined) { home(); restoreLast(); } }

  function steps(full) {
    var chatOn = !!(window.SinaChat && SinaChat.configured()), inst;
    if (standalone()) inst = '<p class="tr-ok">You\'re already using Sina from your home screen.</p>';
    else if (isIOS()) inst = "<ol><li>Open Sina in <b>Safari</b>, tap <b>Share</b> (square with an arrow), then <b>Add to Home Screen</b>.</li><li>From then on, open Sina from the icon: it keeps its own progress.</li></ol>";
    else inst = "<ol><li>In <b>Chrome</b>, tap the menu <b>⋮</b>, then <b>Add to Home screen</b> or <b>Install app</b>.</li><li>Open Sina from the new icon.</li></ol>";
    var all = [
      { t: "Welcome to Sina", b: "<p>Every lecture has a <b>summary</b>, <b>questions</b> and <b>flashcards</b>.</p><p>Let's take a quick look around: it takes under a minute.</p>", go: function () { home(); top(); } },
      { el: "#prog-btn", t: "Your year", b: "<p>Switch year here any time. Subjects and lectures follow the year you pick.</p>", go: top,
        ph: { el: "#m-year", menu: "drawer", b: "<p>On a phone your year is under <b>More</b>: switch it here any time. Subjects and lectures follow the year you pick.</p>" } },
      { el: "#home-search", t: "Search", b: "<p>Find any lecture, subject or past paper by typing a few letters.</p>" },
      { el: "#subjects", t: "Your subjects", b: "<p>Open a subject, then a lecture. A good routine: read the summary, then test yourself on the questions straight away.</p>" },
      { el: ".quick", t: "Shortcuts", b: "<p>Pick up where you left off, do the reviews due today, redo your mistakes and follow your progress.</p>" },
      { el: 'a.qtile[href="#/mistakes"]', t: "How scores work", b: "<ul><li>Tick <b>every</b> correct option, then <b>Check my answer</b>. Some questions have more than one.</li>" +
          "<li>All right = 1 point. Some right, none wrong = part of a point. Any wrong pick = 0.</li>" +
          "<li>Missed questions land <b>here</b>, and come back for review after 1, 3, 7, 16 and 35 days.</li></ul>" },
      { el: "#chk", t: "Explain your reasoning", b: "<p>This is a question. Once you tap <b>Check my answer</b>, a light-bulb button (<b>Explain your reasoning</b>) appears under it: write <i>why</i> the answer is right, and Sina shows which key ideas you mentioned.</p><p>Practice only: it never changes your score.</p>", go: toQuestion, wait: 450 },
      { el: '#settings-menu a[href="#/install"]', menu: "settings", t: "Add Sina to your home screen", b: "<p>It then opens full screen like an app and works offline.</p>" + inst,
        a: [installEvt && !standalone() ? { id: "inst", label: "Install Sina" } : null] },
      { el: '#settings-menu a[href="#/reminders"]', menu: "settings", t: "Daily reminders", b: "<p>One notification a day at your time: reviews when some are due, otherwise a nudge to practise.</p>" +
          (isIOS() && !standalone() ? "<p><b>iPhone and iPad:</b> add Sina to your home screen first; notifications only work from the icon.</p>" : "") },
      { el: '#settings-menu a[href="#/account"]', menu: "settings", t: "Your account", b: "<p>A free account syncs your progress across your phone, laptop and the home-screen app." + (chatOn ? " It also opens your year's chat room." : "") + "</p>" },
      { el: "#prog-menu .pm-usmle", menu: "year", t: "AnKing Step 1", b: "<p>Under <b>USMLE prep</b>: the AnKing deck as questions or flashcards, with its own spaced repetition. It needs the password you were given.</p>",
        ph: { el: '#drawer a[href="#/usmle"]', menu: "drawer", b: "<p>Under <b>More → USMLE prep</b>: the AnKing deck as questions or flashcards, with its own spaced repetition. It needs the password you were given.</p>" } },
      chatOn ? { el: "#online-btn", t: "Chat", b: "<p>How many students are online right now. Tap it to open the chat: <b>Global</b> for everyone, plus your year's room when you're logged in.</p>", go: top,
        ph: { el: '#drawer a[href="#/chat"]', menu: "drawer", go: null, b: "<p>Open <b>More → Chat</b> to talk with other students: <b>Global</b> for everyone, plus your year's room when you're logged in.</p>" } } : null,
      { el: '#settings-menu a[href="#/tour"]', menu: "settings", t: "That's it!", b: "<p>You can replay this tour any time from <b>Settings → How Sina works</b>. Good luck with your studies!</p>" }
    ].filter(Boolean);
    if (full) return all;
    /* first visit: just the four things needed to start; the full tour stays in Settings → How Sina works */
    var pick = all.filter(function (s) { return s.el === "#prog-btn" || s.el === "#home-search" || s.el === "#subjects" || s.el === ".quick"; });
    pick[0] = Object.assign({}, pick[0], { t: "Welcome to Sina", b: "<p>Every lecture has a <b>summary</b>, <b>questions</b> and <b>flashcards</b>.</p><p>Start with your year: switch it here any time. Subjects and lectures follow the year you pick.</p>",
      ph: Object.assign({}, pick[0].ph, { b: "<p>Every lecture has a <b>summary</b>, <b>questions</b> and <b>flashcards</b>.</p><p>Start with your year: on a phone it is under <b>More</b>. Subjects and lectures follow the year you pick.</p>" }) });
    var endS = pick[pick.length - 1];
    pick[pick.length - 1] = Object.assign({}, endS, { b: endS.b + "<p>See everything else any time in <b>Settings → How Sina works</b>.</p>" });
    return pick;
  }

  /* ---------- the overlay ---------- */
  var root = null, last = null, cur = null, raf = 0;
  function visible(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; }

  function place() {
    if (!root) return;
    var card = root.querySelector(".tr-card"), hole = root.querySelector(".tr-hole"), arrow = root.querySelector(".tr-arrow");
    var el = cur && cur.el && $(cur.el);
    /* iPhone: the visible area is smaller than innerHeight while Safari's toolbar shows, and the home indicator takes the bottom strip */
    var vv = window.visualViewport, vw = window.innerWidth, vh = vv ? Math.min(vv.height, window.innerHeight) : window.innerHeight;
    var sab = root.querySelector(".tr-sab"), bottom = vh - 8 - (sab ? sab.offsetHeight : 0), gap = 14;
    card.style.maxHeight = "";
    var cw = card.offsetWidth, ch = card.offsetHeight;
    if (!visible(el)) {   /* centred card, the whole page dimmed */
      root.classList.add("tr-center"); hole.style.cssText = ""; arrow.hidden = true;
      if (ch > bottom - 8) { card.style.maxHeight = (bottom - 8) + "px"; ch = card.offsetHeight; }
      card.style.left = Math.max(8, (vw - cw) / 2) + "px"; card.style.top = Math.max(8, (bottom + 8 - ch) / 2) + "px";
      return;
    }
    root.classList.remove("tr-center");
    var r = el.getBoundingClientRect(), pad = 6;
    var hx = r.left - pad, hy = r.top - pad, hw = r.width + pad * 2, hh = Math.min(r.height + pad * 2, vh * 0.6);
    var below = hy + hh + gap + ch <= bottom, above = hy - gap - ch >= 8;
    /* a tall element (the shortcut tiles): light up only its top part, so the card fits underneath instead of covering it */
    if (!below && !above) { var fit = bottom - ch - gap - hy; if (fit >= 48) { hh = Math.min(hh, fit); below = true; } }
    if (!below && !above) below = bottom - (hy + hh + gap) >= hy - gap - 8;
    else if (!below) below = false;
    /* still too tall for the space: the card scrolls instead of hiding what it points at */
    var space = below ? bottom - (hy + hh + gap) : hy - gap - 8;
    if (ch > space) { card.style.maxHeight = Math.max(140, space) + "px"; ch = card.offsetHeight; }
    hole.style.cssText = "left:" + hx + "px;top:" + hy + "px;width:" + hw + "px;height:" + hh + "px";
    var top = below ? hy + hh + gap : hy - gap - ch;
    top = Math.max(8, Math.min(top, bottom - ch));
    var cx = r.left + r.width / 2, left = Math.max(8, Math.min(cx - cw / 2, vw - cw - 8));
    card.style.left = left + "px"; card.style.top = top + "px";
    arrow.hidden = false; arrow.className = "tr-arrow " + (below ? "up" : "down");
    arrow.style.left = Math.max(left + 16, Math.min(cx, left + cw - 16)) - 9 + "px";
    arrow.style.top = (below ? top - 9 : top + ch - 9) + "px";
  }
  /* follow the element every frame: the header slides in, fonts load, a menu animates open */
  function loop() { if (!root) return; place(); raf = requestAnimationFrame(loop); }

  /* the page stays put while the tour is open: no finger, wheel or keyboard scrolling, no taps on the page.
     The card itself may scroll when it is taller than the screen. */
  function scrollsInCard(e) { var c = root && root.querySelector(".tr-card"); return c && c.contains(e.target) && c.scrollHeight > c.clientHeight + 1; }
  function block(e) { if (root && !scrollsInCard(e)) e.preventDefault(); }
  var LOCK = { passive: false, capture: true };

  var doneKey = KEY;
  function close() {
    if (!root) return;
    try { localStorage.setItem(doneKey, "true"); } catch (e) {}
    closeMenus(); leaveQuestion();
    root.classList.add("leaving"); var r = root; root = null; cur = null;
    setTimeout(function () { r.remove(); }, 200);
    cancelAnimationFrame(raf);
    document.removeEventListener("keydown", onKey, true);
    document.removeEventListener("wheel", block, LOCK); document.removeEventListener("touchmove", block, LOCK);
    document.documentElement.classList.remove("tr-lock");
    if (last && last.focus && document.body.contains(last)) last.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); root.querySelector(".tr-next").click(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); var p = root.querySelector(".tr-back"); if (!p.disabled) p.click(); }
    else if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End)$/.test(e.key) || (e.key === " " && !/^(BUTTON|A)$/.test(document.activeElement && document.activeElement.tagName))) { e.preventDefault(); }
    else if (e.key === "Tab") {   /* keep focus inside the card */
      var f = root.querySelectorAll(".tr-card button:not([disabled]), .tr-card a[href]"); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      else if (!root.contains(document.activeElement)) { e.preventDefault(); f[0].focus(); }
    }
  }

  /* full: the whole tour; or a list of steps from another page (the threads tour), with its own "seen" key */
  function open(full, opt) {
    if (root) return;
    opt = opt || {};
    last = document.activeElement;
    var list = Array.isArray(full) ? full : steps(full), k = 0, endLabel = opt.end || "Start studying";
    doneKey = opt.key || KEY;
    var phone = !visible($("#prog-btn"));   /* the header has no year button: a phone */
    root = document.createElement("div");
    root.className = "tr-root tr-center";
    root.innerHTML = '<div class="tr-block"></div><div class="tr-hole"></div><i class="tr-arrow" hidden></i><i class="tr-sab" aria-hidden="true"></i><div class="tr-card" role="dialog" aria-modal="true" aria-labelledby="tr-title" aria-live="polite"></div>';
    document.body.appendChild(root);
    /* the site closes its menus on any click outside them: keep the tour's clicks to itself */
    root.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("wheel", block, LOCK); document.addEventListener("touchmove", block, LOCK);
    document.documentElement.classList.add("tr-lock");
    raf = requestAnimationFrame(loop);

    function show() {
      var s0 = list[k], end = k === list.length - 1, card = root.querySelector(".tr-card");
      /* the phone version of a step whose button the phone header hides */
      var s = cur = s0.ph && (phone || (!s0.menu && !visible($(s0.el)))) ? Object.assign({}, s0, s0.ph) : s0;
      /* open the menu this step lives in, close the others */
      if (s.go !== toQuestion) leaveQuestion();   /* back home after the question step, whichever way the student moves */
      if (s.menu === "settings") { yearMenu(false); drawer(false); top(); settings(true); }
      else if (s.menu === "year") { settings(false); drawer(false); top(); yearMenu(true); }
      else if (s.menu === "drawer") { settings(false); yearMenu(false); top(); drawer(true); }
      else closeMenus();
      if (s.go) s.go();
      var acts = (s.a || []).filter(Boolean).map(function (a) { return '<button type="button" class="btn small primary" data-act="' + a.id + '">' + a.label + "</button>"; }).join("");
      card.innerHTML = '<button type="button" class="tr-x" aria-label="Close the tour">&times;</button>' +
        '<p class="tr-step">' + (k + 1) + " of " + list.length + '</p><h2 id="tr-title">' + s.t + '</h2><div class="tr-body">' + s.b + "</div>" +
        (acts ? '<div class="tr-acts">' + acts + "</div>" : "") +
        '<div class="tr-nav"><button type="button" class="btn tr-back"' + (k ? "" : " disabled") + '>Back</button>' +
        (end ? "" : '<button type="button" class="linkbtn tr-skip">Skip</button>') +
        '<button type="button" class="btn primary tr-next">' + (end ? endLabel : k ? "Next" : (opt.first || "Show me")) + "</button></div>";
      card.querySelector(".tr-x").onclick = close;
      card.querySelector(".tr-back").onclick = function () { if (k) { k--; show(); } };
      card.querySelector(".tr-next").onclick = function () { if (end) close(); else { k++; show(); } };
      var sk = card.querySelector(".tr-skip"); if (sk) sk.onclick = close;
      var ib = card.querySelector('[data-act="inst"]');
      if (ib) ib.onclick = function () { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.then(function () { installEvt = null; ib.remove(); place(); }); };
      /* bring the element into view (the header ones are always at the top), then draw */
      setTimeout(function () {
        if (!root || cur !== s) return;
        var el = s.el && $(s.el);
        if (el && !s.menu && !el.closest(".site-header") && visible(el)) {
          var r = el.getBoundingClientRect();
          if (r.top < 70 || r.bottom > window.innerHeight * 0.55) window.scrollTo(0, Math.max(0, window.scrollY + r.top - 90));
          headerIn();
        }
        place(); setTimeout(place, 120);
        var nx = root.querySelector(".tr-next"); if (nx) nx.focus({ preventScroll: true });
      }, s.wait || (s.menu ? 120 : 60));
      place();
    }
    show();
  }

  function maybeOpen() {
    if (done() || root) return;
    if (document.querySelector("#welcome:not([hidden]), .yc-backdrop, .rdlg")) return;   /* never on top of the intro, the year picker or a dialog */
    if (location.hash && location.hash !== "#/" && location.hash !== "#") return;          /* only from the home page, where the things it points at are */
    open();
  }
  document.addEventListener("sina:entered", function () { setTimeout(maybeOpen, 400); });
  /* visitors whose welcome screen was skipped: try once things have settled */
  window.addEventListener("load", function () { setTimeout(function () { if (!document.getElementById("welcome")) maybeOpen(); }, 1500); });

  window.SinaTour = {
    open: function () { home(); setTimeout(function () { open(true); }, 150); },
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} },
    /* a short tour for one page: steps [{el, t, b}], shown once per device under key */
    run: function (list, key, o) { open(list, Object.assign({ key: key, end: "Got it", first: "Next" }, o || {})); },
    seen: function (key) { try { return !!JSON.parse(localStorage.getItem(key) || "false"); } catch (e) { return false; } }
  };
})();
