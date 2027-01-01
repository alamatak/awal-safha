/* أول صفحة — service worker: كل حاجة متخزنة، فالتطبيق يفتح من غير نت. */
var CACHE = "awal-safha-v11";
var ASSETS = [
  "./",
  "./index.html",
  "./lessons.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon-180.png",
  "./photo.png",
  "./editor/index.html",
  "./editor/editor.css",
  "./editor/editor.js",
  "./editor/icon.svg",
  "./editor/manifest.webmanifest"
];
var EXTRA = [];

self.addEventListener("install", function (e) {
  e.waitUntil((async function () {
    var c = await caches.open(CACHE);
    await c.addAll(ASSETS);
    await Promise.all(EXTRA.map(function (u) {
      return c.add(u, { cache: "reload" }).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }

  if (url.origin !== self.location.origin) {
    if (EXTRA.indexOf(url.href) > -1) {
      e.respondWith(caches.match(url.href).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(url.href, copy); });
          return res;
        });
      }).catch(function () { return new Response("", { status: 504 }); }));
    }
    return;
  }

  // ملفات محرر الأكواد: تتخدم من الكاش زي ما هي (مش شل التطبيق)
  if (url.pathname.indexOf("/editor/") > -1) {
    e.respondWith((async function () {
      var c = await caches.open(CACHE);
      var hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try {
        var res = await fetch(req);
        if (res && res.ok) c.put(req, res.clone());
        return res;
      } catch (err) {
        return (await c.match("./editor/index.html")) || new Response("", { status: 504 });
      }
    })());
    return;
  }

  if (req.mode === "navigate") {
    e.respondWith((async function () {
      var c = await caches.open(CACHE);
      var hit = await c.match("./index.html");
      if (hit) return hit;
      try { return await fetch(req); } catch (err) {
        return (await c.match("./index.html")) || new Response("", { status: 504 });
      }
    })());
    return;
  }

  e.respondWith((async function () {
    var c = await caches.open(CACHE);
    var hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      var res = await fetch(req);
      if (res && res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      return new Response("", { status: 504 });
    }
  })());
});
