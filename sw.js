// rete prima, copia salvata se manca internet
const C="prima-nota-11";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||(u.origin!==location.origin&&u.hostname!=="www.gstatic.com"&&u.hostname!=="cdnjs.cloudflare.com"))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
