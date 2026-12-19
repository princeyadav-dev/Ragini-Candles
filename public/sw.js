/* Ragini Candles service worker.
   Hosting par yeh file site ke ROOT me rehti hai (public/sw.js)
   taaki poori site offline cache ho sake. */
var CACHE = "ragini-candles-v1";
var CORE = ["./", "./index.html", "./images/logo.png", "./images/hero.jpg"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(CORE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k!==CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method!=="GET") return;
  e.respondWith(fetch(e.request).then(function(res){
    var copy=res.clone();
    caches.open(CACHE).then(function(c){ c.put(e.request,copy); });
    return res;
  }).catch(function(){ return caches.match(e.request); }));
});
