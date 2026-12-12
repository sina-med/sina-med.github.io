const CACHE = "sina-v357";
const CORE = ["./", "index.html", "css/style.css", "css/remodel.css", "css/community.css", "js/stats.js", "js/smart-beta.js", "js/data/reason-keys.js", "js/reason.js", "js/tour.js", "js/community.js", "js/friends.js", "js/labs.js", "js/app.js", "js/define.js", "js/vendor/gsap.min.js", "js/vendor/lenis.min.js", "js/motion.js", "js/data/highlights.js", "js/data/midscope.js", "js/data/slidenotes.js", "js/data/qalias.js", "js/data/stepq.js", "js/data/wardle.js", "js/wardle.js", "js/data/wardle-slides.js", "js/data/wardle-more.js", "js/data/shift-semio.js", "js/data/photos.js", "js/data/occl.js", "js/i18n.js", "js/data/index.js", "js/data/papers.js", "js/data/cases.js", "js/data/paperlec.js", "js/data/paperqs.js", "js/data/repeats.js", "js/data/mocks1.js", "js/data/updates.js", "js/data/m3d.js", "js/data/extras.js", "js/data/lectures-anat3.js", "js/data/lectures-physio.js", "js/data/lectures-semio.js", "js/data/lectures-biochem.js", "js/data/lectures-fa.js", "js/data/lectures-pathanat.js", "js/data/lectures-history.js", "js/data/lectures-toxico.js", "js/data/lectures-pharma.js", "js/data/lectures-infect.js", "js/data/lectures-parasito.js", "js/data/lectures-term1.js", "js/data/lectures-pubhealth1.js", "js/data/lectures-genetics1.js", "js/data/lectures-chem1.js", "js/data/lectures-cellbio1.js", "js/data/lectures-biophys1.js", "js/data/lectures-physics1.js", "js/data/lectures-biochem1.js", "js/data/lectures-anat1.js", "js/data/lectures-immuno1.js", "js/data/lectures-anat2.js", "js/data/lectures-hemato1.js", "js/data/lectures-embryo1.js", "js/data/lectures-histo1.js", "js/data/lectures-bacterio1.js", "js/data/lectures-physio1.js", "js/data/lectures-viro1.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/favicon.svg", "icons/icon-192.png", "icons/icon-512.png"];
const CORE_SET = new Set(CORE.filter((u) => u !== "./"));
self.addEventListener("install", (e) => {
  /* cache: "reload" skips the browser's HTTP cache, so a new version never stores files from the old one */
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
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
