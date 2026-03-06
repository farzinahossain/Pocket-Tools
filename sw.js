/* =============================================
   Pocket Tools — Service Worker
   ⚠️  Keep CACHE_NAME version in sync with
       APP.version in js/app.js
   ============================================= */

const CACHE_NAME = 'pocket-tools-v1.0.0'; // sync with APP.version

const PRECACHE = [
    'index.html',
    'qrcode.html',
    'watermark.html',
    'password.html',
    'ai-tools.html',
    'css/style.css',
    'js/app.js',
    'manifest.json',
    'icons/icon.svg',
    'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
];

// Install — cache app shell
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE))
    );
    self.skipWaiting();
});

// Activate — delete old caches
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((k) => k !== CACHE_NAME)
                    .map((k) => caches.delete(k))
            )
        )
    );
    self.clients.claim();
});

// Fetch — cache-first, fall back to network
self.addEventListener('fetch', (e) => {
    // Skip non-GET and chrome-extension requests
    if (e.request.method !== 'GET' || e.request.url.startsWith('chrome-extension')) return;

    e.respondWith(
        caches.match(e.request).then((cached) => {
            if (cached) return cached;
            return fetch(e.request).then((response) => {
                // Cache successful same-origin responses
                if (response && response.status === 200 && response.type === 'basic') {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
                }
                return response;
            });
        })
    );
});
