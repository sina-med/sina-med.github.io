/* Live "online now" counter and student chat (Firebase Realtime Database).
   Inert until FIREBASE below is filled in: see community/SETUP.md.
   Rooms: "global" (everyone reads and writes) and one per year (only students logged in to a Sina account, in that year).
   Nothing from the student's progress is sent; a chat message carries a nickname, the text and the time.
   Replies, pictures, threads and reports: database rules in community/chat-rules.json. */
(function () {
  "use strict";
  var FIREBASE = {
    apiKey: "AIzaSyC08U1POHGatY5m8e3m-haAMGVeo-PR6Ig",
    authDomain: "sina-chat-f7c98.firebaseapp.com",
    databaseURL: "https://sina-chat-f7c98-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "sina-chat-f7c98",
    appId: "1:712570938461:web:9cb7b43f75962ea24c59b4"
  };
  /* Paste the config from the Firebase console here, for example:
  var FIREBASE = {
    apiKey: "…", authDomain: "….firebaseapp.com", databaseURL: "https://…-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "…", appId: "…"
  }; */
  var SDK = "https://www.gstatic.com/firebasejs/10.14.1/";
  /* Firebase App Check: with a Fraud Defense (reCAPTCHA Enterprise) site key here, the database only answers requests that come from this website.
     Empty = off. On localhost a debug token is printed in the console for the Firebase console. */
  var APPCHECK_SITE_KEY = "6LeNk0wuAAAAAL7uScl8AkuXR45BUjJ8lFgdd_MF";
  var ROOMS = { global: "Global", y1: "1st year", y2: "2nd year" };
  var MAX = 500, KEEP = 80, TKEEP = 200;

  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  /* saved keys travel with the student's account: record the change, or the next sync brings back the old value */
  function put(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    try { if (window.SinaSync && SinaSync.touch) SinaSync.touch(k); } catch (e) {}
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cssq(s) { return window.CSS && CSS.escape ? CSS.escape(s) : String(s).replace(/["\\]/g, "\\$&"); }
  function acct() { try { return window.SinaSync && SinaSync.acc && SinaSync.acc(); } catch (e) { return null; } }
  function hasAcct() { var a = acct(); return !!(a && a.user); }
  function year() { var p = String(get("sina:program", "") || ""), y = p.split("-")[0]; return ROOMS[y] ? y : null; }
  /* which rooms this visitor may open */
  function myRooms() { var a = acct(), y = year(), r = ["global"]; if (a && a.user && y) r.push(y); return r; }
  /* the name shown in the chat: always one the student chose, never their account username */
  var NICK = "sina:chatNick";
  function myName() { return String(get(NICK, "") || "").slice(0, 24); }
  function checkName(n) {
    n = String(n || "").replace(/\s+/g, " ").trim();
    if (n.length < 2) return { err: "At least 2 characters." };
    if (n.length > 24) return { err: "24 characters at most." };
    if (!/^[\p{L}\p{N} _.\-]+$/u.test(n)) return { err: "Letters, numbers, spaces, _ . - only." };
    return { name: n };
  }
  function toast(m) { if (window.SinaApp && SinaApp.toast) SinaApp.toast(m, 3500); }
  function reduced() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }

  /* ---------- Firebase, loaded only when configured ---------- */
  var fb = null, db = null, uid = null, readyP = null;
  function script(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.async = true; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  /* a retry after a failed connection reuses what is already loaded: the scripts load once, Firebase and App Check start once
     (starting App Check twice makes reCAPTCHA throw "already rendered") */
  var sdkP = null, acOn = false;
  function loadSdk() {
    if (sdkP) return sdkP;
    sdkP = script(SDK + "firebase-app-compat.js")
      .then(function () { return Promise.all([script(SDK + "firebase-auth-compat.js"), script(SDK + "firebase-database-compat.js")].concat(APPCHECK_SITE_KEY ? [script(SDK + "firebase-app-check-compat.js")] : [])); });
    sdkP.catch(function () { sdkP = null; });
    return sdkP;
  }
  /* why the live features could not start, in words a student can act on: only a real network problem is "your connection" */
  var lastErr = null;
  function why(e) {
    var c = String((e && e.code) || (lastErr && lastErr.code) || "");
    if (/admin-restricted-operation|operation-not-allowed/.test(c)) return "Chat and Friends are switched off for a moment. Try again later.";
    if (/app-check|recaptcha/i.test(c)) return "Sina could not check this browser. Reload the page; if it keeps happening, try another browser.";
    if (typeof navigator !== "undefined" && navigator.onLine === false) return "You are offline. Reconnect, then reload.";
    return "Could not reach the chat server. Reload in a moment.";
  }
  function ready(ms) { return boot().then(function (d) { touch(typeof ms === "number" ? ms : 0); return d; }); }
  function boot() {
    if (!FIREBASE) return Promise.reject(new Error("off"));
    if (readyP) return readyP;
    readyP = loadSdk()
      .then(function () {
        fb = window.firebase;
        if (!fb.apps.length) fb.initializeApp(FIREBASE);
        if (APPCHECK_SITE_KEY && fb.appCheck && !acOn) {
          acOn = true;
          if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
          try { fb.appCheck().activate(new fb.appCheck.ReCaptchaEnterpriseProvider(APPCHECK_SITE_KEY), true); } catch (e) {}
        }
        db = fb.database();
        /* keep a moderator who signed in earlier on this device; everyone else gets an invisible anonymous ID */
        return new Promise(function (ok) { var stop = fb.auth().onAuthStateChanged(function (u) { stop(); ok(u); }); });
      })
      .then(function (u) { return u ? { user: u } : fb.auth().signInAnonymously(); })
      .then(function (c) { uid = c.user.uid; told(); return db; });
    readyP.catch(function (e) { lastErr = e; readyP = null; });
    return readyP;
  }

  /* ---------- connection: the free database plan takes 100 devices at once, so Sina connects only while it needs to.
     Pages that update live (chat, Friends, exam preparation) keep the connection; elsewhere it closes a minute after
     the last use, and opens again by itself at the next one. Students in Friends stay connected, for duel invitations. ---------- */
  var online = true, offT = null, IDLE = 6e4;
  function keepOn() { return /^#\/(chat|friends|prep)\b/.test(location.hash) || !!get("sina:pid", null) || !!document.querySelector(".wr-ov"); }
  var offAt = 0;
  function touch(ms) {
    if (!db) return;
    if (!online) { db.goOnline(); online = true; }
    var at = Date.now() + (ms || IDLE);
    if (ms && offT && offAt > at) return;   /* a short hold never cuts a longer one */
    clearTimeout(offT); offAt = at; offT = setTimeout(idle, at - Date.now());
  }
  function idle() {
    if (!db) return;
    if (keepOn()) { offAt = Date.now() + IDLE; offT = setTimeout(idle, IDLE); return; }
    db.goOffline(); online = false;
  }

  /* ---------- presence: each open device writes presence/<uid> with the server time when Sina opens, then every
     4 minutes while it is in view. A device counts as online for 10 minutes after its last write. Nothing is removed
     when the connection closes, since it now closes while the student is still on the site. ---------- */
  var counts = { all: 0 }, countCbs = [], FRESH = 6e5, BEAT = 24e4, offset = 0, lastBeat = 0, liveRef = null, liveVal = null;
  function fresh(v) { return !!v && +v.t > Date.now() + offset - FRESH; }
  /* only recent entries: with ".indexOn": "t" in the database rules the server does the filtering; without it the
     database sends the whole list and the same filter runs here */
  function recent(path) { return db.ref(path).orderByChild("t").startAt(Date.now() + offset - FRESH); }
  function freshOnly(all) { var o = {}; Object.keys(all || {}).forEach(function (k) { if (fresh(all[k])) o[k] = all[k]; }); return o; }
  function setCounts(all) {
    var c = { all: 0 }, f = freshOnly(all);
    Object.keys(f).forEach(function (k) { var y = f[k].y || "other"; c.all++; c[y] = (c[y] || 0) + 1; });
    counts = c; badge(); countCbs.forEach(function (fn) { fn(c); });
  }
  var me = null;   /* this device's presence entry; moves when the moderator signs in or out */
  function joinPresence() {
    me = db.ref("presence/" + uid);
    me.set({ y: year() || "other", t: fb.database.ServerValue.TIMESTAMP }).catch(function () {});
  }
  function leavePresence() {
    if (!me) return Promise.resolve();
    var ref = me; me = null;
    return ref.remove().catch(function () {});
  }
  function beat() {
    lastBeat = Date.now();
    return ready(8e3).then(function () { joinPresence(); onlWrite(true); });   /* a beat holds the connection 8 seconds */
  }
  /* the live count, only on the pages that keep the connection; elsewhere the count read when Sina opened stays */
  function liveCount() {
    var want = /^#\/(chat|prep)\b/.test(location.hash);
    if (want && !liveRef && db) { liveRef = recent("presence"); liveRef.on("value", function (x) { liveVal = x.val() || {}; setCounts(liveVal); }, function () {}); }
    else if (!want && liveRef) { liveRef.off(); liveRef = null; liveVal = null; }
  }
  function startPresence() {
    beat().then(function () {
      db.ref(".info/serverTimeOffset").once("value").then(function (x) { offset = +x.val() || 0; }).catch(function () {});
      db.ref(".info/connected").on("value", function (x) { if (x.val() === true) { onlLast = ""; setTimeout(hallWrite, 1200); } });
      document.addEventListener("sina:program", function () { if (me) joinPresence(); });
      liveCount();
      return recent("presence").once("value");
    }).then(function (x) { if (!liveRef) setCounts(x.val() || {}); }).catch(function () {});
    setInterval(function () { if (document.visibilityState === "visible") beat(); }, BEAT);
    setInterval(function () { if (liveVal) setCounts(liveVal); }, 6e4);   /* entries age out while the page stays open */
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && Date.now() - lastBeat > BEAT) beat(); });
    window.addEventListener("hashchange", function () { if (db) { liveCount(); if (keepOn()) touch(); } });
  }
  /* "● 12 online" in the header, next to What's new; it opens the chat */
  function badge() {
    var b = document.getElementById("online-btn");
    if (!b) {
      var anchor = document.getElementById("prep-btn") || document.getElementById("fr-btn") || document.getElementById("news-btn"); if (!anchor) return;
      anchor.insertAdjacentHTML("afterend", '<a class="news-btn online-btn" id="online-btn" href="#/chat" aria-live="polite"><i class="on-dot" aria-hidden="true"></i><span class="on-n"></span><span class="on-l"> online</span></a>');
      b = document.getElementById("online-btn");
    }
    var n = counts.all || 1;
    b.querySelector(".on-n").textContent = n;
    b.setAttribute("aria-label", n + " student" + (n > 1 ? "s" : "") + " online. Open the chat");
  }

  /* ---------- who's online: chat names, and for students who switch it on, what they are doing ----------
     Kept under onl/<uid>, apart from presence/, so the online counter works even before its rules exist. Written with
     each presence beat and when the page changes (queued until the next connection); readers skip entries older than
     10 minutes.
     Students without a Sina account are listed by name only and see only names and "Online"; that part is decided
     in the app, not by the database, which cannot tell who has a Sina account. */
  var ONL = "sina:onl";
  function onlPref() { var p = get(ONL, {}) || {}; return { act: !!p.act, s: String(p.s || "").replace(/\s+/g, " ").trim().slice(0, 40), hide: !!p.hide }; }
  function lecName(id) { var A = window.SinaApp, S = window.SINA || {}; return String(A && A.lectureTitle ? A.lectureTitle(id) : ((S.lectures || {})[id] || {}).title || id).split(":")[0].slice(0, 80); }
  /* what this device is doing, from the page that is open */
  function doing() {
    var h = location.hash, S = (window.SINA || {}).lectures || {}, m;
    if ((m = /^#\/lecture\/([^\/?]+)\/cards/.exec(h)) && S[m[1]]) return { k: "cards", l: m[1], ti: lecName(m[1]) };
    if ((m = /^#\/(?:subject\/[^\/]+\/questions|find\/q)\/([^\/?]+)/.exec(h)) && S[m[1]]) return { k: "mcq", l: m[1], ti: lecName(m[1]) };
    if ((m = /^#\/lecture\/([^\/?]+)/.exec(h)) && S[m[1]]) return { k: "read", l: m[1], ti: lecName(m[1]) };
    if (/^#\/papers?\//.test(h)) return { k: "paper" };
    if (/^#\/(practice|mistakes|saved|review|weak|smart)/.test(h)) return { k: "practice" };
    if (/^#\/friends\/duel\/./.test(h)) return { k: "duel" };
    if (/^#\/(clinidle|wardle|curdle|cura|rounds)/.test(h)) return { k: "clinidle" };
    return null;
  }
  function doingText(d) {
    if (!d) return "";
    return d.k === "read" ? "Reading " + d.ti : d.k === "mcq" ? "Doing questions: " + d.ti : d.k === "cards" ? "Flashcards: " + d.ti : d.k === "paper" ? "Doing a past paper" :
      d.k === "practice" ? "Practising questions" : d.k === "duel" ? "In a duel" : d.k === "clinidle" ? "Playing Clinidle" : "";
  }
  var onlRef = null, onlLast = "";
  function onlWrite(force) {
    if (!db || !uid) return;
    var p = onlPref();
    if (!plus() || !myName() || p.hide) {
      if (onlRef) { var r = onlRef; onlRef = null; onlLast = ""; r.remove().catch(function () {}); }
      return;
    }
    var a = hasAcct(), v = { n: myName(), a: a, t: fb.database.ServerValue.TIMESTAMP };
    if (a && p.s) v.s = p.s;
    if (a && p.act && document.visibilityState !== "hidden") { var d = doing(); if (d) v.d = d; }
    var key = uid + JSON.stringify([v.n, v.a, v.s, v.d]); if (key === onlLast && !force) return; onlLast = key;
    if (!onlRef || onlRef.key !== uid) {
      if (onlRef) onlRef.remove().catch(function () {});   /* the moderator signed in or out: the old ID leaves the list */
      onlRef = db.ref("onl/" + uid);
    }
    onlRef.set(v).catch(function () {});
  }
  window.addEventListener("hashchange", function () { setTimeout(onlWrite, 300); });
  document.addEventListener("visibilitychange", function () { onlWrite(); });
  document.addEventListener("sina:mod", function () { setTimeout(onlWrite, 800); });

  /* ---------- Exam preparation: everyone with a chat name, grouped by year (hall/<uid>), unless they hide ----------
     One entry per device, refreshed at most twice a day; the page joins entries with the same name and year.
     Hiding is synced with the account (sina:hallHide) and removes this device's entry. */
  var HALL = "sina:hallHide", HALLW = "sinaui:hallW";
  function hallHidden() { return !!get(HALL, false); }
  function hallWrite(force) {
    if (!db || !uid) return;
    var r = db.ref("hall/" + uid), y = year(), last = get(HALLW, {}) || {};
    if (hallHidden() || !myName() || !y) {
      if (force || last.k !== "-") r.remove().then(function () { try { localStorage.setItem(HALLW, JSON.stringify({ k: "-" })); } catch (e) {} }).catch(function () {});
      return;
    }
    var k = uid + "|" + myName() + "|" + y + "|" + hasAcct();
    if (!force && last.k === k && Date.now() - (last.t || 0) < 432e5) return;
    r.set({ n: myName(), y: y, a: hasAcct(), t: fb.database.ServerValue.TIMESTAMP })
      .then(function () { try { localStorage.setItem(HALLW, JSON.stringify({ k: k, t: Date.now() })); } catch (e) {} }).catch(function () {});
  }
  document.addEventListener("sina:program", function () { setTimeout(function () { hallWrite(true); }, 500); });
  window.SinaHall = {
    on: function () { return !!FIREBASE; },
    hidden: hallHidden,
    name: myName,
    setHidden: function (v) { put(HALL, !!v); return ready().then(function () { hallWrite(true); }); },
    refresh: function () { return ready().then(function () { hallWrite(true); }); },
    /* cb(entries, onlineUids) on every change, or cb(null) when the list cannot be read; returns a function that stops listening */
    watch: function (cb) {
      var hr = null, pr = null, H = null, P = {}, stop = false;
      function out() { if (!stop && H) cb(H, P, uid); }
      ready().then(function () {
        if (stop) return;
        hallWrite();
        hr = db.ref("hall"); pr = recent("presence");
        hr.on("value", function (x) { H = x.val() || {}; out(); }, function () { if (!stop) cb(null); });
        pr.on("value", function (x) { P = freshOnly(x.val() || {}); out(); }, function () {});
      }).catch(function () { if (!stop) cb(null); });
      return function () { stop = true; if (hr) hr.off(); if (pr) pr.off(); };
    }
  };

  /* ---------- page listeners, detached when leaving the page or changing room ---------- */
  var offs = [];
  var renaming = false;   /* "change" next to the name: show the name picker again */
  function detach() { offs.forEach(function (f) { try { f(); } catch (e) {} }); offs = []; countCbs = []; }
  window.addEventListener("hashchange", function () { if (!/^#\/chat\b/.test(location.hash)) detach(); });

  /* ---------- moderator: the Firebase user IDs allowed to delete messages (the database rules check the same list) ---------- */
  var MODS = ["qrz7YcpRVqQ4izBxCn5upDCg4mg1"];
  function told() { try { document.dispatchEvent(new CustomEvent("sina:mod")); } catch (e) {} }   /* js/labs.js listens */
  function isMod() { return !!uid && MODS.indexOf(uid) > -1; }
  function modEmail() { var u = fb && fb.auth().currentUser; return u && !u.isAnonymous ? u.email : ""; }
  function modSignIn(email, pass) {
    return ready().then(leavePresence).then(function () { return fb.auth().signInWithEmailAndPassword(email, pass); })
      .then(function (c) { uid = c.user.uid; joinPresence(); told(); });
  }
  function modSignOut() {
    return ready().then(leavePresence).then(function () { return fb.auth().signOut(); })
      .then(function () { return fb.auth().signInAnonymously(); }).then(function (c) { uid = c.user.uid; joinPresence(); told(); });
  }
  /* replies, pictures, threads and reports: the moderator's preview until they are released (js/labs.js, "chat") */
  var RELEASED = true;
  function plus() { return RELEASED || !!(window.SinaLabs && SinaLabs.on("chat")); }

  function fmtTime(t) { var d = new Date(t), now = new Date(); var hm = ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); return d.toDateString() === now.toDateString() ? hm : d.getDate() + "/" + (d.getMonth() + 1) + " " + hm; }
  function ago(t) { var s = Math.max(0, (Date.now() - t) / 1000); return s < 60 ? "just now" : s < 3600 ? Math.floor(s / 60) + " min ago" : s < 86400 ? Math.floor(s / 3600) + " h ago" : Math.floor(s / 86400) + " d ago"; }

  /* ---------- what a message carries ----------
     Links travel at the start of the text, so the room rules need no new field:
     ⟦r:key⟧ a reply to that message, ⟦q:lectureId:questionKey⟧ a Sina question, ⟦p:id⟧ a picture stored under pics/id,
     ⟦d:id⟧ a set of flashcards stored under decks/id. */
  var TAG = /^⟦([qrpd]):([\w:-]{1,100})⟧\s*/, PENDING = "sina:chatQ";
  function parse(x) {
    var o = { rest: String(x || "") }, m;
    while ((m = TAG.exec(o.rest))) { if (!o[m[1]]) o[m[1]] = m[2]; o.rest = o.rest.slice(m[0].length); }
    if (o.q) { var i = o.q.lastIndexOf(":"); o.q = i > 0 ? [o.q.slice(0, i), o.q.slice(i + 1)] : null; }
    return o;
  }
  /* one line for a reply excerpt or a report */
  function gist(x) { var P = parse(x), t = P.rest.replace(/\s+/g, " ").trim(); return t ? (t.length > 90 ? t.slice(0, 87) + "…" : t) : P.p ? "Picture" : P.q ? "Question" : P.d ? "Flashcards" : ""; }
  function qKeyOf(q) { var S = window.SINA || {}, t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; var k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
  function findQ(lid, key) {
    var S = window.SINA || {}, L = S.lectures && S.lectures[lid], P = !L && (S.papers || []).filter(function (x) { return x.id === lid; })[0];   /* a lecture, or a past paper */
    if (!L && !P) return null;
    var hit = null; ((L ? L.mcqs : P.questions) || []).some(function (q) { if (qKeyOf(q) === key) { hit = q; return true; } });
    return hit && { q: hit, lec: L ? String(L.title || lid).split(":")[0] : String(P.title || "Past paper") };
  }
  function qCard(lid, key, tag) {
    var f = findQ(lid, key), t = f ? f.q.q.replace(/\s*\(choose all\)\s*$/i, "") : "This question is no longer on Sina";
    var inner = '<span class="cq-k">Question · ' + esc(f ? f.lec : "") + '</span><span class="cq-t">' + esc(t.length > 140 ? t.slice(0, 137) + "…" : t) + "</span>";
    return f ? "<" + tag + ' class="cm-q" href="#/find/q/' + esc(lid) + "/k-" + esc(key) + '">' + inner + "</" + tag + ">" : '<span class="cm-q gone">' + inner + "</span>";
  }
  /* links: students cannot post web addresses (spam, phishing and harmful links); the database rules refuse them too
     (community/chat-rules.json, same pattern as LINKY). Only the moderator may post links, and only addresses on TRUSTED become clickable. */
  var LINKY = /(https?:|www\.|[a-z0-9-]+\.(com|net|org|io|ru|xyz|ly|gl|me|co|info|app|link|site|top|click|biz|tk|live|shop|online|gg|to|cc|us|uk|fr|de|ma|gd|sh|dev|page|club|vip|win|icu|cn|in)(\/|\s|$))/i;
  var TRUSTED = /^https:\/\/((www\.)?sina-med\.github\.io|[a-z]{2,3}\.wikipedia\.org|(www\.)?ncbi\.nlm\.nih\.gov|(www\.)?msdmanuals\.com|(www\.)?youtube\.com|youtu\.be|docs\.google\.com|drive\.google\.com|forms\.gle|(www\.)?osmosis\.org|(www\.)?kenhub\.com|teachmeanatomy\.info|radiopaedia\.org|pubmed\.ncbi\.nlm\.nih\.gov|(www\.)?medscape\.com|(www\.)?khanacademy\.org|(www\.)?nejm\.org|(www\.)?thelancet\.com|(www\.)?bmj\.com)(\/|$)/i;
  function hasLink(t) { return LINKY.test(String(t || "")); }
  /* web addresses on TRUSTED become links (https only), opened in a new tab; any other address stays plain text; a full stop or bracket after them stays text */
  function linkify(escaped) {
    return escaped.replace(/\bhttps?:\/\/[^\s<]+/gi, function (u) {
      var tail = (/[.,!?;:)\]'"]+$/.exec(u) || [""])[0]; u = u.slice(0, u.length - tail.length);
      if (u.length < 12 || !TRUSTED.test(u.replace(/&amp;/g, "&"))) return u + tail;
      var shown = u.replace(/^https?:\/\/(www\.)?/i, ""); if (shown.length > 60) shown = shown.slice(0, 57) + "…";
      return '<a class="cm-link" href="' + u + '" target="_blank" rel="noopener noreferrer nofollow ugc">' + shown + "</a>" + tail;
    });
  }
  function bodyHTML(x) {
    var P = parse(x);
    return (P.q ? qCard(P.q[0], P.q[1], "a") : "") +
      (P.p ? '<button type="button" class="cm-pic" data-p="' + esc(P.p) + '" aria-label="Open the picture"><span class="cm-pic-st">Loading picture…</span></button>' : "") +
      (P.d ? '<button type="button" class="cm-deck" data-d="' + esc(P.d) + '"><span class="cd-k">Flashcards</span><span class="cd-t">Opening…</span></button>' : "") +
      (P.rest || (!P.q && !P.p && !P.d) ? '<p class="cm-x">' + linkify(esc(P.rest)) + "</p>" : "");
  }
  function msgHTML(m, key, parentHTML) {
    var mine = m.u === uid, P = parse(m.x), more = plus();
    return '<li class="cm' + (mine ? " mine" : "") + '" data-k="' + esc(key) + '" data-u="' + esc(m.u || "") + '"' + (P.p ? ' data-p="' + esc(P.p) + '"' : "") + (P.d ? ' data-d="' + esc(P.d) + '"' : "") + '><p class="cm-h"><span class="cm-n">' + esc(m.n || "?") + "</span>" + (m.a ? '<span class="cm-acc" title="Sina account">✓</span>' : "") + '<time>' + (m.t ? fmtTime(m.t) : "") + "</time>" +
      (isMod() ? '<button type="button" class="cm-del" aria-label="Delete this message" title="Delete">&times;</button>' : "") + "</p>" +
      (P.r ? '<button type="button" class="cm-par" data-to="' + esc(P.r) + '">' + parentHTML(P.r) + "</button>" : "") +
      bodyHTML(m.x) +
      '<p class="cm-f"><button type="button" class="cm-rc" hidden></button>' + (more ? '<button type="button" class="cm-a cm-rep">Reply</button>' + (mine ? "" : '<button type="button" class="cm-a cm-rpt">Report</button>') : "") + "</p></li>";
  }
  function pending() { try { return JSON.parse(sessionStorage.getItem(PENDING) || "null"); } catch (e) { return null; } }
  function setPending(v) { try { if (v) sessionStorage.setItem(PENDING, JSON.stringify(v)); else sessionStorage.removeItem(PENDING); } catch (e) {} }
  /* under every answered question: "Still confused? Ask the chat" */
  document.addEventListener("sina:feedback", function (e) {
    var d = e.detail || {}; if (!FIREBASE || !d.el || !d.lec || !d.key || d.el.querySelector(".ask-btn")) return;
    var acts = d.el.querySelector(".q-acts");
    if (acts) { var rp = acts.querySelector(".q-rep"); acts.insertAdjacentHTML("beforeend", '<button type="button" class="ask-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-5 4v-4H4A1.5 1.5 0 0 1 2.5 15V5A1.5 1.5 0 0 1 4 3.5z"/></svg>I\u2019m confused, ask the chat</button>'); if (rp) acts.appendChild(rp); }
    else d.el.insertAdjacentHTML("beforeend", '<p class="ask-line"><button type="button" class="ask-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-5 4v-4H4A1.5 1.5 0 0 1 2.5 15V5A1.5 1.5 0 0 1 4 3.5z"/></svg>I\u2019m confused, ask the chat</button></p>');
    d.el.querySelector(".ask-btn").onclick = function () {
      setPending({ l: d.lec, k: d.key });
      var y = year(); location.hash = "#/chat" + (y && myRooms().indexOf(y) > -1 ? "/" + y : "");
    };
  });

  /* ---------- pictures: shrunk on the device, kept in the database under pics/<id>, loaded when they scroll into view ---------- */
  var PIC_MAX = 230000, picCache = {};
  function shrink(file) {
    return new Promise(function (ok, no) {
      if (!/^image\//.test(file.type || "")) return no(new Error("Choose a picture file."));
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var side = 1280, q = 0.76, out = null;
        for (var i = 0; i < 8; i++) {
          var k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
          var c = document.createElement("canvas"); c.width = w; c.height = h;
          var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
          out = { d: c.toDataURL("image/jpeg", q), w: w, h: h };
          if (out.d.length <= PIC_MAX) return ok(out);
          if (q > 0.55) q -= 0.1; else side = Math.round(side * 0.8);
        }
        no(new Error("This picture is too big, even after shrinking."));
      };
      img.onerror = function () { URL.revokeObjectURL(url); no(new Error("This picture could not be opened.")); };
      img.src = url;
    });
  }
  /* paste or drop a picture: calls take(file) with the first image found */
  function imgOf(list) { for (var i = 0; list && i < list.length; i++) { var it = list[i], f = it.getAsFile ? (it.kind === "file" && /^image\//.test(it.type) ? it.getAsFile() : null) : (/^image\//.test(it.type || "") ? it : null); if (f) return f; } return null; }
  function picIn(zone, ta, take) {
    ta.addEventListener("paste", function (e) { var f = imgOf(e.clipboardData && e.clipboardData.items); if (f) { e.preventDefault(); take(f); } });
    zone.addEventListener("dragover", function (e) { if (e.dataTransfer && [].some.call(e.dataTransfer.items || [], function (i) { return i.kind === "file"; })) { e.preventDefault(); zone.classList.add("drop-on"); } });
    zone.addEventListener("dragleave", function (e) { if (!zone.contains(e.relatedTarget)) zone.classList.remove("drop-on"); });
    zone.addEventListener("drop", function (e) { zone.classList.remove("drop-on"); var f = e.dataTransfer && (imgOf(e.dataTransfer.files)); if (f) { e.preventDefault(); take(f); } });
  }
  function fillPic(btn) {
    var id = btn.dataset.p; if (btn.dataset.done) return; btn.dataset.done = "1";
    var got = function (v) {
      picCache[id] = v || false;
      if (!v || !v.d || v.d.indexOf("data:image/jpeg;base64,") !== 0) { btn.innerHTML = '<span class="cm-pic-st">Picture removed</span>'; btn.disabled = true; return; }
      btn.innerHTML = '<img alt="Picture sent in the chat" width="' + (+v.w || 320) + '" height="' + (+v.h || 240) + '">';
      btn.firstChild.src = v.d;
    };
    if (id in picCache) return got(picCache[id]);
    ready().then(function () { return db.ref("pics/" + id).once("value"); }).then(function (s) { got(s.val()); }, function () { btn.innerHTML = '<span class="cm-pic-st">Picture not available</span>'; });
  }
  function watchPics(root) {
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fillPic(e.target); } }); }, { root: root, rootMargin: "200px" }) : null;
    return function (el) {
      el.querySelectorAll(".cm-pic").forEach(function (b) { if (io) io.observe(b); else fillPic(b); });
      el.querySelectorAll(".cm-deck").forEach(function (b) { deckFill(b); });
    };
  }
  /* full size, over the page; Escape or the button closes it and focus goes back */
  /* ---------- shared flashcards ----------
     A student can put their own cards for one lecture into a thread. The set is written to decks/<id>; the post
     carries ⟦d:<id>⟧, the same way a picture is carried. Anyone reading the thread can look through the cards and
     add them to their own, where they are scheduled like any card they wrote themselves.
     Caps match community/chat-rules.json, so the database refuses anything this lets through: 100 cards,
     front 300, back 600, extra 600, title 90. */
  var DECK_MAX = 100, DF = 300, DB_ = 600;
  var deckCache = {};

  function deckFill(btn) {
    var id = btn.dataset.d; if (!id) return;
    var put = function (d) {
      if (!d || !d.c) { btn.innerHTML = '<span class="cd-k">Flashcards</span><span class="cd-t">These cards were removed</span>'; btn.disabled = true; btn.classList.add("gone"); return; }
      var n = deckCards(d).length;
      btn.innerHTML = '<span class="cd-k">Flashcards · ' + esc(d.n || "?") + "</span><span class=\"cd-t\">" + esc(d.ti || "Cards") + '</span><span class="cd-n">' + n + " card" + (n === 1 ? "" : "s") + "</span>";
    };
    if (deckCache[id]) return put(deckCache[id]);
    ready().then(function () { return db.ref("decks/" + id).once("value"); })
      .then(function (sn) { var v = sn.val(); if (v) deckCache[id] = v; put(v); },
            function () { btn.innerHTML = '<span class="cd-k">Flashcards</span><span class="cd-t">Could not load these cards</span>'; });
  }
  function deckCards(d) {
    var out = [], c = (d && d.c) || [];
    (c.length === undefined ? Object.keys(c).map(function (k) { return c[k]; }) : c).forEach(function (x) {
      if (x && x.f && x.b) out.push({ f: String(x.f), b: String(x.b), x: String(x.x || "") });
    });
    return out.slice(0, DECK_MAX);
  }
  /* the sheet that opens from a shared set, and the preview before sending: the same cards, the same look */
  function deckSheet(d, opt) {
    opt = opt || {};
    var cards = deckCards(d), A = window.SinaApp || {}, known = !A.hasLecture || A.hasLecture(d.lid);
    var v = document.createElement("div");
    v.className = "ch-lb deck"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Shared flashcards");
    v.innerHTML = '<div class="dk-box"><button type="button" class="ch-lb-x" aria-label="Close">&times;</button>' +
      '<p class="dk-k">' + (opt.preview ? "Ready to send" : "Flashcards from " + esc(d.n || "a student")) + "</p>" +
      "<h2>" + esc(d.ti || "Cards") + "</h2>" +
      '<p class="meta">' + cards.length + " card" + (cards.length === 1 ? "" : "s") + (function () {
        var lec = (A.lectureTitle && A.lectureTitle(d.lid)) || d.lid;
        if (!known) return " · this lecture is not in your year";
        return lec && String(lec) !== String(d.ti) ? " · " + esc(lec) : "";   /* the title is usually the lecture's own name already */
      })() + "</p>" +
      '<ol class="dk-list">' + cards.map(function (c) {
        return "<li><p class=\"dk-f\">" + esc(c.f) + '</p><p class="dk-b">' + esc(c.b) + "</p>" + (c.x ? '<p class="dk-x">' + esc(c.x) + "</p>" : "") + "</li>";
      }).join("") + "</ol>" +
      '<div class="dk-foot">' + (opt.preview ? '<button type="button" class="btn primary" id="dk-ok">Looks right</button><button type="button" class="btn" id="dk-no">Remove</button>'
        : known ? '<button type="button" class="btn primary" id="dk-add">Add to my cards</button>' : '<p class="meta">You can read them here. Adding them needs the lecture to be in your year.</p>') +
      "</div></div>";
    document.body.appendChild(v);
    var close = function () { v.remove(); document.removeEventListener("keydown", key); };
    var key = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", key);
    v.onclick = function (e) { if (e.target === v || e.target.closest(".ch-lb-x")) close(); };
    var add = v.querySelector("#dk-add");
    if (add) add.onclick = function () {
      var r = (A.takeCards && A.takeCards({ lid: d.lid, c: cards })) || { added: 0, skipped: 0 };
      close();
      toast(r.added ? r.added + " card" + (r.added === 1 ? "" : "s") + " added to " + ((A.lectureTitle && A.lectureTitle(d.lid)) || "that lecture") + (r.skipped ? ", " + r.skipped + " you already had" : "") + "."
        : r.skipped ? "You already have " + (r.skipped === 1 ? "that card" : "all of these cards") + "." : "Nothing to add.");
    };
    var ok = v.querySelector("#dk-ok"); if (ok) { ok.onclick = close; ok.focus(); }
    var no = v.querySelector("#dk-no"); if (no) no.onclick = function () { close(); if (opt.onRemove) opt.onRemove(); };
    if (!ok) (add || v.querySelector(".ch-lb-x")).focus();
  }
  function deckOpen(btn) {
    var id = btn.dataset.d; if (!id) return;
    if (deckCache[id]) return deckSheet(deckCache[id]);
    ready().then(function () { return db.ref("decks/" + id).once("value"); }).then(function (sn) {
      var v = sn.val(); if (!v) { toast("These cards were removed."); return; }
      deckCache[id] = v; deckSheet(v);
    }, function () { toast("Could not open these cards. Try again in a moment."); });
  }
  /* choosing what to share: one lecture, then the cards within it */
  function deckPicker(onPick) {
    var A = window.SinaApp || {}, groups = (A.myDecks && A.myDecks()) || [];
    if (!groups.length) { toast("You have no cards of your own yet. Make one from a lecture's flashcards first."); return; }
    var v = document.createElement("div");
    v.className = "ch-lb deck"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", "Share your flashcards");
    var step = 1, g = null, picked = {};
    function draw() {
      if (step === 1) {
        v.innerHTML = '<div class="dk-box"><button type="button" class="ch-lb-x" aria-label="Close">&times;</button><p class="dk-k">Share your flashcards</p><h2>Which lecture?</h2>' +
          '<p class="meta">Only cards you wrote yourself. The lecture\u2019s own cards are already on Sina for everyone.</p>' +
          '<ul class="dk-pick">' + groups.map(function (x, i) {
            return '<li><button type="button" data-g="' + i + '"><span class="dp-t">' + esc(x.title) + '</span><span class="dp-n">' + x.cards.length + " card" + (x.cards.length === 1 ? "" : "s") + "</span></button></li>";
          }).join("") + "</ul></div>";
      } else {
        var on = g.cards.filter(function (c) { return picked[c.id]; }).length;
        v.innerHTML = '<div class="dk-box"><button type="button" class="ch-lb-x" aria-label="Close">&times;</button><p class="dk-k">' + esc(g.title) + "</p><h2>Which cards?</h2>" +
          '<p class="meta">' + on + " of " + g.cards.length + " chosen" + (g.cards.length > DECK_MAX ? " · at most " + DECK_MAX + " can be shared at once" : "") + "</p>" +
          '<ul class="dk-pick cards">' + g.cards.map(function (c) {
            return '<li><label><input type="checkbox" data-c="' + esc(c.id) + '"' + (picked[c.id] ? " checked" : "") + '><span class="dp-t">' + esc(c.f) + '</span><span class="dp-b">' + esc(c.b) + "</span></label></li>";
          }).join("") + "</ul>" +
          '<div class="dk-foot"><button type="button" class="btn primary" id="dk-go"' + (on ? "" : " disabled") + ">Attach " + on + " card" + (on === 1 ? "" : "s") + '</button><button type="button" class="btn" id="dk-back">Back</button></div></div>';
      }
    }
    draw(); document.body.appendChild(v);
    var close = function () { v.remove(); document.removeEventListener("keydown", key); };
    var key = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", key);
    v.addEventListener("change", function (e) {
      var cb = e.target.closest && e.target.closest("[data-c]"); if (!cb) return;
      if (cb.checked && g.cards.filter(function (c) { return picked[c.id]; }).length >= DECK_MAX) { cb.checked = false; toast("At most " + DECK_MAX + " cards at a time."); return; }
      picked[cb.dataset.c] = cb.checked; var f = v.querySelector("#dk-go");
      var on = g.cards.filter(function (c) { return picked[c.id]; }).length;
      if (f) { f.disabled = !on; f.textContent = "Attach " + on + " card" + (on === 1 ? "" : "s"); }
      var m = v.querySelector(".meta"); if (m) m.textContent = on + " of " + g.cards.length + " chosen";
    });
    v.addEventListener("click", function (e) {
      if (e.target === v || e.target.closest(".ch-lb-x")) return close();
      var gb = e.target.closest && e.target.closest("[data-g]");
      if (gb) { g = groups[+gb.dataset.g]; picked = {}; g.cards.slice(0, DECK_MAX).forEach(function (c) { picked[c.id] = true; }); step = 2; draw(); return; }
      if (e.target.closest("#dk-back")) { step = 1; g = null; draw(); return; }
      if (e.target.closest("#dk-go")) {
        var cards = g.cards.filter(function (c) { return picked[c.id]; }).slice(0, DECK_MAX).map(function (c) {
          return { f: String(c.f).slice(0, DF), b: String(c.b).slice(0, DB_), x: String(c.x || "").slice(0, DB_) };
        });
        if (!cards.length) return;
        var bad = cards.some(function (c) { return hasLink(c.f) || hasLink(c.b) || hasLink(c.x); });
        if (bad) { toast("Cards with web addresses in them cannot be shared."); return; }
        close(); onPick({ lid: g.lid, ti: String(g.title).slice(0, 90), c: cards });
      }
    });
    (v.querySelector("[data-g]") || v.querySelector(".ch-lb-x")).focus();
  }

  function lightbox(src, from) {
    var d = document.createElement("div"); d.className = "ch-lb"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", "Picture");
    d.innerHTML = '<button type="button" class="ch-lb-x" aria-label="Close">&times;</button><img alt="Picture sent in the chat">';
    d.querySelector("img").src = src; document.body.appendChild(d);
    var close = function () { d.remove(); document.removeEventListener("keydown", key); if (from) from.focus(); };
    var key = function (e) { if (e.key === "Escape") close(); };
    d.onclick = function (e) { if (e.target === d || e.target.closest(".ch-lb-x")) close(); };
    document.addEventListener("keydown", key); d.querySelector(".ch-lb-x").focus();
  }

  /* ---------- reports: anyone can flag a message; only the moderator reads them ---------- */
  function report(path, m) {
    if (!confirm("Report this message to the moderator?")) return;
    ready().then(function () {
      var now = fb.database.ServerValue.TIMESTAMP, up = {};
      up["reports/" + db.ref("reports").push().key] = { by: uid, at: path, n: String(m.n || "").slice(0, 24), x: gist(m.x).slice(0, 200), t: now };
      up["lastRep/" + uid] = now;   /* the rules allow one report every 30 seconds */
      return db.ref().update(up);
    }).then(function () { toast("Reported. Thank you, the moderator will look at it."); }, function () { alert("Could not send the report. Wait a minute and try again."); });
  }

  /* ---------- a list of messages (a room, or a thread), live ----------
     o: { base: database path of the messages, list, keep, onCount(n) } */
  function stream(o) {
    var list = o.list, msgs = {}, kids = {}, first = true, born = Date.now(), pics = watchPics(list), wrap = list.parentNode;
    var newBtn = document.createElement("button"); newBtn.type = "button"; newBtn.className = "ch-new"; newBtn.hidden = true; newBtn.textContent = "New messages ↓";
    wrap.insertBefore(newBtn, list.nextSibling);
    newBtn.onclick = function () { list.scrollTop = list.scrollHeight; newBtn.hidden = true; };
    list.addEventListener("scroll", function () { if (list.scrollHeight - list.scrollTop - list.clientHeight < 80) newBtn.hidden = true; });
    function parentHTML(k) { var p = msgs[k]; return p ? '<span class="cp-n">' + esc(p.n || "?") + '</span><span class="cp-x">' + esc(gist(p.x)) + "</span>" : '<span class="cp-n">Earlier message</span><span class="cp-x">Tap to find it</span>'; }
    function li(k) { return list.querySelector('li[data-k="' + cssq(k) + '"]'); }
    function counts(k) {
      var el = li(k); if (!el) return;
      var n = (kids[k] || []).length, b = el.querySelector(".cm-rc"); if (!b) return;
      b.hidden = !n; b.textContent = n === 1 ? "1 reply" : n + " replies";
    }
    function flash(el) { el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" }); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
    /* a reply whose message is older than what is loaded: fetch just that one */
    function fetchParent(k) {
      db.ref(o.base + "/" + k).once("value").then(function (s) {
        var v = s.val(); if (!v) { list.querySelectorAll('.cm-par[data-to="' + cssq(k) + '"]').forEach(function (b) { b.innerHTML = '<span class="cp-n">Deleted message</span>'; b.disabled = true; }); return; }
        msgs[k] = msgs[k] || { n: v.n, x: v.x, old: true };
        list.querySelectorAll('.cm-par[data-to="' + cssq(k) + '"]').forEach(function (b) { b.innerHTML = parentHTML(k); });
      }).catch(function () {});
    }
    var added = function (s) {
      var m = s.val() || {}, k = s.key, near = list.scrollHeight - list.scrollTop - list.clientHeight < 80;
      var empty = list.querySelector(".ch-empty"); if (empty) empty.remove();
      msgs[k] = { n: m.n, x: m.x, u: m.u };
      /* in time order: after a deletion, the next-older message comes back into the last KEEP and belongs at the top */
      var t = m.t || 0, after = null;
      for (var c = list.lastElementChild; c; c = c.previousElementSibling) { if (+c.dataset.t <= t) break; after = c; }
      var tmp = document.createElement("ul"); tmp.innerHTML = msgHTML(m, k, parentHTML); var el = tmp.firstChild; el.dataset.t = t;
      list.insertBefore(el, after);
      var P = parse(m.x);
      if (P.r) { (kids[P.r] = kids[P.r] || []).push(k); counts(P.r); if (!msgs[P.r]) fetchParent(P.r); }
      list.querySelectorAll('.cm-par[data-to="' + cssq(k) + '"]').forEach(function (b) { b.innerHTML = parentHTML(k); });
      counts(k); pics(el);
      var opening = first || Date.now() - born < 2000;   /* the messages already there arrive one by one at first */
      if (!after && (o.top && opening ? false : near || first || m.u === uid)) list.scrollTop = list.scrollHeight;   /* a thread opens on its first note */
      else if (!after && !opening) newBtn.hidden = false;   /* someone is reading older messages: don't pull them down */
      if (o.onCount) o.onCount(Object.keys(msgs).length);
    };
    /* deleted (by the moderator, its author, or in the Firebase console): gone from every open chat at once */
    var gone = function (s) {
      var el = li(s.key); if (el) el.remove();
      var P = parse((msgs[s.key] || {}).x); delete msgs[s.key];
      if (P.r && kids[P.r]) { kids[P.r] = kids[P.r].filter(function (x) { return x !== s.key; }); counts(P.r); }
      if (!list.children.length) list.innerHTML = '<li class="ch-empty">No messages yet. Say hello!</li>';
    };
    var ref = db.ref(o.base).orderByChild("t").limitToLast(o.keep || KEEP);
    list.innerHTML = "";
    ref.on("child_added", added); ref.on("child_removed", gone);
    offs.push(function () { ref.off("child_added", added); ref.off("child_removed", gone); newBtn.remove(); });
    ref.once("value").then(function (s) { first = false; if (!s.numChildren() && !list.children.length) list.innerHTML = '<li class="ch-empty">' + (o.empty || "No messages yet. Say hello!") + "</li>"; list.scrollTop = o.top ? 0 : list.scrollHeight; });
    list.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target : null; if (!t) return;
      var el = t.closest(".cm"); if (!el) return; var k = el.dataset.k, m = msgs[k] || {};
      if (t.closest(".cm-del") && isMod()) {
        if (!confirm("Delete this message for everyone?")) return;
        var up = {}; up[o.base + "/" + k] = null; if (el.dataset.p) up["pics/" + el.dataset.p] = null; if (el.dataset.d) up["decks/" + el.dataset.d] = null;
        db.ref().update(up).catch(function () { db.ref(o.base + "/" + k).remove().catch(function () { alert("Could not delete: this account is not allowed to."); }); });
        return;
      }
      var par = t.closest(".cm-par");
      if (par) { var p = li(par.dataset.to); if (p) flash(p); else toast("That message is older than the ones shown here."); return; }
      if (t.closest(".cm-rc")) { var r = (kids[k] || [])[0], re = r && li(r); if (re) flash(re); return; }
      if (t.closest(".cm-rep") && o.onReply) { o.onReply(k, m); return; }
      if (t.closest(".cm-rpt")) { report(o.base + "/" + k, m); return; }
      var dk = t.closest(".cm-deck"); if (dk) { deckOpen(dk); return; }
      var pic = t.closest(".cm-pic"); if (pic) { var img = pic.querySelector("img"); if (img) lightbox(img.src, pic); }
    });
    return { msgs: msgs };
  }

  /* ---------- the message box under a stream ----------
     o: { form, base, room, label, extra(up, now), sent(), askQ: true for "I'm confused" questions } */
  function composer(o) {
    var form = o.form, ta = form.querySelector("textarea"), err = form.querySelector(".ch-err"), att = form.querySelector(".ch-att"), btn = form.querySelector("[type=submit]");
    var DRAFT = "sina:chatDraft:" + o.base, reply = null, pic = null, deck = null, lastSend = 0;
    try { ta.value = sessionStorage.getItem(DRAFT) || ""; } catch (e) {}
    function grow() { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 140) + "px"; }
    ta.addEventListener("input", function () { grow(); try { sessionStorage.setItem(DRAFT, ta.value); } catch (e) {} });
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit")); } });
    if (ta.value) setTimeout(grow, 0);
    /* what sits above the box: the message being answered, a question from "I'm confused", a picture */
    function show() {
      var pq = o.askQ ? pending() : null, h = "";
      if (pq && !findQ(pq.l, pq.k)) pq = null;
      if (reply) h += '<div class="ch-chip"><span class="cp-k">Replying to ' + esc(reply.n || "?") + '</span><span class="cp-x">' + esc(gist(reply.x)) + '</span><button type="button" class="ch-att-x" data-x="r" aria-label="Cancel the reply">&times;</button></div>';
      if (pq) h += '<div class="ch-chip q">' + qCard(pq.l, pq.k, "div") + '<button type="button" class="ch-att-x" data-x="q" aria-label="Remove the question">&times;</button></div>';
      if (deck) h += '<div class="ch-chip dk"><span class="cp-k">' + deck.c.length + ' flashcard' + (deck.c.length === 1 ? "" : "s") + '</span><span class="cp-x">' + esc(deck.ti) + '</span><button type="button" class="ch-att-see" data-see="d">See them</button><button type="button" class="ch-att-x" data-x="d" aria-label="Remove the cards">&times;</button></div>';
      if (pic) h += '<div class="ch-chip pic"><img alt="Picture to send" src="' + pic.d + '"><span class="cp-x">Picture, ' + Math.round(pic.d.length * 0.75 / 1024) + ' KB</span><button type="button" class="ch-att-x" data-x="p" aria-label="Remove the picture">&times;</button></div>';
      att.innerHTML = h; att.hidden = !h;
      ta.placeholder = reply ? "Reply to " + (reply.n || "?") : pq ? "What confuses you about it?" : pic || deck ? "Add a note (optional)" : "Message " + o.label;
    }
    att.onclick = function (e) {
      var see = e.target.closest && e.target.closest(".ch-att-see");
      if (see) { if (deck) deckSheet(deck, { preview: true, onRemove: function () { deck = null; show(); ta.focus(); } }); return; }
      var x = e.target.closest && e.target.closest(".ch-att-x"); if (!x) return;
      if (x.dataset.x === "r") reply = null; else if (x.dataset.x === "q") setPending(null); else if (x.dataset.x === "d") deck = null; else pic = null;
      show(); ta.focus();
    };
    show();
    var pb = form.querySelector(".ch-pic-btn"), pf = form.querySelector(".ch-file");
    if (pb) pb.onclick = function () {
      if (!hasAcct()) { err.textContent = "Pictures are for students logged in to a Sina account."; return; }
      pf.click();
    };
    function take(f) {
      if (!f) return;
      if (!hasAcct()) { err.textContent = "Pictures are for students logged in to a Sina account."; return; }
      err.textContent = ""; if (pb) pb.disabled = true;
      shrink(f).then(function (p) { pic = p; show(); ta.focus(); }, function (e2) { err.textContent = e2.message; }).then(function () { if (pb) pb.disabled = false; });
    }
    if (pf) pf.onchange = function () { var f = pf.files && pf.files[0]; pf.value = ""; take(f); };
    var dbtn = form.querySelector(".ch-deck-btn");
    if (dbtn) dbtn.onclick = function () {
      if (!hasAcct()) { err.textContent = "Sharing cards is for students logged in to a Sina account."; return; }
      err.textContent = "";
      deckPicker(function (d) { deck = d; show(); ta.focus(); });
    };
    /* a picture can also be pasted into the box or dropped on it */
    if (pb) picIn(form, ta, take);
    form.onsubmit = function (e) {
      e.preventDefault(); err.textContent = "";
      var text = ta.value.trim(), pq = o.askQ ? pending() : null;
      if (pq && !findQ(pq.l, pq.k)) pq = null;
      if (!text && !pq && !pic && !deck) return;
      if (Date.now() - lastSend < 3000) { err.textContent = "Wait a few seconds between messages."; return; }
      if (hasLink(text) && !isMod() && !/^tposts\//.test(o.base)) { err.textContent = "Links can’t be posted in the chat. Name the lecture, page or resource instead."; return; }
      if (o.room && myRooms().indexOf(o.room) < 0) { err.textContent = "Log in to your Sina account to write here."; return; }
      if (pic && !hasAcct()) { err.textContent = "Pictures are for students logged in to a Sina account."; return; }
      if (deck && !hasAcct()) { err.textContent = "Sharing cards is for students logged in to a Sina account."; return; }
      btn.disabled = true;
      var sending = pic, sendDeck = deck;
      ready().then(function () {
        var now = fb.database.ServerValue.TIMESTAMP, key = db.ref(o.base).push().key, up = {}, picId = sending ? db.ref("pics").push().key : "";
        var dkId = sendDeck ? db.ref("decks").push().key : "";
        var tags = (reply ? "⟦r:" + reply.k + "⟧ " : "") + (pq ? "⟦q:" + pq.l + ":" + pq.k + "⟧ " : "") + (picId ? "⟦p:" + picId + "⟧ " : "") + (dkId ? "⟦d:" + dkId + "⟧ " : "");
        up[o.base + "/" + key] = { u: uid, n: myName(), x: tags + text.slice(0, MAX - tags.length), t: now, a: hasAcct() };
        up["lastPost/" + uid] = now;   /* the database rules use this to refuse floods */
        if (picId) { up["pics/" + picId] = { u: uid, d: sending.d, w: sending.w, h: sending.h, t: now }; up["lastPic/" + uid] = now; }
        if (dkId) up["decks/" + dkId] = { u: uid, n: myName(), ti: sendDeck.ti, lid: sendDeck.lid, c: sendDeck.c, t: now };
        if (o.extra) o.extra(up, now);
        return db.ref().update(up);
      }).then(function () {
        lastSend = Date.now(); if (pq) setPending(null); reply = null; pic = null; deck = null; show();
        ta.value = ""; grow(); try { sessionStorage.removeItem(DRAFT); } catch (e2) {}
        ta.focus(); var nm = document.getElementById("ch-name"); if (nm) nm.textContent = myName();
        if (o.sent) o.sent();
      }, function () {
        /* nothing was written: the text, reply and picture stay, so Send again retries the same message */
        err.textContent = sending ? "Not sent. Pictures need about 15 seconds between them, so try again shortly."
          : sendDeck ? "Not sent. The cards stay attached, so try Send again in a moment."
          : "Not sent. Wait a few seconds and try again.";
      }).then(function () { btn.disabled = false; });
    };
    return { reply: function (k, m) { reply = { k: k, n: m.n, x: m.x }; show(); ta.focus(); } };
  }
  function formHTML(label, room, decks) {
    var pics = plus();
    return '<form class="ch-form" id="ch-form"><div class="ch-me">Posting as <b id="ch-name">' + esc(myName()) + '</b> <button type="button" class="linkbtn" id="ch-rename">change</button></div>' +
      '<div class="ch-att" hidden></div>' +
      '<div class="ch-row">' + (pics ? '<button type="button" class="ch-pic-btn" aria-label="Add a picture" title="' + (hasAcct() ? "Add a picture" : "Pictures: Sina accounts only") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l1.6-2.2h6.8L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.4" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button><input type="file" class="ch-file" accept="image/*" hidden>' : "") +
      (decks && pics ? '<button type="button" class="ch-deck-btn" aria-label="Share flashcards" title="' + (hasAcct() ? "Share your flashcards" : "Sharing cards: Sina accounts only") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4h11a2 2 0 0 1 2 2v10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>' : "") +
      '<textarea rows="1" maxlength="' + MAX + '" placeholder="Message ' + esc(label) + '" aria-label="Message"></textarea><button class="btn primary" type="submit" id="ch-send">Send</button></div>' +
      '<p class="ch-rules">Please keep it respectful and kind!' + (pics ? " Pictures are for Sina accounts only, and the moderator can remove any of them." : "") + (decks && pics ? " Cards you share can be added by anyone reading the thread." : "") + '</p><p class="ch-err" role="alert"></p></form>';
  }

  /* ---------- threads: one topic per thread, for example what a teacher said about the midterm ---------- */
  function lecOptions() {
    var A = window.SinaApp || {}, seen = {}, h = '<option value="" disabled selected>Choose a lecture</option><option value="-">Not about one lecture</option>';
    var add = function (label, items) {
      /* midterms list lecture ids, subjects list {id, title} */
      items = items.map(function (it) { return typeof it === "string" ? { id: it, title: A.lectureTitle ? A.lectureTitle(it) : it } : it; });
      var o = items.filter(function (it) { return it.id && !seen[it.id]; }).map(function (it) { seen[it.id] = 1; return '<option value="' + esc(it.id) + '">' + esc(String(it.title || it.id).split(":")[0]) + "</option>"; }).join("");
      if (o) h += '<optgroup label="' + esc(label) + '">' + o + "</optgroup>";
    };
    try { (A.midterms ? A.midterms() : []).forEach(function (m) { var it = []; (m.groups || []).forEach(function (g) { it = it.concat(g.items || []); }); add("Midterm: " + (m.title || m.name || ""), it); }); } catch (e) {}
    try { (A.subjects ? A.subjects() : []).forEach(function (s) { var it = []; (s.groups || []).forEach(function (g) { it = it.concat(g.items || []); }); add(s.name || s.id, it); }); } catch (e) {}
    return h;
  }
  /* "Left heart failure · Pr. Anh Tuan Dinh Xuan" from the lecture's source file */
  /* what a thread is: a teacher's words, a question, or notes (older threads have none) */
  var KINDS = { t: "Teacher’s words", q: "Question", n: "Notes" };
  function kindTag(k) { return KINDS[k] ? '<span class="th-kind k-' + k + '">' + KINDS[k] + "</span>" : ""; }
  function lecTag(lid, link) {
    var S = window.SINA || {}, L = S.lectures && S.lectures[lid]; if (!lid) return "";
    var title = window.SinaApp && SinaApp.lectureTitle ? SinaApp.lectureTitle(lid) : (L && L.title) || lid;
    var pr = L && /[(,]\s*((?:Pr|Dr|Prof)\.?\s[^,()]+)/.exec(L.sourceFile || "");   /* "(Pr. X, …)" or "(Course, Pr X)" */
    var t = esc(String(title).split(":")[0]) + (pr ? " · " + esc(pr[1]) : "");
    return link && L ? '<a class="th-lec" href="#/lecture/' + esc(lid) + '">' + t + "</a>" : '<span class="th-lec">' + t + "</span>";
  }
  function threadsView(setView, room, head, tabs, opt) {
    setView(head + tabs + '<div class="th-top"><p class="meta">Notes and questions by topic. Important ones can be pinned. You need a Sina account to send pictures. Note: these are students’ words, not an official statement. <button type="button" class="linkbtn" id="th-help">How threads work</button></p><button type="button" class="btn primary sm" id="th-new">New thread</button></div>' +
      '<div id="th-form-box"></div><div class="th-filter" id="th-filter"></div><ul class="th-list" id="th-list"><li class="ch-empty">Loading threads…</li></ul></div>', "Threads");
    var list = document.getElementById("th-list"), filt = document.getElementById("th-filter"), box = document.getElementById("th-form-box"), all = {}, pick = "";
    function draw() {
      var ids = Object.keys(all).filter(function (id) { return !pick || all[id].l === pick; }).sort(function (a, b) { return (all[b].pin ? 1 : 0) - (all[a].pin ? 1 : 0) || (all[b].lt || 0) - (all[a].lt || 0); });
      list.innerHTML = ids.length ? ids.map(function (id) {
        var t = all[id], c = +t.c || 0;
        return '<li><a class="th-row' + (t.pin ? " pin" : "") + '" href="#/chat/' + room + "/t/" + esc(id) + '">' + (t.pin || KINDS[t.k] ? '<span class="th-tags">' + (t.pin ? '<span class="th-pin">Pinned</span>' : "") + kindTag(t.k) + "</span>" : "") + '<span class="th-ti">' + esc(t.ti) + '</span><span class="th-meta">' + (t.l ? lecTag(t.l) + " · " : "") + (c === 1 ? "1 post" : c + " posts") + " · " + esc(t.n || "?") + " · " + ago(t.lt || t.t || Date.now()) + "</span></a></li>";
      }).join("") : '<li class="ch-empty">' + (pick ? "No threads on this lecture yet." : "No threads yet. Start one: what did the teacher say about the midterm?") + "</li>";
      var lecs = {}; Object.keys(all).forEach(function (id) { if (all[id].l) lecs[all[id].l] = 1; });
      filt.innerHTML = Object.keys(lecs).length ? '<label for="th-pick">Lecture</label><select id="th-pick"><option value="">All lectures</option>' + Object.keys(lecs).map(function (l) { return '<option value="' + esc(l) + '"' + (l === pick ? " selected" : "") + ">" + esc(String(window.SinaApp ? SinaApp.lectureTitle(l) : l).split(":")[0]) + "</option>"; }).join("") + "</select>" : "";
      var sel = document.getElementById("th-pick"); if (sel) sel.onchange = function () { pick = sel.value; draw(); };
    }
    document.getElementById("th-new").onclick = function () {
      if (box.firstChild) { box.innerHTML = ""; return; }
      box.innerHTML = '<form class="ch-pick th-form" id="th-form"><h2>New thread</h2>' +
        '<label for="th-ti">Title</label><input id="th-ti" maxlength="90" required placeholder="e.g. Pr. Dinh Xuan: what to know for the midterm">' +
        '<label for="th-k">Type</label><select id="th-k"><option value="q">Question</option><option value="t">Teacher’s words</option><option value="n">Notes</option></select>' +
        '<label for="th-l">Lecture</label><select id="th-l" required>' + lecOptions() + "</select><p class=\"th-hint\">Threads tagged with a lecture also show on that midterm's page.</p>" +
        '<label for="th-x">First note</label><textarea id="th-x" rows="4" maxlength="480" required placeholder="What did the teacher say? Be precise, and say when (lecture, revision session…)."></textarea>' +
        '<div class="th-pic"><div class="ch-att" id="th-att" hidden></div><button type="button" class="btn sm" id="th-pb">Add a picture</button><input type="file" id="th-pf" accept="image/*" hidden><span class="th-hint">Or paste or drop one into the note.</span></div>' +
        '<div class="row"><button class="btn primary" type="submit">Start thread</button><button type="button" class="btn" id="th-cancel">Cancel</button></div><p class="ch-err" id="th-err" role="alert"></p></form>';
      document.getElementById("th-ti").focus();
      document.getElementById("th-cancel").onclick = function () { box.innerHTML = ""; };
      var tpic = null, tatt = document.getElementById("th-att"), tpb = document.getElementById("th-pb"), tpf = document.getElementById("th-pf"), terr = document.getElementById("th-err");
      function tshow() {
        tatt.innerHTML = tpic ? '<div class="ch-chip pic"><img alt="Picture to add" src="' + tpic.d + '"><span class="cp-x">Picture, ' + Math.round(tpic.d.length * 0.75 / 1024) + ' KB</span><button type="button" class="ch-att-x" aria-label="Remove the picture">&times;</button></div>' : "";
        tatt.hidden = !tpic; tpb.textContent = tpic ? "Change the picture" : "Add a picture";
      }
      tatt.onclick = function (e) { if (e.target.closest && e.target.closest(".ch-att-x")) { tpic = null; tshow(); } };
      function ttake(f) {
        if (!f) return;
        if (!hasAcct()) { terr.textContent = "Pictures are for students logged in to a Sina account."; return; }
        terr.textContent = ""; tpb.disabled = true;
        shrink(f).then(function (p) { tpic = p; tshow(); }, function (e2) { terr.textContent = e2.message; }).then(function () { tpb.disabled = false; });
      }
      tpb.onclick = function () { if (!hasAcct()) { terr.textContent = "Pictures are for students logged in to a Sina account."; return; } tpf.click(); };
      tpf.onchange = function () { var f = tpf.files && tpf.files[0]; tpf.value = ""; ttake(f); };
      picIn(document.getElementById("th-form"), document.getElementById("th-x"), ttake);
      document.getElementById("th-form").onsubmit = function (e) {
        e.preventDefault();
        var ti = document.getElementById("th-ti").value.replace(/\s+/g, " ").trim(), x = document.getElementById("th-x").value.trim(), l = document.getElementById("th-l").value, er = document.getElementById("th-err"), b = e.target.querySelector("[type=submit]");
        if (ti.length < 3) { er.textContent = "Give the thread a title (3 characters at least)."; return; }
        if (hasLink(ti) && !isMod()) { er.textContent = "Links can’t go in the title. Put them in the note."; return; }
        if (!l) { er.textContent = "Choose a lecture, or \u201cNot about one lecture\u201d."; return; }
        if (l === "-") l = "";
        if (!x) { er.textContent = "Write the first note."; return; }
        if (myRooms().indexOf(room) < 0) { er.textContent = "Log in to your Sina account to write here."; return; }
        b.disabled = true; er.textContent = "";
        ready().then(function () {
          var now = fb.database.ServerValue.TIMESTAMP, tid = db.ref("threads/" + room).push().key, pk = db.ref("tposts/" + room + "/" + tid).push().key, up = {};
          var t = { u: uid, n: myName(), ti: ti, t: now, lt: now, c: 1, k: document.getElementById("th-k").value }; if (l) t.l = l;
          var picId = tpic ? db.ref("pics").push().key : "", tag = picId ? "\u27e6p:" + picId + "\u27e7 " : "";
          up["threads/" + room + "/" + tid] = t;
          up["tposts/" + room + "/" + tid + "/" + pk] = { u: uid, n: myName(), x: tag + x.slice(0, MAX - tag.length), t: now, a: hasAcct() };
          if (picId) { up["pics/" + picId] = { u: uid, d: tpic.d, w: tpic.w, h: tpic.h, t: now }; up["lastPic/" + uid] = now; }
          up["lastPost/" + uid] = now;
          return db.ref().update(up).then(function () { return tid; });
        }).then(function (tid) { location.hash = "#/chat/" + room + "/t/" + tid; }, function () { er.textContent = tpic ? "Could not start the thread. Pictures need about 15 seconds between them, so try again shortly." : "Could not start the thread. Wait a few seconds and try again."; b.disabled = false; });
      };
    };
    document.getElementById("th-help").onclick = function () { threadsTour(true); };
    if (!(opt && opt.open)) threadsTour(false);
    /* #/chat/y2/threads/new/<lecture>: "Ask" from the midterm page. Threads already there come first, filtered to that lecture,
       so nobody asks again what was answered; the form opens straight away only when there is nothing to read */
    function openForm() { if (!box.firstChild) document.getElementById("th-new").click(); var ls = document.getElementById("th-l"); if (ls && opt && opt.l) ls.value = opt.l; }
    var asked = !!(opt && opt.open);
    function firstLoad() {
      asked = false;
      var same = Object.keys(all).filter(function (id) { return !opt.l || all[id].l === opt.l; });
      if (!same.length) { openForm(); return; }
      pick = opt.l || ""; draw();
      var lname = opt.l ? String(window.SinaApp ? SinaApp.lectureTitle(opt.l) : opt.l).split(":")[0] : "";
      box.innerHTML = '<div class="th-first" role="status"><p><b>' + (same.length === 1 ? "1 thread" : same.length + " threads") + (lname ? " on " + esc(lname) : "") + "</b> already. Check them first: your question may be answered.</p><div class=\"row\"><button type=\"button\" class=\"btn primary\" id=\"th-go\">Start a new thread</button>" + (pick ? '<button type="button" class="btn" id="th-allq">See all threads</button>' : "") + "</div></div>";
      document.getElementById("th-go").onclick = function () { box.innerHTML = ""; openForm(); };
      var aq = document.getElementById("th-allq"); if (aq) aq.onclick = function () { pick = ""; box.innerHTML = ""; draw(); };
    }
    ready().then(function () {
      var ref = db.ref("threads/" + room), fn = function (s) { all = s.val() || {}; draw(); if (asked) firstLoad(); };
      ref.on("value", fn, function () { list.innerHTML = '<li class="ch-empty">Threads are not switched on yet.</li>'; });
      offs.push(function () { ref.off("value", fn); });
    }).catch(function (e) { list.innerHTML = '<li class="ch-empty">' + esc(why(e)) + '</li>'; });
  }
  /* a three-step tour of threads, once per device (js/tour.js runs it); "How threads work" replays it */
  var TT = "sina:threadsTour";
  function threadsTour(force) {
    if (!window.SinaTour || !SinaTour.run || (!force && SinaTour.seen(TT))) return;
    setTimeout(function () {
      if (!document.getElementById("th-new")) return;
      SinaTour.run([
        { el: "#th-new", t: "Threads", b: "<p>One topic per thread: what a teacher said about the midterm, a slide you didn't get, a past-paper question.</p><p>Tap <b>New thread</b>, give it a clear title and tag the lecture, so classmates can find it.</p>" },
        { el: "#th-list", t: "Find what matters", b: "<p><b>Pinned</b> threads are chosen by the moderator and stay on top; the rest are sorted by latest activity. Once threads have lecture tags, you can filter by lecture.</p><p>The <b>midterm page</b> also shows the threads on that exam's lectures.</p>" },
        { el: ".ch-sub", t: "Inside a thread", b: "<ul><li><b>Reply</b> under a note answers that note, with a quote of it.</li><li>The <b>camera</b> button adds a picture of a slide or your notes. You can also paste or drop one in (Sina accounts).</li><li><b>Report</b> anything wrong or unkind.</li></ul><p>Threads are students' notes, not official answers: check them against the lecture.</p>" }
      ], TT);
    }, force ? 50 : 700);
  }

  function threadView(setView, room, tid, head, tabs) {
    setView(head + tabs + '<p class="crumbs th-back"><a href="#/chat/' + room + '/threads">All threads</a></p><div id="th-head"><h2 class="th-h">Loading…</h2></div>' +
      '<div class="ch-wrap"><ul class="ch-list th-posts" id="ch-list" aria-live="polite"><li class="ch-empty">Loading…</li></ul></div>' + formHTML("this thread", null, true) + "</div>", "Thread");
    var hd = document.getElementById("th-head"), base = "tposts/" + room + "/" + tid, form = document.getElementById("ch-form");
    form.hidden = true;
    var rn = document.getElementById("ch-rename"); if (rn) rn.onclick = function () { renaming = true; window.dispatchEvent(new Event("hashchange")); };
    ready().then(function () {
      var tref = db.ref("threads/" + room + "/" + tid), drawn = false;
      var fn = function (s) {
        var t = s.val();
        if (!t) { hd.innerHTML = '<h2 class="th-h">This thread was removed.</h2>'; form.hidden = true; return; }
        hd.innerHTML = (t.pin || KINDS[t.k] ? '<p class="th-tags">' + (t.pin ? '<span class="th-pin">Pinned</span>' : "") + kindTag(t.k) + "</p>" : "") + '<h2 class="th-h">' + esc(t.ti) + '</h2><p class="meta">' + (t.l ? lecTag(t.l, true) + " · " : "") + "Started by " + esc(t.n || "?") + " · " + ago(t.t || Date.now()) + "</p>" +
          (isMod() ? '<p class="row"><button type="button" class="btn sm" id="th-pin">' + (t.pin ? "Unpin" : "Pin") + '</button><button type="button" class="btn sm" id="th-del">Delete thread</button></p>' : "");
        if (!t.l && (t.u === uid || isMod())) {
          hd.insertAdjacentHTML("beforeend", '<form class="th-addl" id="th-addl"><label for="th-al">This thread has no lecture, so it doesn\u2019t show on a midterm page.</label><div class="ch-row"><select id="th-al" required>' + lecOptions() + '</select><button class="btn sm" type="submit">Add lecture</button></div><p class="ch-err" role="alert"></p></form>');
          document.getElementById("th-addl").onsubmit = function (e) {
            e.preventDefault(); var v = document.getElementById("th-al").value, er = e.target.querySelector(".ch-err");
            if (!v || v === "-") { er.textContent = "Choose a lecture."; return; }
            tref.child("l").set(v).catch(function () { er.textContent = "Could not save. The database rules need the update in community/chat-rules.json."; });
          };
        }
        if (isMod()) {
          document.getElementById("th-pin").onclick = function () { tref.child("pin").set(t.pin ? null : true).catch(function () { alert("Could not change the pin."); }); };
          document.getElementById("th-del").onclick = function () {
            if (!confirm("Delete this thread and all its posts for everyone?")) return;
            var up = {}; up["threads/" + room + "/" + tid] = null; up[base] = null;
            db.ref().update(up).then(function () { location.hash = "#/chat/" + room + "/threads"; }, function () { alert("Could not delete the thread."); });
          };
        }
        if (drawn) return; drawn = true; form.hidden = false;
        var S, C = composer({ form: form, base: base, room: room, label: "this thread",
          extra: function (up, now) { up["threads/" + room + "/" + tid + "/lt"] = now; up["threads/" + room + "/" + tid + "/c"] = fb.database.ServerValue.increment(1); } });
        S = stream({ base: base, list: document.getElementById("ch-list"), keep: TKEEP, top: true, empty: "No posts yet.", onReply: C.reply });
      };
      tref.on("value", fn, function () { hd.innerHTML = '<h2 class="th-h">Threads are not switched on yet.</h2>'; });
      offs.push(function () { tref.off("value", fn); });
    }).catch(function (e) { hd.innerHTML = '<h2 class="th-h">' + esc(why(e)) + '</h2>'; });
  }

  /* #/chat/mod: sign in with the moderator email and password created in the Firebase console */
  function modView(setView) {
    var head = '<div class="wrap narrow chat"><p class="crumbs"><a href="#/">Home</a> / <a href="#/chat">Chat</a> / Moderator</p><h1>Moderator</h1>';
    if (!FIREBASE) { setView(head + "<p>The chat is not set up.</p></div>", "Moderator"); return; }
    setView(head + '<p class="meta">Loading…</p></div>', "Moderator");
    ready().then(function () {
      if (isMod()) {
        setView(head + '<p class="lede-s">Signed in as moderator: <strong>' + esc(modEmail()) + '</strong>. A &times; next to each message deletes it for everyone.</p>' +
          '<div class="row"><a class="btn primary" href="#/chat">Open the chat</a>' + (window.SinaLabs ? '<a class="btn" href="#/labs">New features</a>' : "") + '<button type="button" class="btn" id="mod-out">Sign out</button></div><p class="ch-err" id="mod-err" role="alert"></p>' +
          '<h2>Reports</h2><ul class="th-list" id="mod-rep"><li class="ch-empty">Loading…</li></ul></div>', "Moderator");
        document.getElementById("mod-out").onclick = function () { modSignOut().then(function () { modView(setView); }, function () { document.getElementById("mod-err").textContent = "Could not sign out. Try again."; }); };
        var rl = document.getElementById("mod-rep"), rref = db.ref("reports"), reps = {};
        var where = function (p) { var m = /^rooms\/(\w+)\/msgs\//.exec(p), t = /^tposts\/(\w+)\/([^\/]+)\//.exec(p); return m ? { href: "#/chat/" + m[1], label: ROOMS[m[1]] || m[1] } : t ? { href: "#/chat/" + t[1] + "/t/" + t[2], label: "Thread in " + (ROOMS[t[1]] || t[1]) } : { href: "#/chat", label: p }; };
        var fn = function (s) {
          reps = s.val() || {};
          var ids = Object.keys(reps).sort(function (a, b) { return (reps[b].t || 0) - (reps[a].t || 0); });
          rl.innerHTML = ids.length ? ids.map(function (id) {
            var r = reps[id], w = where(String(r.at || ""));
            return '<li class="th-row rep" data-id="' + esc(id) + '"><span class="th-ti">' + esc(r.n || "?") + ": " + esc(r.x || "") + '</span><span class="th-meta">' + esc(w.label) + " · " + ago(r.t || Date.now()) + '</span><span class="row"><a class="btn sm" href="' + w.href + '">Open</a><button type="button" class="btn sm" data-do="del">Delete message</button><button type="button" class="btn sm" data-do="ok">Dismiss</button></span></li>';
          }).join("") : '<li class="ch-empty">No reports.</li>';
        };
        rref.on("value", fn, function () { rl.innerHTML = '<li class="ch-empty">Reports are not switched on yet (database rules).</li>'; });
        offs.push(function () { rref.off("value", fn); });
        rl.onclick = function (e) {
          var b = e.target.closest && e.target.closest("[data-do]"); if (!b) return;
          var id = b.closest("[data-id]").dataset.id, r = reps[id] || {}, up = {}; up["reports/" + id] = null;
          if (b.dataset.do === "del") {
            if (!confirm("Delete the reported message for everyone?")) return;
            db.ref(r.at).once("value").then(function (s) { var p = parse((s.val() || {}).x).p; up[r.at] = null; if (p) up["pics/" + p] = null; return db.ref().update(up); }).catch(function () { alert("Could not delete it."); });
          } else db.ref().update(up).catch(function () {});
        };
        return;
      }
      var other = modEmail();
      setView(head + (other ? '<p class="ch-note">Signed in as ' + esc(other) + ", which is not on the moderator list.</p>" : "") +
        '<form class="ch-pick" id="mod-form"><h2>Moderator sign-in</h2><p class="meta">Only for the account set up in the Firebase console.</p>' +
        '<label class="sr-only" for="mod-email">Email</label><input id="mod-email" type="email" autocomplete="username" placeholder="Email" required>' +
        '<label class="sr-only" for="mod-pass">Password</label><input id="mod-pass" type="password" autocomplete="current-password" placeholder="Password" required>' +
        '<button class="btn primary" type="submit">Sign in</button><p class="ch-err" id="mod-err" role="alert"></p></form></div>', "Moderator");
      var f = document.getElementById("mod-form");
      f.onsubmit = function (e) {
        e.preventDefault();
        var b = f.querySelector("button"), err = document.getElementById("mod-err"); b.disabled = true; err.textContent = "";
        modSignIn(document.getElementById("mod-email").value.trim(), document.getElementById("mod-pass").value).then(function () {
          modView(setView);
        }, function () { err.textContent = "Wrong email or password."; b.disabled = false; });
      };
    }, function (e) { setView(head + "<p>" + esc(why(e)) + "</p></div>", "Moderator"); });
  }

  /* #/chat, #/chat/y2, #/chat/y2/threads, #/chat/y2/t/<thread id> */
  function view(setView, want, rest) {
    detach(); rest = rest || [];
    if (want === "mod") return modView(setView);
    var rooms = myRooms(), y = year(), a = acct();
    var room = want && rooms.indexOf(want) > -1 ? want : "global";
    var sub = plus() && rest[0] === "threads" ? "threads" : plus() && rest[0] === "t" && rest[1] ? "thread" : "msgs";
    var tabs = Object.keys(ROOMS).map(function (r) {
      var ok = rooms.indexOf(r) > -1;
      return ok ? '<a role="tab" class="ch-tab" href="#/chat' + (r === "global" && sub === "msgs" ? "" : "/" + r) + (sub === "msgs" ? "" : "/threads") + '" aria-selected="' + (r === room) + '">' + ROOMS[r] + '<span class="ch-c" data-c="' + r + '"></span></a>' : "";
    }).join("");
    var lockNote = "";
    if (!a) lockNote = '<p class="ch-note">Students with a Sina account can also talk in their year\'s room' + (plus() ? " and send pictures" : "") + '. <a href="#/account">Log in or create an account</a>.</p>';
    else if (!y) lockNote = '<p class="ch-note">Year rooms are open for 1st and 2nd year. Choose your year with the selector at the top left.</p>';
    var head = '<div class="wrap narrow chat"><p class="crumbs"><a href="#/">Home</a> / Chat</p><h1>Chat</h1>';
    if (!FIREBASE) { setView(head + '<p class="lede-s">The chat is not open yet. Check back soon.</p></div>', "Chat"); return; }
    if (want && want !== room) { location.replace("#/chat"); return; }
    /* first visit (or "change"): choose a chat name before entering */
    if (!myName() || renaming) {
      var was = myName(); renaming = false;
      setView(head + '<form class="ch-pick" id="ch-pick"><h2>Choose your chat name</h2>' +
        '<p class="meta">Others only see this name. To stay anonymous, don\'t use your real name or your account username.</p>' +
        '<label class="sr-only" for="ch-nick">Chat name</label><div class="ch-row"><input id="ch-nick" maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. NightOwl" value="' + esc(was) + '">' +
        '<button class="btn primary" type="submit">' + (was ? "Save" : "Enter the chat") + "</button></div>" +
        '<p class="ch-err" id="ch-perr" role="alert"></p>' + (was ? '<p><a href="' + esc(location.hash) + '" id="ch-cancel">Cancel</a></p>' : "") + "</form></div>", "Chat");
      var pf = document.getElementById("ch-pick"), ni = document.getElementById("ch-nick");
      ni.focus();
      var cancel = document.getElementById("ch-cancel"); if (cancel) cancel.onclick = function (e) { e.preventDefault(); view(setView, want, rest); };
      pf.onsubmit = function (e) {
        e.preventDefault();
        var c = checkName(ni.value);
        if (c.err) { document.getElementById("ch-perr").textContent = c.err; return; }
        put(NICK, c.name); setTimeout(hallWrite, 300); view(setView, want, rest);
      };
      return;
    }
    var top = '<p class="meta ch-online"><i class="on-dot" aria-hidden="true"></i> <span id="ch-online">Connecting…</span></p><div class="ch-tabs" role="tablist">' + tabs + "</div>" + lockNote +
      (plus() ? '<nav class="ch-sub" aria-label="Chat sections"><a href="#/chat/' + room + '"' + (sub === "msgs" ? ' aria-current="page"' : "") + '>Messages</a><a href="#/chat/' + room + '/threads"' + (sub !== "msgs" ? ' aria-current="page"' : "") + ">Threads</a></nav>" : "");
    function showCounts(c) {
      var el = document.getElementById("ch-online"); if (!el) return;
      el.textContent = !uid ? "" : (c.all || 1) + " online now" + (room !== "global" ? " · " + (c[room] || 0) + " in " + ROOMS[room] : "");
      Object.keys(ROOMS).forEach(function (r) { var s = document.querySelector('.ch-c[data-c="' + r + '"]'); if (s) s.textContent = r === "global" ? "" : " " + (c[r] || 0); });
    }
    if (sub === "threads") { threadsView(setView, room, head, top, { open: rest[1] === "new", l: rest[2] || "" }); countCbs.push(showCounts); showCounts(counts); return; }
    if (sub === "thread") { threadView(setView, room, rest[1], head, top); countCbs.push(showCounts); showCounts(counts); return; }

    var side = plus();
    setView((side ? head.replace("wrap narrow chat", "wrap chat chat-side") : head) + top + (side ? '<div class="ch-grid"><div class="ch-main">' : "") +
      '<div class="ch-wrap"><ul class="ch-list" id="ch-list" aria-live="polite" aria-label="Messages in ' + ROOMS[room] + '"><li class="ch-empty">Loading messages…</li></ul></div>' + formHTML(ROOMS[room], room) +
      (side ? '</div><details class="on-box" id="on-box"><summary>Who\'s online <span id="on-cnt"></span></summary><ul class="on-list" id="on-list"><li class="meta">Loading…</li></ul><div id="on-me"></div></details></div>' : "") + "</div>", "Chat");
    if (side) onlineList();
    countCbs.push(showCounts); showCounts(counts);
    var rn = document.getElementById("ch-rename");
    if (rn) rn.onclick = function () { renaming = true; view(setView, want, rest); };
    var base = "rooms/" + room + "/msgs";
    var C = composer({ form: document.getElementById("ch-form"), base: base, room: room, label: ROOMS[room], askQ: true });
    if (pending()) document.querySelector("#ch-form textarea").focus();
    ready().then(function () {
      var list = document.getElementById("ch-list"); if (!list || !document.body.contains(list)) return;
      stream({ base: base, list: list, onReply: C.reply });
    }).catch(function (e) { var list = document.getElementById("ch-list"); if (list) list.innerHTML = '<li class="ch-empty">' + esc(why(e)) + '</li>'; });
  }

  /* the list next to the messages; on a phone it folds above them */
  function onlineList() {
    var box = document.getElementById("on-box"), ul = document.getElementById("on-list"), cnt = document.getElementById("on-cnt"), meBox = document.getElementById("on-me");
    /* open beside the messages on a wide screen, also when the window is widened later */
    var mq = window.matchMedia ? matchMedia("(min-width: 60rem)") : null;
    if (mq) { if (mq.matches) box.open = true; var mqf = function (e) { if (e.matches && box.isConnected) box.open = true; }; if (mq.addEventListener) { mq.addEventListener("change", mqf); offs.push(function () { mq.removeEventListener("change", mqf); }); } }
    var data = {};
    function draw() {
      if (!ul.isConnected) return;
      var mine = hasAcct(), ids = Object.keys(data).filter(function (k) { return data[k] && data[k].n; });
      ids.sort(function (x, y) { return (x === uid ? -1 : y === uid ? 1 : 0) || ((data[y].d && mine ? 1 : 0) - (data[x].d && mine ? 1 : 0)) || String(data[x].n).localeCompare(String(data[y].n)); });
      var all = Math.max(counts.all || 1, ids.length), more = all - ids.length;
      cnt.textContent = "(" + all + ")";
      ul.innerHTML = ids.map(function (k) {
        var v = data[k], line = mine ? (v.s ? esc(v.s) + (v.d ? '<span class="on-d">' + esc(doingText(v.d)) + "</span>" : "") : v.d ? esc(doingText(v.d)) : "Online") : "Online";
        return '<li><button type="button" class="on-p' + (k === uid ? " me" : "") + '" data-u="' + esc(k) + '"' + (k === uid ? " disabled" : "") + '><i class="on-dot" aria-hidden="true"></i><span class="on-t"><span class="on-n2">' + esc(v.n) + (v.a ? ' <span class="cm-acc" title="Sina account">✓</span>' : "") + (k === uid ? " (you)" : "") + '</span><span class="on-s">' + line + "</span></span></button></li>";
      }).join("") + (more ? '<li class="on-more">' + more + " more browsing Sina</li>" : "") +
        (mine ? "" : '<li class="on-more">Log in to a Sina account to see what classmates are studying.</li>');
    }
    function drawMe() {
      var p = onlPref(), acc = hasAcct();
      meBox.innerHTML = '<details class="on-set"><summary>Your status</summary>' +
        (acc ? '<label class="sr-only" for="on-s-in">Status</label><input id="on-s-in" maxlength="40" placeholder="e.g. Revising heart failure" value="' + esc(p.s) + '">' +
          '<label class="fr-tg"><input type="checkbox" id="on-act"' + (p.act ? " checked" : "") + '> Show what I\'m studying</label>' : '<p class="meta">Statuses are for Sina accounts.</p>') +
        '<label class="fr-tg"><input type="checkbox" id="on-hide"' + (p.hide ? " checked" : "") + '> Hide me from this list</label><p class="meta">Only students with a Sina account see statuses and what people are studying.</p></details>';
      var si = document.getElementById("on-s-in"), ac = document.getElementById("on-act"), hi = document.getElementById("on-hide");
      function save() { var q = onlPref(); if (si) q.s = si.value; if (ac) q.act = ac.checked; q.hide = hi.checked; put(ONL, q); onlWrite(); }
      if (si) si.addEventListener("change", save); if (ac) ac.onchange = save; hi.onchange = save;
    }
    drawMe(); countCbs.push(draw);
    ready().then(function () {
      if (!ul.isConnected) return;
      onlWrite();
      var r = recent("onl"), raw = {}, fn = function (s) { raw = s.val() || {}; data = freshOnly(raw); draw(); }, age = setInterval(function () { data = freshOnly(raw); draw(); }, 6e4);
      offs.push(function () { clearInterval(age); });
      r.on("value", fn, function () { ul.innerHTML = '<li class="meta">The online list is not switched on yet.</li>'; });
      offs.push(function () { r.off("value", fn); });
    }).catch(function () {});
  }

  /* the midterm page: the year room's threads on that midterm's lectures, filters by type and by lecture,
     the thread counts on the lecture rows, and how many classmates are studying these lectures now */
  function midCard(el, lids) {
    if (!FIREBASE || !el || !plus()) { if (el) el.remove(); return; }
    var y = year(); if (!y || !ROOMS[y]) { el.remove(); return; }
    var acc = hasAcct(), all = {}, ids = [], kind = "", lec = "";
    el.innerHTML = '<section class="mt-card mt-talk" aria-labelledby="mt-talk-h"><h2 id="mt-talk-h">Student discussions <span class="mt-n"></span></h2><p class="meta">Peer notes. Check the exam scope with your course announcement.</p>' +
      (acc ? '<div class="mt-fil" role="group" aria-label="Show">' + [["", "All"], ["t", "Teacher’s words"], ["q", "Questions"], ["n", "Notes"]].map(function (f) { return '<button type="button" data-k="' + f[0] + '" aria-pressed="' + (f[0] === "") + '">' + f[1] + "</button>"; }).join("") + "</div>" +
        '<p class="mt-lecf" hidden>Lecture: <b></b> · <button type="button" class="linkbtn">all lectures</button></p>' : "") +
      '<div class="mt-list"><p class="meta">Loading…</p></div>' +
      '<div class="row">' + (acc ? '<a class="btn primary" href="#/chat/' + y + "/threads/new/" + (lids.length === 1 ? esc(lids[0]) : "") + '">+ Ask about a lecture</a><a class="btn mt-all" href="#/chat/' + y + '/threads">All threads</a>' : '<a class="btn primary" href="#/account">Log in to read and join</a>') + "</div>" +
      '<p class="mt-ppl" hidden></p></section>';
    var list = el.querySelector(".mt-list"), n = el.querySelector(".mt-n"), lf = el.querySelector(".mt-lecf");
    function draw() {
      var show = ids.filter(function (k) { return (!kind || all[k].k === kind) && (!lec || all[k].l === lec); });
      if (!acc) { list.innerHTML = '<p class="meta">' + (ids.length ? ids.length + " thread" + (ids.length === 1 ? "" : "s") + " from your year on these lectures. Threads are for students with a Sina account." : "No threads on these lectures yet.") + "</p>"; return; }
      list.innerHTML = show.length ? '<ul class="th-list">' + show.slice(0, 3).map(function (k) {
        var t = all[k], c = +t.c || 0;
        return '<li><a class="th-row' + (t.pin ? " pin" : "") + '" href="#/chat/' + y + "/t/" + esc(k) + '">' + (t.pin || KINDS[t.k] ? '<span class="th-tags">' + (t.pin ? '<span class="th-pin">Pinned</span>' : "") + kindTag(t.k) + "</span>" : "") +
          '<span class="th-ti">' + esc(t.ti) + '</span><span class="th-meta">' + (t.l ? lecTag(t.l) + " · " : "") + (c - 1 === 1 ? "1 reply" : Math.max(0, c - 1) + " replies") + " · " + ago(t.lt || t.t || Date.now()) + "</span></a></li>";
      }).join("") + "</ul>" : '<p class="mt-none">' + (ids.length ? "Nothing of this kind yet." : "No threads on these lectures yet. Ask the first question: what did the teacher say?") + "</p>";
      if (lf) { lf.hidden = !lec; if (lec) lf.querySelector("b").textContent = String(window.SinaApp ? SinaApp.lectureTitle(lec) : lec).split(":")[0]; }
      el.querySelectorAll(".mt-fil [data-k]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === kind)); });
      var va = el.querySelector(".mt-all"); if (va) va.textContent = ids.length ? "View all " + ids.length + (ids.length === 1 ? " thread" : " threads") : "All threads";
      document.querySelectorAll(".mt-chip[data-lec]").forEach(function (c) { var b = c.querySelector("button"); if (b) b.setAttribute("aria-pressed", String(c.dataset.lec === lec)); });
    }
    el.addEventListener("click", function (e) {
      var f = e.target.closest && e.target.closest(".mt-fil [data-k]"); if (f) { kind = f.dataset.k; draw(); return; }
      if (e.target.closest && e.target.closest(".mt-lecf button")) { lec = ""; draw(); }
    });
    /* the lecture rows: "2 threads" filters this card, "Ask" opens a new thread on that lecture */
    function chips() {
      document.querySelectorAll(".mt-chip[data-lec]").forEach(function (c) {
        var id = c.dataset.lec, k = ids.filter(function (x) { return all[x].l === id; }).length;
        c.innerHTML = !acc ? "" : k ? '<button type="button" class="mt-cb has" aria-pressed="false">' + (k === 1 ? "1 thread" : k + " threads") + "</button>" : '<a class="mt-cb" href="#/chat/' + y + "/threads/new/" + esc(id) + '">Ask</a>';
        var b = c.querySelector("button"); if (b) b.onclick = function () { lec = lec === id ? "" : id; draw(); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
      });
    }
    ready().then(function () { return db.ref("threads/" + y).once("value"); }).then(function (s) {
      all = s.val() || {};
      ids = Object.keys(all).filter(function (k) { return all[k] && lids.indexOf(all[k].l) > -1; })
        .sort(function (a, b) { return (all[b].pin ? 1 : 0) - (all[a].pin ? 1 : 0) || (all[b].lt || 0) - (all[a].lt || 0); });
      n.textContent = ids.length ? ids.length + (ids.length === 1 ? " thread" : " threads") : "";
      chips(); draw();
    }).catch(function () { list.innerHTML = '<p class="meta">Discussion is not switched on yet.</p>'; });
    /* who is studying these lectures right now: account holders only see it, as with the online list */
    if (acc) ready().then(function () { return recent("onl").once("value"); }).then(function (s) {
      var o = freshOnly(s.val() || {}), k = Object.keys(o).filter(function (u) { return u !== uid && o[u] && o[u].d && lids.indexOf(o[u].d.l) > -1; }).length, pp = el.querySelector(".mt-ppl");
      if (k && pp) { pp.hidden = false; pp.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="16.5" cy="9" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>' + k + (k === 1 ? " classmate studying" : " classmates studying") + ' these lectures · <a href="#/chat">View people</a>'; }
    }).catch(function () {});
  }

  /* shared with js/friends.js: the same Firebase connection and anonymous sign-in */
  window.SinaFB = { on: function () { return !!FIREBASE; }, why: why, ready: function () { return ready().then(function () { return { db: db, fb: fb, uid: uid }; }); }, name: myName, setName: function (n) { var c = checkName(n); if (!c.err) put(NICK, c.name); setTimeout(hallWrite, 300); return c; } };
  window.SinaChat = { view: view, midCard: midCard, body: bodyHTML, configured: function () { return !!FIREBASE; }, counts: function () { return counts; }, isMod: isMod, ready: ready };
  /* start the counter once the page has settled, so it never slows the first load */
  if (FIREBASE) window.addEventListener("load", function () { setTimeout(startPresence, 1200); });
})();
