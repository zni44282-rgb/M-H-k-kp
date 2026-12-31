const CACHE_NAME = 'kp-mhk-offline-4ad39147';
const CORE_ASSETS = [
  './',
  './index.html',
  './app.bin',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
const OPTIONAL_FONTS = [
  './font1.ttf', './font2.ttf', './font3.ttf',
  './font4.ttf', './font5.ttf', './font6.ttf'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE_ASSETS).then(function () {
        return Promise.all(
          OPTIONAL_FONTS.map(function (url) {
            return fetch(url).then(function (res) {
              if (res && res.ok) return cache.put(url, res);
            }).catch(function () {});
          })
        );
      });
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    }).then(function () {
      return self.clients.matchAll({ type: 'window' }).then(function (clients) {
        clients.forEach(function (client) {
          client.postMessage({ type: 'MHK_OFFLINE_READY' });
        });
      });
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      if (cached) {
        // Background refresh when online so updates propagate cleanly
        fetch(event.request).then(function (netRes) {
          if (netRes && netRes.ok) {
            caches.open(CACHE_NAME).then(function (c) { c.put(event.request, netRes); });
          }
        }).catch(function () {});
        return cached;
      }
      return fetch(event.request).then(function (netRes) {
        if (netRes && netRes.ok) {
          var copy = netRes.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(event.request, copy); });
        }
        return netRes;
      }).catch(function () {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
