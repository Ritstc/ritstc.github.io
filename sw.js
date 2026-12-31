// App-schil van de Weerkaart: eerst het net (zo komt een nieuwe versie meteen door), zonder verbinding de bewaarde kopie.
const C = "weerkaart-1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "manifest.json", "icon-192.png", "icon-512.png"])).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => { const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const page = e.request.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith("/index.html");
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(page ? "./" : u.pathname, copy)); } return r; }).catch(() => caches.match(page ? "./" : u.pathname).then(r => r || Response.error()))); });
