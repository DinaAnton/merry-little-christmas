/* Escape from the Snowglobe: offline support.
   Bump CACHE whenever you change any file, so players get the update. */
const CACHE = 'snowglobe-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.ico', 'icons/favicon-32.png',
  'icons/favicon-16.png', 'audio/magic-snowglobe.mp3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Audio needs byte-range answers (Safari insists), so serve them from the cached full file. */
async function ranged(req) {
  const cache = await caches.open(CACHE);
  let res = await cache.match(req.url);
  if (!res) { res = await fetch(req.url); if (res.status === 200) cache.put(req.url, res.clone()); }
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return new Response(buf, { status: 200, headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': size } });
  let s = m[1] ? +m[1] : 0, e = m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (!m[1] && m[2]) { s = Math.max(0, size - +m[2]); e = size - 1; }
  return new Response(buf.slice(s, e + 1), { status: 206, statusText: 'Partial Content',
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${s}-${e}/${size}`, 'Content-Length': e - s + 1 } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.headers.has('range') && url.origin === location.origin) return e.respondWith(ranged(req));
  if (req.mode === 'navigate') {            // pages: network first, cached copy when offline
    return e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
  }
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonts) return;
  e.respondWith(caches.match(req).then(hit => {   // everything else: cached first, refreshed in the background
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
