// Açılan her dosyayı (el takip modeli dahil) telefonda saklar; sonra internetsiz de çalışır.
const V = "nm-el-v2";
const CORE = ["./", "index.html", "app.js", "hand.glb", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && (r.type === "basic" || r.type === "cors")) { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); }
    return r;
  })));
});
