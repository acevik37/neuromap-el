// İnternet varken her zaman en yeni sürümü açar; yoksa telefonda sakladığını kullanır.
const V = "nm-el-v4";
const CORE = ["./", "index.html", "app.js", "hand.glb", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const own = new URL(e.request.url).origin === location.origin;
  const save = r => { if (r.ok && (r.type === "basic" || r.type === "cors")) { const c = r.clone(); caches.open(V).then(k => k.put(e.request, c)); } return r; };
  if (own) e.respondWith(fetch(e.request, { cache: "no-cache" }).then(save).catch(() => caches.match(e.request, { ignoreSearch: true })));
  else e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(save)));
});
