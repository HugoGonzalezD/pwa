const CACHE_NAME = 'pwa2-static-v1';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/lib1.js',
  '/lib2.js',
  '/homescreen144.png',
  '/homescreen192.png'
];

// Install: precache
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
});

// Activate: limpiar caches viejos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if (key !== CACHE_NAME) return caches.delete(key);
      })
    )).then(() => self.clients.claim())
  );
});

// Fetch: navegación -> network-first, assets -> cache-first
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // Navegaciones (página) -> intentar red de primero, fallback a cache
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(response => {
        // actualizar cache
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match('/index.html'))
    );
    return;
  }

  // Recursos estáticos: cache-first
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // opcional: cachear respuestas válidas
        if (!response || response.status !== 200 || response.type !== 'basic') return response;
        const respClone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, respClone));
        return response;
      }).catch(() => {
        // fallback: si es imagen, podrías devolver una imagen offline, aquí devolvemos index
        return caches.match('/index.html');
      });
    })
  );
});

// Mensajes desde la página (por ejemplo para forzar skipWaiting)
self.addEventListener('message', event => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});
