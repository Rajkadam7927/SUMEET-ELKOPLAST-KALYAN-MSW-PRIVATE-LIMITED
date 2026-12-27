const CACHE_NAME = "kdmc-tracker-shell-v1";
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))); self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Keep Google Apps Script/API requests network-only so task data is never served stale.
  if (url.hostname.includes("script.google.com") || url.hostname.includes("googleusercontent.com")) return;
  if (url.origin === self.location.origin) {
    event.respondWith(fetch(req).then(response => { if (response && response.ok) { const copy=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)); } return response; }).catch(() => caches.match(req).then(hit => hit || caches.match("./index.html"))));
  }
});
