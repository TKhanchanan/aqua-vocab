const CACHE = "aquavocab-v2";
const SHELL = ["/", "/learn", "/review", "/games", "/sentence-builder", "/offline.html", "/manifest.webmanifest", "/icons/icon.svg"];
self.addEventListener("install", (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL))));
self.addEventListener("activate", (event) => event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("aquavocab-") && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== location.origin || new URL(event.request.url).pathname.startsWith("/api/")) return;
  const url = new URL(event.request.url);
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(async () => (await caches.match(url.pathname)) || caches.match("/offline.html")));
    return;
  }
  const isData = url.pathname.startsWith("/data/");
  event.respondWith(isData
    ? caches.open(CACHE).then(async (cache) => (await cache.match(event.request)) || fetch(event.request).then((response) => { cache.put(event.request, response.clone()); return response; }))
    : fetch(event.request).then((response) => { const clone = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, clone)); return response; }).catch(async () => (await caches.match(event.request)) || caches.match("/offline.html")));
});
