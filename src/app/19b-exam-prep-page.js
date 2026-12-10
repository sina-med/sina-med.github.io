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

  function prepView(which) {
    if (prepStop) { prepStop(); prepStop = null; }
    var ms = progMidterms(), m = null, at = 0;
    if (ms.length) {
      at = which != null && which !== "" && !isNaN(+which) ? +which : (function () { try { return +localStorage.getItem("sinaui:mid") || 0; } catch (e) { return 0; } })();
      at = Math.max(0, Math.min(ms.length - 1, at)); m = ms[at];
    }
    var tabs = ms.length > 1 ? '<div class="mt-tabs" role="tablist" aria-label="Upcoming midterms">' + ms.map(function (x, i) {
      return '<a role="tab" class="mt-tab" href="#/prep/' + i + '" aria-selected="' + (i === at) + '">' + esc(x.title) + "</a>"; }).join("") + "</div>" : "";
    var subs = progSubjects().filter(function (x) { return subLectures(x).length; }), pick = store.get("sinaui:prepSub", ""), chosen = null;
    subs.forEach(function (x) { if (x.id === pick) chosen = x; });
    var lm = chosen ? { subject: chosen.id, groups: [{ items: subLectures(chosen).map(function (x) { return x.id; }) }] } : m;
    var show = '<label class="pp-show"><span class="sr-only">Show lectures from</span><select id="pp-sub">' + (m ? '<option value="">Next midterm: ' + esc(m.title) + "</option>" : '<option value="">Choose a subject</option>') +
      subs.map(function (x) { return '<option value="' + x.id + '"' + (chosen === x ? " selected" : "") + ">" + esc(x.name || x.id) + "</option>"; }).join("") + "</select></label>";
    var rows = lm ? midRows(lm) : [], rev = store.get("sina:revised", {}), ex = store.get("sina:explain", {}), pn = store.get("sina:pomoN", {});
    var dl = m ? midDaysLeft(m) : null, st = m ? midStats(m) : null;
    var head = '<div class="pp-head"><div><h1>Exam preparation</h1><p class="pp-sub">' + (m ? esc(m.title) : "No midterm is listed for this year yet") + "</p></div>" +
      (m && dl !== null && dl >= 0 ? '<div class="pp-when"><b>' + (dl === 0 ? "Today" : dl === 1 ? "Tomorrow" : dl + " days") + "</b><span>" + st.pct + "% of midterm questions right</span></div>" : "") + "</div>";
    var nEx = rows.filter(function (r) { return ex[r.id]; }).length;
    var list = !lm ? '<p class="meta">Choose a subject above to see its lectures.</p>' :
      '<table class="pp-tbl"><thead><tr><th scope="col">Lecture</th><th scope="col">Revised</th><th scope="col">Questions right</th><th scope="col" title="Tick when you can teach the main idea without your notes">Can explain</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var pct = r.total ? Math.round(r.right / r.total * 100) : 0, sub = (S.lectures[r.id] && S.lectures[r.id].subject) || lm.subject;
        return '<tr><th scope="row"><a href="#/lecture/' + r.id + '">' + esc(r.title) + '</a>' + (pn[r.id] ? '<span class="pp-pn">' + pn[r.id] + " focus session" + (pn[r.id] > 1 ? "s" : "") + "</span>" : "") + '</th>' +
          '<td><button type="button" class="pp-box' + (rev[r.id] ? " on" : "") + '" data-k="revised" data-id="' + r.id + '" role="checkbox" aria-checked="' + !!rev[r.id] + '" aria-label="Revised: ' + esc(r.title) + '"></button></td>' +
          '<td><a class="pp-bar" href="#/subject/' + sub + "/questions/" + r.id + '" title="' + r.right + " of " + r.total + ' right"><span><i style="width:' + pct + '%"></i></span><em>' + pct + "%</em></a></td>" +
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
    try { if (m) localStorage.setItem("sinaui:mid", String(at)); } catch (e) {}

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
