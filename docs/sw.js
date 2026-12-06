// Θυρωρός 2.8.5: offline cache. A new version replaces this file, the app shows «Ανανέωση».
const V="thyroros-2.8.5";
const FILES=["./", "index.html", "manifest.webmanifest", "xlsx.full.min.js", "jspdf.umd.min.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{ if(e.data==="skip") self.skipWaiting(); });
self.addEventListener("fetch",e=>{ const r=e.request; if(r.method!=="GET") return; const u=new URL(r.url); if(u.origin!==location.origin) return;
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||(r.mode==="navigate"?c.match("index.html"):null)||fetch(r)))); });
