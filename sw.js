const C="dhokan-12";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("dhokan-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  const ok=u.origin===location.origin||/(^|\.)(gstatic\.com|fonts\.googleapis\.com|cdnjs\.cloudflare\.com)$/.test(u.hostname);
  if(e.request.method!=="GET"||!ok)return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
