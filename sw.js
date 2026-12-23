const CACHE="chem-lab-pwa-v1", ROOT=new URL("./",self.location.href);
const ASSETS=["./","./index.html","./app.js","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("chem-lab-pwa-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{if(event.request.method!=="GET")return;const u=new URL(event.request.url);if(u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
if(event.request.mode==="navigate"){event.respondWith(fetch(event.request).then(r=>{if(r.ok){let clone=r.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put("./index.html",clone)))}return r}).catch(()=>caches.match("./index.html")));return}
event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(r=>{if(r.ok){let clone=r.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,clone)))}return r})));});
