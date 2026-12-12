/* Mi ruta: progreso de formación guardado solo en el navegador de la persona (sin registro). */
(function(){
"use strict";
var KEY="ikigaia-ruta-v1";
var W3F="14d08db5-c3b8-4e7e-ab9b-5f097a81cf48";
var CAT={
eoai:{n:"Elementos de la IA",u:"https://www.elementsofai.com/es/"},
ai4e:{n:"IA para todos (Andrew Ng)",u:"https://www.coursera.org/learn/ai-for-everyone-es"},
dot:{n:"Dot CSV",u:"https://www.youtube.com/@DotCSV"},
b3:{n:"Redes neuronales (3Blue1Brown)",u:"https://www.3blue1brown.com/topics/neural-networks"},
ms:{n:"Trabaja de forma más inteligente con IA (Microsoft Learn)",u:"https://learn.microsoft.com/es-es/training/paths/craft-effective-prompts-copilot-microsoft-365/"},
sepe:{n:"Cursos gratuitos de Fundae (Digitalízate)",u:"https://www.fundae.es/digitalizate"},
afl:{n:"AI Fluency (Anthropic Academy)",u:"https://anthropic.skilljar.com/ai-fluency-framework-foundations"},
lp:{n:"Learn Prompting",u:"https://learnprompting.org/es/docs/intro"},
biz:{n:"Transformación de su negocio con IA (Microsoft Learn)",u:"https://learn.microsoft.com/es-es/training/paths/transform-your-business-with-microsoft-ai/"},
hfa:{n:"AI Agents Course (Hugging Face)",u:"https://huggingface.co/learn/agents-course/unit0/introduction"},
api:{n:"Building with the Claude API (Anthropic Academy)",u:"https://anthropic.skilljar.com/claude-with-the-anthropic-api"},
met:{n:"Tu primer prompt con método",u:"aprende.html#prompts"}
};
if(window.IkCat)Object.keys(IkCat).forEach(function(k){CAT[k]={n:IkCat[k].n,u:IkCat[k].u}});
var LABEL={none:"Pendiente",started:"Empezado",done:"Terminado",skipped:"Saltado"};
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&s.c)return s}catch(_){}return{c:{},rec:[],perfil:""}}
function save(s){s.t=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(s))}catch(_){}}
var S=load();
function track(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:t||p,event:true})}catch(_){}}
function idFromHref(h){if(!h)return null;if(/(^|\/)aprende(\.html)?#prompts$/.test(h))return"met";for(var k in CAT){if(CAT[k].u===h)return k}return null}
function mine(){var ids=[];S.rec.forEach(function(k){if(CAT[k]&&ids.indexOf(k)<0)ids.push(k)});for(var k in S.c){if(S.c[k]!=="none"&&ids.indexOf(k)<0)ids.push(k)}return ids}
function set(id,st){S.c[id]=st;save(S);track("ruta/"+st+"/"+id,"Mi ruta: "+LABEL[st]+" · "+CAT[id].n);refresh()}
function ctl(id){var st=S.c[id]||"none";var d=document.createElement("div");d.className="rstate";d.setAttribute("role","group");d.setAttribute("aria-label","Mi progreso en "+CAT[id].n);
 ["started","done"].forEach(function(v){var b=document.createElement("button");b.type="button";b.dataset.v=v;b.dataset.c=id;b.className="rbtn"+(st===v?" on":"");b.setAttribute("aria-pressed",st===v?"true":"false");b.textContent=v==="started"?"Empezado":"✓ Terminado";d.appendChild(b)});
 return d}
function enhance(root){(root||document).querySelectorAll("a.rlink").forEach(function(a){if(a.closest(".rwrap"))return;var id=idFromHref(a.getAttribute("href"));if(!id)return;
 var w=document.createElement("div");w.className="rwrap";w.dataset.c=id;a.parentNode.insertBefore(w,a);w.appendChild(a);w.appendChild(ctl(id))});refresh()}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".rbtn");if(!b)return;var id=b.dataset.c,v=b.dataset.v;set(id,(S.c[id]===v)?"none":v)});
