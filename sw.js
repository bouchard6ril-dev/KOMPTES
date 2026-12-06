
const CACHE = 'komptes-v3-8-visual1';

const FILES = [
  './index.html',
  './test/sunset-original.css',
  './src/budget-client.js',
  './src/reconcile.js',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/logo-principal.png',
  './assets/horizon-explore.webp',
  './assets/horizon-dates.webp',
  './assets/horizon-evolution.webp',
  './assets/horizon-gains.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key =>
          key.startsWith('komptes-') && key !== CACHE
        ).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (
    event.request.method !== 'GET' ||
    !event.request.url.startsWith(self.registration.scope)
  ) return;

  if (new URL(event.request.url).pathname.startsWith(new URL('./test/',self.registration.scope).pathname) && new URL(event.request.url).pathname !== new URL('./test/sunset-original.css',self.registration.scope).pathname) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(new URL('./index.html', self.registration.scope))
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .catch(() => caches.match(event.request,{ignoreSearch:true}))
  );
});
