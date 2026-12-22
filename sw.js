// ELMasry010 service worker: offline shell for modern browsers.
// The PS4 browser ignores this (no SW support) and keeps using AppCache.
var CACHE = 'elmasry010-v1';

var SHELL = [
    './',
    './index.html',
    './cache.html',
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
    './includes/js/languages/en.js'
];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE).then(function (cache) {
            // partial precache: one missing file must not fail the whole install
            return Promise.all(SHELL.map(function (url) {
                return cache.add(url).catch(function () {});
            }));
        }).then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(keys.map(function (k) {
                return k === CACHE ? null : caches.delete(k);
            }));
        }).then(function () { return self.clients.claim(); })
    );
});

self.addEventListener('fetch', function (event) {
    var req = event.request;
    if (req.method !== 'GET') return;
    if (new URL(req.url).origin !== self.location.origin) return;

    // network first (fresh after every deploy), SW cache as offline fallback
    event.respondWith(
        fetch(req).then(function (res) {
            if (res && res.ok && !res.redirected) {
                var copy = res.clone();
                caches.open(CACHE).then(function (c) { c.put(req, copy); });
            }
            return res;
        }).catch(function () {
            return caches.match(req).then(function (hit) {
                if (hit) return hit;
                if (req.mode === 'navigate') return caches.match('./index.html');
                return new Response('', { status: 504, statusText: 'Offline' });
            });
        })
    );
});
