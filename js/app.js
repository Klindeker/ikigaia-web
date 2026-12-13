/* Panel de la app: nivel en IA calculado con el progreso guardado en este dispositivo. */
(function(){
"use strict";
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(_){return d}}
var R=get("ikigaia-ruta-v1",{c:{},rec:[],perfil:""}),H=get("ikigaia-diag-v1",[]);
var last=H.length?H[H.length-1]:null;
var started=0,done=0;for(var k in (R.c||{})){if(R.c[k]==="started")started++;else if(R.c[k]==="done")done++}
var M=get("ikigaia-mis-v1",[]);var mS=0,mD=0;M.forEach(function(m){if(m.st==="done")mD++;else mS++});
if(window.IkCat){var chg=false;R.ml=R.ml||{};R.m=R.m||{};Object.keys(IkCat).forEach(function(k){var n=IkCat[k].mods.length,sig=n+":"+IkCat[k].n;if(R.ml[k]!==sig){if(R.ml[k]!=null||["msgen","ms","biz"].indexOf(k)>=0){R.m[k]=(R.c||{})[k]==="done"?IkCat[k].mods.map(function(){return true}):[]}R.ml[k]=sig;chg=true}});R.mv=window.IkCatV||0;if(chg)try{localStorage.setItem("ikigaia-ruta-v1",JSON.stringify(R))}catch(_){}}
var MD=0;(R.rec||[]).forEach(function(k){var ms=(window.IkCat&&IkCat[k]&&IkCat[k].mods)||[];if(ms.length){var d=((R.m||{})[k]||[]).filter(Boolean).length;MD+=Math.round(d/ms.length*4)}})
var pts=mS+mD*2+(R.perfil?1:0)+(last?1:0)+started+done*2+MD+(last&&last.p>=50?2:0)+(last&&last.p>=75?2:0);
var L=[[0,"Curioso","Empieza por el test: en 2 minutos sabrás por dónde ir."],[1,"Explorador","Ya has dado el primer paso. Empieza un curso de tu ruta."],[4,"Aprendiz","Vas cogiendo ritmo. Termina un curso y repite el diagnóstico."],[8,"Usuario avanzado","Usas la IA con método. Sigue sumando cursos y practica en tu trabajo."],[14,"Experto en IA","La IA juega a tu favor. Ayuda a otros o da el salto a liderar proyectos."]];
var i=0;for(var j=0;j<L.length;j++){if(pts>=L[j][0])i=j}
var next=L[i+1],pct=next?Math.round((pts-L[i][0])/(next[0]-L[i][0])*100):100;
var $=function(id){return document.getElementById(id)};
if(!R.perfil){$("welcome").hidden=false;return}
$("dash").hidden=false;
var CAT={biz:["Transformación de su negocio con IA (Microsoft Learn)","https://learn.microsoft.com/es-es/training/paths/transform-your-business-with-microsoft-ai/","Para líderes: cómo definir una estrategia de IA, priorizar casos de uso y gestionar el cambio en la organización."],hfa:["AI Agents Course (Hugging Face)","https://huggingface.co/learn/agents-course/unit0/introduction","Entiende, usa y construye agentes de IA paso a paso, con ejercicios prácticos y certificado gratuito."],api:["Building with the Claude API (Claude Academy)","https://academy.claude.com/courses/claude-platform-101","Para perfiles técnicos: integra modelos de lenguaje en aplicaciones reales, con herramientas, RAG y agentes."],eoai:["Elementos de la IA","https://www.elementsofai.com/es/"],ai4e:["IA para todos (Andrew Ng)","https://www.coursera.org/learn/ai-for-everyone-es"],dot:["Dot CSV (vídeos)","https://www.youtube.com/@DotCSV"],b3:["Redes neuronales (3Blue1Brown)","https://www.3blue1brown.com/topics/neural-networks"],ms:["Trabaja de forma más inteligente con IA (Microsoft Learn)","https://learn.microsoft.com/es-es/training/paths/craft-effective-prompts-copilot-microsoft-365/"],sepe:["Cursos gratuitos de Fundae (Digitalízate)","https://www.fundae.es/digitalizate"],afl:["AI Fluency (Claude Academy)","https://academy.claude.com/courses/ai-fluency-framework-foundations"],lp:["Learn Prompting","https://learnprompting.org/es/docs/intro"],met:["Ejercicio: tu primer prompt con método","aprende.html#prompts"]};
if(window.IkCat)Object.keys(IkCat).forEach(function(k){CAT[k]=[IkCat[k].n,IkCat[k].u,IkCat[k].d]});
function lang(k){var l=window.IkCat&&IkCat[k]&&IkCat[k].lang;return l?IkLang[l]:""}
function lbadge(k){var l=window.IkCat&&IkCat[k]&&IkCat[k].lang;return l?'<span class="lang lang-'+l+'">'+IkLang[l]+'</span>':""}
function mods(k){return(window.IkCat&&IkCat[k]&&IkCat[k].mods)||[]}
function mdone(k){return((R.m||{})[k]||[]).filter(Boolean).length}
function mtxt(k){var n=mods(k).length;return n?(mdone(k)+"/"+n+" lecciones"):""}
var LB={none:"Pendiente",started:"Empezado",done:"✓ Terminado",skipped:"Saltado"};
$("ruta").innerHTML=(R.rec||[]).filter(function(k){return CAT[k]}).map(function(k,n){var st=(R.c||{})[k]||"none";return'<button type="button" class="item rstep st-'+st+'" data-k="'+k+'"><span class="kind">Paso '+(n+1)+' · '+LB[st]+((R.skip||{})[k]?' ('+esc((R.skip||{})[k])+')':'')+'</span><h3>'+CAT[k][0]+'</h3>'+lbadge(k)+'<span class="rgo">Ver →</span></button>'}).join("");
if(window.IkPath)IkPath.route($("mypath"),(R.rec||[]).filter(function(k){return CAT[k]}).map(function(k){return{name:(window.IkCat&&IkCat[k]&&IkCat[k].s)?IkCat[k].s+" ("+(CAT[k][0].match(/\(([^)]*)\)\s*$/)||[0,""])[1]+")":CAT[k][0],st:(R.c||{})[k]||"none",prog:mdone(k)?mtxt(k):"",lang:lang(k)}}));
/* Premio: 3 cursos terminados = sesión de coaching gratuita */
var GOAL=3,BOOK="https://calendar.app.google/4vXESbz1hK6KTVC2A",RK="ikigaia-reward-v1";
function hasQ(k){return !!(window.IkQuiz&&IkQuiz[k])}
function verified(k){return !hasQ(k)||!!(R.q&&R.q[k]&&R.q[k].ok)}
var nDone=Object.keys(R.c||{}).filter(function(k){return R.c[k]==="done"&&window.IkCat&&IkCat[k]&&verified(k)}).length;
var RW=get(RK,{});
function rewardCard(){var b=$("reward");if(!b)return;
 if(nDone>=GOAL){b.innerHTML='<div class="rwcard on">'+(window.IkMascot?IkMascot("happy"):"")+'<div><b>🎁 Tienes una sesión de coaching gratuita</b><p>Has terminado '+nDone+' cursos. Resérvala cuando quieras e indica que vienes por el premio de la app.</p><a class="btn" href="'+BOOK+'" target="_blank" rel="noopener" data-rw="book">Reservar mi sesión</a></div></div>'}
 else{var dots="";for(var q=0;q<GOAL;q++)dots+='<span class="'+(q<nDone?"on":"")+'">'+(q<nDone?"✓":(q+1))+'</span>';
  b.innerHTML='<div class="rwcard"><div class="rwdots">'+dots+'<span class="gift">🎁</span></div><div><b>'+(GOAL-nDone===1?"¡Te falta 1 curso":"Te faltan "+(GOAL-nDone)+" cursos")+' para tu sesión de coaching gratuita!</b><p>Termina '+GOAL+' cursos de tu ruta y te regalamos una sesión de coaching personal.</p></div></div>'}}
