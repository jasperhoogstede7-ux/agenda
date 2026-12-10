// Haalt de app altijd vers op (met controle bij de server) en valt terug op de laatste versie als er geen internet is.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{
    if(res.ok){const c=res.clone();caches.open("agenda").then(x=>x.put(r,c))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true})));
});
