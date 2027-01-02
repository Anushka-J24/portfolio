/* Opens the app when there is no connection. The network always comes first, so updates show straight away. */
const KEEP='yearbloom-2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(KEEP).then(c=>c.addAll(['./','main.js','app.js','garden.js','motion.js','parse.js','data.js','config.js','cloud.js','merge.js','supabase.js','three.module.min.js','glass.webp','pot.webp','trip-kyoto.webp','trip-beach.webp','trip-peaks.webp','trip-city.webp'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yearbloom-')&&x!==KEEP).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),mine=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(e.request.method!=='GET'||!(mine||font))return;const key=e.request.mode==='navigate'?'./':e.request;
e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.search){const c=r.clone();e.waitUntil(caches.open(KEEP).then(k=>k.put(key,c)))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
