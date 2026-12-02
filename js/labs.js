/* New features that only the moderator sees (#/labs, linked from #/chat/mod).
   A feature loads only when this device switched it on AND Firebase says the moderator is signed in, so for everyone else
   none of its files are downloaded and #/labs and its pages look like any unknown address.
   This hides unfinished work; it is not a vault: the site and its repository are public, so never put secrets in a feature.
   To release a feature to everyone: load its files in index.html and remove it from FEATURES.
   Remove the <script src="js/labs.js"> line from index.html to switch everything here off. */
(function () {
  "use strict";
  var FLAG = "sinalabs:on";   /* not a "sina:" key, so it never syncs to an account */
  var FEATURES = {
    planner: { name: "Exam planner", about: "Checkpoints, practice and a dated study plan. Also switches reports to the new version with retry.", open: "#/planner", home: /^#\/planner\b/,
      ready: function () { return !!(window.SinaPlanner && window.SinaReports); },
      files: ["js/data/qstatus.js", "js/data/planmeta.js", "js/qstatus.js", "js/planner-core.js", "js/planner.js"] },
    chat: { name: "Chat: replies, threads, pictures", about: "Reply to a message, threads by topic with lecture tags (pinned by you), pictures for Sina accounts, Report, the Who's online list beside the chat and Student discussion on the midterm page. Needs the rules in community/chat-rules.json added in the Firebase console.", open: "#/chat", home: /^#\/chat\b/,
      ready: function () { return true; }, files: [] }   /* the code is in js/community.js; this only switches its buttons on */
  };
  var state = {};   /* feature -> "loading" | "ok" | "err" */
  function chosen() { try { var v = JSON.parse(localStorage.getItem(FLAG) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function choose(list) { try { localStorage.setItem(FLAG, JSON.stringify(list)); } catch (e) {} }
  function owner() { return !!(window.SinaChat && SinaChat.isMod && SinaChat.isMod()); }
  function wants(id) { return chosen().indexOf(id) >= 0; }
  /* asked on every use: signing out hides the feature at once */
  function on(id) { return owner() && wants(id) && state[id] === "ok"; }
  function load(id, cb) {
    var f = FEATURES[id], i = 0;
    if (state[id] === "ok" || state[id] === "loading") return;
    state[id] = "loading";
    (function next() {
      if (!owner()) { state[id] = null; return; }
      if (i >= f.files.length) { state[id] = f.ready() ? "ok" : "err"; return cb(); }
      var s = document.createElement("script"); s.src = f.files[i++]; s.onload = next; s.onerror = function () { state[id] = "err"; cb(); }; document.head.appendChild(s);
    })();
  }
  function changed() {
    if (window.SinaBeta && SinaBeta.drawer) SinaBeta.drawer();
    /* only a page that belongs to a feature, or this one, is drawn again: a quiz in progress is never disturbed */
    var h = location.hash, mine = /^#\/labs\b/.test(h) || Object.keys(FEATURES).some(function (id) { return FEATURES[id].home.test(h); });
    if (mine) window.dispatchEvent(new Event("hashchange"));
  }
  /* students: nothing happens at all, not even a redraw */
  function check() { if (!owner() && !Object.keys(state).length) return; if (owner()) Object.keys(FEATURES).forEach(function (id) { if (wants(id)) load(id, changed); }); changed(); }
  document.addEventListener("sina:mod", check);
  /* a device that switched something on asks at once; everyone else waits for the chat as before */
  function start() { if (chosen().length && window.SinaChat && SinaChat.ready) SinaChat.ready().then(check, function () {}); }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);

  /* returns false for anyone who is not the moderator: the app then shows its usual "not found" page */
  function view(setView, esc) {
    if (!owner()) return false;
    setView('<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / <a href="#/chat/mod">Moderator</a> / New features</p><h1>New features</h1><p class="meta">Only you can see these, on devices where you are signed in as moderator. Students see the normal site.</p>' +
      Object.keys(FEATURES).map(function (id) {
        var f = FEATURES[id], w = wants(id), st = state[id];
        return "<h2>" + esc(f.name) + "</h2><p>" + esc(f.about) + "</p>" + (w && st === "err" ? '<p role="alert">Could not load. Check your connection and reload.</p>' : w && st !== "ok" ? "<p>Loading…</p>" : "") +
          '<p class="row">' + (on(id) ? '<a class="btn primary" href="' + f.open + '">Open</a>' : "") + '<button type="button" class="btn' + (w ? "" : " primary") + '" data-lab="' + id + '">' + (w ? "Hide it on this device" : "Show it on this device") + "</button></p>";
      }).join("") + '<p class="meta">On a shared device, sign out of the moderator page when you finish.</p></div>', "New features");
    document.querySelectorAll("#app [data-lab]").forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.lab, l = chosen();
        if (wants(id)) { choose(l.filter(function (x) { return x !== id; })); location.reload(); return; }   /* a reload puts the normal site back completely */
        choose(l.concat(id)); check();
      };
    });
    return true;
  }
  window.SinaLabs = { on: on, view: view };
})();
