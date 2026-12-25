/* Start ohne Empfang: immer zuerst das Netz, nur bei Ausfall die letzte Fassung. */
var C = "trainingslog-1";
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.add("./"); })); self.skipWaiting();
});
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.mode !== "navigate") return;
  e.respondWith(Promise.race([
    fetch(e.request).then(function (r) {
      if (r.ok) { var k = r.clone(); caches.open(C).then(function (c) { c.put("./", k); }); }
      return r;
    }),
    new Promise(function (_, ab) { setTimeout(ab, 3000); })
  ]).catch(function () { return caches.match("./"); }));
});
