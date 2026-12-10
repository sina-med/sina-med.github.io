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
    if (progMidterms().length) g += mrow("#/midterm", "Upcoming midterms", "", i++);
    var practiceSubs = progSubjects().filter(function (sb) { return practiceCount(sb).lec || practiceCount(sb).papers; });
    if (practiceSubs.length) g += mrow("#/practice", "Practice questions", "", i++);
    g += mrow("#/papers", T("nav.papers"), "", i++);
    if (wlOn()) g += mrow("#/clinidle", "Clinidle", wlCase(wlDay()) ? "Today" : "", i++);
    if (smartOpen()) g += mrow("#/smart/enable/sina-smart-beta", "Smart practice", "Beta", i++);
    h += mgroup("Study", g, gi);
    gi = i++; g = "";
    if (window.SinaFriends && SinaFriends.on()) g += mrow("#/friends", "Friends", SinaFriends.badge() ? "New" : "", i++);
    if (window.SinaChat && SinaChat.configured()) { var oc = (SinaChat.counts() || {}).all || 0; g += mrow("#/chat", "Chat", oc ? oc + " online" : "", i++); }
    h += mgroup("Together", g, gi);
    gi = i++; g = mrow("#/apps", T("nav.apps"), "", i++);
    if (S.usmle) g += mrow("#/usmle", "USMLE prep", "", i++);
    g += mrow("#/updates", T("nav.updates"), newBadge() ? "New" : "", i++);
    h += mgroup("More", g, gi);
    var subj = '<button class="mback" type="button" data-go="mv-main">← Back</button>', j = 0;
    progSemesters().forEach(function (sem) {
      subj += '<p class="msem">' + esc(T("home.semester", { n: sem.replace(/^S/, "") })) + "</p>";
      progSubjects().filter(function (x) { return x.semester === sem; }).forEach(function (sb) {
        if (!sb.groups) subj += '<span class="mrow sm soon" aria-disabled="true"><span class="ml">' + esc(sb.name) + '</span><span class="mtag">' + (sb.status === "next" ? "Up next" : "Planned") + "</span></span>";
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
      : /^#\/?$/.test(h) || !h ? "home" : /^#\/(subject|lecture|find)\//.test(h) ? "subj" : /^#\/(practice|papers|paper|mistakes|weak|review|progress|midterm|resume)\b/.test(h) ? "prac" : /^#\/prep\b/.test(h) ? "prep" : "";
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

