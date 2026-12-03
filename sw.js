// Service worker des cartes de visite JSHS (généré par generer.py, version 6cdadc44fe).
const CACHE = "cartes-jshs-6cdadc44fe";
const FICHIERS = ["loic-bernard.html", "loic-bernard.webmanifest", "max-arthur-moulin.html", "max-arthur-moulin.webmanifest", "guillaume-gas.html", "guillaume-gas.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "icone-masquable-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const garde = await c.match(e.request, { ignoreSearch: true });
    const frais = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => garde);
    return garde || frais;
  }));
});
