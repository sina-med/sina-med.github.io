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
    var LWW = /^sina:(mistakes|resume|program|theme|qcount|pwhich|pmode|midOnly|m3dq|nick|akmode|akmix|akcount|mmView|cramOpen|last|pos|weakMid|yearAsked)$/;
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
  function acctLabel() { var l = document.getElementById("acct-label"), a = SinaSync.acc(); if (l) l.textContent = a ? "Account: " + a.user : "Account and sync"; }
  acctLabel();
  if (SinaSync.on()) setTimeout(function () { SinaSync.run(true); }, 1500);
  document.addEventListener("visibilitychange", function () {
    var a = SinaSync.acc();
    if (document.visibilityState === "visible" && SinaSync.on() && Date.now() - ((a && a.syncedAt) || 0) > 60000) SinaSync.run(true);
  });
  var ACCT_ERR = { name: "Usernames are 3 to 24 characters: letters, numbers, dots, dashes or underscores.", taken: "That username is taken. Try another.", pass: "Passwords need at least 6 characters.",
    nouser: "No account with that username.", wrong: "Wrong password.", locked: "Too many wrong tries. Wait 15 minutes and try again.", big: "Your progress is too large to sync.", token: "Your session ended. Log in again." };
  function accountView() {
    var a = SinaSync.acc();
    var h = '<div class="wrap narrow"><p class="crumbs"><a href="#/">Home</a> / Account</p><h1>Account and sync</h1>';
    if (!S.api) { setView(h + "<p>Accounts are not available yet.</p></div>", "Account"); return; }
    if (a) {
      h += '<p class="lede-s">Logged in as <strong>' + esc(a.user) + '</strong>. Your progress syncs on its own: when you open Sina and a few seconds after you answer.</p>' +
        '<p class="meta" id="acct-status">' + (a.syncedAt ? "Last synced " + new Date(a.syncedAt).toLocaleString() : "Not synced yet.") + '</p>' +
        '<div class="row"><button class="btn primary" id="acct-sync" type="button">Sync now</button><button class="btn" id="acct-out" type="button">Log out on this device</button></div>' +
        '<details class="acct-more" id="acct-pw"' + (a.reset ? " open" : "") + '><summary>Change password</summary>' + (a.reset ? '<p class="meta">Your password was reset. Choose a new one now.</p>' : "") +
        '<label class="fld">Current password<input type="password" id="acct-old" autocomplete="current-password"></label><label class="fld">New password<input type="password" id="acct-new" autocomplete="new-password" minlength="6"></label>' +
        '<label class="fld">Repeat new password<input type="password" id="acct-new2" autocomplete="new-password"></label><button class="btn" id="acct-chg" type="button">Change password</button><p class="meta" id="acct-cmsg" aria-live="polite"></p></details>' +
        '<details class="acct-more"><summary>Delete my account</summary><p class="meta">This deletes your account and the copy of your progress saved online. Progress on this device stays.</p>' +
        '<label class="fld">Password<input type="password" id="acct-dpass" autocomplete="current-password"></label><button class="btn danger" id="acct-del" type="button">Delete account</button><p class="meta" id="acct-dmsg" aria-live="polite"></p></details>';
      setView(h + "</div>", "Account");
      var st = document.getElementById("acct-status");
      document.getElementById("acct-sync").onclick = function () {
        st.textContent = "Syncing…";
        SinaSync.run(true).then(function (r) { st.textContent = r.ok ? "Synced " + new Date().toLocaleString() + (r.changed ? " · " + r.changed + " item" + (r.changed > 1 ? "s" : "") + " updated from your other devices" : "") : "Could not sync. " + (ACCT_ERR[r.error] || "Check your connection."); });
      };
      document.getElementById("acct-chg").onclick = function () {
        var m = document.getElementById("acct-cmsg"), np = document.getElementById("acct-new").value;
        if (np.length < 6) { m.textContent = ACCT_ERR.pass; return; }
        if (np !== document.getElementById("acct-new2").value) { m.textContent = "The two new passwords are different."; return; }
        m.textContent = "Changing…";
        SinaSync.call("passwd", { user: a.user, pass: document.getElementById("acct-old").value, newpass: np }).then(function (r) {
          if (!r.ok) { m.textContent = ACCT_ERR[r.error] || "Could not change it."; return; }
          var a2 = SinaSync.acc(); if (a2) { delete a2.reset; store.set("sina:acct", a2); }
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
    h += '<p class="lede-s">Create an account to keep your progress on all your devices.</p>' +
      '<div class="tabs acct-tabs" role="tablist"><button role="tab" type="button" data-m="login" aria-selected="true">Log in</button><button role="tab" type="button" data-m="signup" aria-selected="false">Create account</button></div>' +
      '<form id="acct-form" class="acct-form"><label class="fld">Username<input id="acct-user" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" required></label>' +
      '<label class="fld">Password<input id="acct-pass" type="password" autocomplete="current-password" minlength="6" required></label>' +
      '<label class="fld" id="acct-p2w" hidden>Repeat password<input id="acct-pass2" type="password" autocomplete="new-password"></label>' +
      '<button class="btn primary" type="submit" id="acct-go">Log in</button><p class="meta" id="acct-msg" aria-live="polite"></p></form>' +
      '<p class="meta">No email needed. Pick a username others won\'t guess if you want privacy.</p><p class="meta">Forgot your password? Ask the person who runs Sina to reset it.</p>' +
      '<p class="meta">If this device already has progress, it is combined with your account\'s progress when you log in.</p>';
    setView(h + "</div>", "Account");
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
        store.set("sina:acct", { user: r.user, token: r.token, syncedAt: 0, reset: r.reset ? 1 : undefined }); acctLabel();
        msg.textContent = "Syncing your progress…";
        SinaSync.run(false).then(function () { accountView(); });
      }, function () { go.disabled = false; msg.textContent = "Could not reach Sina. Check your connection."; });
    };
  }

