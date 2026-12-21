const V = "estia-2.51-534a15e0cfb44c5dae35";
const FILES = ["NotoSans.LICENSE.txt", "NotoSerifDisplay.LICENSE.txt", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "jspdf.LICENSE.txt", "jspdf.umd.min.js", "manifest.webmanifest", "xlsx.LICENSE.txt", "xlsx.full.min.js", "sw.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"}))))));
// A new version waits until every Estia window is closed, so it applies at the next launch.
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith("estia-") || k.startsWith("thyroros-")) && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url), scope = new URL(self.registration.scope);
  if (r.method !== "GET" || u.origin !== scope.origin || !u.pathname.startsWith(scope.pathname)) return;
  const rel = u.pathname.slice(scope.pathname.length);
  if (r.mode === "navigate" && (rel === "" || rel === "index.html")) { e.respondWith(caches.open(V).then(c => c.match("index.html")).then(hit => hit || fetch(r))); return; }
  if (FILES.includes(rel)) e.respondWith(caches.open(V).then(c => c.match(r, {ignoreSearch: true})).then(hit => hit || fetch(r)));
});
