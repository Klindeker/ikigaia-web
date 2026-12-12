/* Registro de la app instalable y botón «Instalar la app». */
(function(){
"use strict";
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(function(r){r.update()}).catch(function(){});var had=!!navigator.serviceWorker.controller,done=false;navigator.serviceWorker.addEventListener("controllerchange",function(){if(had&&!done){done=true;location.reload()}})})}
var standalone=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
if(standalone){document.documentElement.classList.add("is-app");return}
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
var deferred=null;
function track(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:t,event:true})}catch(_){}}
function dismissed(){try{return localStorage.getItem("ikigaia-pwa-no")==="1"}catch(_){return false}}
function bar(){
 if(dismissed()||document.getElementById("pwabar"))return;
 var d=document.createElement("div");d.id="pwabar";d.className="pwabar";d.setAttribute("role","region");d.setAttribute("aria-label","Instalar la app");
 d.innerHTML='<img src="/img/icon-192.png" alt="" width="40" height="40"><div><b>Instala la app IkigaIA</b><span>'+(ios?'Pulsa <b>Compartir</b> y luego <b>Añadir a pantalla de inicio</b>.':'Tu nivel en IA y tus cursos, siempre a mano.')+'</span></div>'+(ios?'':'<button type="button" class="btn" id="pwago">Instalar</button>')+'<button type="button" class="pwax" aria-label="Cerrar">×</button>';
 document.body.appendChild(d);
 d.querySelector(".pwax").onclick=function(){d.remove();try{localStorage.setItem("ikigaia-pwa-no","1")}catch(_){}};
 var go=d.querySelector("#pwago");if(go)go.onclick=install;
}
function install(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(c){track("app/instalar/"+c.outcome,"App: "+c.outcome);deferred=null;var b=document.getElementById("pwabar");if(b)b.remove()})}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;bar();document.querySelectorAll("[data-install]").forEach(function(b){b.hidden=false;b.onclick=install})});
window.addEventListener("appinstalled",function(){track("app/instalada","App instalada")});
if(ios&&/(^\/app)/.test(location.pathname))setTimeout(bar,1500);
window.IkPWA={install:install,ios:ios};
})();
