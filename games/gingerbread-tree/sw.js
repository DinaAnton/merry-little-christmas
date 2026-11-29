/* Service worker: caches the whole game so it works offline after the first visit.
   Bump VERSION whenever any file changes so players get the update. */
const VERSION = 'gingerbread-tree-v1';
const CORE = [
  './', 'index.html', 'manifest.webmanifest', 'favicon.ico',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-16.png', 'icons/favicon-32.png', 'icons/favicon-48.png',
  'img/tree.png', 'img/stage_bg.jpg', 'img/page_bg.jpg', 'img/music.mp3',
  'img/star.png', 'img/cookie_star.png', 'img/ornament.png', 'img/ball_snow.png', 'img/ball_stripe.png',
  'img/ball_heart.png', 'img/teardrop.png', 'img/bow.png', 'img/bell.png', 'img/heart_cookie.png',
  'img/cane_a.png', 'img/lollipop.png', 'img/ginger.png', 'img/snowman.png', 'img/reindeer.png',
  'img/penguin.png', 'img/hat.png', 'img/mitten.png', 'img/mini_tree.png', 'img/stocking.png',
  'img/wreath.png', 'img/gingerhouse.png', 'img/gift_green.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Safari asks for audio in byte ranges; answer them from the cached full file. */
async function rangeResponse(req, res) {
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m || !res || res.status !== 200) return res;
  const buf = await res.arrayBuffer();
  const start = +m[1], end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206, statusText: 'Partial Content',
    headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength, 'Content-Length': String(end - start + 1) }
  });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (FONT_HOSTS.includes(url.hostname)) {           /* fonts: cache, refresh in the background */
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return req.headers.has('range') ? rangeResponse(req, hit) : hit;
    try {
      const res = await fetch(req);
      if (res.ok && !req.headers.has('range')) (await caches.open(VERSION)).put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') return (await caches.match('index.html')) || Response.error();
      throw err;
    }
  })());
});
