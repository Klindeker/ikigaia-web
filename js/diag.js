/* Diagnóstico «¿Cómo te afecta la IA?»: exposición del puesto por tareas + preparación personal. Todo se calcula en el navegador. */
(function(){
"use strict";
var BOOKING="https://calendar.app.google/4vXESbz1hK6KTVC2A";
var W3F="14d08db5-c3b8-4e7e-ab9b-5f097a81cf48";
var HKEY="ikigaia-diag-v1";
function track(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:t||p,event:true})}catch(_){}}
function esc(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

/* Tareas: peso = parte de la tarea que la IA generativa puede hacer o acelerar mucho (estimación orientativa de IkigaIA inspirada en el índice de exposición de la OIT). */
var TASKS=[
["write","Redactar correos, informes o documentos",.65],
["info","Buscar, resumir u organizar información",.6],
["data","Introducir o revisar datos, rellenar formularios",.7],
["faq","Responder dudas frecuentes de clientes o usuarios",.55],
["content","Crear presentaciones, contenidos o diseños",.5],
["analysis","Analizar datos y preparar informes con cifras",.45],
["code","Programar o automatizar tareas técnicas",.45],
["plan","Planificar, coordinar y tomar decisiones",.25],
["sell","Negociar, vender o convencer en persona",.2],
["care","Cuidar, enseñar o atender a personas cara a cara",.12],
["manual","Trabajo físico o manual (mantenimiento, cocina, conducción…)",.08]];
var AREAS=[
["admin","Administración y oficina",{write:2,info:2,data:3,plan:1}],
["client","Atención al cliente y ventas",{faq:3,write:1,sell:2,data:1}],
["mkt","Marketing y comunicación",{content:3,write:2,info:2,analysis:1}],
["fin","Finanzas y contabilidad",{data:3,analysis:2,write:1,info:1}],
["hr","Recursos humanos",{write:2,info:2,plan:2,care:1}],
["tech","Tecnología y datos",{code:3,analysis:2,info:1,write:1}],
["edu","Educación y formación",{care:3,content:2,write:1,plan:1}],
["health","Sanidad y cuidados",{care:3,data:1,write:1}],
["ops","Logística, industria y oficios",{manual:3,plan:1,data:1}],
["serv","Hostelería, comercio y servicios",{manual:2,sell:2,care:1,faq:1}],
["mgmt","Dirección de equipos o negocio",{plan:3,write:1,info:1,sell:1,analysis:1}]];
var LEVELS=["Nada","Poco","Bastante","Mucho"];
var PREP=[
["freq","¿Con qué frecuencia usas la IA (ChatGPT, Claude, Copilot, Gemini…)?",["Nunca","Alguna vez al mes","Cada semana","A diario"]],
["method","¿Cómo le pides las cosas?",["Con una frase suelta","Añado algo de contexto","Con método: rol, tarea, formato, ejemplo","Tengo plantillas o flujos propios"]],
["review","¿Revisas lo que te responde?",["Casi nunca","A veces","Siempre compruebo los datos","Siempre, y la voy mejorando con nuevas peticiones"]],
["training","¿Has hecho formación en IA?",["Ninguna","Vídeos o artículos sueltos","Un curso completo","Varios cursos o formación práctica"]],
["tasks","¿En cuántas de tus tareas la usas?",["En ninguna","En una","En dos o tres","En muchas"]]];

var st={step:0,area:null,student:false,t:{},p:{}};
var $=function(id){return document.getElementById(id)};
var box,started=false;

function exposure(t){var num=0,den=0;TASKS.forEach(function(x){var w=t[x[0]]||0;num+=w*x[2];den+=w});return den?Math.min(100,Math.round(num/den/.7*100)):0}
function prep(p){var s=0;PREP.forEach(function(q){s+=(p[q[0]]||0)});return Math.round(s/15*100)}
function projected(p){var q=Object.assign({},p);q.method=Math.max(q.method||0,2);q.review=Math.max(q.review||0,2);q.training=Math.max(q.training||0,2);q.freq=Math.min(3,Math.max(q.freq||0,2));q.tasks=Math.min(3,Math.max(q.tasks||0,2));return prep(q)}
var CATS=[[80,"Muy alta"],[60,"Alta"],[40,"Media"],[20,"Baja"],[0,"Muy baja"]];
function cat(v){for(var i=0;i<CATS.length;i++)if(v>=CATS[i][0])return CATS[i][1];return"Muy baja"}
function net(e,pr){return Math.round(e*(1-.75*pr/100))}
var CCOL={"Muy alta":"#b23d12","Alta":"#c8461c","Media":"#a67a12","Baja":"#2f8f9c","Muy baja":"#0e4d5c"};
function quad(n){if(n>=60)return{k:"amenaza",n:"Zona de amenaza",d:"Buena parte de tus tareas las puede hacer la IA y todavía no la aprovechas lo suficiente. Con formación práctica tu exposición real baja: pasas de competir con la IA a trabajar con ella."};
 if(n>=35)return{k:"transicion",n:"En transición",d:"La IA afecta a parte de tu trabajo y ya la usas algo. Un poco más de método y formación inclinará la balanza a tu favor."};
 return{k:"oportunidad",n:"Zona de oportunidad",d:"Tu exposición real es baja: o tu trabajo depende sobre todo de lo humano, o ya sabes aprovechar la IA. Úsala para ganar tiempo y destacar."}}

var ready=false;function card(html){box.innerHTML=html;if(ready)box.scrollIntoView({behavior:"smooth",block:"start"})}
function steps(){return'<div class="dsteps"><span class="'+(st.step>=0?"on":"")+'">1 · Tu área</span><span class="'+(st.step>=1?"on":"")+'">2 · Tus tareas</span><span class="'+(st.step>=2?"on":"")+'">3 · Tu uso de la IA</span></div>'}

function s0(){st.step=0;card(steps()+'<h3>¿En qué área trabajas o quieres trabajar?</h3><p class="qn">Si estudias o buscas empleo, elige el área a la que te quieres dedicar.</p><div class="opts">'+
 AREAS.map(function(a,i){return'<button type="button" class="opt'+(st.area===i?" sel":"")+'" data-a="'+i+'">'+a[1]+'</button>'}).join("")+'</div>')}
function s1(){st.step=1;var html=steps()+'<h3>¿Cuánto tiempo dedicas a cada tarea?</h3><p class="qn">Hemos marcado las típicas de tu área. Ajústalas a tu día a día real.</p><div class="tasks">';
 TASKS.forEach(function(x){var v=st.t[x[0]]||0;html+='<div class="trow"><span>'+x[1]+'</span><div class="seg" role="group" aria-label="'+esc(x[1])+'">'+LEVELS.map(function(l,i){return'<button type="button" class="'+(v===i?"on":"")+'" data-t="'+x[0]+'" data-v="'+i+'">'+l+'</button>'}).join("")+'</div></div>'});
 html+='</div><div class="nav"><button class="ghost" type="button" data-go="0">← Anterior</button><button class="btn" type="button" data-go="2">Continuar</button></div><p class="dwarn" id="twarn" hidden>Marca al menos una tarea con algo de tiempo.</p>';card(html)}
function s2(){st.step=2;var html=steps()+'<h3>¿Cómo usas la IA hoy?</h3>';
 PREP.forEach(function(q){var v=st.p[q[0]];html+='<div class="pq2"><p class="pql">'+q[1]+'</p><div class="opts">'+q[2].map(function(o,i){return'<button type="button" class="opt'+(v===i?" sel":"")+'" data-p="'+q[0]+'" data-v="'+i+'">'+o+'</button>'}).join("")+'</div></div>'});
 html+='<div class="nav"><button class="ghost" type="button" data-go="1">← Anterior</button><button class="btn" type="button" data-go="3">Ver mi resultado</button></div><p class="dwarn" id="pwarn" hidden>Responde las cinco preguntas.</p>';card(html)}

Object.keys(RN0).forEach(function(k){if(!RN[k])RN[k]=RN0[k]});
function recs(p){var r=[];if((p.method||0)<2)r.push("met","afl");if((p.training||0)<2)r.push((st.area!==null&&["tech"].indexOf(AREAS[st.area][0])>=0)?"msgen":"cap");if((p.freq||0)<2||(p.tasks||0)<2)r.push("lp");if((p.training||0)>=2)r.push("ms");if(r.indexOf("c101")<0)r.push("c101");var u=[];r.forEach(function(x){if(u.indexOf(x)<0)u.push(x)});return u.slice(0,4)}
var RN={};if(window.IkCat)Object.keys(IkCat).forEach(function(k){RN[k]=[IkCat[k].n,IkCat[k].u,IkCat[k].dur]});var RN0={met:["Tu primer prompt con método","aprende.html#prompts","10 minutos"],afl:["AI Fluency (Claude Academy)","https://academy.claude.com/courses/ai-fluency-framework-foundations","3-4 h · con certificado"],eoai:["Elementos de la IA","https://www.elementsofai.com/es/","~30 h · con certificado"],ai4e:["IA para todos (Andrew Ng)","https://www.coursera.org/learn/ai-for-everyone-es","~7 h"],lp:["Learn Prompting","https://learnprompting.org/es/docs/intro","a tu ritmo"],dot:["Dot CSV","https://www.youtube.com/@DotCSV","vídeos en español"]};

function hist(){try{return JSON.parse(localStorage.getItem(HKEY)||"[]")}catch(_){return[]}}
function saveHist(h){try{localStorage.setItem(HKEY,JSON.stringify(h.slice(-12)))}catch(_){}}

function chart(e,p,pp,prev){var X=function(v){return 52+v*2.7},Y=function(v){return 292-v*2.5};
 var s='<svg class="dchart" viewBox="0 0 340 340" role="img" aria-label="Relación entre tu preparación y tu exposición real a la IA">';
 [[80,100,"#ffd9cc"],[60,80,"#ffe6da"],[40,60,"#fbf1dc"],[20,40,"#e3f1f3"],[0,20,"#d3eaee"]].forEach(function(b){s+='<rect x="52" y="'+Y(b[1])+'" width="270" height="'+(Y(b[0])-Y(b[1]))+'" fill="'+b[2]+'"/>'});
 s+='<g font-family="Inter,system-ui,sans-serif" font-size="10" fill="#5a6b70" text-anchor="end">'+CATS.map(function(c,i){var lo=c[0],hi=i?CATS[i-1][0]:100;return'<text x="48" y="'+(Y((lo+hi)/2)+3)+'">'+c[1]+'</text>'}).join("")+'</g>';
 s+='<line x1="'+X(0)+'" y1="'+Y(e)+'" x2="'+X(100)+'" y2="'+Y(net(e,100))+'" stroke="#0e4d5c" stroke-width="2" opacity=".55"/>';
 if(prev)s+='<circle cx="'+X(prev.p)+'" cy="'+Y(net(prev.e,prev.p))+'" r="7" fill="none" stroke="#5a6b70" stroke-width="2" stroke-dasharray="3 3"/>';
 if(pp>p)s+='<path d="M'+X(p)+' '+Y(net(e,p))+' L'+(X(pp)-9)+' '+(Y(net(e,pp))-4)+'" stroke="#0e4d5c" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/><circle cx="'+X(pp)+'" cy="'+Y(net(e,pp))+'" r="8" fill="#fff" stroke="#0e4d5c" stroke-width="3"/>';
 s+='<circle cx="'+X(p)+'" cy="'+Y(net(e,p))+'" r="10" fill="#ff6b3d" stroke="#fff" stroke-width="3"/>';
 s+='<g font-family="Inter,system-ui,sans-serif" font-size="11" fill="#3d5056"><text x="187" y="318" text-anchor="middle">Tu preparación →</text><text x="12" y="170" text-anchor="middle" transform="rotate(-90 12 170)">Tu exposición real →</text></g></svg>';return s}

function result(){var e=exposure(st.t),p=prep(st.p),pp=projected(st.p),n=net(e,p),np=net(e,pp),q=quad(n),qq=quad(np);
 var h=hist(),prev=h.length?h[h.length-1]:null;h.push({d:new Date().toISOString().slice(0,10),e:e,p:p,n:n,a:AREAS[st.area][1]});saveHist(h);
 track("diagnostico/completado/"+q.k,"Diagnóstico: "+q.n);
 var r=recs(st.p);if(window.IkRuta&&IkRuta.addRec)IkRuta.addRec(r);
 var topT=TASKS.filter(function(x){return(st.t[x[0]]||0)>0&&x[2]>=.45}).sort(function(a,b){return(b[2]*(st.t[b[0]]||0))-(a[2]*(st.t[a[0]]||0))}).slice(0,3);
 var pn=prev?(prev.n!==undefined?prev.n:net(prev.e,prev.p)):0;
 var evo=prev?'<div class="devo"><b>Tu evolución</b><span>'+esc(prev.d)+': exposición real '+cat(pn)+' ('+pn+') → hoy '+cat(n)+' ('+n+')</span><span class="'+(n<pn?"up":"")+'">'+(n<pn?"−"+(pn-n)+" puntos":n===pn?"Sin cambios":"+"+(n-pn)+" puntos")+'</span></div>':"";
 var kp=function(lbl,v,sub,cls){return'<div class="'+(cls||"")+'"><span class="klbl">'+lbl+'</span><b style="color:'+CCOL[cat(v)]+'">'+cat(v)+'</b><em>'+v+'/100</em><small>'+sub+'</small></div>'};
 var html='<div class="dres"><div class="dl"><span class="tag">Tu situación hoy</span><h2 style="color:'+CCOL[cat(n)]+'">'+q.n+'</h2><p class="lede">'+q.d+'</p>'+
 '<div class="dkpis">'+kp("Exposición de tu puesto",e,"Qué parte de tus tareas puede hacer la IA. Depende de tu trabajo.")+kp("Tu preparación",p,"Cuánto la sabes aprovechar. Esto sí depende de ti.")+kp("Tu exposición real",n,"Exposición del puesto, reducida por tu preparación.","net")+'</div>'+
 '<div class="dflow"><span>Exposición real hoy <b style="color:'+CCOL[cat(n)]+'">'+cat(n)+'</b> <em>'+n+'</em></span><span class="arr">→</span><span>Con la formación recomendada <b style="color:'+CCOL[cat(np)]+'">'+cat(np)+'</b> <em>'+np+'</em></span></div>'+evo+'</div>'+
 '<div class="dr">'+chart(e,p,pp,prev)+'<p class="dleg"><i class="dot1"></i> Hoy <i class="dot2"></i> Con formación'+(prev?' <i class="dot3"></i> Anterior':'')+'</p><p class="dexp">Cuanta más preparación, menor es tu exposición real: la línea baja hacia la derecha.</p></div></div>';
 if(topT.length)html+='<div class="sec"><h3>Las tareas donde más te afecta</h3><ul class="dtl">'+topT.map(function(x){return'<li><b>'+x[1]+'</b><span>Aquí la IA puede ahorrarte más tiempo. Aprende a delegarla bien y revisa siempre el resultado.</span></li>'}).join("")+'</ul></div>';
 html+='<div class="sec"><h3>Cómo pasar a '+(qq.k!==q.k?'«'+qq.n+'»':'la siguiente fase')+'</h3><p class="coursenote">Si haces esta formación, tu preparación estimada sube de <b>'+cat(p)+' ('+p+')</b> a <b>'+cat(pp)+' ('+pp+')</b> y tu exposición real baja de <b>'+cat(n)+'</b> a <b>'+cat(np)+'</b>. Repite el diagnóstico dentro de 30 días para ver tu avance real.</p><div class="talks">'+
 r.map(function(k){var d=RN[k],ext=d[1].indexOf("http")===0;return'<a class="talk rlink" href="'+d[1]+'"'+(ext?' target="_blank" rel="noopener"':'')+'><b>'+d[0]+'</b><small>'+d[2]+'</small></a>'}).join("")+'</div><p class="coursenote">Están guardados en <a href="aprende.html#mi-ruta">Mi ruta</a>, donde puedes marcar tu progreso.</p></div>';
 html+='<div class="cta dcta"><h3>¿Quieres un plan para tu caso?</h3><p>En la sesión de orientación gratuita de 10 minutos revisamos tu resultado y te llevas un primer paso concreto. Si quieres, te acompañamos hasta tu siguiente diagnóstico.</p><a class="btn" id="dBook" href="'+BOOKING+'" target="_blank" rel="noopener">Reservar mi sesión gratuita</a></div>';
 html+='<div class="mailres"><b>¿Te enviamos tu diagnóstico y te recordamos repetirlo en 30 días?</b><form id="dmail"><div class="orow"><input id="dmailIn" type="email" required autocomplete="email" placeholder="tu@email.com" aria-label="Tu email"><button class="btn" type="submit">Enviármelo</button></div><label class="consent"><input type="checkbox" required> <span>Acepto la <a href="privacidad.html">política de privacidad</a> y que me escribáis sobre mi diagnóstico.</span></label></form></div>';
 html+='<div class="after"><button class="sec2" type="button" id="dShare">Compartir en LinkedIn</button><button class="sec2" type="button" id="dImg">Descargar imagen</button><button class="sec2" type="button" id="dCopy">Copiar resultado</button><button class="sec2" type="button" id="dAgain">Repetir</button></div>'+
 '<p class="dnote">Diagnóstico orientativo de IkigaIA. La exposición se estima por tareas, con una metodología inspirada en el índice de exposición a la IA generativa de la OIT; no es una predicción de que vayas a perder tu empleo. Tus respuestas se procesan y se guardan solo en tu navegador.</p>';
 card(html);
 var txt="Mi situación ante la IA: "+q.n+"\nExposición del puesto: "+cat(e)+" ("+e+") · Mi preparación: "+cat(p)+" ("+p+")\nMi exposición real: "+cat(n)+" ("+n+") → con formación: "+cat(np)+" ("+np+")\nHaz tu diagnóstico gratis en https://ikigaia.es/diagnostico";
 $("dBook").addEventListener("click",function(){track("reserva/diagnostico-"+q.k,"Reserva desde diagnóstico")});
 $("dAgain").addEventListener("click",function(){st={step:0,area:null,t:{},p:{}};s0()});
 $("dCopy").addEventListener("click",async function(ev){try{await navigator.clipboard.writeText(txt);ev.target.textContent="Copiado"}catch(_){ev.target.textContent="No se pudo copiar"}});
 $("dShare").addEventListener("click",function(){track("diagnostico/compartir","Diagnóstico compartido");window.open("https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent("https://ikigaia.es/diagnostico"),"_blank","noopener");try{navigator.clipboard.writeText(txt)}catch(_){}});
 $("dImg").addEventListener("click",function(){img(q,e,p,n,np)});
 $("dmail").addEventListener("submit",async function(ev){ev.preventDefault();var b=ev.target.querySelector("button");b.disabled=true;
  try{var rr=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:W3F,subject:"Diagnóstico IA: "+q.n+" (exposición real "+cat(n)+")",from_name:"Diagnóstico IkigaIA",email:$("dmailIn").value.trim(),area:AREAS[st.area][1],resultado:txt,cursos:r.map(function(k){return RN[k][0]}).join(", "),recordatorio:"Repetir el "+new Date(Date.now()+30*864e5).toISOString().slice(0,10),consentimiento:"si"})});var j=await rr.json();if(!j.success)throw 0;
  ev.target.outerHTML='<p class="ok">¡Hecho! Te lo enviaremos y te recordaremos repetirlo en 30 días.</p>';track("diagnostico/email","Diagnóstico por email")}catch(_){b.disabled=false;b.textContent="Reintentar"}});
}