rewardCard();
document.addEventListener("click",function(e){if(e.target.closest("[data-rw=book]")){RW.reservado=new Date().toISOString();try{localStorage.setItem(RK,JSON.stringify(RW))}catch(_){}track("premio/reservar","Premio: reserva coaching")}});
function boom(){var ov=document.createElement("div");ov.className="boom";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","bm-t");
 ov.innerHTML='<canvas aria-hidden="true"></canvas><div class="boomcard"><div class="boomkiga">'+(window.IkMascot?IkMascot("happy"):"")+'</div><p class="boomtag">¡Premio desbloqueado!</p><h2 id="bm-t">¡Bomba! 💥 Has terminado '+GOAL+' cursos</h2><p>Te has ganado una <b>sesión de coaching gratuita</b> para revisar tu avance y preparar tu siguiente paso.</p><a class="btn big" href="'+BOOK+'" target="_blank" rel="noopener" data-rw="book">Reservar mi sesión gratis</a><button type="button" class="btn line" id="bm-x">Más tarde</button></div>';
 document.body.appendChild(ov);document.body.classList.add("noscroll");track("premio/desbloqueado","Premio desbloqueado: 3 cursos");
 var cv=ov.querySelector("canvas"),cx=cv.getContext("2d"),W,H,P=[],C=["#ff6b3d","#ffb547","#2e9d5b","#1f9bb3","#f5b50a","#ffffff"],t0=performance.now(),red=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}size();addEventListener("resize",size);
 function burst(x,y,n){for(var q=0;q<n;q++){var a=Math.random()*Math.PI*2,s=4+Math.random()*9;P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-4,r:3+Math.random()*5,c:C[q%C.length],rot:Math.random()*6,vr:(Math.random()-.5)*.4,life:1})}}
 if(!red){burst(W/2,H*.38,140);setTimeout(function(){burst(W*.2,H*.3,70)},350);setTimeout(function(){burst(W*.8,H*.3,70)},650)}
 (function loop(t){cx.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.18;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life-=.006;cx.save();cx.globalAlpha=Math.max(p.life,0);cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillStyle=p.c;cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore()});P=P.filter(function(p){return p.life>0&&p.y<H+40});if(P.length&&document.body.contains(ov))requestAnimationFrame(loop)})(t0);
 function close(){ov.remove();document.body.classList.remove("noscroll")}
 ov.querySelector("#bm-x").onclick=close;ov.addEventListener("click",function(e){if(e.target===ov)close()});ov.querySelector("[data-rw=book]").addEventListener("click",function(){setTimeout(close,300)})}
