// Makes the app open offline. Workspace data itself lives in PowerSync's local database.

const CACHE = "orbit"; // Also deleted by signOut() in lib/sync.ts.
const PAGE = "/";
const POWERSYNC_WORKER = "/@powersync/worker.js";

// PowerSync's filenames change between releases, so follow the references from
// its worker. "mc-" builds are only used by encrypted databases.
async function cachePowerSync(cache) {
  const files = new Set([POWERSYNC_WORKER]);
  // A Set also iterates entries added during the loop.
  for (const file of files) {
    if (file === POWERSYNC_WORKER || !(await cache.match(file)))
      await cache.add(file);
    if (file.endsWith(".wasm")) continue;
    const source = await (await cache.match(file)).text();
    for (const [, path] of source.matchAll(
      /"((?:\.\/|assets\/)(?!mc-)[\w-]+\.(?:js|wasm))"/g,
    ))
      files.add(new URL(path, self.location.origin + file).pathname);
  }
  return files;
}

async function cacheWorkspace() {
  const page = await fetch(PAGE);
  // An expired session redirects to /landing, which must not be stored as the workspace.
  if (!page.ok || page.redirected) return;
  const cache = await caches.open(CACHE);
  const html = await page.clone().text();
  const assets = new Set(html.match(/\/_next\/static\/[^"'\\\s]+/g));
  for (const asset of assets)
    if (!(await cache.match(asset))) await cache.add(asset);
  const powerSync = await cachePowerSync(cache);
  // Stored last, so a cached page always has the assets it needs.
  await cache.put(PAGE, page);

  // Drop files from previous deployments.
  const current = new Set([PAGE, ...assets, ...powerSync]);
  for (const request of await cache.keys()) {
    const { pathname, search } = new URL(request.url);
    if (!current.has(pathname + search)) await cache.delete(request);
  }
}

async function cacheFirst(request) {
  return (await caches.match(request)) ?? fetch(request);
}

async function networkFirst(request, cacheKey) {
  try {
    return await fetch(request);
  } catch {
    return (await caches.match(cacheKey)) ?? Response.error();
  }
}

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);

self.addEventListener("message", (event) => {
  if (event.data === "cache-workspace")
    event.waitUntil(
      cacheWorkspace().catch((error) =>
        console.warn("Offline copy not updated", error),
      ),
    );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const { origin, pathname } = new URL(request.url);
  if (request.method !== "GET" || origin !== self.location.origin) return;

  if (pathname.startsWith("/_next/static/"))
    event.respondWith(cacheFirst(request));
  else if (
    pathname.startsWith("/@powersync/") ||
    (request.mode === "navigate" && pathname === PAGE)
  )
    event.respondWith(networkFirst(request, pathname));
});
