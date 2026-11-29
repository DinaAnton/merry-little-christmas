// Jingle Match service worker: caches the game so it works offline.
// Bump CACHE whenever you change any file, so players get the update.
const CACHE='jingle-match-v1';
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
 "assets/bg-0.jpg",
 "assets/bg-1.jpg",
 "assets/bg-2.jpg",
 "assets/btn-hint.webp",
 "assets/btn-home.webp",
 "assets/btn-next.webp",
 "assets/btn-pause.webp",
 "assets/btn-play.webp",
 "assets/btn-retry.webp",
 "assets/btn-shuffle.webp",
 "assets/cell-dark.webp",
 "assets/cell-light.webp",
 "assets/music.mp3",
 "assets/orn-10.webp",
 "assets/orn-9.webp",
 "assets/p0.webp",
 "assets/p1.webp",
 "assets/p2.webp",
 "assets/p3.webp",
 "assets/p4.webp",
 "assets/p5.webp",
 "assets/p6.webp",
 "assets/title.webp"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('jingle-match')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.headers.has('range'))return;
  const url=new URL(r.url);
  if(url.origin===location.origin){
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));return res}).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})));
  }
});
