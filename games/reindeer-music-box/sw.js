// Reindeer Music Box - service worker (makes the app work offline).
// If you change any file, change the version number below so phones fetch the new files.
const VERSION = "rmb-v1";
const FILES = [
  "./", "index.html", "manifest.json",
  "fonts/mountains-of-christmas-latin-700-normal.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png",
  "icons/favicon-96.png", "icons/apple-touch-icon.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true })
      .then(hit => hit || fetch(e.request).catch(() => caches.match("index.html")))
  );
});
