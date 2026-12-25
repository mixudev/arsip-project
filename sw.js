const CACHE_NAME = 'mixudev-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon.jpeg',
  './src/css/base/tokens.css',
  './src/css/base/reset.css',
  './src/css/base/typography.css',
  './src/css/layout/shell.css',
  './src/css/layout/responsive.css',
  './src/css/components/header.css',
  './src/css/components/sidebar.css',
  './src/css/components/project-card.css',
  './src/js/core/namespace.js',
  './src/js/core/icons.js',
  './src/js/modules/sidebar/sidebar.data.js',
  './src/js/modules/sidebar/sidebar.renderer.js',
  './src/js/modules/projects/projects.data.js',
  './src/js/modules/projects/projects.store.js',
  './src/js/modules/projects/projects.renderer.js',
  './src/js/app.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse.ok && new URL(event.request.url).origin === self.location.origin) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      });
    })
  );
});
