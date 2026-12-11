/* Medición de impacto de charlas y talleres: encuesta anónima (antes/después), creación de sesiones con QR e informe. */
(function(){
"use strict";
var FORM="https://docs.google.com/forms/d/e/1FAIpQLSfG1wUp2X9cu5u9YGw1XfuR6_ThkbTcTHbm7vutaR1iKVenKw/formResponse";
var E={sesion:"entry.678769437",momento:"entry.700568431",p1:"entry.1840774743",p2:"entry.2003105150",p3:"entry.138608685",p4:"entry.865736670",p5:"entry.956971920"};
/* [id, pregunta, etiqueta baja, etiqueta alta, invertida (menos es mejor), nombre corto para el informe] */
var Q=[
["p1","¿Cuánto te preocupa que la IA afecte a tu futuro profesional?","Nada","Mucho",true,"Preocupación por la IA"],
["p2","¿Ves la IA más como una amenaza o como una oportunidad para ti?","Amenaza","Oportunidad",false,"La ve como una oportunidad"],
["p3","¿Sabes qué trabajos y roles existen relacionados con la IA?","Nada","Mucho",false,"Conoce los roles de la IA"],
["p4","¿Sabes por dónde empezar a formarte en IA?","Nada","Totalmente",false,"Sabe por dónde empezar"],
["p5","¿Te sientes capaz de usar la IA en tus estudios o tu trabajo?","Nada","Totalmente",false,"Se siente capaz de usarla"]];
function track(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:t||p,event:true})}catch(_){}}
function $(id){return document.getElementById(id)}
function esc(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function clean(c){return String(c||"").toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,24)}

/* ---------- Encuesta para asistentes ---------- */
function survey(){var box=$("enc");if(!box)return;var u=new URLSearchParams(location.search);var code=clean(u.get("s")),mom=u.get("f")==="despues"?"despues":"antes";var A={};
 function ask(){box.innerHTML='<h3>Introduce el código de la sesión</h3><p class="qn">Te lo dará la persona que imparte la charla.</p><div class="orow"><input id="encCode" type="text" maxlength="24" placeholder="Por ejemplo: TOMILLO-1215" aria-label="Código de la sesión"><button class="btn" type="button" id="encGo">Empezar</button></div>';
  $("encGo").onclick=function(){var c=clean($("encCode").value);if(c){code=c;form()}}}
 function form(){var html='<p class="tag">'+(mom==="antes"?"Antes de la sesión":"Después de la sesión")+' · '+esc(code)+'</p><h3>'+(mom==="antes"?"Antes de empezar, cuéntanos cómo lo ves":"Y ahora, ¿cómo lo ves?")+'</h3><p class="qn">Es anónima: no te pedimos nombre ni email. Solo tarda un minuto.</p>';
  Q.forEach(function(q,i){html+='<div class="pq2"><p class="pql">'+(i+1)+'. '+q[1]+'</p><div class="scale" role="group" aria-label="'+esc(q[1])+'"><span>'+q[2]+'</span>'+[1,2,3,4,5].map(function(v){return'<button type="button" data-q="'+q[0]+'" data-v="'+v+'" aria-label="'+v+'">'+v+'</button>'}).join("")+'<span>'+q[3]+'</span></div></div>'});
  html+='<div class="nav"><span></span><button class="btn" type="button" id="encSend">Enviar</button></div><p class="dwarn" id="encWarn" hidden>Responde las cinco preguntas.</p>';box.innerHTML=html;
  box.onclick=function(ev){var b=ev.target.closest("button[data-q]");if(!b)return;A[b.dataset.q]=+b.dataset.v;b.parentNode.querySelectorAll("button").forEach(function(o){o.classList.toggle("on",o===b)})};
  $("encSend").onclick=send}
 function send(){if(Q.some(function(q){return!A[q[0]]})){$("encWarn").hidden=false;return}
  var b=$("encSend");b.disabled=true;b.textContent="Enviando…";
  var body=new URLSearchParams();body.append(E.sesion,code);body.append(E.momento,mom);Q.forEach(function(q){body.append(E[q[0]],String(A[q[0]]))});
  fetch(FORM,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body.toString()}).then(done,function(){b.disabled=false;b.textContent="Reintentar"})}
 function done(){track("impacto/encuesta/"+mom,"Encuesta de impacto: "+mom);var key="ikigaia-enc-"+code;var prev=null;
  try{if(mom==="antes")localStorage.setItem(key,JSON.stringify(A));else prev=JSON.parse(localStorage.getItem(key)||"null")}catch(_){}
  var html='<h3>¡Gracias!</h3>';
  if(mom==="antes")html+='<p class="lede">Tu respuesta se ha guardado. Al final de la sesión te pediremos que respondas otra vez para ver qué ha cambiado.</p>';
  else{html+='<p class="lede">Tu respuesta se ha guardado.</p>';
   if(prev){html+='<div class="sec"><h3>Tu cambio personal</h3><ul class="dtl">'+Q.map(function(q){var a=prev[q[0]],d=A[q[0]],better=q[4]?d<a:d>a;return'<li><b>'+q[5]+'</b><span>Antes '+a+' → ahora '+d+(a===d?'':better?' · ¡mejora!':'')+'</span></li>'}).join("")+'</ul></div>'}
   html+='<div class="cta dcta"><h3>¿Quieres dar el siguiente paso?</h3><p>Descubre cuánto te afecta la IA y qué formación gratuita te conviene.</p><a class="btn" href="diagnostico.html">Hacer mi diagnóstico</a> <a class="btn line" style="color:#fff" href="aprende.html">Ver cursos gratis</a></div>'}
  box.innerHTML=html;box.scrollIntoView({behavior:"smooth",block:"start"})}
 if(code)form();else ask()}

