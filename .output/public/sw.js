const CACHE = "fandogh-static-v2";
const PRECACHE = ["/brand/logo-en.png", "/favicon.png", "/shop/hero.jpg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((url) => cache.add(url).catch(() => undefined))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !isStatic(url.pathname)) return;
  event.respondWith(staleWhileRevalidate(request));
});

function isStatic(path) {
  return (
    path.startsWith("/brand/") ||
    path.startsWith("/shop/") ||
    path.startsWith("/favicon") ||
    path === "/apple-touch-icon.png" ||
    /\.(?:png|jpe?g|webp|svg|woff2)$/.test(path)
  );
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) void cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || network;
}
