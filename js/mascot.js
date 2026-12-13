/* Kiga, la mascota de IkigaIA: una piedra del camino con un brote. Parpadea, se balancea y celebra. */
window.IkMascot=function(mood){
 var dance=mood==="dance",happy=mood==="happy"||dance;
 var eyes=happy
  ?'<g class="k-eyes"><path d="M48 62 q7 -9 14 0" fill="none" stroke="#2b2f2e" stroke-width="4" stroke-linecap="round"/><path d="M78 62 q7 -9 14 0" fill="none" stroke="#2b2f2e" stroke-width="4" stroke-linecap="round"/></g>'
  :'<g class="k-eyes"><ellipse cx="55" cy="62" rx="8" ry="9" fill="#fff"/><ellipse cx="85" cy="62" rx="8" ry="9" fill="#fff"/><circle cx="57" cy="64" r="4.3" fill="#2b2f2e"/><circle cx="87" cy="64" r="4.3" fill="#2b2f2e"/><circle cx="58.5" cy="62" r="1.4" fill="#fff"/><circle cx="88.5" cy="62" r="1.4" fill="#fff"/></g>';
 var mouth=happy?'<path d="M60 76 q10 12 20 0 z" fill="#2b2f2e"/><path d="M64 80 q6 4 12 0" fill="#ff6b3d"/>':'<path d="M62 77 q8 6 16 0" fill="none" stroke="#2b2f2e" stroke-width="3.5" stroke-linecap="round"/>';
 var spark=dance?'<g class="k-notes"><text x="6" y="40" font-size="20" fill="#1f9bb3">♪</text><text x="120" y="30" font-size="22" fill="#ff6b3d">♫</text><text x="124" y="70" font-size="16" fill="#2e9d5b">♪</text></g><g class="k-hat"><path d="M58 34 L70 6 L82 34 Z" fill="#ff6b3d"/><path d="M62 26 L78 26" stroke="#ffd166" stroke-width="3"/><circle cx="70" cy="6" r="4" fill="#ffd166"/></g>':happy?'<g class="k-spark"><path d="M12 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffb547"/><path d="M128 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffb547"/></g>':'';
 return '<svg class="kiga'+(dance?' dance':happy?' happy':'')+'" viewBox="0 0 140 118" width="104" height="88" role="img" aria-label="Kiga, la mascota de IkigaIA">'+spark+
 '<ellipse cx="70" cy="110" rx="46" ry="5" fill="#000" opacity=".12"/>'+
 '<g class="k-body">'+
 (dance?'<g class="k-sprout" style="display:none">':'<g class="k-sprout">')+'<path d="M70 34 c-1 -8 1 -13 4 -17" fill="none" stroke="#3f9b5b" stroke-width="3.5" stroke-linecap="round"/><path d="M73 19 c7 -8 17 -7 21 -3 c-5 7 -15 9 -21 3z" fill="#4fb36b"/><path d="M71 22 c-6 -7 -15 -6 -18 -2 c4 6 13 8 18 2z" fill="#6cc785"/></g>'+
 '<path class="k-arm k-arm-l" d="M22 76 c-9 -2 -13 -8 -12 -14" fill="none" stroke="#8f9996" stroke-width="7" stroke-linecap="round"/>'+
 '<path class="k-arm k-arm-r" d="M118 74 c9 -3 12 -10 10 -16" fill="none" stroke="#8f9996" stroke-width="7" stroke-linecap="round"/>'+
 '<path d="M14 74 C10 50 30 34 66 32 C102 30 130 44 128 70 C126 94 104 106 70 106 C36 106 17 96 14 74Z" fill="#a7b0ad"/>'+
 '<path d="M20 86 C30 100 50 106 70 106 C100 106 122 96 127 78 C114 92 94 98 70 98 C46 98 30 94 20 86Z" fill="#8f9996"/>'+
 '<path d="M30 52 C38 40 54 36 70 36" fill="none" stroke="#c9d0cd" stroke-width="6" stroke-linecap="round" opacity=".8"/>'+
 '<circle cx="34" cy="70" r="2.2" fill="#8a9490"/><circle cx="104" cy="52" r="1.8" fill="#8a9490"/><circle cx="112" cy="84" r="2.4" fill="#8a9490"/><circle cx="42" cy="92" r="1.6" fill="#7f8986"/><circle cx="96" cy="94" r="1.6" fill="#7f8986"/><circle cx="58" cy="44" r="1.4" fill="#93a09b"/>'+
 '<path d="M108 40 l-5 7 3 5" fill="none" stroke="#8a9490" stroke-width="1.6" stroke-linecap="round"/>'+
 eyes+'<ellipse cx="44" cy="74" rx="6" ry="3.6" fill="#ff8a65" opacity=".7"/><ellipse cx="96" cy="74" rx="6" ry="3.6" fill="#ff8a65" opacity=".7"/>'+mouth+
 '</g></svg>';
};
