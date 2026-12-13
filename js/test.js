
{
// Pega aquí el enlace de tu página de reservas de Google Calendar (empieza por https://calendar.app.google/)
const BOOKING="https://calendar.app.google/4vXESbz1hK6KTVC2A";
const track=(path,title)=>{try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:path,title:title||path,event:true})}catch(_){}};
let started=false;
const Q1={t:"¿Cuál es tu situación ahora?",o:[
["Estoy estudiando o buscando mi primer empleo",{exp:3}],
["Trabajo en un puesto no técnico (administración, ventas, atención al cliente…)",{prof:3}],
["Trabajo en un perfil técnico o de datos",{tec:3}],
["Dirijo un equipo o un área",{lid:2,prof:1}],
["Represento a una entidad, universidad o empresa",{lid:3},"org"],
["Otra situación (especifícala)",{exp:1,prof:1},"other"]]};
const V=[
{est:{t:"¿Cómo te sientes ante la IA?",o:[
["Me preocupa cómo afectará a mi futuro profesional",{exp:2},"fear"],
["Me da curiosidad, pero no sé por dónde empezar",{exp:2}],
["Me abruma lo rápido que cambia todo",{exp:1}],
["La uso en mis estudios y me gustaría dedicarme a ella",{exp:2}]]},
trab:{t:"¿Cómo te sientes ante la IA?",o:[
["Me preocupa: creo que puede afectar a mi trabajo",{prof:2},"fear"],
["Me da curiosidad, pero no sé por dónde empezar",{exp:2,prof:1}],
["Me abruma lo rápido que cambia todo",{prof:1,exp:1}],
["La uso y quiero sacarle más partido",{prof:1,tec:1,lid:1}],
["Trabajo con ella y quiero crecer profesionalmente",{tec:2}]]},
org:{t:"¿Cómo ve la IA tu organización o colectivo?",o:[
["Con preocupación: temen que afecte a su empleo o su futuro",{lid:2},"fear"],
["Con interés, pero sin saber por dónde empezar",{lid:2}],
["Ya la usan, pero sin una dirección clara",{lid:2}],
["Quieren formarse para acceder a empleos relacionados con la IA",{lid:2}]]},
oth:{t:"¿Cómo te sientes ante la IA?",o:[
["Me preocupa cómo puede afectar a mi futuro profesional",{prof:2},"fear"],
["Me da curiosidad, pero no sé por dónde empezar",{exp:2}],
["Me abruma lo rápido que cambia todo",{exp:1,prof:1}],
["La uso y quiero sacarle más partido",{prof:2}],
["Trabajo con ella y quiero crecer profesionalmente",{tec:2}]]}},
{est:{t:"¿Cuánto usas la IA en tus estudios o en tu día a día?",o:[
["Casi nada",{exp:1}],
["Alguna vez, con ChatGPT o similares",{exp:1}],
["A menudo, para estudiar o en mis proyectos",{exp:1}],
["Construyo modelos o proyectos con IA",{exp:1}]]},
trab:{t:"¿Cuánto usas la IA en tu día a día?",o:[
["Casi nada",{exp:1,prof:1}],
["Alguna vez, con ChatGPT o similares",{exp:1,prof:2}],
["A menudo, en mi trabajo",{prof:1,lid:1,tec:1}],
["Construyo modelos o soluciones con IA",{tec:3}]]},
org:{t:"¿Cuánto se usa la IA en tu organización o colectivo?",o:[
["Casi nada",{lid:1}],
["Algunas personas, por su cuenta",{lid:1}],
["En algunos equipos o procesos",{lid:1}],
["Tenemos proyectos o equipos de IA",{lid:1}]]},
oth:{t:"¿Cuánto usas la IA en tu día a día?",o:[
["Casi nada",{exp:1,prof:1}],
["Alguna vez, con ChatGPT o similares",{exp:1,prof:1}],
["A menudo",{prof:2}],
["Construyo modelos o soluciones con IA",{tec:3}]]}},
{est:{t:"¿Qué te gustaría conseguir en los próximos 6 meses?",o:[
["Saber qué rol encaja conmigo",{exp:3}],
["Elegir qué formación o especialización hacer",{exp:3}],
["Conseguir mi primer empleo relacionado con la IA",{exp:3}],
["Aprender a usar la IA en mis estudios y mi día a día",{exp:3}]]},
trab:{t:"¿Qué te gustaría conseguir en los próximos 6 meses?",o:[
["Saber qué rol encaja conmigo",{exp:3}],
["Que la IA me ayude en mi puesto actual",{prof:3}],
["Dar el salto a liderar proyectos o equipos",{tec:3,lid:1}],
["Que mi equipo u organización adopte la IA",{lid:3}]]},
org:{t:"¿Qué queréis conseguir en los próximos 6 meses?",o:[
["Que pierdan el miedo y vean la IA como una oportunidad",{lid:3}],
["Orientarles hacia roles y empleos con futuro",{lid:3}],
["Que la usen en su trabajo diario",{lid:3}],
["Que la organización adopte la IA con un plan",{lid:3}]]},
oth:{t:"¿Qué te gustaría conseguir en los próximos 6 meses?",o:[
["Saber qué rol encaja conmigo",{exp:3}],
["Encontrar empleo o cambiar de sector gracias a la IA",{exp:2,prof:1}],
["Que la IA me ayude en lo que hago ahora",{prof:3}],
["Dar el salto a liderar proyectos o equipos",{tec:3}]]}},
{est:{t:"¿Qué es lo que más te frena?",o:[
["No sé qué aprender ni por dónde empezar",{exp:1},"b0"],
["Me falta tiempo entre estudios y otras obligaciones",{exp:1},"b1"],
["Lo que estudio no me prepara para la IA",{exp:1},"b6"],
["No sé qué salidas o roles hay para alguien como yo",{exp:1},"b3"],
["No sé cómo demostrar lo que sé sin experiencia",{exp:1},"b7"]]},
trab:{t:"¿Qué es lo que más te frena?",o:[
["No sé qué aprender ni por dónde empezar",{exp:1},"b0"],
["No tengo tiempo para formarme",{prof:1},"b1"],
["La formación que encuentro no se aplica a mi trabajo",{prof:1},"b2"],
["No sé qué salidas o roles hay para alguien como yo",{exp:1},"b3"],
["Mi empresa no me forma ni me apoya",{prof:1},"b4"],
["En mi organización falta alguien que lidere el cambio",{lid:1},"b5"]]},
org:{t:"¿Qué es lo que más frena a tu organización o colectivo?",o:[
["La falta de tiempo para formarse",{lid:1},"o1"],
["Formación genérica que no se aplica a su realidad",{lid:1},"o2"],
["No saber qué roles o salidas hay",{lid:1},"o3"],
["Miedo o desconfianza hacia la IA",{lid:1},"o4"],
["Falta alguien que lidere el cambio",{lid:1},"b5"]]},
oth:{t:"¿Qué es lo que más te frena?",o:[
["No sé qué aprender ni por dónde empezar",{exp:1},"b0"],
["No tengo tiempo para formarme",{prof:1},"b1"],
["La formación que encuentro no se aplica a mi situación",{prof:1},"b2"],
["No sé qué salidas o roles hay para alguien como yo",{exp:1},"b3"],
["No sé cómo demostrar lo que sé",{exp:1},"b7"]]}},
{est:null,trab:{t:"¿Qué tipo de ayuda te vendría mejor ahora?",o:[
["Alguien que me oriente para decidir hacia dónde ir",{exp:1},"f0"],
["Un plan práctico que pueda aplicar ya",{prof:1},"f1"],
["Acompañamiento uno a uno durante el cambio",{},"f2"],
["Aprender en grupo con personas en mi situación",{},"f3"]]},
org:{t:"¿Qué tipo de ayuda buscáis?",o:[
["Una charla que inspire y oriente al colectivo",{lid:1},"g0"],
["Un taller práctico y participativo",{lid:1},"g1"],
["Mentoría para algunas personas del grupo",{lid:1},"g2"],
["Un programa de varias sesiones con seguimiento",{lid:1},"g3"]]}}
];
V[4].est=V[4].oth=V[4].trab;
const QM={t:"¿Cómo te gustaría aprender?",o:[["Gratis, a mi ritmo",{},"free","🌱","Tu ruta de cursos gratuitos y la app para seguir tu progreso"],["Con tutor",{},"tutor","🧑‍🏫","Sesiones de acompañamiento: primera sesión gratuita para conocernos"]]};
const QS={t:"¿Cómo nos has conocido?",o:[["LinkedIn",{},"src-linkedin","💼"],["Google",{},"src-google","🔎"],["Me lo recomendó alguien",{},"src-reco","🤝"],["En una charla o taller",{},"src-charla","🎤"],["Otras redes sociales",{},"src-redes","📱"],["Otro",{},"src-otro","💬"]]};
V.push({est:QM,trab:QM,org:QM,oth:QM},{est:QS,trab:QS,org:QS,oth:QS});
const seg=()=>[ "est","trab","trab","trab","org","oth"][ans[0]]||"trab";
const qv=k=>k===0?Q1:V[k-1][seg()];
const Q={length:8};
const ICO=[["🎓","💼","💻","🧭","🏛️","💬"],["😟","🤔","😵‍💫","🚀","📈"],["🌱","💬","⚡","🛠️"],["🧭","📚","🎯","🤝"],["🗺️","⏰","🧩","🔎","🏢","🙋"],["🧭","📋","🤝","👥"]];
const SAY=["¡Hola! Soy Kiga y te acompaño en este test. Empecemos:","Cuéntame un poco más:","Vamos bien. Ahora:","Ya casi lo tenemos:","Esto me ayuda a afinar tu ruta:","Una más y te enseño tu perfil:","¡Tu ruta está casi lista! Elige cómo seguir:","Última pregunta, por curiosidad:"];
const C={
eoai:["Curso · Español","Elementos de la IA","El punto de partida de referencia: qué es la IA, sin matemáticas ni código.","Gratis, con certificado · ~30 h","https://www.elementsofai.com/es/"],
ai4e:["Curso · Español","IA para todos (Andrew Ng)","Qué puede y qué no puede hacer la IA y cómo se aplica en una organización.","Clases gratis · ~7 h","https://www.coursera.org/learn/ai-for-everyone-es"],
dot:["Vídeos · Español","Dot CSV","Divulgación de IA en español para estar al día de forma amena.","YouTube · gratis","https://www.youtube.com/@DotCSV"],
b3:["Vídeos · Inglés","Redes neuronales (3Blue1Brown)","La explicación visual de cómo aprende una red neuronal y cómo funcionan los modelos de lenguaje.","YouTube · gratis · ~2-3 h","https://www.3blue1brown.com/topics/neural-networks"],
ms:["Microsoft Learn · Español","Trabaja de forma más inteligente con IA (Microsoft Learn)","Ruta gratuita en español para escribir prompts eficaces con Copilot en Word, Excel, Outlook y Teams.","Gratis · con insignias","https://learn.microsoft.com/es-es/training/paths/craft-effective-prompts-copilot-microsoft-365/"],
afl:["Curso · Metodología","AI Fluency (Claude Academy)","Aprende a trabajar con ChatGPT, Claude o Copilot con un método: qué delegar, cómo describir la tarea, cómo evaluar la respuesta y cómo usarla con responsabilidad. Con ejercicios.","Gratis, con certificado · 3-4 h","https://academy.claude.com/courses/ai-fluency-framework-foundations"],
lp:["Guía · Español","Learn Prompting","Guía práctica para escribir prompts, de lo básico a técnicas avanzadas, con ejemplos que puedes copiar y probar.","Gratis · a tu ritmo","https://learnprompting.org/es/docs/intro"],
met:["Ejercicio práctico · IkigaIA","Tu primer prompt con método","Seis pasos y un ejercicio para practicar hoy mismo con la herramienta que ya usas.","10 minutos · gratis","aprende.html#prompts"],
biz:["Curso · Líderes · Español","Transformación de su negocio con IA (Microsoft Learn)","Para líderes: cómo definir una estrategia de IA, priorizar casos de uso y gestionar el cambio en la organización.","Gratis · con insignias","https://learn.microsoft.com/es-es/training/paths/transform-your-business-with-microsoft-ai/"],
hfa:["Curso · Técnico · Inglés","AI Agents Course (Hugging Face)","Entiende, usa y construye agentes de IA paso a paso, con ejercicios prácticos y certificado gratuito.","Gratis, con certificado · 3-4 h por semana","https://huggingface.co/learn/agents-course/unit0/introduction"],
api:["Curso · Técnico · Inglés","Building with the Claude API (Claude Academy)","Para perfiles técnicos: integra modelos de lenguaje en aplicaciones reales, con herramientas, RAG y agentes.","Gratis · requiere Python","https://academy.claude.com/courses/claude-platform-101"],
sepe:["Formación pública","Cursos gratuitos de Fundae (Digitalízate)","Cursos gratuitos para personas en desempleo y trabajadores en activo.","Busca «inteligencia artificial»","https://www.fundae.es/digitalizate"]
};
const PC={exp:["met","cap","msgen","afl"],prof:["met","ms","afl","c101"],tec:["afl","msgen","hfa","biz"],lid:["biz","afl","smb","ms"]};
if(window.IkCat)Object.keys(IkCat).forEach(k=>{const c=IkCat[k];C[k]=[c.k.replace(/ · (Inglés|Español)$/,""),c.n,c.d,(c.lang?"En "+IkLang[c.lang].toLowerCase()+" · ":"")+c.dur,c.u]});
const usesGenAI=()=>{const builds=ans[2]===3;const named=/chat ?gpt|claude|copilot|gemini|\bia\b/i.test(other||"");return !builds||named};
const coursesFor=key=>[...PC[key]];
const T={
piedras:["Charla","Las piedras del camino","De analista a director de IA: resiliencia, síndrome del impostor y cómo decidir qué haces con los obstáculos."],
de1ax:["Taller interactivo","De 1 a X: crea tu equipo de IA","Montas un equipo de IA desde cero, descubres cada rol y puntúas con el Ikigai cuál encaja contigo."],
beyond:["Masterclass","Más allá del experimento","Cómo un modelo de Machine Learning se convierte en un producto que el negocio usa y confía."],
puesto:["Taller práctico","Tu puesto + IA","Analizas tus propias tareas: cuáles automatiza la IA, cuáles mejora y cuáles siguen siendo tuyas.",1],
lider:["Programa","De técnico a líder","El salto de construir modelos a liderar proyectos, personas y conversaciones con dirección.",1],
empresa:["Para organizaciones","Charla para tu equipo o entidad","Cualquiera de las charlas adaptada a tu colectivo, con dinámica participativa."]
};
const P={
exp:{r:[["Sesión de orientación gratuita","10 minutos para aclarar desde dónde partes y salir con una primera dirección, sin compromiso."],["Descubres tu rol","Hacemos juntos el ejercicio Ikigai con los roles de la IA y elegimos una dirección."],["Tu ruta, con seguimiento","Te proponemos qué aprender, en qué orden y con qué recursos, muchos gratuitos, y revisamos tus avances."]],n:"Explorador/a del camino",l:"Tienes ganas y te falta el mapa. Tu primer paso es descubrir qué rol de la IA encaja contigo antes de elegir qué aprender.",t:["de1ax","piedras"],s:["Haz el juego Ikigai de roles: puntúa de 0 a 4 cada rol de un equipo de IA.","Elige el rol con más puntos y una primera habilidad para aprender en 30 días.","Reserva tu sesión de orientación gratuita y concretamos tu ruta."]},
prof:{r:[["Sesión de orientación gratuita","10 minutos para ver cómo afecta la IA a tu puesto y salir con un primer paso concreto, sin compromiso."],["Mapa de tu puesto","Analizamos tus tareas: qué automatiza la IA, qué mejora y qué te hace imprescindible."],["Te acompañamos en el cambio","Mientras aplicas la IA en tu trabajo o te preparas para un nuevo rol, con revisiones periódicas."]],n:"Profesional en evolución",l:"Tu experiencia vale. La IA puede hacerla más valiosa si decides qué tareas delegar y cuáles potenciar.",t:["puesto","piedras","de1ax"],s:["Apunta las 10 tareas que más repites en una semana.","Marca cada una: la automatiza la IA, la mejora la IA o sigue siendo humana.","Prueba la IA esta semana en una sola tarea y cuéntanoslo en la sesión de 10 minutos."]},
tec:{r:[["Sesión de orientación gratuita","10 minutos para concretar a qué rol quieres llegar y qué te separa de él, sin compromiso."],["Tu plan de salto","Trabajamos negocio, comunicación con dirección y gestión de personas con casos reales."],["Mentoría continuada","Te acompañamos en tus primeros proyectos de cara al negocio o en tu primer equipo."]],n:"Técnico/a con vocación de líder",l:"Ya sabes construir. El salto está en entender el negocio, convencer a las personas y conseguir que lo que haces se use.",t:["beyond","lider","piedras"],s:["Elige un proyecto tuyo y escribe su caso de negocio en una página: problema, valor y coste.","Explícaselo a alguien no técnico y anota qué no entendió.","Reserva 10 minutos y lo revisamos juntos."]},
lid:{r:[["Sesión de orientación gratuita","10 minutos para entender vuestro reto con la IA y proponeros por dónde empezar, sin compromiso."],["Diagnóstico de adopción","Identificamos el primer caso de valor y las resistencias que vais a encontrar."],["Acompañamiento al equipo","Charlas, talleres y seguimiento para que la IA se use de verdad y la gente la haga suya."]],n:"Líder del cambio",l:"Tu reto no es la tecnología, son las personas: que tu equipo u organización adopte la IA y la haga suya.",t:["beyond","de1ax","empresa"],s:["Elige un problema de negocio concreto en el que la IA pueda demostrar valor rápido.","Identifica quién tiene que confiar en la solución para que se use.","Reserva 10 minutos y vemos qué formato encaja con tu equipo."]}
};
const TIP={b0:["Empieza pequeño","Una tarea, una herramienta y una semana. No hace falta tenerlo todo claro para dar el primer paso."],b1:["Poco tiempo, bien enfocado","Un par de horas a la semana bastan si sabes qué aprender primero. Te ayudamos a priorizar."],b2:["Aprende sobre tu propio trabajo","La formación útil parte de tus tareas reales, no de cursos genéricos. Lo trabajamos sobre tu día a día."],b3:["Hay más salidas de las que crees","Producto, datos, adopción, formación interna… Con el ejercicio Ikigai vemos qué roles encajan con tu experiencia."],b4:["No esperes a tu empresa","Hay mucha formación gratuita y de calidad; el reto es elegir bien. Te ayudamos a montar tu propia ruta."],b5:["El cambio necesita a alguien que lo impulse","Puedes ser tú. Empieza por un caso pequeño que demuestre valor y suma aliados."],b6:["Tus estudios son una base, no un límite","Lo que te falta se puede aprender en paralelo. Te ayudamos a elegir qué complementar y en qué orden."],b7:["Demuestra con proyectos","Un proyecto pequeño y real enseña más que un título. Te ayudamos a elegir uno y a contarlo en tu CV y en LinkedIn."],o1:["Poco tiempo, bien aprovechado","Sesiones cortas y prácticas, pensadas para encajar en su día a día."],o2:["Formación sobre su realidad","Adaptamos la sesión a vuestro colectivo, con casos y ejemplos cercanos a lo que hacen."],o3:["Mostrar el mapa de roles","Con el taller «De 1 a X» descubren los roles de la IA y cuál encaja con cada persona."],o4:["Del miedo a la oportunidad","Una historia real y cercana ayuda a perder el miedo. Es el punto de partida de «Las piedras del camino»."]};
const FMT={g0:["Lo que buscáis: una charla","Una historia real que inspire y oriente, con participación del público."],g1:["Lo que buscáis: un taller","Dinámicas participativas en las que el grupo decide y aprende haciendo."],g2:["Lo que buscáis: mentoría","Seguimiento personal para las personas que más lo necesitan."],g3:["Lo que buscáis: un programa","Varias sesiones con objetivos y seguimiento para que el cambio se note."],f0:["Lo que necesitas: orientación","Antes de aprender nada nuevo, aclaramos juntos hacia dónde quieres ir."],f1:["Lo que necesitas: un plan","De la primera sesión sales con una acción concreta para esta misma semana."],f2:["Lo que necesitas: acompañamiento","Mentoría uno a uno con seguimiento: no recorres el camino solo."],f3:["Lo que necesitas: un grupo","Talleres y grupos reducidos con personas que están en tu misma situación."]};
let ans=[],i=0,other="";
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const $=id=>document.getElementById(id);
const path=$("path"),qEl=$("q"),back=$("back"),go=$("go"),res=$("res"),quiz=$("quiz");
path.addEventListener("click",e=>{if(e.target.id==="qback"&&i>0){i--;show()}});
go.addEventListener("click",()=>{if(ans[i]==null)return;const o=qv(i).o[ans[i]];if(o[2]==="other"){$("otherGo").click();return}next()});
function drawPath(){const pc=Math.round(i/Q.length*100);path.innerHTML=`<button type="button" class="qback" id="qback" aria-label="Pregunta anterior" ${i===0?"disabled":""}>↶</button><div class="qbar" role="progressbar" aria-label="Progreso del test" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><span style="width:${Math.max(pc,4)}%"></span></div><a class="qclose" href="${/[?&]app=1/.test(location.search)?"app.html":"index.html"}" aria-label="Salir del test">✕</a>`}
function show(){
drawPath();
const q=qv(i),ic=ICO[i]||[],short=q.o.every(o=>o[0].length<=26&&!o[4]);
qEl.innerHTML=`<div class="qhead">${window.IkMascot?IkMascot(i===6?"happy":"talk"):""}<div><p class="qsay">${SAY[i]||""}</p><h3>${q.t}</h3></div></div><div class="opts ${short?"two":""}">${q.o.map((o,k)=>`<button type="button" class="opt ${ans[i]===k?"sel":""}" data-k="${k}" aria-pressed="${ans[i]===k}"><span class="oi" aria-hidden="true">${o[3]||ic[k]||"•"}</span><span class="ot">${o[0]}${o[4]?`<small>${o[4]}</small>`:""}</span></button>`).join("")}</div>${ans[i]!=null&&q.o[ans[i]][2]==="other"?otherBox():""}`;
back.disabled=i===0;go.disabled=ans[i]==null||(q.o[ans[i]][2]==="other"&&!other);go.textContent=i===Q.length-1?"Ver mi resultado":"Continuar";
}
function otherBox(){return `<div class="other"><label for="otherTxt">Cuéntanos brevemente tu situación</label><div class="orow"><input id="otherTxt" type="text" maxlength="120" placeholder="Por ejemplo: autónomo, en paro, cambiando de sector…"><button type="button" class="btn" id="otherGo">Continuar</button></div></div>`}
function next(){if(i<Q.length-1){i++;show()}else result()}
qEl.addEventListener("click",e=>{
if(e.target.id==="otherGo"){const v=$("otherTxt").value.trim();if(!v){$("otherTxt").focus();return}other=v;next();return}
const b=e.target.closest(".opt");if(!b)return;if(!started){started=true;track("test-iniciado","Test iniciado")}if(i===0&&ans[0]!==+b.dataset.k)ans.length=0;ans[i]=+b.dataset.k;
if(qv(i).o[ans[i]][2]==="other"){show();const t=$("otherTxt");t.value=other;t.focus();return}
if(i===0)other="";
show()});
qEl.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="otherTxt"){e.preventDefault();$("otherGo").click()}});
back.addEventListener("click",()=>{if(i>0){i--;show()}});
function result(){
const sc={exp:0,prof:0,tec:0,lid:0},fl=new Set();
ans.forEach((a,k)=>{const o=qv(k).o[a];for(const p in o[1])sc[p]+=o[1][p];if(o[2])fl.add(o[2])});
const sg=seg(),key=sg==="est"?"exp":sg==="org"?"lid":Object.keys(sc).sort((a,b)=>sc[b]-sc[a])[0],p=P[key],org=fl.has("org");
let talks=[...p.t];
if(fl.has("fear")&&!talks.includes("piedras"))talks.splice(1,0,"piedras");
if(org&&!talks.includes("empresa"))talks.push("empresa");
track("test-completado/"+key,"Test completado: "+p.n);
const tutor=fl.has("tutor"),src=[...fl].find(f=>f.startsWith("src-"));try{localStorage.setItem("ikigaia-meta-v1",JSON.stringify({modo:tutor?"tutor":"gratis",origen:src?src.slice(4):"",test:new Date().toISOString().slice(0,10)}))}catch(_){}track("test/modo/"+(tutor?"tutor":"gratis"),"Modo: "+(tutor?"con tutor":"gratis"));if(src)track("test/origen/"+src.slice(4),"Nos conoció por: "+src.slice(4));
const tip=[...fl].find(f=>TIP[f]),fmt=[...fl].find(f=>FMT[f]);
const cta=org?["Una primera sesión gratuita para tu organización","10 minutos para entender vuestro colectivo y proponeros la charla o el acompañamiento que más valor os aporte. Antes de contratar nada, conocéis al equipo que lo impartiría.","Reservar sesión gratuita"]:["Tu primera sesión de orientación, gratis","10 minutos para revisar tu resultado y salir con un siguiente paso claro. Sin compromiso: antes de contratar nada, ves quién hay detrás.","Reservar mi sesión gratuita"];
res.innerHTML=`<div class="prof"><div><span class="tag">Tu perfil</span><h2>${p.n}</h2><p class="lede">${p.l}</p>${other?`<p class="sit">Tu situación: ${esc(other)}</p>`:""}<div class="mailres" id="mailres"><b>¿Te enviamos tu resultado por email?</b><p>Te lo mandamos con los próximos pasos y algunos recursos para tu perfil. Sin spam.</p><form id="mailForm"><div class="orow"><input id="mailIn" type="email" required autocomplete="email" placeholder="tu@email.com" aria-label="Tu email"><button class="btn" type="submit">Enviármelo</button></div><label class="consent"><input type="checkbox" id="mailOk" required> <span>Acepto la <a href="privacidad.html">política de privacidad</a> y que me escribáis sobre mi resultado.</span></label></form></div></div>
<div class="cta"><h3>${cta[0]}</h3><p>${cta[1]}</p><a class="btn" id="resBook" href="${BOOKING||"https://calendar.app.google/"}" target="_blank" rel="noopener">${cta[2]}</a><p class="hint">Al reservar, indica tu perfil en el formulario: <b>${p.n}</b></p><div class="whois"><b>Quién hay detrás</b>IkigaIA nace de la experiencia de José María Lucas: Director de IA en una multinacional, profesor del Máster en Gestión de Proyectos de IA en UNIR y 8 años creando equipos de IA desde cero.</div><small>Reservas en Google Calendar: eliges día y hora, dejas tu nombre y email, y recibes la invitación con el enlace de videollamada. Sin crear ninguna cuenta.${BOOKING?"":" (Enlace de ejemplo)"}</small></div></div>
<div class="sec"><h3>Cómo te acompañamos</h3><ol class="route">${p.r.map((r,k)=>`<li><span class="st">${k+1}</span><b>${r[0]}</b><p>${r[1]}</p></li>`).join("")}</ol></div>
<div class="sec notes">${[FMT[fmt],TIP[tip]].filter(Boolean).map(n=>`<div class="notebox"><b>${n[0]}</b>${n[1]}</div>`).join("")}</div>
<div class="sec"><h3>Cursos gratuitos recomendados para tu perfil</h3><div class="talks">${coursesFor(key).map(c=>{const d=C[c];const ext=d[4].startsWith("http");return `<a class="talk rlink" href="${d[4]}"${ext?' target="_blank" rel="noopener"':""}><span class="kind">${d[0]}</span><b>${d[1]}</b><p>${d[2]}</p><small>${d[3]}</small></a>`}).join("")}</div><p class="coursenote">¿No sabes por cuál empezar o te cuesta mantener el ritmo? En la <a href="${BOOKING}" target="_blank" rel="noopener">sesión de orientación gratuita</a> elegimos juntos tu ruta y, si quieres, te acompañamos con seguimiento de tu avance. Marca tu progreso en cada curso y síguelo en <a href="aprende.html#mi-ruta">Mi ruta</a>. ¿Quieres saber cuánto te afecta la IA y medir tu avance? Haz el <a href="diagnostico.html">diagnóstico de 3 minutos</a>.</p></div>
<div class="sec"><h3>Puedes empezar ya</h3><ol class="steps">${p.s.map(s=>`<li><span>${s}</span></li>`).join("")}</ol></div>
<div class="sec"><h3>Charlas y talleres que te ayudarán</h3><div class="talks">${talks.slice(0,4).map(t=>{const d=T[t];return `<div class="talk"><span class="kind">${d[0]}</span>${d[3]?'<span class="soon">Próximamente</span>':""}<b>${d[1]}</b><p>${d[2]}</p></div>`}).join("")}</div></div>
<div class="after"><button class="sec2" type="button" id="copy">Copiar mi resultado</button><button class="sec2" type="button" id="again">Repetir el test</button></div>`;
quiz.style.display="none";res.classList.add("on");{const ct=res.querySelector(".cta");if(ct){if(tutor){ct.classList.add("tutor");const h=ct.querySelector("h3");if(h)h.insertAdjacentHTML("beforebegin",'<span class="tag">Has elegido aprender con tutor</span>');res.insertBefore(ct,res.firstChild)}}}if(window.IkRuta){IkRuta.setProfile(p.n,coursesFor(key));IkRuta.enhance(res)}if(/[?&]app=1/.test(location.search)||window.matchMedia("(display-mode: standalone)").matches){var ab=document.createElement("div");ab.className="appback";ab.innerHTML='<p>Ya tienes tu perfil y tu ruta.</p><a class="btn big" href="app.html">Ver mi nivel y mi ruta</a>';res.insertBefore(ab,res.firstChild)}res.scrollIntoView({behavior:"smooth",block:"start"});
$("resBook").addEventListener("click",()=>track("reserva/test-"+key,"Reserva desde el test: "+p.n));
$("mailForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,b=f.querySelector("button");b.disabled=true;
const body=JSON.stringify({access_key:"14d08db5-c3b8-4e7e-ab9b-5f097a81cf48",subject:"Resultado del test: "+p.n,from_name:"Test IkigaIA",email:$("mailIn").value.trim(),perfil:p.n,cursos:coursesFor(key).map(c=>C[c][1]+" ("+C[c][4]+")").join(" | "),situacion:other||"",modo:tutor?"Con tutor":"Gratis",origen:src?src.slice(4):"",consentimiento:"si"});
try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body});const j=await r.json();if(!j.success)throw 0;$("mailres").innerHTML='<b>¡Hecho!</b><p class="ok">Te enviaremos tu resultado en breve. Mientras tanto, si quieres, reserva tu sesión gratuita.</p>';track("test-email/"+key,"Email de resultado: "+p.n)}catch(_){b.disabled=false;b.textContent="Reintentar"}});
$("again").addEventListener("click",()=>{ans=[];i=0;res.classList.remove("on");quiz.style.display="";show()});
$("copy").addEventListener("click",async e=>{const txt=`Mi perfil IkigaIA: ${p.n}\n${other?"Mi situación: "+other+"\n":""}Charlas: ${talks.slice(0,4).map(t=>T[t][1]).join(", ")}\nCursos recomendados:\n- ${coursesFor(key).map(c=>C[c][1]+": "+(C[c][4].startsWith("http")?C[c][4]:"https://ikigaia.es/"+C[c][4])).join("\n- ")}\nPasos:\n- ${p.s.join("\n- ")}`;try{await navigator.clipboard.writeText(txt);e.target.textContent="Copiado"}catch(_){e.target.textContent="No se pudo copiar"}});
}
show();
}
