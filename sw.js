// Network first, so updates show up. Saved copy is used when offline.
self.addEventListener("fetch",e=>{
if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open("app").then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request))))});
self.addEventListener("install",e=>e.waitUntil(caches.open("app").then(c=>c.addAll(["./","icon.png","manifest.json"]))));
