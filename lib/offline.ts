/** Asks the service worker to store the signed-in workspace for offline use. */
export async function cacheWorkspace() {
  // Development filenames are not hashed, so caching them would serve stale code.
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator))
    return;
  await navigator.serviceWorker.register("/sw.js");
  const { active } = await navigator.serviceWorker.ready;
  active?.postMessage("cache-workspace");
}
