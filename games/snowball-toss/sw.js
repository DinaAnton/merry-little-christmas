/* Snowball Toss service worker: caches everything so the game runs offline. */
const VERSION = 'v1';
const CACHE = 'snowball-toss-' + VERSION;
const CORE = [
  './', 'index.html', 'manifest.webmanifest', 'favicon.ico',
  'fonts/mountains-of-christmas-latin-700-normal.woff2', 'fonts/fredoka-latin-600-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/favicon-192.png',
  'assets/bg.jpg', 'assets/logo.png', 'assets/board_cream.png', 'assets/board_small.png',
  'assets/rock1.png', 'assets/rock2.png', 'assets/rock3.png', 'assets/rock4.png', 'assets/crystal.png', 'assets/iceblock.png',
  'assets/btn_play.png', 'assets/btn_pause.png', 'assets/btn_restart.png', 'assets/btn_next.png',
  'assets/btn_sound.png', 'assets/btn_mute.png', 'assets/btn_music.png', 'assets/btn_nomusic.png',
  'assets/star_full.png', 'assets/star_empty.png', 'assets/flake1.png', 'assets/flake2.png', 'assets/flake3.png', 'assets/flake4.png',
  'assets/snowball.png', 'assets/snowball_burst.png', 'assets/puff.png', 'assets/puff2.png',
  'assets/bell_big.png', 'assets/bell_small.png', 'assets/gift_a.png', 'assets/gift_a_open.png', 'assets/gift_b.png', 'assets/gift_b_open.png',
  'assets/gift_c.png', 'assets/gift_d.png', 'assets/gift_lid.png', 'assets/cane.png', 'assets/cane_broken.png',
  'assets/lantern.png', 'assets/lantern_hit.png', 'assets/star_item.png', 'assets/holly.png',
  'assets/elf_ready.png', 'assets/elf_throw.png', 'assets/elf_win.png', 'assets/elf_lose.png',
  'assets/sup_happy.png', 'assets/sup_sad.png', 'assets/music.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('snowball-toss-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Safari asks for audio in byte ranges, so answer those from the cached full file.
async function rangeResponse(req, res) {
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  const start = m ? +m[1] : 0, end = m && m[2] ? +m[2] : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
    'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true, ignoreVary: true });
    if (hit) {
      // refresh in the background so updates arrive on the next visit
      if (!req.headers.get('range')) e.waitUntil(fetch(req).then(r => { if (r && r.ok) cache.put(req, r.clone()); }).catch(() => {}));
      return req.headers.get('range') ? rangeResponse(req, hit) : hit;
    }
    try {
      const res = await fetch(req);
      if (res && res.ok && !req.headers.get('range')) cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (req.mode === 'navigate') return (await cache.match('index.html')) || Response.error();
      return Response.error();
    }
  })());
});
