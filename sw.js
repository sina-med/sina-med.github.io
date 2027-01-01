const CACHE = "sina-45f0c46f0a";
const CORE = ["./", "index.html", "js/boot.js", "js/prefs.js", "js/min/fsrs.js", "css/style.css", "css/remodel.css", "css/community.css", "fonts/instrument-sans.woff2", "fonts/fraunces.woff2", "js/min/stats.js", "js/min/engine.js", "js/min/smart-beta.js", "js/min/reason.js", "js/min/tour.js", "js/min/community.js", "js/min/vbank.js", "js/min/friends.js", "js/min/labs.js", "js/min/app.js", "js/min/define.js", "js/vendor/gsap.min.js", "js/vendor/lenis.min.js", "js/min/motion.js", "js/min/wardle.js", "js/i18n.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/favicon.svg", "icons/icon-192.png", "icons/icon-512.png"];
const CORE_SET = new Set(CORE.filter((u) => u !== "./"));
self.addEventListener("install", (e) => {
  /* cache: "reload" skips the browser's HTTP cache, so a new version never stores files from the old one */
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== "sina-data").map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return; // other sites (3D models, pictures, links): network only
  if (sameOrigin && url.pathname.indexOf('/files/ak/i/') > -1) return; // locked AnKing pictures: network only, not kept in the offline cache
  if (isFont) {
    // fonts: cache first
    e.respondWith(caches.open(CACHE).then((cache) => cache.match(req).then((hit) => hit || fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; }))));
    return;
  }
  // data packs (data/core.<hash>.json, data/p/<subject>.<hash>.json) never change once written: cache first, kept across releases.
  // data/manifest.json says which packs are current: network first, offline falls back to the last copy.
  if (sameOrigin && /\/data\/(core\.|p\/)[^/]+\.json$/.test(url.pathname)) {
    e.respondWith(caches.open("sina-data").then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res && res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (sameOrigin && /\/data\/manifest\.json$/.test(url.pathname)) {
    e.respondWith(fetch(req).then((res) => { if (res && res.ok) { const copy = res.clone(); caches.open("sina-data").then((c) => c.put("data/manifest.json", copy)); } return res; }).catch(() => caches.open("sina-data").then((c) => c.match("data/manifest.json"))));
    return;
  }
  // the app itself (the page and the files listed in CORE): served from this version's cache at once, with no network wait.
  // Every release changes CACHE, so a new worker installs fresh copies and the page offers "Sina was updated, Refresh".
  const rel = url.pathname.replace(/^\//, "");
  const page = req.mode === "navigate" && (rel === "" || rel === "index.html");   /* only the app page itself: a PDF or slide opened in a tab still comes from the network */
  if (sameOrigin && (page || CORE_SET.has(rel))) {
    e.respondWith(caches.match(page ? "index.html" : req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })));
    return;
  }
  // everything else of the site's own (slides, pictures): network first, cache as offline fallback
  e.respondWith(
    fetch(req.mode === "navigate" ? req.url : req, { cache: "no-cache" }).then((res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});

// study reminders
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: "Sina", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Sina", { body: d.body || "Time to study.", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "sina-reminder", data: { url: d.url || "#/" } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL("./" + ((e.notification.data && e.notification.data.url) || ""), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if (c.url.startsWith(self.registration.scope)) { c.focus(); return c.navigate(url); } }
    return self.clients.openWindow(url);
  }));
});
