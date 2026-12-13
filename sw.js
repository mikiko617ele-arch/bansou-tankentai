self.addEventListener('install',e=>e.waitUntil(caches.open('bansou-v2').then(c=>c.addAll(['./','index.html','sloth.webp','hedgehog.webp','manifest.json']))));self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));

self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));