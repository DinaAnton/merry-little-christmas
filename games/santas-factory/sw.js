/* Offline cache for the PWA. Bump VERSION when you change any file. */
const VERSION = 'sf-v3';
const CORE = ['./', 'index.html', 'style.css', 'js/audio.js', 'js/game.js', 'manifest.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png',
  'assets/bg_workshop.jpg', 'assets/bg_night.jpg', 'assets/elf_happy.png', 'assets/elf_sad.png',
  'assets/bag_red.png', 'assets/bag_green.png', 'assets/bag_blue.png', 'assets/conveyor.png', 'assets/sleigh.png', 'assets/window_mask.png',
  ...['box', 'ball', 'star'].flatMap(s => ['red', 'green', 'blue'].map(c => `assets/gift_${s}_${c}.png`))];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    // also cache Google Fonts so the Christmas font works offline
    if (res && (res.ok || res.type === 'opaque') && /fonts\.(googleapis|gstatic)\.com/.test(e.request.url)) {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => hit)));
});
