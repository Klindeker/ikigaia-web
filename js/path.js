/* Dibujo del camino de aprendizaje: paradas con estado (hecho, empezado, actual, pendiente, saltado). */
(function(){
"use strict";
var EX=[
 {l:"Nivel 1 · Curioso",t:"Test IkigaIA",s:"2 minutos"},
 {l:"Nivel 2 · Explorador",t:"Elementos de la IA",s:"Qué es y qué no es la IA"},
 {l:"Nivel 3 · Aprendiz",t:"Curso de prompts",s:"Interactivo · Español"},
 {l:"Nivel 4 · Usuario avanzado",t:"AI Fluency",s:"Trabajar con IA con método"},
 {l:"Nivel 5 · Experto en IA",t:"Liderar con IA",s:"Proyectos y equipos"}
];
var COL={done:["#2e9d5b","#2e9d5b","#fff"],started:["#f5b50a","#f5b50a","#3b2a00"],now:["#ff6b3d","#ff6b3d","#fff"],next:["#fff","#9fbfc5","#14606f"],skipped:["#eef3f4","#c3d3d6","#9ab"]};
function cut(t,n){return t.length>n?t.slice(0,n-1)+"…":t}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function render(el,stops,badge){
 var n=stops.length,W=360,top=130,gap=112,H=top+gap*(n-1)+80,uid="pg"+Math.random().toString(36).slice(2,7);
 var pts=stops.map(function(_,i){return[i%2?262:98,H-60-i*gap]});
 var d="M"+pts[0][0]+" "+(pts[0][1]+60)+" L"+pts[0][0]+" "+pts[0][1];
 for(var i=1;i<n;i++){var a=pts[i-1],b=pts[i],my=(a[1]+b[1])/2;d+=" C"+a[0]+" "+my+" "+b[0]+" "+my+" "+b[0]+" "+b[1]}
 var g='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Camino de aprendizaje: '+stops.map(function(s){return s.t+" ("+({done:"hecho",started:"empezado",now:"siguiente",next:"pendiente",skipped:"saltado"}[s.st])+")"}).join(", ")+'">';
 g+='<defs><linearGradient id="'+uid+'" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8f3f5"/><stop offset="1" stop-color="#fff1ea"/></linearGradient></defs>';
 g+='<rect width="'+W+'" height="'+H+'" rx="22" fill="url(#'+uid+')"/>';
 g+='<circle cx="296" cy="50" r="22" fill="#ff6b3d" opacity=".9"/><circle cx="296" cy="50" r="32" fill="none" stroke="#ff6b3d" stroke-opacity=".25" stroke-width="6"/><text x="296" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#0e4d5c">Tu meta</text>';
 g+='<path d="'+d+'" fill="none" stroke="#cfe0e3" stroke-width="22" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>';
 stops.forEach(function(s,i){
  var p=pts[i],left=i%2===0,c=COL[s.st]||COL.next;
  if(s.st==="now"||s.st==="started")g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="30" fill="'+c[0]+'" opacity=".2"><animate attributeName="r" values="24;34;24" dur="2.4s" repeatCount="indefinite"/></circle>';
  g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="20" fill="'+c[0]+'" stroke="'+c[1]+'" stroke-width="3"/>';
  g+='<text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle" font-size="16" font-weight="700" fill="'+c[2]+'">'+(s.st==="done"?"✓":s.st==="skipped"?"–":(s.num||i+1))+'</text>';
  var tx=left?p[0]+32:p[0]-32,an=left?"start":"end",lc=s.st==="done"?"#2e9d5b":s.st==="started"?"#b07f00":s.st==="skipped"?"#9ab":"#ff6b3d";
  g+='<text x="'+tx+'" y="'+(p[1]-8)+'" text-anchor="'+an+'" font-size="11.5" font-weight="700" fill="'+lc+'" letter-spacing=".5">'+esc(s.l.toUpperCase())+'</text>';
  g+='<text x="'+tx+'" y="'+(p[1]+11)+'" text-anchor="'+an+'" font-size="15" font-weight="700" fill="'+(s.st==="skipped"?"#9ab":"#0e4d5c")+'"'+(s.st==="skipped"?' text-decoration="line-through"':'')+'>'+esc(cut(s.t,24))+'</text>';
  if(s.s)g+='<text x="'+tx+'" y="'+(p[1]+29)+'" text-anchor="'+an+'" font-size="12.5" fill="#4d6a70">'+esc(cut(s.s,30))+'</text>';
  if(s.st==="now"){var bx=left?p[0]-44:p[0]+44;g+='<g transform="translate('+(bx-34)+' '+(p[1]-48)+')"><rect width="68" height="24" rx="12" fill="#0e4d5c"/><text x="34" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">'+badge+'</text></g>'}
 });
 el.innerHTML=g+'</svg>';
}
function example(el){render(el,EX.map(function(s,i){return{l:s.l,t:s.t,s:s.s,st:i===0?"now":"next"}}),"Empiezas")}
function route(el,items){
 var stops=[{l:"Inicio",t:"Test IkigaIA",s:"Hecho",st:"done"}],nowSet=false;
 items.forEach(function(it,i){var st=it.st==="done"?"done":it.st==="skipped"?"skipped":it.st==="started"?"started":"next";
  if(!nowSet&&(st==="next"||st==="started")){nowSet=true;if(st==="next")st="now"}
  var nm=it.name,prov="",m=nm.match(/^(.*?)\s*\((.*)\)\s*$/);if(m){nm=m[1];prov=m[2]}
  stops.push({num:i+1,l:"Paso "+(i+1)+(st==="started"?" · empezado":st==="done"?" · hecho":st==="skipped"?" · saltado":""),t:nm,s:(it.prog&&st!=="done"?it.prog+" · ":"")+(it.lang?it.lang:prov),st:st})});
 render(el,stops,"Siguiente");
}
window.IkPath={example:example,route:route};
document.querySelectorAll(".pathsvg[data-path]").forEach(example);
})();
