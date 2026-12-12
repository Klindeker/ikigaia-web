/* Panel de la app: nivel en IA calculado con el progreso guardado en este dispositivo. */
(function(){
"use strict";
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(_){return d}}
var R=get("ikigaia-ruta-v1",{c:{},rec:[],perfil:""}),H=get("ikigaia-diag-v1",[]);
var last=H.length?H[H.length-1]:null;
var started=0,done=0;for(var k in (R.c||{})){if(R.c[k]==="started")started++;else if(R.c[k]==="done")done++}
var pts=(R.perfil?1:0)+(last?1:0)+started+done*3+(last&&last.p>=50?2:0)+(last&&last.p>=75?2:0);
var L=[[0,"Curioso","Empieza por el test: en 2 minutos sabrás por dónde ir."],[1,"Explorador","Ya has dado el primer paso. Empieza un curso de tu ruta."],[4,"Aprendiz","Vas cogiendo ritmo. Termina un curso y repite el diagnóstico."],[8,"Usuario avanzado","Usas la IA con método. Sigue sumando cursos y practica en tu trabajo."],[14,"Experto en IA","La IA juega a tu favor. Ayuda a otros o da el salto a liderar proyectos."]];
var i=0;for(var j=0;j<L.length;j++){if(pts>=L[j][0])i=j}
var next=L[i+1],pct=next?Math.round((pts-L[i][0])/(next[0]-L[i][0])*100):100;
var $=function(id){return document.getElementById(id)};
$("lvname").textContent=L[i][1];$("lvtip").textContent=L[i][2];
$("lvnum").textContent="Nivel "+(i+1)+" de "+L.length;
$("lvbar").style.width=pct+"%";$("lvbar").parentNode.setAttribute("aria-valuenow",pct);
$("lvnext").textContent=next?("Te faltan "+(next[0]-pts)+" puntos para «"+next[1]+"»"):"Has llegado al nivel máximo";
$("st-test").textContent=R.perfil?R.perfil:"Sin hacer";
$("st-diag").textContent=last?("Exposición real "+last.n+"/100"):"Sin hacer";
$("st-cursos").textContent=done+" terminados · "+started+" empezados";
var steps=[];
if(!R.perfil)steps.push(["test","Haz el test (2 min)","Conoce tu perfil y recibe cursos gratuitos recomendados."]);
if(!last)steps.push(["diagnostico","Haz el diagnóstico (3 min)","Mide cuánto te afecta la IA y cómo lo reduce la formación."]);
else{var days=Math.floor((Date.now()-new Date(last.d).getTime())/864e5);if(days>=30)steps.push(["diagnostico","Vuelve a medir tu exposición","Han pasado "+days+" días desde tu último diagnóstico: comprueba cuánto has avanzado."])}
if(started+done===0)steps.push(["aprende#mi-ruta","Empieza tu primer curso","Elige uno de tu ruta y márcalo como empezado."]);
else if(started>0)steps.push(["aprende#mi-ruta","Termina un curso empezado","Cada curso terminado suma 3 puntos."]);
steps.push(["aprende#prompts","Practica tu primer prompt","Seis pasos para mejorar tus resultados con cualquier herramienta de IA."]);
$("steps").innerHTML=steps.slice(0,3).map(function(s){return'<a class="item" href="'+s[0].replace(/^([a-z]+)/,"$1.html")+'"><h3>'+s[1]+'</h3><p>'+s[2]+'</p></a>'}).join("");
})();
