/* Caja de cuenta en la app: entrar con Google (opcional, 14+), estado y borrar cuenta. */
(function(){
"use strict";
var GL='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function esc(t){return String(t||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function render(u){document.querySelectorAll("[data-account]").forEach(function(box){
 if(u){box.innerHTML='<div class="acc on">'+(u.photo?'<img src="'+esc(u.photo)+'" alt="" width="36" height="36" referrerpolicy="no-referrer">':'')+'<div><b>'+esc(u.name||u.email)+'</b><span>✓ Tu progreso se guarda en tu cuenta</span></div><details class="accmore"><summary aria-label="Opciones de la cuenta">⋯</summary><button type="button" data-acc="logout">Cerrar sesión</button><button type="button" data-acc="remove" class="danger">Borrar mi cuenta y mis datos</button></details></div>'}
 else{box.innerHTML='<div class="acc"><div><b>'+(box.dataset.account==="welcome"?'¿Ya tienes cuenta?':'Guarda tu progreso')+'</b><span>'+(box.dataset.account==="welcome"?'Entra para recuperar tu nivel y tu ruta.':'Entra con Google para no perderlo y verlo en todos tus dispositivos. Opcional.')+'</span></div><button type="button" class="gbtn" data-acc="login">'+GL+' Entrar con Google</button></div>'}})}
function gate(){var d=document.getElementById("agegate");if(!d){d=document.createElement("div");d.id="agegate";d.className="sheet";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","ag-t");
 d.innerHTML='<div class="sheetbox"><h2 id="ag-t">Antes de entrar</h2><p>Con tu cuenta guardamos tu nombre, tu correo y tu progreso para que no lo pierdas. Puedes borrarlo todo cuando quieras.</p><form id="ag-f" class="cform"><label class="mchk"><input type="checkbox" id="ag-age" required> Tengo 14 años o más</label><label class="mchk"><input type="checkbox" id="ag-pp" required> He leído la <a href="privacidad.html" target="_blank" rel="noopener">política de privacidad</a></label><button class="btn" type="submit">Continuar con Google</button><button class="btn line" type="button" id="ag-x">Ahora no</button><p class="shnote">¿Tienes menos de 14 años? Puedes usar la app igual, sin cuenta: tu progreso se guarda en este dispositivo.</p></form></div>';
 document.body.appendChild(d);d.querySelector("#ag-x").onclick=function(){d.hidden=true};
 d.querySelector("#ag-f").onsubmit=function(e){e.preventDefault();try{localStorage.setItem("ikigaia-consent-v1",JSON.stringify({edad14:true,privacidad:true,fecha:new Date().toISOString()}))}catch(_){}d.hidden=true;window.IkCloud&&IkCloud.login()}}
 d.hidden=false}
document.addEventListener("click",function(e){var b=e.target.closest("[data-acc]");if(!b||!window.IkCloud)return;var a=b.dataset.acc;
 if(a==="login"){var ok=false;try{ok=!!localStorage.getItem("ikigaia-consent-v1")}catch(_){}if(ok)IkCloud.login();else gate()}
 else if(a==="logout")IkCloud.logout();else if(a==="remove")IkCloud.remove()});
window.addEventListener("ik-auth",function(e){render(e.detail)});
render(null);
})();
