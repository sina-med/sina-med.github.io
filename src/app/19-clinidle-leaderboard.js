  /* ---------- Wardle: one patient a day (js/wardle.js plays the case; Sina keeps the daily, streak, sharing and leaderboard) ---------- */
  function wlTrack() { var y = String(PROG || "").split("-")[0]; return S.wardle && S.wardle.tracks[y] || null; }   /* one daily series per year */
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
      setView('<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / Clinidle</p><h1>Clinidle</h1><p>The next patient is on the way. Meanwhile, replay a past patient.</p><p><a class="btn" href="#/clinidle/archive">Past patients</a></p></div>', "Clinidle");
      return;
    }
    var c = wlCase(n), all = wlAll(), st = all[n] || { live: n === today, t0: Date.now() }, streak = wlStreak();
    function save() { var a = wlAll(); a[n] = st; store.set(wlTrack().key, a); }
    setView('<div class="wrap narrow wl-host"><p class="crumbs"><a href="#/">Home</a> / Clinidle · ' + (n === today ? "today's patient" : "past patient, not counted") + (streak ? " · " + streak + "-day streak" : "") + ' · <a href="#/clinidle/archive">Past patients</a>' + (shiftFor() ? ' · <a href="#/clinidle/shift">On-call shift</a>' : "") + '</p><div id="wl-box"></div>' + shiftCardHTML() + '</div>', "Clinidle");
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

