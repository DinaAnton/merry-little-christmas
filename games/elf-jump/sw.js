/* Elf Jump service worker – offline-first. Bump VERSION whenever you ship new files. */
const VERSION = 'elf-jump-v1';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './favicon.ico', './favicon-32.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  ...['elf_up','elf_land','elf_hurt','gift1','gift2','gift3','branch_a','branch_b','branch_ice','branch_broken',
      'ball','star','cane','ball_broken','spring','jetpack','logo','btn_play','btn_restart','hud_star','moon',
      'bg_ground','bg_sky','bg_summit','tree_top'].map(n => `./img/${n}.webp`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok && new URL(e.request.url).origin === location.origin){
        const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