function cheerFlag(k){try{localStorage.setItem("ikigaia-cheer",JSON.stringify({k:k,t:Date.now()}))}catch(_){}}
function cheer(k){var name=CAT[k]?((window.IkCat&&IkCat[k]&&IkCat[k].s)||CAT[k][0]):"tu curso",left=GOAL-nDone;
 var msg=left>0?(left===1?'¡Solo te falta <b>1 curso</b> para tu <b>sesión de coaching gratuita</b>!':'Te faltan <b>'+left+' cursos</b> para tu <b>sesión de coaching gratuita</b>.'):'Llevas <b>'+nDone+' cursos</b> terminados. ¡Imparable! Recuerda que tienes tu sesión de coaching gratuita.';
 var dots="";for(var q=0;q<GOAL;q++)dots+='<span class="'+(q<nDone?"on":"")+'">'+(q<nDone?"✓":(q+1))+'</span>';
 var nxt=(R.rec||[]).filter(function(x){return CAT[x]&&(R.c||{})[x]!=="done"&&(R.c||{})[x]!=="skipped"})[0];
 var ov=document.createElement("div");ov.className="boom cheer";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");ov.setAttribute("aria-labelledby","ch-t");
 ov.innerHTML='<div class="floaters" aria-hidden="true"></div><div class="boomcard"><div class="boomkiga">'+(window.IkMascot?IkMascot("dance"):"")+'</div><p class="boomtag">¡Curso terminado!</p><h2 id="ch-t">¡Bien hecho! Has completado «'+esc(name)+'»</h2><div class="rwdots big">'+dots+'<span class="gift">🎁</span></div><p>'+msg+'</p>'+(left<=0?'<a class="btn big" href="'+BOOK+'" target="_blank" rel="noopener" data-rw="book">Reservar mi sesión</a>':(nxt?'<button type="button" class="btn big" id="ch-next">Seguir con «'+esc((window.IkCat&&IkCat[nxt]&&IkCat[nxt].s)||CAT[nxt][0])+'»</button>':''))+'<button type="button" class="btn line" id="ch-x">Cerrar</button></div>';
 document.body.appendChild(ov);document.body.classList.add("noscroll");track("ruta/curso-terminado/"+k,"Curso terminado: celebración");
 var fl=ov.querySelector(".floaters"),E=["⭐","🌟","✨","🎉","💪","🚀","🌱"];if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)for(var q=0;q<26;q++){var s=document.createElement("span");s.textContent=E[q%E.length];s.style.left=(Math.random()*100)+"%";s.style.animationDelay=(Math.random()*1.6)+"s";s.style.fontSize=(18+Math.random()*22)+"px";fl.appendChild(s)}
 function close(){ov.remove();document.body.classList.remove("noscroll")}
 ov.querySelector("#ch-x").onclick=close;ov.addEventListener("click",function(e){if(e.target===ov)close()});
 var nb=ov.querySelector("#ch-next");if(nb)nb.onclick=function(){close();sheet(nxt)}}
