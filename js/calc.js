/* Calculadora de automatización con IA para empresas. Todo se calcula en el navegador. */
(function(){
"use strict";
var BOOKING="https://calendar.app.google/4vXESbz1hK6KTVC2A";
var W3F="14d08db5-c3b8-4e7e-ab9b-5f097a81cf48";
var HKEY="ikigaia-calc-v1";
function track(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:t||p,event:true})}catch(_){}}
function $(id){return document.getElementById(id)}
function fmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")}
/* Tareas: [id, nombre, horas por persona y semana por defecto, parte del tiempo que la IA puede ahorrar (estimación orientativa)] */
var T=[
["write","Correos, documentos y actas",5,.45],
["info","Buscar, leer y resumir información",4,.4],
["data","Introducir, revisar y cruzar datos",4,.5],
["faq","Responder dudas de clientes o compañeros",3,.4],
["report","Informes, cuadros de mando y análisis",2,.35],
["content","Presentaciones y contenidos",2,.4]];
var ADOPT=[["Nadie la usa",.03],["Algunas personas, por su cuenta",.1],["Uso habitual, pero sin método común",.25],["Uso con método y procesos definidos",.5]];
var TARGET=.5;
var CATS=[[80,"Muy alto"],[60,"Alto"],[40,"Medio"],[20,"Bajo"],[0,"Muy bajo"]];
function cat(v){for(var i=0;i<CATS.length;i++)if(v>=CATS[i][0])return CATS[i][1];return"Muy bajo"}
var COL={"Muy alto":"#b23d12","Alto":"#c8461c","Medio":"#a67a12","Bajo":"#2f8f9c","Muy bajo":"#0e4d5c"};

function read(){var s={n:Math.max(1,+$("cN").value||1),cost:Math.max(0,+$("cCost").value||0),adopt:+document.querySelector("input[name=cAdopt]:checked").value,h:{}};T.forEach(function(t){s.h[t[0]]=+$("h_"+t[0]).value});return s}
function calc(s){var wk=4.33,pot=0,hrs=0;T.forEach(function(t){pot+=s.h[t[0]]*t[3];hrs+=s.h[t[0]]});
 var potM=pot*wk*s.n,share=Math.min(100,Math.round(pot/20*100)),cur=ADOPT[s.adopt][1],tgt=Math.max(cur,TARGET);
 var today=potM*cur,after=potM*tgt,gain=after-today;
 return{hrs:hrs,potM:potM,share:share,today:today,after:after,gain:gain,eurT:today*s.cost,eurA:after*s.cost,eurGainY:gain*s.cost*12,fte:gain/150,cur:cur,tgt:tgt}}

function render(){var s=read(),r=calc(s);
 T.forEach(function(t){$("v_"+t[0]).textContent=s.h[t[0]]+" h"});
 $("cHrs").textContent=r.hrs+" h/semana por persona en estas tareas"+(r.hrs>40?" (revisa: supera una jornada)":"");
 var c=cat(r.share);
 var max=Math.max(r.after,1),bw=function(v){return Math.max(2,Math.round(v/max*100))};
 $("cOut").innerHTML=
 '<div class="ckpis"><div><span class="klbl">Potencial de automatización</span><b style="color:'+COL[c]+'">'+c+'</b><em>'+r.share+'/100</em><small>Qué parte de la jornada de cada persona puede hacer o acelerar la IA.</small></div>'+
 '<div><span class="klbl">Horas que recuperáis hoy</span><b>'+fmt(r.today)+' h/mes</b><em>'+fmt(r.eurT)+' €/mes</em><small>Con vuestro nivel de uso actual de la IA.</small></div>'+
 '<div class="net"><span class="klbl">Con formación e implantación</span><b>'+fmt(r.after)+' h/mes</b><em>'+fmt(r.eurA)+' €/mes</em><small>Si el equipo la usa con método y procesos.</small></div></div>'+
 '<div class="cbars" role="img" aria-label="Horas recuperadas al mes: hoy '+fmt(r.today)+', con formación '+fmt(r.after)+'">'+
 '<div class="cbar"><span>Hoy</span><i style="width:'+bw(r.today)+'%;background:#ff6b3d"></i><b>'+fmt(r.today)+' h</b></div>'+
 '<div class="cbar"><span>Con formación</span><i style="width:'+bw(r.after)+'%;background:#0e4d5c"></i><b>'+fmt(r.after)+' h</b></div></div>'+
 '<div class="dflow"><span>Oportunidad que hoy no aprovecháis</span><b style="color:#c8461c">'+fmt(r.gain)+' h/mes</b><span class="arr">≈</span><b style="color:#0e4d5c">'+fmt(r.eurGainY)+' €/año</b><em>el equivalente a '+(function(f){var v=Math.round(f*10)/10;return String(v).replace(".",",")+(v===1?" persona":" personas")})(r.fte)+' a jornada completa</em></div>';
 return{s:s,r:r,c:c}}

function hist(){try{return JSON.parse(localStorage.getItem(HKEY)||"[]")}catch(_){return[]}}
function init(){var f=$("calc");if(!f)return;
 var started=false;
 f.addEventListener("input",function(){if(!started){started=true;track("calculadora/iniciada","Calculadora iniciada")}render()});
 render();
 var h=hist();if(h.length){var l=h[h.length-1];var p=document.createElement("p");p.className="dlast";p.textContent="Tu última estimación ("+l.d+"): hoy "+fmt(l.t)+" h/mes · con formación "+fmt(l.a)+" h/mes. Vuelve a calcular después de la formación para medir la mejora real.";f.parentNode.insertBefore(p,f)}
 $("cSave").addEventListener("click",function(){var x=render();var h=hist();h.push({d:new Date().toISOString().slice(0,10),t:Math.round(x.r.today),a:Math.round(x.r.after),adopt:x.s.adopt});try{localStorage.setItem(HKEY,JSON.stringify(h.slice(-12)))}catch(_){}
  this.textContent="Guardado ✓";track("calculadora/guardada","Estimación guardada")});
 $("cBook").addEventListener("click",function(){track("reserva/calculadora","Reserva desde calculadora")});
 $("cmail").addEventListener("submit",async function(ev){ev.preventDefault();var x=render(),b=ev.target.querySelector("button");b.disabled=true;
  var txt="Personas: "+x.s.n+" · Coste/hora: "+x.s.cost+" €\nUso actual: "+ADOPT[x.s.adopt][0]+"\nPotencial de automatización: "+x.c+" ("+x.r.share+"/100)\nHoy: "+fmt(x.r.today)+" h/mes ("+fmt(x.r.eurT)+" €/mes)\nCon formación e implantación: "+fmt(x.r.after)+" h/mes ("+fmt(x.r.eurA)+" €/mes)\nOportunidad: "+fmt(x.r.gain)+" h/mes · "+fmt(x.r.eurGainY)+" €/año\nHoras/semana por persona: "+T.map(function(t){return t[1]+" "+x.s.h[t[0]]}).join(", ");
  try{var rr=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:W3F,subject:"Calculadora empresas: "+fmt(x.r.gain)+" h/mes de oportunidad",from_name:"Calculadora IkigaIA",email:$("cMailIn").value.trim(),empresa:$("cCompany").value.trim(),estimacion:txt,consentimiento:"si"})});var j=await rr.json();if(!j.success)throw 0;
  ev.target.outerHTML='<p class="ok">¡Recibido! Te enviaremos el informe y una primera propuesta de por dónde empezar.</p>';track("calculadora/email","Calculadora por email")}catch(_){b.disabled=false;b.textContent="Reintentar"}});
}
if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
})();
