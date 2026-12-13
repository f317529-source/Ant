const CACHE='antlog-v2.0.0';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./icon-192.png','./icon-512.png','./manifest.json'])))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('antlog-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
// Never cache HTML, JavaScript, config or Firebase responses. No stale app shell.
