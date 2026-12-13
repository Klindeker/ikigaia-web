/* IkigaIA service worker: siempre intenta la versión más reciente; usa la copia guardada solo sin conexión. */
var V="ikigaia-v22";
var CORE=["/","/app","/test","/aprende","/css/site.css","/js/pwa.js","/js/app.js","/js/path.js","/js/catalog.js","/js/mascot.js","/js/quizzes.js","/js/test.js","/js/ruta.js","/img/icon-192.png","/img/favicon.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(new Request(u,{cache:"reload"})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){if(res.ok){var c=res.clone();caches.open(V).then(function(k){k.put(r,c)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==="navigate"?caches.match("/app"):undefined)})}));
});