/* ---------- Crear sesión (para quien imparte) ---------- */
function qrSvg(text){if(!window.qrcode)return"";var q=qrcode(0,"M");q.addData(text);q.make();return q.createSvgTag({cellSize:6,margin:2,scalable:true})}
function creator(){var f=$("crea");if(!f)return;
 f.addEventListener("submit",function(ev){ev.preventDefault();var org=clean($("creaOrg").value).slice(0,14)||"SESION";var d=$("creaDate").value||new Date().toISOString().slice(0,10);
  var code=org+"-"+d.slice(5,7)+d.slice(8,10);var base=location.origin+location.pathname.replace(/impacto(\.html)?$/,"")+"encuesta";
  var la=base+"?s="+code+"&f=antes",ld=base+"?s="+code+"&f=despues";
  $("creaOut").innerHTML='<p class="lede">Código de la sesión: <b>'+code+'</b></p><div class="qrs"><div><b>Antes de la sesión</b><div class="qr">'+qrSvg(la)+'</div><a href="'+la+'" target="_blank" rel="noopener">'+esc(la.replace(/^https?:\/\//,""))+'</a></div><div><b>Después de la sesión</b><div class="qr">'+qrSvg(ld)+'</div><a href="'+ld+'" target="_blank" rel="noopener">'+esc(ld.replace(/^https?:\/\//,""))+'</a></div></div><p class="acts2"><button class="btn" type="button" onclick="window.print()">Imprimir los QR</button></p>';
  track("impacto/sesion-creada","Sesión de impacto creada")})}

/* ---------- Informe (a partir del CSV de Google Sheets) ---------- */
function parseCSV(t){var rows=[],row=[],cur="",q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}else if(c==='"')q=true;else if(c===","){row.push(cur);cur=""}else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(cur);rows.push(row);row=[];cur=""}else cur+=c}if(cur||row.length){row.push(cur);rows.push(row)}return rows.filter(function(r){return r.some(function(x){return x.trim()})})}
function report(){var inp=$("infFile");if(!inp)return;var DATA=null;
 inp.addEventListener("change",function(){var file=inp.files[0];if(!file)return;var rd=new FileReader();rd.onload=function(){var rows=parseCSV(rd.result);var h=rows[0].map(function(x){return x.trim().toLowerCase()});var ix={};["sesion","momento","p1","p2","p3","p4","p5"].forEach(function(k){ix[k]=h.indexOf(k)});
  if(ix.sesion<0||ix.p1<0){$("infOut").innerHTML='<p class="dwarn">El archivo no tiene las columnas esperadas (sesion, momento, p1…p5). Descárgalo desde la hoja de respuestas en formato CSV.</p>';return}
  DATA=rows.slice(1).map(function(r){var o={s:clean(r[ix.sesion]),m:(r[ix.momento]||"").trim().toLowerCase()};Q.forEach(function(q){o[q[0]]=+r[ix[q[0]]]});return o}).filter(function(o){return o.s&&(o.m==="antes"||o.m==="despues")});
  var codes=[];DATA.forEach(function(o){if(codes.indexOf(o.s)<0)codes.push(o.s)});
  $("infSel").innerHTML=codes.map(function(c){return'<option>'+esc(c)+'</option>'}).join("");$("infPick").hidden=!codes.length;if(codes.length)draw(codes[codes.length-1])};rd.readAsText(file)});
 $("infSel").addEventListener("change",function(){draw(this.value)});
 function draw(code){var a=DATA.filter(function(o){return o.s===code&&o.m==="antes"}),d=DATA.filter(function(o){return o.s===code&&o.m==="despues"});
  var mean=function(arr,k){var v=arr.map(function(o){return o[k]}).filter(function(x){return x>=1&&x<=5});return v.length?v.reduce(function(s,x){return s+x},0)/v.length:null};
  var pctHi=function(arr,k,inv){var v=arr.map(function(o){return o[k]}).filter(function(x){return x>=1&&x<=5});if(!v.length)return null;return Math.round(v.filter(function(x){return inv?x<=2:x>=4}).length/v.length*100)};
  var org=($("infOrg").value||"").trim();
  var rowsH=Q.map(function(q){var ma=mean(a,q[0]),md=mean(d,q[0]),pa=pctHi(a,q[0],q[4]),pd=pctHi(d,q[0],q[4]);var good=q[4]?"Pocas o ninguna preocupación":"Respuesta 4 o 5";
   var w=function(v){return v===null?0:v};var lab=q[4]?"Baja preocupación (1-2)":"Alto (4-5)";
   return'<div class="irow"><div class="ilab"><b>'+q[5]+'</b><small>'+lab+'</small></div><div class="ibars"><div><span>Antes</span><i style="width:'+w(pa)+'%;background:#9fb5ba"></i><b>'+(pa===null?"–":pa+" %")+'</b></div><div><span>Después</span><i style="width:'+w(pd)+'%;background:#ff6b3d"></i><b>'+(pd===null?"–":pd+" %")+'</b></div></div><div class="idelta">'+(pa===null||pd===null?"":(pd-pa>=0?"+":"")+(pd-pa)+" pts")+'</div></div>'}).join("");
  var opA=pctHi(a,"p2",false),opD=pctHi(d,"p2",false),wA=mean(a,"p1"),wD=mean(d,"p1");
  var head=(opA!==null&&opD!==null?'<div class="ihl"><b>'+opA+' % → '+opD+' %</b><span>de asistentes ve la IA como una oportunidad</span></div>':'')+(wA!==null&&wD!==null&&wA>0?'<div class="ihl"><b>'+(wD<=wA?"−":"+")+Math.abs(Math.round((wD-wA)/wA*100))+' %</b><span>de preocupación media por la IA</span></div>':'')+'<div class="ihl"><b>'+a.length+' / '+d.length+'</b><span>respuestas antes / después</span></div>';
  $("infOut").innerHTML='<div class="ireport"><div class="ihead"><div><span class="tag">Informe de impacto</span><h2>'+(org?esc(org)+" · ":"")+esc(code)+'</h2><p>Encuesta anónima antes y después de la sesión, impartida por IkigaIA.</p></div><div class="ilogo">Ikiga<span>IA</span></div></div><div class="ihls">'+head+'</div>'+rowsH+'<p class="dnote">Porcentaje de asistentes con respuesta alta (4-5 sobre 5) en cada indicador; en preocupación, porcentaje con preocupación baja (1-2). Las respuestas son anónimas y no se vinculan entre sí.</p></div><p class="acts2 noprint"><button class="btn" type="button" onclick="window.print()">Guardar como PDF</button></p>';
  track("impacto/informe","Informe de impacto generado")}}

function init(){survey();creator();report()}
if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
})();
