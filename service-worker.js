// ============================================================================
// service-worker.js — Minimal cache-first app shell so the installed PWA
// works offline. Bump CACHE_NAME whenever any precached file changes so
// clients pick up the new version instead of serving stale assets forever.
// ============================================================================
'use strict';

const CACHE_NAME = 'red-book-road-v5'; // bumped: painted map for Frodo & Sam
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/game-engine.js',
  './js/data.js',
  './js/icons.js',
  './js/map.js',
  './js/illustrated-map.js',
  './js/battle-scene.js',
  './js/app.js',
  './assets/maps/middle-earth.webp',
  './assets/backdrops/shire.jpg',
  './assets/sprites/frodo-sam.webp',
  './assets/sprites/black-rider.webp',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache-first, falling back to network, and re-caching whatever the network
// returns so the app shell stays fresh without needing a rebuild every time.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200){
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached); // offline and not precached: nothing we can do
    })
  );
});
