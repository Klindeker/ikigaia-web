/* Cuenta opcional con Google: guarda y sincroniza el progreso en Firebase (Firestore, Madrid). */
import {initializeApp} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import {getAuth,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,onAuthStateChanged,signOut,deleteUser,reauthenticateWithPopup} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc,deleteDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const app=initializeApp({apiKey:"AIzaSyDWIrkAnPH3eAOmRfftpW5u7sLOhNK3aJQ",authDomain:"ikigaia-ccb76.firebaseapp.com",projectId:"ikigaia-ccb76",storageBucket:"ikigaia-ccb76.firebasestorage.app",messagingSenderId:"520017451768",appId:"1:520017451768:web:3b60f98c8bccd7cd27790d"});
const auth=getAuth(app),db=getFirestore(app);auth.languageCode="es";
const KEYS={ruta:"ikigaia-ruta-v1",diag:"ikigaia-diag-v1",mis:"ikigaia-mis-v1",meta:"ikigaia-meta-v1"};
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(_){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const track=(p,t)=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:p,title:t,event:true})}catch(_){}};
const RANK={none:0,skipped:1,started:2,done:3};

function local(){return{ruta:get(KEYS.ruta,null),diag:get(KEYS.diag,[]),mis:get(KEYS.mis,[]),meta:get(KEYS.meta,{})}}
function mergeRuta(a,b){if(!a)return b;if(!b)return a;const r=Object.assign({},b,a);r.perfil=a.perfil||b.perfil;r.rec=(a.rec&&a.rec.length?a.rec:b.rec)||[];
 r.c={};new Set([...Object.keys(a.c||{}),...Object.keys(b.c||{})]).forEach(k=>{const x=(a.c||{})[k]||"none",y=(b.c||{})[k]||"none";r.c[k]=RANK[x]>=RANK[y]?x:y});
 r.m={};if((a.mv||0)===(b.mv||0)){new Set([...Object.keys(a.m||{}),...Object.keys(b.m||{})]).forEach(k=>{const x=(a.m||{})[k]||[],y=(b.m||{})[k]||[];r.m[k]=Array.from({length:Math.max(x.length,y.length)},(_,i)=>!!(x[i]||y[i]))})}else r.m=(a.mv||0)>(b.mv||0)?a.m:b.m;
 r.mv=Math.max(a.mv||0,b.mv||0);r.skip=Object.assign({},b.skip||{},a.skip||{});return r}
function mergeList(a,b,key){const out=[],seen=new Set();[...(b||[]),...(a||[])].forEach(x=>{const k=key(x);if(!seen.has(k)){seen.add(k);out.push(x)}else{const i=out.findIndex(y=>key(y)===k);out[i]=x}});return out}
function merge(l,c){return{ruta:mergeRuta(l.ruta,c.ruta),diag:mergeList(l.diag,c.diag,x=>x.d),mis:mergeList(l.mis,c.mis,x=>(x.t||"")+"|"+(x.u||"")),meta:Object.assign({},c.meta||{},l.meta||{})}}
function progress(r){if(!r||!r.rec||!window.IkCat)return 0;let t=0,d=0;r.rec.forEach(k=>{const n=(IkCat[k]&&IkCat[k].mods||[]).length;if(!n)return;t+=n;d+=Math.min(n,((r.m||{})[k]||[]).filter(Boolean).length)});return t?Math.round(d/t*100):0}

let user=null,lastSent="",busy=false;
async function pull(u){
 const ref=doc(db,"users",u.uid),snap=await getDoc(ref),cloud=snap.exists()?snap.data():{};
 const m=merge(local(),cloud);
 if(m.ruta)put(KEYS.ruta,m.ruta);put(KEYS.diag,m.diag);put(KEYS.mis,m.mis);put(KEYS.meta,m.meta);
 await push(u,!snap.exists());return!snap.exists()||JSON.stringify(cloud.ruta||null)!==JSON.stringify(m.ruta||null)}
async function push(u,first){
 const l=local(),body={ruta:l.ruta,diag:l.diag,mis:l.mis,meta:l.meta};const s=JSON.stringify(body);if(s===lastSent&&!first)return;
 const data=Object.assign({},body,{nombre:u.displayName||"",email:u.email||"",perfil:(l.ruta&&l.ruta.perfil)||"",progreso:progress(l.ruta),modo:l.meta.modo||"",origen:l.meta.origen||"",actualizado:serverTimestamp()});
 if(first)data.creado=serverTimestamp();
 await setDoc(doc(db,"users",u.uid),data,{merge:true});lastSent=s}
function sync(){if(user&&!busy){busy=true;push(user).catch(()=>{}).finally(()=>{busy=false})}}
setInterval(sync,15000);document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")sync()});window.addEventListener("pagehide",sync);

const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:"select_account"});
async function login(){track("cuenta/login-inicio","Cuenta: inicia login");
 try{await signInWithPopup(auth,provider)}catch(e){if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"))await signInWithRedirect(auth,provider);else if(e&&e.code!=="auth/popup-closed-by-user"&&e.code!=="auth/cancelled-popup-request")alert("No hemos podido iniciar sesión. Inténtalo de nuevo.")}}
async function logout(){await sync();await signOut(auth);location.reload()}
async function remove(){
 if(!confirm("Se borrarán tu cuenta y todo tu progreso guardado en la nube. En este dispositivo se mantiene tu progreso. ¿Seguro?"))return;
 const u=auth.currentUser;if(!u)return;
 try{await deleteDoc(doc(db,"users",u.uid));await deleteUser(u)}catch(e){if(e&&e.code==="auth/requires-recent-login"){await reauthenticateWithPopup(u,provider);await deleteUser(u)}else{alert("No hemos podido borrar la cuenta. Escríbenos a contacto@ikigaia.es y lo hacemos nosotros.");return}}
 track("cuenta/borrada","Cuenta borrada");alert("Tu cuenta y tus datos en la nube se han borrado.");location.reload()}
getRedirectResult(auth).catch(()=>{});

onAuthStateChanged(auth,async u=>{user=u;
 if(u){const k="ikigaia-synced-"+u.uid;let changed=false;try{changed=await pull(u)}catch(_){}
  let first=false;try{first=!sessionStorage.getItem(k);sessionStorage.setItem(k,"1")}catch(_){}
  if(first){track("cuenta/login","Cuenta: sesión iniciada");if(changed)return location.reload()}}
 window.dispatchEvent(new CustomEvent("ik-auth",{detail:u?{name:u.displayName,email:u.email,photo:u.photoURL}:null}))});
window.IkCloud={login,logout,remove,sync,get user(){return user}};
window.dispatchEvent(new Event("ik-cloud-ready"));