function img(q,e,p,n,np){var c=document.createElement("canvas");c.width=1200;c.height=628;var x=c.getContext("2d");
 x.fillStyle="#0e4d5c";x.fillRect(0,0,1200,628);x.fillStyle="#ff6b3d";x.beginPath();x.arc(1040,150,90,0,7);x.fill();
 x.fillStyle="#ffffff";x.font="700 44px Sora, Inter, sans-serif";x.fillText("IkigaIA",70,100);
 x.fillStyle="#ffb79c";x.font="600 30px Inter, sans-serif";x.fillText("Mi situación ante la IA",70,190);
 x.fillStyle="#ffffff";x.font="700 64px Sora, Inter, sans-serif";x.fillText(q.n,70,272);
 var k=[["Exposición del puesto",e],["Mi preparación",p],["Exposición real hoy",n],["Con formación",np]];
 k.forEach(function(v,i){var X=70+i*268;x.fillStyle=i===3?"rgba(255,107,61,.25)":"rgba(255,255,255,.1)";x.fillRect(X,320,248,180);x.fillStyle="#ffffff";x.font="700 44px Sora, Inter, sans-serif";x.fillText(cat(v[1]),X+20,392);x.fillStyle="#ffb79c";x.font="600 24px Inter, sans-serif";x.fillText(v[1]+"/100",X+20,430);x.fillStyle="#d7ecef";x.font="500 22px Inter, sans-serif";x.fillText(v[0],X+20,475)});
 x.fillStyle="#d7ecef";x.font="500 28px Inter, sans-serif";x.fillText("IA: de amenaza a oportunidad · Haz tu diagnóstico en ikigaia.es/diagnostico",70,575);
 var a=document.createElement("a");a.download="mi-diagnostico-ikigaia.png";a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();track("diagnostico/imagen","Imagen descargada")}

