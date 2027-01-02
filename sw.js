// Saves the whole app on the phone after the first visit, so it opens with no internet.
const C='trip-v2',CDN='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const F=['./','trip.js?v=2','app.js?v=2','data/routes.json','data/tokyo.json','data/singapore.json',CDN+'leaflet.min.js',CDN+'leaflet.min.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>u.startsWith('http')?u:new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('trip-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.endsWith('.pdf')||r.url.endsWith('.kml'))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
