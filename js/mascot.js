/* Kiga, la mascota de IkigaIA: una piedrecita del camino con un brote. */
window.IkMascot=function(mood){
 var happy=mood==="happy";
 var eyes=happy
  ?'<path d="M40 62 q7 -9 14 0" fill="none" stroke="#0b2f38" stroke-width="4" stroke-linecap="round"/><path d="M68 62 q7 -9 14 0" fill="none" stroke="#0b2f38" stroke-width="4" stroke-linecap="round"/>'
  :'<ellipse cx="47" cy="62" rx="9" ry="10" fill="#fff"/><ellipse cx="75" cy="62" rx="9" ry="10" fill="#fff"/><circle cx="49" cy="64" r="4.6" fill="#0b2f38"/><circle cx="77" cy="64" r="4.6" fill="#0b2f38"/><circle cx="50.5" cy="62" r="1.5" fill="#fff"/><circle cx="78.5" cy="62" r="1.5" fill="#fff"/>';
 var mouth=happy?'<path d="M50 78 q11 13 22 0 z" fill="#0b2f38"/><path d="M55 83 q6 4 12 0" fill="#ff6b3d"/>':'<path d="M53 79 q8 7 16 0" fill="none" stroke="#0b2f38" stroke-width="3.5" stroke-linecap="round"/>';
 var spark=happy?'<path d="M14 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffb547"/><path d="M104 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffb547"/>':'';
 return '<svg class="kiga'+(happy?' happy':'')+'" viewBox="0 0 122 122" width="96" height="96" role="img" aria-label="Kiga, la mascota de IkigaIA">'+spark+
 '<path d="M61 30 c-1 -8 1 -14 5 -19" fill="none" stroke="#3f9b5b" stroke-width="4" stroke-linecap="round"/>'+
 '<path d="M64 15 c8 -9 20 -8 24 -4 c-6 8 -17 10 -24 4z" fill="#4fb36b"/><path d="M62 19 c-7 -8 -18 -7 -21 -3 c5 7 15 9 21 3z" fill="#6cc785"/>'+
 '<path d="M16 76 c-3 -28 18 -48 45 -48 c29 0 47 18 45 46 c-2 26 -22 38 -46 38 c-25 0 -42 -12 -44 -36z" fill="#1f7484"/>'+
 '<path d="M30 90 c6 12 20 17 32 17 c17 0 30 -7 36 -19 c-10 8 -22 11 -36 11 c-13 0 -24 -3 -32 -9z" fill="#185f6c"/>'+
 '<ellipse cx="44" cy="44" rx="12" ry="6" fill="#ffffff" opacity=".18" transform="rotate(-20 44 44)"/>'+
 '<path d="M18 80 c-9 -2 -13 -9 -11 -15" fill="none" stroke="#1f7484" stroke-width="7" stroke-linecap="round"/>'+
 '<path d="M104 78 c9 -3 12 -11 9 -17" fill="none" stroke="#1f7484" stroke-width="7" stroke-linecap="round"/>'+
 eyes+'<ellipse cx="36" cy="76" rx="6" ry="4" fill="#ff8a65" opacity=".75"/><ellipse cx="86" cy="76" rx="6" ry="4" fill="#ff8a65" opacity=".75"/>'+mouth+'</svg>';
};