function init(){box=$("diag");if(!box)return;
 box.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b)return;
  if(!started&&(b.dataset.a!==undefined)){started=true;track("diagnostico/iniciado","Diagnóstico iniciado")}
  if(b.dataset.a!==undefined){var i=+b.dataset.a;if(st.area!==i){st.area=i;st.t=Object.assign({},AREAS[i][2])}setTimeout(s1,180);b.classList.add("sel");return}
  if(b.dataset.t){st.t[b.dataset.t]=+b.dataset.v;b.parentNode.querySelectorAll("button").forEach(function(o){o.classList.toggle("on",o===b)});return}
  if(b.dataset.p){st.p[b.dataset.p]=+b.dataset.v;b.parentNode.querySelectorAll("button").forEach(function(o){o.classList.toggle("sel",o===b)});return}
  if(b.dataset.go){var g=+b.dataset.go;
   if(g===2&&!Object.keys(st.t).some(function(k){return st.t[k]>0})){$("twarn").hidden=false;return}
   if(g===3&&PREP.some(function(q){return st.p[q[0]]===undefined})){$("pwarn").hidden=false;return}
   [s0,s1,s2,result][g]()}});
 var h=hist();if(h.length){var l=h[h.length-1];var n=document.createElement("p");n.className="dlast";n.innerHTML='Tu último diagnóstico ('+esc(l.d)+'): exposición '+l.e+', preparación '+l.p+'. Repítelo para ver tu evolución.';box.parentNode.insertBefore(n,box)}
 s0();ready=true;}
if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
})();