var CH=null;try{CH=JSON.parse(localStorage.getItem("ikigaia-cheer")||"null");localStorage.removeItem("ikigaia-cheer")}catch(_){}
if(nDone>=GOAL&&!RW.visto){RW.visto=new Date().toISOString();try{localStorage.setItem(RK,JSON.stringify(RW))}catch(_){}setTimeout(boom,500)}
else if(CH&&CH.k&&Date.now()-CH.t<600000)setTimeout(function(){cheer(CH.k)},500);
window.IkBoom=boom;
function shuffle(x){for(var i=x.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=x[i];x[i]=x[j];x[j]=t}return x}
function quizInvite(){var box=$("sh-mods");if(box.querySelector(".qinv"))return;box.insertAdjacentHTML("afterbegin",'<div class="shask qinv"><p>🎓 <b>¡Has completado todas las lecciones!</b><br>Haz el test final (4 preguntas) para terminar el curso y que cuente para tu sesión gratuita.</p><button type="button" class="btn" data-quiz="1">Hacer el test final</button></div>');box.scrollTop=0;var sb=document.querySelector(".sheetbox");if(sb)sb.scrollTop=0}
function quiz(k){var Qs=IkQuiz[k],box=$("sh-quiz"),order=Qs.map(function(q){return shuffle(q.o.map(function(t,i){return i}))});
 $("sh-mods").hidden=true;$("sh-acts").hidden=true;$("sh-skip").hidden=true;box.hidden=false;
 box.innerHTML='<p class="shmt">Test final <span>Aprueba con '+IkQuizPass+' de '+Qs.length+'</span></p><form id="qf">'+Qs.map(function(q,i){return'<fieldset class="qq"><legend>'+(i+1)+'. '+esc(q.q)+'</legend>'+order[i].map(function(oi){return'<label><input type="radio" name="q'+i+'" value="'+oi+'" required> <span>'+esc(q.o[oi])+'</span></label>'}).join("")+'</fieldset>'}).join("")+'<button class="btn big" type="submit">Comprobar respuestas</button><button class="btn line" type="button" id="qback">Volver a las lecciones</button></form>';
 var sb=document.querySelector(".sheetbox");if(sb)sb.scrollTop=0;track("ruta/test/inicio/"+k,"Test de curso iniciado");
 $("qback").onclick=function(){box.hidden=true;$("sh-mods").hidden=false;$("sh-acts").hidden=false};
 $("qf").onsubmit=function(e){e.preventDefault();var ok=0,res=Qs.map(function(q,i){var v=+e.target.querySelector("input[name=q"+i+"]:checked").value,g=v===q.a;if(g)ok++;return g});
  var pass=ok>=IkQuizPass;R.q=R.q||{};R.q[k]={ok:pass||(R.q[k]&&R.q[k].ok)||false,s:ok,d:new Date().toISOString().slice(0,10),n:((R.q[k]&&R.q[k].n)||0)+1};
  if(pass){R.c=R.c||{};var was=R.c[k]==="done";R.c[k]="done";R.m=R.m||{};R.m[k]=mods(k).map(function(){return true});if(R.skip)delete R.skip[k];saveR();if(!was||true)cheerFlag(k);track("ruta/test/aprobado/"+k,"Test de curso aprobado");
   box.innerHTML='<div class="qres ok">'+(window.IkMascot?IkMascot("happy"):"")+'<h3>¡Aprobado! '+ok+' de '+Qs.length+'</h3><p>Curso terminado y verificado. Suma para tu sesión de coaching gratuita.</p><button type="button" class="btn big" id="qdone">Ver mi avance</button></div>';$("qdone").onclick=function(){location.reload()}}
  else{saveR();track("ruta/test/suspendido/"+k,"Test de curso no superado");
   box.innerHTML='<div class="qres">'+(window.IkMascot?IkMascot("talk"):"")+'<h3>'+ok+' de '+Qs.length+'. ¡Casi!</h3><p>Necesitas '+IkQuizPass+' aciertos. Repasa esto y vuelve a intentarlo:</p><ul class="qfix">'+Qs.map(function(q,i){return res[i]?"":'<li><b>'+esc(q.q)+'</b><br>'+esc(q.e)+'</li>'}).join("")+'</ul><button type="button" class="btn big" id="qagain">Intentarlo de nuevo</button><button type="button" class="btn line" id="qless">Repasar las lecciones</button></div>';
   $("qagain").onclick=function(){quiz(k)};$("qless").onclick=function(){box.hidden=true;$("sh-mods").hidden=false;$("sh-acts").hidden=false}}
  if(sb)sb.scrollTop=0}}
