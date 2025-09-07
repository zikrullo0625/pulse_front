// public/sw.js
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
    // просто проксируем все запросы
    event.respondWith(fetch(event.request));
});
