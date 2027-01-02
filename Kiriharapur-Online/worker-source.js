// build.cjs sets REVISION and FILES from this release and its assets.
const base = new URL(self.registration.scope);
const prefix = "kiriharapur:" + base.pathname + ":";
const cacheName = prefix + REVISION;
const entry = base.href;
const routes = new Set([entry, new URL("index.html", base).href]);
const files = new Set(FILES.map((f) => new URL(f, base).href));

const required = [entry, ...files];
async function fillCache() {
  const cache = await caches.open(cacheName);
  return cache.addAll(
    required.map((url) => new Request(url, { cache: "reload" })),
  );
}
self.addEventListener("install", (event) => {
  // Activate only after the whole offline set downloads successfully.
  event.waitUntil(fillCache().then(() => self.skipWaiting()));
});
// Only our own repair page may ask to restore the app cache. Never remove
// player preferences, other projects on this origin or an existing good cache.
self.addEventListener("message", (event) => {
  if (event.data !== "restore-village" || !event.ports[0] || !event.source?.url)
    return;
  const source = new URL(event.source.url);
  if (
    source.origin !== base.origin ||
    source.pathname !== base.pathname + "repair.html"
  )
    return;
  event.waitUntil(
    fillCache().then(
      () => event.ports[0].postMessage("ready"),
      () => event.ports[0].postMessage("failed"),
    ),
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

// Browsers send Range requests for audio, even when the song is already local.
async function audioRange(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || (!match[1] && !match[2])) return response;
  const body = await response.arrayBuffer(),
    size = body.byteLength;
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end =
    match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
  if (start > end || start >= size)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + size },
    });
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Length": String(end - start + 1),
      "Content-Range": "bytes " + start + "-" + end + "/" + size,
      "Accept-Ranges": "bytes",
    },
  });
}

// A weak connection must never block the installed application's first paint.
// A change to any file generates a new SW revision and a new complete cache.
async function respond(request, key) {
  const saved = await caches
    .open(cacheName)
    .then((c) => c.match(key))
    .catch(() => null);
  const range = request.headers.get("range");
  if (saved) return range ? audioRange(saved, range) : saved;
  if (key !== entry) return fetch(request);
  // Defensive recovery for evicted or disabled storage.
  try {
    const response = await fetch(request, {
      cache: "no-cache",
      signal: AbortSignal.timeout(9000),
    });
    if (response.ok) return response;
  } catch {}
  return new Response(
    '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kiriharapur Online</title><body style="background:#133834;color:#fff4dd;font:18px system-ui;padding:7%"><h1>Kiriharapur Online</h1><p>Reconnect to download the village, then wait for Solo ready offline.</p><a href="./" style="color:#ffc451">Try again</a></body></html>',
    {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
}
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== base.origin) return;
  // An editor replacement of a bundled song or cover gets a versioned
  // URL. Never serve the original asset for that replacement.
  if (url.searchParams.has("radio")) return;
  url.search = "";
  url.hash = "";
  if (request.headers.has("range") && !url.pathname.endsWith(".mp3")) return;
  if (request.mode === "navigate" && routes.has(url.href))
    event.respondWith(respond(request, entry));
  else if (files.has(url.href)) event.respondWith(respond(request, url.href));
});
