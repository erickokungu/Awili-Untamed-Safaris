// Awili Admin PWA Service Worker
// Enables native "Install App" on Android/Chrome/Edge.
// Strictly skips cross-origin requests (Cloudinary images, Google Fonts, etc.) and /api/* calls
// so CSP connect-src 'self' never interferes with external images and API data is always live.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api/')
  ) {
    return;
  }
  event.respondWith(fetch(event.request));
});
