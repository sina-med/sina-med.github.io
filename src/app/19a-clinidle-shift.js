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
