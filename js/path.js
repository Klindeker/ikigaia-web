/* Dibujo del camino de aprendizaje (niveles como paradas). */
(function(){
"use strict";
var STOPS=[
 ["Curioso","Test IkigaIA","2 minutos"],
 ["Explorador","Elementos de la IA","Qué es y qué no es la IA"],
 ["Aprendiz","Tu primer prompt","+ Learn Prompting"],
 ["Usuario avanzado","AI Fluency","Trabajar con IA con método"],
 ["Experto en IA","Liderar con IA","Proyectos y equipos"]
];
function draw(el,cur,example){
 var W=360,top=130,uid="pg"+Math.random().toString(36).slice(2,7),gap=118,H=top+gap*(STOPS.length-1)+80;
 var pts=STOPS.map(function(_,i){return[i%2?262:98,H-60-i*gap]});
 var d="M"+pts[0][0]+" "+(pts[0][1]+60);
 d+=" L"+pts[0][0]+" "+pts[0][1];
 for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],my=(a[1]+b[1])/2;d+=" C"+a[0]+" "+my+" "+b[0]+" "+my+" "+b[0]+" "+b[1]}
 var g='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Camino de aprendizaje en 5 niveles: '+STOPS.map(function(s){return s[0]}).join(", ")+'. '+(example?"Ejemplo.":"Estás en el nivel "+(cur+1)+".")+'">';
 g+='<defs><linearGradient id="'+uid+'" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8f3f5"/><stop offset="1" stop-color="#fff1ea"/></linearGradient></defs>';
 g+='<rect width="'+W+'" height="'+H+'" rx="22" fill="url(#'+uid+')"/>';
 g+='<circle cx="296" cy="50" r="22" fill="#ff6b3d" opacity=".9"/><circle cx="296" cy="50" r="32" fill="none" stroke="#ff6b3d" stroke-opacity=".25" stroke-width="6"/>';
 g+='<path d="'+d+'" fill="none" stroke="#cfe0e3" stroke-width="22" stroke-linecap="round"/>';
 g+='<path d="'+d+'" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>';
 STOPS.forEach(function(s,i){
  var p=pts[i],state=i<cur?"done":(i===cur?"now":"next"),left=i%2===0;
  var fill=state==="done"?"#14606f":(state==="now"?"#ff6b3d":"#fff"),stroke=state==="next"?"#9fbfc5":fill,tc=state==="next"?"#14606f":"#fff";
  if(state==="now")g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="30" fill="#ff6b3d" opacity=".18"><animate attributeName="r" values="24;34;24" dur="2.4s" repeatCount="indefinite"/></circle>';
  g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="20" fill="'+fill+'" stroke="'+stroke+'" stroke-width="3"/>';
  g+='<text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle" font-size="16" font-weight="700" fill="'+tc+'">'+(state==="done"?"✓":(i+1))+'</text>';
  var tx=left?p[0]+32:p[0]-32,an=left?"start":"end";
  g+='<text x="'+tx+'" y="'+(p[1]-8)+'" text-anchor="'+an+'" font-size="12" font-weight="700" fill="#ff6b3d" letter-spacing=".5">NIVEL '+(i+1)+' · '+s[0].toUpperCase()+'</text>';
  g+='<text x="'+tx+'" y="'+(p[1]+11)+'" text-anchor="'+an+'" font-size="15" font-weight="700" fill="#0e4d5c">'+s[1]+'</text>';
  g+='<text x="'+tx+'" y="'+(p[1]+29)+'" text-anchor="'+an+'" font-size="12.5" fill="#4d6a70">'+s[2]+'</text>';
  if(state==="now"){var bx=left?p[0]-44:p[0]+44;g+='<g transform="translate('+(bx-34)+' '+(p[1]-48)+')"><rect width="68" height="24" rx="12" fill="#0e4d5c"/><text x="34" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">'+(example?"Empiezas":"Tú estás")+'</text></g>'}
 });
 g+='<text x="296" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#0e4d5c">Tu meta</text>';
 g+='</svg>';
 el.innerHTML=g;
}
window.IkPath={draw:draw};
document.querySelectorAll(".pathsvg[data-path]").forEach(function(el){draw(el,+el.dataset.path,true)});
})();
