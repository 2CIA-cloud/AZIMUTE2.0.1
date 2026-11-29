const CACHE_NAME = 'azimute-app-shell-v4.8';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/tailwind.min.css',
  './css/base.css',
  './css/layout.css',
  './css/modules.css',
  './js/core/storage-state.js',
  './js/app.js',
  './js/modules/territory-units.js',
  './js/modules/orientation-orbe.js',
  './js/modules/map-layers.js',
  './js/modules/group-comms.js',
  './js/modules/drones-reports.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});