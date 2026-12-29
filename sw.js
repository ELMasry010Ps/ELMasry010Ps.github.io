// sw.js - Service Worker with Workbox-inspired patterns for ELMasry010
// ELMasry010: Offline shell for PS4 browser (limited SW support)
// Provides offline caching for static assets and fallback for navigation

const CACHE_NAME = 'elmasry010-v2';
const CACHE_VERSION = '2.3.0';
// Single cache id: install/precache, fetch and maintenance must agree on it
const CURRENT_CACHE = CACHE_NAME + '-' + CACHE_VERSION;

// === Precise precache list (version-busted URLs should be updated in build step) ===
const PRECACHE_URLS = [
    // HTML & app shell
    './',
    './index.html',
    './cache.html',
    // Manifest & web app metadata
    './manifest.json',
    // Core CSS (layouts + colors)
    './includes/css/layouts/index.css',
    './includes/css/layouts/compact.css',
    './includes/css/colors/default.css',
    './includes/css/colors/vibrant.css',
    // Core JS modules (small, essential for init)
    './includes/js/storage.js',
    './includes/js/testMode.js',
    './includes/js/early-init.js',
    // Static assets
    './assets/background.jpg',
    './assets/favicon.png',
];

// === Cache name with version for cache busting ===
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CURRENT_CACHE)
            .then(cache => {
                // Use Promise.allSettled so one failure doesn't break install
                return Promise.allSettled(
                    PRECACHE_URLS.map(url => cache.add(url).catch(err => {
                        console.warn('[SW] Failed to precache:', url, err);
                    }))
                );
            })
            // Activate the new SW immediately so pages control is instant
            .then(() => self.skipWaiting())
    );
});

// === Clean up old caches on activate ===
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => {
                // Delete every cache except the current one (old versions
                // share the CACHE_NAME prefix and would survive a version bump)
                return Promise.all(
                    keys
                        .filter(key => key !== CURRENT_CACHE)
                        .map(key => caches.delete(key))
                );
            })
            // Claim clients so the SW controls all pages immediately
            // (no forced client.navigate: reloading tabs mid-use breaks the exploit flow)
            .then(() => self.clients.claim())
    );
});

// === Fetch event: apply strategy based on URL pathname ===
const STRATEGIES = {
    // Cache First - for static assets that don't change often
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
            console.error('[SW] Cache-first fetch failed:', err);
            return new Response('Offline', { status: 503 });
        }
    },

    // Network First - for HTML pages (always get fresh content, fallback to cache)
    networkFirst: async (request, cache) => {
        try {
            const response = await fetch(request);
            if (response.ok) {
                // Clone and store in cache for offline fallback
                const responseClone = response.clone();
                cache.put(request, responseClone).catch(err =>
                    console.warn('[SW] Failed to cache network response:', err)
                );
            }
            return response;
        } catch (err) {
            // Fallback to cache when network is unavailable
            const cached = await cache.match(request);
            if (cached) return cached;
            // For navigation requests, fallback to index.html
            if (request.mode === 'navigate') {
                try {
                    const indexResponse = await fetch('./index.html');
                    if (indexResponse.ok) {
                        const cloned = indexResponse.clone();
                        cache.put(request, cloned);
                    }
                    return indexResponse;
                } catch (e) {
                    console.error('[SW] Network-first fallback failed:', e);
                }
            }
            return new Response('Offline', { status: 503 });
        }
    },

    // Stale While Revalidate - for scripts/JSON that can be slightly stale
    staleWhileRevalidate: async (request, cache) => {
        const cached = await cache.match(request);
        const fetchPromise = fetch(request).then(response => {
            if (response.ok) {
                cache.put(request, response.clone());
            }
            return response;
        }).catch(() => cached);
        return cached || fetchPromise;
    }
};

function getStrategy(request) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Navigation requests or .html - Network First
    if (request.mode === 'navigate' || pathname.endsWith('.html')) {
        return STRATEGIES.networkFirst;
    }

    // Preferred media types - Cache First
    if (pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|webp|avif)$/)) {
        return STRATEGIES.cacheFirst;
    }

    // JS and CSS - Stale While Revalidate (update in background)
    if (pathname.match(/\.(js|css)(\?.*)?$/)) {
        return STRATEGIES.staleWhileRevalidate;
    }

    // Fonts - Cache First
    if (pathname.match(/\.(woff|woff2|ttf|eot)(\?.*)?$/)) {
        return STRATEGIES.cacheFirst;
    }

    // Default - Stale While Revalidate
    return STRATEGIES.staleWhileRevalidate;
}

self.addEventListener('fetch', event => {
    const request = event.request;

    // Only handle GET requests
    if (request.method !== 'GET') return;

    // Only handle HTTP/HTTPS requests same-origin
    if (!request.url.startsWith('http')) return;
    try {
        const parsed = new URL(request.url);
        if (parsed.origin !== self.location.origin && parsed.origin !== 'null') return;
    } catch (e) {
        return;
    }

    const strategy = getStrategy(request);

    event.respondWith(
        (async () => {
            const cache = await caches.open(CURRENT_CACHE);
            return strategy(request, cache);
        })()
    );
});

// === Message event: client <-> SW communication ===
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    if (event.data && event.data.type === 'GET_VERSION') {
        try {
            event.ports[0].postMessage({ version: CACHE_VERSION });
        } catch (e) {
            // No port listener, ignore
        }
    }
    if (event.data && event.data.type === 'PRECACHE_UPDATE') {
        // Client asked to update a precache URL
        const { url, revision } = event.data;
        // Could trigger a rebuild/redeploy flow here
        console.log('[SW] Precache update requested:', url, revision);
    }
});

// === Background Sync for payload retry (when PS4 browser supports it) ===
self.addEventListener('sync', event => {
    if (event.tag === 'payload-retry') {
        event.waitUntil(retryFailedPayloads());
    }
    if (event.tag === 'cache-cleanup') {
        event.waitUntil(cleanupOldCaches());
    }
});

async function retryFailedPayloads() {
    console.log('[SW] Background sync: retrying failed payload loads');
    // In a real implementation, this would queue payload requests
    // that failed due to network issues and retry them when back online.
    // PS4 browser limitations mean this is mostly non-functional for ELF/bin payloads,
    // but we keep the skeleton for future use.
}

// === Periodic cache management ===
self.addEventListener('periodicsync', event => {
    if (event.tag === 'cache-maintenance') {
        event.waitUntil(maintainCache());
    }
});

async function maintainCache() {
    const cache = await caches.open(CURRENT_CACHE);
    const keys = await cache.keys();
    const now = Date.now();
    // Keep only recent entries (90 days max)
    const MAX_AGE = 90 * 24 * 60 * 60 * 1000;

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
    console.log('[SW] Cache maintenance completed, kept', keys.length, 'entries');
}
