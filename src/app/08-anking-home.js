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
      e.preventDefault(); if (!pw.value) return;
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
      (function () { var c = {}; for (var k in log) c[k] = (log[k][0] || 0) + (log[k][1] || 0); return '<div class="ak-heat"><p class="ak-fc-h">Review heatmap</p>' + heatHTML(c, "cards and questions") + "</div>"; })() +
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
  function homeView() {
    var sems = {}, semList = progSemesters();
    semList.forEach(function (k) { sems[k] = []; });
    progSubjects().forEach(function (s) { sems[s.semester].push(s); });
    function row(s) {
      var tag, inner, n = totalCount(s), r = s.groups ? readyCount(s) : 0;
      if (s.groups) tag = '<span class="tag live">' + (r === n ? n + " lectures" : r + " of " + n + " ready") + "</span>";
      else if (s.status === "next") tag = '<span class="tag">Up next</span>';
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
        (midSubs(m).length === 1 && (S.papers || []).some(function (x) { return x.subject === m.subject; }) ? '<a class="btn" href="#/practice/' + m.subject + '/papers">Past papers as quizzes</a>' : "") + "</div></div>" + midWidgets(m) + shiftStrip(m) + (cram ? cramPlan(m, dl) : "") + "</div>";
    });
    if (!mids.length) midHTML = revCardHTML();
    var html = '<div class="wrap wide"><section class="hero slim"><div class="hero-grid"><div class="hero-text"><p class="hero-brand">Sina<span>.</span></p><h1>Study each lecture, then <em>test yourself</em> on it.</h1>' +
      '<div class="home-search"><input id="home-search" type="search" placeholder="Search a lecture, subject or past paper" aria-label="Search lectures, subjects and past papers" autocomplete="off"><div class="home-results" id="home-results" hidden></div></div></div>' + caduceusHTML() + "</div>" +
      quickTiles() + midHTML + "</section>" +
      '<h2 id="subjects">' + esc(T("home.subjects")) + ' <span class="prog-tag">' + esc(progName()) + '</span></h2>' +
      (semList.length ? semList.map(function (k) { return '<h3 class="sem-title">' + esc(T("home.semester", { n: k.replace(/^S/, "") })) + '</h3><ul class="subject-list">' + sems[k].map(row).join("") + "</ul>"; }).join("")
        : '<div class="empty-prog"><h3>' + esc(T("home.empty.title", { name: progName() })) + '</h3><p>' + esc(T("home.empty.body")) + '</p></div>') +
      "</div>";
    setView(html, "");
    startCaduceus(document.getElementById("cad")); animateRings(); flipCountdowns();
    var stk = streakDays(); if (stk >= 2) { try { remindNudge(app.querySelector(".hero"), "home", stk); } catch (e) {} }
    revealOnScroll(app.querySelectorAll(".subject-list > li, .sem-title"));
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
  function revSubjects() { return progSubjects().filter(function (s) { return s.groups && s.groups.some(function (g) { return g.items.some(function (it) { return S.lectures[it.id]; }); }); }); }
  function revCardHTML(sid) {
    var subs = revSubjects(); if (!subs.length) return "";
    if (!sid) { try { sid = localStorage.getItem("sinaui:revsub") || ""; } catch (e) {} }
    var s = subs.filter(function (x) { return x.id === sid; })[0] || subs[0];
    var m = { subject: s.id, subjects: [s.id], groups: s.groups.map(function (g) { return { name: g.name, items: g.items.filter(function (it) { return S.lectures[it.id]; }).map(function (it) { return it.id; }) }; }) };
    var rows = midRows(m), byId = {}, total = 0, done = 0; rows.forEach(function (r) { byId[r.id] = r; total += r.total; done += r.right; });
    var pct = !total ? 0 : done && done < total ? Math.min(99, Math.max(1, Math.round(done / total * 100))) : Math.round(done / total * 100);
    var weak = rows.slice().sort(function (a, b) { return a.cov - b.cov; }).filter(function (r) { return r.cov < 1; })[0];
    var openList = store.get("sina:revOpen", true), multi = m.groups.filter(function (g) { return g.items.length; }).length > 1;
    var list = m.groups.map(function (g) {
      if (!g.items.length) return "";
      return (multi ? '<h3 class="rev-g">' + esc(g.name) + "</h3>" : "") + '<ol class="cram-list">' + g.items.map(function (id) {
        var r = byId[id]; if (!r) return "";
        return '<li><a href="#/subject/' + s.id + "/questions/" + id + '"><span class="cl-t">' + esc(r.title) + '</span><span class="cl-bar"><i style="width:' + Math.round(r.cov * 100) + '%"></i></span><span class="cl-m">' + r.right + "/" + r.total + "</span></a></li>";
      }).join("") + "</ol>";
    }).join("");
    var hasPapers = (S.papers || []).some(function (x) { return x.subject === s.id; });
    return '<div class="mid-card rev-card" id="rev-card"><div class="mid-main"><p class="mid-eyebrow">Exam week</p><h2>Revise by subject</h2>' +
      '<div class="rev-pick"><select id="rev-sub" aria-label="Subject">' + subs.map(function (x) { return '<option value="' + x.id + '"' + (x.id === s.id ? " selected" : "") + ">" + esc(x.name) + "</option>"; }).join("") + '</select><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<p class="meta">' + rows.length + " lecture" + (rows.length === 1 ? "" : "s") + " in " + esc(s.name) + '</p><div class="row"><a class="btn primary" href="#/subject/' + s.id + '">Open ' + esc(s.name) + '</a><a class="btn" href="#/practice/' + s.id + '">Practice questions</a>' + (hasPapers ? '<a class="btn" href="#/practice/' + s.id + '/papers">Past papers as quizzes</a>' : "") + "</div></div>" +
      '<div class="mid-side"><div class="mid-ring">' + heartRing(pct, done) + "<span>" + done + " of " + total + " questions right</span></div></div>" +
      '<div class="cram-plan rev-list' + (openList ? " open" : "") + '"><button type="button" class="cram-bar rev-bar" aria-expanded="' + openList + '"><span class="cb-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h7M10 18h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>' +
      '<span class="cb-txt"><span class="cb-t">All ' + rows.length + " lectures</span><span class=\"cb-s\">" + (weak ? "Start with " + esc(weak.title) : "Every question answered right") + '</span></span><svg class="cb-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="cram-body"><div class="cram-inner">' + list + "</div></div></div></div>";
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
