// ============================================================================
// service-worker.js — Minimal cache-first app shell so the installed PWA
// works offline. Bump CACHE_NAME whenever any precached file changes so
// clients pick up the new version instead of serving stale assets forever.
// ============================================================================
'use strict';

const CACHE_NAME = 'red-book-road-v27'; // bumped: Frodo and Sam solo sprites, cave troll, Uruks, Balin's tomb, victory films, defeat pictures
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './css/sprites.css',
  './js/game-engine.js',
  './js/best-run.js',
  './js/settings.js',
  './js/data.js',
  './js/icons.js',
  './js/illustrated-map.js',
  './js/battle-scene.js',
  './js/app.js',
  './assets/maps/middle-earth.webp',
  './assets/backdrops/shire.jpg',
  './assets/sprites/frodo-sam.webp',
  './assets/sprites/frodo.webp',
  './assets/sprites/sam.webp',
  './assets/sprites/black-rider.webp',
  './assets/backdrops/weathertop.jpg',
  './assets/backdrops/rivendell.jpg',
  './assets/backdrops/moria.jpg',
  './assets/backdrops/balins-tomb.jpg',
  './assets/backdrops/amon-hen.jpg',
  './assets/backdrops/helms-deep.jpg',
  './assets/backdrops/dead-marshes.jpg',
  './assets/backdrops/minas-tirith.jpg',
  './assets/backdrops/mount-doom.jpg',
  './assets/backdrops/rohan-plains.jpg',
  './assets/backdrops/fangorn.jpg',
  './assets/backdrops/isengard.jpg',
  './assets/backdrops/pelennor.jpg',
  './assets/backdrops/paths-of-dead.jpg',
  './assets/backdrops/black-gate.jpg',
  './assets/backdrops/orthanc-pinnacle.jpg',
  './assets/backdrops/zirakzigil.jpg',
  './assets/backdrops/west-gate.jpg',
  './assets/backdrops/ford-of-bruinen.jpg',
  './assets/backdrops/emyn-muil.jpg',
  './assets/backdrops/cirith-ungol.jpg',
  './assets/backdrops/tower-cirith-ungol.jpg',
  './assets/backdrops/pelargir.jpg',
  './assets/backdrops/meduseld.jpg',
  './assets/sprites/witch-king.webp',
  './assets/sprites/nine-ringwraiths.webp',
  './assets/sprites/balrog.webp',
  './assets/sprites/ugluk.webp',
  './assets/sprites/uruk-band.webp',
  './assets/sprites/saruman.webp',
  './assets/sprites/gollum.webp',
  './assets/sprites/sauron.webp',
  './assets/sprites/merry-pippin.webp',
  './assets/sprites/merry-pippin-pre-rohan-gondor.webp',
  './assets/sprites/merry-pippin-isengard.webp',
  './assets/sprites/grishnakh.webp',
  './assets/sprites/wormtongue.webp',
  './assets/sprites/three-hunters.webp',
  './assets/sprites/king-of-the-dead.webp',
  './assets/sprites/corsairs.webp',
  './assets/sprites/mouth-of-sauron.webp',
  './assets/sprites/shagrat.webp',
  './assets/sprites/cave-troll.webp',
  './assets/sprites/shelob.webp',
  './assets/sprites/watcher.webp',
  './assets/sprites/boromir.webp',
  './assets/sprites/gandalf.webp',
  './assets/sprites/gandalf-white.webp',
  './assets/endings/green-dragon.jpg',
  './assets/endings/coronation.jpg',
  './assets/endings/grey-havens.jpg',
  './assets/endings/sauron-victorious.jpg',
  './assets/endings/burning-shire.jpg',
  './assets/endings/minas-tirith-ruins.jpg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];
// Same URLs as the <link> tags in index.html.
const FONT_STYLESHEETS = [
  'https://fonts.googleapis.com/css2?family=Jersey+25&display=swap'
];

// Best effort: a blocked or unreachable font host must not fail the install,
// the page falls back to monospace.
function precacheFonts(cache){
  return Promise.allSettled(FONT_STYLESHEETS.map(async (url) => {
    const response = await fetch(url);
    if (!response.ok) return;
    const css = await response.clone().text();
    await cache.put(url, response);
    // A set: subsets may share a file, and addAll rejects duplicates.
    const files = new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]));
    await cache.addAll([...files]);
  }));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS).then(() => precacheFonts(cache)))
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
  // Victory films are streamed in ranges, which the cache can't answer, and are
  // too big to precache. Offline, the ending's still picture shows instead.
  if (event.request.headers.has('range') || event.request.destination === 'video') return;
  event.respondWith(
    // ignoreVary: the precached font files were fetched with other headers.
    caches.match(event.request, { ignoreVary: true }).then((cached) => {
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
