const version='pokeatlas-4.1.3'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./english.html','./icon.svg','./icon.png','./manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pokeatlas-')&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope+'art413/')){
  e.respondWith((async()=>{
   const cache=await caches.open(version),hit=await cache.match(e.request)
   if(hit)return hit
   const response=await fetch(e.request)
   if(response.ok&&response.headers.get('Content-Type')?.includes('application/json'))await cache.put(e.request,response.clone()).catch(()=>{})
   return response
  })())
  return
 }
 if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){let c=await caches.open(version);await c.put(e.request,r.clone())}return r}).catch(()=>caches.match(e.request)))}