document.addEventListener("click",function(e){if(e.target.closest("[data-quiz]")&&cur)quiz(cur)});
var OK="ikigaia-open",cur=null;
function saveR(){try{localStorage.setItem("ikigaia-ruta-v1",JSON.stringify(R))}catch(_){}}
function sheet(k,back,li){cur=k;var c=CAT[k],st=(R.c||{})[k]||"none",ext=c[1].indexOf("http")===0;
 $("sh-k").textContent=back?"¿Qué tal te ha ido?":("Tu ruta · "+LB[st]+(lang(k)?" · En "+lang(k).toLowerCase():""));$("sh-t").textContent=c[0];$("sh-d").textContent=back?"Marca cómo vas para actualizar tu ruta y tu nivel.":(c[2]||"");
 var o=$("sh-open");o.href=c[1];if(ext){o.target="_blank";o.rel="noopener"}else{o.removeAttribute("target")}o.textContent="Abrir el curso completo";
 document.querySelectorAll("#sh-acts button").forEach(function(b){var on=(b.dataset.st===st)||(b.dataset.st==="skip"&&st==="skipped");b.classList.toggle("on",on);b.classList.toggle("on-"+b.dataset.st,on);b.setAttribute("aria-pressed",on?"true":"false")});renderMods(k,li);$("sh-quiz").hidden=true;$("sh-mods").hidden=!mods(k).length;$("sh-skip").hidden=true;$("sh-acts").hidden=false;if(hasQ(k)&&!verified(k)&&(st==="done"||mdone(k)===mods(k).length))quizInvite();$("sheet").hidden=false;document.body.classList.add("noscroll")}
