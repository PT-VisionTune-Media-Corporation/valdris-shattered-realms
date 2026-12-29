const C='valdris-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||u.includes('cdnjs')||u.includes('gstatic.com/firebasejs'))) return;
  e.respondWith(fetch(e.request).then(r=>{ const copy=r.clone(); caches.open(C).then(c=>c.put(e.request,copy)); return r; }).catch(()=>caches.match(e.request)));
});
