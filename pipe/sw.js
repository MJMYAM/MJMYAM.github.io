/* Bore & Wall offline cache: page network-first, own files (fonts included) cache-first. Bump V on each release. */
const V='bw-16',CORE=['./','index.html','g3d.js','vendor/three-bw.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/ibm-plex-sans.woff2','fonts/ibm-plex-sans-condensed-500.woff2','fonts/ibm-plex-sans-condensed-600.woff2','fonts/ibm-plex-sans-condensed-700.woff2','img/pe.webp','img/pp.webp','img/pvc.webp','img/grp.webp','img/pe-butt.webp','img/pp-socket.webp','img/pvc-solvent.webp','img/gre-adhesive.webp','img/vt-gate.webp','img/vt-globe.webp','img/vt-check.webp','img/vt-ball.webp','img/vt-bfly.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bw-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const put=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));return}
  if(u.origin===location.origin&&u.pathname.includes('/pipe/'))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
});
