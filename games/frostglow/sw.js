// Frostglow service worker — makes the game installable and playable offline.
//
// Strategy:
//  - The page itself (index.html, manifest, "./") is NETWORK-FIRST: whenever
//    you're online you always get the newest version of the game, and if
//    you're offline it falls back to the cached copy. This is what makes
//    updates actually reach people who already installed the app.
//  - Images are CACHE-FIRST (they rarely change and are big).
//
// IMPORTANT: when you publish a new version of the game, bump CACHE_NAME
// (e.g. v1 -> v2) AND add every new file to PRECACHE_FILES (cache.addAll
// fails if any listed file is missing on the host).
const CACHE_NAME = "frostglow-cache-20261028-v8";

const PRECACHE_FILES = [
  "./",
  "index.html",
  "audio/dog1.mp3",
  "audio/dog2.mp3",
  "audio/cat.mp3",
  "manifest.json",
  "art/bakery.webp",
  "art/chapel.webp",
  "art/clouds_day.webp",
  "art/clouds_dusk.webp",
  "art/clouds_night.webp",
  "art/coin.webp",
  "art/cookie_cane.webp",
  "art/cookie_ginger.webp",
  "art/cookie_heart.webp",
  "art/cookie_jam.webp",
  "art/cookie_snowflake.webp",
  "art/cookie_star.webp",
  "art/cookie_star2.webp",
  "art/cookie_tree.webp",
  "art/cottage_blue.webp",
  "art/cottage_green.webp",
  "art/cottage_orange.webp",
  "art/cottage_pink.webp",
  "art/cottage_red.webp",
  "art/cottage_yellow.webp",
  "art/elf.webp",
  "art/fence.webp",
  "art/fox.webp",
  "art/fx_baguette.webp",
  "art/fx_env.webp",
  "art/fx_letter.webp",
  "art/fx_plate.webp",
  "art/fx_puff_l1.webp",
  "art/fx_puff_l2.webp",
  "art/fx_puff_m.webp",
  "art/fx_puff_s.webp",
  "art/fx_splash_a.webp",
  "art/fx_splash_b.webp",
  "art/gift_box.webp",
  "art/gift_green.webp",
  "art/gifts.webp",
  "art/gingerbread.webp",
  "art/hills_day.webp",
  "art/hills_dusk.webp",
  "art/hills_night.webp",
  "art/holly.webp",
  "art/kitten.webp",
  "art/lamppost.webp",
  "art/lantern.webp",
  "art/log.webp",
  "art/market.webp",
  "art/moon.webp",
  "art/owl.webp",
  "art/penguin.webp",
  "art/polarbear.webp",
  "art/pond.webp",
  "art/postbox.webp",
  "art/puppy.webp",
  "art/rabbit.webp",
  "art/reindeer.webp",
  "art/reindeer_gold.webp",
  "art/reindeer_white.webp",
  "art/robin.webp",
  "art/rock.webp",
  "art/signpost.webp",
  "art/sky_day.webp",
  "art/sky_dusk.webp",
  "art/sky_night.webp",
  "art/sled_kids.webp",
  "art/sleigh.webp",
  "art/snowman.webp",
  "art/squirrel.webp",
  "art/star.webp",
  "art/tree_decor.webp",
  "art/tree_elf.webp",
  "art/tree_grand.webp",
  "art/tree_lit.webp",
  "art/tree_snow.webp",
  "art/wheelbarrow.webp",
  "favicon.ico",
  "icons/favicon-16.png",
  "icons/favicon-32.png",
  "icons/favicon-48.png",
  "icons/favicon-64.png",
  "icons/favicon-96.png",
  "icons/favicon-256.png",
  "icons/icon-128.png",
  "icons/icon-144.png",
  "icons/icon-152.png",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-384.png",
  "icons/icon-512.png",
  "icons/icon-72.png",
  "icons/icon-96.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isPageRequest(request) {
  if (request.mode === "navigate") return true;
  const url = new URL(request.url);
  return url.pathname.endsWith("/") || url.pathname.endsWith("index.html") ||
         url.pathname.endsWith("manifest.json") || url.pathname.endsWith("sw.js");
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  if (!request.url.startsWith(self.location.origin)) return; // e.g. Google Fonts: let the browser handle it

  if (isPageRequest(request)) {
    // Network first, fall back to cache when offline.
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("index.html")))
    );
    return;
  }

  // Cache first for art, caching anything new we see.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
