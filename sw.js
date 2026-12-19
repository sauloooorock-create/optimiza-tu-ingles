/* Service Worker de Optimiza tu inglés v2 — soporte 100 % offline */
var CACHE = "optimiza-ingles-v2";
var ASSETS = [
  "./",
  "./index.html",
  "./app.js",
  "./data1.js",
  "./data2.js",
  "./data3.js",
  "./data4.js",
  "./data5.js",
  "./data6.js",
  "./dict.js",
  "./manifest.json",
  "./icon.svg"
];

self.addEventListener("install", function (ev) {
  ev.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (ev) {
  ev.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (ev) {
  if (ev.request.method !== "GET") return;
  ev.respondWith(
    caches.match(ev.request).then(function (cached) {
      if (cached) return cached;
      return fetch(ev.request).then(function (res) {
        if (res && res.status === 200 && res.type !== "opaque") {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(ev.request, copy); }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match("./index.html");
      });
    })
  );
});
