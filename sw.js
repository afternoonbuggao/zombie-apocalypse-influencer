// แก้เกมแล้วอัปโหลดใหม่: แอปโหลดของใหม่เองเมื่อมีเน็ต ถ้าไม่มีเน็ตจะใช้ชุดที่เก็บไว้
const C='zombie-v5',F=['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/itim-latin-400-normal.woff2', 'fonts/itim-thai-400-normal.woff2', 'fonts/mali-latin-400-normal.woff2', 'fonts/mali-latin-600-normal.woff2', 'fonts/mali-thai-400-normal.woff2', 'fonts/mali-thai-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zombie-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