var dirty=false;
function renderMods(k,li){var ms=mods(k),box=$("sh-mods");if(!ms.length){box.hidden=true;return}box.hidden=false;var m=(R.m||{})[k]||[],pc=Math.round(mdone(k)/ms.length*100);
 var ask=(li!=null&&ms[li]&&!m[li])?'<div class="shask"><p>¿Has terminado <b>«'+esc(ms[li].t)+'»</b>?</p><button type="button" class="btn" data-yes="'+li+'">Sí, marcar como hecha</button></div>':'';
 box.innerHTML=ask+'<p class="shmt">Progreso del curso <span>'+mtxt(k)+' · '+pc+'%</span></p><div class="shbar"><span style="width:'+pc+'%"></span></div><ol class="lessons">'+ms.map(function(x,i){var o=typeof x==="string"?{t:x}:x;return'<li class="shmod'+(m[i]?" on":"")+(li===i?" hl":"")+'"><input type="checkbox" id="mi'+i+'" data-mi="'+i+'"'+(m[i]?" checked":"")+' aria-label="Marcar «'+esc(o.t)+'» como hecha"><div><label for="mi'+i+'"><b>'+(i+1)+'. '+esc(o.t)+'</b></label>'+(o.d?'<p>'+esc(o.d)+'</p>':'')+(o.u?'<a href="'+esc(o.u)+'" target="_blank" rel="noopener" data-li="'+i+'">'+(o.u===CAT[k][1]?'Ir al curso ↗':'Abrir lección ↗')+'</a>':'')+'</div></li>'}).join("")+'</ol>';
 if(li!=null){var h=box.querySelector(".hl");if(h)setTimeout(function(){h.scrollIntoView({block:"center"})},50)}}
function setMod(i,v){var ms=mods(cur),prev=(R.c||{})[cur];R.m=R.m||{};var m=R.m[cur]||[];m[i]=v;R.m[cur]=m;
 var n=m.filter(Boolean).length;R.c=R.c||{};R.c[cur]=n===ms.length&&verified(cur)?"done":(n>0?"started":(R.c[cur]==="done"?"started":R.c[cur]||"none"));if(R.skip)delete R.skip[cur];saveR();dirty=true;
 if(R.c[cur]==="done"&&prev!=="done")cheerFlag(cur);track("ruta/leccion/"+cur+"/"+i,"Lección "+(v?"hecha":"desmarcada"));renderMods(cur);
 var st=R.c[cur];document.querySelectorAll("#sh-acts button").forEach(function(b){var on=b.dataset.st===st;b.classList.toggle("on",on);b.classList.toggle("on-"+b.dataset.st,on)});
 $("sh-k").textContent=st==="done"?"¡Curso terminado!":("Tu ruta · "+LB[st]);if(st==="done")$("sh-d").textContent="Has completado todas las lecciones. Cierra para ver tu camino actualizado.";if(m.filter(Boolean).length===ms.length&&!verified(cur))quizInvite()}
function close(){$("sheet").hidden=true;document.body.classList.remove("noscroll");if(dirty)location.reload()}
$("sh-mods").addEventListener("change",function(e){var c=e.target.closest("input[data-mi]");if(c)setMod(+c.dataset.mi,c.checked)});
$("sh-mods").addEventListener("click",function(e){var y=e.target.closest("button[data-yes]");if(y){setMod(+y.dataset.yes,true);return}
 var l=e.target.closest("a[data-li]");if(l){try{localStorage.setItem(OK,JSON.stringify({k:cur,li:+l.dataset.li,t:Date.now()}))}catch(_){}track("app/leccion/abrir/"+cur+"/"+l.dataset.li,"App: abre lección")}});
