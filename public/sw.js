/* Lëkurësi Castle - Service Worker */
const CACHE = 'lekuresi-castle-v2';
const PRECACHE_URLS = ['/en', '/sq', '/it', '/fr', '/zh', '/en/guides', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  // Let the browser handle the standalone maps without the cached homepage fallback.
  const url = new URL(request.url);
  if (
    url.origin === self.location.origin &&
    /^\/(?:en|sq|it|fr|zh)\/saranda-travel-map(?:\/|\.html|\/index\.html)?$/.test(url.pathname)
  ) return;

  // HTML 导航：网络优先，失败回退缓存
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('/sq'))
        )
    );
    return;
  }

  // 静态资源：缓存优先，网络后备并更新缓存
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          return response;
        })
        .catch(() => cached);
    })
  );
});
