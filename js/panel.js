/* Panel privado: solo lo puede leer el correo administrador (lo imponen las reglas de Firestore). */
import {initializeApp} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {getFirestore,collection,getDocs} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyDWIrkAnPH3eAOmRfftpW5u7sLOhNK3aJQ",authDomain:"ikigaia-ccb76.firebaseapp.com",projectId:"ikigaia-ccb76",appId:"1:520017451768:web:3b60f98c8bccd7cd27790d"});
const auth=getAuth(app),db=getFirestore(app),$=id=>document.getElementById(id);
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const fd=t=>t&&t.toDate?t.toDate().toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit",year:"2-digit"}):"";
$("in").onclick=()=>signInWithPopup(auth,new GoogleAuthProvider());$("out").onclick=()=>signOut(auth);
let rows=[];
function draw(){const q=$("f").value.toLowerCase();const r=rows.filter(x=>!q||JSON.stringify([x.nombre,x.email,x.perfil,x.origen,x.modo]).toLowerCase().includes(q));
 $("n").textContent=r.length+" personas";
 $("tb").innerHTML=r.map(x=>{const done=Object.values((x.ruta||{}).c||{}).filter(v=>v==="done").length;return`<tr><td><b>${esc(x.nombre)}</b><br><a href="mailto:${esc(x.email)}">${esc(x.email)}</a></td><td>${esc(x.perfil)}</td><td>${x.modo==="tutor"?"<b>Con tutor</b>":esc(x.modo)}</td><td>${esc(x.origen)}</td><td><div class="pbar"><span style="width:${x.progreso||0}%"></span></div>${x.progreso||0}% · ${done} cursos</td><td>${fd(x.creado)}</td><td>${fd(x.actualizado)}</td></tr>`}).join("")}
$("f").oninput=draw;
const csv=()=>{const h=["nombre","email","perfil","modo","origen","progreso","creado","actualizado"];const l=[h.join(";")].concat(rows.map(x=>h.map(k=>String(k==="creado"||k==="actualizado"?fd(x[k]):(x[k]??"")).replace(/;/g,",")).join(";")));const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["﻿"+l.join("\n")],{type:"text/csv"}));a.download="ikigaia-usuarios.csv";a.click()};
$("csv").onclick=csv;
onAuthStateChanged(auth,async u=>{$("in").hidden=!!u;$("out").hidden=!u;$("data").hidden=true;$("msg").textContent="";
 if(!u)return;
 try{const s=await getDocs(collection(db,"users"));rows=s.docs.map(d=>d.data()).sort((a,b)=>((b.actualizado&&b.actualizado.seconds)||0)-((a.actualizado&&a.actualizado.seconds)||0));$("data").hidden=false;draw()}
 catch(e){$("msg").textContent="Esta cuenta ("+u.email+") no tiene acceso al panel."}});