$("ruta").addEventListener("click",function(e){var b=e.target.closest("button[data-k]");if(b)sheet(b.dataset.k)});
$("shx").onclick=close;$("sheet").addEventListener("click",function(e){if(e.target.id==="sheet")close()});
$("sh-open").addEventListener("click",function(){try{localStorage.setItem(OK,JSON.stringify({k:cur,t:Date.now()}))}catch(_){}track("app/curso/abrir/"+cur,"App: abre curso")});
$("sh-acts").addEventListener("click",function(e){var b=e.target.closest("button[data-st]");if(!b)return;var v=b.dataset.st;
 if(v==="skip"){$("sh-acts").hidden=true;$("sh-skip").hidden=false;return}
 if(v==="done"&&!verified(cur)){quiz(cur);return}
 R.c=R.c||{};if(v==="done"&&R.c[cur]!=="done")cheerFlag(cur);R.c[cur]=v;if(v==="done"&&mods(cur).length){R.m=R.m||{};R.m[cur]=mods(cur).map(function(){return true})}if(R.skip)delete R.skip[cur];saveR();track("ruta/"+v+"/"+cur,"App: "+v);location.reload()});
$("sh-skip").addEventListener("submit",function(e){e.preventDefault();var w=(e.target.querySelector("input[name=why]:checked")||{}).value||"Otro",x=$("sh-why").value.trim();
 R.c=R.c||{};R.skip=R.skip||{};R.c[cur]="skipped";R.skip[cur]=x?(w+": "+x):w;saveR();track("ruta/saltado/"+cur+"/"+w,"Saltado: "+w);location.reload()});
function checkBack(){var o=null;try{o=JSON.parse(localStorage.getItem(OK)||"null")}catch(_){}if(!o||!CAT[o.k])return;if(Date.now()-o.t<4000)return;try{localStorage.removeItem(OK)}catch(_){}sheet(o.k,true,o.li)}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")checkBack()});
window.addEventListener("pageshow",checkBack);setTimeout(checkBack,300);
$("lvname").textContent=L[i][1];$("lvtip").textContent=L[i][2];
$("lvnum").textContent="Nivel "+(i+1)+" de "+L.length;
$("lvbar").style.width=pct+"%";$("lvbar").parentNode.setAttribute("aria-valuenow",pct);
$("lvnext").textContent=next?((next[0]-pts===1?"Te falta 1 punto":"Te faltan "+(next[0]-pts)+" puntos")+" para «"+next[1]+"»"):"Has llegado al nivel máximo";
$("st-test").textContent=R.perfil?R.perfil:"Sin hacer";
$("st-cursos").textContent=(done+mD)+" terminados · "+(started+mS)+" empezados";
var steps=[];
if(!R.perfil)steps.push(["test","Haz el test (2 min)","Conoce tu perfil y recibe cursos gratuitos recomendados."]);
if(last){var days=Math.floor((Date.now()-new Date(last.d).getTime())/864e5);if(days>=30)steps.push(["diagnostico","Vuelve a medir tu exposición","Han pasado "+days+" días desde tu último diagnóstico: comprueba cuánto has avanzado."])}
if(started+done===0)steps.push(["aprende#mi-ruta","Empieza tu primer curso","Elige uno de tu ruta y márcalo como empezado."]);
else if(started>0)steps.push(["aprende#mi-ruta","Termina un curso empezado","Cada curso terminado suma 3 puntos."]);
steps.push(["aprende#prompts","Practica tu primer prompt","Seis pasos para mejorar tus resultados con cualquier herramienta de IA."]);
$("steps").innerHTML=steps.slice(0,3).map(function(s){return'<a class="item" href="'+s[0].replace(/^([a-z]+)/,"$1.html")+'"><h3>'+s[1]+'</h3><p>'+s[2]+'</p></a>'}).join("");

