// build.cjs supplies REVISION and FILES based on the exact release contents.
// Scope all storage and interception to this game even on shared github.io origins.
const base = new URL(self.registration.scope);
const prefix = "kiriharapur:" + base.pathname + ":";
const cacheName = prefix + REVISION;
const entry = base.href;
const routes = new Set([entry, new URL("index.html", base).href]);
const files = new Set(FILES.map((f) => new URL(f, base).href));

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      // The entry already includes the renderer, code, 3D world, art and both tracks.
      await cache.addAll(
        [entry, ...files].map((url) => new Request(url, { cache: "reload" })),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter(
        (k) => k.startsWith(prefix) && k !== cacheName,
      );
      await Promise.all(old.map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

// Prefer the current published game when online. Never cache an invite URL,
// admin responses, chat, embedded players or an HTML error page as the game.
async function game(request) {
  const cache = await caches.open(cacheName).catch(() => null);
  if (!cache) return fetch(request);
  try {
    const response = await fetch(request, { cache: "no-cache" });
    if (
      response.ok &&
      !response.redirected &&
      response.headers.get("content-type")?.includes("text/html")
    ) {
      const copy = response.clone();
      try {
        await cache.put(entry, copy);
      } catch {
        /* Keep the network copy usable if storage is full. */
      }
    }
    if (response.ok) return response;
    return (await cache.match(entry)) || response;
  } catch (error) {
    const saved = await cache.match(entry);
    if (saved) return saved;
    throw error;
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== base.origin) return;
  url.search = "";
  url.hash = "";
  if (request.mode === "navigate" && routes.has(url.href)) {
    event.respondWith(game(request));
  } else if (files.has(url.href)) {
    event.respondWith(
      caches
        .open(cacheName)
        .then((cache) => cache.match(url.href))
        .catch(() => null)
        .then((saved) => saved || fetch(request)),
    );
  }
});
