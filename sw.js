// sw.js - Modern Service Worker using Workbox patterns (vanilla implementation)
// ELMasry010: Offline shell for modern browsers.
// The PS4 browser ignores this (no SW support) and keeps using AppCache.

const CACHE_NAME = 'elmasry010-v2';
const CACHE_VERSION = '2.0.0';

// Files to precache on install
const PRECACHE_URLS = [
    './',
    './index.html',
    './cache.html',
    './manifest.json',
    './assets/background.jpg',
    './assets/favicon.png',
    './includes/css/layouts/index.css',
    './includes/css/layouts/compact.css',
    './includes/css/colors/default.css',
    './includes/css/colors/vibrant.css',
    './includes/js/storage.js',
    './includes/js/testMode.js',
    './includes/js/firmware.js',
    './includes/js/utilities.js',
    './includes/js/HENs.js',
    './includes/js/checkFw.js',
    './includes/js/initial.js',
    './includes/js/cache.js',
    './includes/js/deliverPayload.js',
    './includes/js/payloadsList.js',
    './includes/js/design.js',
    './includes/js/language.js',
    './includes/js/autoJbRetry.js',
    './includes/js/events.js',
    './includes/js/payloadsHandler.js',
    './includes/js/jailbreak.js',
    './includes/js/jailbreak-legacy.js',
    './includes/js/languages/ar.js',
    './includes/js/languages/en.js',
    './includes/js/early-init.js'
];

// Cache strategies
const STRATEGIES = {
    // Cache First - for static assets (CSS, JS, images, fonts)
    cacheFirst: async (request, cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
            const response = await fetch(request);
            if (response.ok) {
                cache.put(request, response.clone());
            }
            return response;
        } catch (err) {
            return new Response('Offline', { status: 503 });
        }
    },

    // Network First - for HTML pages (always fresh)
    networkFirst: async (request, cache) => {
        try {
            const response = await fetch(request);
            if (response.ok) {
                cache.put(request, response.clone());
            }
            return response;
        } catch (err) {
            const cached = await cache.match(request);
            if (cached) return cached;
            // Fallback to index.html for navigation requests
            if (request.mode === 'navigate') {
                return cache.match('./index.html');
            }
            return new Response('Offline', { status: 503 });
        }
    },

    // Stale While Revalidate - for API/data that can be slightly stale
    staleWhileRevalidate: async (request, cache) => {
        const cached = await cache.match(request);
        const fetchPromise = fetch(request).then(response => {
            if (response.ok) cache.put(request, response.clone());
            return response;
        }).catch(() => cached);
        return cached || fetchPromise;
    }
};

// Determine strategy based on request
function getStrategy(request) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // HTML pages - Network First
    if (request.mode === 'navigate' || pathname.endsWith('.html')) {
        return STRATEGIES.networkFirst;
    }

    // Static media - Cache First (JS/CSS/JSON deliberately excluded: they must update after deploys)
    if (pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/)) {
        return STRATEGIES.cacheFirst;
    }

    // Default - Stale While Revalidate
    return STRATEGIES.staleWhileRevalidate;
}

// Install event - precache core assets
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                // Use Promise.allSettled so one failure doesn't break everything
                return Promise.allSettled(
                    PRECACHE_URLS.map(url => cache.add(url).catch(err => {
                        console.warn('[SW] Failed to precache:', url, err);
                    }))
                );
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

// Fetch event - apply appropriate strategy
self.addEventListener('fetch', event => {
    const request = event.request;

    // Only handle GET requests
    if (request.method !== 'GET') return;

    // Only handle same-origin requests
    if (new URL(request.url).origin !== self.location.origin) return;

    // Skip chrome-extension and other non-http(s) schemes
    if (!request.url.startsWith('http')) return;

    const strategy = getStrategy(request);

    event.respondWith(
        (async () => {
            const cache = await caches.open(CACHE_NAME);
            return strategy(request, cache);
        })()
    );
});

// Message event - for communication with clients
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_VERSION });
    }
});

// Background Sync for failed requests (when supported)
self.addEventListener('sync', event => {
    if (event.tag === 'payload-retry') {
        event.waitUntil(retryFailedPayloads());
    }
});

async function retryFailedPayloads() {
    // Placeholder for future background sync implementation
    console.log('[SW] Background sync triggered');
}

// Periodic cache cleanup (optional)
self.addEventListener('periodicsync', event => {
    if (event.tag === 'cache-cleanup') {
        event.waitUntil(cleanupOldCaches());
    }
});

async function cleanupOldCaches() {
    const cache = await caches.open(CACHE_NAME);
    const keys = await cache.keys();
    const now = Date.now();
    const MAX_AGE = 30 * 24 * 60 * 60 * 1000; // 30 days

    for (const request of keys) {
        const response = await cache.match(request);
        if (response) {
            const dateHeader = response.headers.get('date');
            if (dateHeader) {
                const cacheDate = new Date(dateHeader).getTime();
                if (now - cacheDate > MAX_AGE) {
                    await cache.delete(request);
                }
            }
        }
    }
}