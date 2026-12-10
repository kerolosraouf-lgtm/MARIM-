const C='mariam-v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','assets/moon.jpg','assets/p1.jpg','assets/p2.jpg','assets/p3.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||/\.(mp4|mp3)$/.test(u.pathname))return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