function refresh(){document.querySelectorAll(".rwrap").forEach(function(w){var st=S.c[w.dataset.c]||"none";w.classList.toggle("is-done",st==="done");w.querySelectorAll(".rbtn").forEach(function(b){var on=b.dataset.v===st;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")})});panel()}
function summary(){var ids=mine(),d=0,s=0;ids.forEach(function(k){if(S.c[k]==="done")d++;else if(S.c[k]==="started")s++});return{ids:ids,d:d,s:s,n:ids.filter(function(k){return S.c[k]!=="skipped"}).length}}
function text(){var m=summary();var l=["Mi ruta IkigaIA"+(S.perfil?" · Perfil: "+S.perfil:""),"Progreso: "+m.d+" de "+m.n+" terminados, "+m.s+" empezados",""];m.ids.forEach(function(k){l.push("- "+CAT[k].n+": "+LABEL[S.c[k]||"none"])});return l.join("\n")}
function panel(){var p=document.getElementById("mi-ruta-panel");if(!p)return;var m=summary();
 if(!m.n){p.innerHTML='<p class="rempty">Aún no tienes cursos en tu ruta. <a href="test.html">Haz el test</a> y te recomendamos los que encajan con tu perfil, o marca como «Empezado» cualquier curso de esta página.</p>';return}
 var pct=Math.round(m.d/m.n*100);
 p.innerHTML='<div class="rhead"><div><b>'+(S.perfil?"Perfil: "+esc(S.perfil):"Tu ruta")+'</b><span>'+m.d+' de '+m.n+' terminados · '+m.s+' empezados</span></div><span class="rpct">'+pct+' %</span></div>'+
 '<div class="rbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'" aria-label="Progreso de tu ruta"><i style="width:'+pct+'%"></i></div>'+
 '<ul class="rlist">'+m.ids.map(function(k){var st=S.c[k]||"none";var ext=CAT[k].u.indexOf("http")===0;return'<li class="st-'+st+'"><a href="'+CAT[k].u+'"'+(ext?' target="_blank" rel="noopener"':"")+'>'+esc(CAT[k].n)+'</a><span>'+LABEL[st]+'</span></li>'}).join("")+'</ul>'+
 '<form class="rsend" id="rsend"><label for="rmail">¿Te la enviamos por email para revisarla en tu sesión de acompañamiento?</label><div class="orow"><input id="rmail" type="email" required autocomplete="email" placeholder="tu@email.com"><button class="btn" type="submit">Enviar mi ruta</button></div>'+
 '<label class="consent"><input type="checkbox" required> <span>Acepto la <a href="privacidad.html">política de privacidad</a> y que me escribáis sobre mi ruta.</span></label></form>'+
 '<p class="rfoot">Tu progreso se guarda solo en este navegador, sin registro. <button type="button" class="ghost2" id="rreset">Borrar mi progreso</button></p>'}
function esc(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
document.addEventListener("submit",async function(e){if(e.target.id!=="rsend")return;e.preventDefault();var b=e.target.querySelector("button");b.disabled=true;
 try{var r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:W3F,subject:"Mi ruta: "+(S.perfil||"sin perfil"),from_name:"Mi ruta IkigaIA",email:document.getElementById("rmail").value.trim(),ruta:text(),consentimiento:"si"})});var j=await r.json();if(!j.success)throw 0;
 e.target.outerHTML='<p class="rok"><b>¡Enviada!</b> La revisaremos contigo. Si aún no tienes cita, <a href="https://calendar.app.google/4vXESbz1hK6KTVC2A" target="_blank" rel="noopener">reserva tu sesión gratuita</a>.</p>';track("ruta/enviada","Mi ruta enviada")}catch(_){b.disabled=false;b.textContent="Reintentar"}});
document.addEventListener("click",function(e){if(e.target.id!=="rreset")return;S={c:{},rec:[],perfil:""};save(S);refresh()});
window.IkRuta={addRec:function(ids){ids.forEach(function(k){if(CAT[k]&&S.rec.indexOf(k)<0)S.rec.push(k)});save(S);refresh()},enhance:enhance,setProfile:function(perfil,ids){S.perfil=perfil;S.rec=ids.filter(function(k){return CAT[k]});save(S);refresh()},text:text};
if(document.readyState!=="loading")enhance();else document.addEventListener("DOMContentLoaded",function(){enhance()});
})();
