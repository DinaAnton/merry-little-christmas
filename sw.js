/* Merry Little Christmas: small service worker.
   Keeps the main page (and its icons) available offline. It never touches the games folder or the big videos and sounds. */
const V = "mlc-v1";
const CORE = ["index.html", "site.webmanifest", "favicon-32x32.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];
const BASE = new URL("./", self.location).pathname;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const rel = u.pathname.slice(BASE.length);
  if (rel.startsWith("games/")) return;
  if (r.mode === "navigate" && (rel === "" || rel === "index.html")) {
    e.respondWith(
      fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put("index.html", cp)); return res; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  if (CORE.includes(rel)) {
    e.respondWith(caches.match(r).then(x => x || fetch(r)));
  }
});
