// Jingle Blocks service worker: caches everything so the game works offline.
// Bump CACHE whenever you change any file, so players get the update.
const CACHE='jingle-blocks-v1';
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "favicon.ico",
 "icons/apple-touch-icon.png",
 "icons/favicon-16.png",
 "icons/favicon-32.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "assets/bg.jpg",
 "assets/btn-hard.webp",
 "assets/btn-left.webp",
 "assets/btn-pause.webp",
 "assets/btn-play.webp",
 "assets/btn-restart.webp",
 "assets/btn-right.webp",
 "assets/btn-rotate.webp",
 "assets/btn-sfxoff.webp",
 "assets/btn-sfxon.webp",
 "assets/btn-soft.webp",
 "assets/music.mp3",
 "assets/pill.webp",
 "assets/tile-0.jpg",
 "assets/tile-1.jpg",
 "assets/tile-2.jpg",
 "assets/tile-3.jpg",
 "assets/tile-4.jpg",
 "assets/tile-5.jpg",
 "assets/tile-6.jpg",
 "assets/title.webp"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('jingle-blocks')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const url=new URL(r.url);
  if(url.origin===location.origin){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));return res}).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    // fonts: use the cached copy if there is one, and refresh it in the background
    e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})));
  }
});
