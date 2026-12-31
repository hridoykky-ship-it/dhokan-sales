const C="dhokan-1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  const ok=u.origin===location.origin||/(^|\.)(gstatic\.com|fonts\.googleapis\.com|cdnjs\.cloudflare\.com)$/.test(u.hostname);
  if(e.request.method!=="GET"||!ok)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
