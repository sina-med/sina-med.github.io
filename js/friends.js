/* Friends: a circle of friends, live duels and weekly leagues (Firebase Realtime Database, same project as the chat).
   What leaves the device: a chat name, the year and track, the streak, the number of questions done this week,
   today's Clinidle result and the lecture being studied, each of which can be hidden; league points; duel answers.
   Accuracy is never shared. Database rules: community/friends-rules.json. */
(function () {
  "use strict";
  var off = { on: function () { return false; }, badge: function () { return false; }, view: function () {} };
  if (!window.SinaFB || !SinaFB.on()) { window.SinaFriends = off; return; }

  var TIERS = ["Bronze", "Silver", "Gold", "Platinum", "Diamond"], GROUP = 20, MOVE = 5;
  var C = null, me = null, bootP = null, offset = 0, friends = {}, fdata = {}, flive = {}, fon = {}, reqs = {}, invites = {}, redraw = null;
  function A() { return window.SinaApp || {}; }
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); if (window.SinaSync && SinaSync.touch) SinaSync.touch(k); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(x) { return ("0" + x).slice(-2); }
  function rand(n, abc) { abc = abc || "abcdefghijkmnpqrstuvwxyz23456789"; var a = new Uint32Array(n), s = ""; crypto.getRandomValues(a); for (var i = 0; i < n; i++) s += abc[a[i] % abc.length]; return s; }
  function now() { return Date.now() + offset; }
  function TS() { return C.fb.database.ServerValue.TIMESTAMP; }
  function wkId(d) { d = d || new Date(); var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x.getFullYear() + "-" + pad(x.getMonth() + 1) + "-" + pad(x.getDate()); }
  function prevWk() { var d = new Date(); d.setDate(d.getDate() - 7); return wkId(d); }
  function track() { return String((A().prog && A().prog()) || ""); }
  function year() { return track().split("-")[0]; }
  function name() { return SinaFB.name(); }
  function priv() { return get("sina:fpriv", {}); }
  function ref(p) { return C.db.ref(p); }
  function toast(m) { if (A().toast) A().toast(m, 3500); }

  /* ---------- this week's counters (synced with the account, like the rest of progress) ---------- */
  function week() { var w = get("sina:fwk", null); if (!w || w.wk !== wkId()) w = { wk: wkId(), q: 0, p: 0, cl: 0, duels: {} }; return w; }
  function addPoints(n, q) { var w = week(); w.p += n; w.q += q || 0; put("sina:fwk", w); soon(); }
  document.addEventListener("sina:feedback", function (e) {
    var d = e.detail || {}; if (d.skipped || !d.fresh || d.ed || /^mix:plan-/.test(d.quiz || "")) return;   /* exam planner answers stay on the device */   /* only the first answer in a quiz counts, not re-showing it with Previous */
    addPoints(d.ok ? 1 : 0, 1);
  });

  /* ---------- identity: one player id per student, shared by all their devices when they have an account ---------- */
  function claimCode(id, tries) {
    var code = rand(4, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789");
    return ref("codes/" + code).transaction(function (cur) { return cur === null ? id : undefined; }).then(function (r) {
      if (r.committed) return code;
      if (tries > 5) throw new Error("code");
      return claimCode(id, (tries || 0) + 1);
    });
  }
  function ensureMe() {
    var P = get("sina:pid", null), uid = C.uid;
    if (!P || !P.id || !P.key) {
      var id = ref("players").push().key, key = rand(28);
      return ref("pkeys/" + id).set(key).then(function () { return ref("owners/" + id + "/" + uid).set(key); })
        .then(function () { return claimCode(id); })
        .then(function (code) { me = id; put("sina:pid", { id: id, key: key, code: code }); put("sina:fdev", uid); return ref("uidpid/" + uid).set(id); });
    }
    me = P.id;
    if (get("sina:fdev", null) === uid) return Promise.resolve();
    return ref("owners/" + P.id + "/" + uid).set(P.key).then(function () { return ref("uidpid/" + uid).set(P.id); }).then(function () { put("sina:fdev", uid); });
  }
  function joined() { return !!get("sina:pid", null); }
  function boot() {
    if (bootP) return bootP;
    bootP = SinaFB.ready().then(function (c) {
      C = c;
      ref(".info/serverTimeOffset").on("value", function (s) { offset = s.val() || 0; });
      return ensureMe();
    }).then(function () { listen(); publish(); settle().then(moveMoment).catch(function () {}); return me; });
    bootP.catch(function () { bootP = null; });
    return bootP;
  }

  /* ---------- what friends see ---------- */
  var pubT = null;
  function soon() { if (!me) return; clearTimeout(pubT); pubT = setTimeout(publish, 2500); }
  function publish() {
    if (!me || !name()) return;
    var w = week(), h = priv(), cl = A().clinidle ? A().clinidle() : null, P = get("sina:pid", {});
    if (cl && w.cl !== cl.day) { w.cl = cl.day; w.p += Math.round((cl.score || 0) * 10); put("sina:fwk", w); }
    ref("players/" + me).set({
      n: name(), nl: name().toLowerCase(), tr: track() || "other", code: P.code || "",
      s: h.s ? null : (A().streak ? A().streak() : 0),
      w: h.w ? null : { wk: w.wk, q: w.q },
      c: h.c || !cl ? null : { d: A().today(), s: cl.score, sq: cl.squares },
      t: TS()
    }).catch(function () {});
    league(w.p);
    studying();
  }
  /* "studying now": the lecture whose questions or summary is open, visible to friends only */
  var lastLive = "";
  function studying() {
    if (!me) return;
    var m = /^#\/(?:subject\/[^\/]+\/questions|lecture|find\/q)\/([^\/?]+)/.exec(location.hash), lid = m && m[1];
    var S = window.SINA || {}, ok = lid && S.lectures && S.lectures[lid] && !priv().now && document.visibilityState !== "hidden";
    var v = ok ? lid : "";
    if (v === lastLive) return; lastLive = v;
    var r = ref("live/" + me);
    if (!ok) { r.remove().catch(function () {}); return; }
    var L = S.lectures[lid];
    r.onDisconnect().remove();
    r.set({ l: lid, ti: String(A().lectureTitle(lid)).split(":")[0], sub: L.subject || "", t: TS() }).catch(function () {});
  }
  window.addEventListener("hashchange", function () { if (me) studying(); });
  document.addEventListener("visibilitychange", function () { if (me) studying(); });

  /* ---------- listeners: friends, requests, accepted requests, duel invites ---------- */
  function listen() {
    var on = ref("on/" + me); on.onDisconnect().remove(); on.set(TS()).catch(function () {});
    ref(".info/connected").on("value", function (s) { if (s.val() === true) { on.onDisconnect().remove(); on.set(TS()).catch(function () {}); lastLive = "x"; studying(); } });
    ref("friends/" + me).on("value", function (s) {
      var next = s.val() || {};
      Object.keys(friends).forEach(function (f) { if (!next[f]) { ref("players/" + f).off(); ref("live/" + f).off(); ref("on/" + f).off(); delete fdata[f]; delete flive[f]; delete fon[f]; } });
      Object.keys(next).forEach(function (f) {
        if (friends[f]) return;
        ref("players/" + f).on("value", function (x) { fdata[f] = x.val(); paint(); });
        ref("live/" + f).on("value", function (x) { flive[f] = x.val(); paint(); }, function () { flive[f] = null; });
        ref("on/" + f).on("value", function (x) { fon[f] = !!x.val(); paint(); });
      });
      friends = next; paint();
    });
    ref("frq/" + me).on("value", function (s) { reqs = s.val() || {}; paint(); badgeDraw(); });
    ref("acc/" + me).on("child_added", function (s) {
      ref("friends/" + me + "/" + s.key).set(true).then(function () { return s.ref.remove(); }).catch(function () {});
      var n = (s.val() || {}).n; if (n) toast(n + " accepted your friend request.");
    });
    ref("inv/" + me).on("value", function (s) {
      invites = {}; var v = s.val() || {};
      Object.keys(v).forEach(function (k) { if (v[k] && now() - (v[k].t || 0) < 120000) invites[k] = v[k]; else ref("inv/" + me + "/" + k).remove().catch(function () {}); });
      inviteBar(); paint(); badgeDraw();
    });
  }
  function paint() { if (redraw) { try { redraw(); } catch (e) {} } }
  function badgeDraw() { hdrDot(); reqBar(); if (A().redraw) A().redraw(); }
  /* red dot on the Friends button in the header: requests, duel invites or an unseen league move */
  function hdrDot() { var d = document.querySelector("#fr-btn .ndot"); if (d) d.hidden = !window.SinaFriends.badge(); if (window.SinaTabs) SinaTabs.sync(); }

  /* ---------- friend request card (on every page, like the duel invite) ----------
     Shown once per request. "Not now" only hides it: the request stays in Friends. It waits while a duel or a timed exam is on screen. */
  var reqT = null;
  function busy() { return !!document.querySelector(".fr.fr-live, .exam-bar") || /^#\/friends(\/|$)/.test(location.hash); }
  function reqBar() {
    var bar = document.getElementById("fr-req"), seen = get("sina:frqSeen", {}), ids = Object.keys(reqs).filter(function (k) { return !seen[k]; });
    if (!ids.length) { if (bar) bar.remove(); return; }
    if (busy()) { if (bar) bar.remove(); clearTimeout(reqT); reqT = setTimeout(reqBar, 5000); return; }
    var id = ids[0], v = reqs[id] || {};
    if (!bar) { bar = document.createElement("div"); bar.id = "fr-req"; bar.className = "fr-inv fr-req"; bar.setAttribute("role", "alert"); document.body.appendChild(bar); }
    var inv = document.getElementById("fr-inv"); bar.style.bottom = inv ? "calc(" + (inv.offsetHeight + 24) + "px + var(--tabh, env(safe-area-inset-bottom, 0px)))" : "";   /* above a duel invite, never on top of it */
    bar.innerHTML = "<p><b>" + esc(v.n || "A classmate") + "</b> wants to be your friend<span>" + (ids.length > 1 ? (ids.length - 1) + " more request" + (ids.length > 2 ? "s" : "") + " in Friends" : "See each other's streak, duel and share a league") + "</span></p>" +
      '<div><button type="button" class="btn primary" data-a="y">Accept</button><button type="button" class="btn" data-a="n">Not now</button></div>';
    function done() { var s = get("sina:frqSeen", {}); s[id] = Date.now(); put("sina:frqSeen", s); bar.remove(); setTimeout(reqBar, 400); }
    bar.querySelector('[data-a="y"]').onclick = function () { accept(id).catch(function () {}); done(); };
    bar.querySelector('[data-a="n"]').onclick = done;
  }

  /* ---------- friend requests ---------- */
  function request(pid, n) {
    if (!pid || pid === me || friends[pid]) return Promise.resolve("already");
    if (reqs[pid]) return accept(pid);
    return ref("frq/" + pid + "/" + me).set({ n: name(), t: TS() }).then(function () { return "sent"; });
  }
  function accept(from) {
    var n = (reqs[from] || {}).n || "";
    return ref("friends/" + me + "/" + from).set(true)
      .then(function () { return ref("acc/" + from + "/" + me).set({ n: name(), t: TS() }); })
      .then(function () { return ref("frq/" + me + "/" + from).remove(); }).then(function () { if (n) toast(n + " is now your friend."); return "friends"; });
  }
  function decline(from) { return ref("frq/" + me + "/" + from).remove(); }
  function unfriend(f) { return ref("friends/" + me + "/" + f).remove(); }
  function byCode(code) { return ref("codes/" + String(code).toUpperCase().replace(/^SINA-?/, "").replace(/[^A-Z0-9]/g, "")).once("value").then(function (s) { return s.val(); }); }
  function search(q) {
    q = String(q || "").toLowerCase().trim(); if (q.length < 2) return Promise.resolve([]);
    return ref("players").orderByChild("nl").startAt(q).endAt(q + "").limitToFirst(12).once("value").then(function (s) {
      var out = []; s.forEach(function (c) { if (c.key !== me) out.push({ id: c.key, n: (c.val() || {}).n, tr: (c.val() || {}).tr }); }); return out;
    });
  }
  /* tapping a name in the chat, or a person in "Who's online" */
  document.addEventListener("click", function (e) {
    var n = e.target.closest && e.target.closest(".ch-list .cm-n, .on-p"); if (!n) return;
    var row = n.classList.contains("on-p") ? n : n.closest(".cm"), u = row && row.dataset.u; if (!u || row.classList.contains("mine") || row.classList.contains("me")) return;
    var nm = (n.querySelector(".on-n2") ? n.querySelector(".on-n2").firstChild.textContent : n.textContent).trim();
    boot().then(function () { return ref("uidpid/" + u).once("value"); }).then(function (s) {
      var pid = s && s.val(); if (pid === me) return;
      if (!pid) { if (row === n) toast(nm + " hasn’t opened Friends yet, so you can’t add them."); return; }
      popMenu(n, friends[pid]
        ? (fon[pid] ? [["Challenge " + nm + " to a duel", function () { sessionStorage.setItem("sina:duelVs", pid); location.hash = "#/friends/duel"; }]] : [[nm + " is your friend: see your circle", function () { location.hash = "#/friends"; }]])
        : [["Add " + nm + " as a friend", function () { request(pid).then(function (r) { toast(r === "friends" ? "You are now friends." : "Friend request sent."); }); }]]);
    }).catch(function () {});
  });
  function popMenu(anchor, items) {
    var old = document.querySelector(".fr-pop"); if (old) old.remove(); if (!items) return;
    var m = document.createElement("div"); m.className = "fr-pop";
    items.forEach(function (it) { var b = document.createElement("button"); b.type = "button"; b.textContent = it[0]; b.onclick = function () { m.remove(); it[1](); }; m.appendChild(b); });
    document.body.appendChild(m);
    var r = anchor.getBoundingClientRect(); m.style.top = Math.round(r.bottom + 6) + "px"; m.style.left = Math.round(Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.left))) + "px";
    setTimeout(function () { document.addEventListener("click", function x(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener("click", x, true); } }, true); }, 0);
  }

  /* ---------- leagues: groups of about 20 in the same year and track, tiers move every Monday ---------- */
  var lgBusy = false;
  /* higher score first; on a tie, whoever reached the score first ranks higher */
  function byScore(a, b) { return b.p - a.p || (a.u || 9e15) - (b.u || 9e15); }
  function lgPath(pos) { return "lg/" + pos.wk + "/" + pos.tr + "/" + pos.tier + "/" + pos.g; }
  /* Monday: settle last week once (move up, down or stay), then join this week's league with the first point */
  function settle() {
    var pos = get("sina:lg", null), wk = wkId(), T = get("sina:lgTier", null);
    if (T && T.wk === wk) return Promise.resolve(T.tier);
    var tier = pos ? pos.tier : 0;
    var last = pos && pos.wk === prevWk() && pos.tr === track() ? ref(lgPath(pos)).once("value") : Promise.resolve(null);
    return last.then(function (s) {
      if (s) {
        var rows = []; s.forEach(function (c) { rows.push({ id: c.key, p: (c.val() || {}).p || 0, u: (c.val() || {}).u || 0 }); });
        rows.sort(byScore);
        var rank = rows.map(function (r) { return r.id; }).indexOf(me), from = tier;
        var real = rows.length >= 2 * MOVE;   /* a group of fewer than 10: nobody moves */
        if (real && rank > -1 && rank < MOVE && rows[rank].p > 0 && tier < TIERS.length - 1) tier++;
        else if (rank > -1 && rows.length >= 2 * MOVE && rank >= rows.length - MOVE && tier > 0) tier--;
        if (rank > -1) put("sina:lgMove", { wk: wk, from: from, to: tier, rank: rank + 1, of: rows.length, seen: false });
      }
      put("sina:lgTier", { wk: wk, tier: tier }); badgeDraw();
      return tier;
    });
  }
  /* how many students of this year are in this week's leagues, all tiers together */
  function yearCount(wk, tr) {
    return Promise.all(TIERS.map(function (x, t) { return ref("lg/" + wk + "/" + tr + "/" + t).once("value").then(function (s) { var n = 0; s.forEach(function (g) { n += g.numChildren(); }); return n; }, function () { return 0; }); }))
      .then(function (a) { return a.reduce(function (x, y) { return x + y; }, 0); });
  }
  /* while fewer than GROUP students of a year play, they share ONE league (Bronze, group 0) and tiers wait;
     someone already placed higher this week joins them there */
  var poolChecked = "";
  function poolTier(tier, wk) {
    if (!tier) return Promise.resolve(0);
    return yearCount(wk, track()).then(function (n) { if (n >= GROUP) return tier; put("sina:lgTier", { wk: wk, tier: 0 }); return 0; });
  }
  function league(points) {
    if (!me || !track() || lgBusy) return;
    var pos = get("sina:lg", null), wk = wkId();
    if (pos && pos.wk === wk && pos.tr === track()) {
      if (pos.tier > 0 && poolChecked !== wk) {   /* once a session: alone up there while the year is small? come down to the shared league */
        poolChecked = wk; lgBusy = true;
        poolTier(pos.tier, wk).then(function (t) {
          if (t === pos.tier) return ref(lgPath(pos) + "/" + me).set({ n: name(), p: points, u: TS() });
          return ref(lgPath(pos) + "/" + me).remove().then(function () { return joinGroup(wk, 0, points); });
        }).catch(function () {}).then(function () { lgBusy = false; paint(); });
        return;
      }
      ref(lgPath(pos) + "/" + me).set({ n: name(), p: points, u: TS() }).catch(function () {}); return;
    }
    lgBusy = true;
    settle().then(function (tier) {
      if (!points) return;   /* join the week's league with the first point */
      return poolTier(tier, wk).then(function (t) { poolChecked = wk; return joinGroup(wk, t, points); });
    }).catch(function () {}).then(function () { lgBusy = false; paint(); moveMoment(); });
  }
  function joinGroup(wk, tier, points) {
      return ref("lg/" + wk + "/" + track() + "/" + tier).once("value").then(function (s) {
        var pick = null, n = 0;
        s.forEach(function (c) { n++; if (pick === null && c.numChildren() < GROUP) pick = c.key; });
        if (pick === null) pick = String(n);
        var np = { wk: wk, tr: track(), tier: tier, g: pick };
        return ref(lgPath(np) + "/" + me).set({ n: name(), p: points, u: TS() }).then(function () { put("sina:lg", np); });
      });
  }
  /* tier badge: a shield in the tier's colour with one chevron per tier */
  /* the move moment: a snake comes out from behind the shield on the right, rises across the back to the left and curls over the front (green, up); down plays the same route backwards in red */
  /* back = behind the shield (lower right, up across the back, out at the upper left); front = curls over the left edge onto the face */
  var SN_BACK = "M33 47C45 49 55 42 52 33C49 24 33 27 20 23C9 20 -5 22 -4 12", SN_FRONT = "M-4 12C-5 3 6 2 10 9S12 25 21 26 32 21 33 13";
  var SN_K = 7;   /* body drawn as overlapping pieces so it tapers from neck to tail */
  function snakeParts(dir) {
    function seg(cls, d) {
      var s = "", b = "", i;
      for (i = 0; i < SN_K; i++) s += '<path class="sn-shadow" d="' + d + '"/>';
      for (i = 0; i < SN_K; i++) b += '<path class="sn-body" d="' + d + '"/>';
      return '<g class="fb-snake ' + dir + " " + cls + '">' + s + b + '<path class="sn-band" d="' + d + '"/>' +
        '<g class="sn-head"><path class="sn-tongue" d="M5.2 0H9M9 0 10.6 -1.3M9 0 10.6 1.3"/>' +
        '<path class="sn-skull" d="M5.8 0C5.2 -1.3 3.4 -2.5 1.2 -3.4-1.2 -4.3-3.4 -3.6-4.2 -2.1V2.1C-3.4 3.6-1.2 4.3 1.2 3.4 3.4 2.5 5.2 1.3 5.8 0Z"/>' +
        '<ellipse class="sn-eye" cx="1" cy="-2.35" rx=".95" ry=".8"/><ellipse class="sn-eye" cx="1" cy="2.35" rx=".95" ry=".8"/>' +
        '<ellipse class="sn-pupil" cx="1.15" cy="-2.35" rx=".22" ry=".65"/><ellipse class="sn-pupil" cx="1.15" cy="2.35" rx=".22" ry=".65"/></g></g>';
    }
    return { back: seg("sn-back", SN_BACK), front: seg("sn-front", SN_FRONT) };
  }
  function badge(t, size, snake) {
    var ch = "", sp = snake ? snakeParts(snake) : null, vb = sp ? "-12 -6 72 68" : "0 0 48 56", w = size || 40, wpx = sp ? Math.round(w * 72 / 48) : w;
    for (var i = 0; i <= t; i++) ch += '<path d="M15 ' + (31 - i * 5) + 'l9 -5 9 5" />';
    return '<svg class="fr-badge t' + t + '" viewBox="' + vb + '" width="' + wpx + '" height="' + Math.round(wpx * (sp ? 68 / 72 : 56 / 48)) + '" aria-hidden="true">' + (sp ? sp.back : "") +
      '<path class="fb-s" d="M24 2 44 9v17c0 14-9 23-20 28C13 49 4 40 4 26V9z"/><g class="fb-c">' + ch + "</g>" + (sp ? sp.front : "") + "</svg>";
  }
  /* one snake of fixed length slides along back+front; up: head first out from behind, ends on the face; down: the same route backwards, head first, ends hanging off the lower right */
  function runSnake(svg, dir, fixedP) {
    var B = svg.querySelector(".sn-back"), F = svg.querySelector(".sn-front"); if (!B || !F) return;
    var segs = [[B, 0], [F, 0]], pb = B.querySelector(".sn-body"), pf = F.querySelector(".sn-body"), Lb = pb.getTotalLength(), Lf = pf.getTotalLength(), T = Lb + Lf, W = T * 0.55, BIG = T * 4;
    segs[1][1] = Lb;
    var up = dir === "up", a0 = up ? -W : T - W, a1 = up ? T - W : Lb * 0.1;
    var neck = 4.6, tail = 0.9, piece = W / SN_K;
    function widthAt(i) { var f = (i + 1) / SN_K; f = up ? f : 1 - (i / SN_K); return tail + (neck - tail) * Math.pow(f, 0.7); }
    function at(path, L, s) { s = Math.max(0, Math.min(L, s)); var p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(L, s + 0.5)), r = path.getPointAtLength(Math.max(0, s - 0.5)); return { x: p.x, y: p.y, ang: Math.atan2(q.y - r.y, q.x - r.x) * 180 / Math.PI }; }
    function bands(a, off) {   /* small dark scales along the spine, moving with the snake; none on the thin tail */
      var out = [0], st = up ? a + W * 0.3 : a + 3, e = up ? a + W - 4 : a + W * 0.7, s, last = 0;
      for (s = st; s < e; s += 3) { var x = s - off; if (x < 0) continue; out.push(x - last, 1.1); last = x + 1.1; }
      out.push(BIG); return out.join(" ");
    }
    function frame(p) {
      var a = a0 + (a1 - a0) * p, lead = up ? a + W : a;
      segs.forEach(function (g) {
        var off = g[1], sh = g[0].querySelectorAll(".sn-shadow"), bd = g[0].querySelectorAll(".sn-body"), band = g[0].querySelector(".sn-band");
        for (var i = 0; i < SN_K; i++) {
          var s0 = a + i * piece - (i ? 0.6 : 0), len = piece + (i ? 0.6 : 0), w = widthAt(i);
          [sh[i], bd[i]].forEach(function (el, j) { el.style.strokeDasharray = len + " " + BIG; el.style.strokeDashoffset = -(s0 - off); el.style.strokeWidth = (w + (j ? 0 : 1.8)).toFixed(2); });
        }
        band.style.strokeDasharray = bands(a, off); band.style.strokeDashoffset = 0;
      });
      var onF = lead > Lb, hp = onF ? at(pf, Lf, lead - Lb) : at(pb, Lb, lead), hb = B.querySelector(".sn-head"), hf = F.querySelector(".sn-head");
      var ang = hp.ang + (up ? 0 : 180), tr = "translate(" + hp.x.toFixed(2) + "px," + hp.y.toFixed(2) + "px) rotate(" + ang.toFixed(1) + "deg)";
      var vis = up ? lead > 0.5 : true;
      hb.style.transform = hf.style.transform = tr; hb.style.opacity = !onF && vis ? 1 : 0; hf.style.opacity = onF && vis ? 1 : 0;
    }
    function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function flick() { svg.classList.add("sn-flick"); }
    if (fixedP != null) return frame(fixedP);
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { frame(1); return; }
    frame(0); var t0 = null, D = 2200;
    setTimeout(function () { requestAnimationFrame(function step(ts) { if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / D); frame(ease(p)); if (p < 1) requestAnimationFrame(step); else flick(); }); }, 350);
  }
  /* the once-a-week moment: moved up, moved down */
  function moveMoment() {
    var m = get("sina:lgMove", null);
    if (!m || m.seen || m.wk !== wkId() || m.from === m.to || document.querySelector(".fr-move")) return;
    var up = m.to > m.from, el = document.createElement("div");
    el.className = "fr-move" + (up ? " up" : " down"); el.setAttribute("role", "dialog"); el.setAttribute("aria-label", up ? "Moved up a league" : "Moved down a league");
    el.innerHTML = '<div class="fm-card"><div class="fm-badge">' + badge(m.to, 104, up ? "up" : "down") + "</div>" +
      "<h2>" + (up ? "You moved up to " : "You moved down to ") + TIERS[m.to] + "</h2>" +
      "<p>" + (up ? "You finished " + ordinal(m.rank) + " of " + m.of + " in " + TIERS[m.from] + " last week." : "You finished " + ordinal(m.rank) + " of " + m.of + " last week. Finish in the top " + MOVE + " this week to move back up.") + "</p>" +
      '<button type="button" class="btn primary">See this week\u2019s league</button></div>';
    document.body.appendChild(el);
    runSnake(el.querySelector(".fr-badge"), up ? "up" : "down");
    function close(go) { m.seen = true; put("sina:lgMove", m); badgeDraw(); el.classList.add("out"); setTimeout(function () { el.remove(); }, 250); if (go) location.hash = "#/friends/league"; }
    el.querySelector(".btn").onclick = function () { close(true); };
    el.addEventListener("click", function (e) { if (e.target === el) close(false); });
  }
  function ordinal(n) { var s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

  /* ---------- duels ---------- */
  /* the lecture as released: js/qstatus.js keeps it in _base when it hides or adds questions, so a position means the same question on every device */
  function qList(L) { return L._base || L.mcqs || []; }
  function pool(src) {
    var S = window.SINA || {}, ids = [];
    if (/^mid:/.test(src)) { var m = (A().midterms() || []).filter(function (x) { return x.id === src.slice(4); })[0]; (m ? m.groups : []).forEach(function (g) { g.items.forEach(function (it) { ids.push(it.id); }); }); }
    else ids = [src];
    var out = [];
    ids.forEach(function (l) { var L = S.lectures[l] || {}; qList(L).forEach(function (q, i) { if (L._base && L.mcqs.indexOf(q) < 0) return; /* hidden on this device */ if (!q.target && !q.answers && !q.flow && !q.chart && !q.img && !q.fig && q.options && q.options.length > 1 && typeof q.answer === "number") out.push(l + "|" + i); }); });
    return out;
  }
  function pickQs(cfg) { var p = pool(cfg.src); for (var i = p.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = p[i]; p[i] = p[j]; p[j] = t; } return p.slice(0, cfg.n).map(function (c) { var x = qAt(c); return x ? c + "|" + A().qKey(x.q) : c; }); }
  /* "lecture|position|key": the key decides when the position holds another question (the two players can have different versions of Sina).
     Duels started by an older version have no key, and older versions ignore it. */
  function qAt(code) {
    var k = code.split("|"), L = (window.SINA.lectures || {})[k[0]], list = L ? qList(L) : [], q = list[+k[1]] || null;
    if (k[2] && (!q || A().qKey(q) !== k[2])) q = list.filter(function (x) { return A().qKey(x) === k[2]; })[0] || null;
    return q ? { l: k[0], q: q } : null;
  }
  function sources() {
    var out = [];
    (A().midterms() || []).forEach(function (m) { if (pool("mid:" + m.id).length >= 5) out.push({ v: "mid:" + m.id, t: "Mixed: " + m.title }); });
    (A().subjects() || []).forEach(function (sb) { (sb.groups || []).forEach(function (g) { g.items.forEach(function (it) { var n = pool(it.id).length; if (n >= 5) out.push({ v: it.id, t: String(A().lectureTitle(it.id)), g: sb.name }); }); }); });
    return out;
  }
  function labelOf(src) { var s = sources().filter(function (x) { return x.v === src; })[0]; return s ? s.t : src; }
  function newDuel(b, bn, cfg, st) {
    var id = ref("duels").push().key, qs = pickQs(cfg);
    if (qs.length < cfg.n) return Promise.reject(new Error("few"));
    var d = { a: me, an: name(), b: b, bn: bn || "", cfg: cfg, qs: qs, st: st, t: TS() };
    if (st === "go") d.t0 = now() + 6000;
    return ref("duels/" + id).set(d).then(function () { return id; });
  }
  function challenge(f, cfg, nm) {
    var fn = (fdata[f] || {}).n || nm || "";
    return newDuel(f, fn, cfg, "inv").then(function (id) {
      return ref("inv/" + f + "/" + id).set({ n: name(), lb: labelOf(cfg.src), qn: cfg.n, sec: cfg.sec, t: TS() }).then(function () { return id; });
    });
  }
  function acceptDuel(id) {
    return ref("inv/" + me + "/" + id).remove().then(function () { return ref("duels/" + id).update({ st: "go", t0: now() + 5000 }); }).then(function () { location.hash = "#/friends/duel/" + id; });
  }
  function declineDuel(id) { ref("inv/" + me + "/" + id).remove().catch(function () {}); ref("duels/" + id + "/st").set("no").catch(function () {}); }
  /* random opponent: wait in the queue of your year and track, or take the longest-waiting player */
  var mmRef = null, mmHit = null;
  function findOpponent(cfg, onWait) {
    var tr = track(), q = ref("mm/" + tr);
    return q.once("value").then(function (s) {
      var cands = []; s.forEach(function (c) { var v = c.val() || {}; if (c.key !== me && !v.d && now() - (v.t || 0) < 90000) cands.push({ id: c.key, v: v }); });
      cands.sort(function (a, b) { return a.v.t - b.v.t; });
      function tryNext() {
        var c = cands.shift();
        if (!c) {   /* nobody waiting: wait for someone */
          mmRef = ref("mm/" + tr + "/" + me); mmRef.onDisconnect().remove();
          return mmRef.set({ n: name(), cfg: cfg, lb: labelOf(cfg.src), t: TS() }).then(function () {
            onWait();
            return new Promise(function (ok) {
              mmHit = mmRef.child("d"); mmHit.on("value", function (x) { var id = x.val(); if (!id) return; stopWaiting(); ok(id); });
            });
          });
        }
        return newDuel(c.id, c.v.n, c.v.cfg, "go").then(function (id) {
          return ref("mm/" + tr + "/" + c.id + "/d").transaction(function (cur) { return cur === null ? id : undefined; }).then(function (r) {
            if (r.committed) return id;
            ref("duels/" + id + "/st").set("x"); return tryNext();
          });
        });
      }
      return tryNext();
    });
  }
  function stopWaiting() { if (mmHit) { mmHit.off(); mmHit = null; } if (mmRef) { mmRef.onDisconnect().cancel(); mmRef.remove().catch(function () {}); mmRef = null; } }
  function points(a, sec, q) { return a && q && a.o === q.answer ? Math.round(500 + 500 * Math.max(0, 1 - (a.ms || 0) / (sec * 1000))) : 0; }

  /* ---------- duel invite bar (on every page) ---------- */
  function inviteBar() {
    var bar = document.getElementById("fr-inv"), ids = Object.keys(invites);
    if (/^#\/friends\/duel\//.test(location.hash) || !ids.length) { if (bar) bar.remove(); return; }
    var id = ids[0], v = invites[id];
    if (!bar) { bar = document.createElement("div"); bar.id = "fr-inv"; bar.className = "fr-inv"; bar.setAttribute("role", "alert"); document.body.appendChild(bar); }
    bar.innerHTML = "<p><b>" + esc(v.n) + "</b> challenges you to a duel<span>" + esc(v.lb) + " · " + v.qn + " questions · " + v.sec + " s</span></p><div><button type=\"button\" class=\"btn primary\" data-a=\"y\">Accept</button><button type=\"button\" class=\"btn\" data-a=\"n\">Not now</button></div>";
    bar.querySelector('[data-a="y"]').onclick = function () { bar.remove(); acceptDuel(id).catch(function () { toast("This duel has expired."); }); };
    bar.querySelector('[data-a="n"]').onclick = function () { bar.remove(); declineDuel(id); };
  }
  window.addEventListener("hashchange", function () { if (me) { inviteBar(); reqBar(); } hdrDot(); });

  /* ---------- pages ---------- */
  var SV = null;
  function tabs(cur) {
    var t = [["", "Circle"], ["duel", "Duel"], ["league", "Weekly league"]];
    if ((window.SINA || {}).api) t.push(["board", "Past papers", "#/leaderboard"]);   /* past-paper leaderboard: its own page, shown under these tabs */
    return '<div class="ch-tabs fr-tabs" role="tablist">' + t.map(function (x) { return '<a role="tab" class="ch-tab" href="' + (x[2] || "#/friends" + (x[0] ? "/" + x[0] : "")) + '" aria-selected="' + (cur === x[0]) + '">' + x[1] + (x[0] === "" && Object.keys(reqs).length ? ' <i class="fr-dot"></i>' : "") + "</a>"; }).join("") + "</div>";
  }
  /* the pane fades in when the page changes (css: .fr-pane), never when a list refreshes inside it */
  function shell(cur, body) { return '<div class="wrap narrow fr"><p class="crumbs"><a href="#/">Home</a> / Friends</p><h1>Friends</h1>' + tabs(cur) + '<div class="fr-pane">' + body + "</div></div>"; }
  function view(setView, sub, arg) {
    SV = setView; redraw = null; stopDuel();
    if (sub !== "duel" || !arg) stopWaiting();
    if (!name()) return pickName(sub, arg);
    if (sub === "add" && arg) { setView(shell("", '<p class="meta">Adding…</p>'), "Friends"); }
    else setView(shell(sub || "", '<p class="meta">Connecting…</p>'), "Friends");
    boot().then(function () {
      if (sub === "add" && arg) return byCode(arg).then(function (pid) {
        if (!pid) { toast("No student has that code."); location.replace("#/friends"); return; }
        request(pid).then(function (r) { toast(r === "already" ? "Already friends." : r === "friends" ? "You are now friends." : "Friend request sent."); location.replace("#/friends"); });
      });
      if (sub === "duel" && arg) return duelView(arg);
      if (sub === "duel") return duelHome();
      if (sub === "league") return leagueView();
      return circleView();
    }).catch(function (e) { setView(shell(sub || "", '<p class="meta">' + esc(window.SinaFB && SinaFB.why ? SinaFB.why(e) : "Could not reach the server. Reload in a moment.") + '</p>'), "Friends"); });
  }
  function pickName(sub, arg) {
    SV(shell(sub || "", '<form class="ch-pick" id="fr-pick"><h2>Choose your name</h2><p class="meta">Friends need a name to recognise you. It shows in your circle, in duels, in your weekly league and in the chat (it is the same as your chat name). Don\'t use your real name if you want to stay anonymous.</p>' +
      '<div class="ch-row"><input id="fr-nick" maxlength="24" autocomplete="off" placeholder="e.g. NightOwl"><button class="btn primary" type="submit">Continue</button></div><p class="ch-err" id="fr-err" role="alert"></p></form>'), "Friends");
    var f = document.getElementById("fr-pick"); document.getElementById("fr-nick").focus();
    f.onsubmit = function (e) { e.preventDefault(); var c = SinaFB.setName(document.getElementById("fr-nick").value); if (c.err) { document.getElementById("fr-err").textContent = c.err; return; } view(SV, sub, arg); };
  }

  /* Circle */
  function circleView() {
    var P = get("sina:pid", {}), url = location.origin + location.pathname + "#/friends/add/" + P.code;
    function draw() {
      var box = document.getElementById("fr-body"); if (!box) { redraw = null; return; }
      var mine = A().clinidle ? A().clinidle() : null, wk = wkId();
      /* studying now, then online, then everyone else; most questions this week first within each */
      var rows = Object.keys(friends).map(function (f) { var d = fdata[f] || {}; return { f: f, d: d, q: d.w && d.w.wk === wk ? d.w.q : 0, on: flive[f] && flive[f].l ? 2 : fon[f] ? 1 : 0 }; })
        .sort(function (a, b) { return b.on - a.on || b.q - a.q; });
      var h = "";
      var rq = Object.keys(reqs);
      if (rq.length) h += '<section class="fr-sec"><h2>Requests</h2><ul class="fr-list">' + rq.map(function (r) { return '<li class="fr-row"><span class="fr-main"><span class="fr-n">' + esc(reqs[r].n) + '</span><span class="fr-sub">Wants to be your friend</span></span><span class="fr-act"><button type="button" class="btn primary sm" data-acc="' + esc(r) + '">Accept</button><button type="button" class="btn sm" data-dec="' + esc(r) + '">Decline</button></span></li>'; }).join("") + "</ul></section>";
      var nOn = rows.filter(function (r) { return r.on; }).length;
      h += '<section class="fr-sec"><h2>Friends' + (rows.length ? ' <span class="fr-cnt">' + (nOn ? nOn + " online" : "nobody online") + "</span>" : "") + "</h2>";
      if (!rows.length) h += '<p class="meta">No friends yet. Share your invite, search for a name below, or tap a name in the chat.</p>';
      else h += '<ul class="fr-list fr-rank">' + rows.map(function (r) {
        var d = r.d, lv = flive[r.f], line = [];
        if (d.s) line.push("🔥 " + d.s + " day" + (d.s === 1 ? "" : "s"));
        line.push(r.q + " question" + (r.q === 1 ? "" : "s") + " this week");
        var cl = d.c && d.c.d === A().today() ? (mine ? '<span class="fr-cl" title="Today\'s Clinidle">' + esc(d.c.sq || "") + " " + esc(d.c.s) + "</span>" : '<span class="fr-cl muted">Played Clinidle today</span>') : "";
        var now2 = lv && lv.l ? '<a class="fr-now" href="#/subject/' + esc(lv.sub) + "/questions/" + esc(lv.l) + '"><i class="on-dot"></i>Online · studying ' + esc(lv.ti) + "</a>" : fon[r.f] ? '<span class="fr-now"><i class="on-dot"></i>Online</span>' : '<span class="fr-off-t">' + (d.t ? "Last active " + seen(d.t) : "Offline") + "</span>";
        var nm = String(d.n || "…"), ini = nm.split(/\s+/).map(function (x) { return x.charAt(0); }).join("").slice(0, 2).toUpperCase();
        return '<li class="fr-row' + (r.on ? " is-on" : "") + '"><span class="fr-av" aria-hidden="true">' + esc(ini) + '</span><span class="fr-main"><span class="fr-n">' + esc(nm) + "</span>" + now2 + '<span class="fr-sub">' + line.join(" · ") + "</span>" + cl + '</span><span class="fr-act">' + (fon[r.f] ? '<button type="button" class="btn sm primary" data-duel="' + esc(r.f) + '">Challenge</button>' : "") + '<button type="button" class="linkbtn fr-x" data-rm="' + esc(r.f) + '" aria-label="Remove ' + esc(nm) + '">&times;</button></span></li>';
      }).join("") + "</ul>";
      h += "</section>";
      box.innerHTML = h;
      box.querySelectorAll("[data-acc]").forEach(function (b) { b.onclick = function () { accept(b.dataset.acc); }; });
      box.querySelectorAll("[data-dec]").forEach(function (b) { b.onclick = function () { decline(b.dataset.dec); }; });
      box.querySelectorAll("[data-rm]").forEach(function (b) { b.onclick = function () { var row = b.closest(".fr-row"); if (row.classList.contains("arm")) unfriend(b.dataset.rm); else { row.classList.add("arm"); b.textContent = "Remove?"; setTimeout(function () { if (row.isConnected) { row.classList.remove("arm"); b.innerHTML = "&times;"; } }, 3000); } }; });
      box.querySelectorAll("[data-duel]").forEach(function (b) { b.onclick = function () { location.hash = "#/friends/duel"; sessionStorage.setItem("sina:duelVs", b.dataset.duel); }; });
    }
    SV(shell("", '<section class="fr-hero"><div><h2>Your study circle</h2><p class="meta">See who is studying, challenge a friend, and climb your weekly league together.</p></div><button type="button" class="btn primary" id="fr-share">Share invite</button></section>' +
      '<div id="fr-body"></div>' +
      '<section class="fr-sec"><h2>Add a friend</h2><form class="ch-row" id="fr-find"><input id="fr-q" autocomplete="off" placeholder="Name or code, e.g. 7K2Q" aria-label="Name or friend code"><button class="btn" type="submit">Find</button></form><ul class="fr-list" id="fr-res"></ul>' +
      '<details class="fr-privbox"><summary>What friends can see</summary><div class="fr-priv" id="fr-priv"></div></details></section>'), "Friends");
    redraw = draw; draw();
    document.getElementById("fr-share").onclick = function () { inviteSheet(P.code, url, this); };
    var res = document.getElementById("fr-res");
    document.getElementById("fr-find").onsubmit = function (e) {
      e.preventDefault(); var v = document.getElementById("fr-q").value.trim(); if (!v) return;
      res.innerHTML = '<li class="meta">Searching…</li>';
      var byC = /^(sina-?)?[A-Za-z0-9]{4}$/i.test(v) ? byCode(v) : Promise.resolve(null);
      Promise.all([byC, search(v)]).then(function (r) {
        var list = r[1].slice();
        if (r[0] && r[0] !== me && !list.some(function (x) { return x.id === r[0]; })) list.unshift({ id: r[0], n: "Code " + v.toUpperCase() });
        res.innerHTML = list.length ? list.map(function (x) { return '<li class="fr-row"><span class="fr-main"><span class="fr-n">' + esc(x.n) + '</span>' + (x.tr ? '<span class="fr-sub">' + esc(trackName(x.tr)) + "</span>" : "") + '</span><span class="fr-act">' + (friends[x.id] ? '<span class="meta">Friend</span>' : '<button type="button" class="btn sm" data-add="' + esc(x.id) + '">' + (reqs[x.id] ? "Accept" : "Add") + "</button>") + "</span></li>"; }).join("") : '<li class="meta">Nobody found.</li>';
        res.querySelectorAll("[data-add]").forEach(function (b) { b.onclick = function () { b.disabled = true; request(b.dataset.add).then(function (r2) { b.textContent = r2 === "friends" ? "Friends" : "Sent"; }); }; });
      }).catch(function () { res.innerHTML = '<li class="meta">Could not search. Try again.</li>'; });
    };
    var pv = document.getElementById("fr-priv"), items = [["s", "My streak"], ["w", "Questions done this week"], ["c", "Today's Clinidle result"], ["now", "The lecture I am studying"]];
    function drawPriv() {
      var h = priv();
      pv.innerHTML = items.map(function (x) { return '<label class="fr-tg"><input type="checkbox" data-k="' + x[0] + '"' + (h[x[0]] ? "" : " checked") + "> " + x[1] + "</label>"; }).join("") + '<p class="meta">Your accuracy is never shared.</p>';
      pv.querySelectorAll("input").forEach(function (i) { i.onchange = function () { var h2 = priv(); h2[i.dataset.k] = !i.checked; put("sina:fpriv", h2); lastLive = "x"; publish(); }; });
    }
    drawPriv();
  }
  function trackName(tr) { var m = /^y(\d)-(\w+)/.exec(tr || ""); return m ? (m[1] === "1" ? "1st" : m[1] === "2" ? "2nd" : m[1] + "th") + " year " + m[2].charAt(0).toUpperCase() + m[2].slice(1) : ""; }
  function seen(t) { var s = Math.max(0, (now() - t) / 1000); return s < 3600 ? Math.max(1, Math.floor(s / 60)) + " min ago" : s < 86400 ? Math.floor(s / 3600) + " h ago" : s < 172800 ? "yesterday" : Math.floor(s / 86400) + " days ago"; }
  /* Share invite: a sheet with the code, the QR code and a copy button whose result stays visible */
  function inviteSheet(code, url, from) {
    var d = document.createElement("dialog"); d.className = "fr-sheet"; d.setAttribute("aria-labelledby", "fr-sh-t");
    d.innerHTML = '<h2 id="fr-sh-t">Invite a friend</h2><p class="meta">They scan the QR code, open the link, or type your code in Friends.</p>' +
      '<div class="fr-code"><div class="fr-qr" id="fr-qr" role="img" aria-label="QR code to add you"></div><div><p class="fr-big">' + esc(code || "") + '</p><p class="meta">Your friend code</p></div></div>' +
      '<div class="row"><button type="button" class="btn primary" id="fr-copy">Copy link</button>' + (navigator.share ? '<button type="button" class="btn" id="fr-sh">Share…</button>' : "") + '<button type="button" class="btn" id="fr-close">Close</button></div><p class="fr-sh-msg" id="fr-sh-msg" role="status"></p>';
    document.body.appendChild(d);
    var msg = d.querySelector("#fr-sh-msg");
    function close() { d.close(); }
    d.addEventListener("close", function () { d.remove(); if (from) setTimeout(function () { from.focus(); }, 0); });
    d.addEventListener("click", function (e) { if (e.target === d) close(); });
    d.querySelector("#fr-close").onclick = close;
    d.querySelector("#fr-copy").onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { msg.textContent = "Link copied. Paste it to your friend."; }, function () { msg.textContent = "Copy this link: " + url; }); };
    var sh = d.querySelector("#fr-sh"); if (sh) sh.onclick = function () { navigator.share({ title: "Sina", text: "Add me on Sina, my code is " + code, url: url }).then(function () { msg.textContent = "Shared."; }, function () {}); };
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    qr(d.querySelector("#fr-qr"), url);
    d.querySelector("#fr-copy").focus();
  }
  function qr(el, text) {
    function draw() { try { var q = window.qrcode(0, "M"); q.addData(text); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) {} }
    if (window.qrcode) return draw();
    var s = document.createElement("script"); s.src = "js/vendor/qrcode.min.js"; s.onload = draw; document.head.appendChild(s);
  }

  /* Duel home: pick a lecture, the number of questions and the time, then a friend or a random opponent */
  function duelHome() {
    var src = sources(), vs = sessionStorage.getItem("sina:duelVs") || "", last = get("sina:duelCfg", { n: 10, sec: 30 });
    sessionStorage.removeItem("sina:duelVs");
    var groups = {}; src.forEach(function (s) { var g = s.g || "Midterms"; (groups[g] = groups[g] || []).push(s); });
    var opts = Object.keys(groups).map(function (g) { return '<optgroup label="' + esc(g) + '">' + groups[g].map(function (s) { return '<option value="' + esc(s.v) + '"' + (s.v === last.src ? " selected" : "") + ">" + esc(s.t) + "</option>"; }).join("") + "</optgroup>"; }).join("");
    var fl = Object.keys(friends).filter(function (f) { return fon[f]; });
    SV(shell("duel", '<form class="fr-duel" id="fr-duel">' +
      '<label class="fr-lab" for="fr-src">Questions from</label><select id="fr-src">' + opts + "</select>" +
      '<div class="fr-two"><div><span class="fr-lab">Questions</span><div class="fr-seg" data-k="n">' + [5, 10, 15].map(function (n) { return '<button type="button" data-v="' + n + '" aria-pressed="' + (last.n === n) + '">' + n + "</button>"; }).join("") + '</div></div>' +
      '<div><span class="fr-lab">Time per question</span><div class="fr-seg" data-k="sec">' + [15, 20, 30, 45].map(function (n) { return '<button type="button" data-v="' + n + '" aria-pressed="' + (last.sec === n) + '">' + n + " s</button>"; }).join("") + "</div></div></div>" +
      '<p class="fr-sum" id="fr-sum"></p>' +
      '<div class="fr-ways"><div class="fr-way"><h2>Challenge a friend</h2><p class="meta">They get an invite and have 2 minutes to accept.</p><div class="fr-opp">' +
      (fl.length ? fl.map(function (f) { return '<button type="button" class="btn' + (f === vs ? " primary" : "") + '" data-vs="' + esc(f) + '">' + esc((fdata[f] || {}).n || "Friend") + "</button>"; }).join("") : '<p class="meta">None of your friends is online right now.</p>') +
      '</div></div><div class="fr-way"><h2>Play someone in your year</h2><p class="meta">Matched with another student in ' + esc(trackName(track()) || "your year") + ' who is looking now.</p><button type="button" class="btn" id="fr-rand">Find an opponent</button></div></div>' +
      '<div class="fr-waitbox" id="fr-dmsg" role="status"></div></form>'), "Duel");
    var cfg = { src: document.getElementById("fr-src").value || (src[0] || {}).v, n: last.n, sec: last.sec };
    function sum() { var el = document.getElementById("fr-sum"); if (el) el.textContent = labelOf(cfg.src) + " · " + cfg.n + " questions · " + cfg.sec + " s each"; }
    sum();
    document.getElementById("fr-src").onchange = function () { cfg.src = this.value; sum(); };
    document.querySelectorAll(".fr-seg").forEach(function (sg) { sg.querySelectorAll("button").forEach(function (b) { b.onclick = function () { sg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); cfg[sg.dataset.k] = +b.dataset.v; sum(); }; }); });
    var msg = document.getElementById("fr-dmsg");
    function save() { put("sina:duelCfg", cfg); }
    function bad() { if (pool(cfg.src).length < cfg.n) { msg.textContent = "This lecture has fewer than " + cfg.n + " questions that work in a duel. Choose fewer questions."; return true; } }
    document.querySelectorAll("[data-vs]").forEach(function (b) { b.onclick = function () { if (bad()) return; save(); b.disabled = true; challenge(b.dataset.vs, cfg).then(function (id) { location.hash = "#/friends/duel/" + id; }, function () { b.disabled = false; msg.textContent = "Could not send the challenge."; }); }; });
    document.getElementById("fr-rand").onclick = function () {
      if (bad()) return; save(); var b = this; b.disabled = true; msg.textContent = "Looking for an opponent…";
      var waitT = null;
      findOpponent(cfg, function () {
        /* the queue ignores anyone waiting more than 90 s, so stop there and say so */
        var t0 = Date.now();
        msg.innerHTML = '<p class="fr-wait">Waiting for someone in ' + esc(trackName(track()) || "your year") + ' to join</p><p class="meta" id="fr-wt"></p><button type="button" class="btn sm" id="fr-stop">Stop waiting</button>';
        var wt = document.getElementById("fr-wt");
        waitT = setInterval(function () {
          if (!wt.isConnected) { clearInterval(waitT); return; }
          var left = Math.max(0, 90 - Math.floor((Date.now() - t0) / 1000));
          wt.textContent = left + " s left";
          if (!left) { clearInterval(waitT); stopWaiting(); b.disabled = false; msg.innerHTML = '<p class="meta">Nobody joined this time. Try again, or challenge a friend.</p>'; }
        }, 500);
        document.getElementById("fr-stop").onclick = function () { clearInterval(waitT); stopWaiting(); b.disabled = false; msg.textContent = "Stopped."; b.focus(); };
      }).then(function (id) { clearInterval(waitT); location.hash = "#/friends/duel/" + id; }, function () { clearInterval(waitT); b.disabled = false; msg.textContent = "Could not start. Try again."; });
    };
  }

  /* the duel itself: both players see the same question at the same moment */
  var dRef = null, dTimer = null;
  function stopDuel() { if (dRef) { dRef.off(); dRef = null; } clearInterval(dTimer); dTimer = null; }
  function duelView(id) {
    var D = null, drawn = "", LT = "ABCDEFGH";
    SV(shell("duel", '<div id="fr-game" class="fr-game"><p class="meta">Loading the duel…</p></div>'), "Duel");
    var box = document.getElementById("fr-game");
    dRef = ref("duels/" + id);
    dRef.on("value", function (s) { D = s.val(); tick(true); }, function () { box.innerHTML = '<p class="meta">This duel is not available.</p>'; });
    dTimer = setInterval(tick, 200);
    function opp() { return D.a === me ? D.b : D.a; }
    function oppName() { return D.a === me ? D.bn : D.an; }
    function ans(p, k) { return ((D.ans || {})[p] || {})[k]; }
    /* upTo: only questions already revealed count, so the score never gives an answer away while a question is open */
    function total(p, upTo) { var t = 0; D.qs.forEach(function (c, k) { if (upTo != null && k >= upTo) return; var x = qAt(c); t += points(ans(p, k), D.cfg.sec, x && x.q); }); return t; }
    function tick(force) {
      if (!box.isConnected) { stopDuel(); return; }
      if (!D) return;
      if (D.st === "inv") {
        /* an invite lasts 2 minutes (the invite bar drops it then too) */
        var leftMs = 120000 - (now() - (D.t || now()));
        if (leftMs <= 0) {
          if (drawn === "exp") return; drawn = "exp";
          if (D.a === me) ref("inv/" + D.b + "/" + id).remove().catch(function () {});
          box.innerHTML = '<p class="fr-wait">' + (D.a === me ? esc(D.bn) + " did not answer in time." : "This challenge has expired.") + '</p><div class="row">' + (D.a === me ? '<button type="button" class="btn primary" id="fr-resend">Send again</button>' : "") + '<a class="btn" href="#/friends/duel">New duel</a></div>';
          var rs = document.getElementById("fr-resend"); if (rs) rs.onclick = function () { rs.disabled = true; challenge(D.b, D.cfg, D.bn).then(function (nid) { location.hash = "#/friends/duel/" + nid; }, function () { rs.disabled = false; rs.textContent = "Could not send"; }); };
          return;
        }
        var ex = document.getElementById("fr-exp"); if (ex) ex.textContent = "Expires in " + Math.floor(leftMs / 60000) + ":" + pad(Math.floor(leftMs % 60000 / 1000));
        if (drawn === "inv" && !force) return; drawn = "inv";
        box.innerHTML = D.a === me ? '<p class="fr-wait">Challenge sent. Waiting for <b>' + esc(D.bn) + "</b> to accept…</p><p class=\"meta\">" + esc(labelOf(D.cfg.src)) + " · " + D.cfg.n + " questions · " + D.cfg.sec + ' s each</p><p class="meta" id="fr-exp"></p><button type="button" class="btn" id="fr-cancel">Cancel challenge</button>'
          : '<p class="fr-wait"><b>' + esc(D.an) + "</b> challenges you</p><p class=\"meta\">" + esc(labelOf(D.cfg.src)) + " · " + D.cfg.n + " questions · " + D.cfg.sec + ' s each</p><div class="row"><button type="button" class="btn primary" id="fr-yes">Accept</button><button type="button" class="btn" id="fr-no">Decline</button></div>';
        var c = document.getElementById("fr-cancel"); if (c) c.onclick = function () { ref("duels/" + id + "/st").set("x"); ref("inv/" + D.b + "/" + id).remove().catch(function () {}); };
        var y = document.getElementById("fr-yes"); if (y) y.onclick = function () { acceptDuel(id); };
        var n = document.getElementById("fr-no"); if (n) n.onclick = function () { declineDuel(id); location.hash = "#/friends"; };
        return;
      }
      if (D.st === "no" || D.st === "x") { if (drawn !== D.st && drawn !== "exp") { drawn = D.st; box.innerHTML = '<p class="fr-wait">' + (D.st === "no" ? esc(oppName()) + " declined the duel." : "The duel was cancelled.") + '</p><a class="btn" href="#/friends/duel">New duel</a>'; } return; }
      var sec = D.cfg.sec, slot = sec * 1000 + 3500, t = now() - D.t0, k = Math.floor(t / slot), n = D.qs.length;
      var fr = box.closest(".fr"); if (fr) fr.classList.toggle("fr-live", t < (D.qs.length) * slot);
      if (t < 0) { var cd = "cd" + Math.ceil(-t / 1000); if (drawn !== cd) { drawn = cd; box.innerHTML = '<p class="fr-vs"><b>' + esc(D.an) + "</b> vs <b>" + esc(D.bn) + '</b></p><p class="fr-count">' + Math.ceil(-t / 1000) + "</p><p class=\"meta\">" + esc(labelOf(D.cfg.src)) + "</p>"; } return; }
      if (k >= n) return results();
      var x = qAt(D.qs[k]), q = x && x.q, ph = t - k * slot, mine = ans(me, k), theirs = ans(opp(), k), open = ph < sec * 1000 && !(mine && theirs);
      var key = "q" + k + (open ? "o" : "r") + (mine ? "m" : "") + (theirs ? "t" : "");
      var bar = box.querySelector(".fr-time i"); if (bar) bar.style.width = (open ? Math.max(0, 100 - ph / (sec * 10)) : 0) + "%";
      if (key === drawn && !force) return; drawn = key;
      if (!q) { box.innerHTML = '<p class="meta">This question is no longer on Sina; it is skipped.</p>'; return; }
      var me1 = total(me, open ? k : k + 1), op1 = total(opp(), open ? k : k + 1);
      var h = '<div class="fr-score"><span>' + esc(name()) + " <b>" + me1 + '</b></span><span class="fr-qn">' + (k + 1) + " / " + n + "</span><span><b>" + op1 + "</b> " + esc(oppName()) + "</span></div>" +
        '<div class="fr-time"><i style="width:' + (open ? Math.max(0, 100 - ph / (sec * 10)) : 0) + '%"></i></div><p class="fr-q">' + esc(q.q) + '</p><div class="fr-opts">';
      q.options.forEach(function (o, i) {
        var cls = "fr-opt";
        if (!open) { if (i === q.answer) cls += " ok"; else if (mine && mine.o === i) cls += " no"; }
        else if (mine && mine.o === i) cls += " fr-pk"; else if (mine) cls += " fr-off";
        var tag = !open && theirs && theirs.o === i ? '<span class="fr-their">' + esc(oppName()) + "</span>" : "";
        h += '<button type="button" class="' + cls + '" data-i="' + i + '"' + (open && !mine ? "" : " disabled") + '><span class="fr-l">' + LT[i] + "</span><span>" + esc(o) + "</span>" + (open && mine && mine.o === i ? '<span class="fr-lock">Answer locked</span>' : "") + tag + "</button>";
      });
      h += '</div><p class="fr-status' + (open && mine ? " fr-st-in" : "") + '" role="status">' + (open ? (mine ? (theirs ? "Answer locked. " + esc(oppName()) + " has answered too." : "Answer locked. Waiting for " + esc(oppName()) + ".") : theirs ? esc(oppName()) + " has answered." : "") : "+" + points(mine, sec, q) + " for you · +" + points(theirs, sec, q) + " for " + esc(oppName())) + "</p>";
      box.innerHTML = h;
      box.querySelectorAll(".fr-opt:not([disabled])").forEach(function (b) { b.onclick = function () {
        var t2 = now() - D.t0 - k * slot; if (t2 > sec * 1000 || ans(me, k)) return;
        box.querySelectorAll(".fr-opt").forEach(function (z) { z.disabled = true; if (z !== b) z.classList.add("fr-off"); }); b.classList.add("fr-pk");
        b.insertAdjacentHTML("beforeend", '<span class="fr-lock">Answer locked</span>');
        var st = box.querySelector(".fr-status"); if (st) { st.textContent = "Answer locked. Waiting for " + oppName() + "."; st.classList.add("fr-st-in"); }
        ref("duels/" + id + "/ans/" + me + "/" + k).set({ o: +b.dataset.i, ms: Math.max(0, Math.round(t2)) }).catch(function () {});
      }; });
    }
    function results() {
      if (drawn === "end") return; drawn = "end"; clearInterval(dTimer);
      var fr = box.closest(".fr"); if (fr) fr.classList.remove("fr-live");
      var a = total(me), b = total(opp()), won = a > b, w = week(), sec = D.cfg.sec, missed = 0;
      if (won && !w.duels[id]) { w.duels[id] = 1; w.p += 5; put("sina:fwk", w); soon(); }
      /* questions I missed go to "Redo my mistakes", like any quiz */
      var mk = get("sina:mistakes", {});
      D.qs.forEach(function (c, k) { var x = qAt(c); if (!x) return; var m = ans(me, k); if (!m || m.o !== x.q.answer) { mk[A().qKey(x.q)] = { l: x.l, t: Date.now() }; missed++; } });
      if (missed) put("sina:mistakes", mk);
      var right = function (u) { var n = 0; D.qs.forEach(function (c, k) { var x = qAt(c), v = ans(u, k); if (x && v && v.o === x.q.answer) n++; }); return n; }, nq = D.qs.filter(function (c) { return qAt(c); }).length;
      var h = '<p class="fr-res">' + (a === b ? "Draw" : won ? "You won" : esc(oppName()) + " won") + '</p><div class="fr-score big"><span>' + esc(name()) + " <b>" + a + '</b><small class="fr-nr">' + right(me) + " of " + nq + ' right</small></span><span><b>' + b + "</b> " + esc(oppName()) + '<small class="fr-nr">' + right(opp()) + " of " + nq + " right</small></span></div>" +
        '<p class="fr-how">A right answer scores 500, plus up to 500 more the faster you answer. Wrong or no answer scores 0.' + (won ? " Winning adds 5 points to your league." : "") + "</p>" + '<ol class="fr-review">';
      D.qs.forEach(function (c, k) {
        var x = qAt(c); if (!x) return; var q = x.q, m = ans(me, k), o = ans(opp(), k);
        var mk1 = function (v) { return !v ? '<span class="fr-na">No answer</span>' : v.o === q.answer ? '<b class="ok">✓</b> <span class="fr-pt">+' + points(v, sec, q) + "</span>" : '<b class="no">✗</b>'; };
        h += '<li><a href="#/find/q/' + esc(x.l) + "/k-" + esc(A().qKey(q)) + '">' + esc(q.q) + '</a><span class="fr-rv"><span>You ' + mk1(m) + "</span><span>" + esc(oppName()) + " " + mk1(o) + "</span></span></li>";
      });
      h += '</ol><div class="row"><button type="button" class="btn primary" id="fr-again">Rematch</button>' + (missed ? '<a class="btn" href="#/mistakes">Redo my mistakes</a>' : "") + '<a class="btn" href="#/friends/duel">New duel</a>' + (friends[opp()] ? "" : '<button type="button" class="btn" id="fr-addopp">Add ' + esc(oppName()) + " as a friend</button>") + "</div>";
      box.innerHTML = h;
      var ad = document.getElementById("fr-addopp"); if (ad) ad.onclick = function () { ad.disabled = true; request(opp()).then(function (r) { ad.textContent = r === "friends" ? "Friends" : "Request sent"; }); };
      var ag = document.getElementById("fr-again"); ag.onclick = function () { ag.disabled = true; challenge(opp(), D.cfg, oppName()).then(function (nid) { location.hash = "#/friends/duel/" + nid; }, function () { ag.disabled = false; ag.textContent = "Could not start"; }); };
    }
  }

  /* League */
  function leagueView() {
    var pos = get("sina:lg", null), wk = wkId(), T = get("sina:lgTier", null), tierNow = T && T.wk === wk ? T.tier : pos ? pos.tier : 0;
    var how = '<p class="fr-how">1 point for each right answer, your Clinidle score × 10, and 5 for each duel won. On Monday the top ' + MOVE + " move up a league and the bottom " + MOVE + " move down.</p>";
    if (!pos || pos.wk !== wk || pos.tr !== track()) {
      SV(shell("league", '<div class="fr-tier"><span class="fr-tb">' + badge(tierNow, 44) + '</span><span class="fr-tt"><b>' + TIERS[tierNow] + ' league</b><span>Answer a question to join this week\u2019s group of about ' + GROUP + " students in " + esc(trackName(track()) || "your year") + ".</span></span></div>" + how), "League");
      moveMoment(); return;
    }
    SV(shell("league", '<div id="fr-lg"><p class="meta">Loading…</p></div>'), "League");
    var box = document.getElementById("fr-lg"), r = ref(lgPath(pos));
    function draw(s) {
      if (!box.isConnected) { r.off(); return; }
      var rows = []; s.forEach(function (c) { rows.push({ id: c.key, n: (c.val() || {}).n, p: (c.val() || {}).p || 0, u: (c.val() || {}).u || 0 }); });
      rows.sort(byScore);
      var end = new Date(wk + "T00:00:00"); end.setDate(end.getDate() + 7);
      var left = Math.max(0, end - new Date()), dd = Math.floor(left / 864e5), hh = Math.floor(left % 864e5 / 36e5);
      var real = rows.length >= 2 * MOVE, up = real && pos.tier < TIERS.length - 1, down = real && pos.tier > 0;
      var my = rows.map(function (x) { return x.id; }).indexOf(me), st;
      if (up && my > -1 && my < MOVE) st = "You are " + ordinal(my + 1) + ": in the top " + MOVE + ", you move up on Monday.";
      else if (down && my >= rows.length - MOVE) st = "You are " + ordinal(my + 1) + ": in the bottom " + MOVE + ". Climb " + (my - (rows.length - MOVE) + 1) + " place" + (my - (rows.length - MOVE) === 0 ? "" : "s") + " to stay in " + TIERS[pos.tier] + ".";
      else if (up && my >= MOVE) st = "You are " + ordinal(my + 1) + ", " + (my - MOVE + 1) + " place" + (my - MOVE ? "s" : "") + " from moving up.";
      else if (!real) st = "You are " + ordinal(my + 1) + " of " + rows.length + ". Moving up and down starts when " + (2 * MOVE) + " students are in your league.";
      else st = "You are " + ordinal(my + 1) + ".";
      /* the week turns at midnight on Monday on this device's clock */
      var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
      var gap = my > 0 ? rows[my - 1].p - rows[my].p : my === 0 && rows.length > 1 ? rows[0].p - rows[1].p : null;
      var gapT = my > 0 ? (gap ? gap + " point" + (gap === 1 ? "" : "s") + " behind " + ordinal(my) : "Level with " + ordinal(my) + ": answer first to pass") : my === 0 ? (rows.length > 1 ? (gap ? "Ahead by " + gap + " point" + (gap === 1 ? "" : "s") : "Tied for first") : "First to join this week") : "";
      var h = '<div class="fr-tier"><span class="fr-tb">' + badge(pos.tier, 44) + '</span><span class="fr-tt"><b>' + (real ? TIERS[pos.tier] + " league" : esc(trackName(track()) || "Your year") + " league") + "</b><span>" + st + '</span></span><span class="fr-left">' + (dd ? dd + " d " : "") + hh + " h left</span></div>" +
        (my > -1 ? '<div class="fr-rank-sum"><div><span class="fr-big-r">' + ordinal(my + 1) + '</span><span class="meta">of ' + rows.length + '</span></div><div><b>' + rows[my].p + ' points</b><span class="meta">' + esc(gapT) + "</span></div></div>" : "") +
        '<p class="fr-reset">Resets Monday at 00:00' + (tz ? ", " + esc(tz.replace(/_/g, " ")) + " time" : "") + '</p><ol class="fr-list fr-lgl">';
      rows.forEach(function (x, i) {
        if (down && i === rows.length - MOVE && i > 0) h += '<li class="fr-zone down">Bottom ' + MOVE + " move down</li>";
        h += '<li class="fr-row' + (x.id === me ? " me" : "") + (up && i < MOVE ? " upz" : "") + '"' + (x.id === me ? ' aria-current="true"' : "") + '><span class="fr-i">' + (i + 1) + '</span><span class="fr-main"><span class="fr-n">' + esc(x.n) + (x.id === me ? ' <span class="fr-you">You</span>' : "") + (friends[x.id] ? ' <span class="fr-tagf">friend</span>' : "") + '</span></span><span class="fr-pts">' + x.p + "</span></li>";
        if (up && i === MOVE - 1 && rows.length > MOVE) h += '<li class="fr-zone up">Top ' + MOVE + " move up</li>";
      });
      box.innerHTML = h + "</ol>" + (real ? how : '<p class="fr-how">1 point for each right answer, your Clinidle score × 10, and 5 for each duel won. While few students play, your whole year shares this league; tiers from Bronze to Diamond start when ' + GROUP + " join.</p>");
    }
    r.on("value", draw, function () { box.innerHTML = '<p class="meta">Could not load the league.</p>'; });
    moveMoment();
  }

  /* ---------- "Join this week's league?": students who answer questions but never opened Friends were never in a league ---------- */
  function joinBar() {
    var bar = document.getElementById("fr-join"), home = !location.hash || location.hash === "#" || location.hash === "#/";
    var ok = home && !joined() && week().q >= 3 && get("sina:lgAsk", "") !== wkId() && !busy() && !document.querySelector("#fr-req, #fr-inv, .tr-root, #welcome:not([hidden])");
    if (!ok) { if (bar) bar.remove(); return; }
    if (bar) return;
    bar = document.createElement("div"); bar.id = "fr-join"; bar.className = "fr-inv fr-req"; bar.setAttribute("role", "dialog"); bar.setAttribute("aria-label", "Join this week's league");
    bar.innerHTML = "<p><b>Join this week\u2019s league?</b><span>" + week().q + " questions answered this week. Your chat name and points show to students in your year.</span></p>" +
      '<div><button type="button" class="btn primary" data-a="y">Join</button><button type="button" class="btn" data-a="n">Not now</button></div>';
    document.body.appendChild(bar);
    bar.querySelector('[data-a="n"]').onclick = function () { put("sina:lgAsk", wkId()); bar.remove(); };
    bar.querySelector('[data-a="y"]').onclick = function () {
      bar.remove(); put("sina:lgAsk", wkId());
      if (!name()) { location.hash = "#/friends/league"; return; }   /* the Friends page asks for a name first */
      boot().then(function () { publish(); toast("You\u2019re in this week\u2019s league."); location.hash = "#/friends/league"; }, function () { toast("Could not join. Check your connection."); });
    };
  }
  window.addEventListener("hashchange", function () { setTimeout(joinBar, 600); });
  window.addEventListener("load", function () { setTimeout(joinBar, 2500); });

  /* start in the background for students who already joined (stats, studying now, invites) */
  if (joined()) window.addEventListener("load", function () { setTimeout(function () { boot().catch(function () {}); }, 1800); });

  window.SinaFriends = {
    on: function () { return true; },
    badge: function () { var m = get("sina:lgMove", null); return Object.keys(reqs).length > 0 || Object.keys(invites).length > 0 || !!(m && !m.seen && m.from !== m.to && m.wk === wkId()); },
    summary: function () { return { req: Object.keys(reqs).length, n: Object.keys(friends).length }; },
    view: view,
    /* the Friends heading and tabs, for the leaderboard page */
    header: function (cur) { return '<p class="crumbs"><a href="#/">Home</a> / Friends</p><h1>Friends</h1>' + tabs(cur); }
  };
})();
