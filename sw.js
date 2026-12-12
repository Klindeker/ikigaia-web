/* IkigaIA service worker: la app funciona sin conexión con lo ya visitado. */
var V="ikigaia-v1";
var CORE=["/","/app","/test","/diagnostico","/aprende","/calculadora","/css/site.css","/js/pwa.js","/js/app.js","/js/test.js","/js/diag.js","/js/ruta.js","/img/icon-192.png","/img/favicon.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(k){k.put(r,c)});return res}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("/app")})}));return}
 e.respondWith(caches.match(r).then(function(m){var f=fetch(r).then(function(res){if(res.ok){var c=res.clone();caches.open(V).then(function(k){k.put(r,c)})}return res}).catch(function(){return m});return m||f}));
});