/* Mi aprendizaje: recursos añadidos por la persona */
var MK="ikigaia-mis-v1",W3F="14d08db5-c3b8-4e7e-ab9b-5f097a81cf48";
function saveM(){try{localStorage.setItem(MK,JSON.stringify(M))}catch(_){}}
function esc(t){return String(t||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function okUrl(u){return /^https?:\/\/[^\s]+$/i.test(u)}
function track(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:p,title:t,event:true})}catch(_){}}
function render(){
 var box=$("mlist");if(!M.length){box.innerHTML='<p class="mempty">Aún no has añadido nada. Empieza por el último vídeo o curso que te haya gustado.</p>';return}
 var by={};M.forEach(function(m,i){(by[m.tema]=by[m.tema]||[]).push([m,i])});
 box.innerHTML=Object.keys(by).sort().map(function(t){var it=by[t],d=it.filter(function(x){return x[0].st==="done"}).length;
  return'<details class="mtema" open><summary><b>'+esc(t)+'</b><span>'+d+' de '+it.length+' terminados</span></summary>'+it.map(function(x){var m=x[0],i=x[1];
   var title=m.u&&okUrl(m.u)?'<a href="'+esc(m.u)+'" target="_blank" rel="noopener">'+esc(m.t)+'</a>':esc(m.t);
   return'<div class="mitem"><div><span class="kind">'+esc(m.tipo)+' · '+esc(m.niv)+' · '+esc(m.d)+'</span><h3>'+title+'</h3>'+(m.n?'<p>'+esc(m.n)+'</p>':'')+'</div><div class="mact"><button type="button" class="rbtn'+(m.st==="done"?" on":"")+'" data-i="'+i+'" data-a="t">'+(m.st==="done"?"✓ Terminado":"Marcar terminado")+'</button><button type="button" class="mdel" data-i="'+i+'" data-a="d" aria-label="Eliminar '+esc(m.t)+'">Eliminar</button></div></div>'}).join("")+'</details>'}).join("");
}
render();
$("mform").addEventListener("submit",function(e){e.preventDefault();
 var u=$("m-u").value.trim();if(u&&!/^https?:\/\//i.test(u))u="https://"+u;if(u&&!okUrl(u)){$("mmsg").textContent="Revisa el enlace: debe empezar por https://";return}
 var m={t:$("m-t").value.trim(),u:u,tipo:$("m-tipo").value,tema:$("m-tema").value,niv:$("m-niv").value,st:$("m-st").value,n:$("m-n").value.trim(),d:new Date().toISOString().slice(0,10)};
 if(!m.t)return;M.push(m);saveM();render();track("app/aprendizaje/"+m.st,"Mi aprendizaje: añadido");
 var msg="Añadido a tu aprendizaje.";
 if($("m-sug").checked){fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:W3F,subject:"Sugerencia de recurso desde la app IkigaIA",from_name:"App IkigaIA",titulo:m.t,enlace:m.u||"(sin enlace)",tipo:m.tipo,tema:m.tema,nivel:m.niv})}).then(function(r){$("mmsg").textContent=msg+(r.ok?" ¡Gracias por la sugerencia!":" No hemos podido enviar la sugerencia; inténtalo más tarde.")}).catch(function(){$("mmsg").textContent=msg+" No hemos podido enviar la sugerencia; inténtalo más tarde."});track("app/sugerencia","App: sugerencia de recurso")}
 $("mmsg").textContent=msg;e.target.reset();setTimeout(function(){location.reload()},1600)});
$("mlist").addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b)return;var i=+b.dataset.i;
 if(b.dataset.a==="t"){M[i].st=M[i].st==="done"?"started":"done";saveM();location.reload()}
 else if(b.dataset.a==="d"){if(b.dataset.c){M.splice(i,1);saveM();location.reload()}else{b.dataset.c="1";b.textContent="¿Seguro? Pulsa otra vez"}}});
$("mexp").addEventListener("click",function(){var data={v:1,fecha:new Date().toISOString(),ruta:get("ikigaia-ruta-v1",null),diag:get("ikigaia-diag-v1",[]),mis:M};
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,1)],{type:"application/json"}));a.download="ikigaia-mi-progreso.json";document.body.appendChild(a);a.click();a.remove()});
$("mimp").addEventListener("change",function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||d.v!==1)throw 0;
 if(d.ruta)localStorage.setItem("ikigaia-ruta-v1",JSON.stringify(d.ruta));if(Array.isArray(d.diag))localStorage.setItem("ikigaia-diag-v1",JSON.stringify(d.diag));if(Array.isArray(d.mis))localStorage.setItem(MK,JSON.stringify(d.mis));location.reload()}catch(_){$("mmsg").textContent="Ese archivo no es una copia de IkigaIA."}};r.readAsText(f)});
})();