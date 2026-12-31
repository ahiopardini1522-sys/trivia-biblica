/* Trivia Bíblica 6.10.0 */
/* ============================================================
   ARTE · íconos, ilustración del inicio y confeti
   Todo está dibujado con código (SVG y canvas): no hay imágenes que bajar y funciona sin internet.
   Los íconos usan currentColor: el color lo da el CSS donde se pone cada uno.
   ============================================================ */
const ICO={
  back:'<path d="M20 7l-9 9 9 9" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  menu:'<path d="M5 9h22M5 16h22M5 23h15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  close:'<path d="M8 8l16 16M24 8L8 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  play:'<path d="M10 5.5l16 10.5-16 10.5z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>',
  grid:'<rect x="5" y="5" width="9.5" height="9.5" rx="2.6"/><rect x="17.5" y="5" width="9.5" height="9.5" rx="2.6"/><rect x="5" y="17.5" width="9.5" height="9.5" rx="2.6"/><rect x="17.5" y="17.5" width="9.5" height="9.5" rx="2.6"/>',
  brush:'<path d="M16 4a12 12 0 100 24c2.4 0 3-1.8 2-3.4-1-1.8.3-3.6 2.3-3.6H24c2.5 0 4-2 4-5C28 9 22.6 4 16 4z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="10.5" cy="14" r="2"/><circle cx="16" cy="9.5" r="2"/><circle cx="21.5" cy="13" r="2"/>',
  up:'<path d="M8 19l8-8 8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
  down:'<path d="M8 13l8 8 8-8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
  plus:'<path d="M16 7v18M7 16h18" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
  book:'<path d="M16 9c-3-2.5-7-3-11-2.5v18c4-.5 8 0 11 2.5 3-2.5 7-3 11-2.5v-18C23 6 19 6.5 16 9zM16 9v18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>',
  wheel:'<circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 4v24M5.6 10l20.8 12M5.6 22l20.8-12" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="16" r="4"/>',
  star:'<path d="M16 4L19.29 12.47L28.36 12.98L21.33 18.73L23.64 27.52L16 22.6L8.36 27.52L10.67 18.73L3.64 12.98L12.71 12.47Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  swords:'<g><path d="M4.2 4.2L8.4 5.2L18.6 15.4L15.4 18.6L5.2 8.4Z"/><path d="M13.2 21.6L21.6 13.2" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M19.8 19.8L24.4 24.4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="25.9" cy="25.9" r="1.9"/></g><g transform="matrix(-1 0 0 1 32 0)"><path d="M4.2 4.2L8.4 5.2L18.6 15.4L15.4 18.6L5.2 8.4Z"/><path d="M13.2 21.6L21.6 13.2" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M19.8 19.8L24.4 24.4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="25.9" cy="25.9" r="1.9"/></g>',
  dice:'<rect x="4.5" y="4.5" width="23" height="23" rx="6.4"/><g class="cut"><circle cx="11" cy="11" r="2.2"/><circle cx="21" cy="11" r="2.2"/><circle cx="16" cy="16" r="2.2"/><circle cx="11" cy="21" r="2.2"/><circle cx="21" cy="21" r="2.2"/></g>',
  timer:'<circle cx="16" cy="18.2" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 18.2V12.4M16 18.2l4.2 2.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="11.8" y="2.4" width="8.4" height="3.4" rx="1.5"/><path d="M16 5.6V8" stroke="currentColor" stroke-width="2.4"/><path d="M24.4 8.4l2.4-2.4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  globe:'<circle cx="16" cy="16" r="11.2" fill="none" stroke="currentColor" stroke-width="2.6"/><ellipse cx="16" cy="16" rx="4.8" ry="11.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M4.8 16h22.4M7 10.2h18M7 21.8h18" fill="none" stroke="currentColor" stroke-width="2"/>',
  map:'<path d="M3.5 8.5L11.5 5L20.5 8.5L28.5 5V24L20.5 27.5L11.5 24L3.5 27.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><g class="cutl"><path d="M11.5 5.4V23.6M20.5 8.9V27" fill="none" stroke-width="1.8"/><path d="M6.6 21.2q3.4-5.2 7-2t7-3.8" fill="none" stroke-width="1.8" stroke-dasharray="2.2 2.2" stroke-linecap="round"/></g>',
  pencil:'<path d="M6.4 25.6L7.8 19.6L21 6.6a2.6 2.6 0 013.7 0l.8.8a2.6 2.6 0 010 3.7L12.4 24.2Z"/><g class="cutl"><path d="M19.4 8.2l4.4 4.4M8.2 19.8l4 4" fill="none" stroke-width="1.8" stroke-linecap="round"/></g><path d="M14 27.6h13" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  who:'<circle cx="13.2" cy="13.2" r="9.2" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20.2 20.2L27.4 27.4" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="13.2" cy="10.9" r="2.6"/><path d="M8.3 18.6c.9-3 2.9-4.2 4.9-4.2s4 1.2 4.9 4.2Z"/>',
  tf:'<rect x="2" y="7" width="13" height="18" rx="3.6"/><rect x="17" y="7" width="13" height="18" rx="3.6"/><path class="cutl" d="M5.1 16.3l2.9 3.1 4.6-6.2" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path class="cutl" d="M20.4 12.7l6.2 6.6M26.6 12.7l-6.2 6.6" fill="none" stroke-width="2.4" stroke-linecap="round"/>',
  puzzle:'<rect x="7" y="10" width="18" height="17" rx="3.4"/><circle cx="16" cy="9.4" r="3.9"/><circle cx="25.6" cy="18.4" r="3.7"/><g class="cut"><circle cx="7" cy="18.4" r="3.5"/><circle cx="16" cy="27" r="3.5"/></g>',
  mail:'<rect x="3.6" y="7.4" width="24.8" height="17.8" rx="3.6"/><path d="M5.4 10.2L16 18.2L26.6 10.2" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="cutl"/>',
  ladder:'<path d="M10.2 28L12.6 4M21.8 28L19.4 4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M11.9 10h8.2M11.3 16h9.4M10.7 22h10.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M26 2.2Q26.7 5.3 29.8 6Q26.7 6.7 26 9.8Q25.3 6.7 22.2 6Q25.3 5.3 26 2.2Z"/>',
  refresh:'<path d="M7.35 12.85A9.2 9.2 0 0 1 24.65 12.85M24.65 19.15A9.2 9.2 0 0 1 7.35 19.15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M26.77 18.68L28.37 10.22L20.1 13.23ZM5.23 13.32L3.63 21.78L11.9 18.77Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
  smile:'<circle cx="16" cy="16" r="12"/><g class="cut"><circle cx="11.6" cy="13.6" r="2"/><circle cx="20.4" cy="13.6" r="2"/></g><path class="cutm" d="M10.2 18.4q5.8 6 11.6 0" fill="none" stroke-width="2.4" stroke-linecap="round"/>',
  home:'<path d="M16 4.2L3.4 15.1c-.8.7-.3 2 .7 2H6V27a1 1 0 001 1h6.6v-7.2h4.8V28H25a1 1 0 001-1V17.1h1.9c1 0 1.5-1.3.7-2z"/>',
  medal:'<path d="M9.6 2.6h5.4l2.8 9.6-5.6 1.7zM22.4 2.6H17l-2.8 9.6 5.6 1.7z" opacity=".78"/><circle cx="16" cy="20" r="9"/><path class="cutn" d="M16 15L17.5 18.4L21.2 18.7L18.4 21.1L19.3 24.7L16 22.8L12.7 24.7L13.6 21.1L10.8 18.7L14.5 18.4Z"/>',
  gear:'<path fill-rule="evenodd" d="M13.53 6.1L13.94 2.96L18.06 2.96L18.47 6.1A10.2 10.2 0 0 1 21.25 7.26L23.76 5.32L26.68 8.24L24.74 10.75A10.2 10.2 0 0 1 25.9 13.53L29.04 13.94L29.04 18.06L25.9 18.47A10.2 10.2 0 0 1 24.74 21.25L26.68 23.76L23.76 26.68L21.25 24.74A10.2 10.2 0 0 1 18.47 25.9L18.06 29.04L13.94 29.04L13.53 25.9A10.2 10.2 0 0 1 10.75 24.74L8.24 26.68L5.32 23.76L7.26 21.25A10.2 10.2 0 0 1 6.1 18.47L2.96 18.06L2.96 13.94L6.1 13.53A10.2 10.2 0 0 1 7.26 10.75L5.32 8.24L8.24 5.32L10.75 7.26A10.2 10.2 0 0 1 13.53 6.1ZM11.6 16a4.4 4.4 0 1 0 8.8 0a4.4 4.4 0 1 0 -8.8 0Z"/>',
  sound:'<path d="M4.5 12h5L16 6.6v18.8L9.5 20h-5z"/><path d="M20 11.6a6.2 6.2 0 010 8.8M23.4 8.2a11 11 0 010 15.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  mute:'<path d="M4.5 12h5L16 6.6v18.8L9.5 20h-5z"/><path d="M21 12l7 8M28 12l-7 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  cut:'<path d="M16 16L8.6 3.6M16 16L23.4 3.6M16 16L10.4 22.6M16 16L21.6 22.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="8.8" cy="25" r="3.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="23.2" cy="25" r="3.5" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  users:'<circle cx="11.4" cy="10.6" r="4.4"/><circle cx="22.2" cy="12" r="3.6"/><path d="M3 26.4c0-5.4 3.4-8.4 8.4-8.4s8.4 3 8.4 8.4z"/><path d="M19.6 20.2c.9-.5 1.9-.7 2.8-.7 4 0 6.6 2.4 6.6 6.9h-8.2c0-2.5-.4-4.6-1.2-6.2z"/>',
  swap:'<path d="M5.4 11.2h18.2M19.2 6.6l4.6 4.6-4.6 4.6M26.6 21H8.4M12.8 16.4L8.2 21l4.6 4.6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
  spark:'<path d="M14 3.5Q16.6 12 25 14.6Q16.6 17.2 14 25.7Q11.4 17.2 3 14.6Q11.4 12 14 3.5Z"/><path d="M25.5 18.6Q26.4 22 29.8 22.9Q26.4 23.8 25.5 27.2Q24.6 23.8 21.2 22.9Q24.6 22 25.5 18.6Z"/>',
  /* niveles (con colores propios) */
  lv0:'<path d="M16 28.4V15.6" stroke="#2f9e6a" stroke-width="2.8" stroke-linecap="round"/><path d="M16 17.6C8.6 17.6 5.4 12.4 5.4 6.6c6.6 0 10.6 3.4 10.6 11z" fill="#43d98f"/><path d="M16 14.6c0-6.6 4.2-10 10.6-10 0 6.4-3.4 10-10.6 10z" fill="#2fbf7e"/>',
  lv1:'<path d="M16 9.4C12.4 6.8 7.8 6.4 4 8v16.2c3.8-1.6 8.4-1.2 12 1.4z" fill="#6aa9ff"/><path d="M16 9.4c3.6-2.6 8.2-3 12-1.4v16.2c-3.8-1.6-8.4-1.2-12 1.4z" fill="#3f86f2"/><path d="M16 9.4v16.2" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/><path d="M7 12.2q4-.9 7 .8M7 16.4q4-.9 7 .8M18 13q3-1.7 7-.8M18 17.2q3-1.7 7-.8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/>',
  lv2:'<path d="M16 2.6c1.2 5.6 8.6 9 8.6 16.4a8.6 8.6 0 01-17.2 0c0-3.6 1.8-6 3.8-7.8.4 2.2 1.4 3.4 2.8 4.1C13.4 12.4 14.4 7 16 2.6z" fill="#ff7a2f"/><path d="M16 14.6c.8 2.8 4 4.2 4 7.2a4 4 0 01-8 0c0-1.7 1-3 2-3.9.4 1 1 1.5 1.7 1.7.2-1.5.1-3.4.3-5z" fill="#ffd23f"/>',
  lock:'<rect x="6.4" y="14" width="19.2" height="14" rx="3.4" fill="#8e9ac6"/><path d="M10.4 14v-3.4a5.6 5.6 0 0111.2 0V14" fill="none" stroke="#8e9ac6" stroke-width="3"/><circle cx="16" cy="20.4" r="2.2" fill="#3f4a76"/><path d="M16 21v3" stroke="#3f4a76" stroke-width="2" stroke-linecap="round"/>'
};
const ico=(n,c)=>ICO[n]?`<svg class="gi${c?" "+c:""}" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false">${ICO[n]}</svg>`:"";

/* ilustración de la cabecera del inicio: cielo con estrellas, rayos de luz saliendo de una Biblia abierta y colinas.
   Los colores salen de variables CSS (--sk0..2, --h1..3), así cambia sola entre el tema claro y el oscuro. */
function heroArt(){
  const st=[[22,18,1.3],[48,44,.9],[70,12,1.1],[96,36,1.5],[122,20,.9],[150,52,1],[168,10,1.2],[204,28,1.4],[226,12,.9],[246,46,1.1],[268,20,1.6],[292,8,.9],[310,40,1.2],[334,18,1.4],[350,52,.9],[14,66,1],[84,64,.8],[196,62,.9],[322,70,1],[256,74,.8],[38,86,.8],[342,88,.9]];
  const stars=st.map((s,i)=>`<circle class="${i%4===0?"tw":i%4===2?"tw b":""}" cx="${s[0]}" cy="${s[1]}" r="${s[2]}"/>`).join("");
  return`<svg class="hart" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="hs0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk0)"/><stop offset=".6" style="stop-color:var(--sk1)"/><stop offset="1" style="stop-color:var(--sk2)"/></linearGradient>
<radialGradient id="hs1"><stop offset="0" stop-color="#fff7d2" stop-opacity=".95"/><stop offset=".3" stop-color="#ffd877" stop-opacity=".5"/><stop offset="1" stop-color="#ffb43b" stop-opacity="0"/></radialGradient>
<linearGradient id="hs2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff0b8" stop-opacity=".62"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></linearGradient>
<linearGradient id="hs3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#f6e7b8"/></linearGradient>
<linearGradient id="hs4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b53a"/><stop offset="1" stop-color="#c47f12"/></linearGradient>
</defs>
<rect width="360" height="170" fill="url(#hs0)"/>
<g class="hst" fill="#fff">${stars}</g>
<circle cx="180" cy="128" r="104" fill="url(#hs1)"/>
<g class="hry" style="transform-origin:180px 126px"><path fill="url(#hs2)" d="M180 126L12.48 97.06L18.5 72.9ZM180 126L25.93 54.15L38.08 32.42ZM180 126L50.15 16.27L67.58 -1.52ZM180 126L83.47 -13.93L104.94 -26.53ZM180 126L123.53 -34.35L147.56 -40.88ZM180 126L167.55 -43.54L192.45 -43.54ZM180 126L212.44 -40.88L236.47 -34.35ZM180 126L255.06 -26.53L276.53 -13.93ZM180 126L292.42 -1.52L309.85 16.27ZM180 126L321.92 32.42L334.07 54.15ZM180 126L341.5 72.9L347.52 97.06Z"/></g>
<g style="fill:var(--cl);opacity:var(--clo)"><ellipse cx="50" cy="76" rx="24" ry="5"/><ellipse cx="64" cy="71" rx="15" ry="6.5"/><ellipse cx="304" cy="66" rx="26" ry="5"/><ellipse cx="292" cy="61" rx="14" ry="6"/><ellipse cx="236" cy="92" rx="18" ry="4"/></g><g fill="none" stroke="#fff" stroke-opacity=".72" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M78 80q3-4 6 0q3-4 6 0"/><path d="M96 72q2.4-3.2 4.8 0q2.4-3.2 4.8 0"/><path d="M276 84q3-4 6 0q3-4 6 0"/></g><g style="fill:var(--h0)"><path d="M0 130V116h10v-7h7v7h6v-12a6 6 0 0 1 12 0v12h7v-5h8v5h9v-7l6-9 6 9v21Z"/><g transform="matrix(-1 0 0 1 360 0)"><path d="M0 130V116h10v-7h7v7h6v-12a6 6 0 0 1 12 0v12h7v-5h8v5h9v-7l6-9 6 9v21Z"/></g></g><path d="M0 126C36 110 78 116 122 124S206 106 252 118S330 110 360 122V170H0Z" style="fill:var(--h1)"/>
<path d="M0 140C48 126 92 138 142 136S232 124 282 134S340 132 360 138V170H0Z" style="fill:var(--h2)"/><g style="fill:var(--h3)"><path d="M0 0C-5.5-10-5.5-28 0-44C5.5-28 5.5-10 0 0Z" transform="translate(20 140) scale(1.05)"/><path d="M0 0C-5.5-10-5.5-28 0-44C5.5-28 5.5-10 0 0Z" transform="translate(33 138) scale(0.8)"/><path d="M0 0C-5.5-10-5.5-28 0-44C5.5-28 5.5-10 0 0Z" transform="translate(333 138) scale(0.95)"/><path d="M0 0C-5.5-10-5.5-28 0-44C5.5-28 5.5-10 0 0Z" transform="translate(347 140) scale(1.15)"/><path d="M0 0C-5.5-10-5.5-28 0-44C5.5-28 5.5-10 0 0Z" transform="translate(319 136) scale(0.7)"/></g>
<ellipse cx="180" cy="127" rx="46" ry="8" fill="#ffe9a0" opacity=".55"/>
<g transform="translate(180 112)">
<path d="M0 17C-8 12-18 11-28 13V-2C-18-4-8-3 0 2Z" fill="url(#hs3)"/><path d="M0 17C8 12 18 11 28 13V-2C18-4 8-3 0 2Z" fill="url(#hs3)"/>
<path d="M-30 12C-18 9.6-7 10.6 0 16C7 10.6 18 9.6 30 12V18C18 15.4 7 16.4 0 22C-7 16.4-18 15.4-30 18Z" fill="url(#hs4)"/>
<path d="M0 2V17" stroke="#d6bb6e" stroke-width="1"/>
<path d="M-24 3.4q10-1.4 19 1.6M-24 7.6q10-1.4 19 1.6M5 5q9-3 19-1.6M5 9.2q9-3 19-1.6" fill="none" stroke="#d9c58f" stroke-width="1" stroke-linecap="round"/>
</g>
<path class="tw" d="M176 80Q177.6 87.4 185 89Q177.6 90.6 176 98Q174.4 90.6 167 89Q174.4 87.4 176 80Z" fill="#fff6c9"/>
<path class="tw b" d="M214 92Q214.9 96.1 219 97Q214.9 97.9 214 102Q213.1 97.9 209 97Q213.1 96.1 214 92Z" fill="#fff6c9"/>
<path class="tw b" d="M142 98Q142.8 101.6 146.4 102.4Q142.8 103.2 142 106.8Q141.2 103.2 137.6 102.4Q141.2 101.6 142 98Z" fill="#fff6c9"/>
<path d="M0 154C60 144 112 156 172 152S272 144 322 152S350 150 360 152V170H0Z" style="fill:var(--h3)"/>
</svg>`}

/* corona de laurel que rodea la copa de la pantalla de resultado: dos ramas de hojas doradas y un moño rojo (se arma por código, una sola vez) */
let LAUREL="";
function laurelArt(){
  if(LAUREL)return LAUREL;
  const cx=100,cy=84,rx=66,ry=58,pt=t=>[cx+rx*Math.cos(t),cy+ry*Math.sin(t)];let out="",inn="";
  for(let k=0;k<10;k++){
    const t=(98+k*16.4)*Math.PI/180,[x,y]=pt(t),ta=Math.atan2(ry*Math.cos(t),-rx*Math.sin(t))*180/Math.PI,s=1.1-k*.04,nx=Math.cos(t),ny=Math.sin(t);
    const lf=(px,py,a)=>`<path d="M0 0Q${(6*s).toFixed(1)} ${(-4.8*s).toFixed(1)} ${(15*s).toFixed(1)} 0Q${(6*s).toFixed(1)} ${(4.8*s).toFixed(1)} 0 0Z" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${a.toFixed(1)})"/>`;
    out+=lf(x+nx*5,y+ny*5,ta-30);inn+=lf(x-nx*5,y-ny*5,ta+30)}
  const [x0,y0]=pt(96*Math.PI/180),[x1,y1]=pt(254*Math.PI/180);
  const br=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${rx} ${ry} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#b7790f" stroke-width="2.6" stroke-linecap="round"/><g fill="#f6cf58" stroke="#a8690a" stroke-width=".8" stroke-linejoin="round">${out}</g><g fill="#dd9f1c" stroke="#a8690a" stroke-width=".8" stroke-linejoin="round">${inn}</g>`;
  LAUREL=`<svg class="lau" viewBox="0 0 200 182" aria-hidden="true" focusable="false"><g>${br}</g><g transform="matrix(-1 0 0 1 200 0)">${br}</g><g fill="#e24b4b" stroke="#9c2323" stroke-width="1.1" stroke-linejoin="round"><path d="M97 152L85 171L93 168L97 175L103 156Z"/><path d="M103 152L115 171L107 168L103 175L97 156Z"/><circle cx="100" cy="151" r="6"/></g><circle cx="98.2" cy="149.2" r="1.8" fill="#fff" opacity=".5"/></svg>`;
  return LAUREL}

/* estrella dorada con facetas para las estrellas del resultado; los colores salen del CSS (.sa .sb .sr) y por eso la misma estrella sirve «apagada» */
let STAR="";
function starArt(){
  if(STAR)return STAR;
  const P=[];for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?6.6:14.6;P.push([16+r*Math.cos(a),17+r*Math.sin(a)])}
  const f=(a,b,i)=>`<path class="${i%2?"sb":"sa"}" d="M16 17L${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}Z"/>`;
  STAR=`<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">${P.map((p,i)=>f(p,P[(i+1)%10],i)).join("")}<polygon class="sr" points="${P.map(p=>p[0].toFixed(2)+","+p[1].toFixed(2)).join(" ")}"/></svg>`;
  return STAR}

/* ---------- escenas de fondo de la pantalla de pregunta (una por bloque) ----------
   Siluetas con el color del bloque que llenan el espacio de abajo (antes vacío): el desierto del Sinaí, las murallas, los salmos,
   el fuego del Carmelo, el mar de Galilea y la ciudad de luz. Solo decoran (aria-hidden) y no se mueven. */
const mer=(x,y,w,h)=>{let d=`M${x} ${y+h}V${y}`;for(let i=0;i<w/11;i++)d+="v-5h6v5h5";return d+`V${y+h}Z`}; /* muralla con almenas */
const wvs=(y,a,n,w=30)=>`M0 ${y}q${w/2} ${-a} ${w} 0`+`t${w} 0`.repeat(n-1)+"V200H0Z"; /* franja de olas */
const SCN=[
  /* 0 · Pentateuco: el monte Sinaí, dunas, tiendas del campamento y las dos tablas */
  ()=>`<g class="f"><path d="M64 200L112 162L142 118L158 132L194 78L220 116L240 100L276 142L302 126L360 166V200Z"/></g>${GLW(66,104,56,.8)}<circle class="g" cx="66" cy="104" r="14" style="opacity:.8"/><g class="m"><path d="M0 170C44 150 92 152 132 166S214 182 256 162S328 144 360 158V200H0Z"/></g><g class="n"><path d="M0 189C58 177 118 189 188 182S300 173 360 185V200H0Z"/><path d="M22 186l13-16 13 16zM44 188l10-13 10 13zM316 187l13-16 13 16z"/></g><g class="w"><path d="M226 190V150a12 12 0 0 1 24 0V190Z"/><path d="M254 190V155a12 12 0 0 1 24 0V190Z"/></g><path class="s" d="M231 155h14M231 162h14M231 169h14M259 160h14M259 167h14M259 174h14"/>`,
  /* 1 · Históricos: murallas con torres, una puerta y una bandera */
  ()=>`<g class="f"><path d="M0 150C60 128 118 142 176 132S290 118 360 138V200H0Z"/></g><g class="m"><path d="${mer(0,152,88,48)}"/><path d="${mer(88,116,33,84)}"/><path d="${mer(121,150,99,50)}"/><path d="${mer(220,98,44,102)}"/><path d="${mer(264,146,96,54)}"/></g><path class="g" d="M100 146a4 4 0 0 1 8 0v10h-8zM238 126a4 4 0 0 1 8 0v10h-8zM238 150a4 4 0 0 1 8 0v10h-8z" style="opacity:.36"/><g class="n"><path d="M0 190C80 182 160 192 240 186S330 182 360 188V200H0Z"/><path d="M150 200V176a14 14 0 0 1 28 0V200Z"/></g><path class="s" d="M242 98V64" style="stroke-width:2"/><path class="g" d="M243 66h24l-7 8l7 8h-24z" style="opacity:.6"/>`,
  /* 2 · Sabiduría: colinas, un olivo, ovejas, un arpa y una paloma */
  ()=>`<g class="f"><path d="M0 142C50 122 110 134 170 128S290 112 360 132V200H0Z"/></g><g class="m"><path d="M0 166C60 148 130 162 200 156S310 146 360 160V200H0Z"/></g><g class="n"><path d="M66 174c2-14 0-22-5-34 6 2 10 8 11 14 2-10 6-17 12-22-2 8-4 18-3 42Z"/><circle cx="58" cy="128" r="15"/><circle cx="78" cy="120" r="18"/><circle cx="97" cy="130" r="14"/><circle cx="70" cy="139" r="15"/><path d="M0 187C70 177 150 191 230 184S320 177 360 187V200H0Z"/></g>${[[160,153,1],[188,159,.9],[216,151,1.05]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="w" style="opacity:.42"><ellipse rx="8.5" ry="5.8"/><circle cx="8.5" cy="-2.4" r="3.4"/></g><path class="s" d="M-4.5 4.5v6M3.5 4.5v6" style="stroke-width:2"/></g>`).join("")}<path class="s" d="M258 198L266 120Q290 106 308 128L308 198" style="stroke-width:6;stroke-linejoin:round;stroke-linecap:round"/><path class="s" d="M274 119V196M283 116V196M292 116V196M301 121V196" style="stroke-width:1.2"/><g class="w" transform="translate(246 70)"><path d="M0 4C-3-6-12-10-21-6C-14-5-9-1-4 5Z"/><path d="M0 4C3-6 12-10 21-6C14-5 9-1 4 5Z"/><ellipse cx="0" cy="5" rx="5.5" ry="3"/><circle cx="5" cy="2.4" r="2"/><path d="M-5 6L-12 10L-4 8Z"/></g>`,
  /* 3 · Profetas: el fuego del Carmelo sobre un altar, una atalaya y un rollo */
  ()=>`<g class="f"><path d="M0 140L40 114L78 132L120 98L168 126L214 92L262 122L310 102L360 128V200H0Z"/></g><g class="m"><path d="M0 166C50 152 100 160 150 154S250 136 300 150S340 152 360 148V200H0Z"/></g>${GLW(250,148,68,.75)}<g class="n"><path d="M52 200V134h26V200Z"/><path d="M47 134h36l-18-20Z"/><path d="M229 190l4-15h34l4 15Z"/><path d="M237 175l3-10h20l3 10Z"/><path d="M0 188C60 180 130 191 200 186S320 180 360 188V200H0Z"/></g><g transform="translate(222 123.7) scale(1.75)"><path class="g" d="M16 2.6c1.2 5.6 8.6 9 8.6 16.4a8.6 8.6 0 01-17.2 0c0-3.6 1.8-6 3.8-7.8.4 2.2 1.4 3.4 2.8 4.1C13.4 12.4 14.4 7 16 2.6z" style="opacity:.6"/><path class="g" d="M16 14.6c.8 2.8 4 4.2 4 7.2a4 4 0 01-8 0c0-1.7 1-3 2-3.9.4 1 1 1.5 1.7 1.7.2-1.5.1-3.4.3-5z" style="opacity:.95"/></g><rect class="g" x="60" y="146" width="10" height="16" rx="5" style="opacity:.6"/><g class="g" style="opacity:.6"><circle cx="236" cy="118" r="1.8"/><circle cx="262" cy="110" r="1.4"/><circle cx="250" cy="98" r="1.6"/></g><g class="w"><rect x="128" y="182" width="62" height="9" rx="2"/><ellipse cx="128" cy="186.5" rx="3" ry="6"/><ellipse cx="190" cy="186.5" rx="3" ry="6"/></g>`,
  /* 4 · Evangelios y Hechos: la estrella de Belén, una cruz en la colina, el mar de Galilea y una barca */
  ()=>`<g class="g"></g>${GLW(64,70,52,.7)}<g class="g"><path d="M64 36Q66.6 66 96 70Q66.6 74 64 104Q61.4 74 32 70Q61.4 66 64 36Z" style="opacity:.72"/></g><g class="f"><path d="M0 152C50 136 100 148 160 142S280 130 360 146V200H0Z"/></g><g class="m"><path d="M258 152C268 134 282 128 292 130C304 132 314 142 324 152Z"/><path d="${wvs(160,6,12)}"/></g><g class="w" style="opacity:.55"><rect x="289" y="112" width="3.4" height="20"/><rect x="282" y="118" width="17" height="3.4"/></g><g class="n"><path d="${wvs(180,7,9,40)}"/><path d="M0 193C60 187 120 197 180 193S300 187 360 195V200H0Z"/></g><path class="w" d="M146 172h66l-10 15h-46Z" style="opacity:.42"/><path class="s" d="M180 172V128" style="stroke-width:2.2"/><g class="w"><path d="M182 130L212 168H182Z"/><path d="M178 136L154 168H178Z" style="opacity:.8"/></g><g class="w" style="opacity:.5"><path d="M290 164h22l-4 6h-14z"/><path d="M301 164v-14l9 12z"/></g>`,
  /* 5 · Cartas y Apocalipsis: la ciudad de luz en el horizonte y la nave de Pablo */
  ()=>`${GLW(180,112,104,.7)}<g class="m"><path d="M108 158V104h18V158Z"/><path d="M128 158V84h14V158Z"/><path d="M128 84l7-18 7 18Z"/><path d="M144 158V76a12 12 0 0 1 24 0V158Z"/><path d="M170 158V70h20V158Z"/><path d="M170 70l10-40 10 40Z"/><path d="M192 158V76a12 12 0 0 1 24 0V158Z"/><path d="M218 158V84h14V158Z"/><path d="M218 84l7-18 7 18Z"/><path d="M234 158V104h18V158Z"/></g><path class="g" d="M173 158V134a7 7 0 0 1 14 0V158ZM111 120h4v8h-4zM131 100h4v8h-4zM151 96h4v8h-4zM197 96h4v8h-4zM221 100h4v8h-4zM240 120h4v8h-4z" style="opacity:.55"/><g class="f"><path d="M0 158H360V200H0Z"/></g><g class="m"><path d="${wvs(172,6,12)}"/></g><g class="n"><path d="${wvs(193,6,9,40)}"/></g><path class="w" d="M222 175H314L306 187C298 192 282 194 268 194S240 192 230 187Z" style="opacity:.45"/><g class="w"><rect x="266.8" y="126" width="2.6" height="52" style="opacity:.6"/><rect x="245" y="136" width="46" height="2.4" style="opacity:.6"/><path d="M248 139H288L285 167C277 172 259 172 251 167Z" style="opacity:.72"/></g><path class="g" d="M269 126l16-4v9Z" style="opacity:.7"/>`,
  /* 6 · Campamento (Ruleta, Con amigos, salas y amigos): dos tiendas, una fogata que alumbra, una palmera y estrellitas */
  ()=>`<g class="f"><path d="M0 134C54 112 112 128 176 120S292 106 360 126V200H0Z"/></g>${[[70,100,.8],[118,88,.65],[236,96,.75],[292,82,.6]].map(([x,y,k])=>`<path class="g" d="M${x} ${y-7*k}Q${x+k} ${y-k} ${x+7*k} ${y}Q${x+k} ${y+k} ${x} ${y+7*k}Q${x-k} ${y+k} ${x-7*k} ${y}Q${x-k} ${y-k} ${x} ${y-7*k}Z" style="opacity:.8"/>`).join("")}<g class="m"><path d="M0 164C66 146 138 164 206 158S318 146 360 160V200H0Z"/></g>${GLW(180,168,66,.85)}<path class="s" d="M324 192C322 172 327 152 336 134M336 134q-14-11-30-5M336 134q-5-17-23-19M336 134q9-14 25-11M336 134q15-3 25 9M336 134q-11 1-17 13" style="stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round"/><g class="n"><path d="M38 184L76 128L114 184Z"/><path d="M228 186L258 142L288 186Z"/><path d="M0 191C70 182 150 194 230 188S322 182 360 191V200H0Z"/></g><path class="g" d="M76 142L66 184H86Z" style="opacity:.6"/><path class="g" d="M258 154L250 186H266Z" style="opacity:.55"/><path class="g" d="M180 148Q192 164 189 176Q185 183 180 183Q175 183 171 176Q168 164 180 148Z" style="opacity:.95"/><path class="s" d="M164 189L196 181M164 181L196 189" style="stroke-width:4.4;stroke-linecap:round"/>`,
  /* 7 · Pradera (Modo niños y álbum): sol, arcoíris, nubecita, corderitos y florecitas */
  ()=>`${GLW(62,118,60,.85)}<circle class="g" cx="62" cy="118" r="13" style="opacity:.92"/><g fill="none" stroke-linecap="round" class="rb"><path d="M190 178A72 72 0 0 1 334 178" stroke="#ff7070" stroke-width="6.4"/><path d="M196.5 178A65.5 65.5 0 0 1 327.5 178" stroke="#ffb64d" stroke-width="6.4"/><path d="M203 178A59 59 0 0 1 321 178" stroke="#ffe34d" stroke-width="6.4"/><path d="M209.5 178A52.5 52.5 0 0 1 314.5 178" stroke="#5ad19a" stroke-width="6.4"/><path d="M216 178A46 46 0 0 1 308 178" stroke="#5aa2ff" stroke-width="6.4"/></g><g class="w" style="opacity:.78"><ellipse cx="146" cy="108" rx="25" ry="8"/><circle cx="138" cy="102" r="9"/><circle cx="155" cy="99" r="11.5"/></g><g class="f"><path d="M0 150C54 132 118 148 184 140S300 128 360 144V200H0Z"/></g><g class="m"><path d="M0 172C70 156 150 172 226 166S322 156 360 168V200H0Z"/></g><path class="n" d="M36 192V170h5V192Z"/><circle class="m" cx="38.5" cy="162" r="13" style="opacity:.55"/>${[[84,172,1.4],[126,178,1.1],[164,174,1.25]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><g class="w" style="opacity:.85"><ellipse rx="8.5" ry="5.8"/><circle cx="8.5" cy="-2.4" r="3.4"/></g><path class="s" d="M-4.5 4.5v6M3.5 4.5v6" style="stroke-width:2"/></g>`).join("")}<g class="n"><path d="M0 190C80 181 160 194 244 188S330 181 360 190V200H0Z"/></g>${[[72,189],[118,192],[170,189],[228,192],[274,188],[312,192]].map(([x,y],i)=>`<circle class="g" cx="${x}" cy="${y}" r="2.3" style="opacity:${i%2?.7:.9}"/>`).join("")}`
];
let GID="bgg"; /* cada dibujo lleva su propio id de degradado (la misma escena sale también en el Mapa) */
const GLW=(x,y,r,o)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${GID})" style="opacity:${o}"/>`; /* resplandor suave */
const sceneArt=(i,id="bgg",vb="0 0 360 200")=>(GID=id,`<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffd26e" stop-opacity=".95"/><stop offset=".4" stop-color="#ffb43b" stop-opacity=".4"/><stop offset="1" stop-color="#ffb43b" stop-opacity="0"/></radialGradient></defs>${SCN[i]()}</svg>`);
const SCX=[{c:"#7c5cf0",d:"#3b2a8f",l:"#a690ff"},{c:"#35b97b",d:"#14724a",l:"#8fe0b8"}]; /* colores de las escenas 6 (campamento) y 7 (pradera); las 0–5 usan los de su bloque */
/* pone la escena del bloque i detrás de la pantalla de pregunta (si ya es esa, no la toca); con otro número o sin pregunta, la apaga */
function setScene(i){
  let el=document.getElementById("bgs");
  if(!(i>=0&&i<SCN.length)||LITE){if(el)el.classList.remove("on");return} /* en Modo fluido no se arma ninguna escena de fondo */
  if(!el){el=document.createElement("div");el.id="bgs";el.setAttribute("aria-hidden","true");document.body.insertBefore(el,document.body.firstChild)}
  if(el.dataset.i!==String(i)){const b=BLK[i]||SCX[i-BLK.length];el.style.cssText=`--cc:${b.c};--ccd:${b.d};--ccl:${b.l}`;el.innerHTML=sceneArt(i);el.dataset.i=i}
  requestAnimationFrame(()=>{el.classList.add("on");sceneFit()})}
/* si el contenido de la pantalla llega hasta abajo (celulares bajitos, preguntas largas o varias pistas) la escena se atenúa para no estorbar la lectura */
function sceneFit(){
  const el=document.getElementById("bgs"),sc=document.querySelector("#app .screen");if(!el||!sc)return;
  const free=innerHeight-(sc.getBoundingClientRect().bottom+(window.scrollY||0));
  el.classList.toggle("dim",free<150);el.classList.toggle("off",free<40&&+el.dataset.i>=BLK.length)} /* las escenas de preparación (campamento, pradera) se apagan del todo si el contenido llena la pantalla: no se transparentan detrás de las tarjetas */
addEventListener("resize",()=>{try{sceneFit()}catch(e){}});

/* chispitas de colores al acertar: salen del centro de un botón y se borran solas (con «reducir movimiento» no se muestran) */
function burstAt(el,n=16){if(D.set.an===0)return;
  if(REDUCED||!el||!document.body)return;
  if(LITE)n=Math.ceil(n*.5);
  const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,dpr=LITE?1:Math.min(2,window.devicePixelRatio||1),c=document.createElement("canvas");
  c.className="confetti";c.setAttribute("aria-hidden","true");c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);
  c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:60";
  document.body.appendChild(c);const x=c.getContext("2d");x.scale(dpr,dpr);
  const cols=["#ffd466","#ff6b6b","#4388ff","#2fbf7e","#b98af4","#ff9f43","#fff6d6"],ox=r.left+r.width*.5,oy=r.top+r.height*.5;
  const P=Array.from({length:n},()=>({x:ox+(Math.random()-.5)*r.width*.5,y:oy,vx:(Math.random()-.5)*10,vy:-3-Math.random()*6,g:.3+Math.random()*.1,s:4+Math.random()*5,r:Math.random()*6.28,vr:(Math.random()-.5)*.5,c:cols[Math.random()*cols.length|0],ro:Math.random()<.4,t:0}));
  let t0=performance.now();
  (function f(t){
    const dt=Math.min(40,t-t0)/16.7;t0=t;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);let alive=0;
    for(const p of P){
      p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.99;p.r+=p.vr*dt;p.t+=dt;
      const a=Math.max(0,Math.min(1,(52-p.t)/20));
      if(a>0){alive++;const co=Math.cos(p.r)*dpr,si=Math.sin(p.r)*dpr;x.globalAlpha=a;x.setTransform(co,si,-si,co,p.x*dpr,p.y*dpr);x.fillStyle=p.c;
        if(p.ro){x.beginPath();x.arc(0,0,p.s/2,0,6.283);x.fill()}else x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.62)}}
    if(alive&&c.isConnected)requestAnimationFrame(f);else c.remove()})(t0)}

"use strict";
/* ============================================================
   Trivia Bíblica · v3
   Secciones: núcleo · inicio / logros / ajustes · partida solo ·
              ruleta · en línea · arranque (PWA)
   ============================================================ */
const APPV="6.10.0";
/* NETV = versión del juego EN LÍNEA (preguntas y reglas). Súbela solo cuando cambien las
   preguntas o las reglas del juego: así quien tenga la app un poco más vieja puede seguir
   jugando con los demás. (La 3.2 y la 3.3 solo agregaron fotos y el lector de la RVR1960, por eso
   siguieron en 3.1.0; la 3.4 cambió el banco de preguntas y por eso sube a 3.4.0; la 3.7 volvió a cambiarlo. La 3.8 y la 3.9 solo agregaron
   modos y funciones —«Arma el versículo», los retos por enlace, el Mapa de la Biblia, la lectura en voz alta y el enlace a BibliaTodo— y por eso siguen en 3.7.0;
   la 4.4 agregó más preguntas (los retos y la sala usan las mismas 10 para todos, así que el banco tiene que ser igual) y el Torneo, y por eso sube a 3.8.0;
   la 4.10 sumó unas 500 preguntas nuevas y por eso sube a 3.9.0: el enlace de un reto lleva esta versión.) */
const NETV="3.9.0"; /* igual que antes: la 6.3.0 sigue jugando con las versiones anteriores en los modos de siempre */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const A=$("#app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
let LITE=false; /* «Modo fluido»: se prende solo en celulares lentos o viejos (ver más abajo) */
function rng(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr,r=Math.random){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const day=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),todayS=()=>day(new Date()); /* «2026-11-09» en hora local; antes usaba toLocaleDateString, que es lento y se llama muchas veces al abrir */
const hstr=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h};
const hh=s=>{let h=5381;for(const c of s)h=((h*33)^c.charCodeAt(0))>>>0;return h.toString(36)};
function shade(hex,a){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=a<0?0:255,p=Math.abs(a);r=Math.round((f-r)*p+r);g=Math.round((f-g)*p+g);b=Math.round((f-b)*p+b);return"#"+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
/* las fichas del inicio llevan su color como --tc (#rrggbb); para los velos y resplandores el CSS necesita también «r,g,b» (--tr) */
function tintTiles(){document.querySelectorAll(".tile").forEach(t=>{const c=t.style.getPropertyValue("--tc").trim();if(/^#[0-9a-f]{6}$/i.test(c)){const n=parseInt(c.slice(1),16);t.style.setProperty("--tr",(n>>16)+","+(n>>8&255)+","+(n&255))}})}

/* ---------- foto de perfil: un JPEG diminuto guardado como texto (data URL) ---------- */
const PIC_RE=/^data:image\/jpeg;base64,[A-Za-z0-9+\/]{20,}={0,2}$/;
/* max: la foto de 160 px (la tuya, en tu teléfono) puede ser más grande que la de 80 px que viaja por internet */
const okPic=(s,max=40000)=>typeof s==="string"&&s.length<=max&&PIC_RE.test(s);

/* ---------- estado global ---------- */
let G=null,R=null,RM=null,AR=null,F=-1,IP=null,VIEW="home";
const PICS={}; /* fotos de los amigos de la sala: id del jugador → {h: huella, u: foto} */

/* ---------- datos: bloques, preguntas, versículos ---------- */
const BLK=[
 {n:"Pentateuco",s:"Pentateuco",e:"📜",c:"#F2B01E",on:"#3a2500",b:"Génesis,Éxodo,Levítico,Números,Deuteronomio"},
 {n:"Históricos",s:"Históricos",e:"🏰",c:"#BF521A",on:"#fff",b:"Josué,Jueces,Rut,1 Samuel,2 Samuel,1 Reyes,2 Reyes,1 Crónicas,2 Crónicas,Esdras,Nehemías,Ester"},
 {n:"Sabiduría",s:"Sabiduría",e:"🕊️",c:"#127850",on:"#fff",b:"Job,Salmos,Proverbios,Eclesiastés,Cantares"},
 {n:"Profetas",s:"Profetas",e:"🔥",c:"#D93A40",on:"#fff",b:"Isaías,Jeremías,Lamentaciones,Ezequiel,Daniel,Oseas,Joel,Amós,Abdías,Jonás,Miqueas,Nahúm,Habacuc,Sofonías,Hageo,Zacarías,Malaquías"},
 {n:"Evangelios y Hechos",s:"Evangelios",e:"✝️",c:"#2F6FE0",on:"#fff",b:"Mateo,Marcos,Lucas,Juan,Hechos"},
 {n:"Cartas y Apocalipsis",s:"Cartas",e:"💌",c:"#8B47D9",on:"#fff",b:"Romanos,1 Corintios,2 Corintios,Gálatas,Efesios,Filipenses,Colosenses,1 Tesalonicenses,2 Tesalonicenses,1 Timoteo,2 Timoteo,Tito,Filemón,Hebreos,Santiago,1 Pedro,2 Pedro,1 Juan,2 Juan,3 Juan,Judas,Apocalipsis"}
];
BLK.forEach(k=>{k.d=shade(k.c,-.38);k.l=shade(k.c,.22)});
const B2I={};BLK.forEach((k,i)=>k.b.split(",").forEach(b=>B2I[b]=i));
const bookOf=r=>r.replace(/\s+[\d:\-–]+$/,"");
const catStyle=b=>`--cc:${b.c};--ccd:${b.d};--ccl:${b.l};--on:${b.on};--wm:'${b.e}';--bi:${BLK.indexOf(b)}`;
const BANK=`0|¿Cuántos días y noches llovió durante el diluvio?|40|20;30;50|Génesis 7:12
0|¿Quién fue vendido por sus hermanos como esclavo?|José|Benjamín;Rubén;Judá|Génesis 37
0|¿Qué mar abrió Dios para que pasara su pueblo?|Mar Rojo|Mar Muerto;Mar de Galilea;Mar Mediterráneo|Éxodo 14
0|¿Cuál es el primer libro de la Biblia?|Génesis|Éxodo;Salmos;Job|Génesis 1:1
0|¿Cuántos mandamientos están en las tablas de la ley?|10|7;12;5|Éxodo 20
0|¿Quién derrotó al gigante Goliat?|David|Saúl;Sansón;Jonatán|1 Samuel 17
0|¿Quién pasó tres días dentro de un gran pez?|Jonás|Elías;Noé;Job|Jonás 1:17
0|¿Qué rey pidió a Dios sabiduría?|Salomón|David;Ezequías;Josías|1 Reyes 3
0|¿En qué ciudad nació Jesús?|Belén|Nazaret;Jerusalén;Capernaúm|Mateo 2:1
0|¿Cuántos apóstoles eligió Jesús?|12|7;10;70|Lucas 6:13
0|¿Quién bautizó a Jesús?|Juan el Bautista|Pedro;Andrés;Santiago|Mateo 3:13
0|¿Qué apóstol negó a Jesús tres veces?|Pedro|Juan;Tomás;Judas|Mateo 26:75
0|¿Cuál es el último libro de la Biblia?|Apocalipsis|Judas;Hebreos;Hechos|Apocalipsis 22
0|¿Cómo se llamaba Pablo antes de su conversión?|Saulo|Simón;Silas;Bernabé|Hechos 9
0|¿Quién escribió el libro de los Hechos?|Lucas|Pablo;Marcos;Pedro|Hechos 1:1
0|¿Cuándo resucitó Jesús?|Al tercer día|Al segundo día;A los siete días;A los cuarenta días|1 Corintios 15:4
0|¿Cómo se llamaba la esposa de Abraham?|Sara|Rebeca;Raquel;Lea|Génesis 17
0|¿Cómo se llamó el primer hombre?|Adán|Abel;Set;Noé|Génesis 2
0|¿Quién construyó el arca?|Noé|Moisés;Abraham;Matusalén|Génesis 6
0|¿Quién fue arrojado al foso de los leones?|Daniel|José;Elías;Jeremías|Daniel 6
0|¿Qué patriarca recibió el nombre de Israel?|Jacob|Isaac;Abraham;Esaú|Génesis 32:28
0|¿Qué mujer fue jueza de Israel?|Débora|Ester;Rut;Miriam|Jueces 4
0|¿Qué reina arriesgó su vida por salvar a su pueblo?|Ester|Rut;Noemí;Betsabé|Ester 4
0|¿Quién fue la madre de Jesús?|María|Marta;Isabel;Ana|Lucas 1:31
0|¿Con cuántos panes y peces alimentó Jesús a 5000?|5 panes y 2 peces|7 panes y 3 peces;3 panes y 5 peces;12 panes y 2 peces|Mateo 14:17
0|¿Cuál fue el primer milagro de Jesús?|Agua en vino|Sanar a un ciego;Calmar la tormenta;Resucitar a Lázaro|Juan 2:1-11
0|¿A quién resucitó Jesús después de cuatro días en el sepulcro?|Lázaro|Jairo;Bartimeo;Nicodemo|Juan 11
0|¿Qué apóstol caminó sobre el agua hacia Jesús?|Pedro|Juan;Andrés;Tomás|Mateo 14:29
0|¿Quién ayudó al hombre herido en el camino de Jericó?|Un samaritano|Un sacerdote;Un levita;Un fariseo|Lucas 10:33
0|En la parábola, ¿cuántas ovejas dejó el pastor para buscar la perdida?|99|10;50;100|Lucas 15:4
0|De diez leprosos sanados, ¿cuántos volvieron a dar gracias?|1|3;5;Todos|Lucas 17:15
0|¿Qué hizo Jesús con la tormenta en el mar?|La calmó con su palabra|Huyó de ella;Oró tres días;Pidió ayuda|Marcos 4:39
0|¿En qué monte recibió Moisés la ley?|Sinaí|Carmelo;Hermón;Sión|Éxodo 19
0|¿En qué río fue bautizado Jesús?|Jordán|Nilo;Éufrates;Tigris|Mateo 3:13
0|¿Qué ciudad vio caer sus muros ante Josué?|Jericó|Hai;Belén;Gaza|Josué 6
0|¿En qué huerto oró Jesús antes de ser arrestado?|Getsemaní|Edén;Betania;Gólgota|Mateo 26:36
0|¿En qué isla recibió Juan la visión del Apocalipsis?|Patmos|Creta;Malta;Chipre|Apocalipsis 1:9
0|¿A qué ciudad fue enviado Jonás?|Nínive|Babilonia;Tarsis;Damasco|Jonás 1:2
0|¿Cómo se llamaba la tierra prometida?|Canaán|Egipto;Moab;Edom|Génesis 12:5
0|¿Cerca de qué ciudad se convirtió Pablo?|Damasco|Antioquía;Éfeso;Roma|Hechos 9:3
1|¿Cuál fue el hijo menor de Jacob?|Benjamín|José;Judá;Neftalí|Génesis 35:18
1|¿Con qué plaga final salió Israel de Egipto?|Muerte de los primogénitos|Ranas;Langostas;Granizo|Éxodo 12
2|¿Cómo se llama la fiesta anual del perdón de los pecados de Israel?|Día de la Expiación|Pascua;Pentecostés;Purim|Levítico 16
1|¿Cuántos espías envió Moisés a Canaán?|12|10;7;40|Números 13
1|¿Quién murió en el monte Nebo viendo la tierra prometida?|Moisés|Aarón;Josué;Caleb|Deuteronomio 34
1|¿Qué se detuvo en Gabaón a la orden de Josué?|El sol|La lluvia;El río;El viento|Josué 10:12
0|¿Qué juez perdió su fuerza al cortarle el cabello?|Sansón|Gedeón;Jefté;Barac|Jueces 16
1|¿Cómo se llamaba la suegra de Rut?|Noemí|Orfa;Ana;Débora|Rut 1
0|¿Quién fue el primer rey de Israel?|Saúl|David;Samuel;Salomón|1 Samuel 10
1|¿Con quién se casó David después de la muerte de Urías?|Betsabé|Abigail;Mical;Abisag|2 Samuel 11
1|¿Qué profeta desafió a los profetas de Baal en el Carmelo?|Elías|Eliseo;Isaías;Natán|1 Reyes 18
1|¿Quién sucedió a Elías como profeta?|Eliseo|Jeremías;Amós;Joel|2 Reyes 2
2|¿Qué rey preparó los materiales para el templo que construiría su hijo?|David|Ezequías;Josías;Asa|1 Crónicas 22
2|¿Qué rey de Judá subió al trono a los ocho años y buscó a Dios?|Josías|Ezequías;Manasés;Acaz|2 Crónicas 34:1
1|¿Qué rey persa permitió el regreso de los judíos a Jerusalén?|Ciro|Darío;Nabucodonosor;Artajerjes|Esdras 1
1|¿Qué reconstruyó Nehemías?|Los muros de Jerusalén|El templo;El arca;El palacio|Nehemías 2
1|¿Quién quiso exterminar a los judíos en Persia?|Amán|Mardoqueo;Asuero;Joab|Ester 3
2|¿En qué tierra vivía Job?|Uz (Hus)|Edom;Moab;Canaán|Job 1:1
0|¿Qué rey escribió la mayoría de los Salmos?|David|Salomón;Moisés;Josías|Salmos 23
1|¿A qué rey se atribuye la mayor parte de Proverbios?|Salomón|David;Josías;Moisés|Proverbios 1:1
2|¿Qué palabra repite Eclesiastés al hablar de la vida sin Dios?|Vanidad|Gozo;Victoria;Soledad|Eclesiastés 1:2
1|¿Qué libro poético celebra el amor entre esposos?|Cantares|Salmos;Proverbios;Lamentaciones|Cantares 1
1|¿Qué profeta anunció que una virgen daría a luz un hijo?|Isaías|Jeremías;Ezequiel;Daniel|Isaías 7:14
1|¿Qué profeta es llamado el profeta llorón?|Jeremías|Isaías;Oseas;Amós|Jeremías 9:1
1|¿Sobre qué ciudad lloran las Lamentaciones?|Jerusalén|Babilonia;Nínive;Samaria|Lamentaciones 1
1|¿Qué visión tuvo Ezequiel en un valle?|Huesos secos|Una zarza ardiente;Una escalera;Una higuera|Ezequiel 37
1|¿Cómo se llamaron los tres amigos de Daniel arrojados al horno?|Sadrac, Mesac y Abed-nego|Sem, Cam y Jafet;Pedro, Santiago y Juan;Set, Enós y Cainán|Daniel 3
2|¿Qué simbolizó el matrimonio de Oseas con Gomer?|La infidelidad de Israel a Dios|El pacto con Noé;La caída de Egipto;El nacimiento del Mesías|Oseas 1
2|¿Qué plaga describe el profeta Joel?|Langostas|Ranas;Piojos;Granizo|Joel 1
2|¿A qué se dedicaba el profeta Amós antes de que Dios lo llamara?|Pastor de ganado|Sacerdote;Pescador;Carpintero|Amós 1:1
2|¿Contra qué nación profetizó Abdías?|Edom|Moab;Amón;Egipto|Abdías 1
2|¿Qué planta creció sobre Jonás para darle sombra?|Una calabacera|Una vid;Un olivo;Una palmera|Jonás 4:6
1|¿Qué ciudad señaló Miqueas como origen del futuro gobernante?|Belén|Nazaret;Jerusalén;Hebrón|Miqueas 5:2
2|¿Qué ciudad condena el profeta Nahúm?|Nínive|Tiro;Gaza;Samaria|Nahúm 1
2|Según Habacuc, ¿quién por su fe vivirá?|El justo|El pobre;El sabio;El rey|Habacuc 2:4
2|¿Cómo llama Sofonías al día del juicio?|Día de Jehová|Día de paz;Día de fiesta;Día de reposo|Sofonías 1:14
2|¿Qué pidió Hageo que se reconstruyera?|El templo|Los muros;El palacio;El altar de Betel|Hageo 1
1|¿En qué animal profetizó Zacarías que entraría el rey a Jerusalén?|Un asno|Un caballo;Un camello;Un buey|Zacarías 9:9
1|¿Cuál es el último libro del Antiguo Testamento?|Malaquías|Zacarías;Hageo;Nahúm|Malaquías 4
0|¿Dónde pronunció Jesús las Bienaventuranzas?|En un monte|En el templo;En una sinagoga;En el desierto|Mateo 5:1
1|¿Cuál es el evangelio más breve?|Marcos|Mateo;Lucas;Juan|Marcos 1
0|¿Qué cobrador de impuestos subió a un sicómoro para ver a Jesús?|Zaqueo|Bartimeo;Nicodemo;Jairo|Lucas 19
0|¿Qué versículo dice: «De tal manera amó Dios al mundo»?|Juan 3:16|Juan 1:1;Romanos 8:28;Salmo 23:1|Juan 3:16
1|¿Qué fiesta judía se celebraba cuando vino el Espíritu Santo?|Pentecostés|Pascua;Purim;Tabernáculos|Hechos 2
1|Según Romanos 3:23, ¿qué hicieron todos?|Pecaron|Creyeron;Oraron;Sirvieron|Romanos 3:23
0|¿De qué trata 1 Corintios 13?|El amor|La fe;La esperanza;El bautismo|1 Corintios 13
2|¿Qué dijo Pablo que tenía en la carne en 2 Corintios 12?|Un aguijón|Una cadena;Una herida;Una espada|2 Corintios 12:7
1|¿Cuál es un fruto del Espíritu en Gálatas 5?|Templanza|Orgullo;Envidia;Ira|Gálatas 5:23
1|¿Qué parte de la armadura de Dios es la Palabra de Dios?|La espada del Espíritu|El escudo de la fe;El yelmo;El cinto|Efesios 6:17
2|¿Dónde estaba Pablo cuando escribió a los filipenses?|Preso|En Jerusalén;En Atenas;En un barco|Filipenses 1:13
2|Según Colosenses 1:15, ¿quién es la imagen del Dios invisible?|Cristo|Moisés;Juan;El ángel Gabriel|Colosenses 1:15
2|¿Cómo vendrá el día del Señor según 1 Tesalonicenses?|Como ladrón en la noche|Con trompetas de oro;En el invierno;Sin ser visto jamás|1 Tesalonicenses 5:2
2|Según 2 Tesalonicenses 3:10, el que no quiera trabajar, tampoco...|Coma|Duerma;Hable;Viaje|2 Tesalonicenses 3:10
2|¿Qué era Timoteo para Pablo?|Un hijo en la fe|Un hermano de sangre;Un esclavo;Un rival|1 Timoteo 1:2
2|Según 2 Timoteo 4:7, ¿qué dijo Pablo que había guardado?|La fe|El pan;La ley;El templo|2 Timoteo 4:7
2|¿En qué isla dejó Pablo a Tito?|Creta|Chipre;Malta;Patmos|Tito 1:5
2|¿Qué esclavo huyó de Filemón?|Onésimo|Epafras;Tíquico;Demas|Filemón 10
1|Según Hebreos 11:1, la fe es la sustancia de las cosas que...|Se esperan|Se ven;Se saben;Se logran|Hebreos 11:1
1|¿Qué dice Santiago de la fe sin obras?|Está muerta|Es fuerte;Es suficiente;Es eterna|Santiago 2:26
2|¿Cómo llama 1 Pedro 2:9 a los creyentes?|Linaje escogido|Siervos de Roma;Gentiles sin Dios;Hijos de Abraham solamente|1 Pedro 2:9
2|Según 2 Pedro 3:8, para el Señor un día es como...|Mil años|Cien años;Un año;Diez mil años|2 Pedro 3:8
0|Según 1 Juan 4:8, el que no ama no conoce a Dios porque Dios es...|Amor|Temor;Ira;Silencio|1 Juan 4:8
2|¿A quién escribió Juan en su segunda carta?|A la señora elegida|A Timoteo;A Gayo;A Tito|2 Juan 1
2|¿A quién está dirigida la tercera carta de Juan?|A Gayo|Demetrio;Diótrefes;Timoteo|3 Juan 1
2|¿De qué arcángel habla la carta de Judas?|Miguel|Gabriel;Rafael;Uriel|Judas 9
1|¿Cuántas iglesias reciben cartas en Apocalipsis?|7|12;3;10|Apocalipsis 2-3
0|¿Qué creó Dios el primer día?|La luz|Los animales;El hombre;El sol|Génesis 1:3
0|¿De qué formó Dios a Eva?|De una costilla de Adán|Del polvo;Del agua;De una nube|Génesis 2:22
0|¿Quién mató a su hermano Abel?|Caín|Set;Lamec;Esaú|Génesis 4:8
0|¿Qué señal puso Dios en el cielo después del diluvio?|El arco iris|Una estrella;Un cometa;Una nube de fuego|Génesis 9:13
1|¿Qué torre intentaron construir los hombres hasta el cielo?|Babel|Sodoma;Ur;Harán|Génesis 11:4
1|¿De qué ciudad llamó Dios a Abram?|Ur de los caldeos|Babel;Nínive;Damasco|Génesis 15:7
1|¿En qué se convirtió la esposa de Lot al mirar atrás?|En estatua de sal|En piedra;En ceniza;En un árbol|Génesis 19:26
1|¿Quién recibió la bendición de Isaac en lugar de Esaú?|Jacob|Labán;José;Judá|Génesis 27
2|¿Cuántos años en total trabajó Jacob para casarse con Raquel y Lea?|14|7;10;20|Génesis 29
2|¿Cómo se llamó la esposa que el faraón dio a José?|Asenat|Tamar;Séfora;Raquel|Génesis 41:45
2|¿Cuántos años de abundancia anunció el sueño del faraón?|7|3;12;10|Génesis 41:29
0|¿En qué vio Moisés a Dios en Madián?|En una zarza ardiente|En una nube;En un terremoto;En una estrella|Éxodo 3:2
1|¿Cuántas plagas cayeron sobre Egipto?|10|7;12;3|Éxodo 7-12
1|¿Cómo se llamó el alimento que cayó del cielo cada mañana?|Maná|Dátiles;Miel;Pan de cebada|Éxodo 16:15
1|¿Qué hermano de Moisés fue su vocero ante el faraón?|Aarón|Caleb;Josué;Hur|Éxodo 4:14
1|¿Qué se puso en los dinteles de las casas en la Pascua?|Sangre de un cordero|Sangre de un toro;Aceite;Agua del Nilo|Éxodo 12:7
2|¿Qué ídolo hizo el pueblo mientras Moisés estaba en el monte?|Un becerro de oro|Una serpiente de bronce;Un carnero;Un águila|Éxodo 32:4
2|¿Cómo se llamaba el suegro de Moisés, sacerdote de Madián?|Jetro|Labán;Balac;Elifaz|Éxodo 3:1
2|¿Qué artesano fue llenado del Espíritu para construir el tabernáculo?|Bezaleel|Hiram;Nadab;Caleb|Éxodo 31:2
1|Según Levítico 19:18, ¿cómo debes amar a tu prójimo?|Como a ti mismo|Más que a ti;Sin condiciones;Con tus fuerzas|Levítico 19:18
2|¿Qué animal se enviaba al desierto cargado con los pecados del pueblo?|El macho cabrío|El cordero;El becerro;La paloma|Levítico 16:21
2|¿Cada cuántos años se celebraba el jubileo?|50|7;40;70|Levítico 25:10
1|¿Qué dos espías confiaron en conquistar Canaán?|Josué y Caleb|Moisés y Aarón;Aarón y Hur;Nadab y Abiú|Números 14:6-9
1|¿Qué animal habló con Balaam?|Su asna|Un camello;Un buey;Un perro|Números 22:28
1|¿Qué levantó Moisés para sanar a los mordidos por serpientes?|Una serpiente de bronce|Un cayado;Un altar de oro;Un estandarte|Números 21:9
1|¿Cuántos años vagó Israel por el desierto?|40|12;20;70|Números 14:33
2|¿Qué levita se rebeló contra Moisés y fue tragado por la tierra?|Coré|Nadab;Hur;Zimri|Números 16:31
1|¿Qué manda amar con todo el corazón el Shemá?|A Jehová tu Dios|A tu prójimo;A tus enemigos;A tu rey|Deuteronomio 6:5
1|Según Deuteronomio 8:3, ¿de qué no solo vive el hombre?|De pan|De agua;De oro;De carne|Deuteronomio 8:3
0|¿Quién sucedió a Moisés como líder de Israel?|Josué|Caleb;Aarón;Eleazar|Deuteronomio 34:9
2|¿Cuántos años tenía Moisés al morir?|120|100;80;140|Deuteronomio 34:7
0|¿Quiénes siguieron la estrella hasta encontrar a Jesús?|Los magos de Oriente|Los pastores;Los sacerdotes;Los fariseos|Mateo 2:1-2
0|¿Qué regalos trajeron los magos?|Oro, incienso y mirra|Oro, plata y bronce;Pan, vino y aceite;Incienso, nardo y mirra|Mateo 2:11
0|¿Cuántos días ayunó Jesús en el desierto?|40|3;7;21|Mateo 4:2
1|¿Qué oración enseñó Jesús a sus discípulos?|El Padre Nuestro|El Shemá;El Magníficat;El Credo|Mateo 6:9
1|¿Sobre qué dijo Jesús que edificaría su iglesia?|Sobre esta piedra|Sobre el templo;Sobre el monte Sión;Sobre la ley|Mateo 16:18
1|¿Qué cobrador de impuestos fue llamado por Jesús a ser apóstol?|Mateo|Tomás;Felipe;Bartolomé|Mateo 9:9
2|¿Cuántas veces dijo Jesús que hay que perdonar a un hermano?|Setenta veces siete|Siete veces;Tres veces;Cien veces|Mateo 18:22
2|¿Cuántas monedas de plata recibió Judas por entregar a Jesús?|Treinta|Diez;Cincuenta;Doce|Mateo 26:15
2|¿Cuántas vírgenes eran prudentes en la parábola de las diez vírgenes?|5|10;3;7|Mateo 25:2
1|¿Qué hizo Jesús con la hija de Jairo?|La resucitó|La envió lejos;La bautizó;La ignoró|Marcos 5:41-42
1|¿Qué dijo Jesús al mar durante la tormenta?|Calla, enmudece|Ven y sígueme;Levántate;Ve y no peques más|Marcos 4:39
2|¿Qué ciego clamó «Hijo de David» cerca de Jericó?|Bartimeo|Zaqueo;Lázaro;Nicodemo|Marcos 10:47
2|¿Quién llevó la cruz de Jesús?|Simón de Cirene|José de Arimatea;Pedro;Barrabás|Marcos 15:21
2|¿Qué discípulos acompañaron a Jesús en la transfiguración?|Pedro, Santiago y Juan|Pedro, Andrés y Felipe;Juan, Tomás y Mateo;Santiago, Judas y Simón|Marcos 9:2
0|¿Qué ángel anunció a María que sería madre de Jesús?|Gabriel|Miguel;Rafael;Uriel|Lucas 1:26
0|¿Quiénes fueron los primeros en visitar al niño Jesús en el pesebre?|Los pastores|Los magos;Los sacerdotes;Los reyes|Lucas 2:15-16
1|¿Cómo se llamaba la madre de Juan el Bautista?|Elisabet|Ana;María;Marta|Lucas 1:13
1|¿Qué hermana escogió la buena parte, sentada a los pies de Jesús?|María|Marta;Salomé;Dorcas|Lucas 10:42
2|¿Qué pidió a su padre el hijo pródigo?|La parte de la herencia|Un trabajo;Un viaje;Un caballo|Lucas 15:12
2|¿Cuántos años tenía Jesús cuando se quedó en el templo?|12|8;15;30|Lucas 2:42
2|¿Qué dijo uno de los crucificados con Jesús?|Acuérdate de mí cuando vengas en tu reino|Bajad de la cruz;Dios es grande;Perdónanos a todos|Lucas 23:42
1|¿Quién visitó a Jesús de noche?|Nicodemo|Zaqueo;José de Arimatea;Bartimeo|Juan 3:2
1|¿A quién pidió Jesús agua en un pozo?|A una mujer samaritana|A Marta;A María Magdalena;A Rahab|Juan 4:7
1|El versículo más corto de la Biblia, Juan 11:35, dice...|Jesús lloró|Jesús oró;Jesús calló;Jesús sanó|Juan 11:35
1|¿Qué lavó Jesús a sus discípulos en la última cena?|Los pies|Las manos;Los ojos;Las vestiduras|Juan 13:5
1|Según Juan 10:11, ¿qué da el buen pastor por sus ovejas?|Su vida|Su bastón;Su abrigo;Su sueldo|Juan 10:11
2|¿Qué discípulo dudó de la resurrección hasta ver las heridas?|Tomás|Felipe;Andrés;Natanael|Juan 20:25
2|¿Cuántos peces grandes sacaron los discípulos tras la resurrección?|153|100;99;120|Juan 21:11
1|¿Quién ocupó el lugar de Judas entre los apóstoles?|Matías|Bernabé;Silas;Timoteo|Hechos 1:26
1|¿Quién fue el primer mártir cristiano?|Esteban|Pedro;Felipe;Bernabé|Hechos 7:59
1|¿En qué ciudad fueron llamados cristianos por primera vez los discípulos?|Antioquía|Jerusalén;Roma;Éfeso|Hechos 11:26
2|¿A quién bautizó Felipe en el camino del desierto?|A un eunuco etíope|A un centurión;A un fariseo;A un publicano|Hechos 8:38
2|¿Qué centurión romano recibió a Pedro y creyó?|Cornelio|Julio;Claudio;Festo|Hechos 10
2|¿Qué discípula de Jope fue resucitada por Pedro?|Dorcas (Tabita)|Lidia;Priscila;Rode|Hechos 9:40
2|¿En qué ciudad hubo un terremoto mientras Pablo y Silas estaban presos?|Filipos|Corinto;Éfeso;Atenas|Hechos 16:26
2|¿Qué vendedora de púrpura creyó en Filipos?|Lidia|Dorcas;Priscila;Febe|Hechos 16:14
2|¿Qué joven cayó de una ventana mientras Pablo predicaba?|Eutico|Timoteo;Tito;Marcos|Hechos 20:9
2|¿En qué isla naufragó Pablo camino a Roma?|Malta|Creta;Chipre;Patmos|Hechos 28:1
1|¿Quién escondió a los espías israelitas en Jericó?|Rahab|Débora;Rut;Jael|Josué 2:4
1|¿Cuántas veces rodearon Jericó el séptimo día?|7|3;12;10|Josué 6:15
1|¿Qué río cruzó Israel en seco bajo Josué?|Jordán|Arnón;Nilo;Jaboc|Josué 3:17
2|¿Quién fue castigado por tomar botín prohibido de Jericó?|Acán|Zimri;Coré;Nadab|Josué 7
2|¿Qué consiguieron los gabaonitas engañando a Josué?|Un tratado de paz|Una guerra;Un tributo;Una herencia|Josué 9
0|¿Quién traicionó a Sansón?|Dalila|Jael;Ester;Betsabé|Jueces 16:19
1|¿A qué juez dio Dios la señal del vellón de lana?|Gedeón|Sansón;Jefté;Barac|Jueces 6:37
2|¿Con cuántos hombres venció Gedeón al ejército de Madián?|300|100;1000;3000|Jueces 7:7
1|¿Qué mujer mató a Sísara con una estaca?|Jael|Débora;Rahab;Dalila|Jueces 4:21
2|¿Qué juez hizo un voto imprudente sobre su hija?|Jefté|Gedeón;Aod;Otoniel|Jueces 11:30
1|¿Qué trabajo hacía Rut en el campo de Booz?|Espigaba|Pastoreaba;Tejía;Molía|Rut 2:3
2|¿De qué tierra era Rut?|Moab|Edom;Amón;Egipto|Rut 1:4
1|¿Qué rey famoso fue bisnieto de Rut?|David|Salomón;Saúl;Josías|Rut 4:17
0|¿Qué usó David para vencer a Goliat?|Una honda y una piedra|Una espada;Una lanza;Un arco|1 Samuel 17:49
1|¿Cómo se llamaba la madre de Samuel?|Ana|Elisabet;Penina;Mical|1 Samuel 1:20
1|¿Qué sacerdote crió a Samuel en el templo?|Elí|Aarón;Abiatar;Sadoc|1 Samuel 3
1|¿Cuál fue el mejor amigo de David, hijo de Saúl?|Jonatán|Abner;Joab;Mefiboset|1 Samuel 18:1
2|¿En qué lugar consultó Saúl a una adivina?|Endor|Gat;Silo;Ramá|1 Samuel 28:7
1|¿Qué mandó David llevar a Jerusalén con danzas?|El arca del pacto|El tabernáculo;Las tablas rotas;El maná|2 Samuel 6
1|¿Qué profeta confrontó a David por su pecado con Betsabé?|Natán|Samuel;Elías;Gad|2 Samuel 12
2|¿Qué hijo de David se rebeló y quedó colgado de un árbol?|Absalón|Amnón;Adonías;Salomón|2 Samuel 18:9
2|¿A quién cuidó David por amor a Jonatán?|Mefiboset|Absalón;Uzías;Joab|2 Samuel 9
2|¿Cuántos años tardó Salomón en construir el templo?|7|3;12;20|1 Reyes 6:38
1|¿Qué reina visitó a Salomón atraída por su fama?|La reina de Sabá|Jezabel;Atalía;Ester|1 Reyes 10
1|¿Qué reina malvada era esposa de Acab?|Jezabel|Atalía;Vasti;Dalila|1 Reyes 16:31
2|¿Qué rey dividió el reino al seguir a sus jóvenes consejeros?|Roboam|Jeroboam;Acab;Asa|1 Reyes 12
2|¿Qué viña quiso comprar Acab?|La de Nabot|La de Booz;La de Isaí;La de Urías|1 Reyes 21
0|¿Qué profeta subió al cielo en un carro de fuego?|Elías|Eliseo;Isaías;Jeremías|2 Reyes 2:11
1|¿Qué comandante sirio fue sanado de lepra en el Jordán?|Naamán|Ben-adad;Hazael;Sísara|2 Reyes 5:14
2|¿A qué rey de Judá añadió Dios quince años de vida?|Ezequías|Josías;Acaz;Uzías|2 Reyes 20:6
2|¿Qué rey de Judá fue herido de lepra por querer quemar incienso en el templo?|Uzías|Acaz;Joás;Asa|2 Crónicas 26:19
2|¿Qué rey puso cantores al frente del ejército y venció sin pelear?|Josafat|Ezequías;Asa;Joram|2 Crónicas 20
2|¿Qué sacerdote y escriba enseñó la ley a los judíos que regresaron?|Esdras|Zorobabel;Hageo;Josué|Esdras 7:10
2|¿En cuántos días se terminó el muro de Jerusalén?|52|30;70;100|Nehemías 6:15
1|¿Qué rey persa se casó con Ester?|Asuero|Ciro;Darío;Nabucodonosor|Ester 2:17
1|¿Cómo se llamaba el primo que crió a Ester?|Mardoqueo|Amán;Esdras;Daniel|Ester 2:7
2|¿Qué fiesta judía recuerda la salvación del pueblo en tiempos de Ester?|Purim|Pascua;Janucá;Pentecostés|Ester 9:26
1|¿Quién puso a prueba a Job con el permiso de Dios?|Satanás|Elifaz;Elíu;Behemot|Job 1:12
2|¿Cuántos hijos e hijas tenía Job en total?|10|7;12;3|Job 1:2
2|Según Job 19:25, ¿qué sabe Job que vive?|Su Redentor|Su amigo;Su hijo;Su rey|Job 19:25
0|¿Qué salmo comienza con «Jehová es mi pastor»?|Salmo 23|Salmo 1;Salmo 91;Salmo 150|Salmos 23:1
1|¿Cuántos salmos hay en el libro de los Salmos?|150|100;66;119|Salmos
2|¿Cuál es el salmo más largo?|Salmo 119|Salmo 23;Salmo 91;Salmo 150|Salmos 119
2|¿Qué salmo dice «Alzaré mis ojos a los montes»?|Salmo 121|Salmo 23;Salmo 91;Salmo 1|Salmos 121:1
1|Según Proverbios 9:10, ¿qué es el principio de la sabiduría?|El temor de Jehová|El oro;La fuerza;La fama|Proverbios 9:10
1|Según Proverbios 22:6, ¿qué se debe hacer con el niño?|Instruirlo|Esconderlo;Dejarlo;Premiarlo|Proverbios 22:6
1|¿Qué animal pone Proverbios como ejemplo de trabajo?|La hormiga|La abeja;El buey;La paloma|Proverbios 6:6
1|Según Eclesiastés 3:1, ¿qué hay para todo lo que se quiere debajo del cielo?|Su tiempo|Su precio;Su fin;Su dueño|Eclesiastés 3:1
2|¿Con qué flor se compara la amada en Cantares 2:1?|La rosa de Sarón|El lirio de Egipto;La palma de Judea;El olivo de Belén|Cantares 2:1
1|¿Qué nombre llevará el hijo de la virgen según Isaías 7:14?|Emanuel|Elías;Josué;Natán|Isaías 7:14
1|¿Qué profeta vio a Dios sentado en un trono alto y sublime?|Isaías|Jeremías;Amós;Oseas|Isaías 6:1
2|¿Cuántas alas tenían los serafines en la visión de Isaías?|6|2;4;8|Isaías 6:2
2|Según Isaías 53:7, ¿cómo fue llevado el Siervo?|Como cordero al matadero|Como un rey;Como un guerrero;Como un pastor|Isaías 53:7
1|¿Qué profeta fue arrojado a una cisterna de lodo?|Jeremías|Isaías;Daniel;Ezequiel|Jeremías 38:6
2|¿Qué dijo Dios a Jeremías sobre su llamado?|Que lo conoció antes de formarlo|Que sería rey;Que sería sacerdote;Que viviría en Babilonia|Jeremías 1:5
2|¿Cuántos años de cautiverio profetizó Jeremías?|70|40;50;100|Jeremías 25:11
2|¿Qué vio Ezequiel junto al río Quebar?|Seres vivientes y ruedas|Una zarza ardiente;Un monte en llamas;Un ángel con espada|Ezequiel 1
2|¿Qué comió Ezequiel que fue dulce como miel?|Un rollo|Un pan;Una fruta;Un pez|Ezequiel 3:3
0|¿Qué animales no dañaron a Daniel en el foso?|Los leones|Los lobos;Las serpientes;Los osos|Daniel 6:22
1|¿Qué rey de Babilonia soñó con una gran estatua?|Nabucodonosor|Ciro;Belsasar;Darío|Daniel 2
2|¿Qué apareció escrito en la pared en el banquete de Belsasar?|Mene, Mene, Tekel, Uparsin|Alfa y Omega;Santo, Santo, Santo;Amén|Daniel 5:25
2|¿Cómo llamaron a Daniel en Babilonia?|Beltsasar|Abed-nego;Sadrac;Mesac|Daniel 1:7
2|¿Cómo se llamaba la esposa del profeta Oseas?|Gomer|Rahab;Rut;Noemí|Oseas 1:3
1|Según Joel 2:28, ¿qué derramaría Dios sobre toda carne?|Su Espíritu|Su ira;Su aceite;Su maná|Joel 2:28
2|Según Amós 5:24, ¿qué debe correr como impetuoso arroyo?|La justicia|La riqueza;La guerra;La venganza|Amós 5:24
1|¿Qué profeta huyó a Tarsis en vez de ir a Nínive?|Jonás|Joel;Amós;Nahúm|Jonás 1:3
2|Según Miqueas 6:8, ¿qué pide Dios al hombre?|Hacer justicia, amar misericordia y andar humildemente|Ofrecer mil becerros;Construir templos;Ayunar cuarenta días|Miqueas 6:8
1|Según Malaquías 3:10, ¿qué debían traer al alfolí?|Los diezmos|Los becerros;Las vestiduras;Los esclavos|Malaquías 3:10
2|¿Quién sería enviado antes del día de Jehová según Malaquías 4:5?|Elías|Moisés;Eliseo;Samuel|Malaquías 4:5
2|Según Zacarías 4:6, «No con ejército ni con fuerza, sino con...»|Mi Espíritu|Mi espada;Mi pueblo;Mi ley|Zacarías 4:6
1|Según Romanos 6:23, ¿cuál es la dádiva de Dios?|La vida eterna|El oro;La sabiduría;La salud|Romanos 6:23
2|Según Romanos 8:28, ¿a quiénes todas las cosas les ayudan a bien?|A los que aman a Dios|A los ricos;A los sabios;A los reyes|Romanos 8:28
1|Según Romanos 10:17, ¿la fe viene por...?|El oír la Palabra de Dios|Las obras;La edad;La ley|Romanos 10:17
2|¿A qué no debemos conformarnos según Romanos 12:2?|A este siglo|A la ley;A la iglesia;A la familia|Romanos 12:2
1|¿Qué es lo mayor según 1 Corintios 13:13?|El amor (la caridad)|La fe;La esperanza;El conocimiento|1 Corintios 13:13
2|¿Cuántos hermanos vieron a Jesús resucitado a la vez según Pablo?|Más de quinientos|Doce;Setenta;Tres|1 Corintios 15:6
1|¿A qué compara Pablo a la iglesia en 1 Corintios 12?|A un cuerpo|A un ejército;A un barco;A un huerto|1 Corintios 12:12
1|Según 2 Corintios 5:17, el que está en Cristo es...|Nueva criatura|Gran rey;Siervo;Peregrino|2 Corintios 5:17
1|Según 2 Corintios 9:7, ¿a quién ama Dios?|Al dador alegre|Al rico;Al sabio;Al fuerte|2 Corintios 9:7
2|Según Gálatas 2:20, ¿quién vive en Pablo?|Cristo|La ley;Moisés;Su maestro|Gálatas 2:20
2|¿Cuántos frutos del Espíritu enumera Gálatas 5?|9|7;12;5|Gálatas 5:22-23
1|Según Efesios 2:8, ¿por qué somos salvos?|Por gracia, mediante la fe|Por obras;Por la ley;Por herencia|Efesios 2:8
1|Según Efesios 6:1, ¿qué deben hacer los hijos con sus padres?|Obedecerlos|Ignorarlos;Mantenerlos;Corregirlos|Efesios 6:1
0|Completa: Todo lo puedo en...|Cristo que me fortalece|Mi propia fuerza;La ley;Mis obras|Filipenses 4:13
1|Según Filipenses 4:6, ¿por nada estemos...?|Afanosos|Contentos;Solos;Quietos|Filipenses 4:6
2|Según Colosenses 3:23, ¿cómo debemos hacer lo que hagamos?|De corazón, como para el Señor|Con prisa;Por dinero;Para ser vistos|Colosenses 3:23
1|Según 1 Tesalonicenses 5:17, ¿qué debemos hacer sin cesar?|Orar|Cantar;Predicar;Ayunar|1 Tesalonicenses 5:17
2|Según 1 Timoteo 6:10, ¿qué es raíz de todos los males?|El amor al dinero|El dinero mismo;La ciencia;El trabajo|1 Timoteo 6:10
1|Según 2 Timoteo 3:16, toda la Escritura es...|Inspirada por Dios|Escrita por ángeles;Solo para sacerdotes;Antigua e inútil|2 Timoteo 3:16
2|¿Quién es el gran sumo sacerdote según Hebreos 4:14?|Jesús, el Hijo de Dios|Aarón;Melquisedec;Moisés|Hebreos 4:14
1|Según Hebreos 13:8, Jesucristo es el mismo ayer, hoy y...|Por los siglos|Mañana solo;En el cielo;En la fe|Hebreos 13:8
1|Según Santiago 1:5, ¿qué debe pedir a Dios el que tiene falta?|Sabiduría|Riquezas;Salud;Poder|Santiago 1:5
1|Según Santiago 4:7, ¿qué huirá si resistimos al diablo?|El diablo|La muerte;El hambre;La enfermedad|Santiago 4:7
1|Según 1 Pedro 5:7, ¿qué debemos echar sobre Dios?|Toda nuestra ansiedad|Nuestras armas;Nuestras riquezas;Nuestros ídolos|1 Pedro 5:7
2|Según 2 Pedro 3:9, ¿qué no quiere Dios?|Que ninguno perezca|Que haya guerra;Que haya templos;Que haya riquezas|2 Pedro 3:9
2|Según 1 Juan 1:9, si confesamos nuestros pecados, Dios es fiel y...|Justo para perdonarnos|Lento para oír;Cercano solo a justos;Poderoso para castigar|1 Juan 1:9
0|¿Quién escribió el Apocalipsis?|Juan|Pablo;Pedro;Santiago|Apocalipsis 1:1
1|¿Cómo se llama la ciudad celestial que desciende en Apocalipsis 21?|La nueva Jerusalén|Babilonia;Sion antigua;Belén|Apocalipsis 21:2
2|¿Cuántos jinetes aparecen con los primeros sellos?|4|7;12;3|Apocalipsis 6:1-8
2|¿Cuántos sellados hay de las tribus de Israel?|144.000|12.000;7.000;100.000|Apocalipsis 7:4
1|Según Apocalipsis 3:20, ¿qué hace Jesús a la puerta?|Llama|Espera sentado;Se va;La rompe|Apocalipsis 3:20
1|¿Quién dice «Yo soy el Alfa y la Omega»?|Dios, el Señor|El ángel;Juan;Satanás|Apocalipsis 1:8
2|¿Qué hijos de Aarón ofrecieron fuego extraño y murieron?|Nadab y Abiú|Eleazar e Itamar;Coré y Datán;Hofni y Finees|Levítico 10:1
1|¿Qué animal de Levítico 11 se consideraba inmundo?|El cerdo (puerco)|La oveja;El buey;La cabra|Levítico 11:7
2|Según Levítico 17:11, ¿dónde está la vida de la carne?|En la sangre|En el corazón;En el aliento;En los huesos|Levítico 17:11
2|¿Cuántos capítulos tiene Abdías, el libro más corto del Antiguo Testamento?|1|2;3;4|Abdías 1
2|¿Qué rey de Judá reinaba en tiempos de Sofonías?|Josías|Acaz;Joás;Manasés|Sofonías 1:1
2|Según Habacuc 3:18, aunque la higuera no florezca, ¿qué hará el profeta?|Se alegrará en Jehová|Huirá;Dudará;Callará|Habacuc 3:18
2|¿Qué profeta predicó en Nínive y vio que la ciudad se arrepintió?|Jonás|Nahúm;Abdías;Joel|Jonás 3:5
2|¿Quién era el gobernador de Judá en tiempos de Hageo?|Zorobabel|Nehemías;Esdras;Gedalías|Hageo 1:1
2|Según Hageo 2:8, ¿qué es de Dios?|La plata y el oro|El desierto;El mar;Las ciudades|Hageo 2:8
2|¿Quién fue más honorable que sus hermanos y pidió a Dios ensanchar su territorio?|Jabes|Obed;Aser;Caleb|1 Crónicas 4:10
2|¿Qué rey de Judá convocó una gran Pascua y restauró el templo?|Ezequías|Joás;Acaz;Manasés|2 Crónicas 30
1|¿A quién rogó Pablo que perdonara a Onésimo?|Filemón|Tito;Timoteo;Epafras|Filemón 10
2|¿Para qué dejó Pablo a Tito en Creta?|Para organizar la iglesia|Para predicar en Roma;Para construir un templo;Para cuidar presos|Tito 1:5
2|Según Judas 3, ¿qué debemos hacer por la fe?|Contender eficazmente|Huir;Callar;Vender|Judas 3
2|Según 3 Juan 2, ¿qué desea Juan que tenga Gayo?|Salud y prosperidad|Poder y fama;Un reino;Una familia|3 Juan 2
2|¿Qué libro dice «Grande es tu fidelidad»?|Lamentaciones|Salmos;Isaías;Job|Lamentaciones 3:23
2|Según Cantares 8:6, ¿qué es fuerte como la muerte?|El amor|La fe;La ley;La guerra|Cantares 8:6
2|Según Eclesiastés 12:13, ¿cuál es el fin del discurso?|Temer a Dios y guardar sus mandamientos|Disfrutar la vida;Ser rico;Callar|Eclesiastés 12:13
2|¿Quién leyó la ley al pueblo en la plaza en Nehemías 8?|Esdras|Aarón;Zorobabel;Josué|Nehemías 8:2
1|¿Cómo se llamó el hijo de Abraham y Agar?|Ismael|Isaac;Esaú;Madián|Génesis 16:15
1|¿Por cuántas piezas de plata vendieron a José?|20|10;30;50|Génesis 37:28
2|¿Qué hermano de José quedó como rehén en Egipto?|Simeón|Rubén;Leví;Judá|Génesis 42:24
1|¿Qué hermana de Moisés vigiló la canasta en el Nilo?|Miriam|Séfora;Débora;Raquel|Éxodo 2:4
1|¿Qué hermanos pescadores eran hijos de Zebedeo?|Santiago y Juan|Pedro y Andrés;Felipe y Natanael;Mateo y Tomás|Marcos 1:19
1|¿Quién fue la primera en ver a Jesús resucitado?|María Magdalena|Marta;Salomé;Juana|Juan 20:14
1|¿Desde qué monte ascendió Jesús al cielo?|Monte de los Olivos|Sinaí;Carmelo;Hermón|Hechos 1:12
2|¿Qué iglesia de Apocalipsis fue llamada tibia?|Laodicea|Esmirna;Éfeso;Filadelfia|Apocalipsis 3:16
1|Según Salmos 119:105, ¿qué es la Palabra de Dios?|Lámpara a mis pies|Escudo de oro;Río de vida;Espada de fuego|Salmos 119:105
1|Según Isaías 40:31, los que esperan en Jehová levantarán alas como...|Las águilas|Las palomas;Los gorriones;Los pavos|Isaías 40:31
0|Según Proverbios 3:5, ¿en quién debemos confiar de todo corazón?|En Jehová|En los reyes;En la riqueza;En los sabios|Proverbios 3:5
1|Según Mateo 5:13, ¿qué somos de la tierra?|La sal|El oro;El pan;La lluvia|Mateo 5:13
1|Según Mateo 28:19, ¿qué debemos hacer con todas las naciones?|Doctrinarlas|Conquistarlas;Aislarlas;Juzgarlas|Mateo 28:19
0|¿Qué hizo Dios el séptimo día de la creación?|Reposó|Creó al hombre;Hizo las estrellas;Separó las aguas|Génesis 2:2
0|¿Cuál fue el primer hogar de Adán y Eva?|El huerto del Edén|La tierra de Canaán;El monte Sinaí;La ciudad de Babel|Génesis 2:8
0|¿Qué animal engañó a Eva en el huerto?|La serpiente|El león;El cuervo;El cordero|Génesis 3:1
0|¿Qué nombre le dio Dios a Abram?|Abraham|Isaac;Israel;Moisés|Génesis 17:5
0|¿Cómo se llamaba el hermano gemelo de Jacob?|Esaú|Ismael;Labán;Rubén|Génesis 25:25-26
0|¿Cómo se llamaban los tres hijos de Noé?|Sem, Cam y Jafet|Caín, Abel y Set;Abraham, Isaac y Jacob;Rubén, Simeón y Leví|Génesis 6:10
0|¿Qué prenda especial le regaló Jacob a José?|Una túnica de colores|Un anillo de oro;Un manto de pieles;Una corona|Génesis 37:3
0|¿Qué fiesta recuerda la salida de Israel de Egipto?|La Pascua|Pentecostés;Purim;Los Tabernáculos|Éxodo 12:11
1|¿Qué animal soltó Noé primero para ver si las aguas habían bajado?|Un cuervo|Una paloma;Un águila;Una golondrina|Génesis 8:7
1|¿Qué llevó la paloma a Noé cuando volvió al arca?|Una hoja de olivo|Una espiga de trigo;Una flor;Una rama de higuera|Génesis 8:11
1|¿Qué ciudades fueron destruidas con fuego del cielo en tiempos de Abraham?|Sodoma y Gomorra|Babel y Nínive;Jericó y Hai;Tiro y Sidón|Génesis 19:24
1|¿Cómo se llamaba el padre de Abraham?|Taré|Nacor;Harán;Lot|Génesis 11:26
1|¿Cómo se llamaba el sobrino de Abraham que se fue con él?|Lot|Nacor;Isaac;Ismael|Génesis 12:5
1|¿Qué animal proveyó Dios para el sacrificio en lugar de Isaac?|Un carnero|Un cordero;Un becerro;Una paloma|Génesis 22:13
1|¿Qué comida le costó la primogenitura a Esaú?|Un guisado de lentejas|Pan y miel;Carne asada;Higos secos|Génesis 25:34
1|¿Qué soñó Jacob en Betel?|Una escalera que llegaba al cielo|Siete vacas gordas;Una gran estatua;Un horno de fuego|Génesis 28:12
1|¿Cuántos hijos varones tuvo Jacob?|12|7;10;13|Génesis 35:22
1|¿Quién interpretó el sueño del copero y del panadero del faraón?|José|Moisés;Aarón;Daniel|Génesis 40:12
1|¿Cuál fue la primera plaga que cayó sobre Egipto?|El agua se convirtió en sangre|Las ranas;Los piojos;La oscuridad|Éxodo 7:20
1|¿Cuántos días y noches estuvo Moisés con Dios en el monte Sinaí?|40|7;12;100|Éxodo 24:18
1|¿Quién fue el primer sumo sacerdote de Israel?|Aarón|Moisés;Eleazar;Finees|Éxodo 28:1
1|¿Qué hizo Moisés con las tablas de la ley al ver el becerro de oro?|Las rompió|Las escondió;Las quemó;Se las dio a Aarón|Éxodo 32:19
1|¿Qué río no pudo cruzar Moisés para entrar a la tierra prometida?|El Jordán|El Nilo;El Arnón;El Éufrates|Deuteronomio 3:27
2|¿Cuántos años tenía Abraham cuando nació Isaac?|100|75;90;120|Génesis 21:5
2|¿En qué tierra de Egipto se estableció Jacob con su familia?|Gosén|Madián;Moab;Edom|Génesis 47:6
2|¿Cuántos años tenía Moisés cuando habló al faraón?|80|40;60;100|Éxodo 7:7
2|¿De qué estaba hecha el arca del pacto?|Madera de acacia recubierta de oro|Cedro recubierto de plata;Bronce macizo;Piedra y oro|Éxodo 25:10-11
2|¿A los cuántos días del mes séptimo se celebraba el Día de la Expiación?|A los diez|A los quince;Al primero;A los veinte|Levítico 16:29
2|¿Qué no podía cortarse un nazareo mientras duraba su voto?|El cabello|Las uñas;La barba;Las vestiduras|Números 6:5
2|¿Qué le pasó a la vara de Aarón en Números 17?|Floreció y dio almendras|Se volvió serpiente;Se cubrió de oro;Se secó|Números 17:8
2|¿Qué se sabe de la tumba de Moisés según Deuteronomio 34?|Nadie conoce el lugar|Está en Hebrón;Está en Jerusalén;Fue llevada a Egipto|Deuteronomio 34:6
2|Según Deuteronomio 6, ¿dónde debían escribirse las palabras de Dios?|En los postes de la casa y en las puertas|En las murallas de la ciudad;En las ropas de los sacerdotes;En el techo del templo|Deuteronomio 6:9
2|¿Sobre qué monte se pronunciaron las bendiciones de la ley?|Gerizim|Ebal;Sinaí;Hermón|Deuteronomio 11:29
0|¿Qué instrumento tocaba David para calmar a Saúl?|El arpa|La flauta;El tambor;La trompeta|1 Samuel 16:23
0|¿Cuál era el trabajo de David cuando Samuel lo buscó?|Pastor de ovejas|Soldado;Escriba;Pescador|1 Samuel 16:11
0|¿A quién ungió Samuel como rey en lugar de Saúl?|David|Jonatán;Absalón;Salomón|1 Samuel 16:13
0|¿Qué animal mató Sansón con sus propias manos?|Un león|Un oso;Un lobo;Una serpiente|Jueces 14:6
0|¿Quién construyó el primer templo de Jerusalén?|Salomón|David;Acab;Roboam|1 Reyes 6:1
0|¿A quién decidió servir Josué junto con su casa?|A Jehová|A Baal;A los dioses de Egipto;A los dioses de los amorreos|Josué 24:15
1|¿Cuántas piedras sacaron del Jordán para levantar un monumento?|12|7;10;40|Josué 4:3
1|¿Qué usaron los 300 hombres de Gedeón para sorprender a Madián?|Trompetas, cántaros y antorchas|Espadas, escudos y lanzas;Arcos y flechas;Carros y caballos|Jueces 7:16
1|¿Con qué arma mató Sansón a mil filisteos?|Una quijada de asno|Una espada;Una honda;Una lanza|Jueces 15:15
1|¿Cómo murió Sansón?|Derribó las columnas del templo filisteo|Murió preso en una cárcel de Gaza;Murió en una batalla contra Israel;Murió de hambre en el desierto|Jueces 16:30
1|¿Cómo se llamaba el pariente que se casó con Rut?|Booz|Obed;Elimelec;Mahlón|Rut 4:13
1|¿Quién dijo «Tu pueblo será mi pueblo, y tu Dios mi Dios»?|Rut|Noemí;Orfa;Ester|Rut 1:16
1|¿Qué objeto sagrado capturaron los filisteos en tiempos de Elí?|El arca del pacto|Las tablas rotas;El candelabro;El altar de oro|1 Samuel 4:11
1|¿Cuántas piedras lisas tomó David del arroyo para enfrentar a Goliat?|5|1;3;7|1 Samuel 17:40
1|¿Qué propuso Salomón para descubrir a la verdadera madre del niño?|Partirlo en dos con una espada|Echar suertes;Entregarlo al sacerdote;Esperar tres días|1 Reyes 3:25
1|¿Qué alimento llevaban los cuervos a Elías?|Pan y carne|Higos y miel;Pescado;Frutas|1 Reyes 17:6
1|¿En qué ciudad una viuda alimentó a Elías con harina y aceite que no se acababan?|Sarepta|Sunem;Endor;Betel|1 Reyes 17:9
1|¿Qué oficio tenía Nehemías en la corte del rey de Persia?|Copero|Escriba;Sacerdote;General|Nehemías 1:11
1|¿Qué reina fue destituida antes de que Ester llegara a ser reina?|Vasti|Jezabel;Atalía;Abigail|Ester 1:19
2|¿Quién fue el primer juez de Israel?|Otoniel|Aod;Gedeón;Sansón|Jueces 3:9
2|¿Qué juez zurdo mató al rey Eglón de Moab?|Aod|Gedeón;Barac;Samgar|Jueces 3:15
2|¿Cuántos hijos de Isaí pasaron delante de Samuel antes que David?|7|3;5;12|1 Samuel 16:10
2|¿Quién fue el último juez de Israel antes de los reyes?|Samuel|Elí;Sansón;Gedeón|1 Samuel 7:15
2|¿Quién era general del ejército del rey David?|Joab|Abner;Abisai;Benaía|2 Samuel 8:16
2|¿Cuántos años reinó David en total?|40|20;33;70|1 Reyes 2:11
2|¿Qué rey de Tiro envió cedros a David y a Salomón?|Hiram|Ben-adad;Hazael;Ciro|1 Reyes 5:1
2|¿Cómo se manifestó Dios a Elías en el monte Horeb?|En un silbo apacible y delicado|En un fuerte viento;En un terremoto;En un fuego|1 Reyes 19:12
2|¿Qué hizo flotar el profeta Eliseo en el Jordán?|Un hacha de hierro|Una espada;Una piedra;Un cántaro|2 Reyes 6:6
2|¿Qué rey asirio sitió Jerusalén en tiempos del rey Ezequías?|Senaquerib|Salmanasar;Nabucodonosor;Tiglat-pileser|2 Reyes 18:13
2|¿Cuál era el nombre hebreo de la reina Ester?|Hadasa|Vasti;Séfora;Raquel|Ester 2:7
0|¿Qué libro de la Biblia tiene más capítulos?|Salmos|Isaías;Génesis;Jeremías|Salmos
1|¿Cómo reaccionó Job al perder sus bienes y sus hijos?|Adoró a Dios|Maldijo a Dios;Huyó al desierto;Acusó a sus amigos|Job 1:20
1|¿Qué recibió Job de Dios al final de su prueba?|El doble de lo que tenía antes|La mitad de sus bienes;Un palacio nuevo;Una corona|Job 42:10
1|¿Con qué palabra de alabanza termina el último salmo?|Aleluya|Amén;Hosanna;Gloria|Salmos 150:6
1|¿Qué salmo comienza diciendo «Bienaventurado el varón»?|Salmo 1|Salmo 23;Salmo 91;Salmo 100|Salmos 1:1
1|Según Salmos 37:4, ¿qué debemos poner en Jehová?|Nuestra delicia|Nuestra riqueza;Nuestro orgullo;Nuestra tristeza|Salmos 37:4
1|Según Salmos 46:10, ¿qué dice Dios que debemos hacer?|Estar quietos y reconocer que él es Dios|Correr y no detenernos nunca;Construir un templo para él;Guardar silencio ante los reyes|Salmos 46:10
1|Según Proverbios 15:1, ¿qué hace la blanda respuesta?|Quita la ira|Provoca más enojo;Gana dinero;Calla al sabio|Proverbios 15:1
1|Según Proverbios 18:10, ¿qué es el nombre de Jehová?|Torre fuerte|Escudo de oro;Río de vida;Lámpara encendida|Proverbios 18:10
1|Según Proverbios 22:1, ¿qué es de más estima que las muchas riquezas?|La buena fama|La fuerza;La belleza;La juventud|Proverbios 22:1
1|Según Proverbios 16:18, ¿qué va antes del quebrantamiento?|La soberbia|La envidia;La pereza;La ira|Proverbios 16:18
1|¿Qué capítulo de Proverbios describe a la mujer virtuosa?|El 31|El 1;El 10;El 25|Proverbios 31:10
1|¿Qué rey se presenta como «el Predicador» en Eclesiastés?|Salomón|David;Josías;Ezequías|Eclesiastés 1:1
1|Según Eclesiastés 3:4, hay tiempo de llorar y tiempo de...|Reír|Viajar;Descansar;Sembrar|Eclesiastés 3:4
1|Según Eclesiastés 4:9, «Mejores son dos que...»|Uno|Tres;Mil;Ninguno|Eclesiastés 4:9
1|¿Quién es el autor tradicional del Cantar de los Cantares?|Salomón|David;Isaías;Esdras|Cantares 1:1
2|¿Quiénes eran los tres amigos de Job que fueron a consolarlo?|Elifaz, Bildad y Zofar|Sadrac, Mesac y Abed-nego;Pedro, Jacobo y Juan;Set, Enós y Cainán|Job 2:11
2|¿Desde dónde respondió Dios a Job?|Desde un torbellino|Desde una nube de fuego;Desde un monte;Por medio de un ángel|Job 38:1
2|¿Cuál es el salmo más corto?|Salmo 117|Salmo 23;Salmo 100;Salmo 150|Salmos 117:1-2
2|¿Qué salmo es una oración de arrepentimiento de David después de su pecado?|Salmo 51|Salmo 1;Salmo 100;Salmo 150|Salmos 51:1
2|¿Qué salmo comienza «El que habita al abrigo del Altísimo»?|Salmo 91|Salmo 23;Salmo 46;Salmo 121|Salmos 91:1
2|¿Qué salmo dice «Dios es nuestro amparo y fortaleza»?|Salmo 46|Salmo 23;Salmo 91;Salmo 121|Salmos 46:1
2|¿A quién se atribuye el Salmo 90, la oración de un «varón de Dios»?|Moisés|David;Salomón;Asaf|Salmos 90:1
2|¿Con qué compara Proverbios 27:17 la influencia entre amigos?|Con el hierro que afila al hierro|Con el vino que alegra;Con la lluvia que riega;Con la sal que sazona|Proverbios 27:17
2|¿Con qué árbol compara la amada a su amado en Cantares 2:3?|Con un manzano|Con un olivo;Con una palmera;Con una higuera|Cantares 2:3
1|Según Isaías 9:6, ¿cuál es uno de los nombres del hijo que nos es dado?|Príncipe de paz|Rey de la guerra;Juez de Israel;Pastor de ovejas|Isaías 9:6
1|Cuando Dios preguntó «¿A quién enviaré?», ¿qué respondió Isaías?|Heme aquí, envíame a mí|Envía a otro;Soy muy joven;Espera hasta mañana|Isaías 6:8
1|Según Isaías 11:6, ¿con qué animal morará el lobo?|El cordero|El león;El oso;El buey|Isaías 11:6
1|Según Jeremías 29:11, ¿qué pensamientos tiene Dios hacia su pueblo?|De paz y no de mal|De juicio y castigo;De guerra y conquista;De silencio y olvido|Jeremías 29:11
1|¿Qué profeta dijo «no sé hablar, porque soy niño» cuando Dios lo llamó?|Jeremías|Isaías;Ezequiel;Daniel|Jeremías 1:6
1|¿Qué comieron Daniel y sus amigos en lugar de la comida del rey?|Legumbres|Carne;Pasteles;Pescado|Daniel 1:12
1|¿Qué rey echó a Daniel al foso de los leones?|Darío|Nabucodonosor;Belsasar;Ciro|Daniel 6:16
1|¿Qué rey comió hierba como los bueyes hasta reconocer a Dios?|Nabucodonosor|Belsasar;Darío;Ciro|Daniel 4:33
1|¿Qué hizo Jonás dentro del gran pez?|Oró a Jehová|Durmió;Cantó con alegría;Intentó huir nadando|Jonás 2:1
2|Según Isaías 53:5, ¿por qué fuimos nosotros curados?|Por su llaga|Por su corona;Por nuestras obras;Por su silencio|Isaías 53:5
2|¿Qué compró Jeremías como señal de que Israel volvería a su tierra?|Un campo|Una espada;Una viña;Un cántaro|Jeremías 32:9
2|Cuando Dios preguntó a Jeremías «¿Qué ves?» por primera vez, ¿qué vio?|Una vara de almendro|Una higuera;Un carro de fuego;Una zarza|Jeremías 1:11
2|¿Qué salía del templo en la visión de Ezequiel 47?|Un río de agua|Un fuego;Una nube;Una escalera|Ezequiel 47:1
2|¿De qué lugar era el profeta Amós?|Tecoa|Belén;Nazaret;Hebrón|Amós 1:1
2|¿Cuántos días de plazo dio Jonás a Nínive para arrepentirse?|40|3;7;70|Jonás 3:4
2|¿Qué rodeaba al candelabro de oro en la visión de Zacarías 4?|Dos olivos|Dos leones;Dos ángeles;Dos columnas|Zacarías 4:3
0|¿En qué ciudad creció Jesús?|Nazaret|Belén;Jericó;Caná|Lucas 2:39
0|¿Qué oficio tenía Pedro antes de seguir a Jesús?|Pescador|Carpintero;Pastor;Cobrador de impuestos|Mateo 4:18
0|¿Qué oficio tenía José, el padre terrenal de Jesús?|Carpintero|Pescador;Pastor;Soldado|Mateo 13:55
0|¿Qué comía Juan el Bautista en el desierto?|Langostas y miel silvestre|Pan y pescado;Higos y dátiles;Maná del cielo|Mateo 3:4
0|¿Quién entregó a Jesús con un beso?|Judas Iscariote|Pedro;Juan;Tomás|Mateo 26:48
0|¿Qué animal cantó después de que Pedro negó a Jesús?|El gallo|El asno;La paloma;El cordero|Mateo 26:74
0|¿Qué gobernador romano entregó a Jesús para ser crucificado?|Poncio Pilato|Herodes;Félix;Festo|Mateo 27:26
0|¿Qué compartió Jesús con sus discípulos en la última cena?|Pan y una copa|Pescado y miel;Higos y dátiles;Carne asada|Mateo 26:26-27
1|¿Cuántas veces preguntó Jesús a Pedro «¿me amas?» después de resucitar?|3|1;2;7|Juan 21:17
1|¿Qué soldado romano reconoció a Jesús como Hijo de Dios junto a la cruz?|El centurión|Pilato;Herodes;Barrabás|Marcos 15:39
1|¿Quién era el hermano de Marta y María?|Lázaro|Jairo;Simón;Bartimeo|Juan 11:1
1|¿Quién dijo de Jesús «He aquí el Cordero de Dios»?|Juan el Bautista|Pedro;Pablo;Andrés|Juan 1:29
1|¿Cómo se llamaba el padre de Juan el Bautista?|Zacarías|Zebedeo;Jairo;Simeón|Lucas 1:13
1|¿Qué hizo Jesús al encontrar cambistas y vendedores en el templo?|Los echó fuera con un azote de cuerdas|Compró sus animales;Les dio la bienvenida;Se retiró en silencio|Juan 2:15
1|¿Quién predicó el sermón de Pentecostés?|Pedro|Pablo;Juan;Esteban|Hechos 2:14
1|¿Quiénes caminaban hacia Emaús con Jesús resucitado sin reconocerlo?|Dos discípulos|Los once apóstoles;Las mujeres;Los sacerdotes|Lucas 24:13-16
1|¿A qué apóstol sacó un ángel de la cárcel mientras dormía entre dos soldados?|Pedro|Pablo;Juan;Santiago|Hechos 12:7
2|¿Cuántos años tenía la hija de Jairo?|12|7;10;14|Marcos 5:42
2|¿Qué sobrenombre dio Jesús a Santiago y a Juan, hijos de Zebedeo?|Hijos del trueno|Hijos de paz;Hijos de luz;Hijos del reino|Marcos 3:17
2|¿Qué apóstol era llamado «Celador», es decir, zelote?|Simón|Judas Iscariote;Tomás;Mateo|Lucas 6:15
2|¿Qué significa el nombre de Bernabé?|Hijo de consolación|Hijo del trueno;Hijo de paz;Hijo de promesa|Hechos 4:36
2|¿Qué les pasó a Ananías y Safira por mentir a los apóstoles?|Murieron|Fueron encarcelados;Quedaron ciegos;Fueron desterrados|Hechos 5:5
2|¿A quién sanó Jesús junto al estanque de Betesda tras treinta y ocho años de enfermedad?|A un paralítico|A un ciego;A un leproso;A un endemoniado|Juan 5:5
2|¿Cuántas personas se añadieron a la iglesia el día de Pentecostés?|Unas tres mil|Unas cien;Unas quinientas;Unas doce mil|Hechos 2:41
0|¿Qué apóstol escribió la mayor parte de las cartas del Nuevo Testamento?|Pablo|Pedro;Juan;Santiago|Romanos 1:1
1|¿A qué ciudad escribió Pablo la carta sobre la justificación por la fe?|Roma|Éfeso;Atenas;Antioquía|Romanos 1:7
1|Según Romanos 5:8, ¿qué demostró Dios hacia nosotros siendo aún pecadores?|Su amor (caridad)|Su ira;Su silencio;Su justicia|Romanos 5:8
1|Según Romanos 8:38-39, ¿qué puede separarnos del amor de Dios en Cristo?|Nada ni nadie|Solo la muerte;Solo el pecado;Solo las dudas|Romanos 8:38-39
1|En Efesios 6, ¿con qué se apagan los dardos de fuego del maligno?|Con el escudo de la fe|Con la espada del Espíritu;Con el yelmo de la salvación;Con la coraza de justicia|Efesios 6:16
1|Según Filipenses 2:10, ante el nombre de Jesús se doblará toda...|Rodilla|Cabeza;Mano;Voz|Filipenses 2:10
1|Según Gálatas 6:7, ¿qué segará el hombre?|Lo que sembrare|Lo que desee;Lo que otro siembre;Nada|Gálatas 6:7
1|Según 1 Juan 4:19, ¿por qué amamos a Dios?|Porque él nos amó primero|Porque nos da bienes;Porque es poderoso;Porque lo merecemos|1 Juan 4:19
1|Según Apocalipsis 21:4, ¿qué enjugará Dios de los ojos de su pueblo?|Toda lágrima|Todo pecado;Toda deuda;Toda sombra|Apocalipsis 21:4
1|¿Cuántos candeleros de oro vio Juan en la visión de Apocalipsis 1?|7|3;10;12|Apocalipsis 1:12
1|Según Santiago 1:19, todo hombre sea pronto para oír y tardo para...|Hablar|Comer;Caminar;Orar|Santiago 1:19
1|¿A qué ciudad escribió Pablo sobre el amor y los dones espirituales?|Corinto|Éfeso;Filipos;Tesalónica|1 Corintios 1:2
2|Según 1 Corintios 10:13, ¿qué hace Dios con la tentación?|No permite más de lo que podemos resistir|Siempre la quita de nuestro camino;La hace mayor cada día que pasa;La envía para castigar a los injustos|1 Corintios 10:13
2|Según Hebreos 12:1, ¿cómo debemos correr la carrera que tenemos por delante?|Con paciencia|Con prisa;En silencio;Con temor|Hebreos 12:1
2|Según Santiago 1:2, ¿cómo debemos considerar las diversas pruebas?|Como sumo gozo|Como un castigo;Como casualidad;Como motivo de tristeza|Santiago 1:2
2|Según Hebreos 11:5, ¿quién fue traspuesto para no ver muerte?|Enoc|Noé;Abel;Moisés|Hebreos 11:5
2|¿A qué iglesia escribió Pablo «Gozaos en el Señor siempre»?|Filipos|Corinto;Roma;Galacia|Filipenses 4:4
2|¿A qué ciudad dirigió Jesús el mensaje «Has dejado tu primer amor»?|Éfeso|Esmirna;Pérgamo;Sardis|Apocalipsis 2:4
2|¿Qué iglesia recibió la promesa «Sé fiel hasta la muerte»?|Esmirna|Éfeso;Tiatira;Sardis|Apocalipsis 2:10
2|¿Cuál es la carta más corta de Pablo?|Filemón|Tito;2 Tesalonicenses;Colosenses|Filemón 1
2|¿Cuál es la carta más larga de Pablo?|Romanos|1 Corintios;Hebreos;Efesios|Romanos 1:1
0|Completa: «Jehová es mi ___; nada me faltará»|pastor|rey;escudo;juez|Salmos 23:1
0|Completa: «En el principio crió Dios los cielos y la ___»|tierra|luz;noche;mar|Génesis 1:1
0|Completa: «Padre nuestro que estás en los ___»|cielos|montes;mares;campos|Mateo 6:9
0|Completa: «Fíate de Jehová de todo tu ___»|corazón|espíritu;poder;tiempo|Proverbios 3:5
0|Completa: «El hombre no vivirá de solo ___»|pan|oro;agua;carne|Deuteronomio 8:3
1|Completa: «Lámpara es a mis pies tu ___, y lumbrera a mi camino»|palabra|ley;gracia;sombra|Salmos 119:105
1|Completa: «Alzaré mis ojos a los ___, de donde vendrá mi socorro»|montes|cielos;mares;valles|Salmos 121:1
1|Completa: «De tal manera amó Dios al mundo, que ha dado a su Hijo ___»|unigénito|primogénito;escogido;amado|Juan 3:16
1|Completa: «Levantarán las alas como ___»|águilas|palomas;golondrinas;gaviotas|Isaías 40:31
1|Completa: «Mía es la plata, y mío el ___»|oro|pan;aceite;vino|Hageo 2:8
2|Completa: «Yo soy la rosa de ___, y el lirio de los valles»|Sarón|Jericó;Judea;Galilea|Cantares 2:1
2|Completa: «Nuevas son cada mañana: grande es tu ___»|fidelidad|justicia;bondad;paciencia|Lamentaciones 3:23
1|¿Qué nombre abre la lista de generaciones de 1 Crónicas?|Adán|Set;Noé;Abraham|1 Crónicas 1:1
2|¿Qué rey hizo un censo del pueblo que desagradó a Dios?|David|Salomón;Saúl;Ezequías|1 Crónicas 21:1-7
1|¿Qué comenzaron a reconstruir los judíos al volver de Babilonia?|El templo|El palacio;La torre de David;El muro de Jerusalén|Esdras 3:8
2|Según Oseas 11:1, ¿a quién llamó Dios de Egipto?|A su hijo|A sus siervos;A los profetas;A los reyes|Oseas 11:1
1|Según Joel 2:13, ¿qué debían rasgar los israelitas y no sus vestidos?|El corazón|El velo;Las tiendas;Los rollos|Joel 2:13
2|¿Qué pueblo descendía de Esaú, según Abdías?|Edom|Moab;Amón;Madián|Abdías 1:6
1|Según Miqueas 4:3, ¿en qué convertirán sus espadas?|En rejas de arado|En azadones;En escudos;En campanas|Miqueas 4:3
2|Según Nahúm 1:7, ¿qué es Jehová en el día de la angustia?|Fortaleza|Un juez distante;Una nube de fuego;Un silencio|Nahúm 1:7
2|¿Qué significa el nombre Nahúm?|Consolador|Juez;Fiel;Fuerte|Nahúm 1:1
2|Según Habacuc 2:2, ¿qué mandó Dios al profeta?|Escribir la visión y declararla en tablas|Guardarla en secreto;Cantarla en el templo;Enviarla a Egipto|Habacuc 2:2
2|Según Sofonías 3:17, ¿qué hará Jehová con su pueblo?|Se gozará sobre él con cánticos|Lo olvidará;Lo dispersará;Lo castigará sin fin|Sofonías 3:17
1|Según Colosenses 3:2, ¿en qué debemos poner la mira?|En las cosas de arriba|En las cosas de la tierra;En las riquezas;En las obras de la ley|Colosenses 3:2
2|¿Quién llevó la carta de Pablo a los colosenses junto con Onésimo?|Tíquico|Timoteo;Epafras;Silas|Colosenses 4:7-9
1|Según 1 Tesalonicenses 5:16, ¿cómo debemos estar siempre?|Gozosos|Tristes;Callados;Temerosos|1 Tesalonicenses 5:16
2|Según 2 Tesalonicenses 3:13, «no os canséis de...»|Hacer bien|Esperar;Orar;Predicar|2 Tesalonicenses 3:13
1|¿Qué esperaban los tesalonicenses, según las cartas de Pablo?|La venida del Señor|El fin del imperio;La construcción del templo;El regreso de Pablo|2 Tesalonicenses 2:1
2|¿Dónde dejó Pablo a Timoteo para que se quedara?|En Éfeso|En Corinto;En Roma;En Creta|1 Timoteo 1:3
2|¿Cómo se llamaban la abuela y la madre de Timoteo?|Loida y Eunice|Lidia y Dorcas;Marta y María;Ana y Elisabet|2 Timoteo 1:5
1|Según Tito 2:11, ¿qué se manifestó para salvación a todos los hombres?|La gracia de Dios|La ley de Moisés;El templo;La sabiduría humana|Tito 2:11
2|Según 1 Pedro 3:15, debemos estar siempre preparados para...|Dar razón de nuestra esperanza|Pelear con los incrédulos;Huir de la persecución;Guardar silencio|1 Pedro 3:15
1|Según 2 Pedro 3:13, ¿qué esperamos conforme a su promesa?|Cielos nuevos y tierra nueva|Un nuevo templo;Un rey terrenal;Una nueva ley|2 Pedro 3:13
2|Según 2 Juan 6, ¿en qué consiste el amor?|En andar según sus mandamientos|En hablar bien de todos;En dar ofrendas;En orar mucho|2 Juan 6
2|¿Cuántos versículos tiene la segunda carta de Juan?|13|7;21;25|2 Juan 1
2|¿Qué hombre amaba tener el primer lugar en la iglesia, según 3 Juan?|Diótrefes|Gayo;Demetrio;Timoteo|3 Juan 9
2|¿Cómo se identifica el autor de la carta de Judas?|Siervo de Jesucristo y hermano de Jacobo|Apóstol de Jesucristo;Anciano de la iglesia;Hijo de Zebedeo|Judas 1
0|En el Salmo 23, ¿qué no temerá David aunque ande en valle de sombra de muerte?|Mal alguno|A los hombres;A los leones;A la noche|Salmos 23:4
0|Según Proverbios 17:17, ¿cuándo ama el amigo?|En todo tiempo|Solo en la fiesta;Cuando recibe algo;Solo de día|Proverbios 17:17
0|Según Eclesiastés 12:1, ¿de quién debemos acordarnos en los días de la juventud?|De nuestro Creador|De nuestros amigos;De nuestros reyes;De nuestros maestros|Eclesiastés 12:1
0|Según Job 1:1, ¿cómo era Job?|Perfecto y recto|Rico y orgulloso;Joven y fuerte;Sabio y poderoso|Job 1:1
0|¿Qué libro viene después de Salmos?|Proverbios|Job;Eclesiastés;Cantares|Proverbios 1:1
0|¿Qué libro viene después de Isaías?|Jeremías|Ezequiel;Daniel;Oseas|Jeremías 1:1
0|¿En qué viajó Jonás cuando huyó hacia Tarsis?|En un barco|En un camello;En una carreta;En un caballo|Jonás 1:3
0|¿Qué profeta fue llevado joven a Babilonia y llegó a ser gobernante?|Daniel|Isaías;Jeremías;Amós|Daniel 1:6
1|¿Qué profeta vio un valle lleno de huesos secos?|Ezequiel|Isaías;Jeremías;Daniel|Ezequiel 37:1
0|¿Qué libro viene después de Génesis?|Éxodo|Levítico;Números;Job|Éxodo 1:1
0|¿Cuál es el primer libro del Nuevo Testamento?|Mateo|Marcos;Lucas;Juan|Mateo 1:1
0|¿Quiénes ofrecían los sacrificios en el tabernáculo?|Los sacerdotes|Los reyes;Los profetas;Los jueces|Levítico 1:5
1|¿En qué fiesta vivían los israelitas siete días en enramadas?|La fiesta de los Tabernáculos|La fiesta de la Pascua;La fiesta de Pentecostés;La fiesta de Purim|Levítico 23:42
1|¿Qué debía hacer el pueblo con la tierra cada séptimo año?|Dejarla descansar|Venderla;Sembrarla el doble;Dividirla otra vez|Levítico 25:4
1|Según Levítico 27:30, ¿qué parte del fruto de la tierra es de Jehová?|El diezmo|La mitad;Una cuarta parte;Todo|Levítico 27:30
1|¿Qué tribu no recibió territorio sino que se dedicó al servicio de Dios?|Leví|Judá;Dan;Benjamín|Números 18:20
2|¿Qué hizo Moisés en Meriba que desagradó a Dios?|Golpeó la peña en lugar de hablarle|Rompió las tablas de la ley;Hizo un becerro de oro;Se negó a guiar al pueblo|Números 20:11
2|¿Cómo se llamaban los dos hombres que profetizaron en el campamento sin ir al tabernáculo?|Eldad y Medad|Nadab y Abiú;Coré y Datán;Hur y Caleb|Números 11:26
1|¿Cuántos días tardaron los espías en reconocer la tierra de Canaán?|40|7;12;30|Números 13:25
1|¿Qué mujer, hermana de Moisés, fue herida de lepra por murmurar?|Miriam (María)|Séfora;Débora;Raquel|Números 12:10
2|Según Deuteronomio 28:13, ¿qué promete Dios al pueblo obediente?|Ponerlo por cabeza y no por cola|Hacerlo vivir en Egipto;Darle un rey extranjero;Quitarle la tierra|Deuteronomio 28:13
2|¿Cómo se llamaba la pieza del sumo sacerdote con doce piedras, una por cada tribu?|El pectoral (racional)|El cinto;La mitra;El manto|Éxodo 28:15-21
0|¿Qué guiaba a Israel de día en el desierto?|Una columna de nube|Una estrella;Un ángel con espada;Una montaña|Éxodo 13:21
2|¿Cómo se llamaba la madre de Moisés?|Jocabed|Miriam;Séfora;Elisabet|Éxodo 6:20
0|¿Dónde puso su madre al bebé Moisés para salvarlo?|En una canasta sobre el Nilo|En una cueva;En una barca de oro;En el templo|Éxodo 2:3
0|¿Qué le sopló Dios al hombre que formó del polvo?|Aliento de vida|Una corona;Una espada;Un nombre nuevo|Génesis 2:7
1|¿Quién pidió Hebrón como herencia a los 85 años?|Caleb|Josué;Aarón;Otoniel|Josué 14:10-13
2|¿Qué tribus se establecieron al oriente del Jordán?|Rubén, Gad y media tribu de Manasés|Judá, Dan y media tribu de Aser;Leví, Isacar y Neftalí;Benjamín, Simeón y Zabulón|Josué 13:8
0|¿Quién fue el hijo de David y Betsabé que llegó a ser rey?|Salomón|Absalón;Adonías;Amnón|2 Samuel 12:24
2|¿Quién se burló de David por bailar delante del arca?|Mical|Abigail;Betsabé;Tamar|2 Samuel 6:16
1|¿Cómo se llamaba el esposo de Betsabé?|Urías|Joab;Abner;Ahimelec|2 Samuel 11:3
2|¿Qué reina mató a la descendencia real de Judá y reinó seis años?|Atalía|Jezabel;Vasti;Ester|2 Reyes 11:1-3
1|¿Qué mujer de Sunem hospedó al profeta Eliseo?|La sunamita|La viuda de Sarepta;Rahab;Abigail|2 Reyes 4:8
2|¿Cuántos soldados asirios hirió el ángel de Jehová en una sola noche?|185.000|85.000;120.000;300.000|2 Reyes 19:35
1|¿Quién quiso edificar el templo pero Dios dijo que lo haría su hijo?|David|Saúl;Natán;Joab|1 Crónicas 17:1-12
2|¿Cuántos años reinó Salomón sobre Israel?|40|20;33;50|2 Crónicas 9:30
2|¿Qué rey de Judá restauró el templo, donde se halló el libro de la ley?|Josías|Ezequías;Asa;Josafat|2 Crónicas 34:14-15
2|¿Qué dos profetas animaron a los judíos a reconstruir el templo?|Hageo y Zacarías|Isaías y Jeremías;Amós y Oseas;Joel y Abdías|Esdras 5:1
2|¿Qué hizo Nehemías justo antes de responder al rey Artajerjes?|Oró al Dios de los cielos|Se arrodilló ante el rey;Pidió consejo a sus amigos;Ayunó siete días|Nehemías 2:4
2|Según Nehemías 4:17, ¿cómo trabajaban los que reconstruían el muro?|Con una mano en la obra y la otra en un arma|Solo de noche y en silencio;Con ayuda de los ángeles;Sin descansar ni un solo día|Nehemías 4:17
1|¿A qué profeta se atribuye tradicionalmente el libro de Lamentaciones?|Jeremías|Isaías;Ezequiel;Daniel|Lamentaciones 1:1
1|Según Lamentaciones 3:22, ¿qué nunca decayeron?|Sus misericordias|Sus ejércitos;Sus castigos;Sus templos|Lamentaciones 3:22
2|¿Qué tarea dio Dios a Ezequiel en Ezequiel 3:17?|Ser atalaya de Israel|Ser rey de Judá;Construir el templo;Guiar el ejército|Ezequiel 3:17
2|¿Dónde estaba Ezequiel cuando recibió sus visiones?|Entre los cautivos junto al río Quebar|En el templo de Jerusalén;En el desierto de Judea;En una cárcel de Egipto|Ezequiel 1:1
2|¿Qué le mandó Dios a Oseas tomar por mujer?|Una mujer infiel|Una reina extranjera;Una viuda;Una sacerdotisa|Oseas 1:2
1|Según Oseas 6:6, ¿qué quiere Dios más que sacrificio?|Misericordia|Ofrendas;Silencio;Diezmos|Oseas 6:6
2|Según Joel 2:25, ¿qué promete Dios restituir?|Los años que comió la langosta|Los reinos perdidos;Las ciudades destruidas;Los tesoros del templo|Joel 2:25
2|¿Qué profecía de Joel citó Pedro el día de Pentecostés?|La del derramamiento del Espíritu|La de las langostas;La del valle de la decisión;La del templo|Hechos 2:16-17
2|¿A qué reino envió Dios a Amós aunque él era de Judá?|Israel|Egipto;Siria;Edom|Amós 7:15
2|¿Qué sacerdote de Bet-el mandó callar a Amós?|Amasías|Elí;Sadoc;Abiatar|Amós 7:12
2|¿Por qué fue juzgado Edom según Abdías?|Por la violencia contra su hermano Jacob|Por adorar ídolos de otras naciones;Por quemar el templo de Jerusalén;Por negar la ley de Moisés|Abdías 1:10
2|Según Abdías 1:3, ¿qué había engañado a Edom?|La soberbia de su corazón|Su inmensa riqueza;Sus fuertes ejércitos;Sus falsos sacerdotes|Abdías 1:3
2|Según Miqueas 4:4, ¿debajo de qué se sentará cada uno?|De su vid y de su higuera|De su palmera y de su olivo;De su tienda y de su carro;De su escudo y de su lanza|Miqueas 4:4
2|¿De qué lugar era el profeta Miqueas?|Moreset (Morasti)|Belén de Judea;Tecoa del desierto;Anatot de Benjamín|Miqueas 1:1
2|Según Nahúm 1:3, Jehová es tardo para...|La ira|El perdón;La justicia;La bendición|Nahúm 1:3
2|Según Nahúm 1:15, ¿qué anuncia el que trae buenas nuevas?|Paz|Guerra;Juicio;Tinieblas|Nahúm 1:15
2|¿Qué reclama Habacuc a Dios al comenzar su libro?|Que no escucha ni salva ante la violencia|Que no le dio descendencia en su vejez;Que lo envió a predicar a Nínive;Que destruyó el templo de Jerusalén|Habacuc 1:2
2|Según Habacuc 2:14, ¿de qué se llenará la tierra?|Del conocimiento de la gloria de Jehová|De la sabiduría de los reyes;Del oro y la plata de las naciones;De los ejércitos de Israel|Habacuc 2:14
2|Según Sofonías 2:3, ¿qué debían buscar los humildes de la tierra?|Justicia y mansedumbre|Riquezas y poder;Un escondite en los montes;Aliados extranjeros|Sofonías 2:3
1|Según Hageo 2:9, ¿cómo sería la gloria postrera de esta casa?|Mayor que la primera|Igual que la primera;Menor que la primera;Escondida|Hageo 2:9
2|¿Qué vio Zacarías en su primera visión?|Un varón montado en un caballo rojo|Un candelabro todo de oro;Un rollo que volaba;Cuatro carros que salían de entre dos montes|Zacarías 1:8
2|Según Zacarías 2:8, ¿qué toca el que toca a su pueblo?|La niña de su ojo|El hijo de su casa;El tesoro del templo;El escudo de su ejército|Zacarías 2:8
1|Según Malaquías 3:10, ¿qué promete Dios derramar a quienes traen los diezmos?|Bendición hasta que sobreabunde|Fuego del cielo;Maná cada mañana;Aceite sin medida|Malaquías 3:10
2|Según Malaquías 4:2, ¿qué nacerá para los que temen su nombre?|El sol de justicia|La estrella de la mañana;La rosa de Sarón;La vara de Aarón|Malaquías 4:2
1|Según 2 Corintios 12:9, ¿qué le dijo el Señor a Pablo?|Bástate mi gracia|Te daré fuerza;Hallarás descanso;Nada te faltará|2 Corintios 12:9
2|Según 2 Corintios 4:7, ¿en qué tenemos este tesoro?|En vasos de barro|En cofres de oro;En el templo;En un pergamino|2 Corintios 4:7
1|Según Gálatas 3:28, no hay judío ni griego, ni siervo ni libre, ni...|Varón ni hembra|Rico ni pobre;Sabio ni necio;Joven ni anciano|Gálatas 3:28
2|¿A quién fue Pablo a ver a Jerusalén tres años después de su conversión?|A Pedro|A Santiago solamente;A Juan;A Bernabé|Gálatas 1:18
1|Según Efesios 4:32, ¿cómo debemos tratarnos unos a otros?|Benignos y perdonándonos|Con dureza;Con indiferencia;Con desconfianza|Efesios 4:32
1|Según Efesios 5:25, ¿cómo deben amar los maridos a sus esposas?|Como Cristo amó a la iglesia|Como a sus siervas más fieles;Como el mundo ama a los suyos;Como a un tesoro escondido|Efesios 5:25
2|Según Filipenses 2:5, ¿qué sentir debemos tener?|El mismo sentir que hubo en Cristo Jesús|La misma fuerza de Pablo;El mismo oficio de los apóstoles;La misma riqueza de los reyes|Filipenses 2:5
2|Según Colosenses 3:12, ¿de qué debemos vestirnos?|De entrañable misericordia|De ropas de oro y lino;De una armadura completa;De sacos y ceniza|Colosenses 3:12
2|Según 1 Tesalonicenses 4:16, ¿con qué voz descenderá el Señor del cielo?|Con voz de arcángel|Con voz de trueno;Con voz de niño;Con voz de multitud|1 Tesalonicenses 4:16
1|Según 1 Tesalonicenses 5:21, ¿qué debemos hacer con todo?|Examinarlo todo y retener lo bueno|Aceptarlo todo sin preguntar;Rechazarlo todo por temor;Callar ante todo para evitar problemas|1 Tesalonicenses 5:21
1|Según 2 Tesalonicenses 3:3, ¿cómo es el Señor que nos guardará del mal?|Fiel|Lento;Callado;Lejano|2 Tesalonicenses 3:3
1|¿Qué pidió Pablo a los tesalonicenses que hicieran por él?|Orar|Enviarle dinero;Visitarlo;Escribirle cartas|2 Tesalonicenses 3:1
1|Según 1 Timoteo 4:12, ¿qué no debía permitir Timoteo?|Que nadie menospreciara su juventud|Que lo llamaran maestro;Que lo siguieran muchos;Que lo visitaran en Éfeso|1 Timoteo 4:12
1|Según 1 Timoteo 2:5, ¿quién es el único mediador entre Dios y los hombres?|Jesucristo hombre|Moisés;Los sacerdotes;Los ángeles|1 Timoteo 2:5
1|Según 2 Timoteo 1:7, ¿qué no nos ha dado Dios?|Espíritu de cobardía (temor)|Espíritu de poder;Espíritu de amor;Espíritu de dominio propio|2 Timoteo 1:7
2|¿Quién abandonó a Pablo por amar este siglo?|Demas|Lucas;Marcos;Tíquico|2 Timoteo 4:10
1|Según Tito 3:5, ¿cómo nos salvó Dios?|Por su misericordia|Por nuestras obras de justicia;Por la ley;Por nuestro linaje|Tito 3:5
2|Según Tito 2:7, ¿qué debía mostrar Tito en todo?|Ejemplo de buenas obras|Su autoridad;Su riqueza;Su conocimiento|Tito 2:7
1|¿Qué le pidió Pablo a Filemón sobre Onésimo?|Que lo recibiera como a un hermano amado|Que lo castigara con severidad;Que lo vendiera a otro amo;Que lo enviara de vuelta a Roma|Filemón 16
1|Según 1 Pedro 5:8, ¿a qué compara a nuestro adversario el diablo?|A un león rugiente|A una serpiente;A un lobo;A un dragón|1 Pedro 5:8
1|Según 1 Pedro 4:8, ¿qué cubrirá multitud de pecados?|El amor (la caridad)|El dinero;La ley;El tiempo|1 Pedro 4:8
2|Según 2 Pedro 1:19, ¿a qué se compara la palabra profética?|A una antorcha que alumbra en lugar oscuro|A un río que corre en el desierto;A una torre fuerte en la batalla;A un escudo de bronce pulido|2 Pedro 1:19
1|Según 2 Pedro 3:18, ¿en qué debemos crecer?|En la gracia y el conocimiento de Jesucristo|En riquezas, fama y honra;En fuerza y poder terrenal;En sabiduría de este mundo|2 Pedro 3:18
1|Según 1 Juan 1:5, ¿qué no hay en Dios?|Tinieblas|Cansancio;Misericordia;Silencio|1 Juan 1:5
1|Según 1 Juan 2:1, ¿quién es nuestro abogado ante el Padre?|Jesucristo el justo|Moisés el legislador;El arcángel Miguel;El apóstol Pedro|1 Juan 2:1
2|¿Cómo se presenta el autor de la segunda carta de Juan?|El anciano|El apóstol;El pastor;El profeta|2 Juan 1
2|¿De quién dan buen testimonio todos, según 3 Juan?|De Demetrio|De Gayo;De Diótrefes;De Timoteo|3 Juan 12
2|¿Cómo termina la carta de Judas?|Con alabanza a Dios, que puede guardarnos sin caída|Con una larga lista de saludos;Con una profecía sobre la guerra;Con una oración atribuida a Moisés|Judas 24-25
1|Según Hebreos 4:12, ¿cómo es la palabra de Dios?|Viva y eficaz|Escondida y lejana;Dura e inflexible;Antigua y cansada|Hebreos 4:12
0|Según Santiago 3:5, ¿qué pequeño miembro se jacta de grandes cosas?|La lengua|La mano;El ojo;El pie|Santiago 3:5
0|¿Qué hizo Jesús con los niños que le traían?|Los bendijo|Los envió lejos;Los ignoró;Les dio dinero|Marcos 10:16
0|¿Qué anunciaron los ángeles a los pastores la noche del nacimiento de Jesús?|Gloria a Dios en las alturas y paz en la tierra|Ha nacido el rey de los romanos;Id y haced discípulos a todas las naciones;Bienaventurados los pobres de espíritu|Lucas 2:14
0|Según Juan 14:6, Jesús dijo: «Yo soy el camino, y la verdad, y...»|La vida|La luz;El pan;La puerta|Juan 14:6
0|¿Sobre qué edificó su casa el hombre prudente de la parábola de Jesús?|Sobre la peña (roca)|Sobre la arena;Sobre el monte;Sobre el agua|Mateo 7:24
1|¿Qué parábola compara el reino con la más pequeña de las semillas?|El grano de mostaza|El grano de trigo;La semilla de la higuera;La semilla de la viña|Mateo 13:31-32
2|¿Cómo ayudaron los discípulos a Pablo a escapar de Damasco?|Lo bajaron por el muro en una canasta|Lo escondieron en un barco;Lo disfrazaron de soldado;Lo llevaron en un carro|Hechos 9:25
1|Según Proverbios 3:6, ¿qué hará Dios si lo reconocemos en todos nuestros caminos?|Enderezará nuestras veredas|Nos dará riquezas;Nos quitará las pruebas;Nos hará reyes|Proverbios 3:6
2|¿Cuál era el nombre del joven que habló a Job después de sus tres amigos?|Eliú|Zofar;Elifaz;Bildad|Job 32:2
1|¿Cuántos días y noches estuvieron los tres amigos sentados en silencio con Job?|Siete|Tres;Diez;Cuarenta|Job 2:13
2|¿Qué animal, que «come hierba como buey», describe Dios a Job?|Behemot|Leviatán;Avestruz;Búfalo|Job 40:15
2|¿Cuántos años más vivió Job después de su prueba?|140|70;100;200|Job 42:16
2|¿Cómo se llamó la primera hija de Job después de su restauración?|Jemima|Cesia;Tamar;Dina|Job 42:14
1|Según Job 1:21, ¿cómo salió Job del vientre de su madre?|Desnudo|Con riquezas;Dormido;Llorando|Job 1:21
2|Según Job 28:28, ¿qué es la sabiduría?|El temor del Señor|La edad;El oro;La fuerza|Job 28:28
0|Según Salmos 100:1, ¿cómo debemos cantar a Dios?|Alegres|Tristes;En silencio;Con miedo|Salmos 100:1
1|¿Qué salmo dice «Este es el día que hizo Jehová; nos gozaremos y alegraremos en él»?|Salmo 118|Salmo 100;Salmo 23;Salmo 150|Salmos 118:24
0|Según Salmos 19:1, ¿qué cuentan los cielos?|La gloria de Dios|Las estrellas;El tiempo;La historia|Salmos 19:1
1|Según Salmos 51:10, ¿qué pidió David que Dios creara en él?|Un corazón limpio|Un reino nuevo;Un ejército;Un templo|Salmos 51:10
2|Según Salmos 133:1, ¿qué es bueno y delicioso?|Habitar los hermanos en unidad|Guardar el sábado;Ofrecer sacrificios;Ayunar en secreto|Salmos 133:1
1|Según Salmos 34:8, ¿qué debemos gustar y ver?|Que Jehová es bueno|Que el pan es dulce;Que el mundo es grande;Que la ley es larga|Salmos 34:8
2|Según Salmos 103:12, ¿cuánto alejó Dios de nosotros nuestras rebeliones?|Como está lejos el oriente del occidente|Como el cielo de la tierra;Hasta lo profundo del mar;Hasta el último día|Salmos 103:12
1|Según Salmos 27:1, ¿qué es Jehová para el salmista?|Su luz y su salvación|Su escudo y su espada;Su pan y su agua;Su rey y su juez|Salmos 27:1
1|Según Salmos 1:3, ¿con qué se compara al hombre bienaventurado?|Con un árbol plantado junto a arroyos|Con una roca en el desierto;Con un ave en el cielo;Con una flor del campo|Salmos 1:3
1|Según Salmos 119:11, ¿dónde guardó el salmista la palabra de Dios?|En su corazón|En un libro;En el templo;En su casa|Salmos 119:11
1|Según Salmos 56:3, ¿qué hace el salmista el día que tiene miedo?|Confiar en Dios|Huir al desierto;Callar;Pelear|Salmos 56:3
2|¿Qué salmo repite en cada versículo «Porque para siempre es su misericordia»?|Salmo 136|Salmo 23;Salmo 1;Salmo 51|Salmos 136:1
0|Según el Salmo 23, ¿dónde hace descansar el pastor a sus ovejas?|En lugares de delicados pastos|En el desierto;En una cueva;En la cima de un monte|Salmos 23:2
0|En el Salmo 23, ¿qué infunde aliento al salmista?|Tu vara y tu cayado|Tu espada y tu escudo;Tu arpa y tu cetro;Tu trono y tu corona|Salmos 23:4
0|Completa: «Ungiste mi cabeza con aceite; mi copa está ___»|rebosando|vacía;rota;escondida|Salmos 23:5
1|Según Salmos 150:3, ¿con qué sonido debemos alabar a Dios?|A son de bocina (trompeta)|Con silencio absoluto;Con ruido de guerra;Con voz de trueno|Salmos 150:3
1|Según Proverbios 1:7, ¿qué desprecian los insensatos?|La sabiduría y la enseñanza|El oro y la plata;La ley y el templo;El trabajo y el descanso|Proverbios 1:7
1|Según Proverbios 10:4, ¿qué enriquece?|La mano de los diligentes|La mano perezosa;La suerte;El engaño|Proverbios 10:4
1|Según Proverbios 12:25, ¿qué hace la buena palabra con el corazón angustiado?|Lo alegra|Lo endurece;Lo adormece;Lo enoja|Proverbios 12:25
1|Según Proverbios 13:20, ¿qué será el que anda con sabios?|Sabio|Rico;Necio;Cansado|Proverbios 13:20
1|Según Proverbios 14:34, ¿qué engrandece a la nación?|La justicia|La riqueza;El ejército;El comercio|Proverbios 14:34
1|Según Proverbios 16:3, ¿qué debemos encomendar a Jehová?|Nuestras obras|Nuestros tesoros;Nuestros enemigos;Nuestros viajes|Proverbios 16:3
2|Según Proverbios 26:11, ¿a qué se parece el necio que repite su necedad?|A un perro que vuelve a su vómito|A un buey que se cansa;A un asno terco;A un lobo hambriento|Proverbios 26:11
0|Según Proverbios 18:21, ¿qué tiene poder sobre la muerte y la vida?|La lengua|La mano;El oro;El pie|Proverbios 18:21
2|Según Proverbios 6:16, ¿cuántas cosas aborrece Jehová?|Seis, y aun siete|Tres;Cinco;Diez|Proverbios 6:16
1|Según Proverbios 19:17, ¿a quién presta el que da al pobre?|A Jehová|Al rey;Al juez;Al mercader|Proverbios 19:17
1|Según Proverbios 15:1, ¿qué hace subir la palabra áspera?|El furor|La alegría;La paz;El sueño|Proverbios 15:1
1|Según Eclesiastés 9:10, ¿cómo debemos hacer lo que venga a nuestra mano?|Según nuestras fuerzas|Con prisa;En secreto;Sin esfuerzo|Eclesiastés 9:10
1|Según Eclesiastés 1:9, ¿qué no hay debajo del sol?|Cosa nueva|Cosa vieja;Cosa buena;Cosa justa|Eclesiastés 1:9
1|Según Eclesiastés 5:2, ¿cómo deben ser nuestras palabras delante de Dios?|Pocas|Muchas;Fuertes;Rápidas|Eclesiastés 5:2
1|Según Eclesiastés 11:1, ¿qué debemos echar sobre las aguas?|Nuestro pan|Nuestras redes;Nuestras anclas;Nuestras velas|Eclesiastés 11:1
0|Según Eclesiastés 3:2, hay tiempo de nacer y tiempo de...|Morir|Soñar;Cantar;Viajar|Eclesiastés 3:2
1|Según Cantares 2:11, ¿qué ha pasado ya?|El invierno|El verano;El otoño;La noche|Cantares 2:11
2|Según Cantares 2:15, ¿qué debemos cazar porque echan a perder las viñas?|Las zorras pequeñas|Los lobos;Las serpientes;Los leones|Cantares 2:15
2|Según Cantares 4:7, ¿qué no hay en la amada?|Mancha|Temor;Tristeza;Orgullo|Cantares 4:7
1|Según Cantares 5:2, «Yo dormía, pero mi corazón...»|Velaba|Reía;Callaba;Cantaba|Cantares 5:2
1|¿De quién era hijo Josué, sucesor de Moisés?|De Nun|De Caleb;De Aarón;De Jefone|Josué 1:1
1|Según Josué 1:9, ¿qué mandó Dios a Josué?|Esforzarse y ser valiente|Huir del enemigo;Construir un templo;Ayunar cuarenta días|Josué 1:9
1|¿De qué color era el cordón que Rahab ató en su ventana?|Rojo (grana)|Azul;Blanco;Verde|Josué 2:18
2|¿Cuántos años tenía Josué cuando murió?|110|100;120;90|Josué 24:29
1|¿Qué altar derribó Gedeón por mandato de Jehová, que era de su padre?|El de Baal|El de Dagón;El de Moloc;El de Asera|Jueces 6:25
2|¿De qué tribu era Sansón?|Dan|Judá;Benjamín;Leví|Jueces 13:2
1|¿Qué hizo Sansón con las puertas de la ciudad de Gaza?|Se las llevó sobre sus hombros|Las quemó;Las rompió con una piedra;Las enterró|Jueces 16:3
2|¿Qué hijo de Gedeón se hizo proclamar rey en Siquem?|Abimelec|Jotam;Jefté;Tola|Jueces 9:6
2|¿Con qué hirió una mujer a Abimelec en la cabeza?|Con un pedazo de rueda de molino|Con una estaca;Con una piedra de honda;Con un cántaro|Jueces 9:53
1|¿A qué ciudad regresaron Noemí y Rut?|Belén|Jericó;Hebrón;Jerusalén|Rut 1:19
2|¿Qué nombre pidió Noemí que le pusieran, que significa «amarga»?|Mara|Orfa;Marta;Raquel|Rut 1:20
1|¿Cómo se llamaba la cuñada de Rut que regresó con su pueblo?|Orfa|Noemí;Raquel;Lea|Rut 1:14
0|¿Qué le pidió Ana a Dios en el santuario?|Un hijo varón|Riquezas;Salud;Un reino|1 Samuel 1:11
0|¿Qué pidió el pueblo a Samuel para ser como las demás naciones?|Un rey|Un templo;Un ejército;Un profeta|1 Samuel 8:5
1|¿Cuántas veces llamó Jehová a Samuel antes de que entendiera que era Dios?|3|2;4;7|1 Samuel 3:8
1|¿Qué animales guardaba David cuando mató un león y un oso?|Las ovejas de su padre|Cabras;Vacas;Camellos|1 Samuel 17:34
2|¿Cómo se llamaba la esposa sensata de Nabal que luego se casó con David?|Abigail|Mical;Ahinoam;Betsabé|1 Samuel 25:3
2|¿De qué ciudad filistea era Goliat?|Gat|Ecrón;Gaza;Asdod|1 Samuel 17:4
2|¿Quién murió por tocar el arca cuando los bueyes tropezaron?|Uza|Aod;Abinadab;Obed-edom|2 Samuel 6:6
1|¿Qué animal tenía el hombre pobre en la parábola de Natán?|Una cordera|Un buey;Un asno;Una cabra|2 Samuel 12:3
1|Según 2 Samuel 7:16, ¿hasta cuándo sería estable el trono de David?|Para siempre|Cuarenta años;Mil años;Hasta su muerte|2 Samuel 7:16
1|¿Qué hijo de David mató a su hermano Amnón?|Absalón|Adonías;Salomón;Quileab|2 Samuel 13:28
2|¿Qué castigo eligió David entre las tres opciones que le dio Dios?|Tres días de pestilencia|Siete años de hambre;Huir tres meses;Una guerra|2 Samuel 24:15
2|Según 1 Reyes 4:32, ¿cuántas parábolas propuso Salomón?|3.000|1.000;500;10.000|1 Reyes 4:32
2|Según 1 Reyes 4:32, ¿cuántos versos compuso Salomón?|1.005|500;1.000;3.000|1 Reyes 4:32
1|¿Cuántos profetas de Baal desafió Elías en el monte Carmelo?|450|400;850;1.000|1 Reyes 18:22
2|¿Qué rey de Israel edificó Samaria como capital?|Omri|Acab;Jeroboam;Baasa|1 Reyes 16:24
1|¿Qué rey de Israel puso dos becerros de oro en Dan y Betel?|Jeroboam|Roboam;Acab;Jehú|1 Reyes 12:28
1|¿Qué profeta anunció a Acab que no habría lluvia ni rocío?|Elías|Eliseo;Micaías;Natán|1 Reyes 17:1
1|¿Cuántas veces se zambulló Naamán en el Jordán?|7|3;5;10|2 Reyes 5:14
2|¿Quién fue ungido rey de Israel por un joven profeta enviado por Eliseo?|Jehú|Acab;Joram;Omri|2 Reyes 9:5-6
2|¿Qué rey de Judá empezó a reinar a los siete años de edad?|Joás|Uzías;Josías;Acaz|2 Reyes 11:21
2|¿Qué hizo Ezequías con la carta del rey de Asiria?|La extendió delante de Jehová|La quemó;La rompió;La escondió|2 Reyes 19:14
1|¿Qué echó Eliseo en las aguas malas de Jericó para sanarlas?|Sal|Harina;Aceite;Ceniza|2 Reyes 2:21
1|¿Qué rey de Babilonia destruyó Jerusalén y quemó el templo?|Nabucodonosor|Ciro;Senaquerib;Darío|2 Reyes 25:8
2|¿Qué tribu «entendía los tiempos» y sabía lo que Israel debía hacer?|Isacar|Zabulón;Neftalí;Dan|1 Crónicas 12:32
1|¿A quién entregó David el plano del templo?|A Salomón|A Natán;A Joab;A Absalón|1 Crónicas 28:11
2|Según 1 Crónicas 21:1, ¿quién incitó a David a hacer el censo?|Satanás|Joab;Un profeta;Un ángel de Jehová|1 Crónicas 21:1
2|¿Qué rey de Judá pidió ayuda a Dios cuando lo atacó Zera el etíope?|Asa|Josafat;Ezequías;Joás|2 Crónicas 14:9
1|Según 2 Crónicas 7:14, si el pueblo se humilla y ora, ¿qué hará Dios con su tierra?|La sanará|La destruirá;La dividirá;La venderá|2 Crónicas 7:14
2|¿Qué rey de Judá reinó cincuenta y cinco años, el reinado más largo?|Manasés|Ezequías;Josías;Uzías|2 Crónicas 33:1
1|¿Quién dirigió el primer grupo de judíos que volvió de Babilonia?|Zorobabel|Esdras;Nehemías;Josué|Esdras 2:2
2|¿Qué proclamó Esdras junto al río Ahava antes del viaje?|Un ayuno|Una fiesta;Un sacrificio;Una batalla|Esdras 8:21
1|¿Cómo se llamaba el enemigo horonita de Nehemías?|Sanbalat|Tobías;Gesem;Eliasib|Nehemías 2:10
1|¿Cómo reaccionó Nehemías al saber que los muros de Jerusalén estaban derribados?|Lloró, ayunó y oró|Se enojó con el rey;Fue a la guerra;Huyó a Babilonia|Nehemías 1:4
2|¿Quién era el sumo sacerdote que empezó a reedificar la puerta de las Ovejas?|Eliasib|Esdras;Joiada;Sadoc|Nehemías 3:1
1|¿Cuánto tiempo ayunó Ester antes de presentarse ante el rey sin ser llamada?|Tres días|Un día;Siete días;Cuarenta días|Ester 4:16
2|¿De qué altura mandó hacer Amán la horca para Mardoqueo?|50 codos|10 codos;30 codos;100 codos|Ester 5:14
1|¿Qué mandó leer el rey Asuero una noche en que no podía dormir?|El libro de las memorias|La ley de Moisés;Los salmos;Una carta de Amán|Ester 6:1
0|Además de sabiduría, ¿qué le dio Dios a Salomón, aunque no lo pidió?|Riquezas y gloria|Una larga guerra;Un nuevo templo;Un hijo sabio|1 Reyes 3:13
0|¿Qué hizo David con Goliat después de derribarlo?|Le cortó la cabeza|Lo ató;Lo perdonó;Lo encerró|1 Samuel 17:51
1|¿Qué instrumentos llevaron siete sacerdotes alrededor de Jericó?|Bocinas de cuernos de carnero|Arpas y panderos;Flautas;Tambores de guerra|Josué 6:4
0|Tras la muerte de Salomón, el reino se dividió en Israel y...|Judá|Moab;Edom;Amón|1 Reyes 12:20
0|¿Qué hicieron Jonatán y David porque se amaban como a su propia alma?|Una alianza|Un viaje;Una batalla;Un banquete|1 Samuel 18:3
0|Según Isaías 1:18, aunque nuestros pecados sean como la grana, ¿cómo los hará Dios?|Blancos como la nieve|Rojos como la sangre;Oscuros como la noche;Dorados como el oro|Isaías 1:18
0|Según Isaías 41:10, ¿por qué no debemos temer?|Porque Dios está con nosotros|Porque no hay enemigos;Porque ya pasó el peligro;Porque somos fuertes|Isaías 41:10
0|¿Qué clamaban los serafines en la visión de Isaías?|Santo, santo, santo|Aleluya, aleluya, aleluya;Gloria, gloria, gloria;Paz, paz, paz|Isaías 6:3
1|Según Isaías 55:8, ¿qué dice Dios de sus pensamientos?|No son nuestros pensamientos|Son iguales a los nuestros;Son un secreto;Son muy antiguos|Isaías 55:8
1|Según Isaías 53:6, ¿qué hicimos todos como ovejas?|Nos descarriamos|Pastoreamos;Dormimos;Corrimos|Isaías 53:6
1|Según Isaías 43:2, cuando pasemos por las aguas, ¿qué promete Dios?|Estará con nosotros|Las secará;Nos dará una barca;Nos esconderá|Isaías 43:2
1|Según Jeremías 17:7, ¿cómo es el hombre que confía en Jehová?|Bendito|Cansado;Pobre;Temeroso|Jeremías 17:7
1|¿Qué hacía el alfarero cuando Jeremías visitó su casa?|Trabajaba sobre la rueda|Cocía ladrillos;Vendía vasijas;Dormía|Jeremías 18:3
2|¿Qué rey quemó el rollo con las palabras de Jeremías?|Joacim|Sedequías;Josías;Ezequías|Jeremías 36:23
1|Según Jeremías 31:3, ¿con qué amor amó Dios a su pueblo?|Con amor eterno|Con amor pasajero;Con amor humano;Con amor condicional|Jeremías 31:3
2|¿Quién fue el escriba fiel que escribió las palabras de Jeremías?|Baruc|Esdras;Safán;Ebed-melec|Jeremías 36:4
2|¿Qué hombre etíope sacó a Jeremías de la cisterna?|Ebed-melec|Baruc;Pasur;Hananías|Jeremías 38:7
1|Según Ezequiel 36:26, ¿qué corazón quitaría Dios de la carne de su pueblo?|El corazón de piedra|El corazón de oro;El corazón de hierro;El corazón de barro|Ezequiel 36:26
1|Según Ezequiel 34:15, ¿qué haría Jehová con sus ovejas?|Las apacentaría|Las vendería;Las dispersaría;Las contaría|Ezequiel 34:15
2|En la visión del río de Ezequiel 47, ¿hasta dónde llegaban las aguas la primera vez que se midieron?|Hasta los tobillos|Hasta las rodillas;Hasta los lomos;Hasta el cuello|Ezequiel 47:3
1|¿Qué hacía Daniel tres veces al día, con las ventanas abiertas hacia Jerusalén?|Oraba y daba gracias a Dios|Ayunaba y lloraba;Estudiaba la ley;Cantaba salmos|Daniel 6:10
1|¿Qué ángel vino a Daniel para hacerle entender la visión?|Gabriel|Miguel;Rafael;Uriel|Daniel 9:21
1|¿Cuántos varones vio Nabucodonosor paseándose dentro del horno de fuego?|Cuatro|Dos;Tres;Siete|Daniel 3:25
1|¿De qué material era la cabeza de la estatua del sueño de Nabucodonosor?|De fino oro|De plata;De bronce;De hierro|Daniel 2:32
1|Según Oseas 4:6, ¿por qué fue talado el pueblo de Dios?|Le faltó sabiduría|Le faltó pan;Le faltaron soldados;Le faltó agua|Oseas 4:6
1|Según Joel 2:32, ¿qué le pasará al que invocare el nombre de Jehová?|Será salvo|Será juzgado;Será olvidado;Será probado|Joel 2:32
2|Según Amós 3:3, ¿cuándo andarán dos juntos?|Si están de acuerdo (de concierto)|Si tienen el mismo oficio;Si son de la misma tribu;Si el camino es corto|Amós 3:3
1|¿Cómo reaccionó Jonás cuando Dios perdonó a Nínive?|Se enojó mucho|Se alegró;Oró en silencio;Huyó a Tarsis|Jonás 4:1
1|¿Qué hicieron los marineros con Jonás para que se calmara el mar?|Lo echaron al mar|Le dieron de comer;Lo encerraron;Lo bajaron en una canasta|Jonás 1:15
1|Según Habacuc 2:3, ¿qué debemos hacer con la visión si parece tardar?|Esperarla|Olvidarla;Borrarla;Venderla|Habacuc 2:3
1|¿Cuánto pagaron por el pastor en la profecía de Zacarías 11:12?|Treinta piezas de plata|Diez siclos de oro;Cien monedas;Mil siclos de plata|Zacarías 11:12
1|Según Malaquías 3:1, ¿a quién enviaría Dios delante de su rostro?|A su mensajero|A un rey;A un ángel;A un sacerdote|Malaquías 3:1
0|¿Qué rey mandó matar a los niños de Belén?|Herodes|Pilato;Agripa;César|Mateo 2:16
0|¿A qué país huyeron José, María y el niño Jesús para escapar de Herodes?|Egipto|Roma;Babilonia;Grecia|Mateo 2:14
0|¿En qué quiso el diablo que Jesús convirtiera las piedras?|En pan|En oro;En agua;En ovejas|Mateo 4:3
1|Según Mateo 5:3, ¿quiénes son bienaventurados porque de ellos es el reino de los cielos?|Los pobres en espíritu|Los ricos;Los sabios;Los fuertes|Mateo 5:3
0|Según Mateo 6:33, ¿qué debemos buscar primero?|El reino de Dios y su justicia|Las riquezas;La fama;La salud|Mateo 6:33
0|Según Mateo 7:7: «Pedid, y se os dará; buscad, y hallaréis; llamad, y...»|Se os abrirá|Os responderán;Os recibirán;Os oirán|Mateo 7:7
0|Según Mateo 4:19, ¿en qué convertiría Jesús a Pedro y a Andrés?|En pescadores de hombres|En reyes;En sacerdotes;En maestros|Mateo 4:19
1|¿Cuántas cestas llenas de pedazos sobraron después de alimentar a los cinco mil?|12|7;5;3|Mateo 14:20
1|¿Qué dijo Jesús primero al paralítico que bajaron por el techo?|Tus pecados te son perdonados|Levántate y anda;Ve al templo;Lávate en el estanque|Marcos 2:5
1|¿Qué respondió el endemoniado de Gadara cuando Jesús le preguntó su nombre?|Legión|Belcebú;Satanás;Abadón|Marcos 5:9
1|¿Qué toco la mujer enferma de flujo de sangre para ser sanada?|El vestido de Jesús|El pie de Jesús;Su cinto;La red de pesca|Marcos 5:27
1|¿Qué quería saber el joven rico que se acercó a Jesús?|Qué hacer para heredar la vida eterna|Cómo ganar más riquezas;Dónde estaba el templo;Cuándo vendría el reino|Marcos 10:17
1|Según Marcos 10:25, ¿qué es más fácil que entrar un rico en el reino de Dios?|Pasar un camello por el ojo de una aguja|Mover una montaña;Cruzar el mar a pie;Contar las estrellas|Marcos 10:25
1|¿Cuántas blancas echó la viuda pobre en el arca de la ofrenda?|Dos|Cinco;Diez;Una|Marcos 12:42
0|¿Qué le pusieron los soldados en la cabeza a Jesús antes de la cruz?|Una corona de espinas|Una corona de oro;Una corona de laurel;Una corona de olivo|Marcos 15:17
1|¿Quién pidió a Pilato el cuerpo de Jesús para sepultarlo?|José de Arimatea|Nicodemo;Pedro;Zaqueo|Marcos 15:43
1|¿Cómo se llamaba el hombre justo de Jerusalén que esperaba la consolación de Israel?|Simeón|Zacarías;Elí;Nicodemo|Lucas 2:25
0|¿Dónde acostó María al niño Jesús recién nacido?|En un pesebre|En una cuna de oro;En el suelo;En el templo|Lucas 2:7
1|En la parábola del hijo pródigo, ¿qué cuidaba el joven cuando estaba sin dinero?|Puercos|Ovejas;Camellos;Caballos|Lucas 15:15
0|¿Qué hizo el padre cuando vio venir de lejos al hijo pródigo?|Corrió y lo abrazó|Lo reprendió;Lo mandó trabajar;Cerró la puerta|Lucas 15:20
1|¿Qué prometió Jesús al malhechor arrepentido en la cruz?|Que estaría con él en el paraíso|Que lo bajaría de la cruz;Que lo haría rico;Que lo haría apóstol|Lucas 23:43
1|¿Cuántos años tenía Jesús cuando comenzó su ministerio, según Lucas 3:23?|30|20;40;50|Lucas 3:23
2|¿Cuántos discípulos más envió Jesús de dos en dos delante de él, según Lucas 10:1?|Setenta|Doce;Siete;Cien|Lucas 10:1
1|En la parábola de Lucas 18, ¿quién oró «Dios, sé propicio a mí, pecador»?|El publicano|El fariseo;El sacerdote;El escriba|Lucas 18:13
0|Según Juan 1:1, «En el principio era el Verbo, y el Verbo era con...»|Dios|Moisés;Los ángeles;El mundo|Juan 1:1
1|¿Cuántas tinajuelas de piedra había en las bodas de Caná donde Jesús hizo el milagro?|Seis|Cuatro;Siete;Doce|Juan 2:6
1|Según Juan 3:3, ¿qué debe hacer el hombre para ver el reino de Dios?|Nacer otra vez|Estudiar la ley;Ayunar;Hacer sacrificios|Juan 3:3
0|Según Juan 6:35, ¿qué dijo Jesús que era?|El pan de vida|El camino;La puerta;El buen pastor|Juan 6:35
0|Según Juan 8:12, ¿qué dijo Jesús que era?|La luz del mundo|El pan del cielo;La puerta;El buen pastor|Juan 8:12
1|Según Juan 8:32, ¿qué nos libertará?|La verdad|La ley;El dinero;El trabajo|Juan 8:32
0|Según Juan 13:34, ¿qué mandamiento nuevo dio Jesús?|Que nos amemos unos a otros|Que ayunemos cada semana;Que guardemos el sábado;Que construyamos un templo|Juan 13:34
1|¿Qué dijo Jesús en la cruz justo antes de entregar su espíritu, según Juan 19:30?|Consumado es|Todo está perdido;Padre, sálvame;Tengo sed|Juan 19:30
0|¿Qué se asentó sobre cada uno de los discípulos el día de Pentecostés?|Lenguas como de fuego|Palomas;Nubes;Estrellas|Hechos 2:3
1|¿A quién sanó Pedro a la puerta del templo llamada la Hermosa?|A un cojo de nacimiento|A un ciego;A un leproso;A un sordo|Hechos 3:2
0|¿Qué le pasó a Saulo cuando abrió los ojos después de ver la luz?|No veía a nadie|Se llenó de luz;Perdió el oído;Se sanó de una enfermedad|Hechos 9:8
1|¿Quién puso las manos sobre Saulo en Damasco para que recobrara la vista?|Ananías|Bernabé;Silas;Timoteo|Hechos 9:17
1|¿Qué compañero acompañó a Pablo en su primer viaje misionero?|Bernabé|Silas;Timoteo;Lucas|Hechos 13:2
1|¿Qué compañero eligió Pablo para su segundo viaje misionero?|Silas|Bernabé;Tito;Apolos|Hechos 15:40
1|¿Qué inscripción vio Pablo en un altar de Atenas?|Al Dios no conocido|Al Dios de Israel;Al Dios del trueno;Al Dios de la guerra|Hechos 17:23
1|¿Qué hizo Pablo con la víbora que se le prendió de la mano en Malta?|La sacudió en el fuego|La mató con una piedra;La entregó al jefe de la isla;La dejó en el suelo|Hechos 28:5
2|Según Levítico 5:7, ¿qué podía ofrecer quien no alcanzaba para un cordero?|Dos tórtolas o dos palominos|Un buey;Dos corderos pequeños;Un puñado de harina|Levítico 5:7
1|Según Levítico 6:13, ¿qué no debía apagarse nunca en el altar?|El fuego|El incienso;La lámpara;El agua|Levítico 6:13
2|Según Levítico 23:5, ¿a los cuántos días del mes primero se celebraba la Pascua?|A los catorce|A los diez;A los quince;A los veintiuno|Levítico 23:5
2|Según Levítico 19:9, ¿qué no debían segar del todo los que cosechaban?|El rincón del campo|Los árboles frutales;Las espigas altas;El centro del campo|Levítico 19:9
0|Según Levítico 23:3, ¿qué día de la semana es de reposo?|El séptimo|El primero;El tercero;El quinto|Levítico 23:3
1|Según Números 6:24, la bendición dice: «Jehová te bendiga, y te...»|Guarde|Ayude;Enseñe;Siga|Números 6:24
1|¿Qué cortaron los espías en el valle de Escol y llevaron entre dos en un palo?|Un racimo de uvas|Una rama de olivo;Un manojo de trigo;Una palma|Números 13:23
2|¿Qué rey de Moab contrató a Balaam para maldecir a Israel?|Balac|Sehón;Og;Eglón|Números 22:4
2|Según Números 12:3, ¿cómo era Moisés comparado con todos los hombres de la tierra?|Muy manso|Muy fuerte;Muy rico;Muy valiente|Números 12:3
0|Según Deuteronomio 5:16, ¿a quiénes debemos honrar?|A nuestro padre y a nuestra madre|A los reyes;A los sacerdotes;A los ancianos|Deuteronomio 5:16
1|Según Deuteronomio 31:6, ¿qué promete Jehová a su pueblo?|No dejarlo ni desampararlo|Darle riquezas;Darle un rey;Quitarle los enemigos de golpe|Deuteronomio 31:6
1|Según Deuteronomio 30:19, ¿qué debemos escoger?|La vida|La riqueza;La fama;El poder|Deuteronomio 30:19
1|Según Deuteronomio 6:7, ¿qué debemos hacer con las palabras de Dios con nuestros hijos?|Repetirlas a ellos|Esconderlas;Cantarlas solo en el templo;Escribirlas en la tierra|Deuteronomio 6:7
2|¿Cuántos años vivió Matusalén, el hombre más longevo de la Biblia?|969|930;777;950|Génesis 5:27
1|¿Con quién luchó Jacob en Peniel hasta que rayaba el alba?|Con un varón|Con un león;Con su hermano Esaú;Con Labán|Génesis 32:24
1|¿Qué edad tenía José cuando fue vendido por sus hermanos?|17|12;20;30|Génesis 37:2
1|Según Génesis 15:5, ¿con qué comparó Dios la descendencia de Abram?|Con las estrellas del cielo|Con la arena del desierto;Con las ovejas del campo;Con las olas del mar|Génesis 15:5
2|¿Cuántos años estuvo el pueblo de Israel en Egipto, según Éxodo 12:40?|430|400;215;70|Éxodo 12:40
1|Según Éxodo 20:8, ¿qué debemos hacer con el día de reposo?|Santificarlo|Olvidarlo;Venderlo;Escribirlo|Éxodo 20:8
2|¿Qué echó Moisés en las aguas amargas de Mara para endulzarlas?|Un árbol|Sal;Miel;Una piedra|Éxodo 15:25
1|Según Romanos 8:1, ¿qué no hay para los que están en Cristo Jesús?|Condenación|Temor;Pobreza;Esclavitud|Romanos 8:1
1|Según Romanos 10:9, ¿qué debemos confesar con la boca?|Al Señor Jesús|Nuestros méritos;La ley de Moisés;El nombre del templo|Romanos 10:9
1|Según Romanos 12:1, ¿qué debemos presentar a Dios en sacrificio vivo?|Nuestros cuerpos|Nuestras ovejas;Nuestro dinero;Nuestras casas|Romanos 12:1
1|Según Romanos 12:21, ¿con qué debemos vencer el mal?|Con el bien|Con la fuerza;Con el silencio;Con la ley|Romanos 12:21
1|Según 1 Corintios 15:55, «¿Dónde, oh sepulcro, tu...?»|Victoria|Fuerza;Puerta;Sombra|1 Corintios 15:55
1|Según 1 Corintios 13:4, la caridad (el amor) es sufrida y es...|Benigna|Orgullosa;Rápida;Ruidosa|1 Corintios 13:4
1|Según 1 Corintios 16:14, «Todas vuestras cosas sean hechas con...»|Caridad (amor)|Prisa;Temor;Orgullo|1 Corintios 16:14
1|Según 2 Corintios 5:7, ¿por qué andamos?|Por fe, no por vista|Por vista, no por fe;Por costumbre;Por miedo|2 Corintios 5:7
1|Según Gálatas 6:2, ¿qué debemos hacer los unos con las cargas de los otros?|Sobrellevarlas|Ignorarlas;Venderlas;Esconderlas|Gálatas 6:2
1|Según Gálatas 6:9, ¿de qué no debemos cansarnos?|De hacer bien|De orar;De ayunar;De cantar|Gálatas 6:9
0|Según Efesios 6:11, ¿qué debemos vestir para estar firmes contra el diablo?|Toda la armadura de Dios|Ropas de lino;Una túnica blanca;Una corona|Efesios 6:11
1|Según Efesios 4:26, ¿qué no debe ponerse sobre nuestro enojo?|El sol|La luna;La noche;La lluvia|Efesios 4:26
1|Según Filipenses 4:7, ¿qué guardará nuestros corazones y pensamientos?|La paz de Dios|El dinero;La fama;La ley|Filipenses 4:7
2|Según Colosenses 3:14, ¿qué es el vínculo de la perfección?|La caridad (el amor)|La ley;La fe;La paciencia|Colosenses 3:14
2|Según 1 Timoteo 6:6, ¿qué es gran ganancia cuando va con contentamiento?|La piedad|La riqueza;La fama;La fuerza|1 Timoteo 6:6
2|Según 2 Timoteo 2:15, ¿cómo debe ser el obrero que trata bien la palabra de verdad?|Aprobado, sin de qué avergonzarse|Rico y respetado;Temido por todos;Siempre en silencio|2 Timoteo 2:15
1|Según Hebreos 11:6, ¿qué es imposible sin fe?|Agradar a Dios|Cruzar el mar;Ganar riquezas;Vivir muchos años|Hebreos 11:6
0|Según Hebreos 12:2, ¿en quién debemos poner los ojos?|En Jesús|En Moisés;En Pablo;En los ángeles|Hebreos 12:2
1|Según Santiago 1:22, ¿qué debemos ser de la palabra, y no solamente oidores?|Hacedores|Escritores;Maestros;Guardianes|Santiago 1:22
1|Según Santiago 5:16, ¿qué debemos hacer los unos por los otros para ser sanos?|Rogar (orar)|Ayunar;Trabajar;Callar|Santiago 5:16
0|Según 1 Juan 3:1, ¿qué somos llamados por el amor del Padre?|Hijos de Dios|Siervos fieles;Amigos del mundo;Reyes de la tierra|1 Juan 3:1
1|Según 1 Juan 4:18, ¿qué echa fuera el perfecto amor?|El temor|La ira;La envidia;El dolor|1 Juan 4:18
1|Según Apocalipsis 5:5, ¿de qué tribu es el León que venció para abrir el libro?|De Judá|De Leví;De Benjamín;De Dan|Apocalipsis 5:5
2|¿Cómo se llama el lugar donde se juntaron los reyes en Apocalipsis 16:16?|Armagedón|Gabaón;Meguido;Hermón|Apocalipsis 16:16
1|¿De qué eran las doce puertas de la nueva Jerusalén?|De perlas|De oro;De bronce;De mármol|Apocalipsis 21:21
1|Según Apocalipsis 22:2, ¿qué árbol había a uno y otro lado del río?|El árbol de la vida|El árbol del bien y del mal;El olivo;La higuera|Apocalipsis 22:2
1|Según Apocalipsis 12:7, ¿quién y sus ángeles lidiaban contra el dragón?|Miguel|Gabriel;Rafael;Uriel|Apocalipsis 12:7
0|¿A qué ciudad fue llevado cautivo el profeta Daniel?|Babilonia|Nínive;Roma;Egipto|Daniel 1:1
0|¿Dónde echaron a Sadrac, Mesac y Abed-nego por no adorar la estatua?|En un horno de fuego ardiendo|En un foso de leones;En una cisterna;En el mar|Daniel 3:21
1|Según Isaías 40:1, ¿qué debemos hacer con el pueblo de Dios?|Consolarlo|Juzgarlo;Dispersarlo;Contarlo|Isaías 40:1
0|¿Qué apóstol escribió las cartas a Timoteo?|Pablo|Pedro;Juan;Santiago|1 Timoteo 1:1-2
1|En Apocalipsis, ¿de qué color era el caballo del primer jinete?|Blanco|Rojo;Negro;Amarillo|Apocalipsis 6:2
1|Según Efesios 2:8, ¿qué es la salvación?|Don de Dios|Premio de las obras;Herencia familiar;Pago por el esfuerzo|Efesios 2:8
1|Según 2 Timoteo 1:7, Dios nos dio espíritu de fortaleza, de amor y de...|Templanza|Temor;Orgullo;Riqueza|2 Timoteo 1:7
1|Según Proverbios 3:5, ¿en qué no debemos estribar?|En nuestra prudencia|En Jehová;En su palabra;En sus caminos|Proverbios 3:5
1|¿Cómo se llamaba el padre de David?|Isaí|Saúl;Booz;Samuel|1 Samuel 16:1
1|¿De qué ciudad era David?|Belén|Hebrón;Jerusalén;Silo|1 Samuel 17:12
2|Según Oseas 4:6, ¿qué le faltó al pueblo para ser talado?|Sabiduría|Dinero;Soldados;Alimento|Oseas 4:6
1|Según Oseas 11:1, ¿de dónde llamó Dios a su hijo?|De Egipto|De Babilonia;De Asiria;De Siria|Oseas 11:1
1|En Joel 1:4, ¿qué comió la langosta?|Lo que quedó de la oruga|Lo que quedó del pulgón;Las uvas de la viña;El trigo de los campos|Joel 1:4
2|En Joel 1:4, ¿qué insecto comió lo que había quedado del pulgón?|El revoltón|La langosta;La oruga;El saltón|Joel 1:4
1|Según Joel 2:13, ¿qué debemos rasgar (lacerar) y no los vestidos?|Nuestro corazón|Nuestras manos;Nuestra túnica;El velo|Joel 2:13
1|Según Joel 2:28, ¿qué verán los mancebos cuando Dios derrame su Espíritu?|Visiones|Ángeles;Estrellas;Ejércitos|Joel 2:28
2|Según Joel 2:28, ¿qué soñarán los viejos?|Sueños|Visiones;Profecías;Cánticos|Joel 2:28
2|Según Joel 3:10, ¿en qué se debían convertir los azadones?|En espadas|En arados;En lanzas;En hoces|Joel 3:10
2|Según Amós 7:14, ¿qué cultivaba Amós además de ser boyero?|Cabrahigos|Viñas de uvas;Olivos del monte;Trigo y cebada|Amós 7:14
1|Según Amós 8:11, ¿qué hambre enviaría el Señor Jehová?|De oír la palabra de Jehová|De pan y de carne;De justicia y de verdad;De paz y de reposo|Amós 8:11
2|Según Abdías 1:3, ¿dónde moraban los de Edom?|En las hendiduras de las peñas|En tiendas de pastores;En el desierto;En los montes del Líbano|Abdías 1:3
2|Según Abdías 1:15, ¿sobre quiénes está cercano el día de Jehová?|Sobre todas las gentes|Sobre Edom solamente;Sobre Israel;Sobre los sacerdotes|Abdías 1:15
1|Según Miqueas 4:3, ¿para qué martillarán sus espadas?|Para azadones|Para escudos;Para puertas;Para yugos|Miqueas 4:3
2|Según Miqueas 7:19, ¿dónde echará Dios todos nuestros pecados?|En los profundos de la mar|En el desierto de Judea;En el fuego del juicio;Lejos, detrás de los montes|Miqueas 7:19
1|Según Nahúm 1:7, ¿para qué es bueno Jehová en el día de la angustia?|Para fortaleza|Para castigo;Para consuelo;Para tesoro|Nahúm 1:7
2|¿Cómo llama Nahúm 3:1 a la ciudad contra la que profetiza?|La ciudad de sangres|La ciudad de oro;La ciudad del juicio;La ciudad pequeña|Nahúm 3:1
2|Según Habacuc 2:2, ¿dónde se debía declarar la visión?|En tablas|En un rollo;En una piedra;En un libro de oro|Habacuc 2:2
1|En Habacuc 3:17, ¿qué árbol dice el profeta que no florecerá?|La higuera|La vid;La oliva;La palmera|Habacuc 3:17
1|Según Sofonías 3:17, ¿cómo se regocijará Jehová sobre su pueblo?|Con cantar|Con gritos de guerra;En silencio;Con trompetas|Sofonías 3:17
2|Según Sofonías 1:1, ¿cómo se llamaba el padre del profeta?|Cushi|Josías;Amón;Gedalías|Sofonías 1:1
1|Según Sofonías 2:3, ¿a quiénes llama el profeta a buscar a Jehová?|A todos los humildes de la tierra|A todos los reyes de la tierra;A todos los sacerdotes del templo;A todos los guerreros de Judá|Sofonías 2:3
2|Según Hageo 1:4, ¿cómo eran las casas donde vivía el pueblo?|Enmaderadas|De piedra;De barro;De tiendas|Hageo 1:4
2|Según Hageo 2:9, ¿qué será mayor que la de la primera?|La gloria de la casa postrera|La fama de la ciudad de David;La riqueza del rey Darío;La fe del pueblo de Judá|Hageo 2:9
2|Según Zacarías 4:10, ¿qué día no se debe menospreciar?|El día de las pequeñeces|El día de reposo;El día de la fiesta;El día de la ira|Zacarías 4:10
1|Según Zacarías 9:9, ¿sobre qué animal vendría el Rey humilde?|Sobre un asno|Sobre un caballo;Sobre un camello;Sobre un buey|Zacarías 9:9
2|En Zacarías 11:12, ¿cuántas piezas de plata pesaron por el salario?|Treinta|Diez;Veinte;Cincuenta|Zacarías 11:12
1|Según Malaquías 3:10, ¿dónde se deben traer todos los diezmos?|Al alfolí|Al altar;A la puerta de la ciudad;Al palacio|Malaquías 3:10
1|Según Lamentaciones 3:22, ¿por qué no somos consumidos?|Por la misericordia de Jehová|Por nuestras buenas obras;Por la fuerza de nuestros reyes;Por el cumplimiento de la ley|Lamentaciones 3:22
1|Según Lamentaciones 3:25, ¿a quiénes es bueno Jehová?|A los que en él esperan|A los reyes de la tierra;A los fuertes y poderosos;A los que ayunan y oran|Lamentaciones 3:25
2|Según Lamentaciones 5:21, ¿qué pide el pueblo a Jehová?|Que los vuelva a él|Que envíe un rey;Que les dé pan;Que destruya a sus enemigos|Lamentaciones 5:21
1|Según Esdras 7:10, ¿para qué había preparado Esdras su corazón?|Para inquirir la ley de Jehová|Para construir el templo;Para ser rey;Para ir a la guerra|Esdras 7:10
1|Según Esdras 1:1, ¿qué rey de Persia hizo pasar pregón para edificar la casa de Jehová?|Ciro|Darío;Artajerjes;Asuero|Esdras 1:1
2|Según Esdras 6:15, ¿en qué mes se acabó la casa?|Adar|Nisán;Tisri;Sivan|Esdras 6:15
1|Según Esdras 3:11, ¿qué decía el pueblo al alabar a Jehová?|Que para siempre es su misericordia|Que su casa es la más grande;Que su ira es eterna;Que su reino es de este mundo|Esdras 3:11
2|Según Génesis 3:15, ¿dónde herirá la simiente de la mujer a la serpiente?|En la cabeza|En el calcañar;En el vientre;En la cola|Génesis 3:15
0|¿Qué nombre puso Adán a su mujer, por ser madre de todos los vivientes?|Eva|Sara;Lea;Noemí|Génesis 3:20
0|Según Génesis 4:2, ¿qué oficio tenía Abel?|Pastor de ovejas|Labrador de la tierra;Cazador de fieras;Herrero de metales|Génesis 4:2
2|¿Qué le sucedió a Henoch, según Génesis 5:24?|Desapareció, porque Dios se lo llevó|Murió a los 365 años en una cueva;Fue arrebatado en un carro de fuego;Fue sepultado por sus hijos|Génesis 5:24
2|¿Cuántos codos de longitud tenía el arca de Noé?|Trescientos|Cien;Doscientos;Cuatrocientos|Génesis 6:15
2|Según Génesis 10:9, ¿qué era Nimrod delante de Jehová?|Vigoroso cazador|Valiente pastor;Sabio constructor;Fiel profeta|Génesis 10:9
1|¿Qué rey de Salem sacó pan y vino, siendo sacerdote del Dios alto?|Melquisedec|Abimelec;Adonisedec;Amraphel|Génesis 14:18
1|¿Quién se rió dentro de sí al oír que tendría un hijo en su vejez?|Sara|Agar;Rebeca;Raquel|Génesis 18:12
1|Según Génesis 22:2, ¿a qué tierra mandó Dios a Abraham a ofrecer a Isaac?|A la tierra de Moriah|A la tierra de Egipto;A la tierra de Canaán;A la tierra de Gerar|Génesis 22:2
1|¿Cómo fue llamado Esaú por pedir de comer del guisado bermejo?|Edom|Seir;Israel;Moab|Génesis 25:30
1|¿Cuántos años sirvió Jacob al principio por Raquel?|Siete|Tres;Diez;Catorce|Génesis 29:20
2|¿Qué nombre puso Jacob al lugar donde vio a Dios cara a cara?|Peniel|Bethel;Mahanaim;Succoth|Génesis 32:30
1|¿Con quién estaba Jehová en la casa de su señor egipcio, haciéndolo prosperar?|Con José|Con Moisés;Con Jacob;Con Daniel|Génesis 39:2
1|Según Génesis 50:20, ¿qué hizo Dios con el mal que pensaron contra José?|Lo encaminó a bien|Lo castigó con severidad;Lo olvidó para siempre;Lo multiplicó contra ellos|Génesis 50:20
1|¿A qué edad murió José, según Génesis 50:26?|Ciento diez años|Ochenta años;Ciento veinte años;Cien años|Génesis 50:26
1|¿Qué respondió Dios a Moisés cuando le preguntó su nombre?|YO SOY EL QUE SOY|El Dios de las alturas;El Señor de los ejércitos;El Altísimo|Éxodo 3:14
2|¿Cuántos hombres de a pie, sin contar los niños, salieron de Egipto?|Seiscientos mil|Trescientos mil;Un millón;Cien mil|Éxodo 12:37
1|¿Qué tomó María la profetisa en su mano mientras las mujeres danzaban?|Un pandero|Un arpa;Una flauta;Una trompeta|Éxodo 15:20
2|¿Quiénes sostenían las manos de Moisés para que ganara Israel?|Aarón y Hur|Josué y Caleb;Eleazar e Itamar;Nadab y Abiú|Éxodo 17:12
1|Según Éxodo 34:28, ¿cuántos días estuvo Moisés con Jehová sin comer pan?|Cuarenta|Treinta;Sesenta;Cincuenta|Éxodo 34:28
2|Según Levítico 11:3, ¿qué animales se podían comer?|Los de pezuña hendida que rumian|Los que tienen alas y vuelan;Los que nadan en las aguas;Los que reptan sobre la tierra|Levítico 11:3
2|Según Levítico 23:24, ¿con qué sonido se conmemoraba el primer día del mes séptimo?|Con trompetas|Con panderos;Con arpas;Con címbalos|Levítico 23:24
1|¿Dónde murió Aarón, según Números 20:28?|En la cumbre del monte|En el desierto de Sin;En Cades;En el valle del Jordán|Números 20:28
2|¿A quién vistió Moisés con los vestidos de Aarón antes de que muriera?|A Eleazar, su hijo|A Itamar, su hijo;A Josué;A Finees, su nieto|Números 20:28
2|Según Números 23:19, ¿qué dice que Dios no es?|Hombre, para que mienta|Un rey de la tierra;Un espíritu del mal;Un ángel|Números 23:19
2|Según Números 24:17, ¿qué saldrá de Jacob?|Una estrella|Un río;Un monte;Un rey de oro|Números 24:17
1|¿Qué envió Jehová entre el pueblo que murmuraba, según Números 21:6?|Serpientes ardientes|Plagas de langostas;Fuego del cielo;Hambre|Números 21:6
1|Según Deuteronomio 6:4, ¿cómo es Jehová nuestro Dios?|Uno|Santo;Eterno;Justo|Deuteronomio 6:4
2|Según Deuteronomio 18:15, ¿de dónde levantaría Jehová un profeta como Moisés?|De entre los hermanos|De otra nación;Del cielo;De los sacerdotes|Deuteronomio 18:15
2|En Deuteronomio 32:10, ¿cómo guardó Dios a su pueblo?|Como la niña de su ojo|Como un pastor a su rebaño;Como un águila a sus polluelos;Como un padre a su hijo|Deuteronomio 32:10
2|¿Qué dejó de caer cuando los israelitas comieron del fruto de la tierra, según Josué 5:12?|El maná|La lluvia;El rocío;Las codornices|Josué 5:12
0|¿Qué pasó con el muro de Jericó cuando el pueblo dio grita?|Cayó|Se incendió;Se abrió una puerta;Se llenó de agua|Josué 6:20
0|¿Quién era la profetisa, mujer de Lapidoth, que gobernaba a Israel?|Débora|Jael;María;Ana|Jueces 4:4
1|¿Qué dijo el ángel de Jehová a Gedeón al aparecérsele?|Jehová es contigo, varón esforzado|Levántate y pelea contra Madián;No temas, tú eres el elegido;Tu pueblo será grande y fuerte|Jueces 6:12
2|En el enigma de Sansón, ¿qué salió del fuerte?|Dulzura|Fuego;Agua;Sangre|Jueces 14:14
2|¿Quién engendró a Booz, según Rut 4:21?|Salmón|Naasón;Obed;Isaí|Rut 4:21
1|¿Cuándo llegaron Noemí y Rut a Belén, según Rut 1:22?|Al principio de la siega de la cebada|Al final del invierno;En la vendimia;En la fiesta de las trompetas|Rut 1:22
2|Según 1 Samuel 15:22, ¿qué es mejor que los sacrificios?|Obedecer|Ayunar;Orar;Diezmar|1 Samuel 15:22
1|Según 1 Samuel 16:7, ¿qué mira Jehová?|El corazón|El rostro;La estatura;Las obras|1 Samuel 16:7
1|¿Qué nombre puso Samuel a la piedra que levantó entre Mizpa y Sen?|Eben-ezer|Beth-el de Jacob;Gilgal del Jordán;Peniel de Jacob|1 Samuel 7:12
2|Según 1 Samuel 13:14, ¿qué clase de varón se buscó Jehová?|Uno según su corazón|Uno de gran estatura;Uno de la tribu de Leví;Uno experto en la guerra|1 Samuel 13:14
1|¿Cómo era Saúl entre los hijos de Israel, según 1 Samuel 9:2?|El más hermoso y más alto|El más rico de la tribu;El más sabio del pueblo;El más joven de sus hermanos|1 Samuel 9:2
1|¿Cuántos años tenía David cuando comenzó a reinar?|Treinta|Veinte;Cuarenta;Quince|2 Samuel 5:4
2|¿Qué defecto físico tenía el hijo de Jonatán, según 2 Samuel 9:3?|Era lisiado de los pies|Era ciego;Era sordo;Le faltaba una mano|2 Samuel 9:3
1|¿Qué le dijo Nathán a David al descubrirle su pecado?|Tú eres aquel hombre|Has pecado contra Jehová;Dios te castigará;Tu reino se acabará|2 Samuel 12:7
1|¿Qué gritó David al enterarse de la muerte de Absalom?|¡Hijo mío Absalom!|¡Ay de mi reino!;¡Vengaré a mi hijo!;¡Jehová me ha abandonado!|2 Samuel 18:33
2|¿Cuántas mujeres reinas tuvo Salomón, según 1 Reyes 11:3?|Setecientas|Trescientas;Mil;Cien|1 Reyes 11:3
2|Según 1 Reyes 8:27, ¿qué no pueden contener a Dios?|Los cielos de los cielos|Las montañas de Israel;El templo de oro;Los mares y los ríos|1 Reyes 8:27
1|¿Qué preguntó Elías al pueblo sobre claudicar?|¿Hasta cuándo claudicaréis entre dos pensamientos?|¿Quién es el Dios verdadero en Israel?;¿Cuántos profetas de Baal hay aquí?;¿Dónde está vuestro rey y su ejército?|1 Reyes 18:21
2|¿Qué vio el mozo de Eliseo cuando Jehová abrió sus ojos?|El monte lleno de carros y caballos de fuego|Un ángel con una espada desnuda;Un ejército de leones y osos;Una nube de fuego sobre la casa|2 Reyes 6:17
2|¿Qué libro halló el sumo sacerdote Hilcías en la casa de Jehová?|El libro de la ley|Los salmos de David;Las crónicas del reino;El libro de Josué|2 Reyes 22:8
2|Según 1 Crónicas 29:11, ¿de quién es la magnificencia, el poder y la gloria?|De Jehová|Del rey David;De los ángeles;Del templo|1 Crónicas 29:11
2|Según 2 Crónicas 16:9, ¿qué contemplan los ojos de Jehová?|Toda la tierra|Los corazones de los reyes;El templo;Las naciones paganas|2 Crónicas 16:9
2|Según 2 Crónicas 20:15, ¿de quién es la guerra?|De Dios|Del rey Josaphat;De Judá;De los ejércitos|2 Crónicas 20:15
1|¿En qué monte comenzó Salomón a edificar la casa de Jehová?|Moria|Sinaí;Carmelo;Sión|2 Crónicas 3:1
2|Según Nehemías 8:10, ¿qué es la fortaleza del pueblo?|El gozo de Jehová|El temor de Jehová;La unidad;La ley de Moisés|Nehemías 8:10
1|¿Qué respondió Nehemías a los que lo llamaban a bajar?|Yo hago una grande obra, y no puedo ir|Estoy enfermo y no puedo ir;Iré mañana cuando termine;No tengo permiso del rey para ir|Nehemías 6:3
2|Según Ester 4:14, ¿para qué quizá había llegado Ester al reino?|Para esta hora|Para ser reina de Persia;Para salvar a Mardochêo;Para vengar a su pueblo|Ester 4:14
2|¿En qué fue colgado Amán?|En la horca que preparó para Mardochêo|En una cruz en medio de la ciudad;En la torre del palacio del rey;En la puerta de la ciudad de Susán|Ester 7:10
2|¿Sobre cuántas provincias reinó Asuero, según Ester 1:1?|Ciento veinte y siete|Ciento veinte;Setenta y siete;Doscientas siete|Ester 1:1
2|¿Qué le dijo a Job su mujer, según Job 2:9?|Bendice a Dios, y muérete|Confía en Dios, y vivirás;Pide perdón, y sé sano;Huye de este lugar, Job|Job 2:9
2|Según Job 13:15, ¿qué dice Job que hará aunque Dios lo mate?|Esperar en él|Maldecirlo;Huir de él;Callar para siempre|Job 13:15
2|¿Qué le preguntó Dios a Job desde el torbellino sobre la tierra?|¿Dónde estabas cuando yo fundaba la tierra?|¿Quién te dio la vida y el aliento?;¿Por qué has dudado de mi justicia?;¿Dónde están tus hijos y tus siervos?|Job 38:4
2|Según Job 42:5, ¿qué dice Job que ahora ven sus ojos?|A Dios|La verdad;Su fin;Su restauración|Job 42:5
1|Según Salmos 14:1, ¿quién dijo en su corazón «No hay Dios»?|El necio|El rico;El impío;El rey|Salmos 14:1
1|En Salmos 22:1, ¿qué pregunta hace el salmista a Dios?|¿Por qué me has dejado?|¿Cuándo vendrás?;¿Dónde está tu justicia?;¿Hasta cuándo me olvidarás?|Salmos 22:1
0|Según Salmos 24:1, ¿de quién es la tierra y su plenitud?|De Jehová|Del rey David;De los hombres;De los ángeles|Salmos 24:1
1|¿Con qué compara el Salmo 42:1 el clamor del alma por Dios?|Con el ciervo que brama por las aguas|Con el águila que vuela hacia lo alto;Con el león que ruge en la selva;Con la paloma que busca su nido|Salmos 42:1
1|Según Salmos 55:6, ¿qué deseaba el salmista tener como de paloma?|Alas|Plumas;Un nido;Un canto|Salmos 55:6
1|Según Salmos 84:10, ¿qué es mejor que mil fuera de los atrios de Dios?|Un día en sus atrios|Un año de reposo;Un monte de oro;Un día de victoria|Salmos 84:10
2|Según Salmos 90:12, ¿qué pedimos que traigamos al corazón al contar nuestros días?|Sabiduría|Alegría;Paz;Fortaleza|Salmos 90:12
2|Según Salmos 110:1, ¿dónde dijo Jehová a su Señor que se sentara?|A su diestra|A su izquierda;En su trono de oro;Sobre el monte Sión|Salmos 110:1
1|Según Salmos 118:22, ¿en qué vino a ser convertida la piedra desechada?|En cabeza del ángulo|En el altar;En una columna;En la puerta del templo|Salmos 118:22
0|Según Salmos 121:2, ¿de dónde viene el socorro del salmista?|De Jehová, que hizo los cielos y la tierra|De los montes que rodean la ciudad;Del rey y de sus ejércitos;De sus amigos y de sus hermanos|Salmos 121:2
2|Según Salmos 127:1, ¿qué es en vano si Jehová no edifica la casa?|Que trabajen los que la edifican|Que la casa tenga puertas;Que se guarden los vecinos;Que se pida ayuda|Salmos 127:1
2|Según Salmos 139:14, ¿de qué dice el salmista que es formidable y maravilloso?|De sus obras|De sus leyes;De sus palabras;De sus siervos|Salmos 139:14
1|Según Proverbios 4:23, ¿qué debemos guardar sobre toda cosa guardada?|El corazón|La lengua;La casa;El camino|Proverbios 4:23
1|Según Proverbios 14:12, ¿en qué terminan los caminos que al hombre le parecen derechos?|En caminos de muerte|En caminos de paz;En un desierto;En una ciudad|Proverbios 14:12
1|Según Proverbios 17:22, ¿qué produce buena disposición?|El corazón alegre|La riqueza guardada;El descanso del cuerpo;El buen vino con pan|Proverbios 17:22
1|Según Proverbios 18:22, ¿qué halló el que halló esposa?|El bien|La paz;La riqueza;La sabiduría|Proverbios 18:22
1|Según Proverbios 27:1, ¿de qué no debemos jactarnos?|Del día de mañana|De nuestras riquezas;De nuestra fuerza;De nuestro nombre|Proverbios 27:1
2|Según Proverbios 28:13, ¿qué alcanza el que confiesa sus pecados y se aparta?|Misericordia|Riquezas;Honra;Larga vida|Proverbios 28:13
2|Según Proverbios 29:18, ¿qué pasa sin profecía?|El pueblo será disipado|El pueblo será bendecido;El rey se enriquecerá;El templo se llenará|Proverbios 29:18
2|Según Eclesiastés 4:12, ¿cómo es el cordón que no se rompe pronto?|De tres dobleces|De dos hilos;De siete nudos;De oro fino|Eclesiastés 4:12
1|Según Eclesiastés 7:1, ¿qué es mejor que el buen ungüento?|La buena fama|La riqueza;El silencio;La juventud|Eclesiastés 7:1
2|Según Cantares 8:7, ¿qué no podrán apagar las muchas aguas?|El amor|La luz;El fuego;La fe|Cantares 8:7
1|Según Isaías 9:2, ¿qué vio el pueblo que andaba en tinieblas?|Una gran luz|Un gran río;Una estrella;Un ángel|Isaías 9:2
1|Según Isaías 26:3, ¿en qué guarda Dios al que confía en él?|En completa paz|En un lugar seguro;En el templo;En la montaña|Isaías 26:3
1|Según Isaías 40:8, ¿qué permanece para siempre?|La palabra del Dios nuestro|La gloria del hombre mortal;La flor verde del campo;El reino del rey David|Isaías 40:8
1|Según Isaías 43:1, ¿qué dice Jehová a Jacob que no haga?|Temer|Llorar;Huir;Callar|Isaías 43:1
2|Según Isaías 49:15, aunque una madre se olvidara de su hijo, ¿qué dice Dios?|Que él no se olvidará de su pueblo|Que él también se olvidará de ellos;Que enviará otra madre a Sión;Que castigará a la madre olvidadiza|Isaías 49:15
2|Según Isaías 52:7, ¿qué son hermosos sobre los montes?|Los pies del que trae alegres nuevas|Los cedros altos del Líbano;Las nubes blancas del cielo;Las manos del sacerdote santo|Isaías 52:7
1|Según Isaías 55:1, ¿a quiénes invita el profeta a venir a las aguas?|A todos los sedientos|A todos los ricos del pueblo;A todos los sacerdotes del templo;A todos los guerreros del rey|Isaías 55:1
2|Según Isaías 64:8, ¿qué somos nosotros y qué es Jehová?|Nosotros lodo y él el que nos formó|Nosotros polvo y él el que nos sopló;Nosotros ovejas y él el pastor;Nosotros hijos y él el rey|Isaías 64:8
1|Según Isaías 2:4, ¿en qué volverán sus espadas?|En rejas de arado|En escudos de bronce;En azadones de hierro;En hoces de segar|Isaías 2:4
2|Según Isaías 38:5, ¿cuántos años añadió Jehová a los días de Ezechîas?|Quince|Diez;Veinte;Siete|Isaías 38:5
1|Según Jeremías 17:9, ¿cómo es el corazón más que todas las cosas?|Engañoso|Duro;Cansado;Ciego|Jeremías 17:9
1|Según Jeremías 29:13, ¿cuándo hallaremos a Dios?|Cuando lo busquemos de todo corazón|Cuando ayunemos cuarenta días;Cuando vayamos al templo;Cuando estemos en paz|Jeremías 29:13
1|Según Jeremías 33:3, ¿qué dice Jehová que hará cuando clamemos a él?|Responder y enseñar cosas grandes|Enviar fuego del cielo sobre ti;Darnos riquezas y honra;Cerrar las puertas de la ciudad|Jeremías 33:3
2|Según Jeremías 31:31, ¿qué haría Jehová con la casa de Jacob y la casa de Judá?|Un nuevo pacto|Un nuevo templo;Un nuevo rey;Una nueva ley de piedra|Jeremías 31:31
2|Según Jeremías 13:23, ¿qué no puede mudar el leopardo?|Sus manchas|Su velocidad;Su fuerza;Su camino|Jeremías 13:23
2|Según Jeremías 8:22, ¿qué pregunta el profeta que había en Galaad?|Bálsamo|Oro;Un templo;Un profeta|Jeremías 8:22
2|Según Jeremías 20:9, ¿cómo describe Jeremías la palabra de Jehová en su corazón?|Como un fuego ardiente metido en sus huesos|Como una luz que brilla en la oscuridad;Como una espada afilada de dos filos;Como un río de paz en el desierto|Jeremías 20:9
1|Según Ezequiel 18:20, ¿quién morirá?|El alma que pecare|Todo el pueblo;El hijo por el padre;El que no ofrezca sacrificios|Ezequiel 18:20
1|Según Ezequiel 37:4, ¿a qué debía profetizar Ezequiel?|A los huesos secos|A los montes de Israel;A los cuatro vientos;A los pastores|Ezequiel 37:4
2|Según Ezequiel 34:2, ¿contra quiénes debía profetizar Ezequiel?|Contra los pastores de Israel|Contra los sacerdotes;Contra los reyes de Babilonia;Contra los falsos profetas|Ezequiel 34:2
1|Según Daniel 1:8, ¿en qué propuso Daniel no contaminarse?|En la comida y el vino del rey|En los ídolos de Babilonia;En el día de reposo;En la ropa de los caldeos|Daniel 1:8
0|Según Daniel 3:17, ¿de qué dijeron los tres jóvenes que su Dios los podía librar?|Del horno de fuego ardiendo|Del foso de los leones;De la espada del rey;Del mar|Daniel 3:17
1|¿Quién hizo un gran banquete a mil de sus príncipes, según Daniel 5:1?|El rey Belsasar|El rey Nabucodonosor;El rey Darío;El rey Ciro|Daniel 5:1
2|¿Cómo era el vestido del Anciano de grande edad en Daniel 7:9?|Blanco como la nieve|Rojo como la sangre;Dorado como el sol;Azul como el cielo|Daniel 7:9
2|Según Daniel 12:3, ¿cómo resplandecerán los entendidos?|Como el resplandor del firmamento|Como el sol del mediodía;Como el oro del templo;Como un relámpago del cielo|Daniel 12:3
2|En Daniel 9:2, ¿qué miró atentamente Daniel en los libros?|El número de los años|Los nombres de los reyes;Las leyes de Moisés;Las genealogías|Daniel 9:2
1|¿Qué pidió Jonás a los marineros que hicieran con él para que se quietara la mar?|Que lo echaran a la mar|Que remaran más fuerte;Que oraran a su Dios;Que bajaran las velas|Jonás 1:12
2|Según Jonás 2:10, ¿qué mandó Jehová al pez?|Que vomitase a Jonás en tierra|Que llevase a Jonás a Nínive;Que se hundiese en el mar;Que protegiese el barco|Jonás 2:10
1|Según Jonás 3:10, ¿de qué se arrepintió Dios?|Del mal que había dicho que haría|De haber creado a Nínive;De haber enviado a Jonás;De haber enviado la tempestad|Jonás 3:10
2|Según Jonás 4:11, ¿cuántas personas había en Nínive que no sabían distinguir su mano derecha de su izquierda?|Más de ciento veinte mil|Más de mil personas;Más de diez mil personas;Más de ochenta mil personas|Jonás 4:11
1|Según Mateo 5:14, ¿qué no se puede esconder?|Una ciudad asentada sobre un monte|Una lámpara en el candelero;Una estrella;Un río|Mateo 5:14
2|Según Mateo 6:26, ¿qué dice Jesús que miremos, que no siembran ni siegan?|Las aves del cielo|Los lirios del campo;Los peces del mar;Las hormigas|Mateo 6:26
1|Según Mateo 11:28, ¿a quiénes invita Jesús a venir a él?|A los trabajados y cargados|A los ricos y poderosos;A los que no tienen pecado;A los sacerdotes|Mateo 11:28
0|Según Mateo 19:14, ¿qué dijo Jesús que dejaran venir a él?|Los niños|Los enfermos;Los extranjeros;Los ancianos|Mateo 19:14
2|Según Mateo 22:37, ¿con qué amarás al Señor, además del corazón y el alma?|Con toda tu mente|Con todas tus fuerzas;Con todos tus bienes;Con toda tu voluntad|Mateo 22:37
2|Según Mateo 28:6, ¿qué dijo el ángel junto al sepulcro?|No está aquí, porque ha resucitado|Id y decid a Pedro que viene;No temáis, vuestro Señor vive;Venid y ved su cuerpo|Mateo 28:6
1|Según Marcos 8:36, ¿qué no aprovecha al hombre?|Ganar todo el mundo y perder su alma|Perder todos sus bienes y riquezas;Vivir muchos años en la tierra;Tener muchos amigos y conocidos|Marcos 8:36
2|¿Qué dijo el padre del muchacho a Jesús, según Marcos 9:24?|Creo, ayuda mi incredulidad|Señor, ten misericordia de mí;Hijo de David, sálvanos;Si puedes, sana a mi hijo|Marcos 9:24
0|Según Marcos 16:15, ¿a quién debía predicarse el evangelio?|A toda criatura|A los judíos;A los príncipes;A los pobres|Marcos 16:15
2|Según Lucas 2:52, ¿en qué crecía Jesús?|En sabiduría, edad y gracia|En fuerza, estatura y valentía;En poder, riquezas y honra;En fama, ciencia y prudencia|Lucas 2:52
2|Según Lucas 5:4, ¿qué dijo Jesús a Simón que hiciera?|Tirar a alta mar y echar las redes|Volver a la orilla y descansar;Remendar las redes en el barco;Esperar hasta la noche para pescar|Lucas 5:4
2|¿A quién dijo Jesús «Mancebo, a ti digo, levántate»?|Al hijo de una viuda|A la hija de Jairo;A Lázaro;Al paralítico de Capernaum|Lucas 7:14
2|Según Lucas 9:62, ¿quién no es apto para el reino de Dios?|El que pone la mano al arado y mira atrás|El que deja su casa y su familia;El que no carga su cruz;El que no vende lo que tiene|Lucas 9:62
2|Según Lucas 14:28, ¿qué debe hacer primero el que quiere edificar una torre?|Contar los gastos|Pedir permiso al rey;Buscar piedras;Orar|Lucas 14:28
1|Según Lucas 19:10, ¿a qué vino el Hijo del hombre?|A buscar y salvar lo que se había perdido|A juzgar a las naciones de la tierra;A traer espada y no paz al mundo;A restaurar el reino a Israel|Lucas 19:10
1|Según Juan 4:24, ¿cómo deben adorar a Dios los que le adoran?|En espíritu y en verdad|Con sacrificios y ofrendas;En el templo de Jerusalem;De rodillas y en silencio|Juan 4:24
2|En Juan 6:9, ¿qué tenía el muchacho que estaba allí?|Cinco panes de cebada y dos pececillos|Siete panes y unos peces;Cinco panes de trigo y tres peces;Doce panes y un cordero|Juan 6:9
2|¿Qué dijo Jesús a los que querían apedrear a la mujer adúltera?|El que esté sin pecado, arroje la primera piedra|Que ella se arrepienta primero de todo;Apedreadla fuera de las puertas de la ciudad;Id y no pequéis más en adelante|Juan 8:7
2|Según Juan 10:10, ¿para qué viene el ladrón?|Para hurtar, matar y destruir|Para engañar y esclavizar;Para guardar el redil;Para vigilar la noche|Juan 10:10
0|¿Qué dijo Jesús a gran voz ante el sepulcro de Lázaro?|Lázaro, ven fuera|Lázaro, despierta;Lázaro, levántate y anda;Lázaro, sal de la tumba|Juan 11:43
2|Según Juan 15:5, ¿quién es la vid y quiénes los pámpanos?|Jesús es la vid y nosotros los pámpanos|Dios es la vid y Jesús el pámpano;Jesús es el labrador y nosotros la vid;Nosotros somos la vid y Dios el pámpano|Juan 15:5
2|¿Cómo se llamaba el siervo del pontífice a quien Pedro cortó la oreja derecha?|Malco|Caifás;Anás;Barrabás|Juan 18:10
2|Según Juan 20:29, ¿quiénes son bienaventurados?|Los que no vieron y creyeron|Los que ven milagros;Los que ayunan;Los que sirven al Señor|Juan 20:29
1|Según Hechos 1:8, ¿dónde serían testigos los discípulos, además de Jerusalem y Judea?|En Samaria y hasta lo último de la tierra|En Galilea y en la tierra de Egipto;En Roma y en toda Grecia;En Babilonia y en toda Asia|Hechos 1:8
1|¿Qué dijo Pedro al cojo de la puerta del templo?|Ni tengo plata ni oro; mas lo que tengo te doy|Levántate, que tu fe te ha sanado;Toma tu lecho y anda en paz ahora;Ve y lávate en el estanque de Siloé|Hechos 3:6
2|¿Qué dijo Esteban al morir, de rodillas y a gran voz?|Señor, no les imputes este pecado|Señor Jesús, recibe mi espíritu;Padre, perdónalos;Dios mío, ayúdame|Hechos 7:60
2|¿Qué cargo tenía el etíope que Felipe encontró en el camino?|Estaba puesto sobre todos los tesoros de la reina Candace|Era capitán del ejército de la reina;Era médico personal del rey de Etiopía;Era sacerdote de los dioses de Etiopía|Hechos 8:27
0|¿Qué centurión de la compañía Italiana vivía en Cesarea?|Cornelio|Julio;Claudio;Sergio|Hechos 10:1
1|¿A quién mató a cuchillo el rey Herodes, según Hechos 12:2?|A Jacobo, hermano de Juan|A Pedro, el pescador de Galilea;A Esteban, el diácono;A Pablo, el apóstol de los gentiles|Hechos 12:2
1|¿Qué otro nombre tenía Saulo, según Hechos 13:9?|Pablo|Bernabé;Silas;Bar-jesús|Hechos 13:9
2|Según Hechos 17:11, ¿por qué eran más nobles los de Berea?|Escudriñaban cada día las Escrituras|Daban más ofrendas al templo;Eran más ricos que los demás;Habían oído antes a Jesús|Hechos 17:11
2|Según Hechos 20:35, ¿qué dijo el Señor Jesús que es más bienaventurado?|Dar que recibir|Orar que ayunar;Enseñar que aprender;Callar que hablar|Hechos 20:35
1|Según Romanos 5:1, ¿qué tenemos para con Dios al ser justificados por la fe?|Paz|Gozo;Riquezas;Poder|Romanos 5:1
2|Según Romanos 8:31, ¿qué pregunta hace Pablo si Dios es por nosotros?|¿Quién contra nosotros?|¿Quién nos separará?;¿Quién nos condenará?;¿Quién nos librará?|Romanos 8:31
2|Según Romanos 12:18, ¿con quiénes debemos tener paz, si se puede?|Con todos los hombres|Con nuestros hermanos;Con los vecinos;Con los gobernantes|Romanos 12:18
2|Según Romanos 15:13, ¿cómo se llama el Dios que nos llena de todo gozo y paz?|El Dios de esperanza|El Dios de paz;El Dios de toda gracia;El Dios de los ejércitos|Romanos 15:13
2|Según 1 Corintios 3:6, ¿quién plantó y quién regó?|Pablo plantó y Apolos regó|Apolos plantó y Pablo regó;Pedro plantó y Pablo regó;Pablo plantó y Timoteo regó|1 Corintios 3:6
2|Según 1 Corintios 6:19, ¿de qué es templo nuestro cuerpo?|Del Espíritu Santo|De Cristo Jesús mismo;De la iglesia universal;De la ley de Moisés|1 Corintios 6:19
1|Según 1 Corintios 15:58, ¿cómo debemos estar?|Firmes y constantes|Alegres y ricos;Callados y quietos;Libres y solos|1 Corintios 15:58
2|Según 2 Corintios 1:3, ¿cómo se llama al Padre del Señor Jesucristo?|Padre de misericordias|Padre de las luces;Padre de gloria;Padre de los ejércitos|2 Corintios 1:3
2|Según 2 Corintios 3:17, ¿dónde hay libertad?|Donde está el Espíritu del Señor|Donde está la ley de Moisés;Donde hay riquezas y poder;Donde hay paz entre los hombres|2 Corintios 3:17
2|¿Cuántos azotes recibió Pablo de los judíos cinco veces, según 2 Corintios 11:24?|Cuarenta menos uno|Treinta;Cincuenta;Cuarenta y uno|2 Corintios 11:24
2|Según 2 Corintios 5:21, ¿qué hizo Dios con el que no conoció pecado?|Lo hizo pecado por nosotros|Lo exaltó;Lo ocultó;Lo juzgó por sus obras|2 Corintios 5:21
2|Según Gálatas 4:4, ¿qué hizo Dios al venir el cumplimiento del tiempo?|Envió a su Hijo|Envió un profeta;Envió un ángel;Envió fuego|Gálatas 4:4
1|Según Gálatas 5:1, ¿en qué debemos estar firmes?|En la libertad con que Cristo nos hizo libres|En la ley que dio Moisés al pueblo;En la tradición de los ancianos;En las obras que hacemos cada día|Gálatas 5:1
2|Según Gálatas 6:14, ¿en qué quiere gloriarse Pablo?|En la cruz de nuestro Señor Jesucristo|En sus visiones y revelaciones;En sus obras y trabajos;En su linaje de hebreo|Gálatas 6:14
2|Según Efesios 2:10, ¿de quién somos hechura?|De Dios|De la ley;Del tiempo;Del mundo|Efesios 2:10
1|Según Efesios 4:5, ¿cuántos bautismos hay?|Uno|Dos;Tres;Siete|Efesios 4:5
1|Según Efesios 6:14, ¿con qué debemos ceñir nuestros lomos?|Con la verdad|Con la fe;Con la justicia;Con la paz|Efesios 6:14
1|Según Filipenses 1:21, ¿qué es para Pablo el vivir?|Cristo|Ganancia;Servicio;Esperanza|Filipenses 1:21
2|Según Filipenses 3:14, ¿hacia qué prosigue Pablo?|Al blanco, al premio de la soberana vocación|A la meta final del cielo;A la tierra que Dios prometió;A la ciudad santa de Jerusalem|Filipenses 3:14
2|Según Filipenses 3:20, ¿dónde está nuestra vivienda?|En los cielos|En la tierra;En Jerusalem;En el reino de David|Filipenses 3:20
1|Según Filipenses 4:19, ¿cómo suplirá Dios todo lo que nos falta?|Conforme a sus riquezas en gloria|Conforme a nuestras buenas obras;Conforme a nuestro ahorro de dinero;Conforme a la ley de Moisés|Filipenses 4:19
1|¿Qué profesión tenía Lucas, según Colosenses 4:14?|Médico|Pescador;Escriba;Recaudador|Colosenses 4:14
2|Según Colosenses 3:16, ¿qué debe habitar en nosotros en abundancia?|La palabra de Cristo|El amor de Dios;La paz de Dios;La ley de Moisés|Colosenses 3:16
1|Según 1 Tesalonicenses 5:18, ¿qué debemos hacer en todo?|Dar gracias|Orar sin cesar;Callar y esperar;Ayunar y velar|1 Tesalonicenses 5:18
2|Según 1 Tesalonicenses 4:13, ¿cómo llama Pablo a los que mueren?|Los que duermen|Los que descansan;Los que parten;Los que se van|1 Tesalonicenses 4:13
2|Según 2 Tesalonicenses 1:7, ¿con quiénes se manifestará el Señor Jesús del cielo?|Con los ángeles de su potencia|Con sus apóstoles y discípulos;Con los santos del Antiguo Testamento;Con fuego y con trompetas|2 Tesalonicenses 1:7
2|Según 1 Timoteo 6:12, ¿qué debía pelear Timoteo?|La buena batalla de la fe|La batalla contra la carne;La carrera;La lucha contra los gentiles|1 Timoteo 6:12
2|Según 1 Timoteo 5:23, ¿qué le recomienda Pablo a Timoteo por causa del estómago?|Un poco de vino|Más pan;Hierbas amargas;Agua de la fuente|1 Timoteo 5:23
0|Según 1 Timoteo 1:15, ¿a qué vino Cristo Jesús al mundo?|A salvar a los pecadores|A juzgar a los malos;A fundar un reino;A enseñar la ley|1 Timoteo 1:15
2|¿Qué le pide Pablo a Timoteo que le traiga de Troas?|El capote y los libros|El manto y el báculo;Su carta y su espada;El pan y el vino|2 Timoteo 4:13
2|Según 2 Timoteo 3:12, ¿qué padecerán los que quieren vivir píamente en Cristo?|Persecución|Pobreza;Enfermedad;Soledad|2 Timoteo 3:12
2|Según 2 Timoteo 4:2, ¿qué debe hacer Timoteo a tiempo y fuera de tiempo?|Instar, predicando la palabra|Callar y esperar en silencio;Orar y ayunar cada día;Viajar y enseñar a los gentiles|2 Timoteo 4:2
2|Según Tito 1:12, ¿cómo llama uno de ellos, su propio profeta, a los cretenses?|Siempre mentirosos|Siempre rebeldes;Siempre pobres;Siempre guerreros|Tito 1:12
1|Según Tito 3:1, ¿a quiénes debían sujetarse los creyentes?|A los príncipes y potestades|A los ancianos solamente;A los sacerdotes;A los vecinos|Tito 3:1
2|Según Filemón 18, ¿qué le pide Pablo a Filemón si Onésimo le debía algo?|Ponerlo a su cuenta|Perdonarlo sin decirle;Venderlo como esclavo;Enviarlo de vuelta con azotes|Filemón 18
1|Según Hebreos 4:16, ¿hacia dónde debemos llegarnos confiadamente?|Al trono de la gracia|Al templo de Jerusalem;Al monte Sión del Señor;Al altar de los sacrificios|Hebreos 4:16
1|Según Hebreos 9:27, ¿qué está establecido a los hombres?|Morir una vez, y después el juicio|Vivir para siempre;Resucitar dos veces;Ser juzgados por los ángeles|Hebreos 9:27
2|Según Hebreos 10:25, ¿qué no debemos dejar?|Nuestra congregación|Nuestras ofrendas;Nuestras casas;Nuestra oración|Hebreos 10:25
2|Según Hebreos 11:3, ¿por medio de qué fueron compuestos los siglos?|Por la palabra de Dios|Por la sabiduría de los hombres;Por la luz;Por el tiempo|Hebreos 11:3
2|Según Hebreos 12:6, ¿a quién castiga el Señor?|Al que ama|Al que peca;Al que se rebela;Al que duda|Hebreos 12:6
2|Según Santiago 1:17, ¿cómo se llama a Dios, de quien desciende toda buena dádiva?|Padre de las luces|Padre de misericordias;Padre eterno;Padre de gloria|Santiago 1:17
1|Según Santiago 5:14, ¿a quiénes debe llamar el enfermo?|A los ancianos de la iglesia|A los apóstoles de Jerusalem;A los médicos de la ciudad;A los profetas del Señor|Santiago 5:14
2|Según 1 Pedro 1:24, ¿a qué se compara toda carne?|A la hierba|A la flor;Al polvo;A la nieve|1 Pedro 1:24
1|Según 1 Pedro 2:2, ¿qué deben desear los creyentes como niños recién nacidos?|La leche espiritual|El pan del cielo;El vino nuevo;La miel|1 Pedro 2:2
2|Según 1 Pedro 5:5, ¿de qué deben revestirse todos?|De humildad|De fortaleza;De oro;De sabiduría|1 Pedro 5:5
2|Según 2 Pedro 1:21, ¿cómo hablaron los santos hombres de Dios?|Siendo inspirados por el Espíritu Santo|Por voluntad humana y por deseo;Por sueños y por visiones;Por la ley de Moisés|2 Pedro 1:21
2|Según 2 Pedro 2:4, ¿qué hizo Dios con los ángeles que pecaron?|No los perdonó|Los restauró;Los envió a la tierra;Los hizo reyes|2 Pedro 2:4
1|Según 1 Juan 2:15, ¿qué no debemos amar?|Al mundo|A nuestros enemigos;A los hermanos;A los extraños|1 Juan 2:15
1|Según 1 Juan 3:16, ¿qué hemos conocido porque él puso su vida por nosotros?|El amor|La paz;La verdad;La esperanza|1 Juan 3:16
1|Según 1 Juan 5:4, ¿qué es la victoria que vence al mundo?|Nuestra fe|Nuestra fuerza;Nuestra sabiduría;Nuestra paciencia|1 Juan 5:4
2|Según 3 Juan 4, ¿cuál es el mayor gozo del autor?|Oír que sus hijos andan en la verdad|Ver crecer la iglesia en Éfeso;Recibir ofrendas de los santos;Volver pronto a Jerusalem|3 Juan 4
2|En 2 Juan 12, ¿por qué medios no quiso comunicar muchas cosas el autor?|Por papel y tinta|Por carta sellada;Por mensajero;Por profecía|2 Juan 12
2|Según Judas 21, ¿en qué debemos conservarnos?|En el amor de Dios|En la fe de los padres;En la ley;En la oración|Judas 21
2|Según Judas 14, ¿qué patriarca profetizó, séptimo desde Adam?|Enoc|Noé;Set;Matusalén|Judas 14
1|Según Apocalipsis 1:7, ¿cómo viene el Señor?|Con las nubes|En un carro de fuego;Sobre un caballo blanco;En silencio|Apocalipsis 1:7
2|Según Apocalipsis 5:12, ¿quién es digno de tomar el poder y riquezas y sabiduría?|El Cordero que fue inmolado|El León de la tribu de Judá;El Anciano de grande edad;El primer ángel del trono|Apocalipsis 5:12
2|Según Apocalipsis 7:9, ¿qué tenía en sus manos la gran compañía delante del trono?|Palmas|Arpas;Incensarios;Coronas|Apocalipsis 7:9
1|¿Qué nombre está escrito en el muslo del que cabalga el caballo blanco?|Rey de reyes y Señor de señores|El Verbo de Dios, el Fiel;El Fiel y Verdadero, el Santo;Alpha y Omega, principio y fin|Apocalipsis 19:16
2|Según Apocalipsis 21:1, ¿qué ya no es junto con el primer cielo y la primera tierra?|El mar|Los ríos;El desierto;Los montes|Apocalipsis 21:1
1|Según Apocalipsis 22:13, ¿cómo se llama a sí mismo el que habla?|Alpha y Omega|Rey de reyes;Hijo de David;Pastor de las ovejas|Apocalipsis 22:13
0|Según Génesis 1:27, ¿a imagen de quién creó Dios al hombre?|A imagen de Dios|A imagen de los ángeles;A imagen de la tierra;A imagen de los animales|Génesis 1:27
0|Según Éxodo 20:13, ¿qué manda el sexto mandamiento?|No matarás|No hurtarás;No codiciarás;No mentirás|Éxodo 20:13
0|Según Éxodo 20:12, ¿a quiénes debemos honrar?|A tu padre y a tu madre|A los reyes y a los sacerdotes;A los ancianos y a los profetas;A tus hermanos y amigos|Éxodo 20:12
0|Según Mateo 5:9, ¿a quiénes llama Jesús bienaventurados, porque serán llamados hijos de Dios?|A los pacificadores|A los ricos;A los guerreros;A los sabios|Mateo 5:9
0|¿Qué hizo Jesús a la cuarta vela de la noche, según Mateo 14:25?|Fue a ellos andando sobre la mar|Calmó la tempestad con su palabra;Multiplicó los panes y los peces;Oró solo en el monte|Mateo 14:25
0|Según Lucas 2:11, ¿qué nació hoy en la ciudad de David?|Un Salvador, que es Cristo el Señor|Un rey poderoso para Israel;Un gran profeta como Moisés;Un sumo sacerdote del templo|Lucas 2:11
0|¿Qué respondió Pablo al carcelero que preguntó qué debía hacer para ser salvo?|Cree en el Señor Jesucristo|Bautízate de inmediato;Cumple la ley;Ora tres veces al día|Hechos 16:31
1|Según Mateo 4:4, ¿con qué debe vivir el hombre, además del pan?|Con toda palabra que sale de la boca de Dios|Con el trabajo de sus propias manos;Con la ayuda constante de los ángeles;Con el ayuno de cuarenta días|Mateo 4:4
1|Según Lucas 10:27, ¿cómo debemos amar a nuestro prójimo?|Como a nosotros mismos|Más que a nosotros;Como a nuestros hijos;Como a Dios|Lucas 10:27
1|Según Juan 13:35, ¿en qué conocerán todos que somos discípulos de Jesús?|Si tenemos amor los unos con los otros|Si ayunamos cada semana del año;Si vamos siempre al templo;Si nunca cometemos pecado|Juan 13:35
1|Según Mateo 6:34, ¿de qué no debemos congojarnos?|Del día de mañana|Del vestido;Del pan;De los enemigos|Mateo 6:34
1|Según Salmos 100:3, ¿qué somos de Jehová?|Pueblo suyo y ovejas de su prado|Siervos de su casa y de su templo;Amigos de su reino y de su mesa;Hijos de su ira y de su juicio|Salmos 100:3
2|Según Romanos 3:10, ¿cuántos justos hay, según está escrito?|Ni aun uno|Solo unos pocos;Solo los sacerdotes;Solo los profetas|Romanos 3:10
1|Según Génesis 1:16, ¿qué hizo Dios además de las dos grandes lumbreras?|Las estrellas|Los planetas;Las nubes;Los cometas|Génesis 1:16
1|¿Qué hizo caer Jehová sobre Adán antes de sacarle una costilla?|Un sueño|Un rayo;Una lluvia;Una sombra|Génesis 2:21
1|¿Con qué vistió Dios a Adán y a Eva después de su pecado?|Con túnicas de pieles|Con hojas de higuera;Con lino fino;Con lana de ovejas|Génesis 3:21
1|¿Qué respondió Caín cuando Dios le preguntó por su hermano Abel?|¿Soy yo guarda de mi hermano?|No sé, se fue al campo hoy;Yo no lo he visto desde ayer;Está en el campo cuidando ovejas|Génesis 4:9
2|¿Cuántos años vivió Adán en total?|930|777;969;912|Génesis 5:5
1|¿De qué madera mandó Dios a Noé hacer el arca?|De madera de Gopher|De madera de cedro;De madera de ciprés;De madera de acacia|Génesis 6:14
1|¿Qué edificó Noé al salir del arca?|Un altar a Jehová|Una casa de piedra;Una ciudad fuerte;Una torre muy alta|Génesis 8:20
1|¿De qué ciudad salió Taré con su familia rumbo a Canaán?|Ur de los Caldeos|Nínive de los Asirios;Menfis de los Egipcios;Sidón de los Fenicios|Génesis 11:31
1|¿Qué le mandó Jehová a Abram cuando lo llamó?|Salir de su tierra y de su parentela|Construir un arca sobre el monte;Edificar un altar en cada ciudad;Cruzar el mar con todo su ganado|Génesis 12:1
2|¿Cuántos criados armó Abram para rescatar a Lot?|318|150;200;400|Génesis 14:14
1|Según Génesis 15:6, ¿qué hizo Abram para que Dios se lo contara por justicia?|Creyó a Jehová|Ofreció un sacrificio;Guardó la ley;Construyó un altar|Génesis 15:6
1|¿Cuántos varones se aparecieron a Abraham junto a su tienda?|Tres|Dos;Cuatro;Siete|Génesis 18:2
1|¿Qué respondió Abraham a Isaac cuando le preguntó por el cordero?|Dios se proveerá de cordero|Lo compraremos en el camino;El pastor lo traerá;Ya está en el altar|Génesis 22:8
1|¿Dónde sepultó Abraham a su esposa Sara?|En la cueva de Macpela|En la cueva de Adulam;En el valle de Hinom;En la peña de Horeb|Génesis 23:19
1|¿Qué llevaba Rebeca sobre su hombro cuando conoció al siervo de Abraham?|Un cántaro|Un cordero;Un cesto;Un manto|Génesis 24:15
1|¿Con cuál de las hijas de Labán se casó Jacob primero?|Con Lea|Con Raquel;Con Bilha;Con Zilpa|Génesis 29:23
2|¿Cuántos años en total sirvió Jacob a Labán por sus dos esposas?|14|7;10;20|Génesis 29:30
1|¿Qué quitó Faraón de su mano y puso en la mano de José?|Su anillo|Su corona;Su cetro;Su trono|Génesis 41:42
2|¿Cuántos años tenía José cuando se presentó delante de Faraón?|30|17;25;40|Génesis 41:46
1|¿Qué mandó José poner en el costal de su hermano Benjamín?|Su copa de plata|Un anillo de oro;Una bolsa de dinero;Una espada|Génesis 44:2
2|¿Cuántas personas de la casa de Jacob entraron en Egipto?|70|12;100;150|Génesis 46:27
2|Según Génesis 49:10, ¿de qué tribu no sería quitado el cetro?|Judá|Leví;José;Benjamín|Génesis 49:10
1|¿Qué significa el nombre Moisés, según Éxodo 2:10?|Sacado de las aguas|Hijo de la promesa;Amado de Dios;Príncipe de Egipto|Éxodo 2:10
1|¿Qué hizo Moisés con el egipcio que golpeaba a un hebreo?|Lo mató y lo escondió en la arena|Lo reprendió y lo mandó a casa;Lo ató y lo entregó a Faraón;Lo llevó a la cárcel de Egipto|Éxodo 2:12
1|¿En qué se convirtió la vara de Moisés al echarla en tierra?|En una culebra|En una paloma;En fuego;En una espada|Éxodo 4:3
2|¿Cómo quedó la mano de Moisés al sacarla de su seno?|Leprosa como la nieve|Quemada por el fuego;Fuerte como el hierro;Cubierta de sangre|Éxodo 4:6
1|¿Cuántos días duraron las densas tinieblas sobre Egipto?|Tres|Siete;Diez;Cuarenta|Éxodo 10:22
1|¿Qué se comía con la carne asada en la primera Pascua?|Panes sin levadura y hierbas amargas|Pan con miel y aceite de oliva;Frutas del campo y vino nuevo;Higos secos y dátiles con leche|Éxodo 12:8
0|¿Qué levantó Moisés sobre el mar para que se dividiera?|Su vara|Su manto;Su espada;Una bandera|Éxodo 14:16
2|¿A qué sabía el maná, según Éxodo 16:31?|A hojuelas con miel|A pan de cebada;A higos secos;A leche y dátiles|Éxodo 16:31
0|¿Qué salió de la peña que Moisés hirió en Horeb?|Agua|Maná;Fuego;Miel|Éxodo 17:6
0|¿Cuál es el primer mandamiento de la ley?|No tendrás dioses ajenos delante de mí|No tomarás en vano el nombre de Jehová;Honra a tu padre y a tu madre;No darás falso testimonio|Éxodo 20:3
2|¿De qué madera mandó Dios hacer el arca del testimonio?|De madera de Sittim|De cedro del Líbano;De ciprés;De olivo|Éxodo 25:10
2|¿Cómo estaba el rostro de Moisés cuando bajó del monte y lo vio Aarón?|Resplandeciente|Pálido;Cubierto de ceniza;Quemado por el sol|Éxodo 34:30
1|Según Levítico 19:32, ¿a quién debemos honrar levantándonos delante de él?|Al anciano|Al rey;Al sacerdote;Al juez|Levítico 19:32
1|¿Cuántos días se comían panes sin levadura en la solemnidad de los ázimos?|Siete|Tres;Doce;Cuarenta|Levítico 23:6
1|¿Cómo se llama la ofrenda que se quemaba entera sobre el altar?|Holocausto|Diezmo;Primicias;Libación|Levítico 1:9
2|Según Levítico 2:13, ¿con qué debía sazonarse toda ofrenda?|Con sal|Con miel;Con especias;Con vino|Levítico 2:13
2|¿Quién encabezó la rebelión contra Moisés junto con Datán y Abiram?|Coré|Balaam;Zimri;Hur|Números 16:1
2|¿Qué edad tenía Aarón cuando murió en el monte Hor?|123 años|100 años;120 años;127 años|Números 33:39
1|¿A quién vio el asna de Balaam en el camino con la espada desnuda?|Al ángel de Jehová|A un león;A un soldado moabita;A un profeta|Números 22:23
2|Según Números 11:5, ¿qué comida de Egipto recordaba el pueblo con nostalgia?|Pescado, melones, puerros, cebollas y ajos|Carne asada, pan de trigo, aceitunas y miel;Higos, dátiles, uvas y leche;Cordero, lentejas, pepinos y vino|Números 11:5
1|¿A quién tomó Moisés, por mandato de Jehová, para ser su sucesor?|A Josué hijo de Nun|A Caleb hijo de Jefone;A Eleazar hijo de Aarón;A Finees hijo de Eleazar|Números 27:18
2|¿Cuántas ciudades de refugio se señalaron entre las ciudades de los levitas?|Seis|Tres;Siete;Doce|Números 35:6
0|¿En qué escribió Dios las diez palabras de su pacto?|En dos tablas de piedra|En un rollo de cuero;En tablas de madera;En una pared del templo|Deuteronomio 4:13
1|Según Deuteronomio 8:18, ¿quién te da el poder para hacer las riquezas?|Jehová tu Dios|Tu propio trabajo;El rey;Tus padres|Deuteronomio 8:18
0|Según Deuteronomio 31:8, ¿quién va delante de ti y no te dejará ni te desamparará?|Jehová|Un ángel;Josué;Una nube|Deuteronomio 31:8
1|Según Josué 2:1, ¿cómo se llamaba la mujer de Jericó en cuya casa entraron los espías?|Rahab|Ester;Débora;Raquel|Josué 2:1
1|¿A qué ciudad subió Israel después de Jericó, por mandato de Jehová?|Hai|Siquem;Gabaón;Hebrón|Josué 8:1
2|¿Qué escondió Acán debajo de tierra en medio de su tienda?|Un manto babilónico, plata y oro|Un cofre con joyas y vestidos reales;Las armas y los escudos de los reyes;Los ídolos de Jericó y sus incensarios|Josué 7:21
2|¿Dónde enterraron los huesos de José, que habían traído de Egipto?|En Siquem|En Hebrón;En Betel;En Belén|Josué 24:32
2|¿Qué dijo Josué al pueblo que debía hacer antes de que Jehová hiciera maravillas?|Santificarse|Ayunar tres días;Lavar sus ropas;Ofrecer un cordero|Josué 3:5
2|¿Qué se hizo Aod para presentarse ante el rey Eglón, escondido bajo sus vestidos?|Un puñal de dos filos|Una honda;Una lanza corta;Una maza de hierro|Jueces 3:16
1|¿A quién envió a llamar Débora para dirigir al ejército de Israel?|A Barac|A Gedeón;A Sansón;A Jefté|Jueces 4:6
2|¿Qué hacía Gedeón cuando se le apareció el ángel de Jehová?|Sacudía el trigo en el lagar|Pastoreaba las ovejas de su padre;Araba el campo con doce yuntas;Cortaba leña para el altar|Jueces 6:11
2|¿A cuántos de sus hermanos mató Abimelec en una piedra?|70|12;40;10|Jueces 9:5
2|¿Qué palabra no podían pronunciar bien los de Efraín en los vados del Jordán?|Shiboleth|Hosanna;Maranata;Aleluya|Jueces 12:6
2|¿Cuántos años juzgó Sansón a Israel en días de los filisteos?|20|40;7;10|Jueces 15:20
1|Según Jueces 21:25, ¿qué hacía cada uno cuando no había rey en Israel?|Lo recto delante de sus ojos|Lo que mandaba el sacerdote;Lo que decía la ley;Lo que pedía el pueblo|Jueces 21:25
1|¿Cómo se llamaba la mujer del valle de Sorec de quien se enamoró Sansón?|Dalila|Rahab;Jezabel;Betsabé|Jueces 16:4
1|¿Cómo se llamaba el esposo de Noemí?|Elimelec|Booz;Obed;Mahalón|Rut 1:2
2|¿Dónde se acostó Rut en la era, siguiendo el consejo de Noemí?|A los pies de Booz|Junto a la puerta;Dentro de su tienda;Bajo un árbol|Rut 3:7
2|¿Cuántas medidas de cebada dio Booz a Rut?|Seis|Dos;Diez;Doce|Rut 3:15
1|En tiempos de Rut, ¿qué se quitaba uno para confirmar un negocio?|El zapato|El anillo;El manto;El cinto|Rut 4:7
1|¿Qué le pasó a la imagen de Dagón delante del arca de Jehová?|Cayó postrada en tierra|Se llenó de luz del cielo;Fue llevada a otro templo;Se quemó con fuego de Jehová|1 Samuel 5:3
2|¿Cuánto tiempo estuvo el arca de Jehová en la tierra de los filisteos?|Siete meses|Siete años;Cuarenta días;Tres meses|1 Samuel 6:1
1|¿Qué buscaba Saúl cuando conoció a Samuel?|Las asnas perdidas de su padre|Los bueyes perdidos de su padre;Las ovejas robadas de su tío;Un siervo huido de su casa|1 Samuel 9:3
1|¿Qué derramó Samuel sobre la cabeza de Saúl al ungirlo?|Aceite|Agua;Vino;Perfume de nardo|1 Samuel 10:1
1|¿Dónde murieron Saúl y sus tres hijos?|En el monte de Gilboa|En el valle de Sorec;En el monte de Carmelo;En la ciudad de Gat|1 Samuel 31:8
2|¿Cómo se llamaban los dos hijos de Elí, sacerdotes de Jehová en Silo?|Ofni y Finees|Nadab y Abiú;Joel y Abías;Eleazar e Itamar|1 Samuel 1:3
2|¿Cómo se llamaba el general del ejército de Saúl?|Abner|Joab;Amasa;Benaía|1 Samuel 14:50
1|¿Qué cantaban las mujeres de Israel sobre Saúl y David?|Saúl hirió sus miles, y David sus diez miles|David hirió sus miles, y Saúl sus diez miles;Saúl es el rey y David su pastor;Dios guarde a Saúl y a David|1 Samuel 18:7
1|¿Qué le cortó David a Saúl en la cueva, en vez de matarlo?|La orilla de su manto|Su espada;Un mechón de cabello;Su corona|1 Samuel 24:5
1|¿Qué hizo David al saber que Saúl y Jonatán habían muerto?|Rompió sus vestidos|Se coronó rey;Fue a la batalla;Tocó el arpa|2 Samuel 1:11
1|¿Qué ciudad tomó David a los jebuseos para hacerla su capital?|Jerusalén|Belén;Hebrón;Silo|2 Samuel 5:6
2|¿Cuánto tiempo reinó David en Hebrón sobre Judá?|Siete años y seis meses|Treinta y tres años;Cuarenta años;Tres años y medio|2 Samuel 5:5
2|¿Qué usó Joab para matar a Absalón, que seguía vivo colgado de un árbol?|Tres dardos|Una espada;Una piedra de honda;Una cuerda|2 Samuel 18:14
1|Según 2 Samuel 22:2, ¿qué es Jehová para David?|Su roca, su fortaleza y su libertador|Su pastor, su guía y su rey;Su sol, su luna y su estrella;Su juez, su consejero y su amigo|2 Samuel 22:2
2|¿Qué compró David a Arauna por cincuenta siclos de plata?|La era y los bueyes|Un campo y una viña;Un carro y caballos;Una cueva y un huerto|2 Samuel 24:24
2|¿Quién tomó el cuerno del aceite del tabernáculo para ungir a Salomón?|El sacerdote Sadoc|El profeta Natán;Abiatar;Benaía|1 Reyes 1:39
2|¿Cuántos años reinó Salomón en Jerusalén sobre todo Israel?|40|20;30;50|1 Reyes 11:42
1|¿Qué no escasearía en la casa de la viuda, según la palabra de Elías?|La harina y el aceite|El pan y el agua;La leña y la sal;El vino y los higos|1 Reyes 17:14
0|¿Qué cayó del cielo y consumió el holocausto de Elías?|Fuego de Jehová|Granizo;Maná;Una nube|1 Reyes 18:38
1|¿Quién amenazó con matar a Elías después de lo ocurrido en el Carmelo?|Jezabel|Acab;Ocozías;Atalía|1 Reyes 19:2
1|¿A quién mandó Dios a Elías ungir como profeta en su lugar?|A Eliseo|A Giezi;A Jonás;A Miqueas|1 Reyes 19:16
1|¿Qué echó Elías sobre Eliseo cuando lo encontró arando?|Su manto|Su vara;Su cinto;Su sandalia|1 Reyes 19:19
2|¿Qué pidió Eliseo a Elías antes de que fuera quitado de su lado?|Las dos partes de su espíritu|Un lugar junto a él en el cielo;Su carro de fuego y sus caballos;El don de sanar a los leprosos|2 Reyes 2:9
2|¿Qué pasó con el aceite de la viuda cuando ya no hubo más vasos?|Cesó|Se derramó;Se volvió agua;Se multiplicó más|2 Reyes 4:6
2|¿Cuántas veces estornudó el joven que Eliseo resucitó?|Siete|Tres;Doce;Una|2 Reyes 4:35
2|¿Qué le pasó a Giezi por pedir regalos a Naamán con mentiras?|Se le pegó la lepra de Naamán|Perdió la vista y quedó ciego;Se quedó mudo y sin habla;Murió en el camino de vuelta|2 Reyes 5:27
2|¿Quién mostró a los mensajeros de Babilonia todos sus tesoros?|Ezequías|Josías;Manasés;Acaz|2 Reyes 20:13
2|Según 1 Crónicas 29:14, ¿qué le daba David a Dios?|Lo recibido de su mano|Su corona;Los despojos de la guerra;Los frutos de su viña|1 Crónicas 29:14
1|¿Cómo trajeron David y los ancianos el arca del pacto desde casa de Obed-edom?|Con alegría|Con temor;En secreto;De noche|1 Crónicas 15:25
1|¿Qué descendió del cielo cuando Salomón acabó de orar al dedicar el templo?|Fuego|Una paloma;Maná;Un torbellino|2 Crónicas 7:1
2|¿Quién destruyó toda la simiente real de Judá cuando murió su hijo Ocozías?|Atalía|Jezabel;Vasti;Betsabé|2 Crónicas 22:10
1|¿Qué oficio tenía Esdras, diestro en la ley de Moisés?|Escriba|Pastor;Copero;Escudero|Esdras 7:6
1|¿Qué respondió todo el pueblo cuando Esdras bendijo a Jehová, el Dios grande?|¡Amén! ¡Amén!|¡Aleluya!;¡Hosanna!;¡Gloria a Dios!|Nehemías 8:6
2|¿Quiénes se burlaron de los que reedificaban el muro, diciendo «¿os rebeláis contra el rey?»|Sanbalat, Tobías y Gesem|Moab, Edom y Amón;Asuero, Amán y Hegai;Hanani, Eliasib y Meremot|Nehemías 2:19
1|¿Qué hizo Mardoqueo al saber lo que se había decretado contra los judíos?|Rasgó sus vestidos y se vistió de saco|Huyó de Susa con toda su familia;Se escondió en el palacio del rey;Mandó matar a Amán esa misma noche|Ester 4:1
1|¿Qué hizo el rey cuando Ester se presentó sin ser llamada?|Extendió hacia ella el cetro de oro|La mandó sacar del palacio con guardias;Se levantó enojado y salió de la sala;Ordenó que la llevaran a la prisión|Ester 5:2
2|¿Cómo honró el rey a Mardoqueo por medio de Amán?|Lo paseó a caballo con vestido real|Lo coronó rey de Persia delante de todos;Le dio la mitad del reino y su sello;Lo nombró capitán de toda la guardia real|Ester 6:11
2|Según Job 1:3, ¿cuántas ovejas tenía Job?|Siete mil|Mil;Tres mil;Diez mil|Job 1:3
2|¿Qué le respondió Job a su mujer cuando ella le dijo que maldijera a Dios?|Que también debemos recibir el mal|Que Dios lo había abandonado para siempre;Que se arrepentiría de sus pecados ocultos;Que se callara y orara con él|Job 2:10
2|¿Qué le dio cada amigo y familiar a Job al final de su prueba?|Una moneda y un zarcillo de oro|Un cordero y una túnica de lino;Una vasija de aceite y un pan;Un buey y un asno de su rebaño|Job 42:11
1|Según el Salmo 8:3, ¿qué contemplaba el salmista, obra de los dedos de Dios?|Los cielos, la luna y las estrellas|Los montes, los ríos y los mares;El sol, la tierra y los vientos;Los ángeles, las nubes y el rayo|Salmos 8:3
2|Según el Salmo 16:11, ¿qué hay con el rostro de Dios?|Hartura de alegrías|Abundancia de pan;Riquezas y honra;Paz sin fin|Salmos 16:11
1|Según el Salmo 23:6, ¿por cuánto tiempo morará el salmista en la casa de Jehová?|Por largos días|Solo una noche;Hasta la siguiente fiesta;Por tres años|Salmos 23:6
1|Según el Salmo 30:5, ¿qué vendrá a la mañana?|La alegría|La victoria;La lluvia;La paz|Salmos 30:5
1|Según el Salmo 33:6, ¿por medio de qué fueron hechos los cielos?|Por la palabra de Jehová|Por la mano de los ángeles;Por el poder del mar;Por la sabiduría de los sabios|Salmos 33:6
1|Según el Salmo 37:5, ¿qué debemos hacer con nuestro camino?|Encomendarlo a Jehová|Dejarlo al azar;Comprarlo con oro;Guardarlo en secreto|Salmos 37:5
1|Según el Salmo 68:5, ¿de quiénes es Dios padre y defensor?|De huérfanos y viudas|De reyes y príncipes;De sabios y escribas;De pastores y labradores|Salmos 68:5
2|Según el Salmo 73:25, ¿qué desea el salmista en la tierra fuera de Dios?|Nada|Riquezas;Sabiduría;Descanso|Salmos 73:25
2|Según el Salmo 84:11, ¿qué es Jehová Dios?|Sol y escudo|Roca y torre;Pastor y rey;Fuego y nube|Salmos 84:11
1|Según el Salmo 91:11, ¿qué mandará Dios acerca de ti?|A sus ángeles, que te guarden|A los profetas, que te enseñen;A los reyes, que te honren;A los sabios, que te aconsejen|Salmos 91:11
1|Según el Salmo 96:1, ¿qué debemos cantar a Jehová?|Canción nueva|Himno antiguo;Lamento triste;Cántico de guerra|Salmos 96:1
2|Según el Salmo 100:4, ¿con qué debemos entrar por las puertas de Jehová?|Con reconocimiento|Con sacrificios;Con ofrendas de oro;Con silencio|Salmos 100:4
1|Según el Salmo 103:1, ¿qué debe hacer el alma del salmista con Jehová?|Bendecirlo|Temerlo;Esconderse de él;Servirlo en silencio|Salmos 103:1
1|Según el Salmo 119:9, ¿cómo limpiará el joven su camino?|Guardando la palabra de Dios|Ofreciendo sacrificios cada día;Evitando las grandes ciudades;Orando en el templo de noche|Salmos 119:9
1|Según el Salmo 126:5, ¿con qué segarán los que sembraron con lágrimas?|Con regocijo|Con hambre;Con tristeza;Con temor|Salmos 126:5
2|Según el Salmo 127:3, ¿qué son los hijos para Jehová?|Una heredad|Una carga;Un castigo;Un siervo|Salmos 127:3
1|¿Qué hacían los desterrados junto a los ríos de Babilonia, según el Salmo 137:1?|Se sentaban y lloraban|Cantaban con alegría;Pescaban y comían;Construían una torre|Salmos 137:1
1|Según el Salmo 147:3, ¿a quiénes sana Dios y les liga sus heridas?|A los quebrantados de corazón|A los ricos y poderosos del reino;A los que no conocen a Dios;A los guerreros más fuertes|Salmos 147:3
2|¿Qué decían a David los que lo alegraron, según el Salmo 122:1?|A la casa de Jehová iremos|Habrá fiesta en Jerusalén;El rey ya viene de vuelta;Ya ha llegado la paz|Salmos 122:1
1|Según el Salmo 19:7, ¿cómo es la ley de Jehová?|Perfecta|Difícil;Secreta;Antigua|Salmos 19:7
1|Según el Salmo 1:2, ¿en qué medita el bienaventurado de día y de noche?|En la ley de Jehová|En los libros de los sabios;En las obras de sus manos;En las palabras de los reyes|Salmos 1:2
1|Según Proverbios 10:1, ¿a quién alegra el hijo sabio?|Al padre|A la madre;Al rey;Al maestro|Proverbios 10:1
2|Según Proverbios 11:1, ¿qué es abominación a Jehová?|El peso falso|La mano abierta;El pan duro;La balanza justa|Proverbios 11:1
1|Según Proverbios 16:9, ¿quién endereza los pasos del hombre?|Jehová|El rey;La ley;El sabio|Proverbios 16:9
1|Según Proverbios 16:24, ¿con qué se compara a los dichos suaves?|Con un panal de miel|Con una fuente de agua;Con un manto de lino;Con una lámpara|Proverbios 16:24
2|Según Proverbios 16:32, ¿quién es mejor que el fuerte?|El que tarda en airarse|El que habla con fuerza;El que corre más rápido;El que guarda mucho oro|Proverbios 16:32
1|Según Proverbios 18:24, ¿quién hay más unido que un hermano?|Un amigo|Un vecino;Un siervo;Un maestro|Proverbios 18:24
1|Según Proverbios 24:16, ¿cuántas veces cae el justo y se vuelve a levantar?|Siete|Tres;Doce;Setenta|Proverbios 24:16
2|Según Proverbios 25:21, ¿qué debes dar al que te aborrece si tiene hambre?|De comer pan|Una carta de paz;Un manto;Una moneda de plata|Proverbios 25:21
1|Según Proverbios 31:30, ¿qué mujer será alabada?|La que teme a Jehová|La que es más hermosa;La que tiene más riquezas;La que habla con elocuencia|Proverbios 31:30
2|Según Eclesiastés 3:11, ¿cómo hizo Dios todo en su tiempo?|Hermoso|Inútil;Rápido;Oculto|Eclesiastés 3:11
2|Según Eclesiastés 2:5, ¿qué se hizo el Predicador, plantando en ellos árboles de todos frutos?|Huertos y jardines|Torres y murallas;Barcos y puertos;Palacios de marfil|Eclesiastés 2:5
2|Según Cantares 2:12, ¿qué voz se oye en el país en el tiempo de la canción?|La de la tórtola|La del cuervo;La del águila;La del gallo|Cantares 2:12
2|Según Isaías 6:6, ¿qué tenía en su mano el serafín que voló hacia Isaías?|Un carbón encendido|Una espada de fuego;Una trompeta;Un rollo escrito|Isaías 6:6
2|Según Isaías 11:1, ¿de qué saldría una vara?|Del tronco de Isaí|De la raíz de Jacob;Del monte de Sión;De la casa de Aarón|Isaías 11:1
2|Según Isaías 25:8, ¿qué destruirá Dios para siempre?|A la muerte|Al mar;A los reyes;A Babilonia|Isaías 25:8
1|Según Isaías 35:5, ¿qué ojos serán abiertos?|Los de los ciegos|Los de los reyes;Los de los sabios;Los de los niños|Isaías 35:5
1|Según Isaías 40:11, ¿cómo apacentará Dios su rebaño?|Como pastor|Como juez;Como rey guerrero;Como labrador|Isaías 40:11
2|¿A quién llamó Dios «su ungido» por nombre en Isaías 45:1?|A Ciro|A Darío;A Nabucodonosor;A Artajerjes|Isaías 45:1
1|Según Isaías 53:3, ¿cómo era el Siervo de Jehová?|Varón de dolores|Rey de gloria;Príncipe de paz;Pastor de ovejas|Isaías 53:3
2|Según Isaías 61:1, ¿a quiénes fue enviado el ungido de Jehová a predicar buenas nuevas?|A los abatidos|A los reyes;A los sabios;A los ricos|Isaías 61:1
1|Según Isaías 1:3, ¿quién conoce a su dueño?|El buey|El caballo;El perro;La oveja|Isaías 1:3
1|¿Qué vio Jeremías en la visión de las dos cestas puestas delante del templo?|Higos buenos y higos malos|Pan fresco y pan duro;Uvas dulces y agrias;Dátiles y granadas|Jeremías 24:2
1|Según Jeremías 29:7, ¿qué debían procurar los desterrados para la ciudad adonde fueron llevados?|La paz|La guerra;La riqueza;La fama|Jeremías 29:7
2|Según Jeremías 31:15, ¿quién lamentaba por sus hijos en Ramá?|Raquel|Lea;Sara;Ana|Jeremías 31:15
2|¿Qué se negaron a beber los recabitas porque su padre Jonadab se lo mandó?|Vino|Agua;Leche;Aceite|Jeremías 35:6
2|Según Jeremías 1:9, ¿qué hizo Jehová con su mano cuando llamó a Jeremías?|Tocó su boca|Tocó sus ojos;Tocó sus oídos;Puso su mano en su cabeza|Jeremías 1:9
2|Según Jeremías 23:5, ¿a quién se le despertaría un renuevo justo?|A David|A Aarón;A Salomón;A Zorobabel|Jeremías 23:5
2|Según Lamentaciones 3:26, ¿qué es bueno hacer en la salud de Jehová?|Esperar callando|Hablar mucho;Correr rápido;Preguntar siempre|Lamentaciones 3:26
2|Según Lamentaciones 3:27, ¿qué es bueno para el hombre desde su mocedad?|Llevar el yugo|Ganar riquezas;Viajar lejos;Vivir sin trabajo|Lamentaciones 3:27
2|¿Cuántos animales o seres vivientes vio Ezequiel en su visión?|Cuatro|Dos;Seis;Doce|Ezequiel 1:5
2|¿Qué mandó Dios a Ezequiel dibujar sobre un adobe?|La ciudad de Jerusalén|El templo de Salomón;El arca del pacto;El río Quebar|Ezequiel 4:1
1|¿Qué apareció escribiendo en la pared del palacio del rey Belsasar?|Unos dedos de mano de hombre|Un ángel con una espada;Una nube de fuego;Un profeta anciano|Daniel 5:5
2|En el sueño de Daniel, ¿cuántas bestias grandes subían del mar?|Cuatro|Tres;Siete;Diez|Daniel 7:3
2|¿De cuántos codos de altura era la estatua de oro de Nabucodonosor?|60|30;100;120|Daniel 3:1
2|¿En qué tuvo entendimiento Daniel, según Daniel 1:17?|En toda visión y sueños|En las armas y la guerra;En la música y la poesía;En el comercio y las naves|Daniel 1:17
1|Según Daniel 2:21, ¿quién quita reyes y pone reyes?|Dios|El sumo sacerdote;El pueblo;Los magos|Daniel 2:21
1|¿Qué cargo dio Nabucodonosor a Daniel después de interpretar su sueño?|Gobernador de Babilonia|Sumo sacerdote del templo;Capitán de la guardia real;Copero mayor del rey|Daniel 2:48
2|Según Daniel 12:4, ¿qué debía hacer Daniel con las palabras y el libro hasta el tiempo del fin?|Cerrarlas y sellarlas|Predicarlas en el templo;Enterrarlas en el desierto;Quemarlas|Daniel 12:4
1|Según Oseas 8:7, ¿qué segarán los que sembraron viento?|Torbellino|Trigo;Fuego;Lluvia|Oseas 8:7
2|Según Oseas 11:4, ¿con qué cuerdas atrajo Dios a su pueblo?|Con cuerdas de amor|Con cuerdas de oro;Con cuerdas de fuego;Con cuerdas de lino|Oseas 11:4
2|¿Qué nombre puso Dios a la hija de Oseas, que significa que no habría más misericordia?|Lo-ruhama|Lo-ammi;Jezreel;Gomer|Oseas 1:6
1|Según Joel 2:12, ¿cómo pide Jehová que nos convirtamos a él?|Con todo el corazón|Con ofrendas y sacrificios;Con espadas y escudos;Con fiestas y cantos|Joel 2:12
2|Según Joel 3:14, ¿cómo se llama el valle donde se reunirán muchos pueblos?|El valle de la decisión|El valle de la sombra;El valle de los huesos;El valle de Elá|Joel 3:14
2|Según Amós 4:12, ¿para qué debía aparejarse Israel?|Para venir al encuentro de su Dios|Para salir a la guerra contra Asiria;Para volver a la tierra de Egipto;Para recoger la cosecha del año|Amós 4:12
2|Según Amós 5:4, ¿qué dijo Jehová a la casa de Israel?|Buscadme, y viviréis|Temedme, y venceréis;Servidme, y reinaréis;Oíd, y seréis ricos|Amós 5:4
1|Según Amós 3:7, ¿a quiénes revela Dios su secreto?|A sus siervos los profetas|A los reyes de la tierra;A los sacerdotes del templo;A los ancianos de la ciudad|Amós 3:7
2|Según Amós 9:11, ¿qué levantaría Jehová, que estaba caído?|El tabernáculo de David|El muro de Jericó;El templo de Salomón;El trono de Saúl|Amós 9:11
2|Según Abdías 4, ¿a qué ave se compara el que se encarama alto y pone su nido entre las estrellas?|Al águila|Al cuervo;A la paloma;Al buitre|Abdías 4
2|Según Abdías 21, ¿a qué monte subirán los salvadores para juzgar al monte de Esaú?|Al monte de Sión|Al monte Sinaí;Al monte Hermón;Al monte Carmelo|Abdías 21
1|¿Qué preparó Dios al amanecer para que se secara la calabacera de Jonás?|Un gusano|Un rayo;Una langosta;Una tormenta|Jonás 4:7
2|Según Jonás 1:9, ¿qué respondió Jonás a los marineros sobre quién era?|Hebreo soy, y temo a Jehová|Soy profeta de Baal;Soy marinero de Tarsis;Soy un rey fugitivo|Jonás 1:9
1|¿Qué hacía Jonás mientras la tempestad sacudía la nave?|Dormía|Remaba;Oraba;Cantaba|Jonás 1:5
2|Según Miqueas 7:18, ¿de qué es amador Jehová?|De misericordia|De sacrificios;De guerras;De riquezas|Miqueas 7:18
2|Según Nahúm 1:2, ¿qué clase de Dios es Jehová?|Celoso y vengador|Lento y olvidadizo;Cruel y sin justicia;Lejano y silencioso|Nahúm 1:2
2|Según Habacuc 3:19, ¿cómo pondrá Jehová los pies del profeta?|Como de ciervas|Como de águilas;Como de leones;Como de caballos|Habacuc 3:19
2|Según Habacuc 2:20, ¿dónde está Jehová, mientras toda la tierra calla?|En su santo templo|En el monte Carmelo;En la tienda de Moisés;En el valle de Josafat|Habacuc 2:20
2|Según Sofonías 1:7, ¿qué se debe hacer en la presencia del Señor Jehová?|Callar|Cantar;Danzar;Ofrecer sacrificios|Sofonías 1:7
2|Según Sofonías 3:9, ¿qué dará Dios a los pueblos para que invoquen su nombre?|Labio limpio|Corazón nuevo;Oído atento;Ojos abiertos|Sofonías 3:9
2|Según Hageo 1:5, ¿sobre qué dijo Jehová que debían pensar bien?|Sobre sus caminos|Sobre sus casas;Sobre sus campos;Sobre sus ofrendas|Hageo 1:5
1|Según Hageo 1:8, ¿qué debían traer del monte para reedificar la casa?|Madera|Piedras;Oro;Barro|Hageo 1:8
2|¿Con qué compara Jehová a Zorobabel en Hageo 2:23?|Con un anillo de sellar|Con una espada de fuego;Con un cetro de oro;Con una corona de plata|Hageo 2:23
2|Según Zacarías 14:4, ¿sobre qué monte se afirmarán los pies del Señor en aquel día?|El monte de las Olivas|El monte de Sión, en Jerusalén;El monte Carmelo, junto al mar;El monte Hermón, en el norte|Zacarías 14:4
1|Según Zacarías 8:5, ¿quiénes jugarán en las calles de la ciudad?|Muchachos y muchachas|Ancianos y ancianas;Pastores y ovejas;Soldados y guardias|Zacarías 8:5
2|Según Zacarías 3:1, ¿quién estaba a la mano derecha del gran sacerdote Josué para acusarlo?|Satán|El rey Darío;El profeta Hageo;Zorobabel|Zacarías 3:1
2|Según Zacarías 12:10, ¿a quién mirarán los habitantes de Jerusalén, y harán llanto sobre él?|A aquel a quien traspasaron|A un rey poderoso de Judá;A un ángel de fuego del cielo;Al profeta Elías el tisbita|Zacarías 12:10
2|Según Malaquías 3:6, ¿qué dice Jehová de sí mismo?|Que no se muda|Que se arrepiente;Que olvida;Que duerme|Malaquías 3:6
2|Según Malaquías 1:6, ¿a quiénes preguntó Jehová qué era de su honra y de su temor?|A los sacerdotes|A los reyes;A los levitas;A los profetas|Malaquías 1:6
0|¿Qué nombre mandó el ángel poner al hijo de María, porque salvaría a su pueblo de sus pecados?|Jesús|Juan;Elías;Miguel|Mateo 1:21
1|¿Qué significa Emmanuel, según Mateo 1:23?|Con nosotros Dios|Dios es fuerte;Rey de paz;Salvador del mundo|Mateo 1:23
1|¿Adónde mandó el ángel a José que huyera con el niño y su madre?|A Egipto|A Nazaret;A Babilonia;A Samaria|Mateo 2:13
1|¿Qué vio Jesús descender sobre él al ser bautizado?|El Espíritu de Dios como paloma|Una columna de fuego y humo;Una nube oscura con lluvia;Una estrella muy brillante|Mateo 3:16
0|Según Mateo 5:5, ¿quiénes recibirán la tierra por heredad?|Los mansos|Los ricos;Los fuertes;Los sabios|Mateo 5:5
1|Según Mateo 5:8, ¿quiénes verán a Dios?|Los de limpio corazón|Los que más ayunan;Los que nunca pecan;Los más ancianos|Mateo 5:8
0|Según Mateo 5:44, ¿qué dijo Jesús que debemos hacer con nuestros enemigos?|Amarlos|Evitarlos;Vencerlos;Ignorarlos|Mateo 5:44
1|¿Qué deben ver los hombres cuando alumbra nuestra luz, según Mateo 5:16?|Nuestras obras buenas|Nuestras riquezas;Nuestros templos;Nuestros sacrificios|Mateo 5:16
0|Según Mateo 6:20, ¿dónde debemos hacernos tesoros?|En el cielo|En el campo;En el templo;En el mar|Mateo 6:20
1|Según Mateo 6:24, ¿a quiénes no podemos servir a la vez?|A Dios y a Mammón (las riquezas)|A Dios y a los poderosos del mundo;A Dios y a los ídolos de piedra;A Dios y a la sabiduría humana|Mateo 6:24
1|Según Mateo 7:12, ¿cómo debemos tratar a los demás?|Como quisiéramos que nos traten|Como ellos nos tratan;Como manda la costumbre;Como merecen según su fama|Mateo 7:12
1|Según Mateo 7:13, ¿por qué puerta debemos entrar?|Por la puerta estrecha|Por la puerta ancha;Por la puerta de las ovejas;Por la puerta del templo|Mateo 7:13
1|Según Mateo 9:37, ¿cómo eran la mies y los obreros?|La mies mucha, los obreros pocos|La mies poca, los obreros muchos;La mies mucha, los obreros muchos;La mies poca, los obreros pocos|Mateo 9:37
2|Según Mateo 10:29, ¿cuántos pajarillos se venden por un cuarto?|Dos|Cinco;Siete;Diez|Mateo 10:29
1|¿Con qué señal comparó Jesús el tiempo que estaría en el corazón de la tierra?|Con Jonás en el vientre de la ballena|Con Moisés en el monte Sinaí;Con Noé dentro del arca;Con Daniel en el foso de los leones|Mateo 12:40
1|En la parábola del sembrador, ¿qué pasó con la semilla que cayó junto al camino?|Vinieron las aves y la comieron|Se secó por falta de agua;Fue ahogada por las espinas;Dio fruto al ciento por uno|Mateo 13:4
1|¿Qué hizo el hombre que halló una preciosa perla?|Vendió todo y la compró|La guardó para sus hijos;La regaló al rey;La cambió por un campo|Mateo 13:46
1|Según Mateo 16:16, ¿qué respondió Pedro cuando Jesús le preguntó quién era?|Tú eres el Cristo, el Hijo del Dios viviente|Tú eres Elías, el que había de venir antes del Mesías;Tú eres un gran profeta levantado de Galilea;Tú eres Juan el Bautista que ha resucitado|Mateo 16:16
1|Según Mateo 17:20, ¿qué podría hacer quien tuviera fe como un grano de mostaza?|Mover un monte|Secar el mar;Detener el sol;Apagar el fuego|Mateo 17:20
1|Según Mateo 18:20, ¿dónde está Jesús cuando dos o tres se congregan en su nombre?|En medio de ellos|En el cielo, lejos;En el templo;Junto a los ancianos|Mateo 18:20
2|En la parábola de los obreros de la viña, ¿cuánto acordó el señor con ellos por día?|Un denario|Una dracma;Una moneda de oro;Dos siclos|Mateo 20:2
1|¿Sobre qué animales se sentó Jesús al entrar en Jerusalén, según Mateo 21:7?|Sobre el asna y el pollino|Sobre un caballo blanco;Sobre un camello;Sobre un carro de guerra|Mateo 21:7
1|¿A quiénes echó fuera Jesús del templo, volcando sus mesas?|A los que vendían y compraban|A los sacerdotes y levitas;A los escribas y fariseos;A los guardias romanos|Mateo 21:12
1|¿Qué dijo Jesús que debíamos dar a César?|Lo que es de César|Todo nuestro dinero;El diezmo completo;Nuestra obediencia|Mateo 22:21
1|Según Mateo 24:35, ¿qué no pasará, aunque pasen el cielo y la tierra?|Sus palabras|Sus obras;Su templo;Su nombre|Mateo 24:35
1|En la parábola de los talentos, ¿qué hizo el siervo que recibió un solo talento?|Lo escondió en la tierra|Lo gastó en banquetes;Lo prestó a los cambistas;Lo regaló a los pobres|Mateo 25:25
2|Según Mateo 25:40, lo que hacemos a uno de sus hermanos pequeñitos, ¿a quién se lo hacemos?|A Jesús, el Rey|Al sumo sacerdote;A los ángeles;Al templo|Mateo 25:40
1|¿Qué oró Jesús en Getsemaní, según Mateo 26:39?|Que pasara de él aquel vaso|Que se cumpliera su deseo;Que los apóstoles no durmieran;Que Dios enviara fuego|Mateo 26:39
1|¿Qué hizo Pilato para mostrar que no era responsable de la muerte de Jesús?|Se lavó las manos|Rompió su manto;Liberó a Jesús;Escribió una carta al César|Mateo 27:24
1|Según Mateo 27:46, ¿qué exclamó Jesús con grande voz?|¿Por qué me has desamparado?|Hoy estarás conmigo en el paraíso;Mujer, he ahí a tu hijo;Padre, perdónalos, no saben lo que hacen|Mateo 27:46
1|¿Qué pasó con el velo del templo cuando Jesús murió?|Se rompió en dos|Se quemó por un rayo;Cayó al suelo;Se cubrió de sangre|Mateo 27:51
1|¿Quién removió la piedra del sepulcro de Jesús, según Mateo 28:2?|Un ángel del Señor|Los soldados romanos;José de Arimatea;Las mujeres|Mateo 28:2
1|Según Mateo 28:20, ¿hasta cuándo estará Jesús con nosotros?|Hasta el fin del mundo|Hasta su ascensión;Hasta el domingo;Hasta que pasen mil años|Mateo 28:20
0|¿Dónde bautizaba Juan, según Marcos 1:4?|En el desierto|En el templo;En el mar;En Jerusalén|Marcos 1:4
1|¿Cómo llegó el paralítico hasta Jesús, al no poder entrar por la multitud?|Lo bajaron por el techo|Lo llevaron en brazos;Rompieron la puerta;Esperaron toda la noche|Marcos 2:4
2|Según Marcos 2:27, ¿por causa de quién fue hecho el sábado?|Del hombre|De Dios;Del templo;De los sacerdotes|Marcos 2:27
0|¿De cuántos en cuántos envió Jesús a los doce?|De dos en dos|De tres en tres;De uno en uno;De seis en seis|Marcos 6:7
2|¿Qué palabra dijo Jesús al sordo, que significa «Sé abierto»?|Efata|Talita;Rabí;Abba|Marcos 7:34
1|Según Marcos 9:7, ¿qué dijo la voz desde la nube?|Este es mi Hijo amado: a él oíd|Aquí está mi siervo, obedecedle;Mi Hijo eres tú, hoy te he engendrado;He aquí el Cordero de Dios|Marcos 9:7
2|Según Marcos 10:45, ¿para qué vino el Hijo del hombre?|Para servir y dar su vida en rescate|Para juzgar y condenar al mundo;Para ser servido y honrado;Para reinar sobre las naciones|Marcos 10:45
2|¿Qué ungüento derramó la mujer sobre la cabeza de Jesús en Betania?|Nardo espique de mucho precio|Aceite de oliva de la huerta;Mirra y áloe en polvo;Incienso puro del templo|Marcos 14:3
2|¿Qué hizo el niño en el vientre de Elisabet cuando oyó el saludo de María?|Saltó|Pateó;Lloró;Se movió sin cesar|Lucas 1:41
1|¿Qué dijo María al comenzar su canto, según Lucas 1:46?|Engrandece mi alma al Señor|Mi corazón se alegra en Jehová;Bendito el Dios de Israel;Alabad al Señor, todos los pueblos|Lucas 1:46
0|¿Qué hacían los pastores en el campo la noche en que nació Jesús?|Guardaban su ganado|Dormían en sus casas;Pescaban en el mar;Sembraban trigo|Lucas 2:8
2|¿Cuántos días después hallaron a Jesús niño en el templo, entre los doctores?|Tres|Uno;Siete;Cuarenta|Lucas 2:46
1|Según Lucas 6:38, si damos, ¿cómo será lo que recibiremos?|Medida buena, apretada y rebosando|Una porción pequeña y medida con avaricia;Algo parecido a lo que dimos, sin más;Solo la mitad de lo que dimos|Lucas 6:38
1|¿Qué pidió uno de los discípulos a Jesús, según Lucas 11:1?|Que les enseñara a orar|Que les enseñara a predicar;Que les enseñara a sanar;Que les diera más fe|Lucas 11:1
2|Según Lucas 12:7, ¿qué tiene Dios contado de nosotros?|Los cabellos de la cabeza|Los pasos del camino;Los días de la vida;Las palabras dichas|Lucas 12:7
1|¿Qué perdió la mujer de la parábola y la buscó con diligencia encendiendo el candil?|Una dracma|Un anillo;Una oveja;Una perla|Lucas 15:8
1|¿Cómo se llamaba el mendigo lleno de llagas que estaba a la puerta del rico?|Lázaro|Bartimeo;Simeón;Nicodemo|Lucas 16:20
2|¿A qué se parecía el sudor de Jesús en agonía, según Lucas 22:44?|A grandes gotas de sangre|A gotas de lluvia en el huerto;A perlas de agua cristalina;A arroyos de aceite de oliva|Lucas 22:44
2|¿Qué hizo el Señor cuando Pedro lo negó por tercera vez?|Se volvió y lo miró|Lo llamó por su nombre;Lloró sobre Jerusalén;Lo reprendió en voz alta|Lucas 22:61
1|¿Qué dijo Jesús en la cruz acerca de los que lo crucificaban?|Padre, perdónalos, porque no saben lo que hacen|Padre, castígalos porque saben lo que hacen;Perdónalos, porque son del pueblo de Israel;Padre, envíales un ángel que los consuele|Lucas 23:34
1|Según Juan 1:12, ¿qué potestad dio Dios a los que lo recibieron?|La de ser hechos hijos de Dios|La de reinar en la tierra;La de sanar a los enfermos;La de entrar al templo|Juan 1:12
1|Según Juan 1:14, ¿qué fue hecho el Verbo?|Carne|Piedra;Fuego;Luz|Juan 1:14
2|¿Qué dijo Natanael al oír que Jesús era de Nazaret?|¿De Nazaret puede haber algo de bueno?|¿Quién es este Galileo que predica?;¿No es este el hijo del carpintero?;¿Es acaso un profeta de los antiguos?|Juan 1:46
1|Según Juan 3:14, ¿qué levantó Moisés en el desierto?|La serpiente|El arca;El becerro;La vara|Juan 3:14
1|Según Juan 6:68, ¿qué dijo Pedro que Jesús tenía?|Palabras de vida eterna|Poder para sanar;Autoridad sobre los demonios;Pan del cielo|Juan 6:68
1|¿En qué estanque mandó Jesús al ciego lavarse el lodo de los ojos?|En el estanque de Siloé|En el estanque de Betesda;En el río Jordán;En el mar de Galilea|Juan 9:7
0|Según Juan 10:27, ¿qué hacen las ovejas de Jesús?|Oyen su voz|Huyen de él;Se dispersan;Duermen en el redil|Juan 10:27
1|¿Qué dijo Jesús que es él, según Juan 11:25?|La resurrección y la vida|El camino y la verdad;El pan y el agua;La luz y la sal|Juan 11:25
1|¿Con qué limpió María los pies de Jesús después de ungirlos?|Con sus cabellos|Con un paño de lino;Con su manto;Con una toalla|Juan 12:3
0|¿Qué tomó la gente para recibir a Jesús cuando entró en Jerusalén?|Ramos de palmas|Mantos de colores;Ramas de olivo;Flores del campo|Juan 12:13
0|Según Juan 14:1, ¿qué dijo Jesús que no se turbe?|Vuestro corazón|Vuestra casa;Vuestro camino;Vuestra fe|Juan 14:1
0|Según Juan 14:2, ¿qué hay en la casa del Padre?|Muchas moradas|Muchos siervos;Muchas riquezas;Muchas puertas|Juan 14:2
0|Según Juan 14:27, ¿qué dijo Jesús que nos deja y nos da?|Su paz|Su espada;Su poder;Su corona|Juan 14:27
2|Según Juan 15:13, ¿qué amor es el mayor?|El de poner la vida por los amigos|El de dar riquezas a los pobres;El de perdonar siete veces;El de amar a la familia|Juan 15:13
2|Según Juan 16:33, ¿qué dijo Jesús que había hecho con el mundo?|Lo ha vencido|Lo ha juzgado;Lo ha creado de nuevo;Lo ha olvidado|Juan 16:33
1|¿De qué lado de la barca mandó Jesús echar la red después de la resurrección?|Del lado derecho|Del lado izquierdo;Detrás de la barca;En el centro del mar|Juan 21:6
1|¿Qué pasó cuando Jesús subió al cielo, según Hechos 1:9?|Una nube lo recibió|Un carro de fuego lo llevó;Los ángeles lo rodearon;El cielo se abrió con truenos|Hechos 1:9
2|¿Qué preguntaron los dos varones de vestiduras blancas a los discípulos que miraban al cielo?|¿Qué estáis mirando al cielo?|¿Por qué estáis tristes?;¿Adónde se fue vuestro Maestro?;¿Quién os ha dejado solos?|Hechos 1:11
1|¿Qué comenzaron a hacer los apóstoles al ser llenos del Espíritu Santo en Pentecostés?|Hablar en otras lenguas|Profetizar sobre Jerusalén;Cantar salmos;Sanar enfermos|Hechos 2:4
1|Según Hechos 2:38, ¿qué dijo Pedro que debían hacer?|Arrepentirse y bautizarse|Ayunar y orar cuarenta días;Ofrecer sacrificios en el templo;Guardar el sábado y los ayunos|Hechos 2:38
2|Según Hechos 2:42, ¿en qué perseveraban los creyentes, además de la comunión, el partimiento del pan y las oraciones?|En la doctrina de los apóstoles|En el ayuno de cada semana;En las fiestas del templo;En el trabajo en el campo|Hechos 2:42
0|Según Hechos 5:29, ¿a quién es menester obedecer antes que a los hombres?|A Dios|Al sumo sacerdote;Al rey;Al sanedrín|Hechos 5:29
1|¿Cómo era Esteban, según Hechos 6:5?|Varón lleno de fe y del Espíritu Santo|Valiente guerrero y gran capitán de Israel;Rico comerciante de Antioquía y Tarso;Sacerdote anciano del templo de Jerusalén|Hechos 6:5
1|¿Qué profeta leía en su carro el eunuco etíope?|Isaías|Jeremías;Daniel;Ezequiel|Hechos 8:30
2|¿Cómo se llamaba la calle donde estaba la casa de Judas, en que se hospedaba Saulo?|La Derecha|La Ancha;La Real;La del Mercado|Hechos 9:11
1|¿Qué vio Pedro descender del cielo en Jope?|Un gran lienzo|Una escalera de luz;Una espada de fuego;Un carro con caballos|Hechos 10:11
2|¿Cómo se llamaba la muchacha que salió a escuchar cuando Pedro tocó a la puerta del patio?|Rode|Dorcas;Lidia;Priscila|Hechos 12:13
2|¿En qué ciudad sanó Pablo a un cojo de nacimiento?|Listra|Filipos;Éfeso;Corinto|Hechos 14:8
2|¿A quién llamaban Júpiter los de Listra, y a Pablo Mercurio?|A Bernabé|A Timoteo;A Silas;A Marcos|Hechos 14:12
2|¿Qué visión tuvo Pablo de noche en Troas?|Un varón macedonio que pedía ayuda|Un ángel con una espada de fuego;Una luz muy brillante en el cielo;Un lienzo con muchos animales|Hechos 16:9
1|¿Qué oficio tenían Aquila, Priscila y Pablo?|Hacer tiendas|Pescar;Tejer lana;Fabricar vasos|Hechos 18:3
1|¿Qué gritaba la multitud en Éfeso?|¡Grande es Diana de los efesios!|¡Viva el César!;¡Grande es el Dios de Israel!;¡Fuera el extranjero!|Hechos 19:28
1|¿Quién fue el maestro de Pablo, a cuyos pies fue criado?|Gamaliel|Nicodemo;Caifás;Anás|Hechos 22:3
2|¿Qué rey dijo a Pablo: «Por poco me persuades a ser cristiano»?|Agripa|Herodes Antipas;Félix;Festo|Hechos 26:28
2|¿Cuántas personas iban en la nave en que naufragó Pablo?|276|120;200;300|Hechos 27:37
2|¿Cuánto tiempo quedó Pablo en su casa alquilada en Roma?|Dos años enteros|Seis meses en la cárcel;Tres años y medio;Siete años completos|Hechos 28:30
1|Según Romanos 1:16, ¿de qué dice Pablo que no se avergüenza?|Del evangelio|De la cruz;De la ley;De su pasado|Romanos 1:16
1|Según Romanos 5:3, ¿qué produce la tribulación?|Paciencia|Temor;Enojo;Cansancio|Romanos 5:3
2|Según Romanos 8:14, ¿quiénes son hijos de Dios?|Los guiados por el Espíritu de Dios|Los que guardan toda la ley de Moisés;Los nacidos en la tierra de Israel;Los que ayunan todas las semanas|Romanos 8:14
2|Según Romanos 10:15, ¿cómo son los pies de los que anuncian el evangelio de la paz?|Hermosos|Ligeros;Fuertes;Cansados|Romanos 10:15
1|Según Romanos 12:15, ¿qué debemos hacer con los que lloran?|Llorar con ellos|Consolarlos con regalos;Dejarlos solos;Enseñarles a callar|Romanos 12:15
2|Según Romanos 13:8, ¿qué cumple el que ama al prójimo?|La ley|El templo;El sábado;El diezmo|Romanos 13:8
2|¿Quién era Febe, recomendada por Pablo en Romanos 16:1?|Diaconisa de la iglesia en Cencreas|Anciana de la iglesia en Éfeso;Profetisa de Corinto;Maestra de Antioquía|Romanos 16:1
1|Según 1 Corintios 6:20, ¿cómo fuimos comprados?|Por precio|Con oro;Con plata;Por herencia|1 Corintios 6:20
1|Según 1 Corintios 9:24, de todos los que corren en el estadio, ¿cuántos llevan el premio?|Uno|Dos;Tres;Todos|1 Corintios 9:24
0|Según 1 Corintios 10:31, ¿para la gloria de quién debemos hacerlo todo?|De Dios|Del rey;Del pueblo;De la iglesia|1 Corintios 10:31
1|¿Qué dijo Jesús sobre el pan, según 1 Corintios 11:24?|Esto es mi cuerpo|Esto es mi sangre;Esto es mi pacto;Esto es mi pascua|1 Corintios 11:24
2|Según 1 Corintios 13:1, ¿en qué viene a ser quien habla lenguas y no tiene caridad?|En metal que resuena|En una luz brillante;En fuego del altar;En piedra de molino|1 Corintios 13:1
2|Según 1 Corintios 16:13, ¿cómo debemos portarnos?|Varonilmente|Con timidez;En silencio;Con prisa|1 Corintios 16:13
2|Según 2 Corintios 6:2, ¿cuándo es el día de salud?|Ahora|Mañana;El sábado;El año del jubileo|2 Corintios 6:2
2|Según 2 Corintios 8:9, ¿qué hizo Jesucristo por amor a nosotros, siendo rico?|Se hizo pobre|Se hizo rey;Se hizo sabio;Se hizo fuerte|2 Corintios 8:9
1|Según 2 Corintios 9:6, ¿cómo segará el que siembra escasamente?|Escasamente|Abundantemente;Al ciento por uno;Sin esfuerzo|2 Corintios 9:6
2|Según Gálatas 4:6, ¿qué clama el Espíritu del Hijo en nuestros corazones?|Abba, Padre|Santo, santo, santo;Hosanna al Hijo de David;Ven, Señor Jesús|Gálatas 4:6
2|Según Gálatas 5:16, ¿cómo debemos andar para no satisfacer la concupiscencia de la carne?|En el Espíritu|En la ley;En silencio;En la sabiduría|Gálatas 5:16
2|Según Efesios 1:3, ¿con qué nos bendijo Dios en lugares celestiales?|Con toda bendición espiritual|Con riquezas, honra y poder;Con larga vida y muchos hijos;Con paz, victoria y descanso|Efesios 1:3
0|Según Efesios 3:17, ¿quién habita por la fe en nuestros corazones?|Cristo|Un ángel;Moisés;Elías|Efesios 3:17
2|Según Efesios 6:2, ¿qué mandamiento es el primero con promesa?|Honra a tu padre y a tu madre|No matarás;No tendrás dioses ajenos;Santifica el sábado|Efesios 6:2
1|Según Efesios 6:4, ¿qué dice Pablo que no hagan los padres con sus hijos?|Provocarlos a ira|Corregirlos con amor;Enseñarles la ley;Darles trabajo|Efesios 6:4
2|Según Efesios 6:15, ¿con qué debemos tener calzados los pies?|Con el apresto del evangelio de paz|Con sandalias de justicia y verdad;Con zapatos de fe y esperanza;Con la coraza de la verdad divina|Efesios 6:15
2|Según Filipenses 1:6, ¿qué hará el que comenzó en nosotros la buena obra?|La perfeccionará|La destruirá;La olvidará;La dejará a medias|Filipenses 1:6
2|Según Filipenses 2:9, ¿qué le dio Dios a Jesús, además de ensalzarlo?|Un nombre sobre todo nombre|Un trono de oro y marfil;Un reino sin fin sobre Israel;Una corona de gloria eterna|Filipenses 2:9
2|Según Filipenses 4:11, ¿con qué aprendió Pablo a contentarse?|Con lo que tenía|Con la pobreza solamente;Con la riqueza;Con las cárceles|Filipenses 4:11
2|Según Colosenses 1:16, ¿por medio de quién fueron creadas todas las cosas?|Por Cristo|Por los ángeles;Por Moisés;Por Miguel|Colosenses 1:16
1|Según Colosenses 3:17, ¿en nombre de quién debemos hacerlo todo?|En el nombre del Señor Jesús|En el nombre del rey;En el nombre de la iglesia;En el nombre de Moisés|Colosenses 3:17
2|Según Colosenses 4:6, ¿con qué debe estar sazonada nuestra palabra?|Con sal|Con miel;Con aceite;Con especias|Colosenses 4:6
0|Según Colosenses 4:2, ¿en qué debemos perseverar?|En la oración|En el ayuno;En el trabajo;En el estudio|Colosenses 4:2
1|Según 1 Tesalonicenses 5:19, ¿qué no debemos apagar?|El Espíritu|La lámpara;El fuego del altar;La esperanza|1 Tesalonicenses 5:19
2|Según 1 Tesalonicenses 4:11, ¿con qué debemos obrar?|Con nuestras manos|Con nuestros pies;Con nuestros dones;Con nuestros siervos|1 Tesalonicenses 4:11
2|Según 2 Tesalonicenses 3:16, ¿qué nos dé siempre el Señor de paz?|Paz en toda manera|Riqueza en toda manera;Gozo en la prueba;Fuerza en el camino|2 Tesalonicenses 3:16
2|Según 1 Timoteo 4:8, ¿qué es provechosa para todo?|La piedad|El ejercicio corporal;La riqueza;El estudio|1 Timoteo 4:8
2|Según 1 Timoteo 2:1, ¿por quiénes se deben hacer rogativas, oraciones y peticiones?|Por todos los hombres|Por los reyes solamente;Por los sacerdotes;Por los enfermos|1 Timoteo 2:1
1|Según 2 Timoteo 2:3, ¿como qué debe sufrir trabajos Timoteo?|Como fiel soldado de Jesucristo|Como pastor del rebaño de Dios;Como labrador de campo ajeno;Como siervo de un rey poderoso|2 Timoteo 2:3
2|Según 2 Timoteo 2:22, ¿de qué debe huir el joven?|De los deseos juveniles|De las malas compañías;De las ciudades;De los ancianos|2 Timoteo 2:22
1|Según 2 Timoteo 3:15, ¿qué había sabido Timoteo desde la niñez?|Las Sagradas Escrituras|Las leyes de Roma;Los oficios del templo;Las lenguas del mundo|2 Timoteo 3:15
2|Según 2 Timoteo 4:6, ¿qué dice Pablo que está cercano?|El tiempo de su partida|El día de su regreso a Éfeso;El fin de la ley de Moisés;La llegada de Timoteo a Roma|2 Timoteo 4:6
2|Según Filemón 11, ¿cómo había sido Onésimo en otro tiempo para Filemón?|Inútil|Valiente;Rebelde;Fiel|Filemón 11
2|Según Tito 1:4, ¿cómo llama Pablo a Tito?|Verdadero hijo en la común fe|Primer obispo de la isla de Creta;Hermano de Bernabé de Chipre;Siervo de los gentiles de Roma|Tito 1:4
2|Según Hebreos 4:15, ¿cómo fue tentado Jesús, nuestro Pontífice?|En todo, pero sin pecado|Solo en el desierto;Solo en el huerto;De ninguna manera|Hebreos 4:15
2|Según Hebreos 6:19, ¿con qué compara el escritor la esperanza que tenemos?|Con un ancla del alma|Con una lámpara del alma;Con una roca del alma;Con un escudo del alma|Hebreos 6:19
0|Según Hebreos 11:7, ¿qué aparejó Noé por la fe?|El arca|La torre;El templo;El altar|Hebreos 11:7
2|Según Hebreos 11:8, ¿cómo salió Abraham al ser llamado?|Sin saber adónde iba|Con todo su ganado y riquezas;Con un mapa y guías;De noche y a escondidas|Hebreos 11:8
2|Según Hebreos 11:24, ¿qué rehusó Moisés ser llamado?|Hijo de la hija de Faraón|Rey de Egipto;Príncipe de los hebreos;Hermano de Aarón|Hebreos 11:24
2|Según Hebreos 11:31, ¿quién no pereció con los incrédulos por haber recibido en paz a los espías?|Rahab la ramera|Débora la profetisa;Ester la reina;Rut la moabita|Hebreos 11:31
1|Según Hebreos 12:14, ¿qué debemos seguir con todos?|La paz|La fama;La ley;La riqueza|Hebreos 12:14
1|Según Hebreos 13:2, ¿a quiénes hospedaron sin saberlo algunos?|A ángeles|A profetas;A reyes;A soldados|Hebreos 13:2
1|Según Santiago 1:27, ¿a quiénes debemos visitar en sus tribulaciones?|A los huérfanos y a las viudas|A los reyes y a los sacerdotes;A los ricos y a los sabios;A los viajeros y a los pastores|Santiago 1:27
0|Según Santiago 3:8, ¿qué no puede domar ningún hombre?|La lengua|La mano;El oído;El corazón|Santiago 3:8
1|Según Santiago 4:14, ¿a qué compara nuestra vida?|A un vapor|A una flor;A una sombra;A un río|Santiago 4:14
1|¿De quién dice Santiago 5:11 que hemos oído la paciencia?|De Job|De Abraham;De Moisés;De David|Santiago 5:11
2|Según Santiago 5:17, ¿cuánto tiempo no llovió sobre la tierra por la oración de Elías?|Tres años y seis meses|Cuarenta días y cuarenta noches;Siete años de sequía y hambre;Un año entero y tres meses|Santiago 5:17
2|Según Santiago 1:12, ¿qué recibirá el varón que sufre la tentación cuando fuere probado?|La corona de vida|La corona de gloria;Un manto blanco;Un nombre nuevo|Santiago 1:12
0|Según 1 Pedro 1:16, ¿qué debemos ser, porque Dios es santo?|Santos|Sabios;Fuertes;Justos|1 Pedro 1:16
2|Según 1 Pedro 2:17, ¿a quién debemos honrar y a quién temer?|Honrar a todos y temer a Dios|Honrar al rey y temer al pueblo;Honrar a los ángeles y temer al diablo;Honrar a los ancianos y temer a la ley|1 Pedro 2:17
2|¿Cómo llama 2 Pedro 2:5 a Noé?|Pregonero de justicia|Constructor de justicia;Padre de las naciones;Siervo de Jehová|2 Pedro 2:5
2|Según 2 Pedro 3:10, ¿cómo vendrá el día del Señor?|Como ladrón en la noche|Como un fuego en el desierto;Como un rey en su carro;Como un ángel con trompeta|2 Pedro 3:10
1|Según 1 Juan 1:7, ¿de qué nos limpia la sangre de Jesucristo?|De todo pecado|De la ley;De las obras muertas;De la culpa de otros|1 Juan 1:7
2|Según 1 Juan 3:18, ¿cómo debemos amar?|De obra y en verdad|De palabra y de lengua;Con ofrendas y diezmos;Solo con el pensamiento|1 Juan 3:18
1|Según 1 Juan 4:20, ¿cómo es llamado el que dice amar a Dios y aborrece a su hermano?|Mentiroso|Engañado;Necio;Hipócrita|1 Juan 4:20
2|Según Judas 20, ¿sobre qué debemos edificarnos?|Sobre nuestra santísima fe|Sobre la ley de Moisés;Sobre la roca de Sión;Sobre las obras de la carne|Judas 20
2|Según Apocalipsis 1:3, ¿quién es bienaventurado?|El que lee y los que oyen esta profecía|El que da su vida por Cristo en la persecución;El que guarda el sábado y las fiestas del Señor;El que no tiene riquezas ni posesiones|Apocalipsis 1:3
2|Según Apocalipsis 2:7, ¿qué dará Jesús a comer al que venciere?|Del árbol de la vida|Del pan de los ángeles;Del pan de la presencia;De la mesa del rey|Apocalipsis 2:7
2|Según Apocalipsis 2:17, ¿qué dará Jesús al que venciere, con un nombre nuevo escrito?|Una piedrecita blanca|Un manto blanco;Una corona de oro;Una vara de hierro|Apocalipsis 2:17
2|Según Apocalipsis 3:8, ¿qué puso Jesús delante de la iglesia, que ninguno puede cerrar?|Una puerta abierta|Un camino ancho;Un muro de fuego;Un libro sellado|Apocalipsis 3:8
0|¿Qué decían día y noche los cuatro animales delante del trono?|Santo, santo, santo|Aleluya, aleluya, aleluya;Gloria, gloria, gloria;Amén, amén, amén|Apocalipsis 4:8
2|¿Cómo estaba el Cordero que vio Juan en medio del trono?|Como inmolado|Como un león;Dormido;Cubierto de oro|Apocalipsis 5:6
2|¿Cómo sabía en la boca el librito que Juan comió?|Dulce como la miel|Amargo como la hiel;Salado como el mar;Agrio como el vinagre|Apocalipsis 10:10
2|¿Cómo se llama a la serpiente antigua que engaña a todo el mundo, según Apocalipsis 12:9?|Diablo y Satanás|Behemot y Leviatán;Moloc y Baal;Amalec y Edom|Apocalipsis 12:9
2|Según Apocalipsis 13:18, ¿cuál es el número de la bestia?|666|660;777;333|Apocalipsis 13:18
2|Según Apocalipsis 20:2, ¿por cuántos años fue atado el dragón?|Mil|Siete;Cien;Mil doscientos sesenta|Apocalipsis 20:2
1|¿Qué mostró el ángel a Juan que salía del trono de Dios y del Cordero?|Un río limpio de agua de vida|Un árbol de frutos de oro;Una nube de fuego y humo;Un libro sellado con siete sellos|Apocalipsis 22:1
1|¿Qué dijo Jesús al final de Apocalipsis, según Apocalipsis 22:20?|Ciertamente vengo en breve|Ya no vendré más;Id y predicad a todos;Estad en paz con todos|Apocalipsis 22:20
1|Según 2 Juan 7, ¿qué no confiesan los engañadores que han salido por el mundo?|Que Jesucristo ha venido en carne|Que Jesucristo resucitó al tercer día;Que Jesucristo es hijo de David;Que Jesucristo volverá en gloria|2 Juan 7
2|Según 2 Juan 11, ¿en qué participa el que dice «¡Bienvenido!» a quien no trae la doctrina de Cristo?|En sus malas obras|En su condenación;En su ignorancia;En su soledad|2 Juan 11
1|En 2 Juan 12, ¿qué esperaba hacer el autor para que su gozo fuera cumplido?|Ir a ellos y hablarles en persona|Enviarles otra carta más larga;Mandarles a un mensajero;Reunirlos a todos en un solo lugar|2 Juan 12
1|Según 2 Juan 13, ¿quiénes saludan a la señora elegida?|Los hijos de su hermana, la elegida|Los ancianos de la iglesia;Los apóstoles de Jerusalén;Los hijos de Gayo|2 Juan 13
2|Según 2 Juan 5, ¿qué mandamiento, que no es nuevo, ruega el autor que se cumpla?|Que nos amemos unos a otros|Que guardemos el día de reposo;Que honremos a padre y madre;Que oremos sin cesar|2 Juan 5
2|Según 2 Juan 3, ¿qué sean con nosotros, de Dios Padre y del Señor Jesucristo?|Gracia, misericordia y paz|Fe, esperanza y amor;Gracia, gozo y paz;Luz, vida y verdad|2 Juan 3
1|Según 2 Juan 4, ¿cómo halló el autor a algunos de los hijos de la señora?|Andando en la verdad|Orando en el templo;Sirviendo a los pobres;Predicando en las calles|2 Juan 4
2|Según 2 Juan 9, ¿quién tiene al Padre y al Hijo?|El que persevera en la doctrina de Cristo|El que guarda el día de reposo;El que da el diezmo fielmente;El que lee la ley cada día|2 Juan 9
0|Según 3 Juan 11, «no imites lo malo, sino...»|Lo bueno|Lo nuevo;Lo antiguo;Lo fácil|3 Juan 11
2|Según 3 Juan 5, ¿cómo se conducía Gayo al prestar servicio a los hermanos, aun a los desconocidos?|Fielmente|Con temor;A regañadientes;Con ligereza|3 Juan 5
2|Según 3 Juan 7, ¿de quiénes no aceptaban nada los que salieron por amor del Nombre?|De los gentiles|De los fariseos;De los romanos;De los ancianos|3 Juan 7
2|Según 3 Juan 8, ¿para qué debemos acoger a los que salen a predicar?|Para ser colaboradores con la verdad|Para ser contados entre los santos;Para recibir honra de los hombres;Para librarnos de la persecución|3 Juan 8
2|Según 3 Juan 10, ¿qué hacía Diótrefes con los que querían recibir a los hermanos?|Se lo prohibía y los expulsaba de la iglesia|Los felicitaba y los acompañaba;Los enviaba a Jerusalén;Los ponía a prueba durante un año|3 Juan 10
2|Según 3 Juan 13, ¿con qué no quería el autor escribirle muchas cosas a Gayo?|Con tinta y pluma|Con pergamino y sello;Con piedra y cincel;Con barro y cañas|3 Juan 13
2|Según 3 Juan 11, ¿quién no ha visto a Dios?|El que hace lo malo|El que duda;El que no lee la ley;El que no ora|3 Juan 11
2|¿Cuántos versículos tiene la tercera carta de Juan en la Reina-Valera?|14|10;13;15|3 Juan 1
1|Según Filemón 1, ¿cómo se presenta Pablo en esta carta?|Prisionero de Jesucristo|Apóstol por voluntad de Dios;Siervo de Jesucristo;Fariseo de fariseos|Filemón 1
1|¿Qué hermano acompaña a Pablo en el saludo de la carta a Filemón?|Timoteo|Silas;Bernabé;Tito|Filemón 1
2|Según Filemón 2, ¿dónde se reunía la iglesia que Pablo saluda?|En la casa de Filemón|En la sinagoga del pueblo;En la casa de Arquipo;A orillas del río|Filemón 2
2|Según Filemón 10, ¿dónde dice Pablo que engendró a Onésimo?|En sus prisiones|En la casa de Filemón;En el camino a Damasco;En la escuela de Tirano|Filemón 10
2|Según Filemón 19, ¿qué promete Pablo, escribiéndolo de su propia mano?|Pagar lo que Onésimo debiera|Ir personalmente a verlo;Dejar libres a todos los esclavos;Enviar a Timoteo en su lugar|Filemón 19
1|Según Filemón 22, ¿qué le pide Pablo a Filemón que le prepare?|Alojamiento|Un barco;Una carta de recomendación;Dinero para el viaje|Filemón 22
2|¿Cuál de estos colaboradores de Pablo manda saludos en Filemón 24?|Lucas|Silas;Bernabé;Apolos|Filemón 24
1|Según Filemón 17, ¿cómo pide Pablo que Filemón reciba a Onésimo?|Como a Pablo mismo|Como a un siervo;Como a un extraño;Como a un juez|Filemón 17
2|Judas 11 menciona el camino de Caín, el error de Balaam y la contradicción de...|Coré|Acán;Absalón;Jezabel|Judas 11
1|Según Judas 7, ¿qué ciudades fueron puestas por ejemplo, sufriendo el castigo del fuego eterno?|Sodoma y Gomorra|Nínive y Babilonia;Jericó y Hai;Tiro y Sidón|Judas 7
1|Según Judas 12, los falsos maestros son «nubes sin...»|Agua|Viento;Trueno;Sombra|Judas 12
1|Según Judas 2, ¿qué les sea multiplicado a los llamados?|Misericordia, paz y amor|Fe, esperanza y amor;Gracia, paz y gozo;Sabiduría, poder y gloria|Judas 2
2|Según Judas 23, ¿qué debemos hacer con algunos, arrebatándolos del fuego?|Salvarlos|Aislarlos;Reprenderlos en público;Ignorarlos|Judas 23
1|Según Judas 20, ¿cómo debemos orar?|En el Espíritu Santo|De rodillas y en voz alta;Con ayuno y cilicio;Solo en el templo|Judas 20
2|Según Judas 9, ¿sobre qué disputaba el arcángel Miguel con el diablo?|Sobre el cuerpo de Moisés|Sobre el arca del pacto;Sobre la ciudad de Jerusalén;Sobre el trono de David|Judas 9
2|Según Judas 9, ¿qué dijo el arcángel Miguel al diablo?|El Señor te reprenda|Apártate de mí;Dios te juzgue;Vete de aquí|Judas 9
2|¿Quiénes envían la segunda carta a los tesalonicenses, según su saludo?|Pablo, Silvano y Timoteo|Pablo, Bernabé y Marcos;Pablo, Tito y Lucas;Pablo, Apolos y Aquila|2 Tesalonicenses 1:1
2|Según 2 Tesalonicenses 2:3, ¿cómo se llama el que debe manifestarse antes del día del Señor?|El hombre de pecado, el hijo de perdición|El falso profeta;La bestia que sube del mar;El príncipe de este mundo|2 Tesalonicenses 2:3
1|Según 2 Tesalonicenses 2:15, ¿qué debían retener los tesalonicenses?|La doctrina que habían aprendido|Los diezmos del templo;Las costumbres de los ancianos;Los bienes de la iglesia|2 Tesalonicenses 2:15
2|Según 2 Tesalonicenses 3:6, ¿de quién debían apartarse los hermanos?|De todo hermano que anda desordenadamente|De todo el que no es judío;De los que oran en voz alta;De los ricos de la ciudad|2 Tesalonicenses 3:6
2|Según 2 Tesalonicenses 3:11, ¿en qué se entrometían los que no trabajaban?|En lo ajeno|En lo sagrado;En el templo;En la política|2 Tesalonicenses 3:11
1|Según 2 Tesalonicenses 3:17, ¿cómo escribía Pablo la salutación, que era su señal en todas sus cartas?|Con su propia mano|Con un sello de cera;Con el nombre de Timoteo;Con una cruz|2 Tesalonicenses 3:17
1|Según 2 Tesalonicenses 2:13, ¿para qué dice Pablo que Dios los escogió desde el principio?|Para salvación|Para riquezas;Para reinar en la tierra;Para dirigir la iglesia|2 Tesalonicenses 2:13
2|Según 2 Tesalonicenses 2:4, ¿dónde se sienta el hombre de pecado, haciéndose pasar por Dios?|En el templo de Dios|En el monte de los Olivos;En la plaza de Roma;En el trono de César|2 Tesalonicenses 2:4
2|Según Tito 3:12, ¿dónde había determinado Pablo pasar el invierno?|En Nicópolis|En Éfeso;En Corinto;En Roma|Tito 3:12
2|Según Tito 3:12, ¿a quién enviaría Pablo a Tito, junto con Artemas?|A Tíquico|A Timoteo;A Epafrodito;A Onésimo|Tito 3:12
2|Según Tito 3:13, ¿a quiénes debía encaminar Tito con solicitud, para que nada les faltara?|A Zenas, intérprete de la ley, y a Apolos|A Silas y Timoteo;A Aquila y Priscila;A Marcos y Bernabé|Tito 3:13
2|Según Tito 2:14, ¿para qué se dio Cristo a sí mismo por nosotros?|Para redimirnos de toda iniquidad|Para ser rey de Israel;Para derrotar a Roma;Para fundar una nueva ley|Tito 2:14
2|Según Tito 3:9, ¿qué debía evitar Tito?|Las cuestiones necias y las genealogías|Las fiestas de los judíos;Las reuniones en casas;Los viajes largos|Tito 3:9
2|Según Tito 3:10, ¿qué hacer con el hombre que causa divisiones, después de una y otra amonestación?|Desecharlo|Perdonarlo siempre;Castigarlo con azotes;Entregarlo a los magistrados|Tito 3:10
1|Según Tito 2:1, ¿qué debía hablar Tito?|Lo que está de acuerdo con la sana doctrina|Solo lo que agrada a todos;Lo que dice la gente del pueblo;Solo palabras de ánimo|Tito 2:1
2|Según Tito 3:5, ¿por medio de qué nos salvó Dios, además de por su misericordia?|Por el lavamiento de la regeneración|Por el sacrificio de animales;Por la circuncisión;Por la fuerza de la ley|Tito 3:5
1|Según Tito 1:1, ¿cómo se presenta Pablo?|Siervo de Dios y apóstol de Jesucristo|Prisionero del Señor;Pastor de Éfeso;Maestro de los gentiles|Tito 1:1
1|Según 1 Tesalonicenses 4:17, ¿dónde recibiremos al Señor, arrebatados en las nubes?|En el aire|En el monte de los Olivos;En Jerusalén;En el mar|1 Tesalonicenses 4:17
2|Según 1 Tesalonicenses 5:8, ¿con qué debemos vestirnos como coraza?|Con fe y amor|Con justicia y verdad;Con paz y mansedumbre;Con oración y ayuno|1 Tesalonicenses 5:8
2|Según 1 Tesalonicenses 5:8, ¿qué es el yelmo que debemos llevar?|La esperanza de salvación|La palabra de Dios;El escudo de la fe;La paz del evangelio|1 Tesalonicenses 5:8
2|Según 1 Tesalonicenses 2:7, ¿con quién compara Pablo su trato tierno hacia los tesalonicenses?|Con una nodriza que cuida a sus hijos|Con un pastor que cuida su rebaño;Con un padre que enseña a su hijo;Con un labrador que cuida su viña|1 Tesalonicenses 2:7
1|Según 1 Tesalonicenses 1:9, ¿de qué se convirtieron los tesalonicenses para servir al Dios vivo y verdadero?|De los ídolos|De la ley de Moisés;De la magia;De los romanos|1 Tesalonicenses 1:9
1|Según 1 Tesalonicenses 5:23, ¿qué tres partes del ser menciona Pablo: espíritu, alma y...?|Cuerpo|Mente;Corazón;Carne|1 Tesalonicenses 5:23
2|Según 1 Tesalonicenses 3:1-2, ¿a quién enviaron a Tesalónica, quedándose ellos solos en Atenas?|A Timoteo|A Tito;A Epafras;A Apolos|1 Tesalonicenses 3:1-2
2|Según 1 Tesalonicenses 5:14, ¿a quiénes debemos amonestar?|A los ociosos|A los pobres;A los ancianos;A los extranjeros|1 Tesalonicenses 5:14
2|Según 2 Pedro 2:16, ¿qué refrenó la locura del profeta Balaam?|Una muda bestia de carga que habló|Un ángel con espada;Un sueño de noche;Una nube de fuego|2 Pedro 2:16
1|Según 2 Pedro 1:18, ¿dónde estaban cuando oyeron la voz enviada del cielo?|En el monte santo|En el desierto de Judea;En el aposento alto;En el mar de Galilea|2 Pedro 1:18
2|Según 2 Pedro 1:5, ¿qué se debe añadir primero a la fe?|Virtud|Conocimiento;Amor;Paciencia|2 Pedro 1:5
1|Según 2 Pedro 2:7-8, ¿qué hombre justo estaba abrumado por la conducta de los malvados?|Lot|Abraham;Noé;Isaac|2 Pedro 2:7
1|Según 2 Pedro 2:22, ¿a qué se compara quien vuelve a su antigua maldad?|A un perro que vuelve a su vómito|A un buey que vuelve al yugo;A un ave que vuelve a su nido;A una oveja que vuelve al redil|2 Pedro 2:22
1|¿A quién llama Pedro «nuestro amado hermano» en 2 Pedro 3:15?|A Pablo|A Marcos;A Silvano;A Juan|2 Pedro 3:15
2|Según 2 Pedro 1:16, ¿qué no siguieron los apóstoles al dar a conocer el poder y la venida de Cristo?|Fábulas artificiosas|Tradiciones de los ancianos;Visiones de los profetas;Costumbres de los fariseos|2 Pedro 1:16
2|Según 2 Pedro 3:12, ¿qué pasará con los cielos en el día de Dios?|Serán deshechos, encendiéndose|Se enrollarán como un libro;Se oscurecerán por tres días;Se abrirán para mostrar el trono|2 Pedro 3:12
1|Según 1 Pedro 3:20, ¿cuántas personas fueron salvadas por agua en el arca?|8|3;7;12|1 Pedro 3:20
2|Según 1 Pedro 5:4, ¿cómo se llama Cristo cuando aparezca y dé la corona incorruptible de gloria?|El Príncipe de los pastores|El Buen Pastor;El Rey de reyes;El Pastor de Israel|1 Pedro 5:4
2|Según 1 Pedro 5:13, ¿desde qué lugar saluda la iglesia que está con Pedro?|Desde Babilonia|Desde Roma;Desde Antioquía;Desde Éfeso|1 Pedro 5:13
1|Según 1 Pedro 5:13, ¿a quién llama Pedro «mi hijo»?|A Marcos|A Timoteo;A Silvano;A Tito|1 Pedro 5:13
1|Según 1 Pedro 1:19, ¿con qué fuimos rescatados, y no con oro ni plata?|Con la sangre preciosa de Cristo|Con las obras de la ley;Con la sangre de los machos cabríos;Con el diezmo del templo|1 Pedro 1:19
1|Según 1 Pedro 2:5, ¿qué clase de piedras son los creyentes, edificados como casa espiritual?|Piedras vivas|Piedras preciosas;Piedras angulares;Piedras de tropiezo|1 Pedro 2:5
2|Según 1 Pedro 3:4, ¿qué adorno es de grande estima delante de Dios?|Un espíritu afable y apacible|Las joyas de oro;Los vestidos lujosos;Los peinados elaborados|1 Pedro 3:4
2|Según 1 Pedro 1:1, Pedro escribe a los expatriados del Ponto, Galacia, Capadocia, Asia y...|Bitinia|Macedonia;Acaya;Siria|1 Pedro 1:1
1|Según 1 Pedro 5:6, ¿bajo qué debemos humillarnos?|Bajo la poderosa mano de Dios|Bajo la ley de Moisés;Bajo los ancianos;Bajo el yugo de los hombres|1 Pedro 5:6
1|Según Colosenses 1:18, ¿de qué es Cristo la cabeza?|Del cuerpo, que es la iglesia|De todas las naciones;Del templo de Jerusalén;De los ángeles|Colosenses 1:18
1|Según Colosenses 1:27, ¿cuál es la «esperanza de gloria»?|Cristo en vosotros|La ley en vuestro corazón;El Espíritu sobre vosotros;La fe de vuestros padres|Colosenses 1:27
2|Según Colosenses 2:9, ¿qué habita corporalmente en Cristo?|Toda la plenitud de la Deidad|Toda la sabiduría de los hombres;Todo el poder de los ángeles;Toda la gloria de Moisés|Colosenses 2:9
1|Según Colosenses 4:16, ¿qué iglesia debía leer también la carta?|La de Laodicea|La de Éfeso;La de Corinto;La de Filipos|Colosenses 4:16
1|Según Colosenses 4:10, ¿de quién era primo Marcos?|De Bernabé|De Pablo;De Timoteo;De Aristarco|Colosenses 4:10
1|Según Colosenses 3:21, ¿qué no deben hacer los padres con sus hijos, para que no se desalienten?|Exasperarlos|Instruirlos;Corregirlos;Mimarlos|Colosenses 3:21
2|Según Colosenses 2:8, ¿por medio de qué advierte Pablo que nadie nos engañe?|Filosofías y huecas sutilezas|Profecías y señales;Leyes y sacrificios;Visiones y sueños|Colosenses 2:8
1|Según 1 Timoteo 5:18, ¿qué no se le pondrá al buey que trilla?|Bozal|Yugo;Cencerro;Cuerda|1 Timoteo 5:18
1|Según 1 Timoteo 6:15, ¿cómo se llama al bienaventurado y solo Soberano?|Rey de reyes y Señor de señores|Padre de las luces;Dios de dioses y Juez de la tierra;Pastor de Israel y Roca eterna|1 Timoteo 6:15
2|Según 1 Timoteo 1:20, ¿a quiénes entregó Pablo a Satanás para que aprendan a no blasfemar?|A Himeneo y Alejandro|A Figelo y Hermógenes;A Fileto y Demas;A Jambres y Janes|1 Timoteo 1:20
2|Según 1 Timoteo 3:15, ¿qué es la iglesia del Dios viviente?|Columna y baluarte de la verdad|Casa de oración para todos los pueblos;Lámpara del mundo;Cuerpo del reino terrenal|1 Timoteo 3:15
2|Según 1 Timoteo 4:13, ¿en qué debía ocuparse Timoteo mientras Pablo llegaba?|En la lectura, la exhortación y la enseñanza|En el ayuno, la oración y la limosna;En el viaje, el comercio y el trabajo;En la guerra, la defensa y la paz|1 Timoteo 4:13
2|Según 1 Timoteo 5:8, ¿qué ha negado el que no provee para los suyos?|La fe|La ley;La iglesia;La esperanza|1 Timoteo 5:8
2|Según 1 Timoteo 2:2, ¿por quiénes se debe orar para que vivamos quieta y reposadamente?|Por los reyes y los que están en eminencia|Por los sacerdotes y levitas;Por los ancianos y maestros;Por los pobres y enfermos|1 Timoteo 2:2
1|Según 2 Timoteo 1:6, ¿qué debía avivar Timoteo?|El fuego del don de Dios|La llama del altar;La lámpara del santuario;El ardor de su juventud|2 Timoteo 1:6
1|Según 2 Timoteo 1:12, ¿qué dice Pablo que sabe?|A quién ha creído|Cuándo volverá el Señor;Dónde terminará su viaje;Quiénes lo traicionarán|2 Timoteo 1:12
2|Según 2 Timoteo 1:16, ¿de qué casa pidió Pablo que el Señor tuviera misericordia, porque no se avergonzó de sus cadenas?|De la casa de Onesíforo|De la casa de Filemón;De la casa de Aquila;De la casa de Lidia|2 Timoteo 1:16
2|Según 2 Timoteo 3:8, ¿quiénes resistieron a Moisés?|Janes y Jambres|Hofni y Finees;Nadab y Abiú;Gog y Magog|2 Timoteo 3:8
2|Según 2 Timoteo 3:11, ¿en qué ciudades sufrió Pablo persecuciones: Antioquía, Iconio y...?|Listra|Atenas;Corinto;Éfeso|2 Timoteo 3:11
1|Según 2 Timoteo 4:17, ¿de qué fue librado Pablo?|De la boca del león|De la cárcel de Filipos;Del naufragio en Malta;De la mano de Herodes|2 Timoteo 4:17
2|Según 2 Timoteo 2:17, ¿con qué compara Pablo la palabra de Himeneo y Fileto?|Con la gangrena|Con la lepra;Con la polilla;Con el óxido|2 Timoteo 2:17
1|Según 2 Timoteo 4:14, ¿quién le causó muchos males a Pablo?|Alejandro el calderero|Demetrio el platero;Simón el mago;Elimas el hechicero|2 Timoteo 4:14
2|Según Gálatas 1:18, ¿cuántos días permaneció Pablo con Pedro en Jerusalén?|15|7;40;3|Gálatas 1:18
1|Según Gálatas 2:11, ¿qué hizo Pablo cuando Pedro vino a Antioquía?|Le resistió cara a cara|Lo abrazó y lo felicitó;Lo envió a Jerusalén;Lo ignoró en silencio|Gálatas 2:11
2|Según Gálatas 2:1, ¿a quién llevó Pablo consigo, además de Bernabé, cuando subió otra vez a Jerusalén?|A Tito|A Timoteo;A Silas;A Marcos|Gálatas 2:1
1|Según Gálatas 3:6, ¿qué le fue contado a Abraham por justicia?|Su fe en Dios|Sus sacrificios;Su circuncisión;Sus buenas obras|Gálatas 3:6
2|Según Gálatas 3:24, ¿qué ha sido la ley para llevarnos a Cristo?|Nuestro ayo|Nuestro juez;Nuestro pastor;Nuestro rey|Gálatas 3:24
1|Según Gálatas 5:9, ¿qué leuda toda la masa?|Un poco de levadura|Un poco de sal;Un poco de aceite;Un poco de miel|Gálatas 5:9
1|Según Gálatas 5:14, ¿en qué palabra se cumple toda la ley?|Amarás a tu prójimo como a ti mismo|No tendrás dioses ajenos;Honra a tu padre y a tu madre;No codiciarás|Gálatas 5:14
2|Según Gálatas 6:11, ¿cómo escribió Pablo el final de la carta?|Con grandes letras, de su propia mano|Con la ayuda de un escriba;Con letras muy pequeñas;Dictándosela a Timoteo|Gálatas 6:11
1|Según Gálatas 3:1, ¿cómo llama Pablo a los gálatas?|Insensatos|Ingratos;Rebeldes;Perezosos|Gálatas 3:1
1|Según 2 Corintios 11:33, ¿cómo escapó Pablo de Damasco?|Descolgado del muro en un canasto|Disfrazado de soldado;Escondido en una carreta;Por una puerta que abrió un ángel|2 Corintios 11:33
2|Según 2 Corintios 12:2, ¿hasta qué cielo fue arrebatado aquel hombre en Cristo?|Hasta el tercer cielo|Hasta el primer cielo;Hasta el cuarto cielo;Hasta el séptimo cielo|2 Corintios 12:2
1|Según 2 Corintios 11:14, ¿cómo se disfraza Satanás?|Como ángel de luz|Como pastor de ovejas;Como siervo humilde;Como profeta del pueblo|2 Corintios 11:14
1|Según 2 Corintios 5:20, ¿qué somos en nombre de Cristo?|Embajadores|Soldados;Testigos;Mayordomos|2 Corintios 5:20
1|Según 2 Corintios 6:14, ¿con quiénes no debemos unirnos en yugo desigual?|Con los incrédulos|Con los extranjeros;Con los ricos;Con los ancianos|2 Corintios 6:14
1|Según 2 Corintios 4:18, ¿cómo son las cosas que no se ven?|Eternas|Temporales;Pasajeras;Inútiles|2 Corintios 4:18
2|Según 2 Corintios 3:3, ¿en qué fue escrita la carta de Cristo que son los creyentes?|En tablas de carne del corazón|En tablas de piedra;En rollos de pergamino;En hojas de papiro|2 Corintios 3:3
1|Según 2 Corintios 13:1, ¿cuántos testigos hacen falta para decidir todo asunto?|Dos o tres|Uno solo;Cuatro;Siete|2 Corintios 13:1
2|Según 2 Corintios 11:25, ¿cuántas veces dice Pablo que padeció naufragio?|3|1;5;7|2 Corintios 11:25
1|Según Filipenses 3:5, ¿de qué tribu era Pablo?|Benjamín|Judá;Leví;Rubén|Filipenses 3:5
2|Según Filipenses 4:2, ¿a quiénes ruega Pablo que sean de un mismo sentir en el Señor?|A Evodia y a Síntique|A Lidia y a Priscila;A Febe y a Junias;A Dorcas y a Tabita|Filipenses 4:2
2|Según Filipenses 2:25, ¿quién era mensajero de los filipenses y ministrador de las necesidades de Pablo?|Epafrodito|Tíquico;Epafras;Onésimo|Filipenses 2:25
2|Según Filipenses 4:22, ¿quiénes mandan saludos, y especialmente?|Los de la casa de César|Los de la casa de Herodes;Los de la sinagoga de Filipos;Los de la iglesia de Éfeso|Filipenses 4:22
1|Según Filipenses 2:8, ¿hasta dónde se hizo obediente Cristo?|Hasta la muerte, y muerte de cruz|Hasta el desierto;Hasta el templo;Hasta Jerusalén|Filipenses 2:8
1|Según Filipenses 3:5, ¿qué era Pablo en cuanto a la ley?|Fariseo|Saduceo;Escriba;Levita|Filipenses 3:5
2|Según Filipenses 1:13, ¿dónde se habían hecho patentes las prisiones de Pablo?|En todo el pretorio|En toda la sinagoga;En todo el mercado;En todo el templo|Filipenses 1:13
2|Según Filipenses 4:15, ¿quiénes fueron los únicos que participaron con Pablo en dar y recibir?|Los filipenses|Los efesios;Los corintios;Los romanos|Filipenses 4:15
1|Según 1 Juan 5:21, ¿de qué debemos guardarnos?|De los ídolos|De los falsos profetas;De los hipócritas;De los ricos|1 Juan 5:21
2|Según 1 Juan 2:16, ¿qué hay en el mundo, junto con los deseos de la carne y los deseos de los ojos?|La vanagloria de la vida|El amor al dinero;La soberbia del corazón;La ira de los hombres|1 Juan 2:16
1|Según 1 Juan 4:1, ¿qué debemos hacer con los espíritus?|Probarlos, si son de Dios|Temerles siempre;Obedecerlos todos;Ignorarlos del todo|1 Juan 4:1
2|Según 1 Juan 4:10, ¿para qué envió Dios a su Hijo?|En propiciación por nuestros pecados|Para juzgar al mundo entero;Para establecer un reino en la tierra;Para destruir el templo|1 Juan 4:10
1|Según 1 Juan 5:12, ¿quién tiene la vida?|El que tiene al Hijo|El que guarda el sábado;El que cumple la ley;El que da limosna|1 Juan 5:12
1|Según 1 Juan 4:4, ¿qué es mayor que el que está en el mundo?|El que está en vosotros|El rey de la tierra;El poder de los hombres;La fuerza de los ángeles|1 Juan 4:4
1|Según 1 Juan 3:2, ¿cómo seremos cuando él se manifieste?|Semejantes a él|Más fuertes que los ángeles;Jueces de las naciones;Reyes de la tierra|1 Juan 3:2
1|Según 1 Juan 4:12, ¿quién ha visto jamás a Dios?|Nadie|Moisés;Los profetas;Los ángeles|1 Juan 4:12
1|Según Efesios 1:13, ¿con qué fueron sellados los que creyeron en Cristo?|Con el Espíritu Santo de la promesa|Con aceite de unción;Con la señal de la circuncisión;Con el agua del bautismo|Efesios 1:13
2|Según Efesios 2:14, ¿qué derribó Cristo, que es nuestra paz?|La pared intermedia de separación|Las puertas de Jerusalén;El velo del templo;Los muros de Jericó|Efesios 2:14
1|Según Efesios 2:20, ¿quién es la principal piedra del ángulo de la iglesia?|Jesucristo mismo|Pedro;Pablo;Moisés|Efesios 2:20
2|Según Efesios 4:11, ¿qué cargos nombra Pablo junto con apóstoles, profetas y evangelistas?|Pastores y maestros|Reyes y jueces;Escribas y fariseos;Diáconos y obispos|Efesios 4:11
2|Según Efesios 6:12, ¿contra qué no es nuestra lucha?|Contra sangre y carne|Contra principados y potestades;Contra huestes espirituales de maldad;Contra los gobernadores de las tinieblas|Efesios 6:12
2|Según Efesios 6:21, ¿quién era el hermano amado y fiel ministro que informaría a los efesios?|Tíquico|Epafras;Onésimo;Timoteo|Efesios 6:21
1|Según Santiago 4:8, ¿qué sucede si nos acercamos a Dios?|Él se acercará a nosotros|Él nos juzgará de inmediato;Él nos dará riquezas;Él nos quitará las pruebas|Santiago 4:8
1|Según Santiago 4:6, ¿a quiénes da gracia Dios?|A los humildes|A los ricos;A los sabios;A los fuertes|Santiago 4:6
1|Según Santiago 2:23, ¿cómo fue llamado Abraham?|Amigo de Dios|Siervo de Jehová;Padre de la fe;Hombre de paz|Santiago 2:23
2|Según Santiago 2:19, ¿qué hacen los demonios, que creen que Dios es uno?|Tiemblan|Huyen;Callan;Adoran|Santiago 2:19
1|Según Santiago 3:4, ¿con qué son gobernadas las naves, aunque sean grandes?|Con un muy pequeño timón|Con una vela mayor;Con un ancla firme;Con remos largos|Santiago 3:4
2|Según Santiago 5:7, ¿qué lluvias espera el labrador con paciencia?|La temprana y la tardía|La de verano y la de invierno;La de la mañana y la del atardecer;La del este y la del oeste|Santiago 5:7
2|Según Santiago 1:6, ¿a qué es semejante el que duda?|A la onda del mar|A una nube sin agua;A una caña sacudida;A una hoja seca|Santiago 1:6
1|Según Hebreos 11:30, ¿qué cayó por la fe después de ser rodeado siete días?|Los muros de Jericó|Los muros de Babilonia;El templo de Dagón;Las puertas de Gaza|Hebreos 11:30
1|Según Hebreos 7:1-2, ¿cómo se llamaba el rey de Salem y sacerdote del Dios Altísimo que bendijo a Abraham?|Melquisedec|Adonisedec;Abimelec;Hiram|Hebreos 7:1
1|Según Hebreos 11:4, ¿quién ofreció a Dios más excelente sacrificio que Caín?|Abel|Set;Enoc;Noé|Hebreos 11:4
1|Según Hebreos 12:16, ¿qué vendió Esaú por una sola comida?|Su primogenitura|Su bendición;Su ganado;Su manto|Hebreos 12:16
2|Según Hebreos 9:22, ¿qué no se hace sin derramamiento de sangre?|Remisión|Santificación;Adoración;Reconciliación|Hebreos 9:22
2|Según Hebreos 1:3, ¿con qué sustenta Cristo todas las cosas?|Con la palabra de su poder|Con la fuerza de su brazo;Con el aliento de su boca;Con la luz de su trono|Hebreos 1:3
2|Según Hebreos 13:23, ¿quién ha sido puesto en libertad?|Timoteo|Tito;Silas;Apolos|Hebreos 13:23
1|Según 1 Corintios 5:7, ¿quién es nuestra pascua, que ya fue sacrificada por nosotros?|Cristo|Moisés;Josué;Aarón|1 Corintios 5:7
2|Según 1 Corintios 15:52, ¿en qué trompeta seremos transformados en un abrir y cerrar de ojos?|En la final trompeta|En la primera trompeta;En la séptima trompeta;En el cuerno de carnero|1 Corintios 15:52
1|Según 1 Corintios 15:22, ¿en quién mueren todos?|En Adán|En Moisés;En Noé;En Caín|1 Corintios 15:22
1|Según 1 Corintios 3:11, ¿cuál es el único fundamento que puede ponerse?|Jesucristo|La ley de Moisés;Los apóstoles;La iglesia|1 Corintios 3:11
2|Según 1 Corintios 16:2, ¿cuándo debían apartar los corintios algo para la ofrenda?|Cada primer día de la semana|Cada día de reposo;Cada luna nueva;Cada fiesta de Pentecostés|1 Corintios 16:2
2|Según 1 Corintios 16:8, ¿hasta cuándo estaría Pablo en Éfeso?|Hasta Pentecostés|Hasta la Pascua;Hasta el invierno;Hasta el día de reposo|1 Corintios 16:8
2|Según 1 Corintios 1:12, los corintios decían: «Yo soy de Pablo; yo de Apolos; yo de...»|Cefas|Timoteo;Bernabé;Silas|1 Corintios 1:12
1|Según 1 Corintios 2:9, ¿qué cosas, que ojo no vio ni oído oyó, ha preparado Dios?|Las que preparó para los que le aman|Las que escondió de los hombres;Las que los profetas callaron;Las que están escritas en la ley|1 Corintios 2:9
2|Según 1 Corintios 13:12, ¿cómo vemos ahora, antes de ver cara a cara?|Por espejo, oscuramente|Con claridad total;A través de una nube;Por medio de sueños|1 Corintios 13:12
2|Según Romanos 16:22, ¿quién escribió la epístola y saluda en el Señor?|Tercio|Tíquico;Silas;Sóstenes|Romanos 16:22
1|Según Romanos 15:24, ¿a qué región esperaba ir Pablo, pasando por Roma?|A España|A Egipto;A Galacia;A Macedonia|Romanos 15:24
2|Según Romanos 14:17, ¿qué no es el reino de Dios?|Comida ni bebida|Justicia ni paz;Gozo ni verdad;Poder ni gloria|Romanos 14:17
2|Según Romanos 8:26, ¿cómo intercede el Espíritu por nosotros?|Con gemidos indecibles|Con cánticos de gloria;Con voz de trompeta;Con grandes señales|Romanos 8:26
1|Según Romanos 12:19, ¿de quién es la venganza?|Del Señor|De los jueces;De los reyes;De la ley|Romanos 12:19
1|Según Romanos 16:3, ¿a quiénes llama Pablo «mis colaboradores en Cristo Jesús»?|A Priscila y a Aquila|A Evodia y a Síntique;A Silas y a Timoteo;A Bernabé y a Marcos|Romanos 16:3
2|Según Romanos 11:33, ¿de qué exclama Pablo «¡Oh profundidad...!»?|De las riquezas de la sabiduría y de la ciencia de Dios|De la misericordia y el juicio del Señor;De la gloria y el poder del Altísimo;De la paz y el gozo del Espíritu|Romanos 11:33
1|Según Romanos 6:23, ¿cuál es la paga del pecado?|Muerte|Pobreza;Soledad;Olvido|Romanos 6:23
2|Según Apocalipsis 8:1, ¿cuánto tiempo hubo silencio en el cielo al abrirse el séptimo sello?|Como media hora|Como una hora;Siete días;Tres horas|Apocalipsis 8:1
1|Según Apocalipsis 2:10, ¿qué dará Cristo al que sea fiel hasta la muerte?|La corona de la vida|La llave de David;El maná escondido;La estrella de la mañana|Apocalipsis 2:10
2|Según Apocalipsis 6:8, ¿cómo se llamaba el que montaba el caballo amarillo?|Muerte|Hambre;Guerra;Pestilencia|Apocalipsis 6:8
1|Según Apocalipsis 3:16, ¿qué hará el Señor con los tibios?|Los vomitará de su boca|Los guardará en su mano;Los purificará con fuego;Los enviará a otra ciudad|Apocalipsis 3:16
2|Según Apocalipsis 1:20, ¿qué son las siete estrellas?|Los ángeles de las siete iglesias|Las siete iglesias;Los siete espíritus de Dios;Los siete sellos|Apocalipsis 1:20
1|Según Lamentaciones 1:1, ¿cómo ha quedado la ciudad que estaba llena de gente?|Sola|En paz;Llena de oro;Rodeada de aliados|Lamentaciones 1:1
1|Según Lamentaciones 1:1, ¿a quién se compara la grande entre las naciones?|A una viuda|A una novia;A una madre joven;A una pastora|Lamentaciones 1:1
1|Según Lamentaciones 3:24, ¿qué dice mi alma que es Jehová?|Mi porción|Mi escudo;Mi pastor;Mi roca|Lamentaciones 3:24
2|Según Lamentaciones 3:40, ¿qué debemos hacer con nuestros caminos?|Escudriñarlos|Olvidarlos;Esconderlos;Defenderlos|Lamentaciones 3:40
1|Según Lamentaciones 3:57, ¿qué le dijo Dios al que lo invocó?|No temas|Espera;Calla;Levántate|Lamentaciones 3:57
2|Según Lamentaciones 2:19, ¿cómo se debe derramar el corazón ante la presencia del Señor?|Como agua|Como aceite;Como vino;Como incienso|Lamentaciones 2:19
2|Según Oseas 1:4, ¿qué nombre puso Oseas a su primer hijo?|Jezreel|Lo-ammi;Lo-ruhama;Efraín|Oseas 1:4
2|¿Qué significa Lo-ammi, el nombre del tercer hijo de Oseas?|No mi pueblo|Sin misericordia;Dios siembra;Nacido en tierra ajena|Oseas 1:9
2|Según Oseas 3:2, ¿por cuántas piezas de plata compró Oseas a la mujer, además de cebada?|15|30;20;50|Oseas 3:2
2|Según Oseas 6:3, ¿a qué se compara la salida de Jehová?|Al alba|Al trueno;Al viento recio;A la nube del desierto|Oseas 6:3
1|Según Oseas 10:12, ¿qué debemos sembrar?|Justicia|Paz;Verdad;Gozo|Oseas 10:12
1|Según Oseas 2:14, ¿adónde llevaría Dios a su pueblo para hablarle al corazón?|Al desierto|A Egipto;A Babilonia;A la ciudad|Oseas 2:14
2|¿Cómo se llamaba el padre de Oseas?|Beeri|Amoz;Petuel;Hilcías|Oseas 1:1
2|¿Cómo se llamaba el padre del profeta Joel?|Petuel|Beeri;Amoz;Cushi|Joel 1:1
1|Según Joel 2:1, ¿qué se debe tocar en Sion?|Trompeta|Arpa;Tamboril;Címbalo|Joel 2:1
1|Según Joel 2:31, ¿en qué se convertirá la luna antes del día de Jehová?|En sangre|En fuego;En ceniza;En oro|Joel 2:31
2|Según Joel 3:13, ¿qué se debe echar porque la mies está madura?|La hoz|La red;El arado;La espada|Joel 3:13
1|Según Joel 1:14, ¿qué se debía proclamar y convocar a asamblea?|Ayuno|Guerra;Fiesta;Silencio|Joel 1:14
2|Según Amós 1:1, ¿antes de qué suceso vio Amós sus profecías, con dos años de diferencia?|Del terremoto|Del diluvio;De la sequía;De la peste|Amós 1:1
1|Según Amós 5:15, ¿qué debemos aborrecer?|El mal|El hambre;La pobreza;El silencio|Amós 5:15
2|Según Amós 5:8, ¿qué constelaciones hizo el que debemos buscar?|Las Pléyades y el Orión|El sol y la luna;Venus y Marte;La Osa y el Escorpión|Amós 5:8
1|Según Amós 3:6, ¿qué se tocará en la ciudad?|La trompeta|El arpa;La flauta;El tamboril|Amós 3:6
2|Según Amós 7:8, ¿qué puso Jehová en medio de su pueblo Israel?|Una plomada|Una vara;Un estandarte;Una balanza|Amós 7:8
2|Según Amós 9:13, ¿quién alcanzará al segador?|El que ara|El pastor;El herrero;El alfarero|Amós 9:13
2|Según Abdías 9, ¿qué valientes serán amedrentados?|Los de Temán|Los de Tiro;Los de Sidón;Los de Gaza|Abdías 9
2|Según Abdías 10, ¿qué le pasará a Edom para siempre?|Será cortado|Será restaurado;Será bendecido;Será trasladado|Abdías 10
2|Según Abdías 15, ¿qué volverá sobre la cabeza de Edom?|Su recompensa|Su victoria;Su altura;Su fuerza|Abdías 15
2|Según Abdías 18, ¿qué será la casa de Esaú?|Estopa|Fuego;Llama;Ceniza|Abdías 18
2|Según Abdías 8, ¿quiénes perecerán en aquel día junto con la prudencia del monte de Esaú?|Los sabios de Edom|Los reyes de Edom;Los jueces de Esaú;Los sacerdotes de Edom|Abdías 8
0|¿Qué envió Jehová sobre el mar cuando Jonás huía?|Un gran viento|Una lluvia de fuego;Una gran niebla;Un terremoto|Jonás 1:4
1|¿En qué ciudad portuaria subió Jonás a una nave que iba a Tarsis?|Jope|Tiro;Sidón;Cesarea|Jonás 1:3
2|Según Jonás 4:2, ¿por qué se apresuró Jonás a huir a Tarsis?|Sabía que Dios es clemente y misericordioso|Tenía miedo de los ninivitas;No quería dejar su casa;Dios no le hablaba|Jonás 4:2
1|Según Jonás 3:6, ¿sobre qué se sentó el rey de Nínive?|Sobre ceniza|Sobre su trono;Sobre una roca;Sobre un asno|Jonás 3:6
2|Según Jonás 3:3, ¿cuántos días de camino era de grande Nínive?|3|7;10;40|Jonás 3:3
0|Según Jonás 2:9, ¿de quién es la salvación?|De Jehová|De los reyes;De los sacerdotes;De los ángeles|Jonás 2:9
1|Según Jonás 1:7, ¿qué hicieron los marineros para saber por culpa de quién venía el mal?|Echaron suertes|Oraron al sol;Consultaron al capitán;Ayunaron un día|Jonás 1:7
2|Según Miqueas 5:2, ¿cómo se llama también Belén en este versículo?|Efrata|Judea;Nazaret;Betania|Miqueas 5:2
2|Según Miqueas 6:4, ¿a quiénes envió Dios delante de su pueblo?|A Moisés, a Aarón y a María|A Josué, a Caleb y a Eleazar;A Moisés, a Aarón y a Hur;A Noé, a Abraham y a Jacob|Miqueas 6:4
1|Según Miqueas 7:7, ¿a quién esperará el profeta?|Al Dios de su salvación|A un rey de Judá;A los príncipes;A Moisés|Miqueas 7:7
1|Según Miqueas 7:8, ¿qué será Jehová para el que mora en tinieblas?|Su luz|Su escudo;Su pastor;Su torre|Miqueas 7:8
2|Según Miqueas 3:12, ¿en qué vendría a ser Jerusalén?|En montones de ruinas|En una ciudad de refugio;En un monte de oro;En una tierra de promisión|Miqueas 3:12
2|Según Miqueas 7:20, ¿qué cumplirá Dios a Jacob?|La verdad|La ley;La paz;El reino|Miqueas 7:20
2|Según Miqueas 6:5, ¿qué rey de Moab pidió a Balaam que maldijera a Israel?|Balac|Eglón;Sehón;Og|Miqueas 6:5
2|¿De qué lugar era el profeta Nahúm?|Elcos|Tecoa;Moreset;Anatot|Nahúm 1:1
1|Según Nahúm 1:3, ¿qué son el polvo de sus pies?|Las nubes|Las estrellas;Los montes;Las olas|Nahúm 1:3
1|Según Nahúm 2:11, ¿qué animales tenían su guarida en la ciudad, como figura?|Leones|Lobos;Osos;Águilas|Nahúm 2:11
2|Según Nahúm 3:8, ¿con qué ciudad, situada entre ríos, compara Nahúm a Nínive?|Con No-amón|Con Babilonia;Con Tiro;Con Damasco|Nahúm 3:8
1|Según Nahúm 3:18, ¿a qué rey se dirige la profecía?|Al rey de Asiria|Al rey de Babilonia;Al rey de Egipto;Al rey de Persia|Nahúm 3:18
2|Según Nahúm 3:19, ¿cómo es la herida de Nínive?|Incurable|Pasajera;Escondida;Pequeña|Nahúm 3:19
1|Según Nahúm 1:7, ¿a quiénes conoce Jehová?|A los que en él confían|A los que lo buscan de noche;A los que hacen sacrificios;A los que no lo conocen|Nahúm 1:7
2|Según Habacuc 1:6, ¿qué nación levantaría Dios?|Los caldeos|Los egipcios;Los filisteos;Los amonitas|Habacuc 1:6
1|Según Habacuc 3:2, «en la ira acuérdate de la...»|Misericordia|Justicia;Paciencia;Verdad|Habacuc 3:2
1|Según Habacuc 3:19, ¿qué es Jehová el Señor para el profeta?|Su fortaleza|Su pastor;Su juez;Su sombra|Habacuc 3:19
2|Según Habacuc 1:13, ¿cómo son los ojos de Dios, que no puede ver el mal?|Muy limpios|Cerrados;Cansados;Ciegos|Habacuc 1:13
2|Según Habacuc 3:3, ¿de dónde vendrá Dios?|De Temán|De Sidón;De Siquem;De Gaza|Habacuc 3:3
2|Según Sofonías 1:12, ¿con qué escudriñaría Dios a Jerusalén?|Con lámparas|Con trompetas;Con fuego del cielo;Con ángeles|Sofonías 1:12
1|Según Sofonías 2:13, ¿a qué ciudad convertiría Jehová en desolación?|A Nínive|A Babilonia;A Tiro;A Gaza|Sofonías 2:13
2|Según Sofonías 3:12, ¿qué pueblo dejaría Dios en medio de Jerusalén?|Un pueblo humilde y pobre|Un pueblo rico y poderoso;Un pueblo numeroso y fuerte;Un pueblo sabio y anciano|Sofonías 3:12
2|Según Sofonías 3:17, ¿qué hará Jehová por amor?|Callará|Llorará por su pueblo;Dormirá en paz;Hablará en voz alta|Sofonías 3:17
2|Según Sofonías 3:20, ¿en qué pondrá Jehová a su pueblo entre todos los pueblos de la tierra?|Por renombre y alabanza|Por señal de guerra;Por rey y sacerdote;Por casa de oración|Sofonías 3:20
1|Según Sofonías 1:18, ¿qué no podrá librar a los impíos en el día de la ira de Jehová?|Su plata y su oro|Sus ejércitos;Sus murallas;Sus sacrificios|Sofonías 1:18
2|Según Hageo 1:1, ¿qué rey reinaba cuando profetizó Hageo?|Darío|Ciro;Artajerjes;Nabucodonosor|Hageo 1:1
2|Según Hageo 1:1, ¿quién era el sumo sacerdote en tiempos de Hageo?|Josué|Esdras;Sadoc;Eliasib|Hageo 1:1
1|Según Hageo 1:6, ¿dónde recibe su jornal el que trabaja a jornal?|En saco roto|En bolsa de oro;En vasija sellada;En cofre cerrado|Hageo 1:6
1|Según Hageo 2:4, ¿qué promete Jehová a los que trabajan?|Estar con ellos|Darles mucho oro;Enviarles un rey;Librarlos del trabajo|Hageo 2:4
1|Según Hageo 2:9, ¿qué daría Jehová en este lugar?|Paz|Riquezas;Victoria;Un rey|Hageo 2:9
2|¿Cómo se llamaba el padre del profeta Zacarías?|Berequías|Salatiel;Josadac;Joiada|Zacarías 1:1
2|Según Zacarías 3:3, ¿cómo estaba vestido Josué, el sumo sacerdote, delante del ángel?|Con vestiduras viles|Con lino fino;Con púrpura;Con cilicio|Zacarías 3:3
2|Según Zacarías 4:2, ¿cuántas lámparas tenía el candelabro de oro?|7|3;5;12|Zacarías 4:2
2|Según Zacarías 8:3, ¿cómo se llamará Jerusalén?|Ciudad de la verdad|Ciudad de oro;Ciudad de David;Ciudad de paz|Zacarías 8:3
2|Según Zacarías 13:1, ¿qué habrá abierto para la casa de David?|Un manantial|Un templo;Una puerta;Un libro|Zacarías 13:1
1|Según Zacarías 7:10, ¿a quiénes no debemos oprimir?|A la viuda, al huérfano y al extranjero|A los reyes y a los príncipes;A los sacerdotes y a los levitas;A los jueces y a los sabios|Zacarías 7:10
2|Según Zacarías 2:2, ¿qué iba a medir el varón que tenía un cordel en la mano?|Jerusalén|Babilonia;El río Jordán;El monte de las Olivas|Zacarías 2:2
1|Según Malaquías 1:2, ¿a quién dijo Jehová que amó?|A Jacob|A Esaú;A Moisés;A David|Malaquías 1:2
1|Según Malaquías 2:10, ¿qué tenemos todos?|Un mismo padre|Una misma tierra;Un mismo rey;Una misma ley|Malaquías 2:10
2|Según Malaquías 3:2, ¿a qué se compara al Señor junto con el fuego purificador?|Al jabón de lavadores|Al agua de manantial;Al aceite de unción;Al vino nuevo|Malaquías 3:2
2|Según Malaquías 3:16, ¿qué fue escrito delante de Jehová para los que le temen?|Un libro de memoria|Una carta de perdón;Una tabla de piedra;Un rollo de la ley|Malaquías 3:16
2|Según Malaquías 3:17, ¿qué serán para Jehová los que le temen?|Su especial tesoro|Sus sacerdotes;Sus soldados;Sus guardas|Malaquías 3:17
2|Según Malaquías 4:6, ¿qué hará volver el profeta Elías hacia los hijos?|El corazón de los padres|Las manos de los padres;Los ojos de los reyes;La ley de los padres|Malaquías 4:6
2|Según Malaquías 4:4, ¿en qué monte encargó Dios a Moisés ordenanzas y leyes?|En Horeb|En Carmelo;En Hermón;En Nebo|Malaquías 4:4
2|Según Isaías 6:5, ¿qué dijo Isaías que era, al ver al Rey, Jehová de los ejércitos?|Hombre inmundo de labios|Hombre sin sabiduría;Hombre débil de manos;Hombre ciego de ojos|Isaías 6:5
1|Según Isaías 9:6, ¿cómo se llamará su nombre, además de Dios fuerte, Padre eterno y Príncipe de paz?|Admirable, Consejero|Rey de reyes;Pastor y Obispo;Cordero y León|Isaías 9:6
0|Según Isaías 11:6, ¿quién los pastoreará?|Un niño|Un anciano;Un ángel;Un rey|Isaías 11:6
2|Según Isaías 12:2, ¿qué es Jah Jehová, además de mi fortaleza?|Mi canción|Mi escudo;Mi luz;Mi pastor|Isaías 12:2
1|Según Isaías 30:21, ¿dónde oirán tus oídos la palabra «Este es el camino, andad por él»?|A tus espaldas|En el templo;En sueños;En el viento|Isaías 30:21
1|Según Isaías 40:3, ¿qué se debe preparar en el desierto?|El camino de Jehová|Un altar para Jehová;Un campamento;Un sacrificio|Isaías 40:3
1|Según Isaías 40:28, ¿qué no hace el Dios eterno que creó los confines de la tierra?|No desfallece ni se fatiga|No ve ni oye;No perdona ni juzga;No habla ni se mueve|Isaías 40:28
1|Según Isaías 41:13, ¿de qué mano nos sostiene Jehová?|De la derecha|De la izquierda;De ambas manos;De los hombros|Isaías 41:13
1|Según Isaías 43:19, ¿qué dice Jehová que hace?|Cosa nueva|Una ley nueva;Un templo nuevo;Un pacto antiguo|Isaías 43:19
2|Según Isaías 53:12, ¿con quiénes fue contado el Siervo de Jehová?|Con los pecadores|Con los justos;Con los sacerdotes;Con los reyes|Isaías 53:12
1|Según Isaías 55:11, ¿cómo no volverá a Dios su palabra?|Vacía|Tarde;Sola;Cansada|Isaías 55:11
1|Según Isaías 60:1, ¿qué dice Jehová a su pueblo: «Levántate,...»?|Resplandece|Camina;Canta;Edifica|Isaías 60:1
1|Según Isaías 5:20, ¡ay de los que a lo malo dicen bueno, y a lo bueno dicen...|Malo|Santo;Justo;Dulce|Isaías 5:20
2|Según Isaías 14:12, ¿cómo se llama el que cayó del cielo, hijo de la mañana?|Lucero|Miguel;Gabriel;Belcebú|Isaías 14:12
2|¿De qué ciudad era el profeta Jeremías?|Anatot|Tecoa;Moreset;Elcos|Jeremías 1:1
1|Según Jeremías 2:13, ¿qué cavó el pueblo para sí?|Cisternas rotas|Pozos profundos;Canales nuevos;Estanques de oro|Jeremías 2:13
1|Según Jeremías 18:6, ¿cómo es la casa de Israel en la mano de Dios?|Como el barro en la mano del alfarero|Como una oveja en la mano del pastor;Como una espada en la mano del guerrero;Como una semilla en la mano del sembrador|Jeremías 18:6
2|Según Jeremías 23:29, ¿a qué se compara la palabra de Jehová, junto con el fuego?|A un martillo que quebranta la piedra|A una espada de dos filos;A una lámpara;A una lluvia|Jeremías 23:29
1|Según Jeremías 31:33, ¿dónde escribiría Dios su ley?|En su corazón|En tablas de piedra;En rollos de cuero;En las puertas de la ciudad|Jeremías 31:33
1|Según Jeremías 9:24, ¿en qué debe alabarse el que se alabe?|En conocer a Jehová|En su sabiduría;En su valentía;En sus riquezas|Jeremías 9:24
2|Según Jeremías 6:16, ¿por cuáles sendas debemos preguntar?|Por las sendas antiguas|Por los atajos nuevos;Por las sendas de los príncipes;Por los caminos de Egipto|Jeremías 6:16
2|Según Jeremías 15:16, ¿qué hizo Jeremías con las palabras de Dios?|Las comió|Las guardó en secreto;Las escribió en un rollo;Las enseñó a los niños|Jeremías 15:16
1|Según Ezequiel 1:3, ¿qué era Ezequiel además de profeta?|Sacerdote|Rey;Juez;Pastor|Ezequiel 1:3
2|Según Ezequiel 3:15, ¿cuántos días permaneció Ezequiel atónito entre los cautivos?|7|3;12;40|Ezequiel 3:15
1|Según Ezequiel 11:19, ¿qué nuevo pondría Dios dentro de ellos?|Un espíritu nuevo|Un templo nuevo;Un nombre nuevo;Un reino nuevo|Ezequiel 11:19
1|Según Ezequiel 33:11, ¿qué dice Jehová que no quiere?|La muerte del impío|La ofrenda del rico;La ira de los reyes;La fuerza del enemigo|Ezequiel 33:11
2|Según Ezequiel 34:23, ¿a quién pondría Dios como pastor sobre sus ovejas?|A su siervo David|A su siervo Moisés;A su siervo Josué;A su siervo Aarón|Ezequiel 34:23
1|Según Ezequiel 37:10, ¿qué entró en los huesos para que vivieran?|Espíritu|Fuego;Lluvia;Luz|Ezequiel 37:10
2|Según Ezequiel 37:16, ¿qué tomó Ezequiel para escribir «Para Judá» y «Para José»?|Dos palos|Dos rollos;Dos piedras;Dos tablas|Ezequiel 37:16
2|Según Ezequiel 47:12, ¿para qué servirían las hojas de los árboles junto al río?|Para medicina|Para techar las casas;Para hacer vestidos;Para quemar incienso|Ezequiel 47:12
1|Según Ezequiel 36:25, ¿qué esparciría Dios sobre ellos para que fueran limpios?|Agua limpia|Aceite santo;Sangre de corderos;Ceniza|Ezequiel 36:25
1|Según Ezequiel 2:1, ¿cómo llama Dios a Ezequiel?|Hijo de hombre|Siervo de Jehová;Hijo de David;Varón de Dios|Ezequiel 2:1
2|¿Cómo llamaron en Babilonia a Ananías, amigo de Daniel?|Sadrac|Mesac;Abed-nego;Beltsasar|Daniel 1:7
2|Según Daniel 2:33, ¿de qué eran los pies de la estatua del sueño?|De hierro y barro cocido|De oro y plata;De bronce y madera;De plata y piedra|Daniel 2:33
2|Según Daniel 5:31, ¿de cuántos años era Darío el medo cuando tomó el reino?|62|40;70;120|Daniel 5:31
0|Según Daniel 6:22, ¿a quién envió Dios para cerrar la boca de los leones?|A su ángel|A un profeta;A un pastor;A un soldado|Daniel 6:22
1|Según Daniel 1:12, ¿por cuántos días pidió Daniel que probaran su dieta?|10|3;7;40|Daniel 1:12
2|Según Daniel 7:13, ¿con qué venía uno como un hijo de hombre?|Con las nubes del cielo|Con carros de fuego;Con un ejército de ángeles;Con una trompeta|Daniel 7:13
2|¿Qué nombre sigue a Set en la genealogía de 1 Crónicas 1:1?|Enós|Enoc;Cainán;Lamec|1 Crónicas 1:1
1|Según 1 Crónicas 11:17, ¿del agua de qué pozo tuvo deseo de beber David?|Del pozo de Belén|Del pozo de Beerseba;Del pozo de Jacob;Del pozo de Hebrón|1 Crónicas 11:17
0|Según 1 Crónicas 16:34, ¿por qué debemos alabar a Jehová?|Porque él es bueno|Porque es temible;Porque es rico;Porque es un rey|1 Crónicas 16:34
1|Según 1 Crónicas 16:11, ¿qué debemos buscar continuamente?|Su rostro|Su ley;Su templo;Su casa|1 Crónicas 16:11
1|Según 1 Crónicas 22:9, ¿cómo sería el hijo que le nacería a David?|Varón de paz|Varón de guerra;Hombre de fuerza;Rey de reyes|1 Crónicas 22:9
1|Según 1 Crónicas 28:9, ¿qué escudriña Jehová?|Los corazones de todos|Las casas de todos;Los caminos de los reyes;Los tesoros del templo|1 Crónicas 28:9
1|Según 1 Crónicas 29:28, ¿cómo murió David?|En buena vejez, lleno de días|En batalla contra los filisteos;De una enfermedad en su juventud;En el exilio, lejos de su casa|1 Crónicas 29:28
0|¿Qué pidió Salomón a Dios cuando le dijo «Pide lo que quieras»?|Sabiduría|Riquezas;Una vida larga;La victoria sobre sus enemigos|2 Crónicas 1:10
1|Según 2 Crónicas 5:13-14, ¿qué llenó la casa de Jehová?|Una nube|Una luz blanca;Humo del altar;Un viento recio|2 Crónicas 5:13
1|Según 2 Crónicas 10:8, ¿qué consejo dejó el rey Roboam?|El de los ancianos|El de los jóvenes;El de los sacerdotes;El de los profetas|2 Crónicas 10:8
2|¿Qué profeta, hijo de Imla, dijo la verdad al rey Acab y fue encarcelado?|Micaías|Sedequías;Elías;Eliseo|2 Crónicas 18:7
2|¿Qué sacerdote, junto con sus hijos, ungió a Joás como rey?|Joiada|Hilcías;Sadoc;Abiatar|2 Crónicas 23:11
1|Según 2 Crónicas 33:12, ¿qué hizo el rey Manasés en su angustia?|Oró a Jehová y se humilló mucho|Huyó a Egipto;Ofreció sacrificios a Baal;Pidió ayuda a Asiria|2 Crónicas 33:12
1|Según 2 Crónicas 7:14, ¿desde dónde oirá Dios al pueblo que ora?|Desde los cielos|Desde el templo;Desde el monte;Desde la nube|2 Crónicas 7:14
1|Según 2 Crónicas 15:7, ¿qué hay para la obra de los que se esfuerzan?|Recompensa|Descanso;Castigo;Olvido|2 Crónicas 15:7
2|Según Esdras 3:10, ¿con qué alababan a Jehová los levitas, hijos de Asaf?|Con címbalos|Con arpas;Con flautas;Con tamboriles|Esdras 3:10
2|Según Esdras 4:24, ¿hasta qué año se detuvo la obra de la casa de Dios?|Hasta el segundo año de Darío|Hasta el primer año de Ciro;Hasta el tercer año de Artajerjes;Hasta el año de Nabucodonosor|Esdras 4:24
1|Según Esdras 6:22, ¿cuántos días celebraron la fiesta de los panes sin levadura?|7|3;10;14|Esdras 6:22
2|¿Qué rey persa envió a Esdras a Jerusalén con una carta?|Artajerjes|Ciro;Darío;Nabucodonosor|Esdras 7:12
2|Según Esdras 8:15, ¿cuántos días acamparon junto al río Ahava?|3|7;10;40|Esdras 8:15
2|Según Esdras 8:22, ¿qué tuvo vergüenza de pedir Esdras al rey para que los defendieran en el camino?|Tropa y gente de a caballo|Oro y plata;Bueyes y carros;Sacerdotes y levitas|Esdras 8:22
1|Según Esdras 1:2, ¿qué le mandó Jehová a Ciro?|Edificarle casa en Jerusalén|Conquistar Egipto;Destruir Babilonia;Coronar a un rey judío|Esdras 1:2
2|¿Cómo se llamaba el padre de Nehemías?|Hacalías|Hilcías;Josadac;Salatiel|Nehemías 1:1
1|Según Nehemías 2:12, ¿cuándo salió Nehemías a inspeccionar los muros?|De noche|Al mediodía;Al amanecer;En el día de reposo|Nehemías 2:12
1|¿Qué respondió el pueblo cuando Nehemías les habló de la buena mano de Dios sobre él?|Levantémonos y edifiquemos|Esperemos al rey;Descansemos un tiempo;Pidamos más ayuda|Nehemías 2:18
2|¿Qué puerta edificaron los hijos de Senaa?|La puerta del Pescado|La puerta de las Ovejas;La puerta de las Aguas;La puerta del Estiércol|Nehemías 3:3
2|Según Nehemías 8:1, ¿ante qué puerta se juntó el pueblo para oír la ley?|La puerta de las Aguas|La puerta de las Ovejas;La puerta del Pescado;La puerta del Valle|Nehemías 8:1
2|Según Nehemías 8:17, ¿qué hicieron los que volvieron de la cautividad para celebrar la fiesta?|Enramadas|Altares;Torres;Cisternas|Nehemías 8:17
2|Según Nehemías 8:4, ¿sobre qué estaba Esdras para leer la ley?|Sobre un púlpito de madera|Sobre un monte;Sobre un trono de oro;Sobre un muro|Nehemías 8:4
1|¿Qué descubrió Mardoqueo, lo que salvó la vida del rey?|Una conspiración contra el rey|Un tesoro escondido;Un sueño del rey;Una carta falsa|Ester 2:21-22
2|¿Qué significa «Pur», palabra que dio nombre a la fiesta de Purim?|Suerte|Libertad;Victoria;Banquete|Ester 3:7
1|¿Qué no quiso hacer Mardoqueo delante de Amán?|Inclinarse ante él|Saludarlo;Servirlo;Seguirlo|Ester 3:2
1|¿A quién invitó Ester a un banquete, junto con el rey?|A Amán|A Mardoqueo;A los príncipes;A los eunucos|Ester 5:4
1|Según Ester 7:3, ¿qué pidió Ester al rey?|Su vida y la de su pueblo|Una gran riqueza;Un palacio nuevo;La corona del reino|Ester 7:3
2|Según Ester 9:22, ¿qué se enviaban los unos a los otros en los días de Purim?|Porciones|Cartas;Flores;Coronas|Ester 9:22
1|Según Ester 10:3, ¿qué cargo alcanzó Mardoqueo después del rey Asuero?|El segundo después del rey|Sumo sacerdote;Escriba real;Jefe del ejército|Ester 10:3
1|Según Rut 2:12, ¿bajo qué alas había venido Rut a refugiarse?|Las de Jehová, Dios de Israel|Las de un águila;Las de Booz;Las de Noemí|Rut 2:12
2|Según Rut 2:17, ¿cuánto recogió Rut el primer día al espigar?|Como un efa de cebada|Un cesto de higos;Dos gavillas de trigo;Un costal de dátiles|Rut 2:17
1|Según Rut 3:11, ¿qué clase de mujer dijo Booz que todos sabían que era Rut?|Una mujer virtuosa|Mujer rica;Mujer hermosa;Mujer anciana|Rut 3:11
1|¿Dónde se sentó Booz para tratar el asunto del rescate?|A la puerta de la ciudad|En el templo;En su casa;En la era|Rut 4:1
1|¿Cómo se llamó el hijo de Booz y Rut?|Obed|Isaí;Salmón;Elimelec|Rut 4:17
2|Según Rut 4:11, ¿con qué mujeres comparó el pueblo a Rut, para que fuera bendecida?|Con Raquel y Lea|Con Sara y Rebeca;Con Miriam y Débora;Con Ana y Penina|Rut 4:11
0|Al comenzar el libro de Josué, ¿quién había muerto, según Josué 1:2?|Moisés|Aarón;Caleb;Josué|Josué 1:2
1|Según Josué 1:8, ¿qué debía meditar Josué de día y de noche?|El libro de la ley|Los salmos de David;Los nombres de las tribus;Las historias de los patriarcas|Josué 1:8
2|¿Dónde escondió Rahab a los espías israelitas?|Entre tallos de lino en el terrado|En un pozo seco;En un horno;Debajo de la cama|Josué 2:6
1|Según Josué 5:15, ¿qué le mandó quitarse de los pies el Príncipe del ejército de Jehová a Josué?|El calzado|El manto;La espada;El cinto|Josué 5:15
2|Según Josué 9:21, ¿qué fueron los gabaonitas para toda la congregación?|Leñadores y aguadores|Pastores y labradores;Sacerdotes y levitas;Soldados y guardas|Josué 9:21
2|Según Josué 14:7, ¿cuántos años tenía Caleb cuando Moisés lo envió a reconocer la tierra?|40|20;60;85|Josué 14:7
2|¿Con qué mató Samgar a seiscientos filisteos?|Con una aguijada de bueyes|Con una quijada de asno;Con una estaca;Con un arco|Jueces 3:31
1|Según Jueces 7:5, ¿cómo eligió Jehová a los 300 hombres de Gedeón?|Por la manera en que bebían el agua|Por su edad;Por su fuerza;Por su tribu|Jueces 7:5
2|Según Jueces 8:23, ¿qué respondió Gedeón cuando quisieron hacerlo rey?|Que Jehová señorearía sobre ellos|Que su hijo reinaría;Que lo pensaría;Que aceptaba con gusto|Jueces 8:23
2|¿Cómo se llamaba el padre de Sansón?|Manoa|Elcana;Abinoam;Joás|Jueces 13:2
2|Según Jueces 13:5, ¿qué sería Sansón desde su nacimiento?|Nazareo|Levita;Profeta;Soldado|Jueces 13:5
1|¿Qué halló Sansón en el cuerpo del león que había matado?|Un panal de miel|Un tesoro;Una espada;Un anillo|Jueces 14:8
2|¿Cuántas zorras cazó Sansón para quemar los sembrados de los filisteos?|300|30;150;500|Jueces 15:4
0|Según Jueces 2:16, ¿qué levantó Jehová para librar a su pueblo?|Jueces|Reyes;Profetas;Sacerdotes|Jueces 2:16
2|¿Cómo se llamaba la otra mujer de Elcana, que provocaba a Ana?|Penina|Mical;Abigail;Orfa|1 Samuel 1:2
1|¿Qué pensó el sacerdote Elí al ver orar a Ana?|Que estaba ebria|Que estaba enferma;Que era extranjera;Que era profetisa|1 Samuel 1:13
1|¿Qué le llevaba Ana cada año a su hijo Samuel?|Una túnica pequeña|Un cordero;Un par de sandalias;Una vasija de aceite|1 Samuel 2:19
2|¿Qué rey amalecita perdonó Saúl?|Agag|Og;Sehón;Balac|1 Samuel 15:8-9
2|Según 1 Samuel 17:4, ¿cuánto medía Goliat de altura?|Seis codos y un palmo|Cuatro codos y un palmo;Diez codos;Tres codos|1 Samuel 17:4
1|¿En nombre de quién dijo David que iba contra Goliat?|De Jehová de los ejércitos|Del rey Saúl;De Israel;De sus hermanos|1 Samuel 17:45
1|¿Qué pasó cuando David probó las armas de Saúl?|No pudo andar con ellas|Le quedaron perfectamente;Las rechazó por orgullo;Las usó para pelear|1 Samuel 17:39
2|¿Qué panes le dio el sacerdote Ahimelec a David?|Los panes de la proposición|Pan de cebada;Tortas de higos;Pan sin levadura|1 Samuel 21:6
1|Según 1 Samuel 20, ¿con qué señal avisó Jonatán a David?|Con flechas|Con una trompeta;Con una carta;Con humo|1 Samuel 20:20
1|¿En qué ciudad ungieron a David como rey sobre Judá?|Hebrón|Belén;Jerusalén;Gabaón|2 Samuel 2:3-4
1|Según 2 Samuel 9:7, ¿dónde comería siempre Mefiboset?|A la mesa de David|En la casa de Joab;En el campo de Saúl;En el templo|2 Samuel 9:7
2|¿Qué nombre puso Jehová a Salomón por medio del profeta Natán?|Jedidías|Josías;Jonatán;Jotam|2 Samuel 12:25
2|¿Qué consejero de David se unió a Absalón?|Ahitofel|Husai;Joab;Sadoc|2 Samuel 15:12
2|Según 2 Samuel 24:11, ¿qué profeta era vidente de David?|Gad|Ahías;Elías;Samuel|2 Samuel 24:11
2|¿De qué estaba vestido David cuando danzaba delante de Jehová?|De un efod de lino|De una túnica de púrpura;De una armadura;De un manto real|2 Samuel 6:14
2|¿En casa de quién estuvo el arca tres meses, antes de llevarla a Jerusalén?|En casa de Obed-edom|En casa de Abinadab;En casa de Uza;En casa de Joab|2 Samuel 6:11
0|¿Quiénes se presentaron ante Salomón disputando por un niño?|Dos mujeres|Dos reyes;Dos soldados;Dos sacerdotes|1 Reyes 3:16
1|Según 1 Reyes 3:9, ¿qué pidió Salomón para juzgar al pueblo?|Un corazón entendido|Un ejército grande;Un trono más alto;Muchos años de vida|1 Reyes 3:9
2|¿En cuántos pedazos rasgó el profeta Ahías la capa nueva ante Jeroboam?|12|10;7;40|1 Reyes 11:30
2|Según 1 Reyes 12:11, ¿con qué dijo Roboam que castigaría al pueblo?|Con escorpiones|Con espadas;Con varas de hierro;Con cadenas|1 Reyes 12:11
2|¿Junto a qué arroyo se escondió Elías?|Querit|Cisón;Arnón;Cedrón|1 Reyes 17:3
1|¿Qué hizo Dios cuando Elías oró por el hijo muerto de la viuda de Sarepta?|Le devolvió la vida|Lo llevó al templo;Lo envió a Samaria;Lo sepultó en Sarepta|1 Reyes 17:22
1|Según 1 Reyes 18:44, ¿cómo era la nube que vio el criado de Elías subir del mar?|Pequeña, como la palma de la mano|Enorme y negra;Roja como el fuego;Blanca como la nieve|1 Reyes 18:44
2|¿Qué halló Elías a su cabecera después que un ángel lo tocó?|Una torta cocida sobre las ascuas|Pescado asado;Un cordero;Higos secos|1 Reyes 19:6
2|¿Cómo se llamaban las dos columnas de bronce del pórtico del templo?|Jaquín y Boaz|Hiram y Boaz;Obed y Jaquín;Sadoc y Natán|1 Reyes 7:21
1|¿Quién dijo a la mujer de Naamán que el profeta de Samaria podía sanarlo?|Una muchacha israelita cautiva|Un criado del rey;Su propio hijo;Un sacerdote de Siria|2 Reyes 5:2
2|Según 2 Reyes 7:3, ¿cuántos leprosos estaban a la entrada de la puerta?|4|2;7;12|2 Reyes 7:3
2|¿Qué hizo pedazos el rey Ezequías, que había hecho Moisés?|La serpiente de bronce|El becerro de oro;El arca del pacto;La vara de Aarón|2 Reyes 18:4
2|¿Cuántos grados retrocedió la sombra como señal para Ezequías?|10|5;15;20|2 Reyes 20:11
1|¿Qué hizo Eliseo con el manto de Elías junto al Jordán?|Golpeó las aguas y se dividieron|Lo extendió sobre el suelo;Lo lanzó al río;Se lo puso a un criado|2 Reyes 2:14
1|Según 2 Reyes 6:16, ¿qué dijo Eliseo sobre los que estaban con ellos?|Son más que los enemigos|Son menos que los enemigos;Son iguales a los enemigos;Son solo cuatro|2 Reyes 6:16
2|Según 2 Reyes 4:42, ¿cuántos panes de cebada llevó el hombre de Baal-salisa a Eliseo?|20|5;12;50|2 Reyes 4:42
0|¿Cómo llamó Dios a la luz?|Día|Noche;Mañana;Cielo|Génesis 1:5
1|Según Génesis 2:15, ¿para qué puso Jehová al hombre en el huerto de Edén?|Para que lo labrara y lo guardase|Para que lo vendiese;Para que lo dividiese;Para que lo olvidase|Génesis 2:15
1|¿Cómo se llamó el hijo que Dios dio a Adán y Eva en lugar de Abel?|Set|Enoc;Lamec;Noé|Génesis 4:25
1|¿Quién cerró la puerta del arca cuando Noé y su familia entraron?|Jehová|Noé;Sem;Un ángel|Génesis 7:16
2|¿Qué escogió Lot cuando se separó de Abram?|Toda la llanura del Jordán|Las montañas de Hebrón;El desierto de Parán;Las tierras de Egipto|Génesis 13:11
1|¿Cómo se llamaba la sierva egipcia de Sarai?|Agar|Bilha;Zilpa;Tamar|Génesis 16:1
2|Según Génesis 17:12, ¿a los cuántos días debía ser circuncidado todo varón?|8|3;7;12|Génesis 17:12
1|¿Qué derramó Jacob sobre la piedra en Betel?|Aceite|Vino;Agua;Sangre|Génesis 28:18
1|¿Cómo recibió Esaú a Jacob cuando se encontraron después de muchos años?|Lo abrazó y lo besó|Lo atacó con su ejército;Lo ignoró;Lo expulsó de su tierra|Génesis 33:4
2|¿Qué hermano propuso echar a José en una cisterna en vez de matarlo?|Rubén|Judá;Simeón;Leví|Génesis 37:22
1|¿Cómo reaccionó José cuando se dio a conocer a sus hermanos?|Lloró a gritos|Los encarceló;Se enfureció;Huyó|Génesis 45:2
1|¿Quiénes eran los hijos de José bendecidos por Jacob?|Efraín y Manasés|Rubén y Simeón;Judá y Benjamín;Dan y Neftalí|Génesis 48:5
2|¿Cómo se llamaban las parteras hebreas que no obedecieron al faraón?|Sifra y Fúa|Miriam y Jocabed;Sara y Rebeca;Raquel y Lea|Éxodo 1:15
2|¿Cómo se llamaba la esposa de Moisés, hija de Jetro?|Séfora|Miriam;Asenat;Débora|Éxodo 2:21
1|Según Éxodo 3:8, ¿cómo describió Dios la tierra a la que llevaría a su pueblo?|Una tierra que fluye leche y miel|Una tierra de oro y plata;Una tierra de ríos y montes;Una tierra de olivos y trigo|Éxodo 3:8
1|¿Cuál fue la segunda plaga que cayó sobre Egipto?|Ranas|Piojos;Moscas;Langostas|Éxodo 8:6
2|Según Éxodo 14:21, ¿qué hizo que el mar se retirase?|Un recio viento oriental|Un terremoto;Una lluvia fuerte;Un fuego del cielo|Éxodo 14:21
1|¿Qué envió Dios por la tarde para que el pueblo comiera carne en el desierto?|Codornices|Palomas;Peces;Cabritos|Éxodo 16:13
2|Según Éxodo 19:4, ¿cómo dijo Dios que había traído a su pueblo hasta él?|Sobre alas de águilas|En carros de fuego;Sobre camellos veloces;Con grandes ejércitos|Éxodo 19:4
2|¿Qué cubría el arca del pacto, con dos querubines de oro en sus extremos?|El propiciatorio|El velo;El candelabro;El incensario|Éxodo 25:17
1|Según Éxodo 33:11, ¿cómo hablaba Jehová a Moisés?|Cara a cara|En sueños;Por medio de ángeles;Con trompetas|Éxodo 33:11
1|Según Levítico 19:34, ¿cómo debemos tratar al extranjero que mora con nosotros?|Como a un natural de entre nosotros|Como a un enemigo;Como a un siervo;Como a un invitado de paso|Levítico 19:34
1|Según Levítico 19:2, ¿por qué debían ser santos los hijos de Israel?|Porque Jehová su Dios es santo|Porque eran pocos;Porque lo mandaba el rey;Porque el templo era grande|Levítico 19:2
1|Según Levítico 25:10, ¿qué se pregonaría en el año del jubileo?|Libertad|Guerra;Silencio;Ayuno|Levítico 25:10
2|Según Levítico 26:12, ¿qué promete Jehová a su pueblo?|Andar entre ellos y ser su Dios|Darles un rey;Quitarles el trabajo;Enviarles ángeles|Levítico 26:12
1|¿Qué derramó Moisés sobre la cabeza de Aarón para consagrarlo?|El aceite de la unción|Agua del lavacro;Sangre de cordero;Vino de la ofrenda|Levítico 8:12
2|¿Cómo se llama el macho cabrío que se enviaba al desierto en el Día de la Expiación?|Azazel|Moloc;Beelzebú;Dagón|Levítico 16:8
1|Según Números 10:2, ¿de qué eran las dos trompetas que Dios mandó hacer a Moisés?|De plata|De oro;De bronce;De cuernos|Números 10:2
2|Según Números 11:16, ¿cuántos ancianos escogió Moisés para ayudarle con la carga del pueblo?|70|12;40;120|Números 11:16
1|¿Qué dijo Caleb para animar al pueblo a conquistar la tierra?|Subamos luego y tomemos posesión de ella|Volvamos a Egipto;Esperemos a otro rey;Hagamos paz con ellos|Números 13:30
2|¿Quién murió en Cades, según Números 20:1?|Miriam|Aarón;Josué;Eleazar|Números 20:1
2|¿Qué rey amorreo no dejó pasar a Israel por su territorio y salió a pelear contra él?|Sehón|Balac;Agag;Eglón|Números 21:23
2|¿Cómo se llamaba el padre de Balaam?|Beor|Zipor;Amram;Nun|Números 22:5
2|¿Qué pidieron a Moisés las hijas de Zelofehad?|Una heredad entre los hermanos de su padre|Un esposo para cada una;Un campo en Egipto;Una casa en Jerusalén|Números 27:4
1|Según Deuteronomio 4:2, ¿qué no debemos hacer con la palabra que Dios manda?|Añadirle ni quitarle|Callarla ni predicarla;Venderla ni prestarla;Escribirla ni leerla|Deuteronomio 4:2
2|Según Deuteronomio 7:7, ¿cómo era Israel entre todos los pueblos?|El más pequeño|El más numeroso;El más fuerte;El más sabio|Deuteronomio 7:7
1|Según Deuteronomio 8:4, ¿qué no se envejeció sobre Israel en el desierto?|Su vestido|Su tienda;Su cayado;Su bolsa|Deuteronomio 8:4
1|Según Deuteronomio 10:12, ¿qué pide Jehová de ti?|Que le temas, le ames y le sirvas|Que construyas un templo;Que guerrees contra las naciones;Que ofrezcas mil bueyes|Deuteronomio 10:12
1|Según Deuteronomio 28:3, ¿dónde serás bendito?|En la ciudad y en el campo|En el desierto y en el mar;En el templo y en la casa;En la guerra y en la paz|Deuteronomio 28:3
2|Según Deuteronomio 32:4, ¿cómo es la obra de Jehová, la Roca?|Perfecta|Escondida;Pasajera;Pequeña|Deuteronomio 32:4
1|Según Deuteronomio 33:27, ¿qué es para ti el eterno Dios?|Tu refugio|Tu juez;Tu rey;Tu vigilante|Deuteronomio 33:27
2|Según Job 1:7, ¿de dónde venía Satanás cuando se presentó delante de Jehová?|De rodear la tierra y andar por ella|Del cielo más alto;Del desierto de Edom;Del templo de Jehová|Job 1:7
1|¿Qué hacía Job por sus hijos después de sus fiestas?|Ofrecía holocaustos por ellos|Les daba herencia;Los castigaba;Los enviaba lejos|Job 1:5
2|Según Job 2:8, ¿con qué se rascaba Job sus llagas?|Con un tiesto|Con una piedra;Con un cuchillo;Con una vara|Job 2:8
1|Según Job 23:10, ¿cómo saldrá Job cuando Dios lo pruebe?|Como oro|Como plata;Como bronce;Como hierro|Job 23:10
2|Según Job 38:7, ¿quiénes alababan juntas cuando Dios fundaba la tierra?|Las estrellas del alba|Los montes y los valles;Las aguas del mar;Las aves del cielo|Job 38:7
1|¿A quién dijo Dios «Hasta aquí llegarás, y no pasarás adelante»?|Al mar|Al viento;Al fuego;Al río|Job 38:11
2|¿Qué animal marino describe Dios en Job 41?|Leviatán|Behemot;Rahab;Dragón|Job 41:1
2|Según Cantares 2:4, ¿cuál era la bandera del amado sobre ella en la casa del banquete?|El amor|La paz;La victoria;El honor|Cantares 2:4
1|Según Cantares 2:8, ¿sobre qué viene saltando el amado?|Sobre los montes|Sobre el mar;Sobre las nubes;Sobre el desierto|Cantares 2:8
1|Según Cantares 2:16, ¿entre qué flores apacienta el amado?|Entre los lirios|Entre las rosas;Entre los cedros;Entre las palmeras|Cantares 2:16
2|Según Cantares 8:6, ¿como qué pide ser puesta sobre el corazón del amado?|Como un sello|Como una corona;Como una lámpara;Como un collar|Cantares 8:6
0|Según Eclesiastés 3:7, hay tiempo de callar y tiempo de...|Hablar|Cantar;Correr;Dormir|Eclesiastés 3:7
0|Según Eclesiastés 3:8, hay tiempo de guerra y tiempo de...|Paz|Fiesta;Trabajo;Silencio|Eclesiastés 3:8
1|Según Eclesiastés 9:4, ¿qué es mejor que un león muerto?|Un perro vivo|Un lobo hambriento;Un águila libre;Una oveja en el redil|Eclesiastés 9:4
2|Según Eclesiastés 12:11, ¿a qué se comparan las palabras de los sabios?|A aguijones|A espadas;A lámparas;A espejos|Eclesiastés 12:11
2|Según el Salmo 2:4, ¿qué hará el que mora en los cielos ante los reyes que se rebelan?|Se reirá|Callará;Llorará;Se irá|Salmos 2:4
1|Según el Salmo 3:5, ¿por qué despertó el salmista?|Porque Jehová lo sustentaba|Porque lo llamó su criado;Porque salió el sol;Porque oyó un ruido|Salmos 3:5
0|Según el Salmo 4:8, ¿cómo se acostará el salmista?|En paz|Con temor;En silencio;Con prisa|Salmos 4:8
1|Según el Salmo 40:1, ¿cómo esperó el salmista a Jehová?|Pacientemente|Con prisa;En silencio;De rodillas|Salmos 40:1
1|Según el Salmo 63:1, ¿cuándo buscaría el salmista a Dios?|De madrugada|Al anochecer;Al mediodía;En el día de reposo|Salmos 63:1
1|Según el Salmo 20:7, ¿en qué confían algunos?|En carros y en caballos|En oro y plata;En muros y torres;En arcos y flechas|Salmos 20:7
1|Según el Salmo 95:6, ¿cómo debemos adorar delante de Jehová, nuestro Hacedor?|Postrados y arrodillados|De pie y en silencio;Sentados y callados;Corriendo y cantando|Salmos 95:6
2|Según el Salmo 36:9, ¿qué hay con Dios?|El manantial de la vida|El tesoro de la sabiduría;La fuente de los ríos;El monte de la gloria|Salmos 36:9
1|Según Proverbios 3:9, ¿con qué debemos honrar a Jehová?|Con nuestros bienes|Con muchas palabras;Con ayunos largos;Con viajes santos|Proverbios 3:9
2|Según Proverbios 10:12, ¿qué despierta el odio?|Rencillas|Alegrías;Tesoros;Temores|Proverbios 10:12
2|Según Proverbios 11:2, ¿qué viene con la soberbia?|La deshonra|La riqueza;La victoria;La paz|Proverbios 11:2
2|Según Proverbios 25:11, ¿a qué se compara la palabra dicha como conviene?|A manzana de oro con figuras de plata|A una espada de dos filos;A un río de agua viva;A una corona de gloria|Proverbios 25:11
1|Según Proverbios 28:1, ¿cómo está confiado el justo?|Como un león|Como un ciervo;Como un águila;Como una roca|Proverbios 28:1
1|Según Proverbios 14:1, ¿qué edifica la mujer sabia?|Su casa|Una torre;Un muro;Un templo|Proverbios 14:1
0|Según Mateo 1:18, ¿con quién estaba desposada María?|Con José|Con Zacarías;Con Simeón;Con Juan|Mateo 1:18
1|Según Mateo 1:20, ¿cómo le habló el ángel a José?|En sueños|En la sinagoga;Por una carta;En una nube|Mateo 1:20
1|¿A quiénes preguntó Herodes dónde había de nacer el Cristo?|A los principales sacerdotes y a los escribas|A los pastores;A los soldados romanos;A los profetas|Mateo 2:4
1|¿Qué hizo la estrella cuando llegó adonde estaba el niño Jesús?|Se detuvo sobre el lugar|Se apagó;Cayó del cielo;Se movió hacia el oriente|Mateo 2:9
1|¿Cómo volvieron los magos a su tierra?|Por otro camino|Por el mismo camino;Por el mar;Por Jerusalén|Mateo 2:12
2|Según Mateo 25:15, ¿cuántos talentos dio el señor al primer siervo?|5|1;2;10|Mateo 25:15
0|Según Mateo 11:28, ¿qué promete Jesús a los que van a él cansados y cargados?|Descanso|Riquezas;Fama;Poder|Mateo 11:28
0|¿Qué gritó Pedro al empezar a hundirse en el mar?|Señor, sálvame|Maestro, ayúdame;Padre, perdóname;Jesús, espérame|Mateo 14:30
1|Según Mateo 26:15, ¿cuánto le pagaron a Judas por entregar a Jesús?|Treinta piezas de plata|Veinte piezas de plata;Cincuenta piezas de plata;Diez piezas de oro|Mateo 26:15
1|Según Mateo 21:13, ¿cómo dijo Jesús que sería llamada su casa?|Casa de oración|Casa de mercado;Casa de sacrificio;Casa de reyes|Mateo 21:13
1|Según Mateo 28:19, ¿qué mandó Jesús hacer con las naciones?|Hacer discípulos y bautizarlos|Conquistarlas por la espada;Aislarlas del mundo;Enviarles regalos|Mateo 28:19
0|¿Qué hacía Jesús en un lugar desierto, muy de mañana?|Oraba|Dormía;Pescaba;Enseñaba|Marcos 1:35
1|¿Qué tenía enfermo el hombre que Jesús sanó en la sinagoga en día de reposo?|La mano seca|El pie torcido;Los ojos ciegos;La lengua muda|Marcos 3:1
1|Según Marcos 4:31, ¿qué semilla es más pequeña que todas las que hay en la tierra?|El grano de mostaza|La semilla de trigo;El grano de cebada;La semilla de olivo|Marcos 4:31
1|Según Marcos 9:35, ¿qué debe ser el que quiere ser el primero?|El servidor de todos|El juez de todos;El amo de todos;El maestro de todos|Marcos 9:35
0|¿Sobre qué animal entró Jesús en Jerusalén?|Un pollino|Un caballo;Un camello;Un buey|Marcos 11:7
0|¿Qué cantó después de que Pedro negó a Jesús?|El gallo|El cuervo;La paloma;El búho|Marcos 14:72
1|Según Marcos 12:31, ¿cuál es el segundo mandamiento más importante?|Amarás a tu prójimo como a ti mismo|Honra a tu padre y a tu madre;No matarás;Santificarás el día de reposo|Marcos 12:31
2|¿Qué dijo el ciego de Betsaida cuando Jesús lo sanó a medias?|Veo a los hombres como árboles que andan|Veo solo sombras;Veo una gran luz;No veo nada aún|Marcos 8:24
1|Según Lucas 2:1, ¿qué emperador mandó que todo el mundo fuese empadronado?|Augusto César|Nerón;Tiberio;Julio César|Lucas 2:1
1|¿Por qué acostaron a Jesús recién nacido en un pesebre?|No había lugar para ellos en el mesón|No tenían cuna de madera;Era la costumbre de los pastores;Herodes lo ordenó|Lucas 2:7
0|¿Qué dijo el ángel a los pastores para calmarlos?|No temáis|Levantaos;Callad;Volved a casa|Lucas 2:10
1|Según Lucas 2:12, ¿cómo dijo el ángel que hallarían al niño?|Envuelto en pañales y acostado en un pesebre|En un palacio vestido de púrpura;En una cuna de oro;En brazos de un rey|Lucas 2:12
1|Según Lucas 2:19, ¿qué hacía María con todas las cosas que oía sobre su hijo?|Las guardaba en su corazón|Las escribía en un rollo;Las contaba a todos;Las olvidaba|Lucas 2:19
1|¿Qué le pasó a Zacarías por no creer al ángel?|Quedó mudo|Quedó ciego;Quedó sordo;Quedó paralítico|Lucas 1:20
1|¿Qué respondió María al ángel Gabriel?|He aquí la sierva del Señor|No puedo creerlo;Dame una señal;Habla con José|Lucas 1:38
1|¿A quién fue a visitar María después del anuncio del ángel?|A su parienta Elisabet|A Ana la profetisa;A Marta;A Salomé|Lucas 1:39-40
2|¿Cómo se llamaba la profetisa de edad muy avanzada que servía en el templo?|Ana|Elisabet;Débora;Hulda|Lucas 2:36
1|¿De qué profeta leyó Jesús en la sinagoga de Nazaret?|De Isaías|De Jeremías;De Ezequiel;De Daniel|Lucas 4:17
1|¿A qué publicano llamó Jesús, que estaba sentado al banco de los tributos?|A Leví|A Zaqueo;A Nicodemo;A Simón|Lucas 5:27
2|Según Lucas 17:6, ¿qué árbol podría ser trasplantado al mar con fe como un grano de mostaza?|Un sicómoro|Una higuera;Un cedro;Un olivo|Lucas 17:6
0|Según Lucas 23:45, ¿qué se rasgó por la mitad cuando Jesús murió?|El velo del templo|El techo del templo;El altar;La puerta de la ciudad|Lucas 23:45
1|¿Cuándo reconocieron a Jesús los dos discípulos de Emaús?|Al partir el pan|Al verlo llegar;Al oír su voz en el camino;Al ver sus manos|Lucas 24:30
1|¿A quién encontró primero Andrés y lo llevó a Jesús?|A su hermano Simón|A Felipe;A Natanael;A Santiago|Juan 1:41
2|Según Juan 4:18, ¿cuántos maridos había tenido la mujer samaritana?|5|2;3;7|Juan 4:18
2|Según Juan 5:5, ¿cuántos años llevaba enfermo el paralítico junto al estanque de Betesda?|38|12;30;40|Juan 5:5
0|Según Juan 14:15, ¿qué debemos hacer si amamos a Jesús?|Guardar sus mandamientos|Ayunar cada semana;Dar limosna;Construir templos|Juan 14:15
2|¿Qué ungió María de Betania con perfume de nardo?|Los pies de Jesús|La cabeza de Jesús;Las manos de Jesús;El rostro de Jesús|Juan 12:3
0|¿Qué tomó la gente para recibir a Jesús en Jerusalén?|Ramas de palmera|Flores;Mantos de seda;Antorchas|Juan 12:13
0|¿A quién pidió la multitud que soltaran en lugar de Jesús?|A Barrabás|A Pilato;A Caifás;A Herodes|Juan 18:40
1|¿A quién encargó Jesús desde la cruz el cuidado de su madre?|Al discípulo amado|A Pedro;A Santiago;A Tomás|Juan 19:26
1|¿Dónde estaban reunidos los discípulos después de la ascensión de Jesús?|En el aposento alto|En el monte de los Olivos;En la sinagoga;En el huerto|Hechos 1:13
2|Según Hechos 1:3, ¿cuántos días estuvo Jesús con sus discípulos después de resucitar?|40|3;7;50|Hechos 1:3
1|Según Hechos 4:12, ¿qué nombre bajo el cielo da salvación?|El de Jesucristo|El de Moisés;El de Abraham;El de Elías|Hechos 4:12
2|Según Hechos 6:2, ¿para qué fueron escogidos los siete varones?|Para servir a las mesas|Para predicar en el templo;Para cuidar el tesoro;Para guardar las puertas|Hechos 6:2
1|¿Quién guardaba las ropas de los que apedreaban a Esteban?|Un joven llamado Saulo|Pedro;Felipe;Bernabé|Hechos 7:58
1|Según Hechos 12:5, ¿qué hacía la iglesia mientras Pedro estaba en la cárcel?|Orar sin cesar por él|Ayunar en silencio;Huir de Jerusalén;Pedir ayuda a Herodes|Hechos 12:5
2|¿Qué mago resistió a Pablo y a Bernabé en Pafos?|Elimas|Simón;Demetrio;Sceva|Hechos 13:8
1|¿A quién tomó Pablo en Listra para acompañarlo, hijo de una judía creyente?|A Timoteo|A Tito;A Lucas;A Apolos|Hechos 16:1-3
1|¿A quién apeló Pablo para ser juzgado?|A César|A Agripa;A Festo;A Félix|Hechos 25:11
2|¿Cómo se llamaba el viento tempestuoso que azotó la nave de Pablo?|Euroclidón|Boreas;Aquilón;Siroco|Hechos 27:14
1|¿De qué se tenía asido Jacob cuando nació?|Del calcañar de Esaú|De la mano de su madre;Del cuello de Esaú;De la túnica de Esaú|Génesis 25:26
1|¿Cómo describe Génesis 25:27 a Esaú?|Diestro en la caza, hombre del campo|Varón quieto que habitaba en tiendas;Pastor de ovejas;Labrador de la tierra|Génesis 25:27
0|¿A cuál de sus dos hijos amaba más Rebeca?|Jacob|Esaú;José;Benjamín|Génesis 25:28
1|¿Por qué oró Isaac a Jehová por Rebeca?|Porque era estéril|Porque estaba enferma;Porque tenía miedo de Esaú;Porque se había perdido|Génesis 25:21
2|¿Cuántos años tenía Isaac cuando tomó por esposa a Rebeca?|40|20;60;100|Génesis 25:20
2|¿Cuántos años tenía Isaac cuando nacieron Esaú y Jacob?|60|40;80;100|Génesis 25:26
1|¿Con qué se cubrió Jacob las manos y el cuello para parecerse a Esaú?|Con pieles de cabritos|Con lana de ovejas;Con pelo de camello;Con un manto de Esaú|Génesis 27:16
1|¿Qué dijo Isaac al palpar a Jacob disfrazado de Esaú?|La voz es la voz de Jacob, mas las manos son las manos de Esaú|Tus manos son suaves como las de tu hermano;Tu voz es la de Esaú, mas tus manos son de Jacob;Hijo mío, no te conozco|Génesis 27:22
1|¿Adónde le dijo Rebeca a Jacob que huyera de Esaú?|A Harán, a casa de Labán|A Egipto;A Sodoma;A Ur de los caldeos|Génesis 27:43
1|¿Qué nombre puso Jacob al lugar donde soñó con la escalera?|Betel|Peniel;Mahanaim;Siquem|Génesis 28:19
1|¿Qué prometió Jacob darle a Dios en Betel?|El diezmo de todo|Su primer hijo;La mitad de sus ovejas;Un altar de oro|Génesis 28:22
1|¿Dónde conoció Jacob a Raquel?|Junto a un pozo|Junto a un río;En una viña;En la puerta de la ciudad|Génesis 29:10
2|¿Qué hizo Jacob al ver llegar a Raquel con las ovejas de Labán?|Removió la piedra de la boca del pozo|Le regaló un anillo;Tocó el arpa;Le pidió agua|Génesis 29:10
2|¿Cómo describe Génesis 29:17 a Raquel?|De lindo semblante y de hermoso parecer|De ojos tiernos;Mayor que su hermana;De voz suave y dulce|Génesis 29:17
1|¿Qué le robó Raquel a su padre Labán cuando huyeron?|Sus ídolos|Su anillo;Su manto;Sus ovejas|Génesis 31:19
2|¿Dónde escondió Raquel los ídolos de Labán?|En la albarda de un camello|En una tienda vacía;Debajo de una piedra;En un pozo|Génesis 31:34
2|¿Qué parte del cuerpo de Jacob tocó el varón con quien luchó?|El encaje de su muslo|Su hombro;Su cabeza;Su mano derecha|Génesis 32:25
1|Según Génesis 32:28, ¿por qué el nombre de Jacob pasó a ser Israel?|Porque peleó con Dios y con los hombres, y venció|Porque engañó a su hermano;Porque tuvo doce hijos;Porque levantó un altar|Génesis 32:28
1|¿Cómo murió Raquel?|Al dar a luz a Benjamín|De una enfermedad;Picada por una serpiente;De vejez|Génesis 35:18
2|¿Qué nombre le puso Raquel a su hijo menor antes de morir?|Benoni|Benjamín;Rubén;Leví|Génesis 35:18
2|¿Dónde fue sepultada Raquel?|En el camino de Efrata, que es Belén|En la cueva de Macpela;En Harán;En Siquem|Génesis 35:19
2|¿Con qué nombre llamó Agar al Dios que le habló en el desierto?|Tú eres el Dios de la vista|Jehová proveerá;El Dios Todopoderoso;El Dios del cielo|Génesis 16:13
1|¿Qué nombre dio Abraham al lugar donde Dios proveyó el carnero?|Jehová proveerá|Betel;Peniel;Eben-ezer|Génesis 22:14
0|¿Qué nuevo nombre le dio Dios a Sarai?|Sara|Rebeca;Raquel;Agar|Génesis 17:15
1|¿Qué señal del pacto mandó Dios a Abraham y a su descendencia?|La circuncisión|El arco en las nubes;El día de reposo;Una columna de piedra|Génesis 17:11
1|Cuando Abraham intercedió por Sodoma, ¿con cuántos justos terminó su ruego?|Diez|Cincuenta;Veinte;Cinco|Génesis 18:32
2|¿Cuántos años tenía Abram cuando salió de Harán?|75|40;99;100|Génesis 12:4
2|¿Qué edad tenía Abram cuando Jehová le dijo «Yo soy el Dios Todopoderoso»?|99|75;86;100|Génesis 17:1
2|¿Qué edad tenía Abram cuando Agar le dio a luz a Ismael?|86|75;99;100|Génesis 16:16
1|¿A quién envió Abraham a buscar esposa para Isaac?|A su siervo, el más viejo de su casa|A Lot, su sobrino;A Ismael, su hijo;Fue Isaac mismo|Génesis 24:2
1|¿Qué señal pidió el siervo de Abraham para reconocer a la esposa de Isaac?|Que le diera de beber a él y a sus camellos|Que llevara un velo;Que supiera el nombre de Abraham;Que tuviera un cántaro de oro|Génesis 24:14
2|¿Qué hizo Rebeca cuando vio a Isaac por primera vez?|Tomó el velo y se cubrió|Corrió a abrazarlo;Se escondió en la tienda;Le ofreció agua|Génesis 24:65
2|¿Con quién se casó Abraham después de la muerte de Sara?|Cetura|Agar;Milca;Rebeca|Génesis 25:1
2|¿Cuántos años vivió Abraham?|175|120;150;100|Génesis 25:7
2|¿Quiénes sepultaron a Abraham en la cueva de Macpela?|Isaac e Ismael|Isaac y Jacob;Lot e Isaac;Esaú y Jacob|Génesis 25:9
2|¿Cuánto pagó Abraham por el campo y la cueva de Macpela?|400 siclos de plata|30 piezas de plata;100 siclos de oro;Nada, se los regalaron|Génesis 23:16
1|¿Adónde descendió Abram cuando hubo hambre en Canaán?|A Egipto|A Harán;A Moab;A Babilonia|Génesis 12:10
1|¿Qué dijo Abram en Egipto que era Sarai, para protegerse?|Su hermana|Su sierva;Su hija;Una viuda|Génesis 12:13
1|¿Qué soñó José en su primer sueño?|Que los manojos de sus hermanos se inclinaban al suyo|Que el sol y la luna se inclinaban;Siete vacas gordas y siete flacas;Una escalera que llegaba al cielo|Génesis 37:7
1|¿Qué se inclinaba ante José en su segundo sueño?|El sol, la luna y once estrellas|Doce manojos de trigo;Siete vacas gordas;Doce columnas|Génesis 37:9
1|¿Qué hicieron los hermanos con la túnica de José?|La tiñeron con la sangre de un cabrito|La quemaron;La vendieron;La enterraron|Génesis 37:31
0|¿Quién compró a José en Egipto?|Potifar|Faraón;El copero;El panadero|Génesis 39:1
2|¿Qué cargo tenía Potifar en Egipto?|Capitán de los de la guardia|Copero del rey;Sacerdote de On;Panadero del rey|Génesis 39:1
1|¿Por qué metieron a José en la cárcel?|La mujer de Potifar lo acusó falsamente|Robó una copa de plata;Desobedeció a Faraón;Interpretó mal un sueño|Génesis 39:19-20
2|¿Qué soñó el panadero de Faraón?|Tres canastillos y las aves comían de ellos|Una vid con tres sarmientos;Siete espigas llenas;Siete vacas flacas|Génesis 40:17
2|¿Cuánto tiempo pasó desde que salió el copero hasta el sueño de Faraón?|Dos años|Siete años;Un mes;Diez años|Génesis 41:1
2|¿Qué nombre le puso Faraón a José?|Zafnat-panea|Potifera;Asenat;Ramesés|Génesis 41:45
2|¿Cómo llamó José a su primer hijo, porque Dios le hizo olvidar su trabajo?|Manasés|Efraín;Benjamín;Rubén|Génesis 41:51
2|¿Qué hermano se ofreció a quedarse como siervo de José en lugar de Benjamín?|Judá|Rubén;Simeón;Leví|Génesis 44:33
2|¿Dónde se escondió Saúl cuando lo iban a proclamar rey?|Entre el bagaje|En una cueva;Detrás del altar;En el campo|1 Samuel 10:22
2|¿Cómo se llamaba el padre de Saúl?|Cis|Isaí;Elcana;Abner|1 Samuel 9:1-2
1|¿De qué tribu era Saúl?|Benjamín|Judá;Leví;Efraín|1 Samuel 9:21
2|¿Qué hizo Saúl en Gilgal, sin esperar a Samuel?|Ofreció el holocausto|Ungió a otro rey;Derribó el altar;Huyó del ejército|1 Samuel 13:9
1|¿Qué hijo de Saúl atacó a los filisteos solo con su paje de armas?|Jonatán|Abner;Isboset;Abinadab|1 Samuel 14:1
2|¿Qué tomó David de junto a la cabecera de Saúl mientras dormía?|La lanza y la botija de agua|Su corona;Su espada;Su manto real|1 Samuel 26:12
2|¿Quién llevó a David ante Saúl con la cabeza del filisteo en la mano?|Abner|Jonatán;Samuel;Joab|1 Samuel 17:57
1|¿Cómo murió el rey Saúl en la batalla del monte Gilboa?|Tomó su espada y se echó sobre ella|Lo mató Goliat;Cayó de su caballo;Lo mató David|1 Samuel 31:4
2|¿Cómo se llamaba la esposa de Amán?|Zeres|Vasti;Hadasa;Abigail|Ester 5:10
2|¿En casa de quién posó Pedro muchos días en Jope?|De Simón, curtidor|De Cornelio;De Lidia;De Aquila|Hechos 9:43
2|¿Qué paralítico de Lida, que llevaba ocho años en cama, sanó Pedro?|Eneas|Bartimeo;Malco;Agabo|Hechos 9:34
1|¿Qué hombre de Samaria quiso comprar con dinero el poder de dar el Espíritu Santo?|Simón|Elimas;Demetrio;Esceva|Hechos 8:18
2|¿Qué le respondió Pedro a Simón cuando le ofreció dinero?|Tu dinero perezca contigo|Vete en paz;Levántate y anda;Sígueme|Hechos 8:20
2|¿Cuántas personas estaban reunidas cuando Pedro propuso elegir un sustituto de Judas?|Como ciento veinte|Doce;Setenta;Quinientas|Hechos 1:15
2|¿A qué hora subían Pedro y Juan al templo cuando sanaron al cojo?|A la hora novena, la de la oración|A la hora tercera;A la hora sexta;Al amanecer|Hechos 3:1
2|¿Qué procónsul creyó al ver lo que le pasó al mago Elimas?|Sergio Paulo|Galión;Félix;Festo|Hechos 13:12
2|¿Quién dejó a Pablo y Bernabé en Perge y volvió a Jerusalén?|Juan Marcos|Timoteo;Silas;Tito|Hechos 13:13
1|¿En qué ciudad apedrearon a Pablo y lo dejaron por muerto?|Listra|Derbe;Iconio;Atenas|Hechos 14:19
2|¿Por qué se separaron Pablo y Bernabé?|No se pusieron de acuerdo en llevar a Juan Marcos|Discutieron sobre la ley;Bernabé se enfermó;Pablo fue llevado preso|Hechos 15:39
0|¿Qué hacían Pablo y Silas a medianoche en la cárcel de Filipos?|Oraban y cantaban himnos a Dios|Dormían;Planeaban escapar;Lloraban|Hechos 16:25
1|¿Qué preguntó el carcelero de Filipos a Pablo y Silas?|¿Qué es menester que yo haga para ser salvo?|¿Quiénes sois vosotros?;¿Por qué cantáis?;¿Adónde iréis ahora?|Hechos 16:30
2|¿Por qué metieron presos a Pablo y Silas en Filipos?|Pablo echó fuera un espíritu de adivinación de una muchacha|Predicaron en la sinagoga;No pagaron el tributo;Entraron al templo de Diana|Hechos 16:18-19
2|¿En qué lugar de Atenas habló Pablo a los atenienses?|En el Areópago|En la sinagoga de Corinto;En el templo de Diana;En el foro de Roma|Hechos 17:22
2|¿Qué platero de Éfeso alborotó a la ciudad contra Pablo?|Demetrio|Alejandro;Elimas;Tértulo|Hechos 19:24
2|¿Qué pasaba cuando llevaban sobre los enfermos los pañuelos de Pablo?|Las enfermedades se iban de ellos|Se dormían profundamente;No pasaba nada;Se iban de la ciudad|Hechos 19:12
2|¿Qué profeta se ató los pies y las manos con el cinto de Pablo?|Agabo|Silas;Ananías;Felipe|Hechos 21:10-11
1|¿Qué ciudadanía tenía Pablo, que hizo que no lo azotaran?|Romana|Griega;Egipcia;Persa|Hechos 22:25
2|¿Quién avisó del plan de los judíos para matar a Pablo?|El hijo de la hermana de Pablo|Silas;Bernabé;Un centurión|Hechos 23:16
2|¿Qué gobernador tuvo preso a Pablo en Cesarea durante dos años?|Félix|Festo;Pilato;Galión|Hechos 24:27
2|¿Qué principal de la isla de Malta tenía al padre enfermo, y Pablo lo sanó?|Publio|Julio;Festo;Aristarco|Hechos 28:8
2|¿Qué centurión de la compañía Augusta llevó a Pablo preso a Italia?|Julio|Cornelio;Publio;Lisias|Hechos 27:1
2|¿A qué ancianos hizo llamar Pablo a Mileto para despedirse?|A los de la iglesia de Éfeso|A los de Jerusalén;A los de Roma;A los de Corinto|Hechos 20:17
0|¿Qué árbol del huerto les prohibió Dios a Adán y Eva?|El árbol de la ciencia del bien y del mal|El árbol de la vida;El olivo;La higuera|Génesis 2:17
0|¿Con qué se cubrieron Adán y Eva cuando se vieron desnudos?|Con hojas de higuera|Con pieles de oveja;Con hojas de palmera;Con lino fino|Génesis 3:7
0|¿Sobre qué montes reposó el arca de Noé?|Los montes de Ararat|El monte Sinaí;El monte Carmelo;El monte de los Olivos|Génesis 8:4
0|¿Qué soñó Faraón, que José le interpretó?|Siete vacas gordas y siete flacas|Doce estrellas que se inclinaban;Una escalera al cielo;Una gran estatua|Génesis 41:2-4
0|¿Quién sacó al niño Moisés de las aguas del río?|La hija de Faraón|Su madre;Una partera hebrea;Su hermano Aarón|Éxodo 2:5
0|¿Cómo se llamó el hijo que Dios le dio a Ana?|Samuel|Saúl;David;Elí|1 Samuel 1:20
0|¿Cómo respondió el niño Samuel cuando Jehová lo llamó por cuarta vez?|«Habla, que tu siervo oye»|«Aquí estoy, Elí»;«Déjame dormir»;«¿Quién eres, Señor?»|1 Samuel 3:10
1|¿Qué hicieron los de Nínive al oír la predicación de Jonás?|Creyeron a Dios, ayunaron y se vistieron de saco|Huyeron de la ciudad;Echaron a Jonás al mar;Hicieron una gran fiesta|Jonás 3:5
0|¿Qué propuso Nehemías reedificar en Jerusalén?|El muro de la ciudad|El templo de Salomón;El palacio del rey;La torre de Babel|Nehemías 2:17
0|¿Qué dijo la voz del cielo cuando Jesús fue bautizado?|«Este es mi Hijo amado, en el cual tengo contentamiento»|«Este es el profeta que había de venir»;«Escuchad a Juan el Bautista»;«Este es el rey de los judíos»|Mateo 3:17
0|¿Qué otros dos hermanos pescadores llamó Jesús después de Pedro y Andrés?|Jacobo y Juan|Felipe y Bartolomé;Tomás y Mateo;Simón y Judas|Mateo 4:21
0|¿En qué trabajó el hijo pródigo cuando lo gastó todo?|En apacentar cerdos|En pescar;En cuidar ovejas;En cargar piedras|Lucas 15:15
0|Según Gálatas 5:22, ¿cuál es el primer fruto del Espíritu que se nombra?|La caridad|El gozo;La paz;La fe|Gálatas 5:22
1|¿En qué libro está este versículo? «Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.»|Juan|Lucas;Hechos;Marcos|Juan 3:16
1|¿En qué libro está este versículo? «Jehová es mi pastor; nada me faltará.»|Salmos|Proverbios;Cantares;Job|Salmos 23:1
1|¿En qué libro está este versículo? «Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia.»|Proverbios|Salmos;Eclesiastés;Cantares|Proverbios 3:5
1|¿En qué libro está este versículo? «Reconócelo en todos tus caminos, y él enderezará tus veredas.»|Proverbios|Job;Eclesiastés;Salmos|Proverbios 3:6
1|¿En qué libro está este versículo? «Mas los que esperan á Jehová tendrán nuevas fuerzas; levantarán las alas como águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.»|Isaías|Ezequiel;Daniel;Sofonías|Isaías 40:31
1|¿En qué libro está este versículo? «Todo lo puedo en Cristo que me fortalece.»|Filipenses|3 Juan;Santiago;Gálatas|Filipenses 4:13
1|¿En qué libro está este versículo? «Y sabemos que á los que á Dios aman, todas las cosas les ayudan á bien, es á saber, á los que conforme al propósito son llamados.»|Romanos|2 Juan;Hebreos;2 Pedro|Romanos 8:28
1|¿En qué libro está este versículo? «Nun. Lámpara es á mis pies tu palabra, y lumbrera á mi camino.»|Salmos|Proverbios;Job;Eclesiastés|Salmos 119:105
1|¿En qué libro está este versículo? «Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.»|Jeremías|Daniel;Malaquías;Isaías|Jeremías 29:11
1|¿En qué libro está este versículo? «Clama á mí, y te responderé, y te enseñaré cosas grandes y dificultosas que tú no sabes.»|Jeremías|Nahúm;Abdías;Hageo|Jeremías 33:3
1|¿En qué libro está este versículo? «No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi…»|Isaías|Jonás;Nahúm;Sofonías|Isaías 41:10
1|¿En qué libro está este versículo? «Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.»|Josué|Esdras;2 Samuel;2 Reyes|Josué 1:9
1|¿En qué libro está este versículo? «Venid á mí todos los que estáis trabajados y cargados, que yo os haré descansar.»|Mateo|Juan;Lucas;Hechos|Mateo 11:28
1|¿En qué libro está este versículo? «Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.»|Salmos|Cantares;Proverbios;Job|Salmos 46:1
2|¿En qué libro está este versículo? «Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias.»|Lamentaciones|Daniel;Jeremías;Sofonías|Lamentaciones 3:22
2|¿En qué libro está este versículo? «Nuevas son cada mañana; grande es tu fidelidad.»|Lamentaciones|Amós;Miqueas;Oseas|Lamentaciones 3:23
1|¿En qué libro está este versículo? «Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.»|Mateo|Lucas;Marcos;Hechos|Mateo 6:33
2|¿En qué libro está este versículo? «El que no ama, no conoce á Dios; porque Dios es amor.»|1 Juan|1 Corintios;2 Timoteo;Gálatas|1 Juan 4:8
2|¿En qué libro está este versículo? «Porque no nos ha dado Dios el espíritu de temor, sino el de fortaleza, y de amor, y de templanza.»|2 Timoteo|1 Pedro;3 Juan;2 Tesalonicenses|2 Timoteo 1:7
1|¿En qué libro está este versículo? «Es pues la fe la sustancia de las cosas que se esperan, la demostración de las cosas que no se ven.»|Hebreos|3 Juan;Filipenses;Apocalipsis|Hebreos 11:1
1|¿En qué libro está este versículo? «Jesucristo es el mismo ayer, y hoy, y por los siglos.»|Hebreos|3 Juan;1 Timoteo;Judas|Hebreos 13:8
1|¿En qué libro está este versículo? «Lleguémonos pues confiadamente al trono de la gracia, para alcanzar misericordia, y hallar gracia para el oportuno socorro.»|Hebreos|3 Juan;2 Corintios;1 Juan|Hebreos 4:16
1|¿En qué libro está este versículo? «Encomienda á Jehová tu camino, y espera en él; y él hará.»|Salmos|Proverbios;Eclesiastés;Job|Salmos 37:5
1|¿En qué libro está este versículo? «Pon asimismo tu delicia en Jehová, y él te dará las peticiones de tu corazón.»|Salmos|Job;Eclesiastés;Proverbios|Salmos 37:4
1|¿En qué libro está este versículo? «Jesús le dice: Yo soy el camino, y la verdad, y la vida: nadie viene al Padre, sino por mí.»|Juan|Mateo;Hechos;Marcos|Juan 14:6
1|¿En qué libro está este versículo? «La paz os dejo, mi paz os doy: no como el mundo la da, yo os la doy. No se turbe vuestro corazón, ni tenga miedo.»|Juan|Hechos;Marcos;Lucas|Juan 14:27
1|¿En qué libro está este versículo? «No se turbe vuestro corazón: creéis en Dios, creed también en mí.»|Juan|Mateo;Hechos;Marcos|Juan 14:1
1|¿En qué libro está este versículo? «Yo soy la vid, vosotros los pámpanos: el que está en mí, y yo en él, éste lleva mucho fruto; porque sin mí nada podéis hacer.»|Juan|Hechos;Marcos;Lucas|Juan 15:5
1|¿En qué libro está este versículo? «Y hablóles Jesús otra vez, diciendo: Yo soy la luz del mundo: el que me sigue, no andará en tinieblas, mas tendrá la lumbre de la vida.»|Juan|Marcos;Mateo;Lucas|Juan 8:12
1|¿En qué libro está este versículo? «Y conoceréis la verdad, y la verdad os libertará.»|Juan|Lucas;Marcos;Mateo|Juan 8:32
1|¿En qué libro está este versículo? «Dícele Jesús: Yo soy la resurrección y la vida: el que cree en mí, aunque esté muerto, vivirá.»|Juan|Hechos;Marcos;Lucas|Juan 11:25
1|¿En qué libro está este versículo? «Yo soy el buen pastor: el buen pastor su vida da por las ovejas.»|Juan|Marcos;Lucas;Hechos|Juan 10:11
1|¿En qué libro está este versículo? «En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.»|Juan|Mateo;Hechos;Marcos|Juan 1:1
1|¿En qué libro está este versículo? «Un mandamiento nuevo os doy: Que os améis unos á otros: como os he amado, que también os améis los unos á los otros.»|Juan|Lucas;Hechos;Marcos|Juan 13:34
1|¿En qué libro está este versículo? «Estas cosas os he hablado, para que en mí tengáis paz. En el mundo tendréis aflicción: mas confiad, yo he vencido al mundo.»|Juan|Marcos;Lucas;Hechos|Juan 16:33
1|¿En qué libro está este versículo? «Y no os conforméis á este siglo; mas reformaos por la renovación de vuestro entendimiento, para que experimentéis cuál sea la buena voluntad de Dios…»|Romanos|Santiago;Judas;1 Tesalonicenses|Romanos 12:2
1|¿En qué libro está este versículo? «Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros.»|Romanos|Hebreos;Santiago;Judas|Romanos 5:8
1|¿En qué libro está este versículo? «Porque la paga del pecado es muerte: mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro.»|Romanos|Filemón;Judas;1 Juan|Romanos 6:23
1|¿En qué libro está este versículo? «Que si confesares con tu boca al Señor Jesús, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo.»|Romanos|3 Juan;2 Tesalonicenses;Hebreos|Romanos 10:9
1|¿En qué libro está este versículo? «¿Pues qué diremos á esto? Si Dios por nosotros, ¿quién contra nosotros?»|Romanos|Tito;1 Timoteo;1 Tesalonicenses|Romanos 8:31
1|¿En qué libro está este versículo? «Y el Dios de esperanza os llene de todo gozo y paz creyendo, para que abundéis en esperanza por la virtud del Espíritu Santo.»|Romanos|Tito;Colosenses;2 Tesalonicenses|Romanos 15:13
1|¿En qué libro está este versículo? «Por cuanto todos pecaron, y están destituídos de la gloria de Dios;»|Romanos|Santiago;1 Pedro;2 Tesalonicenses|Romanos 3:23
2|¿En qué libro está este versículo? «Con Cristo estoy juntamente crucificado, y vivo, no ya yo, mas vive Cristo en mí: y lo que ahora vivo en la carne, lo vivo en la fe del Hijo de Dios…»|Gálatas|3 Juan;Romanos;1 Juan|Gálatas 2:20
2|¿En qué libro está este versículo? «No nos cansemos, pues, de hacer bien; que á su tiempo segaremos, si no hubiéremos desmayado.»|Gálatas|3 Juan;2 Tesalonicenses;Efesios|Gálatas 6:9
2|¿En qué libro está este versículo? «Estad, pues, firmes en la libertad con que Cristo nos hizo libres, y no volváis otra vez á ser presos en el yugo de servidumbre.»|Gálatas|2 Tesalonicenses;2 Pedro;1 Corintios|Gálatas 5:1
1|¿En qué libro está este versículo? «Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios:»|Efesios|Santiago;2 Timoteo;3 Juan|Efesios 2:8
1|¿En qué libro está este versículo? «Porque somos hechura suya, criados en Cristo Jesús para buenas obras, las cuales Dios preparó para que anduviésemos en ellas.»|Efesios|1 Tesalonicenses;Filemón;1 Juan|Efesios 2:10
1|¿En qué libro está este versículo? «Antes sed los unos con los otros benignos, misericordiosos, perdonándoos los unos á los otros, como también Dios os perdonó en Cristo.»|Efesios|3 Juan;Tito;Filipenses|Efesios 4:32
1|¿En qué libro está este versículo? «Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias.»|Filipenses|1 Timoteo;2 Tesalonicenses;3 Juan|Filipenses 4:6
1|¿En qué libro está este versículo? «Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús.»|Filipenses|1 Juan;2 Juan;1 Timoteo|Filipenses 4:7
1|¿En qué libro está este versículo? «Mi Dios, pues, suplirá todo lo que os falta conforme á sus riquezas en gloria en Cristo Jesús.»|Filipenses|1 Corintios;Apocalipsis;3 Juan|Filipenses 4:19
1|¿En qué libro está este versículo? «Estando confiado de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo;»|Filipenses|Romanos;3 Juan;2 Juan|Filipenses 1:6
1|¿En qué libro está este versículo? «Gozaos en el Señor siempre: otra vez digo: Que os gocéis.»|Filipenses|2 Tesalonicenses;Colosenses;Judas|Filipenses 4:4
2|¿En qué libro está este versículo? «Y todo lo que hagáis, hacedlo de ánimo, como al Señor, y no á los hombres;»|Colosenses|Efesios;Apocalipsis;2 Juan|Colosenses 3:23
2|¿En qué libro está este versículo? «Poned la mira en las cosas de arriba, no en las de la tierra.»|Colosenses|Filipenses;Santiago;Apocalipsis|Colosenses 3:2
2|¿En qué libro está este versículo? «Estad siempre gozosos.»|1 Tesalonicenses|3 Juan;2 Tesalonicenses;1 Pedro|1 Tesalonicenses 5:16
2|¿En qué libro está este versículo? «Orad sin cesar.»|1 Tesalonicenses|2 Tesalonicenses;2 Timoteo;Romanos|1 Tesalonicenses 5:17
2|¿En qué libro está este versículo? «Dad gracias en todo; porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.»|1 Tesalonicenses|1 Corintios;Filemón;Santiago|1 Tesalonicenses 5:18
2|¿En qué libro está este versículo? «De modo que si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas.»|2 Corintios|Filemón;1 Juan;1 Tesalonicenses|2 Corintios 5:17
2|¿En qué libro está este versículo? «Y me ha dicho: Bástate mi gracia; porque mi potencia en la flaqueza se perfecciona. Por tanto, de buena gana me gloriaré más bien en mis flaquezas…»|2 Corintios|2 Tesalonicenses;1 Tesalonicenses;1 Timoteo|2 Corintios 12:9
2|¿En qué libro está este versículo? «(Porque por fe andamos, no por vista;)»|2 Corintios|Efesios;Romanos;2 Tesalonicenses|2 Corintios 5:7
2|¿En qué libro está este versículo? «La caridad es sufrida, es benigna; la caridad no tiene envidia, la caridad no hace sinrazón, no se ensancha;»|1 Corintios|1 Juan;Filemón;1 Timoteo|1 Corintios 13:4
2|¿En qué libro está este versículo? «Y ahora permanecen la fe, la esperanza, y la caridad, estas tres: empero la mayor de ellas es la caridad.»|1 Corintios|Judas;1 Pedro;1 Juan|1 Corintios 13:13
2|¿En qué libro está este versículo? «No os ha tomado tentación, sino humana: mas fiel es Dios, que no os dejará ser tentados más de lo que podéis llevar; antes dará también juntamente…»|1 Corintios|Filipenses;Apocalipsis;Filemón|1 Corintios 10:13
2|¿En qué libro está este versículo? «Todas vuestras cosas sean hechas con caridad.»|1 Corintios|Gálatas;2 Juan;1 Timoteo|1 Corintios 16:14
2|¿En qué libro está este versículo? «Así que, hermanos míos amados, estad firmes y constantes, creciendo en la obra del Señor siempre, sabiendo que vuestro trabajo en el Señor no es vano.»|1 Corintios|Romanos;Filipenses;Judas|1 Corintios 15:58
1|¿En qué libro está este versículo? «Y si alguno de vosotros tiene falta de sabiduría, demándela á Dios, el cual da á todos abundantemente, y no zahiere; y le será dada.»|Santiago|3 Juan;Gálatas;1 Juan|Santiago 1:5
1|¿En qué libro está este versículo? «Hermanos míos, tened por sumo gozo cuando cayereis en diversas tentaciones;»|Santiago|1 Corintios;2 Timoteo;Gálatas|Santiago 1:2
1|¿En qué libro está este versículo? «Toda buena dádiva y todo don perfecto es de lo alto, que desciende del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.»|Santiago|Colosenses;1 Timoteo;2 Corintios|Santiago 1:17
2|¿En qué libro está este versículo? «Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros.»|1 Pedro|2 Corintios;Santiago;Tito|1 Pedro 5:7
2|¿En qué libro está este versículo? «Mas vosotros sois linaje escogido, real sacerdocio, gente santa, pueblo adquirido, para que anunciéis las virtudes de aquel que os ha llamado de las…»|1 Pedro|2 Juan;Judas;Gálatas|1 Pedro 2:9
2|¿En qué libro está este versículo? «El Señor no tarda su promesa, como algunos la tienen por tardanza; sino que es paciente para con nosotros, no queriendo que ninguno perezca, sino que…»|2 Pedro|3 Juan;Efesios;Judas|2 Pedro 3:9
2|¿En qué libro está este versículo? «Si confesamos nuestros pecados, él es fiel y justo para que nos perdone nuestros pecados, y nos limpie de toda maldad.»|1 Juan|2 Pedro;Santiago;1 Pedro|1 Juan 1:9
2|¿En qué libro está este versículo? «Nosotros le amamos á él, porque él nos amó primero.»|1 Juan|Efesios;Gálatas;2 Timoteo|1 Juan 4:19
1|¿En qué libro está este versículo? «He aquí, yo estoy á la puerta y llamo: si alguno oyere mi voz y abriere la puerta, entraré á él, y cenaré con él, y él conmigo.»|Apocalipsis|3 Juan;2 Tesalonicenses;Romanos|Apocalipsis 3:20
1|¿En qué libro está este versículo? «Y limpiará Dios toda lágrima de los ojos de ellos; y la muerte no será más; y no habrá más llanto, ni clamor, ni dolor: porque las primeras cosas son…»|Apocalipsis|1 Juan;Efesios;Filemón|Apocalipsis 21:4
2|¿En qué libro está este versículo? «Oh hombre, él te ha declarado qué sea lo bueno, y qué pida de ti Jehová: solamente hacer juicio, y amar misericordia, y humillarte para andar con tu…»|Miqueas|Ezequiel;Oseas;Lamentaciones|Miqueas 6:8
2|¿En qué libro está este versículo? «Entonces respondió y hablóme, diciendo: Esta es palabra de Jehová á Zorobabel, en que se dice: No con ejército, ni con fuerza, sino con mi espíritu…»|Zacarías|Habacuc;Ezequiel;Jeremías|Zacarías 4:6
2|¿En qué libro está este versículo? «Jehová en medio de ti, poderoso, él salvará; gozaráse sobre ti con alegría, callará de amor, se regocijará sobre ti con cantar.»|Sofonías|Jeremías;Miqueas;Habacuc|Sofonías 3:17
2|¿En qué libro está este versículo? «Bueno es Jehová para fortaleza en el día de la angustia; y conoce á los que en él confían.»|Nahúm|Zacarías;Miqueas;Abdías|Nahúm 1:7
2|¿En qué libro está este versículo? «Jehová el Señor es mi fortaleza, el cual pondrá mis pies como de ciervas, y me hará andar sobre mis alturas. Al jefe de los cantores sobre mis…»|Habacuc|Zacarías;Daniel;Isaías|Habacuc 3:19
2|¿En qué libro está este versículo? «Traed todos los diezmos al alfolí, y haya alimento en mi casa; y probadme ahora en esto, dice Jehová de los ejércitos, si no os abriré las ventanas…»|Malaquías|Oseas;Amós;Zacarías|Malaquías 3:10
2|¿En qué libro está este versículo? «Y será que después de esto, derramaré mi Espíritu sobre toda carne, y profetizarán vuestros hijos y vuestras hijas; vuestros viejos soñarán sueños, y…»|Joel|Jeremías;Zacarías;Ezequiel|Joel 2:28
1|¿En qué libro está este versículo? «Tú le guardarás en completa paz, cuyo pensamiento en ti persevera; porque en ti se ha confiado.»|Isaías|Jeremías;Miqueas;Lamentaciones|Isaías 26:3
1|¿En qué libro está este versículo? «Cuando pasares por las aguas, yo seré contigo; y por los ríos, no te anegarán. Cuando pasares por el fuego, no te quemarás, ni la llama arderá en ti.»|Isaías|Oseas;Zacarías;Abdías|Isaías 43:2
1|¿En qué libro está este versículo? «Mas él herido fué por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados.»|Isaías|Sofonías;Amós;Miqueas|Isaías 53:5
1|¿En qué libro está este versículo? «Porque un niño nos es nacido, hijo nos es dado; y el principado sobre su hombro: y llamaráse su nombre Admirable, Consejero, Dios fuerte, Padre…»|Isaías|Miqueas;Habacuc;Lamentaciones|Isaías 9:6
1|¿En qué libro está este versículo? «Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dijo Jehová.»|Isaías|Jeremías;Abdías;Jonás|Isaías 55:8
1|¿En qué libro está este versículo? «Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre.»|Isaías|Ezequiel;Zacarías;Amós|Isaías 40:8
1|¿En qué libro está este versículo? «Venid luego, dirá Jehová, y estemos á cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos: si fueren rojos como el…»|Isaías|Hageo;Joel;Lamentaciones|Isaías 1:18
1|¿En qué libro está este versículo? «Bendito el varón que se fía en Jehová, y cuya confianza es Jehová.»|Jeremías|Oseas;Hageo;Isaías|Jeremías 17:7
1|¿En qué libro está este versículo? «Jehová se manifestó á mí ya mucho tiempo há, diciendo: Con amor eterno te he amado; por tanto te soporté con misericordia.»|Jeremías|Nahúm;Oseas;Daniel|Jeremías 31:3
2|¿En qué libro está este versículo? «Y os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros; y quitaré de vuestra carne el corazón de piedra, y os daré corazón de carne.»|Ezequiel|Nahúm;Hageo;Jeremías|Ezequiel 36:26
2|¿En qué libro está este versículo? «Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos: que Jehová tu Dios es el que va contigo: no te dejará ni te desamparará.»|Deuteronomio|Éxodo;Números;Génesis|Deuteronomio 31:6
2|¿En qué libro está este versículo? «Y amarás á Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todo tu poder.»|Deuteronomio|Números;Génesis;Éxodo|Deuteronomio 6:5
1|¿En qué libro está este versículo? «Y si mal os parece servir á Jehová, escogeos hoy á quién sirváis; si á los dioses á quienes sirvieron vuestros padres, cuando estuvieron de esotra…»|Josué|2 Samuel;Ester;Nehemías|Josué 24:15
2|¿En qué libro está este versículo? «Jehová te bendiga, y te guarde:»|Números|Génesis;Deuteronomio;Éxodo|Números 6:24
2|¿En qué libro está este versículo? «Si se humillare mi pueblo, sobre los cuales ni nombre es invocado, y oraren, y buscaren mi rostro, y se convirtieren de sus malos caminos; entonces…»|2 Crónicas|1 Reyes;Jueces;Nehemías|2 Crónicas 7:14
2|¿En qué libro está este versículo? «Díjoles luego: Id, comed grosuras, y bebed vino dulce, y enviad porciones á los que no tienen prevenido; porque día santo es á nuestro Señor: y no os…»|Nehemías|2 Crónicas;Esdras;Josué|Nehemías 8:10
1|¿En qué libro está este versículo? «Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?»|Salmos|Cantares;Job;Eclesiastés|Salmos 27:1
1|¿En qué libro está este versículo? «Gustad, y ved que es bueno Jehová: dichoso el hombre que confiará en él.»|Salmos|Eclesiastés;Proverbios;Cantares|Salmos 34:8
1|¿En qué libro está este versículo? «Crea en mí, oh Dios, un corazón limpio; y renueva un espíritu recto dentro de mí.»|Salmos|Eclesiastés;Job;Proverbios|Salmos 51:10
1|¿En qué libro está este versículo? «El que habita al abrigo del Altísimo, morará bajo la sombra del Omnipotente.»|Salmos|Cantares;Proverbios;Job|Salmos 91:1
1|¿En qué libro está este versículo? «Entrad por sus puertas con reconocimiento, por sus atrios con alabanza: alabadle, bendecid su nombre.»|Salmos|Eclesiastés;Job;Cantares|Salmos 100:4
1|¿En qué libro está este versículo? «Este es el día que hizo Jehová: nos gozaremos y alegraremos en él.»|Salmos|Proverbios;Job;Cantares|Salmos 118:24
1|¿En qué libro está este versículo? «Alzaré mis ojos á los montes, de donde vendrá mi socorro.»|Salmos|Proverbios;Eclesiastés;Job|Salmos 121:1
1|¿En qué libro está este versículo? «Mi socorro viene de Jehová, que hizo los cielos y la tierra.»|Salmos|Cantares;Eclesiastés;Job|Salmos 121:2
1|¿En qué libro está este versículo? «Te alabaré; porque formidables, maravillosas son tus obras: estoy maravillado, y mi alma lo conoce mucho.»|Salmos|Job;Eclesiastés;Cantares|Salmos 139:14
1|¿En qué libro está este versículo? «El sana á los quebrantados de corazón, y liga sus heridas.»|Salmos|Cantares;Job;Eclesiastés|Salmos 147:3
1|¿En qué libro está este versículo? «Me mostrarás la senda de la vida: hartura de alegrías hay con tu rostro; deleites en tu diestra para siempre.»|Salmos|Cantares;Proverbios;Eclesiastés|Salmos 16:11
1|¿En qué libro está este versículo? «En el día que temo, yo en ti confío.»|Salmos|Eclesiastés;Job;Cantares|Salmos 56:3
1|¿En qué libro está este versículo? «Porque sol y escudo es Jehová Dios: gracia y gloria dará Jehová: no quitará el bien á los que en integridad andan.»|Salmos|Cantares;Proverbios;Job|Salmos 84:11
1|¿En qué libro está este versículo? «Enséñanos de tal modo á contar nuestros días, que traigamos al corazón sabiduría.»|Salmos|Proverbios;Eclesiastés;Cantares|Salmos 90:12
1|¿En qué libro está este versículo? «Porque un momento será su furor; mas en su voluntad está la vida: por la tarde durará el lloro, y á la mañana vendrá la alegría.»|Salmos|Eclesiastés;Cantares;Proverbios|Salmos 30:5
1|¿En qué libro está este versículo? «Estad quietos, y conoced que yo soy Dios: ensalzado he de ser entre las gentes, ensalzado seré en la tierra.»|Salmos|Eclesiastés;Job;Cantares|Salmos 46:10
1|¿En qué libro está este versículo? «En mi corazón he guardado tus dichos, para no pecar contra ti.»|Salmos|Eclesiastés;Proverbios;Cantares|Salmos 119:11
1|¿En qué libro está este versículo? «Si Jehová no edificare la casa, en vano trabajan los que la edifican: si Jehová no guardare la ciudad, en vano vela la guarda.»|Salmos|Proverbios;Eclesiastés;Cantares|Salmos 127:1
1|¿En qué libro está este versículo? «¡Mirad cuán bueno y cuán delicioso es habitar los hermanos igualmente en uno!»|Salmos|Proverbios;Cantares;Eclesiastés|Salmos 133:1
1|¿En qué libro está este versículo? «Todo lo que respira alabe á JAH. Aleluya.»|Salmos|Eclesiastés;Proverbios;Job|Salmos 150:6
1|¿En qué libro está este versículo? «Encomienda á Jehová tus obras, y tus pensamientos serán afirmados.»|Proverbios|Salmos;Eclesiastés;Job|Proverbios 16:3
1|¿En qué libro está este versículo? «Torre fuerte es el nombre de Jehová: á él correrá el justo, y será levantado.»|Proverbios|Eclesiastés;Cantares;Salmos|Proverbios 18:10
1|¿En qué libro está este versículo? «Sobre toda cosa guardada guarda tu corazón; porque de él mana la vida.»|Proverbios|Salmos;Eclesiastés;Job|Proverbios 4:23
1|¿En qué libro está este versículo? «En todo tiempo ama el amigo; y el hermano para la angustia es nacido.»|Proverbios|Cantares;Job;Eclesiastés|Proverbios 17:17
1|¿En qué libro está este versículo? «Instruye al niño en su carrera: aun cuando fuere viejo no se apartará de ella.»|Proverbios|Eclesiastés;Cantares;Job|Proverbios 22:6
1|¿En qué libro está este versículo? «La blanda respuesta quita la ira: mas la palabra áspera hace subir el furor.»|Proverbios|Cantares;Salmos;Eclesiastés|Proverbios 15:1
1|¿En qué libro está este versículo? «El principio de la sabiduría es el temor de Jehová: los insensatos desprecian la sabiduría y la enseñanza.»|Proverbios|Cantares;Eclesiastés;Salmos|Proverbios 1:7
1|¿En qué libro está este versículo? «El temor de Jehová es el principio de la sabiduría; y la ciencia de los santos es inteligencia.»|Proverbios|Cantares;Eclesiastés;Salmos|Proverbios 9:10
1|¿En qué libro está este versículo? «Hierro con hierro se aguza; y el hombre aguza el rostro de su amigo.»|Proverbios|Salmos;Cantares;Eclesiastés|Proverbios 27:17
1|¿En qué libro está este versículo? «Para todas las cosas hay sazón, y todo lo que se quiere debajo del cielo, tiene su tiempo:»|Eclesiastés|Salmos;Job;Proverbios|Eclesiastés 3:1
1|¿En qué libro está este versículo? «Todo lo hizo hermoso en su tiempo: y aun el mundo dió en su corazón, de tal manera que no alcance el hombre la obra de Dios desde el principio hasta…»|Eclesiastés|Proverbios;Salmos;Job|Eclesiastés 3:11
1|¿En qué libro está este versículo? «Vosotros sois la luz del mundo: una ciudad asentada sobre un monte no se puede esconder.»|Mateo|Lucas;Marcos;Hechos|Mateo 5:14
1|¿En qué libro está este versículo? «Así alumbre vuestra luz delante de los hombres, para que vean vuestras obras buenas, y glorifiquen á vuestro Padre que está en los cielos.»|Mateo|Marcos;Lucas;Juan|Mateo 5:16
1|¿En qué libro está este versículo? «Bienaventurados los pacificadores: porque ellos serán llamados hijos de Dios.»|Mateo|Marcos;Lucas;Hechos|Mateo 5:9
1|¿En qué libro está este versículo? «Bienaventurados los de limpio corazón: porque ellos verán á Dios.»|Mateo|Marcos;Juan;Hechos|Mateo 5:8
1|¿En qué libro está este versículo? «Bienaventurados los pobres en espíritu: porque de ellos es el reino de los cielos.»|Mateo|Marcos;Lucas;Juan|Mateo 5:3
1|¿En qué libro está este versículo? «Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.»|Mateo|Juan;Lucas;Marcos|Mateo 7:7
1|¿En qué libro está este versículo? «Así que, todas las cosas que quisierais que los hombres hiciesen con vosotros, así también haced vosotros con ellos; porque esta es la ley y los…»|Mateo|Marcos;Lucas;Hechos|Mateo 7:12
1|¿En qué libro está este versículo? «Así que, no os congojéis por el día de mañana; que el día de mañana traerá su fatiga: basta al día su afán.»|Mateo|Hechos;Lucas;Juan|Mateo 6:34
1|¿En qué libro está este versículo? «Vosotros pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre.»|Mateo|Hechos;Marcos;Juan|Mateo 6:9
1|¿En qué libro está este versículo? «Y Jesús le dijo: Amarás al Señor tu Dios de todo tu corazón, y de toda tu alma, y de toda tu mente.»|Mateo|Hechos;Juan;Marcos|Mateo 22:37
1|¿En qué libro está este versículo? «Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.»|Mateo|Marcos;Lucas;Juan|Mateo 28:20
1|¿En qué libro está este versículo? «Por tanto, id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo:»|Mateo|Lucas;Juan;Hechos|Mateo 28:19
1|¿En qué libro está este versículo? «Porque donde están dos ó tres congregados en mi nombre, allí estoy en medio de ellos.»|Mateo|Hechos;Lucas;Marcos|Mateo 18:20
1|¿En qué libro está este versículo? «Mas él respondiendo, dijo: Escrito está: No con solo el pan vivirá el hombre, mas con toda palabra que sale de la boca de Dios.»|Mateo|Marcos;Hechos;Juan|Mateo 4:4
1|¿En qué libro está este versículo? «Y les dijo: Id por todo el mundo; predicad el evangelio á toda criatura.»|Marcos|Juan;Lucas;Hechos|Marcos 16:15
1|¿En qué libro está este versículo? «Porque el Hijo del hombre vino á buscar y á salvar lo que se había perdido.»|Lucas|Mateo;Hechos;Marcos|Lucas 19:10
1|¿En qué libro está este versículo? «Que os ha nacido hoy, en la ciudad de David, un Salvador, que es CRISTO el Señor.»|Lucas|Mateo;Hechos;Juan|Lucas 2:11
1|¿En qué libro está este versículo? «Mas recibiréis la virtud del Espíritu Santo que vendrá sobre vosotros; y me sereís testigos en Jerusalem, y en toda Judea, y Samaria, y hasta lo…»|Hechos|Marcos;Juan;Mateo|Hechos 1:8
1|¿En qué libro está este versículo? «Y ellos dijeron: Cree en el Señor Jesucristo, y serás salvo tú, y tu casa.»|Hechos|Juan;Mateo;Marcos|Hechos 16:31
1|¿En qué libro está este versículo? «Y Pedro les dice: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del…»|Hechos|Marcos;Juan;Lucas|Hechos 2:38
2|¿En qué libro está este versículo? «Porque la gracia de Dios que trae salvación á todos los hombres, se manifestó,»|Tito|Filipenses;1 Tesalonicenses;2 Juan|Tito 2:11
2|¿En qué libro está este versículo? «Ninguno tenga en poco tu juventud; pero sé ejemplo de los fieles en palabra, en conversación, en caridad, en espíritu, en fe, en limpieza.»|1 Timoteo|Gálatas;Filipenses;2 Tesalonicenses|1 Timoteo 4:12
2|¿En qué libro está este versículo? «Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia,»|2 Timoteo|2 Pedro;Apocalipsis;2 Corintios|2 Timoteo 3:16
1|¿En qué libro está este versículo? «Por tanto nosotros también, teniendo en derredor nuestro una tan grande nube de testigos, dejando todo el peso del pecado que nos rodea, corramos con…»|Hebreos|2 Juan;2 Timoteo;Filipenses|Hebreos 12:1
1|¿En qué libro está este versículo? «Puestos los ojos en al autor y consumador de la fe, en Jesús; el cual, habiéndole sido propuesto gozo, sufrió la cruz, menospreciando la vergüenza, y…»|Hebreos|Tito;Romanos;Filipenses|Hebreos 12:2
1|¿En qué libro está este versículo? «Empero sin fe es imposible agradar á Dios; porque es menester que el que á Dios se allega, crea que le hay, y que es galardonador de los que le…»|Hebreos|1 Pedro;Colosenses;1 Tesalonicenses|Hebreos 11:6
1|¿En qué libro está este versículo? «En el principio crió Dios los cielos y la tierra.»|Génesis|Números;Levítico;Éxodo|Génesis 1:1
1|¿En qué libro está este versículo? «Honra á tu padre y á tu madre, porque tus días se alarguen en la tierra que Jehová tu Dios te da.»|Éxodo|Deuteronomio;Levítico;Génesis|Éxodo 20:12
2|¿En qué libro está este versículo? «Y Ruth respondió: No me ruegues que te deje, y me aparte de ti: porque donde quiera que tú fueres, iré yo; y donde quiera que vivieres, viviré. Tu…»|Rut|2 Samuel;Esdras;Ester|Rut 1:16
2|¿En qué libro está este versículo? «Yo sé que mi Redentor vive, y al fin se levantará sobre el polvo:»|Job|Eclesiastés;Cantares;Salmos|Job 19:25
1|¿En qué libro está este versículo? «Y Jesús les dijo: Yo soy el pan de vida: el que á mí viene, nunca tendrá hambre; y el que en mí cree, no tendrá sed jamás.»|Juan|Lucas;Hechos;Mateo|Juan 6:35
1|¿En qué libro está este versículo? «Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren.»|Juan|Hechos;Lucas;Marcos|Juan 4:24
1|¿En qué libro está este versículo? «Dícele Jesús: Porque me has visto, Tomás, creiste: bienaventurados los que no vieron y creyeron.»|Juan|Marcos;Lucas;Hechos|Juan 20:29
1|¿En qué libro está este versículo? «Nadie tiene mayor amor que este, que ponga alguno su vida por sus amigos.»|Juan|Marcos;Hechos;Mateo|Juan 15:13
1|¿En qué libro está este versículo? «Porque no me avergüenzo del evangelio: porque es potencia de Dios para salud á todo aquel que cree; al Judío primeramente y también al Griego.»|Romanos|1 Juan;Tito;2 Tesalonicenses|Romanos 1:16
1|¿En qué libro está este versículo? «No debáis á nadie nada, sino amaros unos á otros; porque el que ama al prójimo, cumplió la ley.»|Romanos|1 Timoteo;Santiago;Colosenses|Romanos 13:8
1|¿En qué libro está este versículo? «Antes que te formase en el vientre te conocí, y antes que salieses de la matriz te santifiqué, te dí por profeta á las gentes.»|Jeremías|Malaquías;Joel;Hageo|Jeremías 1:5
2|¿En qué libro está este versículo? «Con todo, yo me alegraré en Jehová, y me gozaré en el Dios de mi salud.»|Habacuc|Nahúm;Sofonías;Ezequiel|Habacuc 3:18
1|¿En qué libro está este versículo? «Angustiado él, y afligido, no abrió su boca: como cordero fué llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió…»|Isaías|Daniel;Oseas;Nahúm|Isaías 53:7
1|¿En qué libro está este versículo? «Vosotros sois la sal de la tierra: y si la sal se desvaneciere ¿con qué será salada? no vale más para nada, sino para ser echada fuera y hollada de…»|Mateo|Hechos;Juan;Lucas|Mateo 5:13
`;
const VERSES=`
Génesis 7:12|Y hubo lluvia sobre la tierra cuarenta días y cuarenta noches.
Génesis 37|(37:28) Y como pasaban los Midianitas mercaderes, sacaron ellos á José de la cisterna, y trajéronle arriba, y le vendieron á los Ismaelitas por veinte piezas de plata. Y llevaron á José á Egipto.
Éxodo 14|(14:21) Y extendió Moisés su mano sobre la mar, é hizo Jehová que la mar se retirase por recio viento oriental toda aquella noche; y tornó la mar en seco, y las aguas quedaron divididas.
Génesis 1:1|En el principio crió Dios los cielos y la tierra.
Éxodo 20|(20:3) No tendrás dioses ajenos delante de mí.
1 Samuel 17|(17:50) Así venció David al Filisteo con honda y piedra; é hirió al Filisteo y matólo, sin tener David espada en su mano.
Jonás 1:17|Mas Jehová había prevenido un gran pez que tragase á Jonás: y estuvo Jonás en el vientre del pez tres días y tres noches.
1 Reyes 3|(3:9) Da pues á tu siervo corazón dócil para juzgar á tu pueblo, para discernir entre lo bueno y lo malo: porque ¿quién podrá gobernar este tu pueblo tan grande?
Mateo 2:1|Y como fué nacido Jesús en Bethlehem de Judea en días del rey Herodes, he aquí unos magos vinieron del oriente á Jerusalem,
Lucas 6:13|Y como fué de día, llamó á sus discípulos, y escogió doce de ellos, á los cuales también llamó apóstoles:
Mateo 3:13|Entonces Jesús vino de Galilea á Juan al Jordán, para ser bautizado de él.
Mateo 26:75|Y se acordó Pedro de las palabras de Jesús, que le dijo: Antes que cante el gallo, me negarás tres veces. Y saliéndose fuera, lloró amargamente.
Apocalipsis 22|(22:20) El que da testimonio de estas cosas, dice: Ciertamente, vengo en breve. Amén, sea así. Ven, Señor Jesús.
Hechos 9|(9:4) Y cayendo en tierra, oyó una voz que le decía: Saulo, Saulo, ¿por qué me persigues?
Hechos 1:1|En el primer tratado, oh Teófilo, he hablado de todas las cosas que Jesús comenzó á hacer y á enseñar,
1 Corintios 15:4|Y que fué sepultado, y que resucitó al tercer día, conforme á las Escrituras;
Génesis 17|(17:15) Dijo también Dios á Abraham: A Sarai tu mujer no la llamarás Sarai, mas Sara será su nombre.
Génesis 2|(2:7) Formó, pues, Jehová Dios al hombre del polvo de la tierra, y alentó en su nariz soplo de vida; y fué el hombre en alma viviente.
Génesis 6|(6:14) Hazte un arca de madera de Gopher: harás aposentos en el arca, y la embetunarás con brea por dentro y por fuera.
Daniel 6|(6:16) Entonces el rey mandó, y trajeron á Daniel, y echáronle en el foso de los leones. Y hablando el rey dijo á Daniel: El Dios tuyo, á quien tú continuamente sirves, él te libre.
Génesis 32:28|Y él dijo: No se dirá más tu nombre Jacob, sino Israel: porque has peleado con Dios y con los hombres, y has vencido.
Jueces 4|(4:4) Y gobernaba en aquel tiempo á Israel una mujer, Débora, profetisa, mujer de Lapidoth:
Ester 4|(4:14) Porque si absolutamente callares en este tiempo, respiro y libertación tendrán los Judíos de otra parte; mas tú y la casa de tu padre pereceréis. ¿Y quién sabe si para esta hora te han hecho llegar al reino?
Lucas 1:31|Y he aquí, concebirás en tu seno, y parirás un hijo, y llamarás su nombre JESUS.
Mateo 14:17|Y ellos dijeron: No tenemos aquí sino cinco panes y dos peces.
Juan 2:1-11|… y estaba allí la madre de Jesús. Y fué también llamado Jesús y sus discípulos á las bodas. Y faltando el vino, la madre de Jesús le dijo: Vino no tienen. Y dícele Jesús: ¿Qué tengo yo contigo, mujer? aun no ha venido mi hora. Su madre dice á los que servían…
Juan 11|(11:43) Y habiendo dicho estas cosas, clamó á gran voz: Lázaro, ven fuera.
Mateo 14:29|Y él dijo: Ven. Y descendiendo Pedro del barco, andaba sobre las aguas para ir á Jesús.
Lucas 10:33|Mas un Samaritano que transitaba, viniendo cerca de él, y viéndole, fué movido á misericordia;
Lucas 15:4|¿Qué hombre de vosotros, teniendo cien ovejas, si perdiere una de ellas, no deja las noventa y nueve en el desierto, y va á la que se perdió, hasta que la halle?
Lucas 17:15|Entonces uno de ellos, como se vió que estaba limpio, volvió, glorificando á Dios á gran voz;
Marcos 4:39|Y levantándose, increpó al viento, y dijo á la mar: Calla, enmudece. Y cesó el viento, y fué hecha grande bonanza.
Éxodo 19|(19:20) Y descendió Jehová sobre el monte de Sinaí, sobre la cumbre del monte: y llamó Jehová á Moisés á la cumbre del monte, y Moisés subió.
Josué 6|(6:20) Entonces el pueblo dió grita, y los sacerdotes tocaron las bocinas: y aconteció que como el pueblo hubo oído el sonido de la bocina, dió el pueblo grita con gran vocerío, y el muro cayó á plomo. El pueblo subió luego á la ciudad, cada uno en derecho de sí…
Mateo 26:36|Entonces llegó Jesús con ellos á la aldea que se llama Gethsemaní, y dice á sus discípulos: Sentaos aquí, hasta que vaya allí y ore.
Apocalipsis 1:9|Yo Juan, vuestro hermano, y participante en la tribulación y en el reino, y en la paciencia de Jesucristo, estaba en la isla que es llamada Patmos, por la palabra de Dios y el testimonio de Jesucristo.
Jonás 1:2|Levántate, y ve á Nínive, ciudad grande, y pregona contra ella; porque su maldad ha subido delante de mí.
Génesis 12:5|Y tomó Abram á Sarai su mujer, y á Lot hijo de su hermano, y toda su hacienda que habían ganado, y las almas que habían adquirido en Harán, y salieron para ir á tierra de Canaán; y á tierra de Canaán llegaron.
Hechos 9:3|Y yendo por el camino, aconteció que llegando cerca de Damasco, súbitamente le cercó un resplandor de luz del cielo;
Génesis 35:18|Y acaeció que al salírsele el alma, (pues murió) llamó su nombre Benoni; mas su padre lo llamó Benjamín.
Éxodo 12|(12:29) Y aconteció que á la medianoche Jehová hirió á todo primogénito en la tierra de Egipto, desde el primogénito de Faraón que se sentaba sobre su trono, hasta el primogénito del cautivo que estaba en la cárcel, y todo primogénito de los animales.
Levítico 16|(16:30) Porque en este día se os reconciliará para limpiaros; y seréis limpios de todos vuestros pecados delante de Jehová.
Números 13|(13:2) Envía tú hombres que reconozcan la tierra de Canaán, la cual yo doy á los hijos de Israel: de cada tribu de sus padres enviaréis un varón, cada uno príncipe entre ellos.
Deuteronomio 34|(34:5) Y murió allí Moisés siervo de Jehová, en la tierra de Moab, conforme al dicho de Jehová.
Josué 10:12|Entonces Josué habló á Jehová el día que Jehová entregó al Amorrheo delante de los hijos de Israel, y dijo en presencia de los Israelitas: Sol, detente en Gabaón; y tú, Luna, en el valle de Ajalón.
Jueces 16|(16:19) Y ella hizo que él se durmiese sobre sus rodillas; y llamado un hombre, rapóle siete guedejas de su cabeza, y comenzó á afligirlo, pues su fuerza se apartó de él.
Rut 1|(1:2) El nombre de aquel varón era Elimelech, y el de su mujer Noemi; y los nombres de sus dos hijos eran, Mahalón y Chelión, Ephrateos de Beth-lehem de Judá. Llegaron pues á los campos de Moab, y asentaron allí.
1 Samuel 10|(10:1) Tomando entonces Samuel una ampolla de aceite, derramóla sobre su cabeza, y besólo, y díjole: ¿No te ha ungido Jehová por capitán sobre su heredad?
2 Samuel 11|(11:3) Y envió David á preguntar por aquella mujer, y dijéronle: Aquella es Bath-sheba hija de Eliam, mujer de Uría Hetheo.
1 Reyes 18|(18:39) Y viéndolo todo el pueblo, cayeron sobre sus rostros, y dijeron: ¡Jehová es el Dios! ¡Jehová es el Dios!
2 Reyes 2|(2:15) Y viéndole los hijos de los profetas que estaban en Jericó de la otra parte, dijeron: El espíritu de Elías reposó sobre Eliseo. Y viniéronle á recibir, é inclináronse á él hasta la tierra.
1 Crónicas 22|(22:5) Y dijo David: Salomón mi hijo es muchacho y tierno, y la casa que se ha de edificar á Jehová ha de ser magnífica por excelencia, para nombre y honra en todas las tierras; ahora pues yo le aparejaré lo necesario.…
2 Crónicas 34:1|De ocho años era Josías cuando comenzó á reinar, y treinta y un años reinó en Jerusalem.
Esdras 1|(1:1) Y en el primer año de Ciro rey de Persia, para que se cumpliese la palabra de Jehová por boca de Jeremías, excitó Jehová el espíritu de Ciro rey de Persia, el cual hizo pasar pregón por todo su reino, y también por escrito, diciendo:
Nehemías 2|(2:17) Díjeles pues: Vosotros veis el mal en que estamos, que Jerusalem está desierta, y sus puertas consumidas del fuego: venid, y edifiquemos el muro de Jerusalem, y no seamos más en oprobio.
Ester 3|(3:6) Mas tuvo en poco meter mano en solo Mardochêo; que ya le habían declarado el pueblo de Mardochêo: y procuró Amán destruir á todos los Judíos que había en el reino de Assuero, al pueblo de Mardochêo.
Job 1:1|Hubo un varón en tierra de Hus, llamado Job; y era este hombre perfecto y recto, y temeroso de Dios, y apartado del mal.
Salmos 23|(23:1) Jehová es mi pastor; nada me faltará.
Proverbios 1:1|Los proverbios de Salomón, hijo de David, rey de Israel:
Eclesiastés 1:2|Vanidad de vanidades, dijo el Predicador; vanidad de vanidades, todo vanidad.
Cantares 1|(1:2) ¡Oh si él me besara con ósculos de su boca! porque mejores son tus amores que el vino.
Isaías 7:14|Por tanto el mismo Señor os dará señal: He aquí que la virgen concebirá, y parirá hijo, y llamará su nombre Emmanuel.
Jeremías 9:1|¡Oh si mi cabeza se tornase aguas, y mis ojos fuentes de aguas, para que llore día y noche los muertos de la hija de mi pueblo!
Lamentaciones 1|(1:1) ¡Cómo está sentada sola la ciudad populosa! La grande entre las naciones se ha vuelto como viuda, la señora de provincias es hecha tributaria.
Ezequiel 37|(37:1) Y la mano de Jehová fué sobre mí, y sacóme en espíritu de Jehová, y púsome en medio de un campo que estaba lleno de huesos.
Daniel 3|(3:12) Hay unos varones Judíos, los cuales pusiste tú sobre los negocios de la provincia de Babilonia; Sadrach, Mesach, y Abed-nego: estos varones, oh rey, no han hecho cuenta de ti; no adoran tus dioses, no adoran la estatua de oro que tú levantaste.
Oseas 1|(1:3) Fué pues, y tomó á Gomer hija de Diblaim, la cual concibió y le parió un hijo.
Joel 1|(1:4) Lo que quedó de la oruga comió la langosta, y lo que quedó de la langosta comió el pulgón; y el revoltón comió lo que del pulgón había quedado.
Amós 1:1|Las palabras de Amós, que fué entre los pastores de Tecoa, las cuales vió acerca de Israel en días de Uzzía rey de Judá, y en días de Jeroboam hijo de Joas rey de Israel, dos años antes del terremoto.
Abdías 1|(1:1) Visión de Abdías. El Señor Jehová ha dicho así cuanto á Edom: Oído hemos el pregón de Jehová, y mensajero es enviado á las gentes. Levantaos, y levantémonos contra ella en batalla.
Jonás 4:6|Y preparó Jehová Dios una calabacera, la cual creció sobre Jonás para que hiciese sombra sobre su cabeza, y le defendiese de su mal: y Jonás se alegró grandemente por la calabacera.
Miqueas 5:2|Mas tú, Beth-lehem Ephrata, pequeña para ser en los millares de Judá, de ti me saldrá el que será Señor en Israel; y sus salidas son desde el principio, desde los días del siglo.
Nahúm 1|(1:1) Carga de Nínive. Libro de la visión de Nahum de El-kosh.
Habacuc 2:4|He aquí se enorgullece aquel cuya alma no es derecha en él: mas el justo en su fe vivirá.
Sofonías 1:14|Cercano está el día grande de Jehová, cercano y muy presuroso; voz amarga del día de Jehová; gritará allí el valiente.
Hageo 1|(1:8) Subid al monte, y traed madera, y reedificad la casa; y pondré en ella mi voluntad, y seré honrado, ha dicho Jehová.
Zacarías 9:9|Alégrate mucho, hija de Sión; da voces de júbilo, hija de Jerusalem: he aquí, tu rey vendrá á ti, justo y salvador, humilde, y cabalgando sobre un asno, así sobre un pollino hijo de asna.
Malaquías 4|(4:5) He aquí, yo os envío á Elías el profeta, antes que venga el día de Jehová grande y terrible.
Mateo 5:1|Y viendo las gentes, subió al monte; y sentándose, se llegaron á él sus discípulos.
Marcos 1|(1:17) Y les dijo Jesús: Venid en pos de mí, y haré que seáis pescadores de hombres.
Lucas 19|(19:5) Y como vino á aquel lugar Jesús, mirando, le vió, y díjole: Zaqueo, date priesa, desciende, porque hoy es necesario que pose en tu casa.
Juan 3:16|Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.
Hechos 2|(2:1) Y como se cumplieron los días de Pentecostés, estaban todos unánimes juntos;
Romanos 3:23|Por cuanto todos pecaron, y están destituídos de la gloria de Dios;
1 Corintios 13|(13:4) La caridad es sufrida, es benigna; la caridad no tiene envidia, la caridad no hace sinrazón, no se ensancha;
2 Corintios 12:7|Y porque la grandeza de las revelaciones no me levante descomedidamente, me es dado un aguijón en mi carne, un mensajero de Satanás que me abofetee, para que no me enaltezca sobremanera.
Gálatas 5:23|Mansedumbre, templanza: contra tales cosas no hay ley.
Efesios 6:17|Y tomad el yelmo de salud, y la espada del Espíritu; que es la palabra de Dios;
Filipenses 1:13|De manera que mis prisiones han sido célebres en Cristo en todo el pretorio, y á todos los demás;
Colosenses 1:15|El cual es la imagen del Dios invisible, el primogénito de toda criatura.
1 Tesalonicenses 5:2|Porque vosotros sabéis bien, que el día del Señor vendrá así como ladrón de noche,
2 Tesalonicenses 3:10|Porque aun estando con vosotros, os denunciábamos esto: Que si alguno no quisiere trabajar, tampoco coma.
1 Timoteo 1:2|A Timoteo, verdadero hijo en la fe: Gracia, misericordia y paz de Dios nuestro Padre, y de Cristo Jesús nuestro Señor.
2 Timoteo 4:7|He peleado la buena batalla, he acabado la carrera, he guardado la fe.
Tito 1:5|Por esta causa te dejé en Creta, para que corrigieses lo que falta, y pusieses ancianos por las villas, así como yo te mandé:
Filemón 10|(1:10) Ruégote por mi hijo Onésimo, que he engendrado en mis prisiones,
Hebreos 11:1|Es pues la fe la sustancia de las cosas que se esperan, la demostración de las cosas que no se ven.
Santiago 2:26|Porque como el cuerpo sin espíritu está muerto, así también la fe sin obras es muerta.
1 Pedro 2:9|Mas vosotros sois linaje escogido, real sacerdocio, gente santa, pueblo adquirido, para que anunciéis las virtudes de aquel que os ha llamado de las tinieblas á su luz admirable:
2 Pedro 3:8|Mas, oh amados, no ignoréis esta una cosa: que un día delante del Señor es como mil años y mil años como un día.
1 Juan 4:8|El que no ama, no conoce á Dios; porque Dios es amor.
2 Juan 1|(1:1) El anciano á la señora elegida y á sus hijos, á los cuales yo amo en verdad; y no yo solo, sino también todos los que han conocido la verdad,
3 Juan 1|(1:1) El anciano al muy amado Gaio, al cual yo amo en verdad.
Judas 9|(1:9) Pero cuando el arcángel Miguel contendía con el diablo, disputando sobre el cuerpo de Moisés, no se atrevió á usar de juicio de maldición contra él, sino que dijo: El Señor te reprenda.
Apocalipsis 2-3|(3:22) El que tiene oído, oiga lo que el Espíritu dice á las iglesias.
Génesis 1:3|Y dijo Dios: Sea la luz: y fué la luz.
Génesis 2:22|Y de la costilla que Jehová Dios tomó del hombre, hizo una mujer, y trájola al hombre.
Génesis 4:8|Y habló Caín á su hermano Abel: y aconteció que estando ellos en el campo, Caín se levantó contra su hermano Abel, y le mató.
Génesis 9:13|Mi arco pondré en las nubes, el cual será por señal de convenio entre mí y la tierra.
Génesis 11:4|Y dijeron: Vamos, edifiquémonos una ciudad y una torre, cuya cúspide llegue al cielo; y hagámonos un nombre, por si fuéremos esparcidos sobre la faz de toda la tierra.
Génesis 15:7|Y díjole: Yo soy Jehová, que te saqué de Ur de los Caldeos, para darte á heredar esta tierra.
Génesis 19:26|Entonces la mujer de Lot miró atrás, á espaldas de él, y se volvió estatua de sal.
Génesis 27|(27:27) Y él se llegó, y le besó; y olió Isaac el olor de sus vestidos, y le bendijo, y dijo: Mira, el olor de mi hijo como el olor del campo que Jehová ha bendecido:
Génesis 29|(29:20) Así sirvió Jacob por Rachêl siete años: y pareciéronle como pocos días, porque la amaba.
Génesis 41:45|Y llamó Faraón el nombre de José, Zaphnath-paaneah; y dióle por mujer á Asenath, hija de Potipherah, sacerdote de On. Y salió José por toda la tierra de Egipto.
Génesis 41:29|He aquí vienen siete años de grande hartura en toda la tierra de Egipto:
Éxodo 3:2|Y apareciósele el Angel de Jehová en una llama de fuego en medio de una zarza: y él miró, y vió que la zarza ardía en fuego, y la zarza no se consumía.
Éxodo 7-12|(12:29) Y aconteció que á la medianoche Jehová hirió á todo primogénito en la tierra de Egipto, desde el primogénito de Faraón que se sentaba sobre su trono, hasta el primogénito del cautivo que estaba en la cárcel, y todo primogénito de los animales.
Éxodo 16:15|Y viéndolo los hijos de Israel, se dijeron unos á otros: ¿Qué es esto? porque no sabían qué era. Entonces Moisés les dijo: Es el pan que Jehová os da para comer.
Éxodo 4:14|Entonces Jehová se enojó contra Moisés, y dijo: ¿No conozco yo á tu hermano Aarón, Levita, y que él hablará? Y aun he aquí que él te saldrá á recibir, y en viéndote, se alegrará en su corazón.
Éxodo 12:7|Y tomarán de la sangre, y pondrán en los dos postes y en el dintel de las casas en que lo han de comer.
Éxodo 32:4|El cual los tomó de las manos de ellos, y formólo con buril, é hizo de ello un becerro de fundición. Entonces dijeron: Israel, estos son tus dioses, que te sacaron de la tierra de Egipto.
Éxodo 3:1|Y apacentando Moisés las ovejas de Jethro su suegro, sacerdote de Madián, llevó las ovejas detrás del desierto, y vino á Horeb, monte de Dios.
Éxodo 31:2|Mira, yo he llamado por su nombre á Bezaleel, hijo de Uri, hijo de Hur, de la tribu de Judá;
Levítico 19:18|No te vengarás, ni guardarás rencor á los hijos de tu pueblo: mas amarás á tu prójimo como á ti mismo: Yo Jehová.
Levítico 16:21|Y pondrá Aarón ambas manos suyas sobre la cabeza del macho cabrío vivo, y confesará sobre él todas las iniquidades de los hijos de Israel, y todas sus rebeliones, y todos sus pecados, poniéndolos así sobre la cabeza del macho cabrío…
Levítico 25:10|Y santificaréis el año cincuenta, y pregonaréis libertad en la tierra á todos sus moradores: éste os será jubileo; y volveréis cada uno á su posesión, y cada cual volverá á su familia.
Números 14:6-9|Y Josué hijo de Nun, y Caleb hijo de Jephone, que eran de los que habían reconocido la tierra, rompieron sus vestidos; Y hablaron á toda la congregación de los hijos de Israel, diciendo: La tierra por donde pasamos para reconocerla…
Números 22:28|Entonces Jehová abrió la boca al asna, la cual dijo á Balaam: ¿Qué te he hecho, que me has herido estas tres veces?
Números 21:9|Y Moisés hizo una serpiente de metal, y púsola sobre la bandera: y fué, que cuando alguna serpiente mordía á alguno, miraba á la serpiente de metal, y vivía.
Números 14:33|Y vuestros hijos andarán pastoreando en el desierto cuarenta años, y ellos llevarán vuestras fornicaciones, hasta que vuestros cuerpos sean consumidos en el desierto.
Números 16:31|Y aconteció, que en acabando él de hablar todas estas palabras, rompióse la tierra que estaba debajo de ellos:
Deuteronomio 6:5|Y amarás á Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todo tu poder.
Deuteronomio 8:3|Y te afligió, é hízote tener hambre, y te sustentó con maná, comida que no conocías tú, ni tus padres la habían conocido; para hacerte saber que el hombre no vivirá de solo pan, mas de todo lo que sale de la boca de Jehová vivirá el hombre.
Deuteronomio 34:9|Y Josué hijo de Nun fué lleno de espíritu de sabiduría, porque Moisés había puesto sus manos sobre él: y los hijos de Israel le obedecieron, é hicieron como Jehová mandó á Moisés.
Deuteronomio 34:7|Y era Moisés de edad de ciento y veinte años cuando murió: sus ojos nunca se oscurecieron, ni perdió su vigor.
Mateo 2:1-2|Y como fué nacido Jesús en Bethlehem de Judea en días del rey Herodes, he aquí unos magos vinieron del oriente á Jerusalem, Diciendo: ¿Dónde está el Rey de los Judíos, que ha nacido? porque su estrella hemos visto en el oriente, y venimos á adorarle.
Mateo 2:11|Y entrando en la casa, vieron al niño con su madre María, y postrándose, le adoraron; y abriendo sus tesoros, le ofrecieron dones, oro é incienso y mirra.
Mateo 4:2|Y habiendo ayunado cuarenta días y cuarenta noches, después tuvo hambre.
Mateo 6:9|Vosotros pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre.
Mateo 16:18|Mas yo también te digo, que tú eres Pedro, y sobre esta piedra edificaré mi iglesia; y las puertas del infierno no prevalecerán contra ella.
Mateo 9:9|Y pasando Jesús de allí, vió á un hombre que estaba sentado al banco de los públicos tributos, el cual se llamaba Mateo; y dícele: Sígueme. Y se levantó, y le siguió.
Mateo 18:22|Jesús le dice: No te digo hasta siete, mas aun hasta setenta veces siete.
Mateo 26:15|Y les dijo: ¿Qué me queréis dar, y yo os lo entregaré? Y ellos le señalaron treinta piezas de plata.
Mateo 25:2|Y las cinco de ellas eran prudentes, y las cinco fatuas.
Marcos 5:41-42|Y tomando la mano de la muchacha, le dice: Talitha cumi; que es, si lo interpretares: Muchacha, á ti digo, levántate. Y luego la muchacha se levantó, y andaba; porque tenía doce años. Y se espantaron de grande espanto.
Marcos 10:47|Y oyendo que era Jesús el Nazareno, comenzó á dar voces y decir: Jesús, Hijo de David, ten misericordia de mí.
Marcos 15:21|Y cargaron á uno que pasaba, Simón Cireneo, padre de Alejandro y de Rufo, que venía del campo, para que llevase su cruz.
Marcos 9:2|Y seis días después tomó Jesús á Pedro, y á Jacobo, y á Juan, y los sacó aparte solos á un monte alto; y fué transfigurado delante de ellos.
Lucas 1:26|Y al sexto mes, el ángel Gabriel fué enviado de Dios á una ciudad de Galilea, llamada Nazaret,
Lucas 2:15-16|Y aconteció que como los ángeles se fueron de ellos al cielo, los pastores dijeron los unos á los otros: Pasemos pues hasta Bethlehem, y veamos esto que ha sucedido, que el Señor nos ha manifestado. Y vinieron apriesa, y hallaron á María, y á José…
Lucas 1:13|Mas el ángel le dijo: Zacarías, no temas; porque tu oración ha sido oída, y tu mujer Elisabet te parirá un hijo, y llamarás su nombre Juan.
Lucas 10:42|Empero una cosa es necesaria; y María escogió la buena parte, la cual no le será quitada.
Lucas 15:12|Y el menor de ellos dijo á su padre: Padre, dame la parte de la hacienda que me pertenece: y les repartió la hacienda.
Lucas 2:42|Y cuando fué de doce años, subieron ellos á Jerusalem conforme á la costumbre del día de la fiesta.
Lucas 23:42|Y dijo á Jesús: Acuérdate de mí cuando vinieres á tu reino.
Juan 3:2|Este vino á Jesús de noche, y díjole: Rabbí, sabemos que has venido de Dios por maestro; porque nadie puede hacer estas señales que tú haces, si no fuere Dios con él.
Juan 4:7|Vino una mujer de Samaria á sacar agua: y Jesús le dice: Dame de beber.
Juan 11:35|Y lloró Jesús.
Juan 13:5|Luego puso agua en un lebrillo, y comenzó á lavar los pies de los discípulos, y á limpiarlos con la toalla con que estaba ceñido.
Juan 10:11|Yo soy el buen pastor: el buen pastor su vida da por las ovejas.
Juan 20:25|Dijéronle pues los otros discípulos: Al Señor hemos visto. Y él les dijo: Si no viere en sus manos la señal de los clavos, y metiere mi dedo en el lugar de los clavos, y metiere mi mano en su costado, no creeré.
Juan 21:11|Subió Simón Pedro, y trajo la red á tierra, llena de grandes peces, ciento cincuenta y tres: y siendo tantos, la red no se rompió.
Hechos 1:26|Y les echaron suertes, y cayó la suerte sobre Matías; y fué contado con los once apóstoles.
Hechos 7:59|Y apedrearon á Esteban, invocando él y diciendo: Señor Jesús, recibe mi espíritu.
Hechos 11:26|Y conversaron todo un año allí con la iglesia, y enseñaron á mucha gente; y los discípulos fueron llamados Cristianos primeramente en Antioquía.
Hechos 8:38|Y mandó parar el carro: y descendieron ambos al agua, Felipe y el eunuco; y bautizóle.
Hechos 10|(10:1) Y había un varón en Cesarea llamado Cornelio, centurión de la compañía que se llamaba la Italiana,
Hechos 9:40|Entonces echados fuera todos, Pedro puesto de rodillas, oró; y vuelto al cuerpo, dijo: Tabita, levántate. Y ella abrió los ojos, y viendo á Pedro, incorporóse.
Hechos 16:26|Entonces fué hecho de repente un gran terremoto, de tal manera que los cimientos de la cárcel se movían; y luego todas las puertas se abrieron, y las prisiones de todos se soltaron.
Hechos 16:14|Entonces una mujer llamada Lidia, que vendía púrpura en la ciudad de Tiatira, temerosa de Dios, estaba oyendo; el corazón de la cual abrió el Señor para que estuviese atenta á lo que Pablo decía.
Hechos 20:9|Y un mancebo llamado Eutichô que estaba sentado en la ventana, tomado de un sueño profundo, como Pablo disputaba largamente, postrado del sueño cayó del tercer piso abajo, y fué alzado muerto.
Hechos 28:1|Y cuando escapamos, entonces supimos que la isla se llamaba Melita.
Josué 2:4|Mas la mujer había tomado los dos hombres, y los había escondido; y dijo: Verdad que hombres vinieron á mí, mas no supe de dónde eran:
Josué 6:15|Y al séptimo día levantáronse cuando subía el alba, y dieron vuelta á la ciudad de la misma manera siete veces: solamente este día dieron vuelta alrededor de ella siete veces.
Josué 3:17|Mas los sacerdotes que llevaban el arca del pacto de Jehová, estuvieron en seco, firmes en medio del Jordán, hasta que todo el pueblo hubo acabado de pasar el Jordán; y todo Israel pasó en seco.
Josué 7|(7:21) Que vi entre los despojos un manto babilónico muy bueno, y doscientos siclos de plata, y un changote de oro de peso de cincuenta siclos; lo cual codicié, y tomé: y he aquí que está escondido debajo de tierra en el medio de mi tienda…
Josué 9|(9:15) Y Josué hizo paz con ellos, y concertó con ellos que les dejaría la vida: también los príncipes de la congregación les juraron.
Jueces 16:19|Y ella hizo que él se durmiese sobre sus rodillas; y llamado un hombre, rapóle siete guedejas de su cabeza, y comenzó á afligirlo, pues su fuerza se apartó de él.
Jueces 6:37|He aquí que yo pondré un vellón de lana en la era; y si el rocío estuviere en el vellón solamente, quedando seca toda la otra tierra, entonces entenderé que has de salvar á Israel por mi mano, como lo has dicho.
Jueces 7:7|Entonces Jehová dijo á Gedeón: Con estos trescientos hombres que lamieron el agua os salvaré, y entregaré á los Madianitas en tus manos: y váyase toda la gente cada uno á su lugar.
Jueces 4:21|Y Jael, mujer de Heber, tomó una estaca de la tienda, y poniendo un mazo en su mano, vino á él calladamente, y metióle la estaca por las sienes, y enclavólo en la tierra, pues él estaba cargado de sueño y cansado; y así murió.
Jueces 11:30|Y Jephté hizo voto á Jehová, diciendo: Si entregares á los Ammonitas en mis manos,
Rut 2:3|Fué pues, y llegando, espigó en el campo en pos de los segadores: y aconteció por ventura, que la suerte del campo era de Booz, el cual era de la parentela de Elimelech.
Rut 1:4|Los cuales tomaron para sí mujeres de Moab, el nombre de la una Orpha, y el nombre de la otra Ruth; y habitaron allí unos diez años.
Rut 4:17|Y las vecinas diciendo, A Noemi ha nacido un hijo, le pusieron nombre; y llamáronle Obed. Este es padre de Isaí, padre de David.
1 Samuel 17:49|Y metiendo David su mano en el saco, tomó de allí una piedra, y tirósela con la honda, é hirió al Filisteo en la frente: y la piedra quedó hincada en la frente, y cayó en tierra sobre su rostro.
1 Samuel 1:20|Y fué que corrido el tiempo, después de haber concebido Anna, parió un hijo, y púsole por nombre Samuel, diciendo: Por cuanto lo demandé á Jehová.
1 Samuel 3|(3:10) Y vino Jehová, y paróse, y llamó como las otras veces: ¡Samuel, Samuel! Entonces Samuel dijo: Habla, que tu siervo oye.
1 Samuel 18:1|Y así que él hubo acabado de hablar con Saúl, el alma de Jonathán fué ligada con la de David, y amólo Jonathán como á su alma.
1 Samuel 28:7|Entonces Saúl dijo á sus criados: Buscadme una mujer que tenga espíritu de pythón, para que yo vaya á ella, y por medio de ella pregunte. Y sus criados le respondieron: He aquí hay una mujer en Endor que tiene espíritu de pythón.
2 Samuel 6|(6:12) Y fué dado aviso al rey David, diciendo: Jehová ha bendecido la casa de Obed-edom, y todo lo que tiene, á causa del arca de Dios. Entonces David fué, y trajo el arca de Dios de casa de Obed-edom á la ciudad de David con alegría.
2 Samuel 12|(12:7) Entonces dijo Nathán á David: Tú eres aquel hombre. Así ha dicho Jehová, Dios de Israel: Yo te ungí por rey sobre Israel, y te libré de la mano de Saúl;
2 Samuel 18:9|Y encontróse Absalom con los siervos de David: é iba Absalom sobre un mulo, y el mulo se entró debajo de un espeso y grande alcornoque, y asiósele la cabeza al alcornoque, y quedó entre el cielo y la tierra; pues el mulo en que iba pasó delante.
2 Samuel 9|(9:7) Y díjole David: No tengas temor, porque yo á la verdad haré contigo misericordia por amor de Jonathán tu padre, y te haré volver todas las tierras de Saúl tu padre; y tú comerás siempre pan á mi mesa.
1 Reyes 6:38|Y en el undécimo año, en el mes de Bul, que es el mes octavo, fué acabada la casa con todas sus pertenencias, y con todo lo necesario. Edificóla pues, en siete años.
1 Reyes 10|(10:1) Y oyendo la reina de Seba la fama de Salomón en el nombre de Jehová, vino á probarle con preguntas.
1 Reyes 16:31|Porque le fué ligera cosa andar en los pecados de Jeroboam hijo de Nabat, y tomó por mujer á Jezabel hija de Ethbaal rey de los Sidonios, y fué y sirvió á Baal, y lo adoró.
1 Reyes 12|(12:13) Y el rey respondió al pueblo duramente, dejado el consejo de los ancianos que ellos le habían dado;
1 Reyes 21|(21:2) Y Achâb habló á Naboth, diciendo: Dame tu viña para un huerto de legumbres, porque está cercana, junto á mi casa, y yo te daré por ella otra viña mejor que esta; ó si mejor te pareciere, te pagaré su valor en dinero.
2 Reyes 2:11|Y aconteció que, yendo ellos hablando, he aquí, un carro de fuego con caballos de fuego apartó á los dos: y Elías subió al cielo en un torbellino.
2 Reyes 5:14|El entonces descendió, y zambullóse siete veces en el Jordán, conforme á la palabra del varón de Dios: y su carne se volvió como la carne de un niño, y fué limpio.
2 Reyes 20:6|Y añadiré á tus días quince años, y te libraré á ti y á esta ciudad de mano del rey de Asiria; y ampararé esta ciudad por amor de mí, y por amor de David mi siervo.
2 Crónicas 26:19|Y airóse Uzzías, que tenía el perfume en la mano para quemarlo; y en esta su ira contra los sacerdotes, la lepra le salió en la frente delante de los sacerdotes en la casa de Jehová, junto al altar del perfume.
2 Crónicas 20|(20:21) Y habido consejo con el pueblo, puso á algunos que cantasen á Jehová, y alabasen en la hermosura de la santidad, mientras que salía la gente armada, y dijesen: Glorificad á Jehová, porque su misericordia es para siempre.
Esdras 7:10|Porque Esdras había preparado su corazón para inquirir la ley de Jehová, y para hacer y enseñar á Israel mandamientos y juicios.
Nehemías 6:15|Acabóse pues el muro el veinticinco del mes de Elul, en cincuenta y dos días.
Ester 2:17|Y el rey amó á Esther sobre todas las mujeres, y halló gracia y benevolencia delante de él más que todas las vírgenes; y puso la corona real en su cabeza, é hízola reina en lugar de Vasthi.
Ester 2:7|Y había criado á Hadassa, que es Esther, hija de su tío, porque no tenía padre ni madre; y era moza de hermosa forma y de buen parecer; y como su padre y su madre murieron, Mardochêo la había tomado por hija suya.
Ester 9:26|Por esto llamaron á estos días Purim, del nombre Pur. Por todas las palabras pues de esta carta, y por lo que ellos vieron sobre esto, y lo que llegó á su noticia,
Job 1:12|Y dijo Jehová á Satán: He aquí, todo lo que tiene está en tu mano: solamente no pongas tu mano sobre él. Y salióse Satán de delante de Jehová.
Job 1:2|Y naciéronle siete hijos y tres hijas.
Job 19:25|Yo sé que mi Redentor vive, y al fin se levantará sobre el polvo:
Salmos 23:1|Jehová es mi pastor; nada me faltará.
Salmos|(150:6) Todo lo que respira alabe á JAH. Aleluya.
Salmos 119|(119:105) Nun. Lámpara es á mis pies tu palabra, y lumbrera á mi camino.
Salmos 121:1|Alzaré mis ojos á los montes, de donde vendrá mi socorro.
Proverbios 9:10|El temor de Jehová es el principio de la sabiduría; y la ciencia de los santos es inteligencia.
Proverbios 22:6|Instruye al niño en su carrera: aun cuando fuere viejo no se apartará de ella.
Proverbios 6:6|Ve á la hormiga, oh perezoso, mira sus caminos, y sé sabio;
Eclesiastés 3:1|Para todas las cosas hay sazón, y todo lo que se quiere debajo del cielo, tiene su tiempo:
Cantares 2:1|Yo soy la rosa de Sarón, y el lirio de los valles.
Isaías 6:1|En el año que murió el rey Uzzías vi yo al Señor sentado sobre un trono alto y sublime, y sus faldas henchían el templo.
Isaías 6:2|Y encima de él estaban serafines: cada uno tenía seis alas; con dos cubrían sus rostros, y con dos cubrían sus pies, y con dos volaban.
Isaías 53:7|Angustiado él, y afligido, no abrió su boca: como cordero fué llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.
Jeremías 38:6|Entonces tomaron ellos á Jeremías, é hiciéronlo echar en la mazmorra de Malchîas hijo de Amelech, que estaba en el patio de la cárcel; y metieron á Jeremías con sogas. Y en la mazmorra no había agua, sino cieno; y hundióse Jeremías en el cieno.
Jeremías 1:5|Antes que te formase en el vientre te conocí, y antes que salieses de la matriz te santifiqué, te dí por profeta á las gentes.
Jeremías 25:11|Y toda esta tierra será puesta en soledad, en espanto; y servirán estas gentes al rey de Babilonia setenta años.
Ezequiel 1|(1:5) Y en medio de ella, figura de cuatro animales. Y este era su parecer; había en ellos semejanza de hombre.
Ezequiel 3:3|Y díjome: Hijo del hombre, haz á tu vientre que coma, é hinche tus entrañas de este rollo que yo te doy. Y comílo, y fué en mi boca dulce como miel.
Daniel 6:22|El Dios mío envió su ángel, el cual cerró la boca de los leones, para que no me hiciesen mal: porque delante de él se halló en mí justicia: y aun delante de ti, oh rey, yo no he hecho lo que no debiese.
Daniel 2|(2:1) Y en el segundo año del reinado de Nabucodonosor, soñó Nabucodonosor sueños, y perturbóse su espíritu, y su sueño se huyó de él.
Daniel 5:25|Y la escritura que esculpió es: MENE, MENE, TEKEL, UPHARSIN.
Daniel 1:7|A los cuales el príncipe de los eunucos puso nombres: y puso á Daniel, Beltsasar; y á Ananías, Sadrach; y á Misael, Mesach; y á Azarías, Abed-nego.
Oseas 1:3|Fué pues, y tomó á Gomer hija de Diblaim, la cual concibió y le parió un hijo.
Joel 2:28|Y será que después de esto, derramaré mi Espíritu sobre toda carne, y profetizarán vuestros hijos y vuestras hijas; vuestros viejos soñarán sueños, y vuestros mancebos verán visiones.
Amós 5:24|Antes corra el juicio como las aguas, y la justicia como impetuoso arroyo.
Jonás 1:3|Y Jonás se levantó para huir de la presencia de Jehová á Tarsis, y descendió á Joppe; y halló un navío que partía para Tarsis; y pagando su pasaje entró en él, para irse con ellos á Tarsis de delante de Jehová.
Miqueas 6:8|Oh hombre, él te ha declarado qué sea lo bueno, y qué pida de ti Jehová: solamente hacer juicio, y amar misericordia, y humillarte para andar con tu Dios.
Malaquías 3:10|Traed todos los diezmos al alfolí, y haya alimento en mi casa; y probadme ahora en esto, dice Jehová de los ejércitos, si no os abriré las ventanas de los cielos, y vaciaré sobre vosotros bendición hasta que sobreabunde.
Malaquías 4:5|He aquí, yo os envío á Elías el profeta, antes que venga el día de Jehová grande y terrible.
Zacarías 4:6|Entonces respondió y hablóme, diciendo: Esta es palabra de Jehová á Zorobabel, en que se dice: No con ejército, ni con fuerza, sino con mi espíritu, ha dicho Jehová de los ejércitos.
Romanos 6:23|Porque la paga del pecado es muerte: mas la dádiva de Dios es vida eterna en Cristo Jesús Señor nuestro.
Romanos 8:28|Y sabemos que á los que á Dios aman, todas las cosas les ayudan á bien, es á saber, á los que conforme al propósito son llamados.
Romanos 10:17|Luego la fe es por el oir; y el oir por la palabra de Dios.
Romanos 12:2|Y no os conforméis á este siglo; mas reformaos por la renovación de vuestro entendimiento, para que experimentéis cuál sea la buena voluntad de Dios, agradable y perfecta.
1 Corintios 13:13|Y ahora permanecen la fe, la esperanza, y la caridad, estas tres: empero la mayor de ellas es la caridad.
1 Corintios 15:6|Después apareció á más de quinientos hermanos juntos; de los cuales muchos viven aún, y otros son muertos.
1 Corintios 12:12|Porque de la manera que el cuerpo es uno, y tiene muchos miembros, empero todos los miembros del cuerpo, siendo muchos, son un cuerpo, así también Cristo.
2 Corintios 5:17|De modo que si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas.
2 Corintios 9:7|Cada uno dé como propuso en su corazón: no con tristeza, ó por necesidad; porque Dios ama el dador alegre.
Gálatas 2:20|Con Cristo estoy juntamente crucificado, y vivo, no ya yo, mas vive Cristo en mí: y lo que ahora vivo en la carne, lo vivo en la fe del Hijo de Dios, el cual me amó, y se entregó á sí mismo por mí.
Gálatas 5:22-23|Mas el fruto del Espíritu es: caridad, gozo, paz, tolerancia, benignidad, bondad, fe, Mansedumbre, templanza: contra tales cosas no hay ley.
Efesios 2:8|Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios:
Efesios 6:1|Hijos, obedeced en el Señor á vuestros padres; porque esto es justo.
Filipenses 4:13|Todo lo puedo en Cristo que me fortalece.
Filipenses 4:6|Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias.
Colosenses 3:23|Y todo lo que hagáis, hacedlo de ánimo, como al Señor, y no á los hombres;
1 Tesalonicenses 5:17|Orad sin cesar.
1 Timoteo 6:10|Porque el amor del dinero es la raíz de todos los males: el cual codiciando algunos, se descaminaron de la fe, y fueron traspasados de muchos dolores.
2 Timoteo 3:16|Toda Escritura es inspirada divinamente y útil para enseñar, para redargüir, para corregir, para instituir en justicia,
Hebreos 4:14|Por tanto, teniendo un gran Pontífice, que penetró los cielos, Jesús el Hijo de Dios, retengamos nuestra profesión.
Hebreos 13:8|Jesucristo es el mismo ayer, y hoy, y por los siglos.
Santiago 1:5|Y si alguno de vosotros tiene falta de sabiduría, demándela á Dios, el cual da á todos abundantemente, y no zahiere; y le será dada.
Santiago 4:7|Someteos pues á Dios; resistid al diablo, y de vosotros huirá.
1 Pedro 5:7|Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros.
2 Pedro 3:9|El Señor no tarda su promesa, como algunos la tienen por tardanza; sino que es paciente para con nosotros, no queriendo que ninguno perezca, sino que todos procedan al arrepentimiento.
1 Juan 1:9|Si confesamos nuestros pecados, él es fiel y justo para que nos perdone nuestros pecados, y nos limpie de toda maldad.
Apocalipsis 1:1|La revelación de Jesucristo, que Dios le dió, para manifestar á sus siervos las cosas que deben suceder presto; y la declaró, enviándola por su ángel á Juan su siervo,
Apocalipsis 21:2|Y yo Juan vi la santa ciudad, Jerusalem nueva, que descendía del cielo, de Dios, dispuesta como una esposa ataviada para su marido.
Apocalipsis 6:1-8|Y miré cuando el Cordero abrió uno de los sellos, y oí á uno de los cuatro animales diciendo como con una voz de trueno: Ven y ve. Y miré, y he aquí un caballo blanco: y el que estaba sentado encima de él, tenía un arco; y le fué dada una corona…
Apocalipsis 7:4|Y oí el número de los señalados: ciento cuarenta y cuatro mil señalados de todas las tribus de los hijos de Israel.
Apocalipsis 3:20|He aquí, yo estoy á la puerta y llamo: si alguno oyere mi voz y abriere la puerta, entraré á él, y cenaré con él, y él conmigo.
Apocalipsis 1:8|Yo soy el Alpha y la Omega, principio y fin, dice el Señor, que es y que era y que ha de venir, el Todopoderoso.
Levítico 10:1|Y los hijos de Aarón, Nadab y Abiú, tomaron cada uno su incensario, y pusieron fuego en ellos, sobre el cual pusieron perfume, y ofrecieron delante de Jehová fuego extraño, que él nunca les mandó.
Levítico 11:7|También el puerco, porque tiene pezuñas, y es de pezuñas hendidas, mas no rumia, tendréislo por inmundo.
Levítico 17:11|Porque la vida de la carne en la sangre está: y yo os la he dado para expiar vuestras personas sobre el altar: por lo cual la misma sangre expiará la persona.
Sofonías 1:1|Palabra de Jehová que fué á Sofonías hijo de Cushi, hijo de Gedalías, hijo de Amarías, hijo de Ezechîas, en días de Josías hijo de Amón, rey de Judá.
Habacuc 3:18|Con todo, yo me alegraré en Jehová, y me gozaré en el Dios de mi salud.
Jonás 3:5|Y los hombres de Nínive creyeron á Dios, y pregonaron ayuno, y vistiéronse de sacos desde el mayor de ellos hasta el menor de ellos.
Hageo 1:1|En el año segundo del rey Darío en el mes sexto, en el primer día del mes, fué palabra de Jehová, por mano del profeta Haggeo, á Zorobabel hijo de Sealtiel, gobernador de Judá, y á Josué hijo de Josadac, gran sacerdote, diciendo:
Hageo 2:8|Mía es la plata, y mío el oro, dice Jehová de los ejércitos.
1 Crónicas 4:10|E invocó Jabes al Dios de Israel, diciendo: ¡Oh si me dieras bendición, y ensancharas mi término, y si tu mano fuera conmigo, y me libraras de mal, que no me dañe! E hizo Dios que le viniese lo que pidió.
2 Crónicas 30|(30:1) Envió también Ezechîas por todo Israel y Judá, y escribió letras á Ephraim y Manasés, que viniesen á Jerusalem á la casa de Jehová, para celebrar la pascua á Jehová Dios de Israel.
Judas 3|(1:3) Amados, por la gran solicitud que tenía de escribiros de la común salud, me ha sido necesario escribiros amonestándoos que contendáis eficazmente por la fe que ha sido una vez dada á los santos.
3 Juan 2|(1:2) Amado, yo deseo que tú seas prosperado en todas cosas, y que tengas salud, así como tu alma está en prosperidad.
Lamentaciones 3:23|Nuevas son cada mañana; grande es tu fidelidad.
Cantares 8:6|Ponme como un sello sobre tu corazón, como una marca sobre tu brazo: porque fuerte es como la muerte el amor; duro como el sepulcro el celo: sus brasas, brasas de fuego, fuerte llama.
Eclesiastés 12:13|El fin de todo el discurso oído es este: Teme á Dios, y guarda sus mandamientos; porque esto es el todo del hombre.
Nehemías 8:2|Y Esdras el sacerdote, trajo la ley delante de la congregación, así de hombres como de mujeres, y de todo entendido para escuchar, el primer día del mes séptimo.
Génesis 16:15|Y parió Agar á Abram un hijo, y llamó Abram el nombre de su hijo que le parió Agar, Ismael.
Génesis 37:28|Y como pasaban los Midianitas mercaderes, sacaron ellos á José de la cisterna, y trajéronle arriba, y le vendieron á los Ismaelitas por veinte piezas de plata. Y llevaron á José á Egipto.
Génesis 42:24|Y apartóse él de ellos, y lloró: después volvió á ellos, y les habló, y tomó de entre ellos á Simeón, y aprisionóle á vista de ellos.
Éxodo 2:4|Y paróse una hermana suya á lo lejos, para ver lo que le acontecería.
Marcos 1:19|Y pasando de allí un poco más adelante, vió á Jacobo, hijo de Zebedeo, y á Juan su hermano, también ellos en el navío, que aderezaban las redes.
Juan 20:14|Y como hubo dicho esto, volvióse atrás, y vió á Jesús que estaba allí; mas no sabía que era Jesús.
Hechos 1:12|Entonces se volvieron á Jerusalem del monte que se llama del Olivar, el cual está cerca de Jerusalem camino de un sábado.
Apocalipsis 3:16|Mas porque eres tibio, y no frío ni caliente, te vomitaré de mi boca.
Salmos 119:105|Nun. Lámpara es á mis pies tu palabra, y lumbrera á mi camino.
Isaías 40:31|Mas los que esperan á Jehová tendrán nuevas fuerzas; levantarán las alas como águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.
Proverbios 3:5|Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia.
Mateo 5:13|Vosotros sois la sal de la tierra: y si la sal se desvaneciere ¿con qué será salada? no vale más para nada, sino para ser echada fuera y hollada de los hombres.
Mateo 28:19|Por tanto, id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo:
Génesis 2:2|Y acabó Dios en el día séptimo su obra que hizo, y reposó el día séptimo de toda su obra que había hecho.
Génesis 2:8|Y había Jehová Dios plantado un huerto en Edén al oriente, y puso allí al hombre que había formado.
Génesis 3:1|Empero la serpiente era astuta, más que todos los animales del campo que Jehová Dios había hecho; la cual dijo á la mujer: ¿Conque Dios os ha dicho: No comáis de todo árbol del huerto?
Génesis 17:5|Y no se llamará más tu nombre Abram, sino que será tu nombre Abraham, porque te he puesto por padre de muchedumbre de gentes.
Génesis 25:25-26|Y salió el primero rubio, y todo él velludo como una pelliza; y llamaron su nombre Esaú. Y después salió su hermano, trabada su mano al calcañar de Esaú: y fué llamado su nombre Jacob. Y era Isaac de edad de sesenta años cuando ella los parió.
Génesis 6:10|Y engendró Noé tres hijos: á Sem, á Châm, y á Japhet.
Génesis 37:3|Y amaba Israel á José más que á todos sus hijos, porque le había tenido en su vejez: y le hizo una ropa de diversos colores.
Éxodo 12:11|Y así habéis de comerlo: ceñidos vuestros lomos, vuestros zapatos en vuestros pies, y vuestro bordón en vuestra mano; y lo comeréis apresuradamente: es la Pascua de Jehová.
Génesis 8:7|Y envió al cuervo, el cual salió, y estuvo yendo y tornando hasta que las aguas se secaron de sobre la tierra.
Génesis 8:11|Y la paloma volvió á él á la hora de la tarde; y he aquí que traía una hoja de oliva tomada en su pico: y entendió Noé que las aguas se habían retirado de sobre la tierra.
Génesis 19:24|Entonces llovió Jehová sobre Sodoma y sobre Gomorra azufre y fuego de parte de Jehová desde los cielos;
Génesis 11:26|Y vivió Thare setenta años, y engendró á Abram, y á Nachôr, y á Harán.
Génesis 22:13|Entonces alzó Abraham sus ojos, y miró, y he aquí un carnero á sus espaldas trabado en un zarzal por sus cuernos: y fué Abraham, y tomó el carnero, y ofrecióle en holocausto en lugar de su hijo.
Génesis 25:34|Entonces Jacob dió á Esaú pan y del guisado de las lentejas; y él comió y bebió, y levantóse, y fuése. Así menospreció Esaú la primogenitura.
Génesis 28:12|Y soñó, y he aquí una escala que estaba apoyada en tierra, y su cabeza tocaba en el cielo: y he aquí ángeles de Dios que subían y descendían por ella.
Génesis 35:22|Y acaeció, morando Israel en aquella tierra, que fué Rubén y durmió con Bilha la concubina de su padre; lo cual llegó á entender Israel. Ahora bien, los hijos de Israel fueron doce:
Génesis 40:12|Y díjole José: Esta es su declaración: Los tres sarmientos son tres días:
Éxodo 7:20|Y Moisés y Aarón hicieron como Jehová lo mandó; y alzando la vara hirió las aguas que había en el río, en presencia de Faraón y de sus siervos; y todas las aguas que había en el río se convirtieron en sangre.
Éxodo 24:18|Y entró Moisés en medio de la nube, y subió al monte: y estuvo Moisés en el monte cuarenta días y cuarenta noches.
Éxodo 28:1|Y tú allega á ti á Aarón tu hermano, y á sus hijos consigo, de entre los hijos de Israel, para que sean mis sacerdotes; á Aarón, Nadab y Abiú, Eleazar é Ithamar, hijos de Aarón.
Éxodo 32:19|Y aconteció, que como llegó él al campo, y vió el becerro y las danzas, enardeciósele la ira á Moisés, y arrojó las tablas de sus manos, y quebrólas al pie del monte.
Deuteronomio 3:27|Sube á la cumbre del Pisga, y alza tus ojos al occidente, y al aquilón, y al mediodía, y al oriente, y ve por tus ojos: porque no pasarás este Jordán.
Génesis 21:5|Y era Abraham de cien años, cuando le nació Isaac su hijo.
Génesis 47:6|La tierra de Egipto delante de ti está; en lo mejor de la tierra haz habitar á tu padre y á tus hermanos; habiten en la tierra de Gosén; y si entiendes que hay entre ellos hombres eficaces, ponlos por mayorales del ganado mío.
Éxodo 7:7|Y era Moisés de edad de ochenta años, y Aarón de edad de ochenta y tres, cuando hablaron á Faraón.
Éxodo 25:10-11|Harán también un arca de madera de Sittim, cuya longitud será de dos codos y medio, y su anchura de codo y medio, y su altura de codo y medio. Y la cubrirás de oro puro; por dentro y por fuera la cubrirás; y harás sobre ella una cornisa de oro alrededor.
Levítico 16:29|Y esto tendréis por estatuto perpetuo: En el mes séptimo, á los diez del mes, afligiréis vuestras almas, y ninguna obra haréis, ni el natural ni el extranjero que peregrina entre vosotros:
Números 6:5|Todo el tiempo del voto de su nazareato no pasará navaja sobre su cabeza, hasta que sean cumplidos los días de su apartamiento á Jehová: santo será; dejará crecer las guedejas del cabello de su cabeza.
Números 17:8|Y aconteció que el día siguiente vino Moisés al tabernáculo del testimonio; y he aquí que la vara de Aarón de la casa de Leví había brotado, y echado flores, y arrojado renuevos, y producido almendras.
Deuteronomio 34:6|Y enterrólo en el valle, en tierra de Moab, enfrente de Bethpeor; y ninguno sabe su sepulcro hasta hoy.
Deuteronomio 6:9|Y las escribirás en los postes de tu casa, y en tus portadas.
Deuteronomio 11:29|Y será que, cuando Jehová tu Dios te introdujere en la tierra á la cual vas para poseerla, pondrás la bendición sobre el monte Gerizim, y la maldición sobre el monte Ebal:
1 Samuel 16:23|Y cuando el espíritu malo de parte de Dios era sobre Saúl, David tomaba el arpa, y tañía con su mano; y Saúl tenía refrigerio, y estaba mejor, y el espíritu malo se apartaba de él.
1 Samuel 16:11|Entonces dijo Samuel á Isaí: ¿Hanse acabado los mozos? Y él respondió: Aun queda el menor, que apacienta las ovejas. Y dijo Samuel á Isaí: Envía por él, porque no nos asentaremos á la mesa hasta que él venga aquí.
1 Samuel 16:13|Y Samuel tomó el cuerno del aceite, y ungiólo de entre sus hermanos: y desde aquel día en adelante el espíritu de Jehová tomó á David. Levantóse luego Samuel, y volvióse á Rama.
Jueces 14:6|Y el espíritu de Jehová cayó sobre él, y despedazólo como quien despedaza un cabrito, sin tener nada en su mano: y no dió á entender á su padre ni á su madre lo que había hecho.
1 Reyes 6:1|Y fué en el año cuatrocientos ochenta después que los hijos de Israel salieron de Egipto, en el cuarto año del principio del reino de Salomón sobre Israel, en el mes de Ziph, que es el mes segundo, que él comenzó á edificar la casa de Jehová.
Josué 24:15|Y si mal os parece servir á Jehová, escogeos hoy á quién sirváis; si á los dioses á quienes sirvieron vuestros padres, cuando estuvieron de esotra parte del río, ó á los dioses de los Amorrheos en cuya tierra habitáis: que yo y mi casa serviremos á Jehová.
Josué 4:3|Y mandadles, diciendo: Tomaos de aquí del medio del Jordán, del lugar donde están firmes los pies de los sacerdotes, doce piedras, las cuales pasaréis con vosotros, y las asentaréis en el alojamiento donde habéis de tener la noche.
Jueces 7:16|Y repartiendo los trescientos hombres en tres escuadrones, dió á cada uno de ellos bocinas en sus manos, y cántaros vacíos con teas ardiendo dentro de los cántaros.
Jueces 15:15|Y hallando una quijada de asno fresca, extendió la mano y tomóla, é hirió con ella á mil hombres.
Jueces 16:30|Y dijo Samsón: Muera yo con los Filisteos. Y estribando con esfuerzo, cayó la casa sobre los príncipes, y sobre todo el pueblo que estaba en ella. Y fueron muchos más los que de ellos mató muriendo, que los que había muerto en su vida.
Rut 4:13|Booz pues tomó á Ruth, y ella fué su mujer; y luego que entró á ella, Jehová le dió que concibiese y pariese un hijo.
Rut 1:16|Y Ruth respondió: No me ruegues que te deje, y me aparte de ti: porque donde quiera que tú fueres, iré yo; y donde quiera que vivieres, viviré. Tu pueblo será mi pueblo, y tu Dios mi Dios.
1 Samuel 4:11|Y el arca de Dios fué tomada, y muertos los dos hijos de Eli, Ophni y Phinees.
1 Samuel 17:40|Tomó su cayado en su mano, y escogióse cinco piedras lisas del arroyo, y púsolas en el saco pastoril y en el zurrón que traía, y con su honda en su mano vase hacia el Filisteo.
1 Reyes 3:25|En seguida el rey dijo: Partid por medio el niño vivo, y dad la mitad á la una, y la otra mitad á la otra.
1 Reyes 17:6|Y los cuervos le traían pan y carne por la mañana, y pan y carne á la tarde; y bebía del arroyo.
1 Reyes 17:9|Levántate, vete á Sarepta de Sidón, y allí morarás: he aquí yo he mandado allí á una mujer viuda que te sustente.
Nehemías 1:11|Ruégote, oh Jehová, esté ahora atento tu oído á la oración de tu siervo, y á la oración de tus siervos, quienes desean temer tu nombre: y ahora concede hoy próspero suceso á tu siervo, y dale gracia delante de aquel varón. Porque yo servía de copero al rey.
Ester 1:19|Si parece bien al rey, salga mandamiento real delante de él, y escríbase entre las leyes de Persia y de Media, y no sea traspasado: Que no venga más Vasthi delante del rey Assuero: y dé el rey su reino á su compañera que sea mejor que ella.
Jueces 3:9|Y clamaron los hijos de Israel á Jehová; y Jehová suscitó salvador á los hijos de Israel y librólos; es á saber, á Othoniel hijo de Cenez, hermano menor de Caleb.
Jueces 3:15|Y clamaron los hijos de Israel á Jehová; y Jehová les suscitó salvador, á Aod, hijo de Gera, Benjamita, el cual tenía cerrada la mano derecha. Y los hijos de Israel enviaron con él un presente á Eglón rey de Moab.
1 Samuel 16:10|E hizo pasar Isaí sus siete hijos delante de Samuel; mas Samuel dijo á Isaí: Jehová no ha elegido á éstos.
1 Samuel 7:15|Y juzgó Samuel á Israel todo el tiempo que vivió.
2 Samuel 8:16|Y Joab hijo de Sarvia era general de su ejército; y Josaphat hijo de Ahilud, canciller;
1 Reyes 2:11|Los días que reinó David sobre Israel fueron cuarenta años: siete años reinó en Hebrón, y treinta y tres años reinó en Jerusalem.
1 Reyes 5:1|Hiram rey de Tiro envió también sus siervos á Salomón, luego que oyó que lo habían ungido por rey en lugar de su padre: porque Hiram había siempre amado á David.
1 Reyes 19:12|Y tras el terremoto un fuego: mas Jehová no estaba en el fuego. Y tras el fuego un silbo apacible y delicado.
2 Reyes 6:6|Y el varón de Dios dijo: ¿Dónde cayó? Y él le mostró el lugar. Entonces cortó él un palo, y echólo allí; é hizo nadar el hierro.
2 Reyes 18:13|Y á los catorce años del rey Ezechîas, subió Sennachêrib rey de Asiria contra todas las ciudades fuertes de Judá, y tomólas.
Job 1:20|Entonces Job se levantó, y rasgó su manto, y trasquiló su cabeza, y cayendo en tierra adoró;
Job 42:10|Y mudó Jehová la aflicción de Job, orando él por sus amigos: y aumentó al doble todas las cosas que habían sido de Job.
Salmos 150:6|Todo lo que respira alabe á JAH. Aleluya.
Salmos 1:1|Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores, ni en silla de escarnecedores se ha sentado;
Salmos 37:4|Pon asimismo tu delicia en Jehová, y él te dará las peticiones de tu corazón.
Salmos 46:10|Estad quietos, y conoced que yo soy Dios: ensalzado he de ser entre las gentes, ensalzado seré en la tierra.
Proverbios 15:1|La blanda respuesta quita la ira: mas la palabra áspera hace subir el furor.
Proverbios 18:10|Torre fuerte es el nombre de Jehová: á él correrá el justo, y será levantado.
Proverbios 22:1|De más estima es la buena fama que las muchas riquezas; y la buena gracia más que la plata y el oro.
Proverbios 16:18|Antes del quebrantamiento es la soberbia; y antes de la caída la altivez de espíritu.
Proverbios 31:10|Mujer fuerte, ¿quién la hallará? porque su estima sobrepuja largamente á la de piedras preciosas.
Eclesiastés 1:1|Palabras del Predicador, hijo de David, rey en Jerusalem.
Eclesiastés 3:4|Tiempo de llorar, y tiempo de reir; tiempo de endechar, y tiempo de bailar;
Eclesiastés 4:9|Mejores son dos que uno; porque tienen mejor paga de su trabajo.
Cantares 1:1|Canción de canciones, la cual es de Salomón.
Job 2:11|Y tres amigos de Job, Eliphaz Temanita, y Bildad Suhita, y Sophar Naamathita, luego que oyeron todo este mal que le había sobrevenido, vinieron cada uno de su lugar; porque habían concertado de venir juntos á condolecerse de él, y á consolarle.
Job 38:1|Y respondió Jehová á Job desde un torbellino, y dijo:
Salmos 51:1|Ten piedad de mí, oh Dios, conforme á tu misericordia: conforme á la multitud de tus piedades borra mis rebeliones.
Salmos 91:1|El que habita al abrigo del Altísimo, morará bajo la sombra del Omnipotente.
Salmos 46:1|Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.
Salmos 90:1|Señor, tú nos has sido refugio en generación y en generación.
Proverbios 27:17|Hierro con hierro se aguza; y el hombre aguza el rostro de su amigo.
Cantares 2:3|Como el manzano entre los árboles silvestres, así es mi amado entre los mancebos: bajo la sombra del deseado me senté, y su fruto fué dulce á mi paladar.
Isaías 9:6|Porque un niño nos es nacido, hijo nos es dado; y el principado sobre su hombro: y llamaráse su nombre Admirable, Consejero, Dios fuerte, Padre eterno, Príncipe de paz.
Isaías 6:8|Después oí la voz del Señor, que decía: ¿A quién enviaré, y quién nos irá? Entonces respondí yo: Heme aquí, envíame á mí.
Isaías 11:6|Morará el lobo con el cordero, y el tigre con el cabrito se acostará: el becerro y el león y la bestia doméstica andarán juntos, y un niño los pastoreará.
Jeremías 29:11|Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.
Jeremías 1:6|Y yo dije: ¡Ah! ¡ah! ¡Señor Jehová! He aquí, no sé hablar, porque soy niño.
Daniel 1:12|Prueba, te ruego, tus siervos diez días, y dennos legumbres á comer, y agua á beber.
Daniel 6:16|Entonces el rey mandó, y trajeron á Daniel, y echáronle en el foso de los leones. Y hablando el rey dijo á Daniel: El Dios tuyo, á quien tú continuamente sirves, él te libre.
Daniel 4:33|En la misma hora se cumplió la palabra sobre Nabucodonosor, y fué echado de entre los hombres; y comía hierba como los bueyes, y su cuerpo se bañaba con el rocío del cielo, hasta que su pelo creció como de águila, y sus uñas como de aves.
Jonás 2:1|Y oró Jonás desde el vientre del pez á Jehová su Dios,
Isaías 53:5|Mas él herido fué por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados.
Jeremías 32:9|Y compré la heredad de Hanameel, hijo de mi tío, la cual estaba en Anathoth, y peséle el dinero: diecisiete siclos de plata.
Jeremías 1:11|Y la palabra de Jehová fué á mí, diciendo: ¿Qué ves tú, Jeremías? Y dije: Yo veo una vara de almendro.
Ezequiel 47:1|Hízome tornar luego á la entrada de la casa; y he aquí aguas que salían de debajo del umbral de la casa hacia el oriente: porque la fachada de la casa estaba al oriente: y las aguas descendían de debajo, hacia el lado derecho de la casa, al mediodía del altar.
Jonás 3:4|Y comenzó Jonás á entrar por la ciudad, camino de un día, y pregonaba diciendo: De aquí á cuarenta días Nínive será destruída.
Zacarías 4:3|Y sobre él dos olivas, la una á la derecha del vaso, y la otra á su izquierda.
Lucas 2:39|Mas como cumplieron todas las cosas según la ley del Señor, se volvieron á Galilea, á su ciudad de Nazaret.
Mateo 4:18|Y andando Jesús junto á la mar de Galilea, vió á dos hermanos, Simón, que es llamado Pedro, y Andrés su hermano, que echaban la red en la mar; porque eran pescadores.
Mateo 13:55|¿No es éste el hijo del carpintero? ¿no se llama su madre María, y sus hermanos Jacobo y José, y Simón, y Judas?
Mateo 3:4|Y tenía Juan su vestido de pelos de camellos, y una cinta de cuero alrededor de sus lomos; y su comida era langostas y miel silvestre.
Mateo 26:48|Y el que le entregaba les había dado señal, diciendo: Al que yo besare, aquél es: prendedle.
Mateo 26:74|Entonces comenzó á hacer imprecaciones, y á jurar, diciendo: No conozco al hombre. Y el gallo cantó luego.
Mateo 27:26|Entonces les soltó á Barrabás: y habiendo azotado á Jesús, le entregó para ser crucificado.
Mateo 26:26-27|Y comiendo ellos, tomó Jesús el pan, y bendijo, y lo partió, y dió á sus discípulos, y dijo: Tomad, comed: esto es mi cuerpo. Y tomando el vaso, y hechas gracias, les dió, diciendo: Bebed de él todos;
Juan 21:17|Dícele la tercera vez: Simón, hijo de Jonás, ¿me amas? Entristecióse Pedro de que le dijese la tercera vez: ¿Me amas? y dícele: Señor, tú sabes todas las cosas; tú sabes que te amo. Dícele Jesús: Apacienta mis ovejas.
Marcos 15:39|Y el centurión que estaba delante de él, viendo que había espirado así clamando, dijo: Verdaderamente este hombre era el Hijo de Dios.
Juan 11:1|Estaba entonces enfermo uno llamado Lázaro, de Bethania, la aldea de María y de Marta su hermana.
Juan 1:29|El siguiente día ve Juan á Jesús que venía á él, y dice: He aquí el Cordero de Dios, que quita el pecado del mundo.
Juan 2:15|Y hecho un azote de cuerdas, echólos á todos del templo, y las ovejas, y los bueyes; y derramó los dineros de los cambiadores, y trastornó las mesas;
Hechos 2:14|Entonces Pedro, poniéndose en pie con los once, alzó su voz, y hablóles diciendo: Varones Judíos, y todos los que habitáis en Jerusalem, esto os sea notorio, y oid mis palabras.
Lucas 24:13-16|Y he aquí, dos de ellos iban el mismo día á una aldea que estaba de Jerusalem sesenta estadios, llamada Emmaús. E iban hablando entre sí de todas aquellas cosas que habían acaecido. Y aconteció que yendo hablando entre sí, y preguntándose el uno al otro…
Hechos 12:7|Y he aquí, el ángel del Señor sobrevino, y una luz resplandeció en la cárcel; é hiriendo á Pedro en el lado, le despertó, diciendo: Levántate prestamente. Y las cadenas se le cayeron de las manos.
Marcos 5:42|Y luego la muchacha se levantó, y andaba; porque tenía doce años. Y se espantaron de grande espanto.
Marcos 3:17|Y á Jacobo, hijo de Zebedeo, y á Juan hermano de Jacobo; y les apellidó Boanerges, que es, Hijos del trueno;
Lucas 6:15|Mateo y Tomás, Jacobo hijo de Alfeo, y Simón el que se llama Celador,
Hechos 4:36|Entonces José, que fué llamado de los apóstoles por sobrenombre, Bernabé, (que es interpretado, Hijo de consolación) Levita, natural de Cipro,
Hechos 5:5|Entonces Ananías, oyendo estas palabras, cayó y espiró. Y vino un gran temor sobre todos los que lo oyeron.
Juan 5:5|Y estaba allí un hombre que había treinta y ocho años que estaba enfermo.
Hechos 2:41|Así que, los que recibieron su palabra, fueron bautizados: y fueron añadidas á ellos aquel día como tres mil personas.
Romanos 1:1|Pablo, siervo de Jesucristo, llamado á ser apóstol, apartado para el evangelio de Dios,
Romanos 1:7|A todos los que estáis en Roma, amados de Dios, llamados santos: Gracia y paz tengáis de Dios nuestro Padre, y del Señor Jesucristo.
Romanos 5:8|Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros.
Romanos 8:38-39|Por lo cual estoy cierto que ni la muerte, ni la vida, ni ángeles, ni principados, ni potestades, ni lo presente, ni lo por venir, Ni lo alto, ni lo bajo, ni ninguna criatura nos podrá apartar del amor de Dios, que es en Cristo Jesús Señor nuestro.
Efesios 6:16|Sobre todo, tomando el escudo de la fe, con que podáis apagar todos los dardos de fuego del maligno.
Filipenses 2:10|Para que en el nombre de Jesús se doble toda rodilla de los que están en los cielos, y de los que en la tierra, y de los que debajo de la tierra;
Gálatas 6:7|No os engañéis: Dios no puede ser burlado: que todo lo que el hombre sembrare, eso también segará.
1 Juan 4:19|Nosotros le amamos á él, porque él nos amó primero.
Apocalipsis 21:4|Y limpiará Dios toda lágrima de los ojos de ellos; y la muerte no será más; y no habrá más llanto, ni clamor, ni dolor: porque las primeras cosas son pasadas.
Apocalipsis 1:12|Y me volví á ver la voz que hablaba conmigo: y vuelto, vi siete candeleros de oro;
Santiago 1:19|Por esto, mis amados hermanos, todo hombre sea pronto para oir, tardío para hablar, tardío para airarse:
1 Corintios 1:2|A la iglesia de Dios que está en Corinto, santificados en Cristo Jesús, llamados santos, y á todos los que invocan el nombre de nuestro Señor Jesucristo en cualquier lugar, Señor de ellos y nuestro:
1 Corintios 10:13|No os ha tomado tentación, sino humana: mas fiel es Dios, que no os dejará ser tentados más de lo que podéis llevar; antes dará también juntamente con la tentación la salida, para que podáis aguantar.
Hebreos 12:1|Por tanto nosotros también, teniendo en derredor nuestro una tan grande nube de testigos, dejando todo el peso del pecado que nos rodea, corramos con paciencia la carrera que nos es propuesta,
Santiago 1:2|Hermanos míos, tened por sumo gozo cuando cayereis en diversas tentaciones;
Hebreos 11:5|Por la fe Enoc fué traspuesto para no ver muerte, y no fué hallado, porque lo traspuso Dios. Y antes que fuese traspuesto, tuvo testimonio de haber agradado á Dios.
Filipenses 4:4|Gozaos en el Señor siempre: otra vez digo: Que os gocéis.
Apocalipsis 2:4|Pero tengo contra ti que has dejado tu primer amor.
Apocalipsis 2:10|No tengas ningún temor de las cosas que has de padecer. He aquí, el diablo ha de enviar algunos de vosotros á la cárcel, para que seáis probados, y tendréis tribulación de diez días. Sé fiel hasta la muerte, y yo te daré la corona de la vida.
Filemón 1|(1:1) Pablo, prisionero de Jesucristo, y el hermano Timoteo, á Filemón amado, y coadjutor nuestro;
1 Crónicas 1:1|Adam, Seth, Enos,
1 Crónicas 21:1-7|Mas Satanás se levantó contra Israel, é incitó á David á que contase á Israel. Y dijo David á Joab y á los príncipes del pueblo: Id, contad á Israel desde Beer-seba hasta Dan, y traedme el número de ellos para que yo lo sepa. Y dijo Joab…
Esdras 3:8|Y en el año segundo de su venida á la casa de Dios en Jerusalem, en el mes segundo, comenzaron Zorobabel hijo de Sealthiel, y Jesuá hijo de Josadec, y los otros sus hermanos, los sacerdotes y los Levitas…
Oseas 11:1|Cuando Israel era muchacho, yo lo amé, y de Egipto llamé á mi hijo.
Joel 2:13|Y lacerad vuestro corazón, y no vuestros vestidos; y convertíos á Jehová vuestro Dios; porque misericordioso es y clemente, tardo para la ira, y grande en misericordia, y que se arrepiente del castigo.
Abdías 1:6|¡Cómo fueron escudriñadas las cosas de Esaú! sus cosas escondidas fueron buscadas.
Miqueas 4:3|Y juzgará entre muchos pueblos, y corregirá fuertes gentes hasta muy lejos: y martillarán sus espadas para azadones, y sus lanzas para hoces: no alzará espada gente contra gente, ni más se ensayarán para la guerra.
Nahúm 1:7|Bueno es Jehová para fortaleza en el día de la angustia; y conoce á los que en él confían.
Nahúm 1:1|Carga de Nínive. Libro de la visión de Nahum de El-kosh.
Habacuc 2:2|Y Jehová me respondió, y dijo: Escribe la visión, y declárala en tablas, para que corra el que leyere en ella.
Sofonías 3:17|Jehová en medio de ti, poderoso, él salvará; gozaráse sobre ti con alegría, callará de amor, se regocijará sobre ti con cantar.
Colosenses 3:2|Poned la mira en las cosas de arriba, no en las de la tierra.
Colosenses 4:7-9|Todos mis negocios os hará saber Tichîco, hermano amado y fiel ministro y consiervo en el Señor: El cual os he enviado á esto mismo, para que entienda vuestros negocios, y consuele vuestros corazones; Con Onésimo, amado y fiel hermano, el cual es de vosotros.…
1 Tesalonicenses 5:16|Estad siempre gozosos.
2 Tesalonicenses 3:13|Y vosotros, hermanos, no os canséis de hacer bien.
2 Tesalonicenses 2:1|Empero os rogamos, hermanos, cuanto á la venida de nuestro Señor Jesucristo, y nuestro recogimiento á él,
1 Timoteo 1:3|Como te rogué que te quedases en Efeso, cuando partí para Macedonia, para que requirieses á algunos que no enseñen diversa doctrina,
2 Timoteo 1:5|Trayendo á la memoria la fe no fingida que hay en ti, la cual residió primero en tu abuela Loida, y en tu madre Eunice; y estoy cierto que en ti también.
Tito 2:11|Porque la gracia de Dios que trae salvación á todos los hombres, se manifestó,
1 Pedro 3:15|Sino santificad al Señor Dios en vuestros corazones, y estad siempre aparejados para responder con mansedumbre y reverencia á cada uno que os demande razón de la esperanza que hay en vosotros:
2 Pedro 3:13|Bien que esperamos cielos nuevos y tierra nueva, según sus promesas, en los cuales mora la justicia.
2 Juan 6|(1:6) Y este es amor, que andemos según sus mandamientos. Este es el mandamiento: Que andéis en él, como vosotros habéis oído desde el principio.
3 Juan 9|(1:9) Yo he escrito á la iglesia: mas Diótrefes, que ama tener el primado entre ellos, no nos recibe.
Judas 1|(1:1) Judas, siervo de Jesucristo, y hermano de Jacobo, á los llamados, santificados en Dios Padre, y conservados en Jesucristo:
Salmos 23:4|Aunque ande en valle de sombra de muerte, no temeré mal alguno; porque tú estarás conmigo: tu vara y tu cayado me infundirán aliento.
Proverbios 17:17|En todo tiempo ama el amigo; y el hermano para la angustia es nacido.
Eclesiastés 12:1|Y acuérdate de tu Criador en los días de tu juventud, antes que vengan los malos días, y lleguen los años, de los cuales digas, No tengo en ellos contentamiento;
Jeremías 1:1|Las palabras de Jeremías hijo de Hilcías, de los sacerdotes que estuvieron en Anathoth, en tierra de Benjamín.
Daniel 1:6|Y fueron entre ellos, de los hijos de Judá, Daniel, Ananías, Misael y Azarías:
Ezequiel 37:1|Y la mano de Jehová fué sobre mí, y sacóme en espíritu de Jehová, y púsome en medio de un campo que estaba lleno de huesos.
Éxodo 1:1|Estos son los nombres de los hijos de Israel, que entraron en Egipto con Jacob; cada uno entró con su familia.
Mateo 1:1|Libro de la generación de Jesucristo, hijo de David, hijo de Abraham.
Levítico 1:5|Entonces degollará el becerro en la presencia de Jehová; y los sacerdotes, hijos de Aarón, ofrecerán la sangre, y la rociarán alrededor sobre el altar, el cual está á la puerta del tabernáculo del testimonio.
Levítico 23:42|En cabañas habitaréis siete días: todo natural de Israel habitará en cabañas;
Levítico 25:4|Y el séptimo año la tierra tendrá sábado de holganza, sábado á Jehová: no sembrarás tu tierra, ni podarás tu viña.
Levítico 27:30|Y todas las décimas de la tierra, así de la simiente de la tierra como del fruto de los árboles, de Jehová son: es cosa consagrada á Jehová.
Números 18:20|Y Jehová dijo á Aarón: De la tierra de ellos no tendrás heredad, ni entre ellos tendrás parte: Yo soy tu parte y tu heredad en medio de los hijos de Israel.
Números 20:11|Entonces alzó Moisés su mano, é hirió la peña con su vara dos veces: y salieron muchas aguas, y bebió la congregación, y sus bestias.
Números 11:26|Y habían quedado en el campo dos varones, llamado el uno Eldad y el otro Medad, sobre los cuales también reposó el espíritu: estaban estos entre los escritos, mas no habían salido al tabernáculo; y profetizaron en el campo.
Números 13:25|Y volvieron de reconocer la tierra al cabo de cuarenta días.
Números 12:10|Y la nube se apartó del tabernáculo: y he aquí que María era leprosa como la nieve; y miró Aarón á María, y he aquí que estaba leprosa.
Deuteronomio 28:13|Y te pondrá Jehová por cabeza, y no por cola: y estarás encima solamente, y no estarás debajo; cuando obedecieres á los mandamientos de Jehová tu Dios, que yo te ordeno hoy, para que los guardes y cumplas.
Éxodo 28:15-21|Harás asimismo el racional del juicio de primorosa obra, le has de hacer conforme á la obra del ephod, de oro, y cárdeno, y púrpura, y carmesí, y lino torcido. Será cuadrado y doble, de un palmo de largo y un palmo de ancho…
Éxodo 13:21|Y Jehová iba delante de ellos de día en una columna de nube, para guiarlos por el camino; y de noche en una columna de fuego para alumbrarles; á fin de que anduviesen de día y de noche.
Éxodo 6:20|Y Amram tomó por mujer á Jochêbed su tía; la cual le parió á Aarón y á Moisés. Y los años de la vida de Amram fueron ciento treinta y siete años.
Éxodo 2:3|Pero no pudiendo ocultarle más tiempo, tomó una arquilla de juncos, y calafateóla con pez y betún, y colocó en ella al niño, y púsolo en un carrizal á la orilla del río:
Génesis 2:7|Formó, pues, Jehová Dios al hombre del polvo de la tierra, y alentó en su nariz soplo de vida; y fué el hombre en alma viviente.
Josué 14:10-13|… y los echaré como Jehová ha dicho. Josué entonces le bendijo, y dió á Caleb hijo de Jephone á Hebrón por heredad.
Josué 13:8|Porque la otra media recibió su heredad con los Rubenitas y Gaditas, la cual les dió Moisés de la otra parte del Jordán al oriente, según que se la dió Moisés siervo de Jehová:
2 Samuel 12:24|Y consoló David á Bath-sheba su mujer, y entrando á ella, durmió con ella; y parió un hijo, y llamó su nombre Salomón, al cual amó Jehová:
2 Samuel 6:16|Y como el arca de Jehová llegó á la ciudad de David, aconteció que Michâl hija de Saúl miró desde una ventana, y vió al rey David que saltaba con toda su fuerza delante de Jehová: y menosprecióle en su corazón.
2 Samuel 11:3|Y envió David á preguntar por aquella mujer, y dijéronle: Aquella es Bath-sheba hija de Eliam, mujer de Uría Hetheo.
2 Reyes 11:1-3|Y Athalía madre de Ochôzías, viendo que su hijo era muerto, levantóse, y destruyó toda la simiente real. Pero tomando Josaba hija del rey Joram, hermana de Ochôzías, á Joas hijo de Ochôzías, sacólo furtivamente de entre los hijos del rey, que se mataban…
2 Reyes 4:8|Y aconteció también que un día pasaba Eliseo por Sunem; y había allí una mujer principal, la cual le constriñó á que comiese del pan: y cuando por allí pasaba, veníase á su casa á comer del pan.
2 Reyes 19:35|Y aconteció que la misma noche salió el ángel de Jehová, é hirió en el campo de los Asirios ciento ochenta y cinco mil; y como se levantaron por la mañana, he aquí los cuerpos de los muertos.
1 Crónicas 17:1-12|Y aconteció que morando David en su casa, dijo David al profeta Nathán: He aquí yo habito en casa de cedro, y el arca del pacto de Jehová debajo de cortinas. Y Nathán dijo á David: Haz todo lo que está en tu corazón, porque Dios es contigo.…
2 Crónicas 9:30|Y reinó Salomón en Jerusalem sobre todo Israel cuarenta años.
2 Crónicas 34:14-15|Y al sacar el dinero que había sido metido en la casa de Jehová, Hilcías el sacerdote halló el libro de la ley de Jehová dada por mano de Moisés. Y dando cuenta Hilcías, dijo á Saphán escriba: Yo he hallado el libro de la ley en la casa de Jehová.…
Esdras 5:1|Y profetizaron Haggeo profeta, y Zacarías hijo de Iddo, profetas, á los Judíos que estaban en Judá y en Jerusalem yendo en nombre del Dios de Israel á ellos.
Nehemías 2:4|Y díjome el rey: ¿Qué cosa pides? Entonces oré al Dios de los cielos,
Nehemías 4:17|Los que edificaban en el muro, y los que llevaban cargas y los que cargaban, con la una mano trabajaban en la obra, y en la otra tenían la espada.
Lamentaciones 1:1|¡Cómo está sentada sola la ciudad populosa! La grande entre las naciones se ha vuelto como viuda, la señora de provincias es hecha tributaria.
Lamentaciones 3:22|Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias.
Ezequiel 3:17|Hijo del hombre, yo te he puesto por atalaya á la casa de Israel: oirás pues tú la palabra de mi boca, y amonestarlos has de mi parte.
Ezequiel 1:1|Y fué que á los treinta años, en el mes cuarto, á cinco del mes, estando yo en medio de los trasportados junto al río de Chebar, los cielos se abrieron, y vi visiones de Dios.
Oseas 1:2|El principio de la palabra de Jehová con Oseas. Y dijo Jehová á Oseas: Ve, tómate una mujer fornicaria, é hijos de fornicaciones: porque la tierra se dará á fornicar apartándose de Jehová.
Oseas 6:6|Porque misericordia quise, y no sacrificio; y conocimiento de Dios más que holocaustos.
Joel 2:25|Y os restituiré los años que comió la oruga, la langosta, el pulgón, y el revoltón; mi grande ejército que envié contra vosotros.
Hechos 2:16-17|Mas esto es lo que fué dicho por el profeta Joel: Y será en los postreros días, dice Dios, derramaré de mi Espíritu sobre toda carne, y vuestros hijos y vuestras hijas profetizarán; y vuestros mancebos verán visiones, y vuestros viejos soñarán sueños:
Amós 7:15|Y Jehová me tomó de tras el ganado, y díjome Jehová: Ve, y profetiza á mi pueblo Israel.
Amós 7:12|Y Amasías dijo á Amós: Vidente, vete, y huye á tierra de Judá, y come allá tu pan, y profetiza allí:
Abdías 1:10|Por la injuria de tu hermano Jacob te cubrirá vergüenza, y serás talado para siempre.
Abdías 1:3|La soberbia de tu corazón te ha engañado, tú que moras en las hendiduras de las peñas, en tu altísima morada; que dices en tu corazón: ¿Quién me derribará á tierra?
Miqueas 4:4|Y cada uno se sentará debajo de su vid y debajo de su higuera, y no habrá quien amedrente: porque la boca de Jehová de los ejércitos lo ha hablado.
Miqueas 1:1|Palabra de Jehová que fué á Miqueas de Morasti en días de Jotham, Achâz, y Ezechîas, reyes de Judá: lo que vió sobre Samaria y Jerusalem.
Nahúm 1:3|Jehová es tardo para la ira, y grande en poder, y no tendrá al culpado por inocente. Jehová marcha entre la tempestad y turbión, y las nubes son el polvo de sus pies.
Nahúm 1:15|He aquí sobre los montes los pies del que trae buenas nuevas, del que pregona la paz. Celebra, oh Judá, tus fiestas, cumple tus votos: porque nunca más pasará por ti el malvado; pereció del todo.
Habacuc 1:2|¿Hasta cuándo, oh Jehová, clamaré, y no oirás; y daré voces á ti á causa de la violencia, y no salvarás?
Habacuc 2:14|Porque la tierra será llena de conocimiento de la gloria de Jehová, como las aguas cubren la mar.
Sofonías 2:3|Buscad á Jehová todos los humildes de la tierra, que pusisteis en obra su juicio; buscad justicia, buscad mansedumbre: quizás seréis guardados en el día del enojo de Jehová.
Hageo 2:9|La gloria de aquesta casa postrera será mayor que la de la primera, ha dicho Jehová de los ejércitos; y daré paz en este lugar, dice Jehová de los ejércitos.
Zacarías 1:8|Vi de noche, y he aquí un varón que cabalgaba sobre un caballo bermejo, el cual estaba entre los mirtos que había en la hondura; y detrás de él había caballos bermejos, overos, y blancos.
Zacarías 2:8|Porque así ha dicho Jehová de los ejércitos: Después de la gloria me enviará él á las gentes que os despojaron: porque el que os toca, toca á la niña de su ojo.
Malaquías 4:2|Mas á vosotros los que teméis mi nombre, nacerá el Sol de justicia, y en sus alas traerá salud: y saldréis, y saltaréis como becerros de la manada.
2 Corintios 12:9|Y me ha dicho: Bástate mi gracia; porque mi potencia en la flaqueza se perfecciona. Por tanto, de buena gana me gloriaré más bien en mis flaquezas, porque habite en mí la potencia de Cristo.
2 Corintios 4:7|Tenemos empero este tesoro en vasos de barro, para que la alteza del poder sea de Dios, y no de nosotros:
Gálatas 3:28|No hay Judío, ni Griego; no hay siervo, ni libre; no hay varón, ni hembra: porque todos vosotros sois uno en Cristo Jesús.
Gálatas 1:18|Después, pasados tres años, fuí á Jerusalem á ver á Pedro, y estuve con él quince días.
Efesios 4:32|Antes sed los unos con los otros benignos, misericordiosos, perdonándoos los unos á los otros, como también Dios os perdonó en Cristo.
Efesios 5:25|Maridos, amad á vuestras mujeres, así como Cristo amó á la iglesia, y se entregó á sí mismo por ella,
Filipenses 2:5|Haya, pues, en vosotros este sentir que hubo también en Cristo Jesús:
Colosenses 3:12|Vestíos pues, como escogidos de Dios, santos y amados, de entrañas de misericordia, de benignidad, de humildad, de mansedumbre, de tolerancia;
1 Tesalonicenses 4:16|Porque el mismo Señor con aclamación, con voz de arcángel, y con trompeta de Dios, descenderá del cielo; y los muertos en Cristo resucitarán primero:
1 Tesalonicenses 5:21|Examinadlo todo; retened lo bueno.
2 Tesalonicenses 3:3|Mas fiel es el Señor, que os confirmará y guardará del mal.
2 Tesalonicenses 3:1|Resta, hermanos, que oréis por nosotros, que la palabra del Señor corra y sea glorificada así como entre vosotros:
1 Timoteo 4:12|Ninguno tenga en poco tu juventud; pero sé ejemplo de los fieles en palabra, en conversación, en caridad, en espíritu, en fe, en limpieza.
1 Timoteo 2:5|Porque hay un Dios, asimismo un mediador entre Dios y los hombres, Jesucristo hombre;
2 Timoteo 1:7|Porque no nos ha dado Dios el espíritu de temor, sino el de fortaleza, y de amor, y de templanza.
2 Timoteo 4:10|Porque Demas me ha desamparado, amando este siglo, y se ha ido á Tesalónica; Crescente á Galacia, Tito á Dalmacia.
Tito 3:5|No por obras de justicia que nosotros habíamos hecho, mas por su misericordia nos salvó, por el lavacro de la regeneración, y de la renovación del Espíritu Santo;
Tito 2:7|Mostrándote en todo por ejemplo de buenas obras; en doctrina haciendo ver integridad, gravedad,
Filemón 16|(1:16) No ya como siervo, antes más que siervo, como hermano amado, mayormente de mí, pero cuánto más de ti, en la carne y en el Señor.
1 Pedro 5:8|Sed templados, y velad; porque vuestro adversario el diablo, cual león rugiente, anda alrededor buscando á quien devore:
1 Pedro 4:8|Y sobre todo, tened entre vosotros ferviente caridad; porque la caridad cubrirá multitud de pecados.
2 Pedro 1:19|Tenemos también la palabra profética más permanente, á la cual hacéis bien de estar atentos como á una antorcha que alumbra en lugar oscuro hasta que el día esclarezca, y el lucero de la mañana salga en vuestros corazones:
2 Pedro 3:18|Mas creced en la gracia y conocimiento de nuestro Señor y Salvador Jesucristo. A él sea gloria ahora y hasta el día de la eternidad. Amén.
1 Juan 1:5|Y este es el mensaje que oímos de él, y os anunciamos: Que Dios es luz, y en él no hay ningunas tinieblas.
1 Juan 2:1|Hijitos míos, estas cosas os escribo, para que no pequéis; y si alguno hubiere pecado, abogado tenemos para con el Padre, á Jesucristo el justo;
3 Juan 12|(1:12) Todos dan testimonio de Demetrio, y aun la misma verdad: y también nosotros damos testimonio; y vosotros habéis conocido que nuestro testimonio es verdadero.
Judas 24-25|A aquel, pues, que es poderoso para guardaros sin caída, y presentaros delante de su gloria irreprensibles, con grande alegría, Al Dios solo sabio, nuestro Salvador, sea gloria y magnificencia, imperio y potencia, ahora y en todos los siglos. Amén.
Hebreos 4:12|Porque la palabra de Dios es viva y eficaz, y más penetrante que toda espada de dos filos: y que alcanza hasta partir el alma, y aun el espíritu, y las coyunturas y tuétanos, y discierne los pensamientos y las intenciones del corazón.
Santiago 3:5|Así también, la lengua es un miembro pequeño, y se gloría de grandes cosas. He aquí, un pequeño fuego ¡cuán grande bosque enciende!
Marcos 10:16|Y tomándolos en los brazos, poniendo las manos sobre ellos, los bendecía.
Lucas 2:14|Gloria en las alturas á Dios, y en la tierra paz, buena voluntad para con los hombres.
Juan 14:6|Jesús le dice: Yo soy el camino, y la verdad, y la vida: nadie viene al Padre, sino por mí.
Mateo 7:24|Cualquiera, pues, que me oye estas palabras, y las hace, le compararé á un hombre prudente, que edificó su casa sobre la peña;
Mateo 13:31-32|Otra parábola les propuso, diciendo: El reino de los cielos es semejante al grano de mostaza, que tomándolo alguno lo sembró en su campo: El cual á la verdad es la más pequeña de todas las simientes; mas cuando ha crecido, es la mayor de las hortalizas…
Hechos 9:25|Entonces los discípulos, tomándole de noche, le bajaron por el muro en una espuerta.
Proverbios 3:6|Reconócelo en todos tus caminos, y él enderezará tus veredas.
Job 32:2|Entonces Eliú hijo de Barachêl, Bucita,, de la familia de Ram, se enojó con furor contra Job: enojóse con furor, por cuanto justificaba su vida más que á Dios.
Job 2:13|Así se sentaron con él en tierra por siete días y siete noches, y ninguno le hablaba palabra, porque veían que el dolor era muy grande.
Job 40:15|He aquí ahora behemoth, al cual yo hice contigo; hierba come como buey.
Job 42:16|Y después de esto vivió Job ciento y cuarenta años, y vió á sus hijos, y á los hijos de sus hijos, hasta la cuarta generación.
Job 42:14|Y llamó el nombre de la una, Jemimah, y el nombre de la segunda, Cesiah, y el nombre de la tercera, Keren-happuch.
Job 1:21|Y dijo: Desnudo salí del vientre de mi madre, y desnudo tornaré allá. Jehová dió, y Jehová quitó: sea el nombre de Jehová bendito.
Job 28:28|Y dijo al hombre: He aquí que el temor del Señor es la sabiduría, y el apartarse del mal la inteligencia.
Salmos 100:1|Cantad alegres á Dios, habitantes de toda la tierra.
Salmos 118:24|Este es el día que hizo Jehová: nos gozaremos y alegraremos en él.
Salmos 19:1|Los cielos cuentan la gloria de Dios, y la expansión denuncia la obra de sus manos.
Salmos 51:10|Crea en mí, oh Dios, un corazón limpio; y renueva un espíritu recto dentro de mí.
Salmos 133:1|¡Mirad cuán bueno y cuán delicioso es habitar los hermanos igualmente en uno!
Salmos 34:8|Gustad, y ved que es bueno Jehová: dichoso el hombre que confiará en él.
Salmos 103:12|Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones.
Salmos 27:1|Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?
Salmos 1:3|Y será como el árbol plantado junto á arroyos de aguas, que da su fruto en su tiempo, y su hoja no cae; y todo lo que hace, prosperará.
Salmos 119:11|En mi corazón he guardado tus dichos, para no pecar contra ti.
Salmos 56:3|En el día que temo, yo en ti confío.
Salmos 136:1|Alabad á Jehová, porque es bueno; porque para siempre es su misericordia.
Salmos 23:2|En lugares de delicados pastos me hará yacer: junto á aguas de reposo me pastoreará.
Salmos 23:5|Aderezarás mesa delante de mí, en presencia de mis angustiadores: ungiste mi cabeza con aceite: mi copa está rebosando.
Salmos 150:3|Alabadle á son de bocina: alabadle con salterio y arpa.
Proverbios 1:7|El principio de la sabiduría es el temor de Jehová: los insensatos desprecian la sabiduría y la enseñanza.
Proverbios 10:4|La mano negligente hace pobre: mas la mano de los diligentes enriquece.
Proverbios 12:25|El cuidado congojoso en el corazón del hombre, lo abate; mas la buena palabra lo alegra.
Proverbios 13:20|El que anda con los sabios, sabio será; mas el que se allega á los necios, será quebrantado.
Proverbios 14:34|La justicia engrandece la nación: mas el pecado es afrenta de las naciones.
Proverbios 16:3|Encomienda á Jehová tus obras, y tus pensamientos serán afirmados.
Proverbios 26:11|Como perro que vuelve á su vómito, así el necio que repite su necedad.
Proverbios 18:21|La muerte y la vida están en poder de la lengua; y el que la ama comerá de sus frutos.
Proverbios 6:16|Seis cosas aborrece Jehová, y aun siete abomina su alma:
Proverbios 19:17|A Jehová empresta el que da al pobre, y él le dará su paga.
Eclesiastés 9:10|Todo lo que te viniere á la mano para hacer, hazlo según tus fuerzas; porque en el sepulcro, adonde tú vas, no hay obra, ni industria, ni ciencia, ni sabiduría.
Eclesiastés 1:9|¿Qué es lo que fué? Lo mismo que será. ¿Qué es lo que ha sido hecho? Lo mismo que se hará: y nada hay nuevo debajo del sol.
Eclesiastés 5:2|No te des priesa con tu boca, ni tu corazón se apresure á proferir palabra delante de Dios; porque Dios está en el cielo, y tú sobre la tierra: por tanto, sean pocas tus palabras.
Eclesiastés 11:1|Echa tu pan sobre las aguas; que después de muchos días lo hallarás.
Eclesiastés 3:2|Tiempo de nacer, y tiempo de morir; tiempo de plantar, y tiempo de arrancar lo plantado;
Cantares 2:11|Porque he aquí ha pasado el invierno, hase mudado, la lluvia se fué;
Cantares 2:15|Cazadnos las zorras, las zorras pequeñas, que echan á perder las viñas; pues que nuestras viñas están en cierne.
Cantares 4:7|Toda tú eres hermosa, amiga mía, y en ti no hay mancha.
Cantares 5:2|Yo dormía, pero mi corazón velaba: la voz de mi amado que llamaba: Abreme, hermana mía, amiga mía, paloma mía, perfecta mía; porque mi cabeza está llena de rocío, mis cabellos de las gotas de la noche.
Josué 1:1|Y aconteció después de la muerte de Moisés siervo de Jehová, que Jehová habló á Josué hijo de Nun, ministro de Moisés, diciendo:
Josué 1:9|Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.
Josué 2:18|He aquí, cuando nosotros entráremos en la tierra, tú atarás este cordón de grana á la ventana por la cual nos descolgaste: y tú juntarás en tu casa tu padre y tu madre, tus hermanos y toda la familia de tu padre.
Josué 24:29|Y después de estas cosas murió Josué, hijo de Nun, siervo de Jehová, siendo de ciento y diez años.
Jueces 6:25|Y aconteció que la misma noche le dijo Jehová: Toma un toro del hato de tu padre, y otro toro de siete años, y derriba el altar de Baal que tu padre tiene, y corta también el bosque que está junto á él:
Jueces 13:2|Y había un hombre de Sora, de la tribu de Dan, el cual se llamaba Manoa; y su mujer era estéril, que nunca había parido.
Jueces 16:3|Mas Samsón durmió hasta la media noche; y á la media noche se levantó, y tomando las puertas de la ciudad con sus dos pilares y su cerrojo, echóselas al hombro, y fuése, y subióse con ellas á la cumbre del monte que está delante de Hebrón.
Jueces 9:6|Y reunidos todos los de Sichêm con toda la casa de Millo, fueron y eligieron á Abimelech por rey, cerca de la llanura del pilar que estaba en Sichêm.
Jueces 9:53|Mas una mujer dejó caer un pedazo de una rueda de molino sobre la cabeza de Abimelech, y quebróle los cascos.
Rut 1:19|Anduvieron pues ellas dos hasta que llegaron á Beth-lehem: y aconteció que entrando en Beth-lehem, toda la ciudad se conmovió por razón de ellas, y decían: ¿No es ésta Noemi?
Rut 1:20|Y ella les respondía: No me llaméis Noemi, sino llamadme Mara: porque en grande amargura me ha puesto el Todopoderoso.
Rut 1:14|Mas ellas alzando otra vez su voz, lloraron: y Orpha besó á su suegra, mas Ruth se quedó con ella.
1 Samuel 1:11|… y te acordares de mí, y no te olvidares de tu sierva, mas dieres á tu sierva un hijo varón, yo lo dedicaré á Jehová todos los días de su vida, y no subirá navaja sobre su cabeza.
1 Samuel 8:5|Y dijéronle: He aquí tú has envejecido, y tus hijos no van por tus caminos: por tanto, constitúyenos ahora un rey que nos juzgue, como todas las gentes.
1 Samuel 3:8|Jehová pues llamó la tercera vez á Samuel. Y él levantándose vino á Eli, y dijo: Heme aquí; ¿para qué me has llamado? Entonces entendió Eli que Jehová llamaba al joven.
1 Samuel 17:34|Y David respondió á Saúl: Tu siervo era pastor en las ovejas de su padre, y venía un león, ó un oso, y tomaba algún cordero de la manada,
1 Samuel 25:3|El nombre de aquel varón era Nabal, y el nombre de su mujer, Abigail. Y era aquella mujer de buen entendimiento y de buena gracia; mas el hombre era duro y de malos hechos; y era del linaje de Caleb.
1 Samuel 17:4|Salió entonces un varón del campo de los Filisteos que se puso entre los dos campos, el cual se llamaba Goliath, de Gath, y tenía de altura seis codos y un palmo.
2 Samuel 6:6|Y cuando llegaron á la era de Nachôn, Uzza extendió la mano al arca de Dios, y túvola; porque los bueyes daban sacudidas.
2 Samuel 12:3|Mas el pobre no tenía más que una sola cordera, que él había comprado y criado, y que había crecido con él y con sus hijos juntamente, comiendo de su bocado, y bebiendo de su vaso, y durmiendo en su seno: y teníala como á una hija.
2 Samuel 7:16|Y será afirmada tu casa y tu reino para siempre delante de tu rostro; y tu trono será estable eternalmente.
2 Samuel 13:28|Y había Absalom dado orden á sus criados, diciendo: Ahora bien, mirad cuándo el corazón de Amnón estará alegre del vino, y en diciéndoos yo, Herid á Amnón, entonces matadle, y no temáis; que yo os lo he mandado. Esforzaos pues, y sed valientes.
2 Samuel 24:15|Y envió Jehová pestilencia á Israel desde la mañana hasta el tiempo señalado: y murieron del pueblo, desde Dan hasta Beer-seba, setenta mil hombres.
1 Reyes 4:32|Y propuso tres mil parábolas; y sus versos fueron mil y cinco.
1 Reyes 18:22|Y Elías tornó á decir al pueblo: Sólo yo he quedado profeta de Jehová; mas de los profetas de Baal hay cuatrocientos y cincuenta hombres.
1 Reyes 16:24|Y compró él de Semer el monte de Samaria por dos talentos de plata, y edificó en el monte: y llamó el nombre de la ciudad que edificó, Samaria, del nombre de Semer, señor que fué de aquel monte.
1 Reyes 12:28|Y habido consejo, hizo el rey dos becerros de oro, y dijo al pueblo: Harto habéis subido á Jerusalem: he aquí tus dioses, oh Israel, que te hicieron subir de la tierra de Egipto.
1 Reyes 17:1|Entonces Elías Thisbita, que era de los moradores de Galaad, dijo á Achâb: Vive Jehová Dios de Israel, delante del cual estoy, que no habrá lluvia ni rocío en estos años, sino por mi palabra.
2 Reyes 11:21|Era Joas de siete años cuando comenzó á reinar.
2 Reyes 19:14|Y tomó Ezechîas las letras de mano de los embajadores; y después que las hubo leído, subió á la casa de Jehová, y extendiólas Ezechîas delante de Jehová.
2 Reyes 2:21|Y saliendo él á los manaderos de las aguas, echó dentro la sal, y dijo: Así ha dicho Jehová: Yo sané estas aguas, y no habrá más en ellas muerte ni enfermedad.
2 Reyes 25:8|En el mes quinto, á los siete del mes, siendo el año diecinueve de Nabucodonosor rey de Babilonia, vino á Jerusalem Nabuzaradán, capitán de los de la guardia, siervo del rey de Babilonia.
1 Crónicas 12:32|Y de los hijos de Issachâr, doscientos principales, entendidos en los tiempos, y que sabían lo que Israel debía hacer, cuyo dicho seguían todos sus hermanos.
1 Crónicas 28:11|Y David dió á Salomón su hijo la traza del pórtico, y de sus casas, y de sus oficinas, y de sus salas, y de sus recámaras, y de la casa del propiciatorio.
1 Crónicas 21:1|Mas Satanás se levantó contra Israel, é incitó á David á que contase á Israel.
2 Crónicas 14:9|Y salió contra ellos Zera Etiope con un ejército de mil millares, y trescientos carros; y vino hasta Maresa.
2 Crónicas 7:14|Si se humillare mi pueblo, sobre los cuales ni nombre es invocado, y oraren, y buscaren mi rostro, y se convirtieren de sus malos caminos; entonces yo oiré desde los cielos, y perdonaré sus pecados, y sanaré su tierra.
2 Crónicas 33:1|De doce años era Manasés cuando comenzó á reinar, y cincuenta y cinco años reinó en Jerusalem.
Esdras 2:2|Los cuales vinieron con Zorobabel, Jesuá, Nehemías, Seraías, Reelaías, Mardochêo, Bilsán, Mispar, Bigvai, Rehum y Baana. La cuenta de los varones del pueblo de Israel:
Esdras 8:21|Y publiqué ayuno allí junto al río de Ahava, para afligirnos delante de nuestro Dios, para solicitar de él camino derecho para nosotros, y para nuestros niños, y para toda nuestra hacienda.
Nehemías 2:10|Y oyéndolo Sanballat Horonita, y Tobías, el siervo Ammonita, disgustóles en extremo que viniese alguno para procurar el bien de los hijos de Israel.
Nehemías 1:4|Y fué que, como yo oí estas palabras, sentéme y lloré, y enlutéme por algunos días, y ayuné y oré delante del Dios de los cielos.
Nehemías 3:1|Y levantóse Eliasib el gran sacerdote con sus hermanos los sacerdotes, y edificaron la puerta de las Ovejas. Ellos aparejaron y levantaron sus puertas hasta la torre de Meah, aparejáronla hasta la torre de Hananeel.
Ester 4:16|Ve, y junta á todos los Judíos que se hallan en Susán, y ayunad por mí, y no comáis ni bebáis en tres días, noche ni día: yo también con mis doncellas ayunaré igualmente, y así entraré al rey, aunque no sea conforme á la ley; y si perezco, que perezca.
Ester 5:14|Y díjole Zeres su mujer, y todos sus amigos: Hagan una horca alta de cincuenta codos, y mañana di al rey que cuelguen á Mardochêo en ella; y entra con el rey al banquete alegre. Y plugo la cosa en los ojos de Amán, é hizo preparar la horca.
Ester 6:1|Aquella noche se le fué el sueño al rey, y dijo que le trajesen el libro de las memorias de las cosas de los tiempos: y leyéronlas delante del rey.
1 Reyes 3:13|Y aun también te he dado las cosas que no pediste, riquezas y gloria: tal, que entre los reyes ninguno haya como tú en todos tus días.
1 Samuel 17:51|Mas corrió David y púsose sobre el Filisteo, y tomando la espada de él, sacándola de su vaina, matólo, y cortóle con ella la cabeza. Y como los Filisteos vieron su gigante muerto, huyeron.
Josué 6:4|Y siete sacerdotes llevarán siete bocinas de cuernos de carneros delante del arca; y al séptimo día daréis siete vueltas á la ciudad, y los sacerdotes tocarán las bocinas.
1 Reyes 12:20|Y aconteció, que oyendo todo Israel que Jeroboam había vuelto, enviaron y llamáronle á la congregación, é hiciéronle rey sobre todo Israel, sin quedar tribu alguna que siguiese la casa de David, sino sólo la tribu de Judá.
1 Samuel 18:3|E hicieron alianza Jonathán y David, porque él le amaba como á su alma.
Isaías 1:18|Venid luego, dirá Jehová, y estemos á cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos: si fueren rojos como el carmesí, vendrán á ser como blanca lana.
Isaías 41:10|No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.
Isaías 6:3|Y el uno al otro daba voces, diciendo: Santo, santo, santo, Jehová de los ejércitos: toda la tierra está llena de su gloria.
Isaías 55:8|Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dijo Jehová.
Isaías 53:6|Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino: mas Jehová cargó en él el pecado de todos nosotros.
Isaías 43:2|Cuando pasares por las aguas, yo seré contigo; y por los ríos, no te anegarán. Cuando pasares por el fuego, no te quemarás, ni la llama arderá en ti.
Jeremías 17:7|Bendito el varón que se fía en Jehová, y cuya confianza es Jehová.
Jeremías 18:3|Y descendí á casa del alfarero, y he aquí que él hacía obra sobre la rueda.
Jeremías 36:23|Y fué que, como Jehudí hubo leído tres ó cuatro planas, rasgólo con un cuchillo de escribanía, y echólo en el fuego que había en el brasero, hasta que todo el rollo se consumió sobre el fuego que en el brasero había.
Jeremías 31:3|Jehová se manifestó á mí ya mucho tiempo há, diciendo: Con amor eterno te he amado; por tanto te soporté con misericordia.
Jeremías 36:4|Y llamó Jeremías á Baruch hijo de Nerías, y escribió Baruch de boca de Jeremías, en un rollo de libro, todas las palabras que Jehová le había hablado.
Jeremías 38:7|Y oyendo Ebed-melec, hombre etiope, eunuco que estaba en casa del rey, que habían puesto á Jeremías en la mazmorra, y estando sentado el rey á la puerta de Benjamín,
Ezequiel 36:26|Y os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros; y quitaré de vuestra carne el corazón de piedra, y os daré corazón de carne.
Ezequiel 34:15|Yo apacentaré mis ovejas, y yo les haré tener majada, dice el Señor Jehová.
Ezequiel 47:3|Y saliendo el varón hacia el oriente, tenía un cordel en su mano; y midió mil codos, é hízome pasar por las aguas hasta los tobillos.
Daniel 6:10|Y Daniel, cuando supo que la escritura estaba firmada, entróse en su casa, y abiertas las ventanas de su cámara que estaban hacia Jerusalem, hincábase de rodillas tres veces al día, y oraba, y confesaba delante de su Dios, como lo solía hacer antes.
Daniel 9:21|Aun estaba hablando en oración, y aquel varón Gabriel, al cual había visto en visión al principio, volando con presteza, me tocó como á la hora del sacrificio de la tarde.
Daniel 3:25|Respondió él y dijo: He aquí que yo veo cuatro varones sueltos, que se pasean en medio del fuego, y ningún daño hay en ellos: y el parecer del cuarto es semejante á hijo de los dioses.
Daniel 2:32|La cabeza de esta imagen era de fino oro; sus pechos y sus brazos, de plata; su vientre y sus muslos, de metal;
Oseas 4:6|Mi pueblo fué talado, porque le faltó sabiduría. Porque tú desechaste la sabiduría, yo te echaré del sacerdocio: y pues que olvidaste la ley de tu Dios, también yo me olvidaré de tus hijos.
Joel 2:32|Y será que cualquiera que invocare el nombre de Jehová, será salvo: porque en el monte de Sión y en Jerusalem habrá salvación, como Jehová ha dicho, y en los que quedaren, á los cuales Jehová habrá llamado.
Amós 3:3|¿Andarán dos juntos, si no estuvieren de concierto?
Jonás 4:1|Pero Jonás se apesadumbró en extremo, y enojóse.
Jonás 1:15|Y tomaron á Jonás, y echáronlo á la mar; y la mar se quietó de su furia.
Habacuc 2:3|Aunque la visión tardará aún por tiempo, mas al fin hablará, y no mentirá: aunque se tardare, espéralo, que sin duda vendrá; no tardará.
Zacarías 11:12|Y díjeles: Si os parece bien, dadme mi salario; y si no, dejadlo. Y pesaron para mi salario treinta piezas de plata.
Malaquías 3:1|He aquí, yo envío mi mensajero, el cual preparará el camino delante de mí: y luego vendrá á su templo el Señor á quien vosotros buscáis, y el ángel del pacto, á quien deseáis vosotros. He aquí viene, ha dicho Jehová de los ejércitos.
Mateo 2:16|Herodes entonces, como se vió burlado de los magos, se enojó mucho, y envió, y mató á todos los niños que había en Bethlehem y en todos sus términos, de edad de dos años abajo, conforme al tiempo que había entendido de los magos.
Mateo 2:14|Y él despertando, tomó al niño y á su madre de noche, y se fué á Egipto;
Mateo 4:3|Y llegándose á él el tentador, dijo: Si eres Hijo de Dios, di que estas piedras se hagan pan.
Mateo 5:3|Bienaventurados los pobres en espíritu: porque de ellos es el reino de los cielos.
Mateo 6:33|Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.
Mateo 7:7|Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.
Mateo 4:19|Y díceles: Venid en pos de mí, y os haré pescadores de hombres.
Mateo 14:20|Y comieron todos, y se hartaron; y alzaron lo que sobró de los pedazos, doce cestas llenas.
Marcos 2:5|Y viendo Jesús la fe de ellos, dice al paralítico: Hijo, tus pecados te son perdonados.
Marcos 5:9|Y le preguntó: ¿Cómo te llamas? Y respondió diciendo: Legión me llamo; porque somos muchos.
Marcos 5:27|Como oyó hablar de Jesús, llegó por detrás entre la compañía, y tocó su vestido.
Marcos 10:17|Y saliendo él para ir su camino, vino uno corriendo, é hincando la rodilla delante de él, le preguntó: Maestro bueno, ¿qué haré para poseer la vida eterna?
Marcos 10:25|Más fácil es pasar un camello por el ojo de una aguja, que el rico entrar en el reino de Dios.
Marcos 12:42|Y como vino una viuda pobre, echó dos blancas, que son un maravedí.
Marcos 15:17|Y le visten de púrpura; y poniéndole una corona tejida de espinas,
Marcos 15:43|José de Arimatea, senador noble, que también esperaba el reino de Dios, vino, y osadamente entró á Pilato, y pidió el cuerpo de Jesús.
Lucas 2:25|Y he aquí, había un hombre en Jerusalem, llamado Simeón, y este hombre, justo y pío, esperaba la consolación de Israel: y el Espíritu Santo era sobre él.
Lucas 2:7|Y parió á su hijo primogénito, y le envolvió en pañales, y acostóle en un pesebre, porque no había lugar para ellos en el mesón.
Lucas 15:15|Y fué y se llegó á uno de los ciudadanos de aquella tierra, el cual le envió á su hacienda para que apacentase los puercos.
Lucas 15:20|Y levantándose, vino á su padre. Y como aun estuviese lejos, viólo su padre, y fué movido á misericordia, y corrió, y echóse sobre su cuello, y besóle.
Lucas 23:43|Entonces Jesús le dijo: De cierto te digo, que hoy estarás conmigo en el paraíso.
Lucas 3:23|Y el mismo Jesús comenzaba á ser como de treinta años, hijo de José, como se creía; que fué hijo de Elí,
Lucas 10:1|Y después de estas cosas, designó el Señor aun otros setenta, los cuales envió de dos en dos delante de sí, á toda ciudad y lugar á donde él había de venir.
Lucas 18:13|Mas el publicano estando lejos no quería ni aun alzar los ojos al cielo, sino que hería su pecho, diciendo: Dios, sé propicio á mí pecador.
Juan 1:1|En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.
Juan 2:6|Y estaban allí seis tinajuelas de piedra para agua, conforme á la purificación de los Judíos, que cabían en cada una dos ó tres cántaros.
Juan 3:3|Respondió Jesús, y díjole: De cierto, de cierto te digo, que el que no naciere otra vez, no puede ver el reino de Dios.
Juan 6:35|Y Jesús les dijo: Yo soy el pan de vida: el que á mí viene, nunca tendrá hambre; y el que en mí cree, no tendrá sed jamás.
Juan 8:12|Y hablóles Jesús otra vez, diciendo: Yo soy la luz del mundo: el que me sigue, no andará en tinieblas, mas tendrá la lumbre de la vida.
Juan 8:32|Y conoceréis la verdad, y la verdad os libertará.
Juan 13:34|Un mandamiento nuevo os doy: Que os améis unos á otros: como os he amado, que también os améis los unos á los otros.
Juan 19:30|Y como Jesús tomó el vinagre, dijo: Consumado es. Y habiendo inclinado la cabeza, dió el espíritu.
Hechos 2:3|Y se les aparecieron lenguas repartidas, como de fuego, que se asentó sobre cada uno de ellos.
Hechos 3:2|Y un hombre que era cojo desde el vientre de su madre, era traído; al cual ponían cada día á la puerta del templo que se llama la Hermosa, para que pidiese limosna de los que entraban en el templo.
Hechos 9:8|Entonces Saulo se levantó de tierra, y abriendo los ojos, no veía á nadie: así que, llevándole por la mano, metiéronle en Damasco;
Hechos 9:17|Ananías entonces fué, y entró en la casa, y poniéndole las manos encima, dijo: Saulo hermano, el Señor Jesús, que te apareció en el camino por donde venías, me ha enviado para que recibas la vista y seas lleno de Espíritu Santo.
Hechos 13:2|Ministrando pues éstos al Señor, y ayunando, dijo el Espíritu Santo: Apartadme á Bernabé y á Saulo para la obra para la cual los he llamado.
Hechos 15:40|Y Pablo escogiendo á Silas, partió encomendado de los hermanos á la gracia del Señor.
Hechos 17:23|Porque pasando y mirando vuestros santuarios, hallé también un altar en el cual estaba esta inscripción: AL DIOS NO CONOCIDO. Aquél pues, que vosotros honráis sin conocerle, á éste os anuncio yo.
Hechos 28:5|Mas él, sacudiendo la víbora en el fuego, ningún mal padeció.
Levítico 5:7|Y si no le alcanzare para un cordero, traerá en expiación por su pecado que cometió, dos tórtolas ó dos palominos á Jehová; el uno para expiación, y el otro para holocausto.
Levítico 6:13|El fuego ha de arder continuamente en el altar; no se apagará.
Levítico 23:5|En el mes primero, á los catorce del mes, entre las dos tardes, pascua es de Jehová.
Levítico 19:9|Cuando segareis la mies de vuestra tierra, no acabarás de segar el rincón de tu haza, ni espigarás tu tierra segada.
Levítico 23:3|Seis días se trabajará, y el séptimo día sábado de reposo será, convocación santa: ninguna obra haréis; sábado es de Jehová en todas vuestras habitaciones.
Números 6:24|Jehová te bendiga, y te guarde:
Números 13:23|Y llegaron hasta el arroyo de Escol, y de allí cortaron un sarmiento con un racimo de uvas, el cual trajeron dos en un palo, y de las granadas y de los higos.
Números 22:4|Y dijo Moab á los ancianos de Madián: Ahora lamerá esta gente todos nuestros contornos, como lame el buey la grama del campo. Y Balac, hijo de Zippor, era entonces rey de Moab.
Números 12:3|Y aquel varón Moisés era muy manso, más que todos los hombres que había sobre la tierra.
Deuteronomio 5:16|Honra á tu padre y á tu madre, como Jehová tu Dios te ha mandado, para que sean prolongados tus días, y para que te vaya bien sobre la tierra que Jehová tu Dios te da.
Deuteronomio 31:6|Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos: que Jehová tu Dios es el que va contigo: no te dejará ni te desamparará.
Deuteronomio 30:19|A los cielos y la tierra llamo por testigos hoy contra vosotros, que os he puesto delante la vida y la muerte, la bendición y la maldición: escoge pues la vida, porque vivas tú y tu simiente:
Deuteronomio 6:7|Y las repetirás á tus hijos, y hablarás de ellas estando en tu casa, y andando por el camino, y al acostarte, y cuando te levantes:
Génesis 5:27|Fueron, pues, todos los días de Mathusalam, novecientos sesenta y nueve años; y murió.
Génesis 32:24|Y quedóse Jacob solo, y luchó con él un varón hasta que rayaba el alba.
Génesis 37:2|Estas fueron las generaciones de Jacob. José, siendo de edad de diez y siete años apacentaba las ovejas con sus hermanos; y el joven estaba con los hijos de Bilha, y con los hijos de Zilpa, mujeres de su padre…
Génesis 15:5|Y sacóle fuera, y dijo: Mira ahora á los cielos, y cuenta las estrellas, si las puedes contar. Y le dijo: Así será tu simiente.
Éxodo 12:40|El tiempo que los hijos de Israel habitaron en Egipto, fué cuatrocientos treinta años.
Éxodo 20:8|Acordarte has del día del reposo, para santificarlo:
Éxodo 15:25|Y Moisés clamó á Jehová; y Jehová le mostró un árbol, el cual metídolo que hubo dentro de las aguas, las aguas se endulzaron. Allí les dió estatutos y ordenanzas, y allí los probó;
Romanos 8:1|Ahora pues, ninguna condenación hay para los que están en Cristo Jesús, los que no andan conforme á la carne, mas conforme al espíritu.
Romanos 10:9|Que si confesares con tu boca al Señor Jesús, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo.
Romanos 12:1|Así que, hermanos, os ruego por las misericordias de Dios, que presentéis vuestros cuerpos en sacrificio vivo, santo, agradable á Dios, que es vuestro racional culto.
Romanos 12:21|No seas vencido de lo malo; mas vence con el bien el mal.
1 Corintios 15:55|¿Dónde está, oh muerte, tu aguijón? ¿dónde, oh sepulcro, tu victoria?
1 Corintios 13:4|La caridad es sufrida, es benigna; la caridad no tiene envidia, la caridad no hace sinrazón, no se ensancha;
1 Corintios 16:14|Todas vuestras cosas sean hechas con caridad.
2 Corintios 5:7|(Porque por fe andamos, no por vista;)
Gálatas 6:2|Sobrellevad los unos las cargas de los otros; y cumplid así la ley de Cristo.
Gálatas 6:9|No nos cansemos, pues, de hacer bien; que á su tiempo segaremos, si no hubiéremos desmayado.
Efesios 6:11|Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo.
Efesios 4:26|Airaos, y no pequéis; no se ponga el sol sobre vuestro enojo;
Filipenses 4:7|Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús.
Colosenses 3:14|Y sobre todas estas cosas vestíos de caridad, la cual es el vínculo de la perfección.
1 Timoteo 6:6|Empero grande granjería es la piedad con contentamiento.
2 Timoteo 2:15|Procura con diligencia presentarte á Dios aprobado, como obrero que no tiene de qué avergonzarse, que traza bien la palabra de verdad.
Hebreos 11:6|Empero sin fe es imposible agradar á Dios; porque es menester que el que á Dios se allega, crea que le hay, y que es galardonador de los que le buscan.
Hebreos 12:2|Puestos los ojos en al autor y consumador de la fe, en Jesús; el cual, habiéndole sido propuesto gozo, sufrió la cruz, menospreciando la vergüenza, y sentóse á la diestra del trono de Dios.
Santiago 1:22|Mas sed hacedores de la palabra, y no tan solamente oidores, engañándoos á vosotros mismos.
Santiago 5:16|Confesaos vuestras faltas unos á otros, y rogad los unos por los otros, para que seáis sanos; la oración del justo, obrando eficazmente, puede mucho.
1 Juan 3:1|Mirad cuál amor nos ha dado el Padre, que seamos llamados hijos de Dios: por esto el mundo no nos conoce, porque no le conoce á él.
1 Juan 4:18|En amor no hay temor; mas el perfecto amor echa fuera el temor: porque el temor tiene pena. De donde el que teme, no está perfecto en el amor.
Apocalipsis 5:5|Y uno de los ancianos me dice: No llores: he aquí el león de la tribu de Judá, la raíz de David, que ha vencido para abrir el libro, y desatar sus siete sellos.
Apocalipsis 16:16|Y los congregó en el lugar que en hebreo se llama Armagedón.
Apocalipsis 21:21|Y las doce puertas eran doce perlas, en cada una, una; cada puerta era de una perla. Y la plaza de la ciudad era de oro puro como vidrio trasparente.
Apocalipsis 22:2|En el medio de la plaza de ella, y de la una y de la otra parte del río, estaba el árbol de la vida, que lleva doce frutos, dando cada mes su fruto: y las hojas del árbol eran para la sanidad de las naciones.
Apocalipsis 12:7|Y fué hecha una grande batalla en el cielo: Miguel y sus ángeles lidiaban contra el dragón; y lidiaba el dragón y sus ángeles,
Daniel 1:1|En el año tercero del reinado de Joacim rey de Judá, vino Nabucodonosor rey de Babilonia á Jerusalem, y cercóla.
Daniel 3:21|Entonces estos varones fueron atados con sus mantos, y sus calzas, y sus turbantes, y sus vestidos, y fueron echados dentro del horno de fuego ardiendo.
Isaías 40:1|Consolaos, consolaos, pueblo mío, dice vuestro Dios.
1 Timoteo 1:1-2|Pablo, apóstol de Jesucristo por la ordenación de Dios nuestro Salvador, y del Señor Jesucristo, nuestra esperanza; A Timoteo, verdadero hijo en la fe: Gracia, misericordia y paz de Dios nuestro Padre, y de Cristo Jesús nuestro Señor.
Apocalipsis 6:2|Y miré, y he aquí un caballo blanco: y el que estaba sentado encima de él, tenía un arco; y le fué dada una corona, y salió victorioso, para que también venciese.
1 Samuel 16:1|Y dijo Jehová á Samuel: ¿Hasta cuándo has tú de llorar á Saúl, habiéndolo yo desechado para que no reine sobre Israel? Hinche tu cuerno de aceite, y ven, te enviaré á Isaí de Beth-lehem: porque de sus hijos me he provisto de rey.
1 Samuel 17:12|Y David era hijo de aquel hombre Ephrateo de Beth-lehem de Judá, cuyo nombre era Isaí, el cual tenía ocho hijos; y era este hombre en el tiempo de Saúl, viejo, y de grande edad entre los hombres.
Joel 1:4|Lo que quedó de la oruga comió la langosta, y lo que quedó de la langosta comió el pulgón; y el revoltón comió lo que del pulgón había quedado.
Joel 3:10|Haced espadas de vuestros azadones, lanzas de vuestras hoces; diga el flaco: Fuerte soy.
Amós 7:14|Entonces respondió Amós, y dijo á Amasías: No soy profeta, ni soy hijo de profeta, sino que soy boyero, y cogedor de cabrahigos:
Amós 8:11|He aquí vienen días, dice el Señor Jehová, en los cuales enviaré hambre á la tierra, no hambre de pan, ni sed de agua, sino de oir palabra de Jehová.
Abdías 1:15|Porque cercano está el día de Jehová sobre todas las gentes: como tú hiciste se hará contigo: tu galardón volverá sobre tu cabeza.
Miqueas 7:19|El tornará, él tendrá misericordia de nosotros; él sujetará nuestras iniquidades, y echará en los profundos de la mar todos nuestros pecados.
Nahúm 3:1|¡Ay de la ciudad de sangres, toda llena de mentira y de rapiña, sin apartarse de ella el pillaje!
Habacuc 3:17|Aunque la higuera no florecerá, ni en las vides habrá frutos; mentirá la obra de la oliva, y los labrados no darán mantenimiento, y las ovejas serán quitadas de la majada, y no habrá vacas en los corrales;
Hageo 1:4|¿Es para vosotros tiempo, para vosotros, de morar en vuestras casas enmaderadas, y esta casa está desierta?
Zacarías 4:10|Porque los que menospreciaron el día de las pequeñeces se alegrarán, y verán la plomada en la mano de Zorobabel. Aquellas siete son los ojos de Jehová que recorren por toda la tierra.
Lamentaciones 3:25|Bueno es Jehová á los que en él esperan, al alma que le buscare.
Lamentaciones 5:21|Vuélvenos, oh Jehová, á ti, y nos volveremos: renueva nuestros días como al principio.
Esdras 1:1|Y en el primer año de Ciro rey de Persia, para que se cumpliese la palabra de Jehová por boca de Jeremías, excitó Jehová el espíritu de Ciro rey de Persia, el cual hizo pasar pregón por todo su reino, y también por escrito, diciendo:
Esdras 6:15|Y esta casa fué acabada al tercer día del mes de Adar, que era el sexto año del reinado del rey Darío.
Esdras 3:11|Y cantaban, alabando y confesando á Jehová, y decían: Porque es bueno, porque para siempre es su misericordia sobre Israel. Y todo el pueblo aclamaba con grande júbilo, alabando á Jehová, porque á la casa de Jehová se echaba el cimiento.
Génesis 3:15|Y enemistad pondré entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar.
Génesis 3:20|Y llamó el hombre el nombre de su mujer, Eva; por cuanto ella era madre de todos los vivientes.
Génesis 4:2|Y después parió á su hermano Abel. Y fué Abel pastor de ovejas, y Caín fué labrador de la tierra.
Génesis 5:24|Caminó, pues, Henoch con Dios, y desapareció, porque le llevó Dios.
Génesis 6:15|Y de esta manera la harás: de trescientos codos la longitud del arca, de cincuenta codos su anchura, y de treinta codos su altura.
Génesis 10:9|Este fué vigoroso cazador delante de Jehová; por lo cual se dice: Así como Nimrod, vigoroso cazador delante de Jehová.
Génesis 14:18|Entonces Melchîsedec, rey de Salem, sacó pan y vino; el cual era sacerdote del Dios alto;
Génesis 18:12|Rióse, pues, Sara entre sí, diciendo: ¿Después que he envejecido tendré deleite, siendo también mi señor ya viejo?
Génesis 22:2|Y dijo: Toma ahora tu hijo, tu único, Isaac, á quien amas, y vete á tierra de Moriah, y ofrécelo allí en holocausto sobre uno de los montes que yo te diré.
Génesis 25:30|Dijo á Jacob: Ruégote que me des á comer de eso bermejo, pues estoy muy cansado. Por tanto fué llamado su nombre Edom.
Génesis 29:20|Así sirvió Jacob por Rachêl siete años: y pareciéronle como pocos días, porque la amaba.
Génesis 32:30|Y llamó Jacob el nombre de aquel lugar, Peniel: porque vi á Dios cara á cara, y fué librada mi alma.
Génesis 39:2|Mas Jehová fué con José, y fué varón prosperado: y estaba en la casa de su señor el Egipcio.
Génesis 50:20|Vosotros pensasteis mal sobre mí, mas Dios lo encaminó á bien, para hacer lo que vemos hoy, para mantener en vida á mucho pueblo.
Génesis 50:26|Y murió José de edad de ciento diez años; y embalsamáronlo, y fué puesto en un ataúd en Egipto.
Éxodo 3:14|Y respondió Dios á Moisés: YO SOY EL QUE SOY. Y dijo: Así dirás á los hijos de Israel: YO SOY me ha enviado á vosotros.
Éxodo 12:37|Y partieron los hijos de Israel de Rameses á Succoth, como seiscientos mil hombres de á pie, sin contar los niños.
Éxodo 15:20|Y María la profetisa, hermana de Aarón, tomó un pandero en su mano, y todas las mujeres salieron en pos de ella con panderos y danzas;
Éxodo 17:12|Y las manos de Moisés estaban pesadas; por lo que tomaron una piedra, y pusiéronla debajo de él, y se sentó sobre ella: y Aarón y Hur sustentaban sus manos, el uno de una parte y el otro de otra; así hubo en sus manos firmeza hasta que se puso el sol.
Éxodo 34:28|Y él estuvo allí con Jehová cuarenta días y cuarenta noches: no comió pan, ni bebió agua; y escribió en tablas las palabras de la alianza, las diez palabras.
Levítico 11:3|De entre los animales, todo el de pezuña, y que tiene las pezuñas hendidas, y que rumia, éste comeréis.
Levítico 23:24|Habla á los hijos de Israel, y diles: En el mes séptimo, al primero del mes tendréis sábado, una conmemoración al son de trompetas, y una santa convocación.
Números 20:28|Y Moisés hizo desnudar á Aarón de sus vestidos y vistiólos á Eleazar su hijo: y Aarón murió allí en la cumbre del monte: y Moisés y Eleazar descendieron del monte.
Números 23:19|Dios no es hombre, para que mienta; ni hijo de hombre para que se arrepienta: el dijo, ¿y no hará?; habló, ¿y no lo ejecutará?
Números 24:17|Verélo, mas no ahora: lo miraré, mas no de cerca: saldrá ESTRELLA de Jacob, y levantaráse cetro de Israel, y herirá los cantones de Moab, y destruirá á todos los hijos de Seth.
Números 21:6|Y Jehová envió entre el pueblo serpientes ardientes, que mordían al pueblo: y murió mucho pueblo de Israel.
Deuteronomio 6:4|Oye, Israel: Jehová nuestro Dios, Jehová uno es:
Deuteronomio 18:15|Profeta de en medio de ti, de tus hermanos, como yo, te levantará Jehová tu Dios: á él oiréis:
Deuteronomio 32:10|Hallólo en tierra de desierto, y en desierto horrible y yermo; trájolo alrededor, instruyólo, guardólo como la niña de su ojo.
Josué 5:12|Y el maná cesó el día siguiente, desde que comenzaron á comer del fruto de la tierra: y los hijos de Israel nunca más tuvieron maná, sino que comieron de los frutos de la tierra de Canaán aquel año.
Josué 6:20|… y aconteció que como el pueblo hubo oído el sonido de la bocina, dió el pueblo grita con gran vocerío, y el muro cayó á plomo. El pueblo subió luego á la ciudad, cada uno en derecho de sí, y tomáronla.
Jueces 4:4|Y gobernaba en aquel tiempo á Israel una mujer, Débora, profetisa, mujer de Lapidoth:
Jueces 6:12|Y el ángel de Jehová se le apareció, y díjole: Jehová es contigo, varón esforzado.
Jueces 14:14|Entonces les dijo: Del comedor salió comida, y del fuerte salió dulzura. Y ellos no pudieron declararle el enigma en tres días.
Rut 4:21|Y Salmón engendró á Booz, y Booz engendró á Obed;
Rut 1:22|Así volvió Noemi y Ruth Moabita su nuera con ella; volvió de los campos de Moab, y llegaron á Beth-lehem en el principio de la siega de las cebadas.
1 Samuel 15:22|Y Samuel dijo: ¿Tiene Jehová tanto contentamiento con los holocaustos y víctimas, como en obedecer á las palabras de Jehová? Ciertamente el obedecer es mejor que los sacrificios; y el prestar atención que el sebo de los carneros:
1 Samuel 16:7|Y Jehová respondió á Samuel: No mires á su parecer, ni á lo grande de su estatura, porque yo lo desecho; porque Jehová mira no lo que el hombre mira; pues que el hombre mira lo que está delante de sus ojos, mas Jehová mira el corazón.
1 Samuel 7:12|Tomó luego Samuel una piedra, y púsola entre Mizpa y Sen, y púsole por nombre Eben-ezer, diciendo: Hasta aquí nos ayudó Jehová.
1 Samuel 13:14|Mas ahora tu reino no será durable: Jehová se ha buscado varón según su corazón, al cual Jehová ha mandado que sea capitán sobre su pueblo, por cuanto tú no has guardado lo que Jehová te mandó.
1 Samuel 9:2|Y tenía él un hijo que se llamaba Saúl, mancebo y hermoso, que entre los hijos de Israel no había otro más hermoso que él; del hombro arriba sobrepujaba á cualquiera del pueblo.
2 Samuel 5:4|Era David de treinta años cuando comenzó á reinar, y reinó cuarenta años.
2 Samuel 9:3|Y el rey dijo: ¿No ha quedado nadie de la casa de Saúl, á quien haga yo misericordia de Dios? Y Siba respondió al rey: Aun ha quedado un hijo de Jonathán, lisiado de los pies.
2 Samuel 12:7|Entonces dijo Nathán á David: Tú eres aquel hombre. Así ha dicho Jehová, Dios de Israel: Yo te ungí por rey sobre Israel, y te libré de la mano de Saúl;
2 Samuel 18:33|Entonces el rey se turbó, y subióse á la sala de la puerta, y lloró; y yendo, decía así: ¡Hijo mío Absalom, hijo mío, hijo mío Absalom! ¡Quién me diera que muriera yo en lugar de ti, Absalom, hijo mío, hijo mío!
1 Reyes 11:3|Y tuvo setecientas mujeres reinas, y trescientas concubinas; y sus mujeres torcieron su corazón.
1 Reyes 8:27|Empero ¿es verdad que Dios haya de morar sobre la tierra? He aquí que los cielos, los cielos de los cielos, no te pueden contener: ¿cuánto menos esta casa que yo he edificado?
1 Reyes 18:21|Y acercándose Elías á todo el pueblo, dijo: ¿Hasta cuándo claudicaréis vosotros entre dos pensamientos? Si Jehová es Dios, seguidle; y si Baal, id en pos de él. Y el pueblo no respondió palabra.
2 Reyes 6:17|Y oró Eliseo, y dijo: Ruégote, oh Jehová, que abras sus ojos para que vea. Entonces Jehová abrió los ojos del mozo, y miró: y he aquí que el monte estaba lleno de gente de á caballo, y de carros de fuego alrededor de Eliseo.
2 Reyes 22:8|Entonces dijo el sumo sacerdote Hilcías á Saphán escriba: El libro de la ley he hallado en la casa de Jehová. E Hilcías dió el libro á Saphán, y leyólo.
1 Crónicas 29:11|Tuya es, oh Jehová, la magnificencia, y el poder, y la gloria, la victoria, y el honor; porque todas las cosas que están en los cielos y en la tierra son tuyas. Tuyo, oh Jehová, es el reino, y la altura sobre todos los que están por cabeza.
2 Crónicas 16:9|Porque los ojos de Jehová contemplan toda la tierra, para corroborar á los que tienen corazón perfecto para con él. Locamente has hecho en esto; porque de aquí adelante habrá guerra contra ti.
2 Crónicas 20:15|Y dijo: Oid, Judá todo, y vosotros moradores de Jerusalem, y tú, rey Josaphat. Jehová os dice así: No temáis ni os amedrentéis delante de esta tan grande multitud; porque no es vuestra la guerra, sino de Dios.
2 Crónicas 3:1|Y comenzó Salomón á edificar la casa en Jerusalem, en el monte Moria que había sido mostrado á David su padre, en el lugar que David había preparado en la era de Ornán Jebuseo.
Nehemías 8:10|Díjoles luego: Id, comed grosuras, y bebed vino dulce, y enviad porciones á los que no tienen prevenido; porque día santo es á nuestro Señor: y no os entristezcáis, porque el gozo de Jehová es vuestra fortaleza.
Nehemías 6:3|Y enviéles mensajeros, diciendo: Yo hago una grande obra, y no puedo ir; porque cesaría la obra, dejándola yo para ir á vosotros.
Ester 4:14|Porque si absolutamente callares en este tiempo, respiro y libertación tendrán los Judíos de otra parte; mas tú y la casa de tu padre pereceréis. ¿Y quién sabe si para esta hora te han hecho llegar al reino?
Ester 7:10|Así colgaron á Amán en la horca que él había hecho aparejar para Mardochêo; y apaciguóse la ira del rey.
Ester 1:1|Y aconteció en los días de Assuero, (el Assuero que reinó desde la India hasta la Etiopía sobre ciento veinte y siete provincias,)
Job 2:9|Díjole entonces su mujer: ¿Aun retienes tú tu simplicidad? Bendice á Dios, y muérete.
Job 13:15|He aquí, aunque me matare, en él esperaré; empero defenderé delante de él mis caminos.
Job 38:4|¿Dónde estabas cuando yo fundaba la tierra? házmelo saber, si tienes inteligencia.
Job 42:5|De oídas te había oído; mas ahora mis ojos te ven.
Salmos 14:1|Dijo el necio en su corazón: No hay Dios. Corrompiéronse, hicieron obras abominables; no hay quien haga bien.
Salmos 22:1|Dios mío, Dios mío, ¿por qué me has dejado? ¿por qué estás lejos de mi salud, y de las palabras de mi clamor?
Salmos 24:1|De Jehová es la tierra y su plenitud; el mundo, y los que en él habitan.
Salmos 42:1|Como el ciervo brama por las corrientes de las aguas, así clama por ti, oh Dios, el alma mía.
Salmos 55:6|Y dije: ¡Quién me diese alas como de paloma! volaría yo, y descansaría.
Salmos 84:10|Porque mejor es un día en tus atrios que mil fuera de ellos: escogería antes estar á la puerta de la casa de mi Dios, que habitar en las moradas de maldad.
Salmos 90:12|Enséñanos de tal modo á contar nuestros días, que traigamos al corazón sabiduría.
Salmos 110:1|Jehová dijo á mi Señor: Siéntate á mi diestra, en tanto que pongo tus enemigos por estrado de tus pies.
Salmos 118:22|La piedra que desecharon los edificadores, ha venido á ser cabeza del ángulo.
Salmos 121:2|Mi socorro viene de Jehová, que hizo los cielos y la tierra.
Salmos 127:1|Si Jehová no edificare la casa, en vano trabajan los que la edifican: si Jehová no guardare la ciudad, en vano vela la guarda.
Salmos 139:14|Te alabaré; porque formidables, maravillosas son tus obras: estoy maravillado, y mi alma lo conoce mucho.
Proverbios 4:23|Sobre toda cosa guardada guarda tu corazón; porque de él mana la vida.
Proverbios 14:12|Hay camino que al hombre parece derecho; empero su fin son caminos de muerte.
Proverbios 17:22|El corazón alegre produce buena disposición: mas el espíritu triste seca los huesos.
Proverbios 18:22|El que halló esposa halló el bien, y alcanzó la benevolencia de Jehová.
Proverbios 27:1|No te jactes del día de mañana; porque no sabes qué dará de sí el día.
Proverbios 28:13|El que encubre sus pecados, no prosperará: mas el que los confiesa y se aparta, alcanzará misericordia.
Proverbios 29:18|Sin profecía el pueblo será disipado: mas el que guarda la ley, bienaventurado él.
Eclesiastés 4:12|Y si alguno prevaleciere contra el uno, dos estarán contra él; y cordón de tres dobleces no presto se rompe.
Eclesiastés 7:1|Mejor es la buena fama que el buen ungüento; y el día de la muerte que el día del nacimiento.
Cantares 8:7|Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos. Si diese el hombre toda la hacienda de su casa por este amor, de cierto lo menospreciaran.
Isaías 9:2|El pueblo que andaba en tinieblas vió gran luz: los que moraban en tierra de sombra de muerte, luz resplandeció sobre ellos.
Isaías 26:3|Tú le guardarás en completa paz, cuyo pensamiento en ti persevera; porque en ti se ha confiado.
Isaías 40:8|Sécase la hierba, cáese la flor: mas la palabra del Dios nuestro permanece para siempre.
Isaías 43:1|Y ahora, así dice Jehová Criador tuyo, oh Jacob, y Formador tuyo, oh Israel: No temas, porque yo te redimí; te puse nombre, mío eres tú.
Isaías 49:15|¿Olvidaráse la mujer de lo que parió, para dejar de compadecerse del hijo de su vientre? Aunque se olviden ellas, yo no me olvidaré de ti.
Isaías 52:7|¡Cuán hermosos son sobre los montes los pies del que trae alegres nuevas, del que publica la paz, del que trae nuevas del bien, del que publica salud, del que dice á Sión: Tu Dios reina!
Isaías 55:1|A todos los sedientos: Venid á las aguas; y los que no tienen dinero, venid, comprad, y comed. Venid, comprad, sin dinero y sin precio, vino y leche.
Isaías 64:8|Ahora pues, Jehová, tú eres nuestro padre; nosotros lodo, y tú el que nos formaste; así que obra de tus manos, todos nosotros.
Isaías 2:4|Y juzgará entre las gentes, y reprenderá á muchos pueblos; y volverán sus espadas en rejas de arado, y sus lanzas en hoces: no alzará espada gente contra gente, ni se ensayarán más para la guerra.
Isaías 38:5|Ve, y di á Ezechîas: Jehová Dios de David tu padre dice así: Tu oración he oído, y visto tus lágrimas: he aquí que yo añado á tus días quince años.
Jeremías 17:9|Engañoso es el corazón más que todas las cosas, y perverso; ¿quién lo conocerá?
Jeremías 29:13|Y me buscaréis y hallaréis, porque me buscaréis de todo vuestro corazón.
Jeremías 33:3|Clama á mí, y te responderé, y te enseñaré cosas grandes y dificultosas que tú no sabes.
Jeremías 31:31|He aquí que vienen días, dice Jehová, en los cuales haré nuevo pacto con la casa de Jacob y con la casa de Judá:
Jeremías 13:23|¿Mudará el negro su pellejo, y el leopardo sus manchas? Así también podréis vosotros hacer bien, estando habituados á hacer mal.
Jeremías 8:22|¿No hay bálsamo en Galaad? ¿no hay allí médico? ¿Por qué pues no hubo medicina para la hija de mi pueblo?
Jeremías 20:9|Y dije: No me acordaré más de él, ni hablaré más en su nombre: empero fué en mi corazón como un fuego ardiente metido en mis huesos, trabajé por sufrirlo, y no pude.
Ezequiel 18:20|El alma que pecare, esa morirá: el hijo no llevará por el pecado del padre, ni el padre llevará por el pecado del hijo: la justicia del justo será sobre él, y la impiedad del impío será sobre él.
Ezequiel 37:4|Díjome entonces: Profetiza sobre estos huesos, y diles: Huesos secos, oid palabra de Jehová.
Ezequiel 34:2|Hijo del hombre, profetiza contra los pastores de Israel; profetiza, y diles á los pastores: Así ha dicho el Señor Jehová: ¡Ay de los pastores de Israel, que se apacientan á sí mismos! ¿No apacientan los pastores los rebaños?
Daniel 1:8|Y Daniel propuso en su corazón de no contaminarse en la ración de la comida del rey, ni en el vino de su beber: pidió por tanto al príncipe de los eunucos de no contaminarse.
Daniel 3:17|He aquí nuestro Dios á quien honramos, puede librarnos del horno de fuego ardiendo; y de tu mano, oh rey, nos librará.
Daniel 5:1|El rey Belsasar hizo un gran banquete á mil de sus príncipes, y en presencia de los mil bebía vino.
Daniel 7:9|Estuve mirando hasta que fueron puestas sillas: y un Anciano de grande edad se sentó, cuyo vestido era blanco como la nieve, y el pelo de su cabeza como lana limpia; su silla llama de fuego, sus ruedas fuego ardiente.
Daniel 12:3|Y los entendidos resplandecerán como el resplandor del firmamento; y los que enseñan á justicia la multitud, como las estrellas á perpetua eternidad.
Daniel 9:2|En el año primero de su reinado, yo Daniel miré atentamente en los libros el número de los años, del cual habló Jehová al profeta Jeremías, que había de concluir la asolación de Jerusalem en setenta años.
Jonás 1:12|El les respondió: Tomadme, y echadme á la mar, y la mar se os quietará: porque yo sé que por mí ha venido esta grande tempestad sobre vosotros.
Jonás 2:10|Y mandó Jehová al pez, y vomitó á Jonás en tierra.
Jonás 3:10|Y vió Dios lo que hicieron, que se convirtieron de su mal camino: y arrepintióse del mal que había dicho les había de hacer, y no lo hizo.
Jonás 4:11|¿Y no tendré yo piedad de Nínive, aquella grande ciudad donde hay más de ciento y veinte mil personas que no conocen su mano derecha ni su mano izquierda, y muchos animales?
Mateo 5:14|Vosotros sois la luz del mundo: una ciudad asentada sobre un monte no se puede esconder.
Mateo 6:26|Mirad las aves del cielo, que no siembran, ni siegan, ni allegan en alfolíes; y vuestro Padre celestial las alimenta. ¿No sois vosotros mucho mejores que ellas?
Mateo 11:28|Venid á mí todos los que estáis trabajados y cargados, que yo os haré descansar.
Mateo 19:14|Y Jesús dijo: Dejad á los niños, y no les impidáis de venir á mí; porque de los tales es el reino de los cielos.
Mateo 22:37|Y Jesús le dijo: Amarás al Señor tu Dios de todo tu corazón, y de toda tu alma, y de toda tu mente.
Mateo 28:6|No está aquí; porque ha resucitado, como dijo. Venid, ved el lugar donde fué puesto el Señor.
Marcos 8:36|Porque ¿qué aprovechará al hombre, si granjeare todo el mundo, y pierde su alma?
Marcos 9:24|Y luego el padre del muchacho dijo clamando: Creo, ayuda mi incredulidad.
Marcos 16:15|Y les dijo: Id por todo el mundo; predicad el evangelio á toda criatura.
Lucas 2:52|Y Jesús crecía en sabiduría, y en edad, y en gracia para con Dios y los hombres.
Lucas 5:4|Y como cesó de hablar, dijo á Simón: Tira á alta mar, y echad vuestras redes para pescar.
Lucas 7:14|Y acercándose, tocó el féretro: y los que lo llevaban, pararon. Y dice: Mancebo, á ti digo, levántate.
Lucas 9:62|Y Jesús le dijo: Ninguno que poniendo su mano al arado mira atrás, es apto para el reino de Dios.
Lucas 14:28|Porque ¿cuál de vosotros, queriendo edificar una torre, no cuenta primero sentado los gastos, si tiene lo que necesita para acabarla?
Lucas 19:10|Porque el Hijo del hombre vino á buscar y á salvar lo que se había perdido.
Juan 4:24|Dios es Espíritu; y los que le adoran, en espíritu y en verdad es necesario que adoren.
Juan 6:9|Un muchacho está aquí que tiene cinco panes de cebada y dos pececillos; ¿mas qué es esto entre tantos?
Juan 8:7|Y como perseverasen preguntándole, enderezóse, y díjoles: El que de vosotros esté sin pecado, arroje contra ella la piedra el primero.
Juan 10:10|El ladrón no viene sino para hurtar, y matar, y destruir: yo he venido para que tengan vida, y para que la tengan en abundancia.
Juan 11:43|Y habiendo dicho estas cosas, clamó á gran voz: Lázaro, ven fuera.
Juan 15:5|Yo soy la vid, vosotros los pámpanos: el que está en mí, y yo en él, éste lleva mucho fruto; porque sin mí nada podéis hacer.
Juan 18:10|Entonces Simón Pedro, que tenía espada, sacóla, é hirió al siervo del pontífice, y le cortó la oreja derecha. Y el siervo se llamaba Malco.
Juan 20:29|Dícele Jesús: Porque me has visto, Tomás, creiste: bienaventurados los que no vieron y creyeron.
Hechos 1:8|Mas recibiréis la virtud del Espíritu Santo que vendrá sobre vosotros; y me sereís testigos en Jerusalem, y en toda Judea, y Samaria, y hasta lo último de la tierra.
Hechos 3:6|Y Pedro dijo: Ni tengo plata ni oro; mas lo que tengo te doy: en el nombre de Jesucristo de Nazaret, levántate y anda.
Hechos 7:60|Y puesto de rodillas, clamó á gran voz: Señor, no les imputes este pecado. Y habiendo dicho esto, durmió.
Hechos 8:27|Entonces él se levantó, y fué: y he aquí un Etiope, eunuco, gobernador de Candace, reina de los Etiopes, el cual era puesto sobre todos sus tesoros, y había venido á adorar á Jerusalem,
Hechos 10:1|Y había un varón en Cesarea llamado Cornelio, centurión de la compañía que se llamaba la Italiana,
Hechos 12:2|Y mató á cuchillo á Jacobo, hermano de Juan.
Hechos 13:9|Entonces Saulo, que también es Pablo, lleno del Espíritu Santo, poniendo en él los ojos,
Hechos 17:11|Y fueron éstos más nobles que los que estaban en Tesalónica, pues recibieron la palabra con toda solicitud, escudriñando cada día las Escrituras, si estas cosas eran así.
Hechos 20:35|En todo os he enseñado que, trabajando así, es necesario sobrellevar á los enfermos, y tener presente las palabras del Señor Jesús, el cual dijo: Más bienaventurada cosa es dar que recibir.
Romanos 5:1|Justificados pues por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo:
Romanos 8:31|¿Pues qué diremos á esto? Si Dios por nosotros, ¿quién contra nosotros?
Romanos 12:18|Si se puede hacer, cuanto está en vosotros, tened paz con todos los hombres.
Romanos 15:13|Y el Dios de esperanza os llene de todo gozo y paz creyendo, para que abundéis en esperanza por la virtud del Espíritu Santo.
1 Corintios 3:6|Yo planté, Apolos regó: mas Dios ha dado el crecimiento.
1 Corintios 6:19|¿O ignoráis que vuestro cuerpo es templo del Espíritu Santo, el cual está en vosotros, el cual tenéis de Dios, y que no sois vuestros?
1 Corintios 15:58|Así que, hermanos míos amados, estad firmes y constantes, creciendo en la obra del Señor siempre, sabiendo que vuestro trabajo en el Señor no es vano.
2 Corintios 1:3|Bendito sea el Dios y Padre del Señor Jesucristo, el Padre de misericordias, y el Dios de toda consolación,
2 Corintios 3:17|Porque el Señor es el Espíritu; y donde hay el Espíritu del Señor, allí hay libertad.
2 Corintios 11:24|De los judíos cinco veces he recibido cuarenta azotes menos uno.
2 Corintios 5:21|Al que no conoció pecado, hizo pecado por nosotros, para que nosotros fuésemos hechos justicia de Dios en él.
Gálatas 4:4|Mas venido el cumplimiento del tiempo, Dios envió su Hijo, hecho de mujer, hecho súbdito á la ley,
Gálatas 5:1|Estad, pues, firmes en la libertad con que Cristo nos hizo libres, y no volváis otra vez á ser presos en el yugo de servidumbre.
Gálatas 6:14|Mas lejos esté de mí gloriarme, sino en la cruz de nuestro Señor Jesucristo, por el cual el mundo me es crucificado á mí, y yo al mundo.
Efesios 2:10|Porque somos hechura suya, criados en Cristo Jesús para buenas obras, las cuales Dios preparó para que anduviésemos en ellas.
Efesios 4:5|Un Señor, una fe, un bautismo,
Efesios 6:14|Estad pues firmes, ceñidos vuestros lomos de verdad, y vestidos de la cota de justicia,
Filipenses 1:21|Porque para mí el vivir es Cristo, y el morir es ganancia.
Filipenses 3:14|Prosigo al blanco, al premio de la soberana vocación de Dios en Cristo Jesús.
Filipenses 3:20|Mas nuestra vivienda es en los cielos; de donde también esperamos al Salvador, al Señor Jesucristo;
Filipenses 4:19|Mi Dios, pues, suplirá todo lo que os falta conforme á sus riquezas en gloria en Cristo Jesús.
Colosenses 4:14|Os saluda Lucas, el médico amado, y Demas.
Colosenses 3:16|La palabra de Cristo habite en vosotros en abundancia en toda sabiduría, enseñándoos y exhortándoos los unos á los otros con salmos é himnos y canciones espirituales, con gracia cantando en vuestros corazones al Señor.
1 Tesalonicenses 5:18|Dad gracias en todo; porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.
1 Tesalonicenses 4:13|Tampoco, hermanos, queremos que ignoréis acerca de los que duermen, que no os entristezcáis como los otros que no tienen esperanza.
2 Tesalonicenses 1:7|Y á vosotros, que sois atribulados, dar reposo con nosotros, cuando se manifestará el Señor Jesús del cielo con los ángeles de su potencia,
1 Timoteo 6:12|Pelea la buena batalla de la fe, echa mano de la vida eterna, á la cual asimismo eres llamado, habiendo hecho buena profesión delante de muchos testigos.
1 Timoteo 5:23|No bebas de aquí adelante agua, sino usa de un poco de vino por causa del estómago, y de tus continuas enfermedades.
1 Timoteo 1:15|Palabra fiel y digna de ser recibida de todos: que Cristo Jesús vino al mundo para salvar á los pecadores, de los cuales yo soy el primero.
2 Timoteo 4:13|Trae, cuando vinieres, el capote que dejé en Troas en casa de Carpo: y los libros, mayormente los pergaminos.
2 Timoteo 3:12|Y también todos los que quieren vivir píamente en Cristo Jesús, padecerán persecución.
2 Timoteo 4:2|Que prediques la palabra; que instes á tiempo y fuera de tiempo; redarguye, reprende, exhorta con toda paciencia y doctrina.
Tito 1:12|Dijo uno de ellos, propio profeta de ellos: Los Cretenses, siempre mentirosos, malas bestias, vientres perezosos.
Tito 3:1|Amonéstales que se sujeten á los príncipes y potestades, que obedezcan, que estén prontos á toda buena obra.
Filemón 18|(1:18) Y si en algo te dañó, ó te debe, ponlo á mi cuenta.
Hebreos 4:16|Lleguémonos pues confiadamente al trono de la gracia, para alcanzar misericordia, y hallar gracia para el oportuno socorro.
Hebreos 9:27|Y de la manera que está establecido á los hombres que mueran una vez, y después el juicio;
Hebreos 10:25|No dejando nuestra congregación, como algunos tienen por costumbre, mas exhortándonos; y tanto más, cuanto veis que aquel día se acerca.
Hebreos 11:3|Por la fe entendemos haber sido compuestos los siglos por la palabra de Dios, siendo hecho lo que se ve, de lo que no se veía.
Hebreos 12:6|Porque el Señor al que ama castiga, y azota á cualquiera que recibe por hijo.
Santiago 1:17|Toda buena dádiva y todo don perfecto es de lo alto, que desciende del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.
Santiago 5:14|¿Está alguno enfermo entre vosotros? llame á los ancianos de la iglesia, y oren por él, ungiéndole con aceite en el nombre del Señor.
1 Pedro 1:24|Porque Toda carne es como la hierba, y toda la gloria del hombre como la flor de la hierba: secóse la hierba, y la flor se cayó;
1 Pedro 2:2|Desead, como niños recién nacidos, la leche espiritual, sin engaño, para que por ella crezcáis en salud:
1 Pedro 5:5|Igualmente, mancebos, sed sujetos á los ancianos; y todos sumisos unos á otros, revestíos de humildad; porque Dios resiste á los soberbios, y da gracia á los humildes.
2 Pedro 1:21|Porque la profecía no fué en los tiempos pasados traída por voluntad humana, sino los santos hombres de Dios hablaron siendo inspirados del Espíritu Santo.
2 Pedro 2:4|Porque si Dios no perdonó á los ángeles que habían pecado, sino que habiéndolos despeñado en el infierno con cadenas de oscuridad, los entregó para ser reservados al juicio;
1 Juan 2:15|No améis al mundo, ni las cosas que están en el mundo. Si alguno ama al mundo, el amor del Padre no está en él.
1 Juan 3:16|En esto hemos conocido el amor, porque él puso su vida por nosotros: también nosotros debemos poner nuestras vidas por los hermanos.
1 Juan 5:4|Porque todo aquello que es nacido de Dios vence al mundo: y esta es la victoria que vence al mundo, nuestra fe.
3 Juan 4|(1:4) No tengo yo mayor gozo que éste, el oir que mis hijos andan en la verdad.
2 Juan 12|(1:12) Aunque tengo muchas cosas que escribiros, no he querido comunicarlas por medio de papel y tinta; mas espero ir á vosotros, y hablar boca á boca, para que nuestro gozo sea cumplido.
Judas 21|(1:21) Conservaos en el amor de Dios, esperando la misericordia de nuestro Señor Jesucristo, para vida eterna.
Judas 14|(1:14) De los cuales también profetizó Enoc, séptimo desde Adam, diciendo: He aquí, el Señor es venido con sus santos millares,
Apocalipsis 1:7|He aquí que viene con las nubes, y todo ojo le verá, y los que le traspasaron; y todos los linajes de la tierra se lamentarán sobre él. Así sea. Amén.
Apocalipsis 5:12|Que decían en alta voz: El Cordero que fué inmolado es digno de tomar el poder y riquezas y sabiduría, y fortaleza y honra y gloria y alabanza.
Apocalipsis 7:9|Después de estas cosas miré, y he aquí una gran compañía, la cual ninguno podía contar, de todas gentes y linajes y pueblos y lenguas, que estaban delante del trono y en la presencia del Cordero, vestidos de ropas blancas, y palmas en sus manos;
Apocalipsis 19:16|Y en su vestidura y en su muslo tiene escrito este nombre: REY DE REYES Y SEÑOR DE SEÑORES.
Apocalipsis 21:1|Y vi un cielo nuevo, y una tierra nueva: porque el primer cielo y la primera tierra se fueron, y el mar ya no es.
Apocalipsis 22:13|Yo soy Alpha y Omega, principio y fin, el primero y el postrero.
Génesis 1:27|Y crió Dios al hombre á su imagen, á imagen de Dios lo crió; varón y hembra los crió.
Éxodo 20:13|No matarás.
Éxodo 20:12|Honra á tu padre y á tu madre, porque tus días se alarguen en la tierra que Jehová tu Dios te da.
Mateo 5:9|Bienaventurados los pacificadores: porque ellos serán llamados hijos de Dios.
Mateo 14:25|Mas á la cuarta vela de la noche, Jesús fué á ellos andando sobre la mar.
Lucas 2:11|Que os ha nacido hoy, en la ciudad de David, un Salvador, que es CRISTO el Señor.
Hechos 16:31|Y ellos dijeron: Cree en el Señor Jesucristo, y serás salvo tú, y tu casa.
Mateo 4:4|Mas él respondiendo, dijo: Escrito está: No con solo el pan vivirá el hombre, mas con toda palabra que sale de la boca de Dios.
Lucas 10:27|Y él respondiendo, dijo: Amarás al Señor tu Dios de todo tu corazón, y de toda tu alma, y de todas tus fuerzas, y de todo tu entendimiento; y á tu prójimo como á ti mismo.
Juan 13:35|En esto conocerán todos que sois mis discípulos, si tuviereis amor los unos con los otros.
Mateo 6:34|Así que, no os congojéis por el día de mañana; que el día de mañana traerá su fatiga: basta al día su afán.
Salmos 100:3|Reconoced que Jehová él es Dios: él nos hizo, y no nosotros á nosotros mismos; pueblo suyo somos, y ovejas de su prado.
Romanos 3:10|Como está escrito: No hay justo, ni aun uno;
Génesis 1:16|E hizo Dios las dos grandes lumbreras; la lumbrera mayor para que señorease en el día, y la lumbrera menor para que señorease en la noche: hizo también las estrellas.
Génesis 2:21|Y Jehová Dios hizo caer sueño sobre Adam, y se quedó dormido: entonces tomó una de sus costillas, y cerró la carne en su lugar;
Génesis 3:21|Y Jehová Dios hizo al hombre y á su mujer túnicas de pieles, y vistiólos.
Génesis 4:9|Y Jehová dijo á Caín: ¿Dónde está Abel tu hermano? Y él respondió: No sé; ¿soy yo guarda de mi hermano?
Génesis 5:5|Y fueron todos los días que vivió Adam novecientos y treinta años, y murió.
Génesis 6:14|Hazte un arca de madera de Gopher: harás aposentos en el arca, y la embetunarás con brea por dentro y por fuera.
Génesis 8:20|Y edificó Noé un altar á Jehová, y tomó de todo animal limpio y de toda ave limpia, y ofreció holocausto en el altar.
Génesis 11:31|Y tomó Thare á Abram su hijo, y á Lot hijo de Harán, hijo de su hijo, y á Sarai su nuera, mujer de Abram su hijo: y salió con ellos de Ur de los Caldeos, para ir á la tierra de Canaán: y vinieron hasta Harán, y asentaron allí.
Génesis 12:1|Empero Jehová había dicho á Abram: Vete de tu tierra y de tu parentela, y de la casa de tu padre, á la tierra que te mostraré;
Génesis 14:14|Y oyó Abram que su hermano estaba prisionero, y armó sus criados, los criados de su casa, trescientos dieciocho, y siguiólos hasta Dan.
Génesis 15:6|Y creyó á Jehová, y contóselo por justicia.
Génesis 18:2|Y alzó sus ojos y miró, y he aquí tres varones que estaban junto á él: y cuando los vió, salió corriendo de la puerta de su tienda á recibirlos, é inclinóse hacia la tierra,
Génesis 22:8|Y respondió Abraham: Dios se proveerá de cordero para el holocausto, hijo mío. E iban juntos.
Génesis 23:19|Y después de esto sepultó Abraham á Sara su mujer en la cueva de la heredad de Macpela enfrente de Mamre, que es Hebrón en la tierra de Canaán.
Génesis 24:15|Y aconteció que antes que él acabase de hablar, he aquí Rebeca, que había nacido á Bethuel, hijo de Milca, mujer de Nachôr hermano de Abraham, la cual salía con su cántaro sobre su hombro.
Génesis 29:23|Y sucedió que á la noche tomó á Lea su hija, y se la trajo: y él entró á ella.
Génesis 29:30|Y entró también á Rachêl: y amóla también más que á Lea: y sirvió con él aún otros siete años.
Génesis 41:42|Entonces Faraón quitó su anillo de su mano, y púsolo en la mano de José, é hízole vestir de ropas de lino finísimo, y puso un collar de oro en su cuello;
Génesis 41:46|Y era José de edad de treinta años cuando fué presentado delante de Faraón, rey de Egipto: y salió José de delante de Faraón, y transitó por toda la tierra de Egipto.
Génesis 44:2|Y pondrás mi copa, la copa de plata, en la boca del costal del menor, con el dinero de su trigo. Y él hizo como dijo José.
Génesis 46:27|Y los hijos de José, que le nacieron en Egipto, dos personas. Todas las almas de la casa de Jacob, que entraron en Egipto, fueron setenta.
Génesis 49:10|No será quitado el cetro de Judá, y el legislador de entre sus piés, hasta que venga Shiloh; y á él se congregarán los pueblos.
Éxodo 2:10|Y como creció el niño, ella lo trajo á la hija de Faraón, la cual lo prohijó, y púsole por nombre Moisés, diciendo: Porque de las aguas lo saqué.
Éxodo 2:12|Y miró á todas partes, y viendo que no parecía nadie, mató al Egipcio, y escondiólo en la arena.
Éxodo 4:3|Y él le dijo: Échala en tierra. Y él la echó en tierra, y tornóse una culebra: y Moisés huía de ella.
Éxodo 4:6|Y díjole más Jehová: Mete ahora tu mano en tu seno. Y él metió la mano en su seno; y como la sacó, he aquí que su mano estaba leprosa como la nieve.
Éxodo 10:22|Y extendió Moisés su mano hacia el cielo, y hubo densas tinieblas tres días por toda la tierra de Egipto.
Éxodo 12:8|Y aquella noche comerán la carne asada al fuego, y panes sin levadura: con hierbas amargas lo comerán.
Éxodo 14:16|Y tú alza tu vara, y extiende tu mano sobre la mar, y divídela; y entren los hijos de Israel por medio de la mar en seco.
Éxodo 16:31|Y la casa de Israel lo llamó Maná; y era como simiente de culantro, blanco, y su sabor como de hojuelas con miel.
Éxodo 17:6|He aquí que yo estoy delante de ti allí sobre la peña en Horeb; y herirás la peña, y saldrán de ella aguas, y beberá el pueblo. Y Moisés lo hizo así en presencia de los ancianos de Israel.
Éxodo 20:3|No tendrás dioses ajenos delante de mí.
Éxodo 25:10|Harán también un arca de madera de Sittim, cuya longitud será de dos codos y medio, y su anchura de codo y medio, y su altura de codo y medio.
Éxodo 34:30|Y miró Aarón y todos los hijos de Israel á Moisés, y he aquí la tez de su rostro era resplandeciente; y tuvieron miedo de llegarse á él.
Levítico 19:32|Delante de las canas te levantarás, y honrarás el rostro del anciano, y de tu Dios tendrás temor: Yo Jehová.
Levítico 23:6|Y á los quince días de este mes es la solemnidad de los ázimos á Jehová: siete días comeréis ázimos.
Levítico 1:9|Y lavará con agua sus intestinos y sus piernas: y el sacerdote hará arder todo sobre el altar: holocausto es, ofrenda encendida de olor suave á Jehová.
Levítico 2:13|Y sazonarás toda ofrenda de tu presente con sal; y no harás que falte jamás de tu presente la sal de la alianza de tu Dios: en toda ofrenda tuya ofrecerás sal.
Números 16:1|Y Coré, hijo de Ishar, hijo de Coath, hijo de Leví; y Dathán y Abiram, hijos de Eliab; y Hon, hijo de Peleth, de los hijos de Rubén, tomaron gente,
Números 33:39|Y era Aarón de edad de ciento y veinte y tres años, cuando murió en el monte de Hor.
Números 22:23|Y el asna vió al ángel de Jehová, que estaba en el camino con su espada desnuda en su mano; y apartóse el asna del camino, é iba por el campo. Entonces hirió Balaam al asna para hacerla volver al camino.
Números 11:5|Nos acordamos del pescado que comíamos en Egipto de balde, de los cohombros, y de los melones, y de los puerros, y de las cebollas, y de los ajos:
Números 27:18|Y Jehová dijo á Moisés: Toma á Josué hijo de Nun, varón en el cual hay espíritu, y pondrás tu mano sobre él;
Números 35:6|Y de las ciudades que daréis á los Levitas, seis ciudades serán de acogimiento, las cuales daréis para que el homicida se acoja allá: y además de éstas daréis cuarenta y dos ciudades.
Deuteronomio 4:13|Y él os anunció su pacto, el cual os mandó poner por obra, las diez palabras; y escribiólas en dos tablas de piedra.
Deuteronomio 8:18|Antes acuérdate de Jehová tu Dios: porque él te da el poder para hacer las riquezas, á fin de confirmar su pacto que juró á tus padres, como en este día.
Deuteronomio 31:8|Y Jehová es el que va delante de ti; él será contigo, no te dejará, ni te desamparará; no temas, ni te intimides.
Josué 2:1|Y Josué, hijo de Nun, envió desde Sittim dos espías secretamente, diciéndoles: Andad, reconoced la tierra, y á Jericó. Los cuales fueron, y entráronse en casa de una mujer ramera que se llamaba Rahab, y posaron allí.
Josué 8:1|Y Jehová dijo á Josué: No temas, ni desmayes; toma contigo toda la gente de guerra, y levántate y sube á Hai. Mira, yo he entregado en tu mano al rey de Hai, y á su pueblo, á su ciudad, y á su tierra.
Josué 7:21|Que vi entre los despojos un manto babilónico muy bueno, y doscientos siclos de plata, y un changote de oro de peso de cincuenta siclos; lo cual codicié, y tomé: y he aquí que está escondido debajo de tierra en el medio de mi tienda…
Josué 24:32|Y enterraron en Sichêm los huesos de José que los hijos de Israel habían traído de Egipto, en la parte del campo que Jacob compró de los hijos de Hemor padre de Sichêm, por cien corderas; y fué en posesión á los hijos de José.
Josué 3:5|Y Josué dijo al pueblo: Santificaos, porque Jehová hará mañana entre vosotros maravillas.
Jueces 3:16|Y Aod se había hecho un puñal de dos filos, de un codo de largo; y ciñósele debajo de sus vestidos á su lado derecho.
Jueces 4:6|Y ella envió á llamar á Barac hijo de Abinoam, de Cedes de Nephtalí, y díjole: ¿No te ha mandado Jehová Dios de Israel, diciendo: Ve, y haz gente en el monte de Tabor, y toma contigo diez mil hombres de los hijos de Nephtalí, y de los hijos de Zabulón:
Jueces 6:11|Y vino el ángel de Jehová, y sentóse debajo del alcornoque que está en Ophra, el cual era de Joas Abiezerita; y su hijo Gedeón estaba sacudiendo el trigo en el lagar, para hacerlo esconder de los Madianitas.
Jueces 9:5|Y viniendo á la casa de su padre en Ophra, mató á sus hermanos los hijos de Jerobaal, setenta varones, sobre una piedra: mas quedó Jotham, el más pequeño hijo de Jerobaal, que se escondió.
Jueces 12:6|Entonces le decían: Ahora pues, di, Shiboleth. Y él decía, Siboleth; porque no podía pronunciar de aquella suerte. Entonces le echaban mano, y le degollaban junto á los vados del Jordán. Y murieron entonces de los de Ephraim cuarenta y dos mil.
Jueces 15:20|Y juzgó á Israel en días de los Filisteos veinte años.
Jueces 21:25|En estos días no había rey en Israel: cada uno hacía lo recto delante de sus ojos.
Jueces 16:4|Después de esto aconteció que se enamoró de una mujer en el valle de Sorec, la cual se llamaba Dalila.
Rut 1:2|El nombre de aquel varón era Elimelech, y el de su mujer Noemi; y los nombres de sus dos hijos eran, Mahalón y Chelión, Ephrateos de Beth-lehem de Judá. Llegaron pues á los campos de Moab, y asentaron allí.
Rut 3:7|Y como Booz hubo comido y bebido, y su corazón estuvo contento, retiróse á dormir á un lado del montón. Entonces ella vino calladamente, y descubrió los pies, y acostóse.
Rut 3:15|Después le dijo: Llega el lienzo que traes sobre ti, y ten de él. Y teniéndolo ella, él midió seis medidas de cebada, y púsoselas á cuestas: y vínose ella á la ciudad.
Rut 4:7|Había ya de largo tiempo esta costumbre en Israel en la redención ó contrato, que para la confirmación de cualquier negocio, el uno se quitaba el zapato y lo daba á su compañero: y este era el testimonio en Israel.
1 Samuel 5:3|Y el siguiente día los de Asdod se levantaron de mañana, y he aquí Dagón postrado en tierra delante del arca de Jehová: y tomaron á Dagón, y volviéronlo á su lugar.
1 Samuel 6:1|Y estuvo el arca de Jehová en la tierra de los Filisteos siete meses.
1 Samuel 9:3|Y habíanse perdido las asnas de Cis, padre de Saúl; por lo que dijo Cis á Saúl su hijo: Toma ahora contigo alguno de los criados, y levántate, y ve á buscar las asnas.
1 Samuel 10:1|Tomando entonces Samuel una ampolla de aceite, derramóla sobre su cabeza, y besólo, y díjole: ¿No te ha ungido Jehová por capitán sobre su heredad?
1 Samuel 31:8|Y aconteció el siguiente día, que viniendo los Filisteos á despojar los muertos, hallaron á Saúl y á sus tres hijos tendidos en el monte de Gilboa;
1 Samuel 1:3|Y subía aquel varón todos los años de su ciudad, á adorar y sacrificar á Jehová de los ejércitos en Silo, donde estaban dos hijos de Eli, Ophni y Phinees, sacerdotes de Jehová.
1 Samuel 14:50|Y el nombre de la mujer de Saúl era Ahinoam, hija de Aimaas. Y el nombre del general de su ejército era Abner, hijo de Ner tío de Saúl.
1 Samuel 18:7|Y cantaban las mujeres que danzaba, y decían: Saúl hirió sus miles, y David sus diez miles.
1 Samuel 24:5|Después de lo cual el corazón de David le golpeaba, porque había cortado la orilla del manto de Saúl.
2 Samuel 1:11|Entonces David trabando de sus vestidos, rompiólos; y lo mismo hicieron los hombres que estaban con él.
2 Samuel 5:6|Entonces el rey y los suyos fueron á Jerusalem al Jebuseo que habitaba en la tierra; el cual habló á David, diciendo: Tú no entrarás acá, si no echares los ciegos y los cojos; diciendo: No entrará acá David.
2 Samuel 5:5|En Hebrón reinó sobre Judá siete años y seis meses: y en Jerusalem reinó treinta y tres años sobre todo Israel y Judá.
2 Samuel 18:14|Y respondió Joab: No es razón que yo te ruegue. Y tomando tres dardos en sus manos, hincólos en el corazón de Absalom, que aun estaba vivo en medio del alcornoque.
2 Samuel 22:2|Y dijo: Jehová es mi roca, y mi fortaleza, y mi libertador;
2 Samuel 24:24|Y el rey dijo á Arauna: No, sino por precio te lo compraré; porque no ofreceré á Jehová mi Dios holocaustos por nada. Entonces David compró la era y los bueyes por cincuenta siclos de plata.
1 Reyes 1:39|Y tomando Sadoc sacerdote el cuerno del aceite del tabernáculo, ungió á Salomón: y tocaron trompeta, y dijo todo el pueblo: ¡Viva el rey Salomón!
1 Reyes 11:42|Y los días que Salomón reinó en Jerusalem sobre todo Israel, fueron cuarenta años.
1 Reyes 17:14|Porque Jehová Dios de Israel ha dicho así: La tinaja de la harina no escaseará, ni se disminuirá la botija del aceite, hasta aquel día que Jehová dará lluvia sobre la haz de la tierra.
1 Reyes 18:38|Entonces cayó fuego de Jehová, el cual consumió el holocausto, y la leña, y las piedras, y el polvo, y aun lamió las aguas que estaban en la reguera.
1 Reyes 19:2|Entonces envió Jezabel á Elías un mensajero, diciendo: Así me hagan los dioses, y así me añadan, si mañana á estas horas yo no haya puesto tu persona como la de uno de ellos.
1 Reyes 19:16|Y á Jehú hijo de Nimsi, ungirás por rey sobre Israel; y á Eliseo hijo de Saphat, de Abelmehula, ungirás para que sea profeta en lugar de ti.
1 Reyes 19:19|Y partiéndose él de allí, halló á Eliseo hijo de Saphat, que araba con doce yuntas delante de sí; y él era uno de los doce gañanes. Y pasando Elías por delante de él, echó sobre él su manto.
2 Reyes 2:9|Y como hubieron pasado, Elías dijo á Eliseo: Pide lo que quieres que haga por ti, antes que sea quitado de contigo. Y dijo Eliseo: Ruégote que las dos partes de tu espíritu sean sobre mí.
2 Reyes 4:6|Y como los vasos fueron llenos, dijo á un hijo suyo: Tráeme aún otro vaso. Y él dijo: No hay más vasos. Entonces cesó el aceite.
2 Reyes 4:35|Volviéndose luego, paseóse por la casa á una parte y á otra, y después subió, y tendióse sobre él; y el joven estornudó siete veces, y abrió sus ojos.
2 Reyes 5:27|La lepra de Naamán se te pegará á ti, y á tu simiente para siempre. Y salió de delante de él leproso, blanco como la nieve.
2 Reyes 20:13|Y Ezechîas los oyó, y mostróles toda la casa de las cosas preciosas, plata, oro, y especiería, y preciosos ungüentos; y la casa de sus armas, y todo lo que había en sus tesoros: ninguna cosa quedó que Ezechîas no les mostrase…
1 Crónicas 29:14|Porque ¿quién soy yo, y quién es mi pueblo, para que pudiésemos ofrecer de nuestra voluntad cosas semejantes? porque todo es tuyo, y lo recibido de tu mano te damos.
1 Crónicas 15:25|David pues y los ancianos de Israel, y los capitanes de millares, fueron á traer el arca del pacto de Jehová, de casa de Obed-edom, con alegría.
2 Crónicas 7:1|Y como Salomón acabó de orar, el fuego descendió de los cielos, y consumió el holocausto y las víctimas; y la gloria de Jehová hinchió la casa.
2 Crónicas 22:10|Entonces Athalía madre de Ochôzías, viendo que su hijo era muerto, levantóse y destruyó toda la simiente real de la casa de Judá.
Esdras 7:6|Este Esdras subió de Babilonia, el cual era escriba diligente en la ley de Moisés, que Jehová Dios de Israel había dado; y concedióle el rey, según la mano de Jehová su Dios sobre él, todo lo que pidió.
Nehemías 8:6|Bendijo entonces Esdras á Jehová, Dios grande. Y todo el pueblo respondió, ¡Amén! ¡Amén! alzando sus manos; y humilláronse, y adoraron á Jehová inclinados á tierra.
Nehemías 2:19|Mas habiéndolo oído Samballat Horonita, y Tobías el siervo Ammonita, y Gesem el Arabe, escarnecieron de nosotros, y nos despreciaron, diciendo: ¿Qué es esto que hacéis vosotros? ¿os rebeláis contra el rey?
Ester 4:1|Luego que supo Mardochêo todo lo que se había hecho, rasgó sus vestidos, y vistióse de saco y de ceniza, y fuése por medio de la ciudad clamando con grande y amargo clamor.
Ester 5:2|Y fué que, como vió á la reina Esther que estaba en el patio, ella obtuvo gracia en sus ojos; y el rey extendió á Esther el cetro de oro que tenía en la mano. Entonces se llegó Esther, y tocó la punta del cetro.
Ester 6:11|Y Amán tomó el vestido y el caballo, y vistió á Mardochêo, y llevólo á caballo por la plaza de la ciudad, é hizo pregonar delante de él: Así se hará al varón cuya honra desea el rey.
Job 1:3|Y su hacienda era siete mil ovejas, y tres mil camellos, y quinientas yuntas de bueyes, y quinientas asnas, y muchísimos criados: y era aquel varón grande más que todos los Orientales.
Job 2:10|Y él le dijo: Como suele hablar cualquiera de las mujeres fatuas, has hablado. También recibimos el bien de Dios, ¿y el mal no recibiremos? En todo esto no pecó Job con sus labios.
Job 42:11|… y condoliéronse de él, y consoláronle de todo aquel mal que sobre él había Jehová traído; y cada uno de ellos le dió una pieza de moneda, y un zarcillo de oro.
Salmos 8:3|Cuando veo tus cielos, obra de tus dedos, la luna y las estrellas que tú formaste:
Salmos 16:11|Me mostrarás la senda de la vida: hartura de alegrías hay con tu rostro; deleites en tu diestra para siempre.
Salmos 23:6|Ciertamente el bien y la misericordia me seguirán todos los días de mi vida: y en la casa de Jehová moraré por largos días.
Salmos 30:5|Porque un momento será su furor; mas en su voluntad está la vida: por la tarde durará el lloro, y á la mañana vendrá la alegría.
Salmos 33:6|Por la palabra de Jehová fueron hechos los cielos, y todo el ejército de ellos por el espíritu de su boca.
Salmos 37:5|Encomienda á Jehová tu camino, y espera en él; y él hará.
Salmos 68:5|Padre de huérfanos y defensor de viudas, es Dios en la morada de su santuario:
Salmos 73:25|¿A quién tengo yo en los cielos? Y fuera de ti nada deseo en la tierra.
Salmos 84:11|Porque sol y escudo es Jehová Dios: gracia y gloria dará Jehová: no quitará el bien á los que en integridad andan.
Salmos 91:11|Pues que á sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.
Salmos 96:1|Cantad á Jehová canción nueva; cantad á Jehová, toda la tierra.
Salmos 100:4|Entrad por sus puertas con reconocimiento, por sus atrios con alabanza: alabadle, bendecid su nombre.
Salmos 103:1|Bendice, alma mía, á Jehová; y bendigan todas mis entrañas su santo nombre.
Salmos 119:9|Beth ¿Con qué limpiará el joven su camino? Con guardar tu palabra.
Salmos 126:5|Los que sembraron con lágrimas, con regocijo segarán.
Salmos 127:3|He aquí, heredad de Jehová son los hijos: cosa de estima el fruto del vientre.
Salmos 137:1|Junto á los ríos de Babilonia, allí nos sentábamos, y aun llorábamos, acordándonos de Sión.
Salmos 147:3|El sana á los quebrantados de corazón, y liga sus heridas.
Salmos 122:1|Yo me alegré con los que me decían: A la casa de Jehová iremos.
Salmos 19:7|La ley de Jehová es perfecta, que vuelve el alma: el testimonio de Jehová, fiel, que hace sabio al pequeño.
Salmos 1:2|Antes en la ley de Jehová está su delicia, y en su ley medita de día y de noche.
Proverbios 10:1|Las sentencias de Salomón. El hijo sabio alegra al padre; y el hijo necio es tristeza de su madre.
Proverbios 11:1|El peso falso abominación es á Jehová: mas la pesa cabal le agrada.
Proverbios 16:9|El corazón del hombre piensa su camino: mas Jehová endereza sus pasos.
Proverbios 16:24|Panal de miel son los dichos suaves: suavidad al alma y medicina á los huesos.
Proverbios 16:32|Mejor es el que tarde se aira que el fuerte; y el que se enseñorea de su espíritu, que el que toma una ciudad.
Proverbios 18:24|El hombre que tiene amigos, ha de mostrarse amigo: y amigo hay más conjunto que el hermano.
Proverbios 24:16|Porque siete veces cae el justo, y se torna á levantar; mas los impíos caerán en el mal.
Proverbios 25:21|Si el que te aborrece tuviere hambre, dale de comer pan; y si tuviere sed, dale de beber agua:
Proverbios 31:30|Engañosa es la gracia, y vana la hermosura: la mujer que teme á Jehová, ésa será alabada.
Eclesiastés 3:11|Todo lo hizo hermoso en su tiempo: y aun el mundo dió en su corazón, de tal manera que no alcance el hombre la obra de Dios desde el principio hasta el cabo.
Eclesiastés 2:5|Híceme huertos y jardines, y planté en ellos árboles de todos frutos;
Cantares 2:12|Hanse mostrado las flores en la tierra, el tiempo de la canción es venido, y en nuestro país se ha oído la voz de la tórtola;
Isaías 6:6|Y voló hacia mí uno de los serafines, teniendo en su mano un carbón encendido, tomado del altar con unas tenazas:
Isaías 11:1|Y saldrá una vara del tronco de Isaí, y un vástago retoñará de sus raíces.
Isaías 25:8|Destruirá á la muerte para siempre; y enjugará el Señor toda lágrima de todos los rostros: y quitará la afrenta de su pueblo de toda la tierra: porque Jehová lo ha dicho.
Isaías 35:5|Entonces los ojos de los ciegos serán abiertos, y los oídos de los sordos se abrirán.
Isaías 40:11|Como pastor apacentará su rebaño; en su brazo cogerá los corderos, y en su seno los llevará; pastoreará suavemente las paridas.
Isaías 45:1|Así dice Jehová á su ungido, á Ciro, al cual tomé yo por su mano derecha, para sujetar gentes delante de él y desatar lomos de reyes; para abrir delante de él puertas, y las puertas no se cerrarán:
Isaías 53:3|Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto: y como que escondimos de él el rostro, fué menospreciado, y no lo estimamos.
Isaías 61:1|El espíritu del Señor Jehová es sobre mí, porque me ungió Jehová; hame enviado á predicar buenas nuevas á los abatidos, á vendar á los quebrantados de corazón, á publicar libertad á los cautivos, y á los presos abertura de la cárcel;
Isaías 1:3|El buey conoce á su dueño, y el asno el pesebre de su señor: Israel no conoce, mi pueblo no tiene entendimiento.
Jeremías 24:2|La una cesta tenía higos muy buenos, como brevas; y la otra cesta tenía higos muy malos, que no se podían comer de malos.
Jeremías 29:7|Y procurad la paz de la ciudad á la cual os hice traspasar, y rogad por ella á Jehová; porque en su paz tendréis vosotros paz.
Jeremías 31:15|Así ha dicho Jehová: Voz fué oída en Ramá, llanto y lloro amargo: Rachêl que lamenta por sus hijos, no quiso ser consolada acerca de sus hijos, porque perecieron.
Jeremías 35:6|Mas ellos dijeron: No beberemos vino; porque Jonadab hijo de Rechâb nuestro padre nos mandó, diciendo: No beberéis jamás vino vosotros ni vuestros hijos:
Jeremías 1:9|Y extendió Jehová su mano, y tocó sobre mi boca; y díjome Jehová: He aquí he puesto mis palabras en tu boca.
Jeremías 23:5|He aquí que vienen los días, dice Jehová, y despertaré á David renuevo justo, y reinará Rey, el cual será dichoso, y hará juicio y justicia en la tierra.
Lamentaciones 3:26|Bueno es esperar callando en la salud de Jehová.
Lamentaciones 3:27|Bueno es al hombre, si llevare el yugo desde su mocedad.
Ezequiel 1:5|Y en medio de ella, figura de cuatro animales. Y este era su parecer; había en ellos semejanza de hombre.
Ezequiel 4:1|Y tú, hijo del hombre, tómate un adobe, y ponlo delante de tí, y diseña sobre él la ciudad de Jerusalem:
Daniel 5:5|En aquella misma hora salieron unos dedos de mano de hombre, y escribían delante del candelero sobre lo encalado de la pared del palacio real, y el rey veía la palma de la mano que escribía.
Daniel 7:3|Y cuatro bestias grandes, diferentes la una de la otra, subían de la mar.
Daniel 3:1|El rey Nabucodonosor hizo una estatua de oro, la altura de la cual era de sesenta codos, su anchura de seis codos: levantóla en el campo de Dura, en la provincia de Babilonia.
Daniel 1:17|Y á estos cuatro muchachos dióles Dios conocimiento é inteligencia en todas letras y ciencia: mas Daniel tuvo entendimiento en toda visión y sueños.
Daniel 2:21|Y él es el que muda los tiempos y las oportunidades: quita reyes, y pone reyes: da la sabiduría á los sabios, y la ciencia á los entendidos:
Daniel 2:48|Entonces el rey engrandeció á Daniel, y le dió muchos y grandes dones, y púsolo por gobernador de toda la provincia de Babilonia, y por príncipe de los gobernadores sobre todos los sabios de Babilonia.
Daniel 12:4|Tú empero Daniel, cierra las palabras y sella el libro hasta el tiempo del fin: pasarán muchos, y multiplicaráse la ciencia.
Oseas 8:7|Porque sembraron viento, y torbellino segarán: no tendrán mies, ni el fruto hará harina; si la hiciere, extraños la tragarán.
Oseas 11:4|Con cuerdas humanas los traje, con cuerdas de amor: y fuí para ellos como los que alzan el yugo de sobre sus mejillas, y llegué hacia él la comida.
Oseas 1:6|Y concibió aún, y parió una hija. Y díjole Dios: Ponle por nombre Lo-ruhama: porque no más tendré misericordia de la casa de Israel, sino que los quitaré del todo.
Joel 2:12|Por eso pues ahora, dice Jehová, convertíos á mí con todo vuestro corazón, con ayuno y lloro y llanto.
Joel 3:14|Muchos pueblos en el valle de la decisión: porque cercano está el día de Jehová en el valle de la decisión.
Amós 4:12|Por tanto, de esta manera haré á ti, oh Israel: y porque te he de hacer esto, aparéjate para venir al encuentro á tu Dios, oh Israel.
Amós 5:4|Empero así dice Jehová á la casa de Israel: Buscadme, y viviréis;
Amós 3:7|Porque no hará nada el Señor Jehová, sin que revele su secreto á sus siervos los profetas.
Amós 9:11|En aquel día yo levantaré el tabernáculo de David, caído, y cerraré sus portillos, y levantaré sus ruinas, y edificarélo como en el tiempo pasado;
Abdías 4|(1:4) Si te encaramares como águila, y si entre las estrellas pusieres tu nido, de ahí te derribaré, dice Jehová.
Abdías 21|(1:21) Y vendrán salvadores al monte de Sión para juzgar al monte de Esaú; y el reino será de Jehová.
Jonás 4:7|Mas Dios preparó un gusano al venir la mañana del día siguiente, el cual hirió á la calabacera, y secóse.
Jonás 1:9|Y él les respondió: Hebreo soy, y temo á Jehová, Dios de los cielos, que hizo la mar y la tierra.
Jonás 1:5|Y los marineros tuvieron miedo, y cada uno llamaba á su dios: y echaron á la mar los enseres que había en la nave, para descargarla de ellos. Jonás empero se había bajado á los lados del buque, y se había echado á dormir.
Miqueas 7:18|¿Qué Dios como tú, que perdonas la maldad, y olvidas el pecado del resto de su heredad? No retuvo para siempre su enojo, porque es amador de misericordia.
Nahúm 1:2|Dios celoso y vengador es Jehová; vengador es Jehová, y Señor de ira; Jehová, que se venga de sus adversarios, y que guarda enojo para sus enemigos.
Habacuc 3:19|Jehová el Señor es mi fortaleza, el cual pondrá mis pies como de ciervas, y me hará andar sobre mis alturas. Al jefe de los cantores sobre mis instrumentos de cuerdas.
Habacuc 2:20|Mas Jehová está en su santo templo: calle delante de él toda la tierra.
Sofonías 1:7|Calla en la presencia del Señor Jehová, porque el día de Jehová está cercano; porque Jehová ha aparejado sacrificio, prevenido ha sus convidados.
Sofonías 3:9|Por entonces volveré yo á los pueblos el labio limpio, para que todos invoquen el nombre de Jehová, para que de un consentimiento le sirvan.
Hageo 1:5|Pues así ha dicho Jehová de los ejércitos: Pensad bien sobre vuestros caminos.
Hageo 1:8|Subid al monte, y traed madera, y reedificad la casa; y pondré en ella mi voluntad, y seré honrado, ha dicho Jehová.
Hageo 2:23|En aquel día, dice Jehová de los ejércitos, te tomaré, oh Zorobabel, hijo de Sealtiel, siervo mío, dice Jehová, y ponerte he como anillo de sellar: porque yo te escogí, dice Jehová de los ejércitos.
Zacarías 14:4|Y afirmaránse sus pies en aquel día sobre el monte de las Olivas, que está en frente de Jerusalem á la parte de oriente: y el monte de las Olivas, se partirá por medio de sí hacia el oriente y hacia el occidente, haciendo un muy grande valle…
Zacarías 8:5|Y las calles de la ciudad serán llenas de muchachos y muchachas, que jugarán en las calles.
Zacarías 3:1|Y mostróme á Josué, el gran sacerdote, el cual estaba delante del ángel de Jehová; y Satán estaba á su mano derecha para serle adversario.
Zacarías 12:10|Y derramaré sobre la casa de David, y sobre los moradores de Jerusalem, espíritu de gracia y de oración; y mirarán á mí, á quien traspasaron, y harán llanto sobre él, como llanto sobre unigénito, afligiéndose sobre él como quien se aflige sobre primogénito.
Malaquías 3:6|Porque yo Jehová, no me mudo; y así vosotros, hijos de Jacob, no habéis sido consumidos.
Malaquías 1:6|… ¿qué es de mi temor?, dice Jehová de los ejércitos á vosotros, oh sacerdotes, que menospreciáis mi nombre. Y decís: ¿En qué hemos menospreciado tu nombre?
Mateo 1:21|Y parirá un hijo, y llamarás su nombre JESUS, porque él salvará á su pueblo de sus pecados.
Mateo 1:23|He aquí la virgen concebirá y parirá un hijo, y llamarás su nombre Emmanuel, que declarado, es: Con nosotros Dios.
Mateo 2:13|Y partidos ellos, he aquí el ángel del Señor aparece en sueños á José, diciendo: Levántate, y toma al niño y á su madre, y huye á Egipto, y estáte allá hasta que yo te lo diga; porque ha de acontecer, que Herodes buscará al niño para matarlo.
Mateo 3:16|Y Jesús, después que fué bautizado, subió luego del agua; y he aquí los cielos le fueron abiertos, y vió al Espíritu de Dios que descendía como paloma, y venía sobre él.
Mateo 5:5|Bienaventurados los mansos: porque ellos recibirán la tierra por heredad.
Mateo 5:8|Bienaventurados los de limpio corazón: porque ellos verán á Dios.
Mateo 5:44|Mas yo os digo: Amad á vuestros enemigos, bendecid á los que os maldicen, haced bien á los que os aborrecen, y orad por los que os ultrajan y os persiguen;
Mateo 5:16|Así alumbre vuestra luz delante de los hombres, para que vean vuestras obras buenas, y glorifiquen á vuestro Padre que está en los cielos.
Mateo 6:20|Mas haceos tesoros en el cielo, donde ni polilla ni orín corrompe, y donde ladrones no minan ni hurtan:
Mateo 6:24|Ninguno puede servir á dos señores; porque ó aborrecerá al uno y amará al otro, ó se llegará al uno y menospreciará al otro: no podéis servir á Dios y á Mammón.
Mateo 7:12|Así que, todas las cosas que quisierais que los hombres hiciesen con vosotros, así también haced vosotros con ellos; porque esta es la ley y los profetas.
Mateo 7:13|Entrad por la puerta estrecha: porque ancha es la puerta, y espacioso el camino que lleva á perdición, y muchos son los que entran por ella.
Mateo 9:37|Entonces dice á sus discípulos: A la verdad la mies es mucha, mas los obreros pocos.
Mateo 10:29|¿No se venden dos pajarillos por un cuarto? Con todo, ni uno de ellos cae á tierra sin vuestro Padre.
Mateo 12:40|Porque como estuvo Jonás en el vientre de la ballena tres días y tres noches, así estará el Hijo del hombre en el corazón de la tierra tres días y tres noches.
Mateo 13:4|Y sembrando, parte de la simiente cayó junto al camino; y vinieron las aves, y la comieron.
Mateo 13:46|Que hallando una preciosa perla, fué y vendió todo lo que tenía, y la compró.
Mateo 16:16|Y respondiendo Simón Pedro, dijo: Tú eres el Cristo, el Hijo del Dios viviente.
Mateo 17:20|Y Jesús les dijo: Por vuestra incredulidad; porque de cierto os digo, que si tuviereis fe como un grano de mostaza, diréis á este monte: Pásate de aquí allá: y se pasará: y nada os será imposible.
Mateo 18:20|Porque donde están dos ó tres congregados en mi nombre, allí estoy en medio de ellos.
Mateo 20:2|Y habiéndose concertado con los obreros en un denario al día, los envió á su viña.
Mateo 21:7|Y trajeron el asna y el pollino, y pusieron sobre ellos sus mantos; y se sentó sobre ellos.
Mateo 21:12|Y entró Jesús en el templo de Dios, y echó fuera todos los que vendían y compraban en el templo, y trastornó las mesas de los cambiadores, y las sillas de los que vendían palomas;
Mateo 22:21|Dícenle: De César. Y díceles: Pagad pues á César lo que es de César, y á Dios lo que es de Dios.
Mateo 24:35|El cielo y la tierra pasarán, mas mis palabras no pasarán.
Mateo 25:25|Y tuve miedo, y fuí, y escondí tu talento en la tierra: he aquí tienes lo que es tuyo.
Mateo 25:40|Y respondiendo el Rey, les dirá: De cierto os digo que en cuanto lo hicisteis á uno de estos mis hermanos pequeñitos, á mí lo hicisteis.
Mateo 26:39|Y yéndose un poco más adelante, se postró sobre su rostro, orando, y diciendo: Padre mío, si es posible, pase de mí este vaso; empero no como yo quiero, sino como tú.
Mateo 27:24|Y viendo Pilato que nada adelantaba, antes se hacía más alboroto, tomando agua se lavó las manos delante del pueblo, diciendo: Inocente soy yo de la sangre de este justo: veréislo vosotros.
Mateo 27:46|Y cerca de la hora de nona, Jesús exclamó con grande voz, diciendo: Eli, Eli, ¿lama sabachtani? Esto es: Dios mío, Dios mío, ¿por qué me has desamparado?
Mateo 27:51|Y he aquí, el velo del templo se rompió en dos, de alto á bajo: y la tierra tembló, y las piedras se hendieron;
Mateo 28:2|Y he aquí, fué hecho un gran terremoto: porque el ángel del Señor, descendiendo del cielo y llegando, había revuelto la piedra, y estaba sentado sobre ella.
Mateo 28:20|Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.
Marcos 1:4|Bautizaba Juan en el desierto, y predicaba el bautismo del arrepentimiento para remisión de pecados.
Marcos 2:4|Y como no podían llegar á él á causa del gentío, descubrieron el techo de donde estaba, y haciendo abertura, bajaron el lecho en que yacía el paralítico.
Marcos 2:27|También les dijo: El sábado por causa del hombre es hecho; no el hombre por causa del sábado.
Marcos 6:7|Y llamó á los doce, y comenzó á enviarlos de dos en dos: y les dió potestad sobre los espíritus inmundos.
Marcos 7:34|Y mirando al cielo, gimió, y le dijo: Ephphatha: que es decir: Sé abierto.
Marcos 9:7|Y vino una nube que les hizo sombra, y una voz de la nube, que decía: Este es mi Hijo amado: á él oid.
Marcos 10:45|Porque el Hijo del hombre tampoco vino para ser servido, mas para servir, y dar su vida en rescate por muchos.
Marcos 14:3|Y estando él en Bethania en casa de Simón el leproso, y sentado á la mesa, vino una mujer teniendo un alabastro de ungüento de nardo espique de mucho precio; y quebrando el alabastro, derramóselo sobre su cabeza.
Lucas 1:41|Y aconteció, que como oyó Elisabet la salutación de María, la criatura saltó en su vientre; y Elisabet fué llena del Espíritu Santo,
Lucas 1:46|Entonces María dijo: engrandece mi alma al Señor;
Lucas 2:8|Y había pastores en la misma tierra, que velaban y guardaban las vigilias de la noche sobre su ganado.
Lucas 2:46|Y aconteció, que tres días después le hallaron en el templo, sentado en medio de los doctores, oyéndoles y preguntándoles.
Lucas 6:38|Dad, y se os dará; medida buena, apretada, remecida, y rebosando darán en vuestro seno: porque con la misma medida que midiereis, os será vuelto á medir.
Lucas 11:1|Y aconteció que estando él orando en un lugar, como acabó, uno de sus discípulos le dijo: Señor, enséñanos á orar, como también Juan enseñó á sus discípulos.
Lucas 12:7|Y aun los cabellos de vuestra cabeza están todos contados. No temáis pues: de más estima sois que muchos pajarillos.
Lucas 15:8|¿O qué mujer que tiene diez dracmas, si perdiere una dracma, no enciende el candil, y barre la casa, y busca con diligencia hasta hallarla?
Lucas 16:20|Había también un mendigo llamado Lázaro, el cual estaba echado á la puerta de él, lleno de llagas,
Lucas 22:44|Y estando en agonía, oraba más intensamente: y fué su sudor como grandes gotas de sangre que caían hasta la tierra.
Lucas 22:61|Entonces, vuelto el Señor, miró á Pedro: y Pedro se acordó de la palabra del Señor como le había dicho: Antes que el gallo cante, me negarás tres veces.
Lucas 23:34|Y Jesús decía: Padre, perdónalos, porque no saben lo que hacen. Y partiendo sus vestidos, echaron suertes.
Juan 1:12|Mas á todos los que le recibieron, dióles potestad de ser hechos hijos de Dios, á los que creen en su nombre:
Juan 1:14|Y aquel Verbo fué hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad.
Juan 1:46|Y díjole Natanael: ¿De Nazaret puede haber algo de bueno? Dícele Felipe: Ven y ve.
Juan 3:14|Y como Moisés levantó la serpiente en el desierto, así es necesario que el Hijo del hombre sea levantado;
Juan 6:68|Y respondióle Simón Pedro: Señor, ¿á quién iremos? tú tienes palabras de vida eterna.
Juan 9:7|Y díjole: Ve, lávate en el estanque de Siloé (que significa, si lo interpretares, Enviado). Y fué entonces, y lavóse, y volvió viendo.
Juan 10:27|Mis ovejas oyen mi voz, y yo las conozco, y me siguen;
Juan 11:25|Dícele Jesús: Yo soy la resurrección y la vida: el que cree en mí, aunque esté muerto, vivirá.
Juan 12:3|Entonces María tomó una libra de ungüento de nardo líquido de mucho precio, y ungió los pies de Jesús, y limpió sus pies con sus cabellos: y la casa se llenó del olor del ungüento.
Juan 12:13|Tomaron ramos de palmas, y salieron á recibirle, y clamaban: ¡Hosanna, Bendito el que viene en el nombre del Señor, el Rey de Israel!
Juan 14:1|No se turbe vuestro corazón: creéis en Dios, creed también en mí.
Juan 14:2|En la casa de mi Padre muchas moradas hay: de otra manera os lo hubiera dicho: voy, pues, á preparar lugar para vosotros.
Juan 14:27|La paz os dejo, mi paz os doy: no como el mundo la da, yo os la doy. No se turbe vuestro corazón, ni tenga miedo.
Juan 15:13|Nadie tiene mayor amor que este, que ponga alguno su vida por sus amigos.
Juan 16:33|Estas cosas os he hablado, para que en mí tengáis paz. En el mundo tendréis aflicción: mas confiad, yo he vencido al mundo.
Juan 21:6|Y él les dice: Echad la red á la mano derecha del barco, y hallaréis. Entonces la echaron, y no la podían en ninguna manera sacar, por la multitud de los peces.
Hechos 1:9|Y habiendo dicho estas cosas, viéndolo ellos, fué alzado; y una nube le recibió y le quitó de sus ojos.
Hechos 1:11|Los cuales también les dijeron: Varones Galileos, ¿qué estáis mirando al cielo? este mismo Jesús que ha sido tomado desde vosotros arriba en el cielo, así vendrá como le habéis visto ir al cielo.
Hechos 2:4|Y fueron todos llenos del Espíritu Santo, y comenzaron á hablar en otras lenguas, como el Espíritu les daba que hablasen.
Hechos 2:38|Y Pedro les dice: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo.
Hechos 2:42|Y perseveraban en la doctrina de los apóstoles, y en la comunión, y en el partimiento del pan, y en las oraciones.
Hechos 5:29|Y respondiendo Pedro y los apóstoles, dijeron: Es menester obedecer á Dios antes que á los hombres.
Hechos 6:5|Y plugo el parecer á toda la multitud; y eligieron á Esteban, varón lleno de fe y de Espíritu Santo, y á Felipe, y á Prócoro, y á Nicanor, y á Timón, y á Parmenas, y á Nicolás, prosélito de Antioquía:
Hechos 8:30|Y acudiendo Felipe, le oyó que leía el profeta Isaías, y dijo: Mas ¿entiendes lo que lees?
Hechos 9:11|Y el Señor le dijo: Levántate, y ve á la calle que se llama la Derecha, y busca en casa de Judas á uno llamado Saulo, de Tarso: porque he aquí, él ora;
Hechos 10:11|Y vió el cielo abierto, y que descendía un vaso, como un gran lienzo, que atado de los cuatro cabos era bajado á la tierra;
Hechos 12:13|Y tocando Pedro á la puerta del patio, salió una muchacha, para escuchar, llamada Rhode:
Hechos 14:8|Y un hombre de Listra, impotente de los pies, estaba sentado, cojo desde el vientre de su madre, que jamás había andado.
Hechos 14:12|Y á Bernabé llamaban Júpiter, y á Pablo, Mercurio, porque era el que llevaba la palabra.
Hechos 16:9|Y fué mostrada á Pablo de noche una visión: Un varón Macedonio se puso delante, rogándole, y diciendo: Pasa á Macedonia, y ayúdanos.
Hechos 18:3|Y porque era de su oficio, posó con ellos, y trabajaba; porque el oficio de ellos era hacer tiendas.
Hechos 19:28|Oídas estas cosas, llenáronse de ira, y dieron alarido, diciendo: ¡Grande es Diana de los Efesios!
Hechos 22:3|Yo de cierto soy Judío, nacido en Tarso de Cilicia, mas criado en esta ciudad á los pies de Gamaliel, enseñado conforme á la verdad de la ley de la patria, celoso de Dios, como todos vosotros sois hoy.
Hechos 26:28|Entonces Agripa dijo á Pablo: Por poco me persuades á ser Cristiano.
Hechos 27:37|Y éramos todas las personas en la nave doscientas setenta y seis.
Hechos 28:30|Pablo empero, quedó dos años enteros en su casa de alquiler, y recibía á todos los que á él venían,
Romanos 1:16|Porque no me avergüenzo del evangelio: porque es potencia de Dios para salud á todo aquel que cree; al Judío primeramente y también al Griego.
Romanos 5:3|Y no sólo esto, mas aun nos gloriamos en las tribulaciones, sabiendo que la tribulación produce paciencia;
Romanos 8:14|Porque todos los que son guiados por el Espíritu de Dios, los tales son hijos de Dios.
Romanos 10:15|¿Y cómo predicarán si no fueren enviados? Como está escrito: ¡Cuán hermosos son los pies de los que anuncian el evangelio de la paz, de los que anuncian el evangelio de los bienes!
Romanos 12:15|Gozaos con los que se gozan: llorad con los que lloran.
Romanos 13:8|No debáis á nadie nada, sino amaros unos á otros; porque el que ama al prójimo, cumplió la ley.
Romanos 16:1|Encomiéndoos empero á Febe nuestra hermana, la cual es diaconisa de la iglesia que está en Cencreas:
1 Corintios 6:20|Porque comprados sois por precio: glorificad pues á Dios en vuestro cuerpo y en vuestro espíritu, los cuales son de Dios.
1 Corintios 9:24|¿No sabéis que los que corren en el estadio, todos á la verdad corren, mas uno lleva el premio? Corred de tal manera que lo obtengáis.
1 Corintios 10:31|Si pues coméis, ó bebéis, ó hacéis otra cosa, hacedlo todo á gloria de Dios.
1 Corintios 11:24|Y habiendo dado gracias, lo partió, y dijo: Tomad, comed: esto es mi cuerpo que por vosotros es partido: haced esto en memoria de mí.
1 Corintios 13:1|Si yo hablase lenguas humanas y angélicas, y no tengo caridad, vengo á ser como metal que resuena, ó címbalo que retiñe.
1 Corintios 16:13|Velad, estad firmes en la fe; portaos varonilmente, y esforzaos.
2 Corintios 6:2|(Porque dice: En tiempo aceptable te he oído, y en día de salud te he socorrido: he aquí ahora el tiempo aceptable; he aquí ahora el día de salud:)
2 Corintios 8:9|Porque ya sabéis la gracia de nuestro Señor Jesucristo, que por amor de vosotros se hizo pobre, siendo rico; para que vosotros con su pobreza fueseis enriquecidos.
2 Corintios 9:6|Esto empero digo: El que siembra escasamente, también segará escasamente; y el que siembra en bendiciones, en bendiciones también segará.
Gálatas 4:6|Y por cuanto sois hijos, Dios envió el Espíritu de su Hijo en vuestros corazones, el cual clama: Abba, Padre.
Gálatas 5:16|Digo pues: Andad en el Espíritu, y no satisfagáis la concupiscencia de la carne.
Efesios 1:3|Bendito el Dios y Padre del Señor nuestro Jesucristo, el cual nos bendijo con toda bendición espiritual en lugares celestiales en Cristo:
Efesios 3:17|Que habite Cristo por la fe en vuestros corazones; para que, arraigados y fundados en amor,
Efesios 6:2|Honra á tu padre y á tu madre, que es el primer mandamiento con promesa,
Efesios 6:4|Y vosotros, padres, no provoquéis á ira á vuestros hijos; sino criadlos en disciplina y amonestación del Señor.
Efesios 6:15|Y calzados los pies con el apresto del evangelio de paz;
Filipenses 1:6|Estando confiado de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo;
Filipenses 2:9|Por lo cual Dios también le ensalzó á lo sumo, y dióle un nombre que es sobre todo nombre;
Filipenses 4:11|No lo digo en razón de indigencia, pues he aprendido á contentarme con lo que tengo.
Colosenses 1:16|Porque por él fueron criadas todas las cosas que están en los cielos, y que están en la tierra, visibles é invisibles; sean tronos, sean dominios, sean principados, sean potestades; todo fué criado por él y para él.
Colosenses 3:17|Y todo lo que hacéis, sea de palabra, ó de hecho, hacedlo todo en el nombre del Señor Jesús, dando gracias á Dios Padre por él.
Colosenses 4:6|Sea vuestra palabra siempre con gracia, sazonada con sal; para que sepáis cómo os conviene responder á cada uno.
Colosenses 4:2|Perseverad en oración, velando en ella con hacimiento de gracias:
1 Tesalonicenses 5:19|No apaguéis el Espíritu.
1 Tesalonicenses 4:11|Y que procuréis tener quietud, y hacer vuestros negocios, y obréis de vuestras manos de la manera que os hemos mandado;
2 Tesalonicenses 3:16|Y el mismo Señor de paz os dé siempre paz en toda manera. El Señor sea con todos vosotros.
1 Timoteo 4:8|Porque el ejercicio corporal para poco es provechoso; mas la piedad para todo aprovecha, pues tiene promesa de esta vida presente, y de la venidera.
1 Timoteo 2:1|Amonesto pues, ante todas cosas, que se hagan rogativas, oraciones, peticiones, hacimientos de gracias, por todos los hombres;
2 Timoteo 2:3|Tú pues, sufre trabajos como fiel soldado de Jesucristo.
2 Timoteo 2:22|Huye también los deseos juveniles; y sigue la justicia, la fe, la caridad, la paz, con los que invocan al Señor de puro corazón.
2 Timoteo 3:15|Y que desde la niñez has sabido las Sagradas Escrituras, las cuales te pueden hacer sabio para la salud por la fe que es en Cristo Jesús.
2 Timoteo 4:6|Porque yo ya estoy para ser ofrecido, y el tiempo de mi partida está cercano.
Filemón 11|(1:11) El cual en otro tiempo te fué inútil, mas ahora á ti y á mí es útil;
Tito 1:4|A Tito, verdadero hijo en la común fe: Gracia, misericordia, y paz de Dios Padre, y del Señor Jesucristo Salvador nuestro.
Hebreos 4:15|Porque no tenemos un Pontífice que no se pueda compadecer de nuestras flaquezas; mas tentado en todo según nuestra semejanza, pero sin pecado.
Hebreos 6:19|La cual tenemos como segura y firme ancla del alma, y que entra hasta dentro del velo;
Hebreos 11:7|Por la fe Noé, habiendo recibido respuesta de cosas que aun no se veían, con temor aparejó el arca en que su casa se salvase: por la cual fe condenó al mundo, y fué hecho heredero de la justicia que es por la fe.
Hebreos 11:8|Por la fe Abraham, siendo llamado, obedeció para salir al lugar que había de recibir por heredad; y salió sin saber dónde iba.
Hebreos 11:24|Por fe Moisés, hecho ya grande, rehusó ser llamado hijo de la hija de Faraón;
Hebreos 11:31|Por fe Rahab la ramera no pereció juntamente con los incrédulos, habiendo recibido á los espías con paz.
Hebreos 12:14|Seguid la paz con todos, y la santidad, sin la cual nadie verá al Señor:
Hebreos 13:2|No olvidéis la hospitalidad, porque por ésta algunos, sin saberlo, hospedaron ángeles.
Santiago 1:27|La religión pura y sin mácula delante de Dios y Padre es esta: Visitar los huérfanos y las viudas en sus tribulaciones, y guardarse sin mancha de este mundo.
Santiago 3:8|Pero ningún hombre puede domar la lengua, que es un mal que no puede ser refrenado; llena de veneno mortal.
Santiago 4:14|Y no sabéis lo que será mañana. Porque ¿qué es vuestra vida? Ciertamente es un vapor que se aparece por un poco de tiempo, y luego se desvanece.
Santiago 5:11|He aquí, tenemos por bienaventurados á los que sufren. Habéis oído la paciencia de Job, y habéis visto el fin del Señor, que el Señor es muy misericordioso y piadoso.
Santiago 5:17|Elías era hombre sujeto á semejantes pasiones que nosotros, y rogó con oración que no lloviese, y no llovió sobre la tierra en tres años y seis meses.
Santiago 1:12|Bienaventurado el varón que sufre la tentación; porque cuando fuere probado, recibirá la corona de vida, que Dios ha prometido á los que le aman.
1 Pedro 1:16|Porque escrito está: Sed santos, porque yo soy santo.
1 Pedro 2:17|Honrad á todos. Amad la fraternidad. Temed á Dios. Honrad al rey.
2 Pedro 2:5|Y si no perdonó al mundo viejo, mas guardó á Noé, pregonero de justicia, con otras siete personas, trayendo el diluvio sobre el mundo de malvados;
2 Pedro 3:10|Mas el día del Señor vendrá como ladrón en la noche; en el cual los cielos pasarán con grande estruendo, y los elementos ardiendo serán deshechos, y la tierra y las obras que en ella están serán quemadas.
1 Juan 1:7|Mas si andamos en luz, como él está en luz, tenemos comunión entre nosotros, y la sangre de Jesucristo su Hijo nos limpia de todo pecado.
1 Juan 3:18|Hijitos míos, no amemos de palabra ni de lengua, sino de obra y en verdad.
1 Juan 4:20|Si alguno dice, Yo amo á Dios, y aborrece á su hermano, es mentiroso. Porque el que no ama á su hermano al cual ha visto, ¿cómo puede amar á Dios á quien no ha visto?
Judas 20|(1:20) Mas vosotros, oh amados, edificándoos sobre vuestra santísima fe, orando por el Espíritu Santo,
Apocalipsis 1:3|Bienaventurado el que lee, y los que oyen las palabras de esta profecía, y guardan las cosas en ella escritas: porque el tiempo está cerca.
Apocalipsis 2:7|El que tiene oído, oiga lo que el Espíritu dice á las iglesias. Al que venciere, daré á comer del árbol de la vida, el cual está en medio del paraíso de Dios.
Apocalipsis 2:17|El que tiene oído, oiga lo que el Espíritu dice á las iglesias. Al que venciere, daré á comer del maná escondido, y le daré una piedrecita blanca, y en la piedrecita un nombre nuevo escrito, el cual ninguno conoce sino aquel que lo recibe.
Apocalipsis 3:8|Yo conozco tus obras: he aquí, he dado una puerta abierta delante de ti, la cual ninguno puede cerrar; porque tienes un poco de potencia, y has guardado mi palabra, y no has negado mi nombre.
Apocalipsis 4:8|Y los cuatro animales tenían cada uno por sí seis alas alrededor, y de dentro estaban llenos de ojos; y no tenían reposo día ni noche, diciendo: Santo, santo, santo el Señor Dios Todopoderoso, que era, y que es, y que ha de venir.
Apocalipsis 5:6|Y miré; y he aquí en medio del trono y de los cuatro animales, y en medio de los ancianos, estaba un Cordero como inmolado, que tenía siete cuernos, y siete ojos, que son los siete Espíritus de Dios enviados en toda la tierra.
Apocalipsis 10:10|Y tomé el librito de la mano del ángel, y lo devoré; y era dulce en mi boca como la miel; y cuando lo hube devorado, fué amargo mi vientre.
Apocalipsis 12:9|Y fué lanzado fuera aquel gran dragón, la serpiente antigua, que se llama Diablo y Satanás, el cual engaña á todo el mundo; fué arrojado en tierra, y sus ángeles fueron arrojados con él.
Apocalipsis 13:18|Aquí hay sabiduría. El que tiene entendimiento, cuente el número de la bestia; porque es el número de hombre: y el número de ella, seiscientos sesenta y seis.
Apocalipsis 20:2|Y prendió al dragón, aquella serpiente antigua, que es el Diablo y Satanás, y le ató por mil años;
Apocalipsis 22:1|Después me mostró un río limpio de agua de vida, resplandeciente como cristal, que salía del trono de Dios y del Cordero.
Apocalipsis 22:20|El que da testimonio de estas cosas, dice: Ciertamente, vengo en breve. Amén, sea así. Ven, Señor Jesús.
Génesis 2:20|Y puso Adam nombres á toda bestia y ave de los cielos y á todo animal del campo: mas para Adam no halló ayuda que estuviese idónea para él.
Génesis 21:2|Y concibió y parió Sara á Abraham un hijo en su vejez, en el tiempo que Dios le había dicho.
Génesis 22:7|Entonces habló Isaac á Abraham su padre, y dijo: Padre mío. Y él respondió: Heme aquí, mi hijo. Y él dijo: He aquí el fuego y la leña; mas ¿dónde está el cordero para el holocausto?
Génesis 24:58|Y llamaron á Rebeca, y dijéronle: ¿Irás tú con este varón? Y ella respondió: Sí, iré.
1 Samuel 3:10|Y vino Jehová, y paróse, y llamó como las otras veces: ¡Samuel, Samuel! Entonces Samuel dijo: Habla, que tu siervo oye.
1 Samuel 18:4|Y Jonathán se desnudó la ropa que tenía sobre sí, y dióla á David, y otras ropas suyas, hasta su espada, y su arco, y su talabarte.
1 Reyes 3:5|Y aparecióse Jehová á Salomón en Gabaón una noche en sueños, y díjole Dios: Pide lo que quisieres que yo te dé.
2 Reyes 5:10|Entonces Eliseo le envió un mensajero, diciendo: Ve, y lávate siete veces en el Jordán, y tu carne se te restaurará, y serás limpio.
1 Reyes 21:7|Y su mujer Jezabel le dijo: ¿Eres tú ahora rey sobre Israel? Levántate, y come pan, y alégrate: yo te daré la viña de Naboth de Jezreel.
Lucas 1:38|Entonces María dijo: He aquí la sierva del Señor; hágase á mí conforme á tu palabra. Y el ángel partió de ella.
Mateo 1:20|Y pensando él en esto, he aquí el ángel del Señor le aparece en sueños, diciendo: José, hijo de David, no temas de recibir á María tu mujer, porque lo que en ella es engendrado, del Espíritu Santo es.
Juan 1:40|Era Andrés, hermano de Simón Pedro, uno de los dos que habían oído de Juan, y le habían seguido.
Juan 13:23|Y uno de sus discípulos, al cual Jesús amaba, estaba recostado en el seno de Jesús.
Juan 20:28|Entonces Tomás respondió, y díjole: ¡Señor mío, y Dios mío!
Lucas 19:5|Y como vino á aquel lugar Jesús, mirando, le vió, y díjole: Zaqueo, date priesa, desciende, porque hoy es necesario que pose en tu casa.
Lucas 10:41|Pero respondiendo Jesús, le dijo: Marta, Marta, cuidadosa estás, y con las muchas cosas estás turbada:
Juan 20:16|Dícele Jesús: ¡María! Volviéndose ella, dícele: ¡Rabboni! que quiere decir, Maestro.
Mateo 27:21|Y respondiendo el presidente les dijo: ¿Cuál de los dos queréis que os suelte? Y ellos dijeron: A Barrabás.
Hechos 9:4|Y cayendo en tierra, oyó una voz que le decía: Saulo, Saulo, ¿por qué me persigues?
Hechos 16:1|Después llegó á Derbe, y á Listra: y he aquí, estaba allí un discípulo llamado Timoteo, hijo de una mujer Judía fiel, mas de padre Griego.
Hechos 18:2|Y hallando á un Judío llamado Aquila, natural del Ponto, que hacía poco que había venido de Italia, y á Priscila su mujer, (porque Claudio había mandado que todos los Judíos saliesen de Roma) se vino á ellos;
Hechos 9:36|Entonces en Joppe había una discípula llamada Tabita, que si lo declaras, quiere decir Dorcas. Esta era llena de buenas obras y de limosnas que hacía.
Hechos 18:24|Llegó entonces á Efeso un Judío, llamado Apolos, natural de Alejandría, varón elocuente, poderoso en las Escrituras.
Salmos 117:1-2|Alabad á Jehová, naciones todas; pueblos todos, alabadle. Porque ha engrandecido sobre nosotros su misericordia; y la verdad de Jehová es para siempre. Aleluya.
2 Reyes 9:5-6|Y como él entró, he aquí los príncipes del ejército que estaban sentados. Y él dijo: Príncipe, una palabra tengo que decirte. Y Jehú dijo: ¿A cuál de todos nosotros? Y él dijo: A ti, príncipe. Y él se levantó, y entróse en casa; y el otro derramó el aceite sobre su cabeza, y díjole: Así dijo Jehová Dios de Israel: Yo te he ungido por rey sobre el pueblo de Jehová, sobre Israel.
2 Juan 7|Porque muchos engañadores son entrados en el mundo, los cuales no confiesan que Jesucristo ha venido en carne. Este tal el engañador es, y el anticristo.
2 Juan 11|Porque el que le dice bienvenido, comunica con sus malas obras.
2 Juan 13|Los hijos de tu hermana elegida te saludan. Amén.
2 Juan 5|Y ahora te ruego, señora, no como escribiéndote un nuevo mandamiento, sino aquel que nosotros hemos tenido desde el principio, que nos amemos unos á otros.
2 Juan 3|Sea con vosotros gracia, misericordia, y paz de Dios Padre, y del Señor Jesucristo, Hijo del Padre, en verdad y en amor.
2 Juan 4|Mucho me he gozado, porque he hallado de tus hijos, que andan en verdad, como nosotros hemos recibido el mandamiento del Padre.
2 Juan 9|Cualquiera que se rebela, y no persevera en la doctrina de Cristo, no tiene á Dios: el que persevera en la doctrina de Cristo, el tal tiene al Padre y al Hijo.
3 Juan 11|Amado, no sigas lo que es malo, sino lo que es bueno. El que hace bien es de Dios: mas el que hace mal, no ha visto á Dios.
3 Juan 5|Amado, fielmente haces todo lo que haces para con los hermanos, y con los extranjeros,
3 Juan 7|Porque ellos partieron por amor de su nombre, no tomando nada de los Gentiles.
3 Juan 8|Nosotros, pues, debemos recibir á los tales, para que seamos cooperadores á la verdad.
3 Juan 10|Por esta causa, si yo viniere, recordaré las obras que hace parlando con palabras maliciosas contra nosotros; y no contento con estas cosas, no recibe á los hermanos, y prohibe á los que los quieren recibir, y los echa de la iglesia.
3 Juan 13|Yo tenía muchas cosas que escribirte; empero no quiero escribirte por tinta y pluma:
Filemón 2|Y á la amada Apphia, y á Archîpo, compañero de nuestra milicia, y á la iglesia que está en tu casa:
Filemón 19|Yo Pablo lo escribí de mi mano, yo lo pagaré: por no decirte que aun á ti mismo te me debes demás.
Filemón 22|Y asimismo prepárame también alojamiento; porque espero que por vuestras oraciones os tengo de ser concedido.
Filemón 24|Marcos, Aristarco, Demas y Lucas, mis cooperadores.
Filemón 17|Así que, si me tienes por compañero, recíbele como á mí.
Judas 11|¡Ay de ellos! porque han seguido el camino de Caín, y se lanzaron en el error de Balaam por recompensa, y perecieron en la contradicción de Coré.
Judas 7|Como Sodoma y Gomorra, y las ciudades comarcanas, las cuales de la misma manera que ellos habían fornicado, y habían seguido la carne extraña, fueron puestas por ejemplo, sufriendo el juicio del fuego eterno.
Judas 12|Estos son manchas en vuestros convites, que banquetean juntamente, apacentándose á sí mismos sin temor alguno: nubes sin agua, las cuales son llevadas de acá para allá de los vientos: árboles marchitos como en otoño, sin fruto, dos veces muertos y desarraigados;
Judas 2|Misericordia, y paz, y amor os sean multiplicados.
Judas 23|Mas haced salvos á los otros por temor, arrebatándolos del fuego; aborreciendo aun la ropa que es contaminada de la carne.
2 Tesalonicenses 1:1|Pablo, y Silvano, y Timoteo, á la iglesia de los Tesalonicenses que es en Dios nuestro Padre y en el Señor Jesucristo:
2 Tesalonicenses 2:3|No os engañe nadie en ninguna manera; porque no vendrá sin que venga antes la apostasía, y se manifieste el hombre de pecado, el hijo de perdición,
2 Tesalonicenses 2:15|Así que, hermanos, estad firmes, y retened la doctrina que habéis aprendido, sea por palabra, ó por carta nuestra.
2 Tesalonicenses 3:6|Empero os denunciamos, hermanos, en el nombre de nuestro Señor Jesucristo, que os apartéis de todo hermano que anduviere fuera de orden, y no conforme á la doctrina que recibieron de nosotros:
2 Tesalonicenses 3:11|Porque oímos que andan algunos entre vosotros fuera de orden, no trabajando en nada, sino ocupados en curiosear.
2 Tesalonicenses 3:17|Salud de mi mano, Pablo, que es mi signo en toda carta mía: así escribo.
2 Tesalonicenses 2:13|Mas nosotros debemos dar siempre gracias á Dios por vosotros, hermanos amados del Señor, de que Dios os haya escogido desde el principio para salud, por la santificación del Espíritu y fe de la verdad:
2 Tesalonicenses 2:4|Oponiéndose, y levantándose contra todo lo que se llama Dios, ó que se adora; tanto que se asiente en el templo de Dios como Dios, haciéndose parecer Dios.
Tito 3:12|Cuando enviare á ti á Artemas, ó á Tichîco, procura venir á mí, á Nicópolis: porque allí he determinado invernar.
Tito 3:13|A Zenas doctor de la ley, y á Apolos, envía delante, procurando que nada les falte.
Tito 2:14|Que se dió á sí mismo por nosotros para redimirnos de toda iniquidad, y limpiar para sí un pueblo propio, celoso de buenas obras.
Tito 3:9|Mas las cuestiones necias, y genealogías, y contenciones, y debates acerca de la ley, evita; porque son sin provecho y vanas.
Tito 3:10|Rehusa hombre hereje, después de una y otra amonestación;
Tito 2:1|Empero tú, habla lo que conviene á la sana doctrina:
Tito 1:1|Pablo, siervo de Dios, y apóstol de Jesucristo, según la fe de los escogidos de Dios, y el conocimiento de la verdad que es según la piedad,
1 Tesalonicenses 4:17|Luego nosotros, los que vivimos, los que quedamos, juntamente con ellos seremos arrebatados en las nubes á recibir al Señor en el aire, y así estaremos siempre con el Señor.
1 Tesalonicenses 5:8|Mas nosotros, que somos del día, estemos sobrios, vestidos de cota de fe y de caridad, y la esperanza de salud por yelmo.
1 Tesalonicenses 2:7|Antes fuimos blandos entre vosotros como la que cría, que regala á sus hijos:
1 Tesalonicenses 1:9|Porque ellos cuentan de nosotros cuál entrada tuvimos á vosotros; y cómo os convertisteis de los ídolos á Dios, para servir al Dios vivo y verdadero,
1 Tesalonicenses 5:23|Y el Dios de paz os santifique en todo; para que vuestro espíritu y alma y cuerpo sea guardado entero sin reprensión para la venida de nuestro Señor Jesucristo.
1 Tesalonicenses 3:1-2|Por lo cual, no pudiendo esperar más, acordamos quedarnos solos en Atenas, Y enviamos á Timoteo, nuestro hermano, y ministro de Dios, y colaborador nuestro en el evangelio de Cristo, á confirmaros y exhortaros en vuestra fe,
1 Tesalonicenses 5:14|También os rogamos, hermanos, que amonestéis á los que andan desordenadamente, que consoléis á los de poco ánimo, que soportéis á los flacos, que seáis sufridos para con todos.
2 Pedro 2:16|Y fué reprendido por su iniquidad: una muda bestia de carga, hablando en voz de hombre, refrenó la locura del profeta.
2 Pedro 1:18|Y nosotros oímos esta voz enviada del cielo, cuando estábamos juntamente con él en el monte santo.
2 Pedro 1:5|Vosotros también, poniendo toda diligencia por esto mismo, mostrad en vuestra fe virtud, y en la virtud ciencia;
2 Pedro 2:7|Y libró al justo Lot, acosado por la nefanda conducta de los malvados;
2 Pedro 2:22|Pero les ha acontecido lo del verdadero proverbio: El perro se volvió á su vómito, y la puerca lavada á revolcarse en el cieno.
2 Pedro 3:15|Y tened por salud la paciencia de nuestro Señor; como también nuestro amado hermano Pablo, según la sabiduría que le ha sido dada, os ha escrito también;
2 Pedro 1:16|Porque no os hemos dado á conocer la potencia y la venida de nuestro Señor Jesucristo, siguiendo fábulas por arte compuestas; sino como habiendo con nuestros propios ojos visto su majestad.
2 Pedro 3:12|Esperando y apresurándoos para la venida del día de Dios, en el cual los cielos siendo encendidos serán deshechos, y los elementos siendo abrasados, se fundirán?
1 Pedro 3:20|Los cuales en otro tiempo fueron desobedientes, cuando una vez esperaba la paciencia de Dios en los días de Noé, cuando se aparejaba el arca; en la cual pocas, es á saber, ocho personas fueron salvas por agua.
1 Pedro 5:4|Y cuando apareciere el Príncipe de los pastores, vosotros recibiréis la corona incorruptible de gloria.
1 Pedro 5:13|La iglesia que está en Babilonia, juntamente elegida con vosotros, os saluda, y Marcos mi hijo.
1 Pedro 1:19|Sino con la sangre preciosa de Cristo, como de un cordero sin mancha y sin contaminación:
1 Pedro 2:5|Vosotros también, como piedras vivas, sed edificados una casa espiritual, y un sacerdocio santo, para ofrecer sacrificios espirituales, agradables á Dios por Jesucristo.
1 Pedro 3:4|Sino el hombre del corazón que está encubierto, en incorruptible ornato de espíritu agradable y pacífico, lo cual es de grande estima delante de Dios.
1 Pedro 1:1|Pedro, apóstol de Jesucristo, á los extranjeros esparcidos en Ponto, en Galacia, en Capadocia, en Asia, y en Bithinia,
1 Pedro 5:6|Humillaos pues bajo la poderosa mano de Dios, para que él os ensalce cuando fuere tiempo;
Colosenses 1:18|Y él es la cabeza del cuerpo que es la iglesia; él que es el principio, el primogénito de los muertos, para que en todo tenga el primado.
Colosenses 1:27|A los cuales quiso Dios hacer notorias las riquezas de la gloria de este misterio entre los Gentiles; que es Cristo en vosotros la esperanza de gloria:
Colosenses 2:9|Porque en él habita toda la plenitud de la divinidad corporalmente:
Colosenses 4:16|Y cuando esta carta fuere leída entre vosotros, haced que también sea leída en la iglesia de los Laodicenses; y la de Laodicea que la leáis también vosotros.
Colosenses 4:10|Aristarchô, mi compañero en la prisión, os saluda, y Marcos, el sobrino de Bernabé (acerca del cual habéis recibido mandamientos; si fuere á vosotros, recibidle),
Colosenses 3:21|Padres, no irritéis á vuestros hijos, porque no se hagan de poco ánimo.
Colosenses 2:8|Mirad que ninguno os engañe por filosofías y vanas sutilezas, según las tradiciones de los hombres, conforme á los elementos del mundo, y no según Cristo:
1 Timoteo 5:18|Porque la Escritura dice: No embozarás al buey que trilla; y: Digno es el obrero de su jornal.
1 Timoteo 6:15|La cual á su tiempo mostrará el Bienaventurado y solo Poderoso, Rey de reyes, y Señor de señores;
1 Timoteo 1:20|De los cuales son Himeneo y Alejandro, los cuales entregué á Satanás, para que aprendan á no blasfemar.
1 Timoteo 3:15|Y si no fuere tan presto, para que sepas cómo te conviene conversar en la casa de Dios, que es la iglesia del Dios vivo, columna y apoyo de la verdad.
1 Timoteo 4:13|Entre tanto que voy, ocúpate en leer, en exhortar, en enseñar.
1 Timoteo 5:8|Y si alguno no tiene cuidado de los suyos, y mayormente de los de su casa, la fe negó, y es peor que un infiel.
1 Timoteo 2:2|Por los reyes y por todos los que están en eminencia, para que vivamos quieta y reposadamente en toda piedad y honestidad.
2 Timoteo 1:6|Por lo cual te aconsejo que despiertes el don de Dios, que está en ti por la imposición de mis manos.
2 Timoteo 1:12|Por lo cual asimismo padezco esto: mas no me avergüenzo; porque yo sé á quien he creído, y estoy cierto que es poderoso para guardar mi depósito para aquel día.
2 Timoteo 1:16|Dé el Señor misericordia á la casa de Onesíforo; que muchas veces me refrigeró, y no se avergonzó de mi cadena:
2 Timoteo 3:8|Y de la manera que Jannes y Jambres resistieron á Moisés, así también éstos resisten á la verdad; hombres corruptos de entendimiento, réprobos acerca de la fe.
2 Timoteo 3:11|Persecuciones, aflicciones, cuales me sobrevinieron en Antioquía, en Iconio, en Listra, cuales persecuciones he sufrido; y de todas me ha librado el Señor.
2 Timoteo 4:17|Mas el Señor me ayudó, y me esforzó para que por mí fuese cumplida la predicación, y todos los Gentiles oyesen; y fuí librado de la boca del león.
2 Timoteo 2:17|Y la palabra de ellos carcomerá como gangrena: de los cuales es Himeneo y Fileto;
2 Timoteo 4:14|Alejandro el calderero me ha causado muchos males: el Señor le pague conforme á sus hechos.
Gálatas 2:11|Empero viniendo Pedro á Antioquía, le resistí en la cara, porque era de condenar.
Gálatas 2:1|Después, pasados catorce años, fuí otra vez á Jerusalem juntamente con Bernabé, tomando también conmigo á Tito.
Gálatas 3:6|Como Abraham creyó á Dios, y le fué imputado á justicia.
Gálatas 3:24|De manera que la ley nuestro ayo fué para llevarnos á Cristo, para que fuésemos justificados por la fe.
Gálatas 5:9|Un poco de levadura leuda toda la masa.
Gálatas 5:14|Porque toda la ley en aquesta sola palabra se cumple: Amarás á tu prójimo como á ti mismo.
Gálatas 6:11|Mirad en cuán grandes letras os he escrito de mi mano.
Gálatas 3:1|¡Oh Gálatas insensatos! ¿quién os fascinó, para no obedecer á la verdad, ante cuyos ojos Jesucristo fué ya descrito como crucificado entre vosotros?
2 Corintios 11:33|Y fuí descolgado del muro en un serón por una ventana, y escapé de sus manos.
2 Corintios 12:2|Conozco á un hombre en Cristo, que hace catorce años (si en el cuerpo, no lo sé; si fuera del cuerpo, no lo sé: Dios lo sabe) fué arrebatado hasta el tercer cielo.
2 Corintios 11:14|Y no es maravilla, porque el mismo Satanás se transfigura en ángel de luz.
2 Corintios 5:20|Así que, somos embajadores en nombre de Cristo, como si Dios rogase por medio nuestro; os rogamos en nombre de Cristo: Reconciliaos con Dios.
2 Corintios 6:14|No os juntéis en yugo con los infieles: porque ¿qué compañía tiene la justicia con la injusticia? ¿y qué comunión la luz con las tinieblas?
2 Corintios 4:18|No mirando nosotros á las cosas que se ven, sino á las que no se ven: porque las cosas que se ven son temporales, mas las que no se ven son eternas.
2 Corintios 3:3|Siendo manifiesto que sois letra de Cristo administrada de nosotros, escrita no con tinta, mas con el Espíritu del Dios vivo; no en tablas de piedra, sino en tablas de carne del corazón.
2 Corintios 13:1|Esta tercera vez voy á vosotros. En la boca de dos ó de tres testigos consistirá todo negocio.
2 Corintios 11:25|Tres veces he sido azotado con varas; una vez apedreado; tres veces he padecido naufragio; una noche y un día he estado en lo profundo de la mar;
Filipenses 3:5|Circuncidado al octavo día, del linaje de Israel, de la tribu de Benjamín, Hebreo de Hebreos; cuanto á la ley, Fariseo;
Filipenses 4:2|A Euodias ruego, y á Syntychê exhorto, que sientan lo mismo en el Señor.
Filipenses 2:25|Mas tuve por cosa necesaria enviaros á Epafrodito, mi hermano, y colaborador y compañero de milicia, y vuestro mensajero, y ministrador de mis necesidades;
Filipenses 4:22|Todos los santos os saludan, y mayormente los que son de casa de César.
Filipenses 2:8|Y hallado en la condición como hombre, se humilló á sí mismo, hecho obediente hasta la muerte, y muerte de cruz.
Filipenses 4:15|Y sabéis también vosotros, oh Filipenses, que al principio del evangelio, cuando partí de Macedonia, ninguna iglesia me comunicó en razón de dar y recibir, sino vosotros solos.
1 Juan 5:21|Hijitos, guardaos de los ídolos. Amén.
1 Juan 2:16|Porque todo lo que hay en el mundo, la concupiscencia de la carne, y la concupiscencia de los ojos, y la soberbia de la vida, no es del Padre, mas es del mundo.
1 Juan 4:1|Amados, no creáis á todo espíritu, sino probad los espíritus si son de Dios: porque muchos falsos profetas son salidos en el mundo.
1 Juan 4:10|En esto consiste el amor: no que nosotros hayamos amado á Dios, sino que él nos amó á nosotros, y ha enviado á su Hijo en propiciación por nuestros pecados.
1 Juan 5:12|El que tiene al Hijo, tiene la vida: el que no tiene al Hijo de Dios, no tiene la vida.
1 Juan 4:4|Hijitos, vosotros sois de Dios, y los habéis vencido; porque el que en vosotros está, es mayor que el que está en el mundo.
1 Juan 3:2|Muy amados, ahora somos hijos de Dios, y aun no se ha manifestado lo que hemos de ser; pero sabemos que cuando él apareciere, seremos semejantes á él, porque le veremos como él es.
1 Juan 4:12|Ninguno vió jamás á Dios. Si nos amamos unos á otros, Dios está en nosotros, y su amor es perfecto en nosotros:
Efesios 1:13|En el cual esperasteis también vosotros en oyendo la palabra de verdad, el evangelio de vuestra salud: en el cual también desde que creísteis, fuisteis sellados con el Espíritu Santo de la promesa,
Efesios 2:14|Porque él es nuestra paz, que de ambos hizo uno, derribando la pared intermedia de separación;
Efesios 2:20|Edificados sobre el fundamento de los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo;
Efesios 4:11|Y él mismo dió unos, ciertamente apóstoles; y otros, profetas; y otros, evangelistas; y otros, pastores y doctores;
Efesios 6:12|Porque no tenemos lucha contra sangre y carne; sino contra principados, contra potestades, contra señores del mundo, gobernadores de estas tinieblas, contra malicias espirituales en los aires.
Efesios 6:21|Mas para que también vosotros sepáis mis negocios, y cómo lo paso, todo os lo hará saber Tichîco, hermano amado y fiel ministro en el Señor:
Santiago 4:8|Allegaos á Dios, y él se allegará á vosotros. Pecadores, limpiad las manos; y vosotros de doblado ánimo, purificad los corazones.
Santiago 4:6|Mas él da mayor gracia. Por esto dice: Dios resiste á los soberbios, y da gracia á los humildes.
Santiago 2:23|Y fué cumplida la Escritura que dice: Abraham creyó á Dios, y le fué imputado á justicia, y fué llamado amigo de Dios.
Santiago 2:19|Tú crees que Dios es uno; bien haces: también los demonios creen, y tiemblan.
Santiago 3:4|Mirad también las naves: aunque tan grandes, y llevadas de impetuosos vientos, son gobernadas con un muy pequeño timón por donde quisiere el que las gobierna.
Santiago 5:7|Pues, hermanos, tened paciencia hasta la venida del Señor. Mirad cómo el labrador espera el precioso fruto de la tierra, aguardando con paciencia, hasta que reciba la lluvia temprana y tardía.
Santiago 1:6|Pero pida en fe, no dudando nada: porque el que duda es semejante á la onda de la mar, que es movida del viento, y echada de una parte á otra.
Hebreos 11:30|Por fe cayeron los muros de Jericó con rodearlos siete días.
Hebreos 7:1|Porque este Melchîsedec, rey de Salem, sacerdote del Dios Altísimo, el cual salió á recibir á Abraham que volvía de la derrota de los reyes, y le bendijo,
Hebreos 11:4|Por la fe Abel ofreció á Dios mayor sacrificio que Caín, por la cual alcanzó testimonio de que era justo, dando Dios testimonio á sus presentes; y difunto, aun habla por ella.
Hebreos 12:16|Que ninguno sea fornicario, ó profano, como Esaú, que por una vianda vendió su primogenitura.
Hebreos 9:22|Y casi todo es purificado según la ley con sangre; y sin derramamiento de sangre no se hace remisión.
Hebreos 1:3|El cual siendo el resplandor de su gloria, y la misma imagen de su sustancia, y sustentando todas las cosas con la palabra de su potencia, habiendo hecho la purgación de nuestros pecados por sí mismo, se sentó á la diestra de la Majestad en las alturas,
Hebreos 13:23|Sabed que nuestro hermano Timoteo está suelto; con el cual, si viniere más presto, os iré á ver.
1 Corintios 5:7|Limpiad pues la vieja levadura, para que seáis nueva masa, como sois sin levadura: porque nuestra pascua, que es Cristo, fué sacrificada por nosotros.
1 Corintios 15:52|En un momento, en un abrir de ojo, á la final trompeta; porque será tocada la trompeta, y los muertos serán levantados sin corrupción, y nosotros seremos transformados.
1 Corintios 15:22|Porque así como en Adam todos mueren, así también en Cristo todos serán vivificados.
1 Corintios 3:11|Porque nadie puede poner otro fundamento que el que está puesto, el cual es Jesucristo.
1 Corintios 16:2|Cada primer día de la semana cada uno de vosotros aparte en su casa, guardando lo que por la bondad de Dios pudiere; para que cuando yo llegare, no se hagan entonces colectas.
1 Corintios 16:8|Empero estaré en Efeso hasta Pentecostés;
1 Corintios 1:12|Quiero decir, que cada uno de vosotros dice: Yo cierto soy de Pablo; pues yo de Apolos; y yo de Cefas; y yo de Cristo.
1 Corintios 2:9|Antes, como está escrito: Cosas que ojo no vió, ni oreja oyó, ni han subido en corazón de hombre, son las que ha Dios preparado para aquellos que le aman.
1 Corintios 13:12|Ahora vemos por espejo, en obscuridad; mas entonces veremos cara á cara: ahora conozco en parte; mas entonces conoceré como soy conocido.
Romanos 16:22|Yo Tercio, que escribí la epístola, os saludo en el Señor.
Romanos 15:24|Cuando partiere para España, iré á vosotros; porque espero que pasando os veré, y que seré llevado de vosotros allá, si empero antes hubiere gozado de vosotros.
Romanos 14:17|Que el reino de Dios no es comida ni bebida, sino justicia y paz y gozo por el Espíritu Santo.
Romanos 8:26|Y asimismo también el Espíritu ayuda nuestra flaqueza: porque qué hemos de pedir como conviene, no lo sabemos; sino que el mismo Espíritu pide por nosotros con gemidos indecibles.
Romanos 12:19|No os venguéis vosotros mismos, amados míos; antes dad lugar á la ira; porque escrito está: Mía es la venganza: yo pagaré, dice el Señor.
Romanos 16:3|Saludad á Priscila y á Aquila, mis coadjutores en Cristo Jesús;
Romanos 11:33|¡Oh profundidad de las riquezas de la sabiduría y de la ciencia de Dios! ¡Cuán incomprensibles son sus juicios, é inescrutables sus caminos!
Apocalipsis 8:1|Y cuando él abrió el séptimo sello, fué hecho silencio en el cielo casi por media hora.
Apocalipsis 6:8|Y miré, y he aquí un caballo amarillo: y el que estaba sentado sobre él tenía por nombre Muerte; y el infierno le seguía: y le fué dada potestad sobre la cuarta parte de la tierra, para matar con espada, con hambre, con mortandad, y con las bestias de la tierra.
Apocalipsis 1:20|El misterio de las siete estrellas que has visto en mi diestra, y los siete candeleros de oro. Las siete estrellas son los ángeles de las siete iglesias; y los siete candeleros que has visto, son las siete iglesias.
Lamentaciones 3:24|Mi parte es Jehová, dijo mi alma; por tanto en él esperaré.
Lamentaciones 3:40|Escudriñemos nuestros caminos, y busquemos, y volvámonos á Jehová.
Lamentaciones 3:57|Acercástete el día que te invoqué: dijiste: No temas.
Lamentaciones 2:19|Levántate, da voces en la noche, en el principio de las velas; derrama como agua tu corazón ante la presencia del Señor; alza tus manos á él por la vida de tus pequeñitos, que desfallecen de hambre en las entradas de todas las calles.
Oseas 1:4|Y díjole Jehová: Ponle por nombre Jezreel; porque de aquí á poco yo visitaré las sangres de Jezreel sobre la casa de Jehú, y haré cesar el reino de la casa de Israel.
Oseas 1:9|Y dijo Dios: Ponle por nombre Lo-ammi: porque vosotros no sois mi pueblo, ni yo seré vuestro Dios.
Oseas 3:2|Compréla entonces para mí por quince dineros de plata, y un homer y medio de cebada;
Oseas 6:3|Y conoceremos, y proseguiremos en conocer á Jehová: como el alba está aparejada su salida, y vendrá á nosotros como la lluvia, como la lluvia tardía y temprana á la tierra.
Oseas 10:12|Sembrad para vosotros en justicia, segad para vosotros en misericordia; arad para vosotros barbecho: porque es el tiempo de buscar á Jehová, hasta que venga y os enseñe justicia.
Oseas 2:14|Empero he aquí, yo la induciré, y la llevaré al desierto, y hablaré á su corazón.
Oseas 1:1|Palabra de Jehová que fué á Oseas hijo de Beeri, en días de Ozías, Joathán, Achâz, y Ezechîas, reyes de Judá, y en días de Jeroboam hijo de Joas, rey de Israel.
Joel 1:1|Palabra de Jehová que fué á Joel hijo de Pethuel.
Joel 2:1|Tocad trompeta en Sión, y pregonad en mi santo monte: tiemblen todos los moradores de la tierra; porque viene el día de Jehová, porque está cercano.
Joel 2:31|El sol se tornará en tinieblas, y la luna en sangre, antes que venga el día grande y espantoso de Jehová.
Joel 3:13|Echad la hoz, porque la mies está ya madura. Venid, descended; porque el lagar está lleno, rebosan las lagaretas: porque mucha es la maldad de ellos.
Joel 1:14|Pregonad ayuno, llamad á congregación; congregad los ancianos y todos los moradores de la tierra en la casa de Jehová vuestro Dios, y clamad á Jehová.
Amós 5:15|Aborreced el mal, y amad el bien, y poned juicio en la puerta: quizá Jehová, Dios de los ejércitos, tendrá piedad del remanente de José.
Amós 5:8|Miren al que hace el Arcturo y el Orión, y las tinieblas vuelve en mañana, y hace oscurecer el día en noche; el que llama á las aguas de la mar, y las derrama sobre la haz de la tierra: Jehová es su nombre:
Amós 3:6|¿Tocaráse la trompeta en la ciudad, y no se alborotará el pueblo? ¿habrá algún mal en la ciudad, el cual Jehová no haya hecho?
Amós 7:8|Jehová entonces me dijo: ¿Qué ves, Amós? Y dije: Una plomada de albañil. Y el Señor dijo: He aquí, yo pongo plomada de albañil en medio de mi pueblo Israel: no le pasaré más:
Amós 9:13|He aquí vienen días, dice Jehová, en que el que ara alcanzará al segador, y el pisador de las uvas al que lleva la simiente; y los montes destilarán mosto, y todos los collados se derretirán.
Abdías 9|Y tus valientes, oh Temán, serán quebrantados; porque todo hombre será talado del monte de Esaú por el estrago.
Abdías 10|Por la injuria de tu hermano Jacob te cubrirá vergüenza, y serás talado para siempre.
Abdías 15|Porque cercano está el día de Jehová sobre todas las gentes: como tú hiciste se hará contigo: tu galardón volverá sobre tu cabeza.
Abdías 18|Y la casa de Jacob será fuego, y la casa de José será llama, y la casa de Esaú estopa, y los quemarán, y los consumirán; ni aun reliquia quedará en la casa de Esaú, porque Jehová lo habló.
Abdías 8|¿No haré que perezcan en aquel día, dice Jehová, los sabios de Edom, y la prudencia del monte de Esaú?
Jonás 1:4|Mas Jehová hizo levantar un gran viento en la mar, é hízose una tan gran tempestad en la mar, que pensóse se rompería la nave.
Jonás 4:2|Y oró á Jehová, y dijo: Ahora, oh Jehová, ¿no es esto lo que yo decía estando aún en mi tierra? Por eso me precaví huyendo á Tarsis: porque sabía yo que tú eres Dios clemente y piadoso, tardo á enojarte, y de grande misericordia, y que te arrepientes del mal.
Jonás 3:6|Y llegó el negocio hasta el rey de Nínive, y levantóse de su silla, y echó de sí su vestido, y cubrióse de saco, y se sentó sobre ceniza.
Jonás 3:3|Y levantóse Jonás, y fué á Nínive, conforme á la palabra de Jehová. Y era Nínive ciudad sobremanera grande, de tres días de camino.
Jonás 2:9|Yo empero con voz de alabanza te sacrificaré; pagaré lo que prometí. La salvación pertenece á Jehová.
Jonás 1:7|Y dijeron cada uno á su compañero: Venid, y echemos suertes, para saber por quién nos ha venido este mal. Y echaron suertes, y la suerte cayó sobre Jonás.
Miqueas 6:4|Porque yo te hice subir de la tierra de Egipto, y de la casa de siervos te redimí; y envié delante de ti á Moisés, y á Aarón, y á María.
Miqueas 7:7|Yo empero á Jehová esperaré, esperaré al Dios de mi salud: el Dios mío me oirá.
Miqueas 7:8|Tú, enemiga mía, no te huelgues de mí: porque aunque caí, he de levantarme; aunque more en tinieblas, Jehová será mi luz.
Miqueas 3:12|Por tanto, á causa de vosotros será Sión arada como campo, y Jerusalem será majanos, y el monte de la casa como cumbres de breñal.
Miqueas 7:20|Otorgarás á Jacob la verdad, y á Abraham la misericordia, que tú juraste á nuestros padres desde tiempos antiguos.
Miqueas 6:5|Pueblo mío, acuérdate ahora qué aconsejó Balac rey de Moab, y qué le respondió Balaam, hijo de Beor, desde Sittim hasta Gilgal, para que conozcas las justicias de Jehová.
Nahúm 2:11|¿Qué es de la morada de los leones, y de la majada de los cachorros de los leones, donde se recogía el león, y la leona, y los cachorros del león, y no había quien les pusiese miedo?
Nahúm 3:8|¿Eres tú mejor que No-amón, que estaba asentada entre ríos, cercada de aguas, cuyo baluarte era la mar, y del mar su muralla?
Nahúm 3:18|Durmieron tus pastores, oh rey de Asiria, reposaron tus valientes: tu pueblo se derramó por los montes, y no hay quien lo junte.
Nahúm 3:19|No hay cura para tu quebradura; tu herida se encrudeció: todos los que oyeron tu fama, batirán las manos sobre ti, porque ¿sobre quién no pasó continuamente tu malicia?
Habacuc 1:6|Porque he aquí, yo levanto los Caldeos, gente amarga y presurosa, que camina por la anchura de la tierra para poseer las habitaciones ajenas.
Habacuc 3:2|Oh Jehová, oído he tu palabra, y temí: oh Jehová, aviva tu obra en medio de los tiempos, en medio de los tiempos hazla conocer; en la ira acuérdate de la misericordia.
Habacuc 1:13|Muy limpio eres de ojos para ver el mal, ni puedes ver el agravio: ¿por qué ves los menospreciadores, y callas cuando destruye el impío al más justo que él,
Habacuc 3:3|Dios vendrá de Temán, y el Santo del monte de Parán. (Selah.) Su gloria cubrió los cielos, y la tierra se llenó de su alabanza.
Sofonías 1:12|Y será en aquel tiempo, que yo escudriñaré á Jerusalem con candiles, y haré visitación sobre los hombres que están sentados sobre sus heces, los cuales dicen en su corazón: Jehová ni hará bien ni mal.
Sofonías 2:13|Y extenderá su mano sobre el aquilón, y destruirá al Assur, y pondrá á Nínive en asolamiento, y en secadal como un desierto.
Sofonías 3:12|Y dejaré en medio de ti un pueblo humilde y pobre, los cuales esperarán en el nombre de Jehová.
Sofonías 3:20|En aquel tiempo yo os traeré, en aquel tiempo os reuniré yo; pues os daré por renombre y por alabanza entre todos los pueblos de la tierra, cuando tornaré vuestros cautivos delante de vuestros ojos, dice Jehová.
Sofonías 1:18|Ni su plata ni su oro podrá librarlos en el día de la ira de Jehová; pues toda la tierra será consumida con el fuego de su celo: porque ciertamente consumación apresurada hará con todos los moradores de la tierra.
Hageo 1:6|Sembráis mucho, y encerráis poco; coméis, y no os hartáis; bebéis, y no os saciáis; os vestís, y no os calentáis; y el que anda á jornal recibe su jornal en trapo horadado.
Hageo 2:4|Pues ahora, Zorobabel, esfuérzate, dice Jehová; esfuérzate también Josué, hijo de Josadac, gran sacerdote; y cobra ánimo, pueblo todo de la tierra, dice Jehová, y obrad: porque yo soy con vosotros, dice Jehová de los ejércitos.
Zacarías 1:1|En el mes octavo, en el año segundo de Darío, fué palabra de Jehová á Zacarías profeta, hijo de Berechîas, hijo de Iddo, diciendo:
Zacarías 3:3|Y Josué estaba vestido de vestimentas viles, y estaba delante del ángel.
Zacarías 4:2|Y díjome: ¿Qué ves? Y respondí: He mirado, y he aquí un candelero todo de oro, con su vaso sobre su cabeza, y sus siete lámparas encima del candelero; y siete canales para las lámparas que están encima de él;
Zacarías 8:3|Así dice Jehová: Yo he restituído á Sión, y moraré en medio de Jerusalem: y Jerusalem se llamará Ciudad de Verdad, y el monte de Jehová de los ejércitos, Monte de Santidad.
Zacarías 13:1|En aquel tiempo habrá manantial abierto para la casa de David y para los moradores de Jerusalem, para el pecado y la inmundicia.
Zacarías 7:10|No agraviéis á la viuda, ni al huérfano, ni al extranjero, ni al pobre; ni ninguno piense mal en su corazón contra su hermano.
Zacarías 2:2|Y díjele: ¿A dónde vas? Y él me respondió: A medir á Jerusalem, para ver cuánta es su anchura, y cuánta su longitud.
Malaquías 1:2|Yo os he amado, dice Jehová: y dijisteis: ¿En qué nos amaste? ¿No era Esaú hermano de Jacob, dice Jehová, y amé á Jacob,
Malaquías 2:10|¿No tenemos todos un mismo padre? ¿No nos ha criado un mismo Dios? ¿Por qué menospreciaremos cada uno á su hermano, quebrantando el pacto de nuestros padres?
Malaquías 3:2|¿Y quién podrá sufrir el tiempo de su venida? ó ¿quién podrá estar cuando él se mostrará? Porque él es como fuego purificador, y como jabón de lavadores.
Malaquías 3:16|Entonces los que temen á Jehová hablaron cada uno á su compañero; y Jehová escuchó y oyó, y fué escrito libro de memoria delante de él para los que temen á Jehová, y para los que piensan en su nombre.
Malaquías 3:17|Y serán para mí especial tesoro, ha dicho Jehová de los ejércitos, en el día que yo tengo de hacer: y perdonarélos como el hombre que perdona á su hijo que le sirve.
Malaquías 4:6|El convertirá el corazón de los padres á los hijos, y el corazón de los hijos á los padres: no sea que yo venga, y con destrucción hiera la tierra.
Malaquías 4:4|Acordaos de la ley de Moisés mi siervo, al cual encargué en Horeb ordenanzas y leyes para todo Israel.
Isaías 6:5|Entonces dije: ¡Ay de mí! que soy muerto; que siendo hombre inmundo de labios, y habitando en medio de pueblo que tiene labios inmundos, han visto mis ojos al Rey, Jehová de los ejércitos.
Isaías 12:2|He aquí Dios es salud mía; aseguraréme, y no temeré; porque mi fortaleza y mi canción es JAH Jehová, el cual ha sido salud para mí.
Isaías 30:21|Entonces tus oídos oirán á tus espaldas palabra que diga: Este es el camino, andad por él; y no echéis á la mano derecha, ni tampoco torzáis á la mano izquierda.
Isaías 40:3|Voz que clama en el desierto: Barred camino á Jehová: enderezad calzada en la soledad á nuestro Dios.
Isaías 40:28|¿No has sabido, no has oído que el Dios del siglo es Jehová, el cual crió los términos de la tierra? No se trabaja, ni se fatiga con cansancio, y su entendimiento no hay quien lo alcance.
Isaías 41:13|Porque yo Jehová soy tu Dios, que te ase de tu mano derecha, y te dice: No temas, yo te ayudé.
Isaías 43:19|He aquí que yo hago cosa nueva: presto saldrá á luz: ¿no la sabréis? Otra vez pondré camino en el desierto, y ríos en la soledad.
Isaías 53:12|Por tanto yo le daré parte con los grandes, y con los fuertes repartirá despojos; por cuanto derramó su vida hasta la muerte, y fué contado con los perversos, habiendo él llevado el pecado de muchos, y orado por los transgresores.
Isaías 55:11|Así será mi palabra que sale de mi boca: no volverá á mí vacía, antes hará lo que yo quiero, y será prosperada en aquello para que la envié.
Isaías 60:1|Levántate, resplandece; que ha venido tu lumbre, y la gloria de Jehová ha nacido sobre ti.
Isaías 5:20|¡Ay de los que á lo malo dicen bueno, y á lo bueno malo; que hacen de la luz tinieblas, y de las tinieblas luz; que ponen lo amargo por dulce, y lo dulce por amargo!
Isaías 14:12|¡Cómo caiste del cielo, oh Lucero, hijo de la mañana! Cortado fuiste por tierra, tú que debilitabas las gentes.
Jeremías 2:13|Porque dos males ha hecho mi pueblo: dejáronme á mí, fuente de agua viva, por cavar para sí cisternas, cisternas rotas que no detienen aguas.
Jeremías 18:6|¿No podré yo hacer de vosotros como este alfarero, oh casa de Israel, dice Jehová? He aquí que como el barro en la mano del alfarero, así sois vosotros en mi mano, oh casa de Israel.
Jeremías 23:29|¿No es mi palabra como el fuego, dice Jehová, y como martillo que quebranta la piedra?
Jeremías 31:33|Mas éste es el pacto que haré con la casa de Israel después de aquellos días, dice Jehová: Daré mi ley en sus entrañas, y escribiréla en sus corazones; y seré yo á ellos por Dios, y ellos me serán por pueblo.
Jeremías 9:24|Mas alábese en esto el que se hubiere de alabar: en entenderme y conocerme, que yo soy Jehová, que hago misericordia, juicio, y justicia en la tierra: porque estas cosas quiero, dice Jehová.
Jeremías 6:16|Así dijo Jehová: Paraos en los caminos, y mirad, y preguntad por las sendas antiguas, cuál sea el buen camino, y andad por él, y hallaréis descanso para vuestra alma. Mas dijeron: No andaremos.
Jeremías 15:16|Halláronse tus palabras, y yo las comí; y tu palabra me fué por gozo y por alegría de mi corazón: porque tu nombre se invocó sobre mí, oh Jehová Dios de los ejércitos.
Ezequiel 1:3|Fué palabra de Jehová á Ezequiel sacerdote, hijo de Buzi, en la tierra de los Caldeos, junto al río de Chebar; fué allí sobre él la mano de Jehová.
Ezequiel 3:15|Y vine á los trasportados en Telabib, que moraban junto al río de Chebar, y asenté donde ellos estaban asentados, y allí permanecí siete días atónito entre ellos.
Ezequiel 11:19|Y darles he un corazón, y espíritu nuevo daré en sus entrañas; y quitaré el corazón de piedra de su carne, y daréles corazón de carne;
Ezequiel 33:11|Diles: Vivo yo, dice el Señor Jehová, que no quiero la muerte del impío, sino que se torne el impío de su camino, y que viva. Volveos, volveos de vuestros malos caminos: ¿y por qué moriréis, oh casa de Israel?
Ezequiel 34:23|Y despertaré sobre ellas un pastor, y él las apacentará; á mi siervo David: él las apacentará, y él les será por pastor.
Ezequiel 37:10|Y profeticé como me había mandado, y entró espíritu en ellos, y vivieron, y estuvieron sobre sus pies, un ejército grande en extremo.
Ezequiel 37:16|Tú, hijo del hombre, tómate ahora un palo, y escribe en él: A Judá, y á los hijos de Israel sus compañeros. Toma después otro palo, y escribe en él: A José, palo de Ephraim, y á toda la casa de Israel sus compañeros.
Ezequiel 47:12|Y junto al arroyo, en su ribera de una parte y de otra, crecerá todo árbol de comer: su hoja nunca caerá, ni faltará su fruto: á sus meses madurará, porque sus aguas salen del santuario: y su fruto será para comer, y su hoja para medicina.
Ezequiel 36:25|Y esparciré sobre vosotros agua limpia, y seréis limpiados de todas vuestras inmundicias; y de todos vuestros ídolos os limpiaré.
Ezequiel 2:1|Y díjome: Hijo del hombre, está sobre tus pies, y hablaré contigo.
Daniel 2:33|Sus piernas de hierro; sus pies, en parte de hierro, y en parte de barro cocido.
Daniel 5:31|Y Darío de Media tomó el reino, siendo de sesenta y dos años.
Daniel 7:13|Miraba yo en la visión de la noche, y he aquí en las nubes del cielo como un hijo de hombre que venía, y llegó hasta el Anciano de grande edad, é hiciéronle llegar delante de él.
1 Crónicas 11:17|David deseó entonces, y dijo: ¡Quién me diera á beber de las aguas del pozo de Beth-lehem, que está á la puerta!
1 Crónicas 16:34|Celebrad á Jehová, porque es bueno; porque su misericordia es eterna.
1 Crónicas 16:11|Buscad á Jehová y su fortaleza; buscad su rostro continuamente.
1 Crónicas 22:9|He aquí, un hijo te nacerá, el cual será varón de reposo, porque yo le daré quietud de todos sus enemigos en derredor; por tanto su nombre será Salomón; y yo daré paz y reposo sobre Israel en sus días:
1 Crónicas 28:9|Y tú, Salomón, hijo mío, conoce al Dios de tu padre, y sírvele con corazón perfecto, y con ánimo voluntario; porque Jehová escudriña los corazones de todos, y entiende toda imaginación de los pensamientos. Si tú le buscares, lo hallarás; mas si lo dejares, él te desechará para siempre.
1 Crónicas 29:28|Y murió en buena vejez, lleno de días, de riquezas, y de gloria: y reinó en su lugar Salomón su hijo.
2 Crónicas 1:10|Dame ahora sabiduría y ciencia, para salir y entrar delante de este pueblo: porque ¿quién podrá juzgar este tu pueblo tan grande?
2 Crónicas 5:13|Sonaban pues las trompetas, y cantaban con la voz todos á una, para alabar y confesar á Jehová: y cuando alzaban la voz con trompetas y címbalos é instrumentos de música, cuando alababan á Jehová, diciendo: Porque es bueno, porque su misericordia es para siempre: la casa se llenó entonces de una nube, la casa de Jehová.
2 Crónicas 10:8|Mas él, dejando el consejo que le dieron los viejos, tomó consejo con los mancebos que se habían criado con él, y que delante de él asistían;
2 Crónicas 18:7|Y el rey de Israel respondió á Josaphat: Aun hay aquí un hombre por el cual podemos preguntar á Jehová: mas yo le aborrezco, porque nunca me profetiza cosa buena, sino siempre mal. Este es Michêas, hijo de Imla. Y respondió Josaphat: No hable así el rey.
2 Crónicas 23:11|Entonces sacaron al hijo del rey, y pusiéronle la corona y el testimonio, é hiciéronle rey; y Joiada y sus hijos le ungieron, diciendo luego: ¡Viva el rey!
2 Crónicas 33:12|Mas luego que fué puesto en angustias, oró ante Jehová su Dios, humillado grandemente en la presencia del Dios de sus padres.
2 Crónicas 15:7|Esforzaos empero vosotros, y no desfallezcan vuestras manos; que salario hay para vuestra obra.
Esdras 3:10|Y cuando los albañiles del templo de Jehová echaban los cimientos, pusieron á los sacerdotes vestidos de sus ropas, con trompetas, y á Levitas hijos de Asaph con címbalos, para que alabasen á Jehová, según ordenanza de David rey de Israel.
Esdras 4:24|Cesó entonces la obra de la casa de Dios, la cual estaba en Jerusalem: y cesó hasta el año segundo del reinado de Darío rey de Persia.
Esdras 6:22|Y celebraron la solemnidad de los panes ázimos siete días con regocijo, por cuanto Jehová los había alegrado, y convertido el corazón del rey de Asiria á ellos, para esforzar sus manos en la obra de la casa de Dios, del Dios de Israel.
Esdras 7:12|Artajerjes, rey de los reyes, á Esdras sacerdote, escriba perfecto de la ley del Dios del cielo: Salud, etc.
Esdras 8:15|Y juntélos junto al río que viene á Ahava, y reposamos allí tres días: y habiendo buscado entre el pueblo y entre los sacerdotes, no hallé allí de los hijos de Leví.
Esdras 8:22|Porque tuve vergüenza de pedir al rey tropa y gente de á caballo que nos defendiesen del enemigo en el camino: porque habíamos hablado al rey, diciendo: La mano de nuestro Dios es para bien sobre todos los que le buscan; mas su fortaleza y su furor sobre todos los que le dejan.
Esdras 1:2|Así ha dicho Ciro rey de Persia: Jehová Dios de los cielos me ha dado todos los reinos de la tierra, y me ha mandado que le edifique casa en Jerusalem, que está en Judá.
Nehemías 1:1|Palabras de Nehemías, hijo de Hachâlías. Y acaeció en el mes de Chisleu, en el año veinte, estando yo en Susán, capital del reino,
Nehemías 2:12|Levantéme de noche, yo y unos pocos varones conmigo, y no declaré á hombre alguno lo que Dios había puesto en mi corazón que hiciese en Jerusalem; ni había bestia conmigo, excepto la cabalgadura en que cabalgaba.
Nehemías 2:18|Entonces les declaré cómo la mano de mi Dios era buena sobre mí, y asimismo las palabras del rey, que me había dicho. Y dijeron: Levantémonos, y edifiquemos. Así esforzaron sus manos para bien.
Nehemías 3:3|Y los hijos de Senaa edificaron la puerta del Pescado: ellos la enmaderaron, y levantaron sus puertas, con sus cerraduras y sus cerrojos.
Nehemías 8:1|Y juntóse todo el pueblo como un solo hombre en la plaza que está delante de la puerta de las Aguas, y dijeron á Esdras el escriba, que trajese el libro de la ley de Moisés, la cual mandó Jehová á Israel.
Nehemías 8:17|Y toda la congregación que volvió de la cautividad hicieron cabañas, y en cabañas habitaron; porque desde los días de Josué hijo de Nun hasta aquel día, no habían hecho así los hijos de Israel. Y hubo alegría muy grande.
Nehemías 8:4|Y Esdras el escriba estaba sobre un púlpito de madera, que habían hecho para ello; y junto á él estaban Mathithías, y Sema, y Anías, y Urías, é Hilcías, y Maasías, á su mano derecha; y á su mano izquierda, Pedaía, Misael, y Malchîas, y Hasum, y Hasbedana, Zachârías, y Mesullam.
Ester 2:21-22|En aquellos días, estando Mardochêo sentado á la puerta del rey, enojáronse Bigthán y Teres, dos eunucos del rey, de la guardia de la puerta, y procuraban poner mano en el rey Assuero. Mas entendido que fué esto por Mardochêo, él lo denunció á la reina Esther, y Esther lo dijo al rey en nombre de Mardochêo.
Ester 3:7|En el mes primero, que es el mes de Nisán, en el año duodécimo del rey Assuero, fué echada Pur, esto es, la suerte, delante de Amán, de día en día y de mes en mes; y salió el mes duodécimo, que es el mes de Adar.
Ester 3:2|Y todos los siervos del rey que estaban á la puerta del rey, se arrodillaban é inclinaban á Amán, porque así se lo había mandado el rey; pero Mardochêo, ni se arrodillaba ni se humillaba.
Ester 5:4|Y Esther dijo: Si al rey place, venga hoy el rey con Amán al banquete que le he hecho.
Ester 7:3|Entonces la reina Esther respondió y dijo: Oh rey, si he hallado gracia en tus ojos, y si al rey place, séame dada mi vida por mi petición, y mi pueblo por mi demanda.
Ester 9:22|Como días en que los Judíos tuvieron reposo de sus enemigos, y el mes que se les tornó de tristeza en alegría, y de luto en día bueno; que los hiciesen días de banquete y de gozo, y de enviar porciones cada uno á su vecino, y dádivas á los pobres.
Ester 10:3|Porque Mardochêo Judío fué segundo después del rey Assuero, y grande entre los Judíos, y acepto á la multitud de sus hermanos, procurando el bien de su pueblo, y hablando paz para toda su simiente.
Rut 2:12|Jehová galardone tu obra, y tu remuneración sea llena por Jehová Dios de Israel, que has venido para cubrirte debajo de sus alas.
Rut 2:17|Y espigó en el campo hasta la tarde, y desgranó lo que había cogido, y fué como un epha de cebada.
Rut 3:11|Ahora pues, no temas, hija mía: yo haré contigo lo que tú dijeres, pues que toda la puerta de mi pueblo sabe que eres mujer virtuosa.
Rut 4:1|Y Booz subió á la puerta y sentóse allí: y he aquí pasaba aquel pariente del cual había Booz hablado, y díjole: Eh, fulano, ven acá y siéntate. Y él vino, y sentóse.
Rut 4:11|Y dijeron todos los del pueblo que estaban á la puerta con los ancianos: Testigos somos. Jehová haga á la mujer que entra en tu casa como á Rachêl y á Lea, las cuales dos edificaron la casa de Israel; y tú seas ilustre en Ephrata, y tengas nombradía en Beth-lehem;
Josué 1:2|Mi siervo Moisés es muerto: levántate pues ahora, y pasa este Jordán, tú y todo este pueblo, á la tierra que yo les doy á los hijos de Israel.
Josué 1:8|El libro de aquesta ley nunca se apartará de tu boca: antes de día y de noche meditarás en él, para que guardes y hagas conforme á todo lo que en él está escrito: porque entonces harás prosperar tu camino, y todo te saldrá bien.
Josué 2:6|Mas ella los había hecho subir al terrado, y habíalos escondido entre tascos de lino que en aquel terrado tenía puestos.
Josué 5:15|Y el Príncipe del ejército de Jehová respondió á Josué: Quita tus zapatos de tus pies; porque el lugar donde estás es santo. Y Josué lo hizo así.
Josué 9:21|Y los príncipes les dijeron: Vivan; mas sean leñadores y aguadores para toda la congregación, como los príncipes les han dicho.
Josué 14:7|Yo era de edad de cuarenta años, cuando Moisés siervo de Jehová me envió de Cades-barnea á reconocer la tierra; y yo le referí el negocio como lo tenía en mi corazón:
Jueces 3:31|Después de éste fué Samgar hijo de Anat, el cual hirió seiscientos hombres de los Filisteos con una aguijada de bueyes; y él también salvó á Israel.
Jueces 7:5|Entonces llevó el pueblo á las aguas: y Jehová dijo á Gedeón: Cualquiera que lamiere las aguas con su lengua como lame el perro, aquél pondrás aparte; asimismo cualquiera que se doblare sobre sus rodillas para beber.
Jueces 8:23|Mas Gedeón respondió: No seré señor sobre vosotros, ni mi hijo os señoreará: Jehová será vuestro Señor.
Jueces 13:5|Porque tú te harás embarazada, y parirás un hijo: y no subirá navaja sobre su cabeza, porque aquel niño será Nazareo á Dios desde el vientre, y él comenzará á salvar á Israel de mano de los Filisteos.
Jueces 14:8|Y volviendo después de algunos días para tomarla, apartóse para ver el cuerpo muerto del león, y he aquí en el cuerpo del león un enjambre de abejas, y un panal de miel.
Jueces 15:4|Y fué Samsón y cogió trescientas zorras, y tomando teas, y trabando aquéllas por las colas, puso entre cada dos colas una tea.
Jueces 2:16|Mas Jehová suscitó jueces que los librasen de mano de los que los despojaban.
1 Samuel 1:2|Y tenía él dos mujeres; el nombre de la una era Anna, y el nombre de la otra Peninna. Y Peninna tenía hijos, mas Anna no los tenía.
1 Samuel 1:13|Mas Anna hablaba en su corazón, y solamente se movían sus labios, y su voz no se oía; y túvola Eli por borracha.
1 Samuel 2:19|Y hacíale su madre una túnica pequeña, y traíasela cada año, cuando subía con su marido á ofrecer el sacrificio acostumbrado.
1 Samuel 15:8-9|Y tomó vivo á Agag rey de Amalec, mas á todo el pueblo mató á filo de espada. Y Saúl y el pueblo perdonaron á Agag, y á lo mejor de las ovejas, y al ganado mayor, á los gruesos y á los carneros, y á todo lo bueno: que no lo quisieron destruir: mas todo lo que era vil y flaco destruyeron.
1 Samuel 17:45|Entonces dijo David al Filisteo: Tú vienes á mí con espada y lanza y escudo; mas yo vengo á ti en el nombre de Jehová de los ejércitos, el Dios de los escuadrones de Israel, que tú has provocado.
1 Samuel 17:39|Y ciñó David su espada sobre sus vestidos, y probó á andar, porque nunca había probado. Y dijo David á Saúl: Yo no puedo andar con esto, porque nunca lo practiqué. Y echando de sí David aquellas cosas,
1 Samuel 21:6|Así el sacerdote le dió el pan sagrado, porque allí no había otro pan que los panes de la proposición, los cuales habían sido quitados de delante de Jehová, para que se pusiesen panes calientes el día que los otros fueron quitados.
1 Samuel 20:20|Y yo tiraré tres saetas hacia aquel lado, como ejercitándome al blanco.
2 Samuel 2:3-4|Y llevó también David consigo los hombres que con él habían estado, cada uno con su familia; los cuales moraron en las ciudades de Hebrón. Y vinieron los varones de Judá, y ungieron allí á David por rey sobre la casa de Judá. Y dieron aviso á David, diciendo: Los de Jabes de Galaad son los que sepultaron á Saúl.
2 Samuel 9:7|Y díjole David: No tengas temor, porque yo á la verdad haré contigo misericordia por amor de Jonathán tu padre, y te haré volver todas las tierras de Saúl tu padre; y tú comerás siempre pan á mi mesa.
2 Samuel 12:25|Que envió por mano de Nathán profeta, y llamó su nombre Jedidiah, á causa de Jehová.
2 Samuel 15:12|También envió Absalom por Achitophel Gilonita, del consejo de David, á Gilo su ciudad, mientras hacía sus sacrificios. Y la conjuración vino á ser grande, pues se iba aumentando el pueblo con Absalom.
2 Samuel 24:11|Y por la mañana, cuando David se hubo levantado, fué palabra de Jehová á Gad profeta, vidente de David, diciendo:
2 Samuel 6:14|Y David saltaba con toda su fuerza delante de Jehová; y tenía vestido David un ephod de lino.
2 Samuel 6:11|Y estuvo el arca de Jehová en casa de Obed-edom Getheo tres meses: y bendijo Jehová á Obed-edom y á toda su casa.
1 Reyes 3:16|En aquella sazón vinieron dos mujeres rameras al rey, y presentáronse delante de él.
1 Reyes 3:9|Da pues á tu siervo corazón dócil para juzgar á tu pueblo, para discernir entre lo bueno y lo malo: porque ¿quién podrá gobernar este tu pueblo tan grande?
1 Reyes 11:30|Y trabando Ahías de la capa nueva que tenía sobre sí, rompióla en doce pedazos,
1 Reyes 12:11|Ahora pues, mi padre os cargó de pesado yugo, mas yo añadiré á vuestro yugo; mi padre os hirió con azotes, mas yo os heriré con escorpiones.
1 Reyes 17:3|Apártate de aquí, y vuélvete al oriente, y escóndete en el arroyo de Cherith, que está delante del Jordán;
1 Reyes 17:22|Y Jehová oyó la voz de Elías, y el alma del niño volvió á sus entrañas, y revivió.
1 Reyes 18:44|Y á la séptima vez dijo: Yo veo una pequeña nube como la palma de la mano de un hombre, que sube de la mar. Y él dijo: Ve, y di á Achâb: Unce y desciende, porque la lluvia no te ataje.
1 Reyes 19:6|Entonces él miró, y he aquí á su cabecera una torta cocida sobre las ascuas, y un vaso de agua: y comió y bebió, y volvióse á dormir.
1 Reyes 7:21|Estas columnas erigió en el pórtico del templo: y cuando hubo alzado la columna de la mano derecha, púsole por nombre Jachîn: y alzando la columna de la mano izquierda, llamó su nombre Boaz.
2 Reyes 5:2|Y de Siria habían salido cuadrillas, y habían llevado cautiva de la tierra de Israel una muchacha; la cual sirviendo á la mujer de Naamán,
2 Reyes 7:3|Y había cuatro hombres leprosos á la entrada de la puerta, los cuales dijeron el uno al otro: ¿Para qué nos estamos aquí hasta que muramos?
2 Reyes 18:4|El quitó los altos, y quebró las imágenes, y taló los bosques, é hizo pedazos la serpiente de bronce que había hecho Moisés, porque hasta entonces le quemaban perfumes los hijos de Israel; y llamóle por nombre Nehustán.
2 Reyes 20:11|Entonces el profeta Isaías clamó á Jehová; é hizo volver la sombra por los grados que había descendido en el reloj de Achâz, diez grados atrás.
2 Reyes 2:14|Y tomando el manto de Elías que se le había caído, hirió las aguas, y dijo: ¿Dónde está Jehová, el Dios de Elías? Y así que hubo del mismo modo herido las aguas, apartáronse á uno y á otro lado, y pasó Eliseo.
2 Reyes 6:16|Y él le dijo: No hayas miedo: porque más son los que están con nosotros que los que están con ellos.
2 Reyes 4:42|Vino entonces un hombre de Baal-salisa, el cual trajo al varón de Dios panes de primicias, veinte panes de cebada, y trigo nuevo en su espiga. Y él dijo: Da á la gente para que coman.
Génesis 1:5|Y llamó Dios á la luz Día, y á las tinieblas llamó Noche: y fué la tarde y la mañana un día.
Génesis 2:15|Tomó, pues, Jehová Dios al hombre, y le puso en el huerto de Edén, para que lo labrara y lo guardase.
Génesis 4:25|Y conoció de nuevo Adam á su mujer, la cual parió un hijo, y llamó su nombre Seth: Porque Dios (dijo ella) me ha sustituído otra simiente en lugar de Abel, á quien mató Caín.
Génesis 7:16|Y los que vinieron, macho y hembra de toda carne vinieron, como le había mandado Dios: y Jehová le cerró la puerta.
Génesis 13:11|Entonces Lot escogió para sí toda la llanura del Jordán: y partióse Lot de Oriente, y apartáronse el uno del otro.
Génesis 16:1|Y Sarai, mujer de Abram, no le paría: y ella tenía una sierva egipcia, que se llamaba Agar.
Génesis 17:12|Y de edad de ocho días será circuncidado todo varón entre vosotros por vuestras generaciones: el nacido en casa, y el comprado á dinero de cualquier extranjero, que no fuere de tu simiente.
Génesis 28:18|Y levantóse Jacob de mañana, y tomó la piedra que había puesto de cabecera, y alzóla por título, y derramó aceite encima de ella.
Génesis 33:4|Y Esaú corrió á su encuentro, y abrazóle, y echóse sobre su cuello, y le besó; y lloraron.
Génesis 37:22|Y díjoles Rubén: No derraméis sangre; echadlo en esta cisterna que está en el desierto, y no pongáis mano en él; por librarlo así de sus manos, para hacerlo volver á su padre.
Génesis 45:2|Entonces se dió á llorar á voz en grito; y oyeron los Egipcios, y oyó también la casa de Faraón.
Génesis 48:5|Y ahora tus dos hijos Ephraim y Manasés, que te nacieron en la tierra de Egipto, antes que viniese á ti á la tierra de Egipto, míos son; como Rubén y Simeón, serán míos:
Éxodo 1:15|Y habló el rey de Egipto á las parteras de las Hebreas, una de las cuales se llamaba Siphra, y otra Phúa, y díjoles:
Éxodo 2:21|Y Moisés acordó en morar con aquel varón; y él dió á Moisés á su hija Séphora:
Éxodo 3:8|Y he descendido para librarlos de mano de los Egipcios, y sacarlos de aquella tierra á una tierra buena y ancha, á tierra que fluye leche y miel, á los lugares del Cananeo, del Hetheo, del Amorrheo, del Pherezeo, del Heveo, y del Jebuseo.
Éxodo 8:6|Entonces Aarón extendió su mano sobre las aguas de Egipto, y subieron ranas que cubrieron la tierra de Egipto.
Éxodo 14:21|Y extendió Moisés su mano sobre la mar, é hizo Jehová que la mar se retirase por recio viento oriental toda aquella noche; y tornó la mar en seco, y las aguas quedaron divididas.
Éxodo 16:13|Y venida la tarde subieron codornices que cubrieron el real; y á la mañana descendió rocío en derredor del real.
Éxodo 19:4|Vosotros visteis lo que hice á los Egipcios, y cómo os tomé sobre alas de águilas, y os he traído á mí.
Éxodo 25:17|Y harás una cubierta de oro fino, cuya longitud será de dos codos y medio, y su anchura de codo y medio.
Éxodo 33:11|Y hablaba Jehová á Moisés cara á cara, como habla cualquiera á su compañero. Y volvíase al campo; mas el joven Josué, su criado, hijo de Nun, nunca se apartaba de en medio del tabernáculo.
Levítico 19:34|Como á un natural de vosotros tendréis al extranjero que peregrinare entre vosotros; y ámalo como á ti mismo; porque peregrinos fuisteis en la tierra de Egipto: Yo Jehová vuestro Dios.
Levítico 19:2|Habla á toda la congregación de los hijos de Israel, y diles: Santos seréis, porque santo soy yo Jehová vuestro Dios.
Levítico 26:12|Y andaré entre vosotros, y yo seré vuestro Dios, y vosotros seréis mi pueblo.
Levítico 8:12|Y derramó del aceite de la unción sobre la cabeza de Aarón, y ungiólo para santificarlo.
Levítico 16:8|Y echará suertes Aarón sobre los dos machos de cabrío; la una suerte por Jehová, y la otra suerte por Azazel.
Números 10:2|Hazte dos trompetas de plata; de obra de martillo las harás, las cuales te servirán para convocar la congregación, y para hacer mover el campo.
Números 11:16|Entonces Jehová dijo á Moisés: Júntame setenta varones de los ancianos de Israel, que tú sabes que son ancianos del pueblo y sus principales; y tráelos á la puerta del tabernáculo del testimonio, y esperen allí contigo.
Números 13:30|Entonces Caleb hizo callar el pueblo delante de Moisés, y dijo: Subamos luego, y poseámosla; que más podremos que ella.
Números 20:1|Y llegaron los hijos de Israel, toda la congregación, al desierto de Zin, en el mes primero, y asentó el pueblo en Cades; y allí murió María, y fué allí sepultada.
Números 21:23|Mas Sehón no dejó pasar á Israel por su término: antes juntó Sehón todo su pueblo, y salió contra Israel en el desierto: y vino á Jahaz, y peleó contra Israel.
Números 22:5|Por tanto envió mensajeros á Balaam hijo de Beor, á Pethor, que está junto al río en la tierra de los hijos de su pueblo, para que lo llamasen, diciendo: Un pueblo ha salido de Egipto, y he aquí cubre la haz de la tierra, y habita delante de mí:
Números 27:4|¿Por qué será quitado el nombre de nuestro padre de entre su familia, por no haber tenido hijo? Danos heredad entre los hermanos de nuestro padre.
Deuteronomio 4:2|No añadiréis á la palabra que yo os mando, ni disminuiréis de ella, para que guardéis los mandamientos de Jehová vuestro Dios que yo os ordeno.
Deuteronomio 7:7|No por ser vosotros más que todos los pueblos os ha querido Jehová, y os ha escogido; porque vosotros erais los más pocos de todos los pueblos:
Deuteronomio 8:4|Tu vestido nunca se envejeció sobre ti, ni el pie se te ha hinchado por estos cuarenta años.
Deuteronomio 10:12|Ahora pues, Israel, ¿qué pide Jehová tu Dios de ti, sino que temas á Jehová tu Dios, que andes en todos sus caminos, y que lo ames, y sirvas á Jehová tu Dios con todo tu corazón, y con toda tu alma;
Deuteronomio 28:3|Bendito serás tú en la ciudad, y bendito tú en el campo.
Deuteronomio 32:4|El es la Roca, cuya obra es perfecta, porque todos sus caminos son rectitud: Dios de verdad, y ninguna iniquidad en él: es justo y recto.
Deuteronomio 33:27|El eterno Dios es tu refugio, y acá abajo los brazos eternos; él echará de delante de ti al enemigo, y dirá: Destruye.
Job 1:7|Y dijo Jehová á Satán: ¿De dónde vienes? Y respondiendo Satán á Jehová, dijo: De rodear la tierra, y de andar por ella.
Job 1:5|Y acontecía que, habiendo pasado en turno los días del convite, Job enviaba y santificábalos, y levantábase de mañana y ofrecía holocaustos conforme al número de todos ellos. Porque decía Job: Quizá habrán pecado mis hijos, y habrán blasfemado á Dios en sus corazones. De esta manera hacía todos los días.
Job 2:8|Y tomaba una teja para rascarse con ella, y estaba sentado en medio de ceniza.
Job 23:10|Mas él conoció mi camino: probaráme, y saldré como oro.
Job 38:7|Cuando las estrellas todas del alba alababan, y se regocijaban todos los hijos de Dios?
Job 38:11|Y dije: Hasta aquí vendrás, y no pasarás adelante, y ahí parará la hinchazón de tus ondas?
Job 41:1|¿Sacarás tú al leviathán con el anzuelo, ó con la cuerda que le echares en su lengua?
Cantares 2:4|Llevóme á la cámara del vino, y su bandera sobre mí fué amor.
Cantares 2:8|¡La voz de mi amado! He aquí él viene saltando sobre los montes, brincando sobre los collados.
Cantares 2:16|Mi amado es mío, y yo suya; él apacienta entre lirios.
Eclesiastés 3:7|Tiempo de romper, y tiempo de coser; tiempo de callar, y tiempo de hablar;
Eclesiastés 3:8|Tiempo de amar, y tiempo de aborrecer; tiempo de guerra, y tiempo de paz.
Eclesiastés 9:4|Aun hay esperanza para todo aquél que está entre los vivos; porque mejor es perro vivo que león muerto.
Eclesiastés 12:11|Las palabras de los sabios son como aguijones; y como clavos hincados, las de los maestros de las congregaciones, dadas por un Pastor.
Salmos 2:4|El que mora en los cielos se reirá; el Señor se burlará de ellos.
Salmos 3:5|Yo me acosté, y dormí, y desperté; porque Jehová me sostuvo.
Salmos 4:8|En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado.
Salmos 40:1|Resignadamente esperé á Jehová, é inclinóse á mí, y oyó mi clamor.
Salmos 63:1|Dios, Dios mío eres tú: levantaréme á ti de mañana: mi alma tiene sed de ti, mi carne te desea, en tierra de sequedad y transida sin aguas;
Salmos 20:7|Estos confían en carros, y aquéllos en caballos: mas nosotros del nombre de Jehová nuestro Dios tendremos memoria.
Salmos 95:6|Venid, adoremos y postrémonos; arrodillémonos delante de Jehová nuestro hacedor.
Salmos 36:9|Porque contigo está el manantial de la vida: en tu luz veremos la luz.
Proverbios 3:9|Honra á Jehová de tu sustancia, y de las primicias de todos tus frutos;
Proverbios 10:12|El odio despierta rencillas: mas la caridad cubrirá todas las faltas.
Proverbios 11:2|Cuando viene la soberbia, viene también la deshonra: mas con los humildes es la sabiduría.
Proverbios 25:11|Manzana de oro con figuras de plata es la palabra dicha como conviene.
Proverbios 28:1|Huye el impío sin que nadie lo persiga: mas el justo está confiado como un leoncillo.
Proverbios 14:1|La mujer sabia edifica su casa: mas la necia con sus manos la derriba.
Mateo 1:18|Y el nacimiento de Jesucristo fué así: Que siendo María su madre desposada con José, antes que se juntasen, se halló haber concebido del Espíritu Santo.
Mateo 2:4|Y convocados todos los príncipes de los sacerdotes, y los escribas del pueblo, les preguntó dónde había de nacer el Cristo.
Mateo 2:9|Y ellos, habiendo oído al rey, se fueron: y he aquí la estrella que habían visto en el oriente, iba delante de ellos, hasta que llegando, se puso sobre donde estaba el niño.
Mateo 2:12|Y siendo avisados por revelación en sueños que no volviesen á Herodes, se volvieron á su tierra por otro camino.
Mateo 25:15|Y á éste dió cinco talentos, y al otro dos, y al otro uno: á cada uno conforme á su facultad; y luego se partió lejos.
Mateo 14:30|Mas viendo el viento fuerte, tuvo miedo; y comenzándose á hundir, dió voces, diciendo: Señor, sálvame.
Mateo 21:13|Y les dice: Escrito está: Mi casa, casa de oración será llamada; mas vosotros cueva de ladrones la habéis hecho.
Marcos 1:35|Y levantándose muy de mañana, aun muy de noche, salió y se fué á un lugar desierto, y allí oraba.
Marcos 3:1|Y otra vez entró en la sinagoga; y había allí un hombre que tenía una mano seca.
Marcos 4:31|Es como el grano de mostaza, que, cuando se siembra en tierra, es la más pequeña de todas las simientes que hay en la tierra;
Marcos 9:35|Entonces sentándose, llamó á los doce, y les dice: Si alguno quiere ser el primero, será el postrero de todos, y el servidor de todos.
Marcos 11:7|Y trajeron el pollino á Jesús, y echaron sobre él sus vestidos, y se sentó sobre él.
Marcos 14:72|Y el gallo cantó la segunda vez: y Pedro se acordó de las palabras que Jesús le había dicho: Antes que el gallo cante dos veces, me negarás tres veces. Y pensando en esto, lloraba.
Marcos 12:31|Y el segundo es semejante á él: Amarás á tu prójimo como á ti mismo. No hay otro mandamiento mayor que éstos.
Marcos 8:24|Y él mirando, dijo: Veo los hombres, pues veo que andan como árboles.
Lucas 2:1|Y aconteció en aquellos días que salió edicto de parte de Augusto César, que toda la tierra fuese empadronada.
Lucas 2:10|Mas el ángel les dijo: No temáis; porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo:
Lucas 2:12|Y esto os será por señal: hallaréis al niño envuelto en pañales, echado en un pesebre.
Lucas 2:19|Mas María guardaba todas estas cosas, confiriéndolas en su corazón.
Lucas 1:20|Y he aquí estarás mudo y no podrás hablar, hasta el día que esto sea hecho, por cuanto no creíste á mis palabras, las cuales se cumplirán á su tiempo.
Lucas 1:39-40|En aquellos días levantándose María, fué á la montaña con priesa, á una ciudad de Judá; Y entró en casa de Zacarías, y saludó á Elisabet.
Lucas 2:36|Estaba también allí Ana, profetisa, hija de Phanuel, de la tribu de Aser; la cual había venido en grande edad, y había vivido con su marido siete años desde su virginidad;
Lucas 4:17|Y fuéle dado el libro del profeta Isaías; y como abrió el libro, halló el lugar donde estaba escrito:
Lucas 5:27|Y después de estas cosas salió, y vió á un publicano llamado Leví, sentado al banco de los públicos tributos, y le dijo: Sígueme.
Lucas 17:6|Entonces el Señor dijo: Si tuvieseis fe como un grano de mostaza, diréis á este sicómoro: Desarráigate, y plántate en el mar; y os obedecerá.
Lucas 23:45|Y el sol se obscureció: y el velo del templo se rompió por medio.
Lucas 24:30|Y aconteció, que estando sentado con ellos á la mesa, tomando el pan, bendijo, y partió, y dióles.
Juan 1:41|Este halló primero á su hermano Simón, y díjole: Hemos hallado al Mesías (que declarado es, el Cristo).
Juan 4:18|Porque cinco maridos has tenido: y el que ahora tienes no es tu marido; esto has dicho con verdad.
Juan 14:15|Si me amáis, guardad mis mandamientos;
Juan 18:40|Entonces todos dieron voces otra vez, diciendo: No á éste, sino á Barrabás. Y Barrabás era ladrón.
Juan 19:26|Y como vió Jesús á la madre, y al discípulo que él amaba, que estaba presente, dice á su madre: Mujer, he ahí tu hijo.
Hechos 1:13|Y entrados, subieron al aposento alto, donde moraban Pedro y Jacobo, y Juan y Andrés, Felipe y Tomás, Bartolomé y Mateo, Jacobo hijo de Alfeo, y Simón Zelotes, y Judas hermano de Jacobo.
Hechos 1:3|A los cuales, después de haber padecido, se presentó vivo con muchas pruebas indubitables, apareciéndoles por cuarenta días, y hablándoles del reino de Dios.
Hechos 4:12|Y en ningún otro hay salud; porque no hay otro nombre debajo del cielo, dado á los hombres, en que podamos ser salvos.
Hechos 6:2|Así que, los doce convocaron la multitud de los discípulos, y dijeron: No es justo que nosotros dejemos la palabra de Dios, y sirvamos á las mesas.
Hechos 7:58|Y echándolo fuera de la ciudad, le apedreaban: y los testigos pusieron sus vestidos á los pies de un mancebo que se llamaba Saulo.
Hechos 12:5|Así que, Pedro era guardado en la cárcel; y la iglesia hacía sin cesar oración á Dios por él.
Hechos 13:8|Mas les resistía Elimas el encantador (que así se interpreta su nombre), procurando apartar de la fe al procónsul.
Hechos 16:1-3|Después llegó á Derbe, y á Listra: y he aquí, estaba allí un discípulo llamado Timoteo, hijo de una mujer Judía fiel, mas de padre Griego. De éste daban buen testimonio los hermanos que estaban en Listra y en Iconio. Este quiso Pablo que fuese con él; y tomándole, le circuncidó por causa de los Judíos que estaban en aquellos lugares; porque todos sabían que su padre era Griego.
Hechos 25:11|Porque si alguna injuria, ó cosa alguna digna de muerte he hecho, no rehuso morir; mas si nada hay de las cosas de que éstos me acusan, nadie puede darme á ellos. A César apelo.
Hechos 27:14|Mas no mucho después dió en ella un viento repentino, que se llama Euroclidón.
Génesis 25:26|Y después salió su hermano, trabada su mano al calcañar de Esaú: y fué llamado su nombre Jacob. Y era Isaac de edad de sesenta años cuando ella los parió.
Génesis 25:27|Y crecieron los niños, y Esaú fué diestro en la caza, hombre del campo: Jacob empero era varón quieto, que habitaba en tiendas.
Génesis 25:28|Y amó Isaac á Esaú, porque comía de su caza; mas Rebeca amaba á Jacob.
Génesis 25:21|Y oró Isaac á Jehová por su mujer, que era estéril; y aceptólo Jehová, y concibió Rebeca su mujer.
Génesis 25:20|Y era Isaac de cuarenta años cuando tomó por mujer á Rebeca, hija de Bethuel Arameo de Padan-aram, hermana de Labán Arameo.
Génesis 27:16|E hízole vestir sobre sus manos, y sobre la cerviz donde no tenía vello, las pieles de los cabritos de las cabras;
Génesis 27:22|Y llegóse Jacob á su padre Isaac; y él le palpó, y dijo: La voz es la voz de Jacob, mas las manos, las manos de Esaú.
Génesis 27:43|Ahora pues, hijo mío, obedece á mi voz; levántate, y húyete á Labán mi hermano, á Harán;
Génesis 28:19|Y llamó el nombre de aquel lugar Beth-el, bien que Luz era el nombre de la ciudad primero.
Génesis 28:22|Y esta piedra que he puesto por título, será casa de Dios: y de todo lo que me dieres, el diezmo lo he de apartar para ti.
Génesis 29:10|Y sucedió que, como Jacob vió á Rachêl, hija de Labán hermano de su madre, y á las ovejas de Labán el hermano de su madre, llegóse Jacob, y removió la piedra de sobre la boca del pozo, y abrevó el ganado de Labán hermano de su madre.
Génesis 29:17|Y los ojos de Lea eran tiernos, pero Rachêl era de lindo semblante y de hermoso parecer.
Génesis 31:19|Y Labán había ido á trasquilar sus ovejas: y Rachêl hurtó los ídolos de su padre.
Génesis 31:34|Y tomó Rachêl los ídolos, y púsolos en una albarda de un camello, y sentóse sobre ellos: y tentó Labán toda la tienda, y no los halló.
Génesis 32:25|Y como vió que no podía con él, tocó en el sitio del encaje de su muslo, y descoyuntóse el muslo de Jacob mientras con él luchaba.
Génesis 35:19|Así murió Rachêl, y fué sepultada en el camino de Ephrata, la cual es Beth-lehem.
Génesis 16:13|Entonces llamó el nombre de Jehová que con ella hablaba: Tú eres el Dios de la vista; porque dijo: ¿No he visto también aquí al que me ve?
Génesis 22:14|Y llamó Abraham el nombre de aquel lugar, Jehová proveerá. Por tanto se dice hoy: En el monte de Jehová será provisto.
Génesis 17:15|Dijo también Dios á Abraham: A Sarai tu mujer no la llamarás Sarai, mas Sara será su nombre.
Génesis 17:11|Circuncidaréis, pues, la carne de vuestro prepucio, y será por señal del pacto entre mí y vosotros.
Génesis 18:32|Y volvió á decir: No se enoje ahora mi Señor, si hablare solamente una vez: quizá se hallarán allí diez. No la destruiré, respondió, por amor de los diez.
Génesis 12:4|Y fuése Abram, como Jehová le dijo; y fué con él Lot: y era Abram de edad de setenta y cinco años cuando salió de Harán.
Génesis 17:1|Y siendo Abram de edad de noventa y nueve años, aparecióle Jehová, y le dijo: Yo soy el Dios Todopoderoso; anda delante de mí, y sé perfecto.
Génesis 16:16|Y era Abram de edad de ochenta y seis años, cuando parió Agar á Ismael.
Génesis 24:2|Y dijo Abraham á un criado suyo, el más viejo de su casa, que era el que gobernaba en todo lo que tenía: Pon ahora tu mano debajo de mi muslo,
Génesis 24:14|Sea, pues, que la moza á quien yo dijere: Baja tu cántaro, te ruego, para que yo beba; y ella respondiere: Bebe, y también daré de beber á tus camellos: que sea ésta la que tú has destinado para tu siervo Isaac; y en esto conoceré que habrás hecho misericordia con mi señor.
Génesis 24:65|Porque había preguntado al criado: ¿Quién es este varón que viene por el campo hacia nosotros? Y el siervo había respondido: Este es mi señor. Ella entonces tomó el velo, y cubrióse.
Génesis 25:1|Y Abraham tomó otra mujer, cuyo nombre fué Cetura;
Génesis 25:7|Y estos fueron los días de vida que vivió Abraham: ciento setenta y cinco años.
Génesis 25:9|Y sepultáronlo Isaac é Ismael sus hijos en la cueva de Macpela, en la heredad de Ephrón, hijo de Zoar Hetheo, que está enfrente de Mamre;
Génesis 23:16|Entonces Abraham se convino con Ephrón, y pesó Abraham á Ephrón el dinero que dijo, oyéndolo los hijos de Heth, cuatrocientos siclos de plata, de buena ley entre mercaderes.
Génesis 12:10|Y hubo hambre en la tierra, y descendió Abram á Egipto para peregrinar allá; porque era grande el hambre en la tierra.
Génesis 12:13|Ahora pues, di que eres mi hermana, para que yo haya bien por causa tuya, y viva mi alma por amor de ti.
Génesis 37:7|He aquí que atábamos manojos en medio del campo, y he aquí que mi manojo se levantaba, y estaba derecho, y que vuestros manojos estaban alrededor, y se inclinaban al mío.
Génesis 37:9|Y soñó aún otro sueño, y contólo á sus hermanos, diciendo: He aquí que he soñado otro sueño, y he aquí que el sol y la luna y once estrellas se inclinaban á mí.
Génesis 37:31|Entonces tomaron ellos la ropa de José, y degollaron un cabrito de las cabras, y tiñeron la ropa con la sangre;
Génesis 39:1|Y llevado José á Egipto, comprólo Potiphar, eunuco de Faraón, capitán de los de la guardia, varón Egipcio, de mano de los Ismaelitas que lo habían llevado allá.
Génesis 39:19-20|Y sucedió que como oyó su señor las palabras que su mujer le hablara, diciendo: Así me ha tratado tu siervo; encendióse su furor. Y tomó su señor á José, y púsole en la casa de la cárcel, donde estaban los presos del rey, y estuvo allí en la casa de la cárcel.
Génesis 40:17|Y en el canastillo más alto había de todas las viandas de Faraón, obra de panadero; y que las aves las comían del canastillo de sobre mi cabeza.
Génesis 41:1|Y aconteció que pasados dos años tuvo Faraón un sueño: Parecíale que estaba junto al río;
Génesis 41:51|Y llamó José el nombre del primogénito Manasés; porque Dios (dijo) me hizo olvidar todo mi trabajo, y toda la casa de mi padre.
Génesis 44:33|Ruégote por tanto que quede ahora tu siervo por el mozo por siervo de mi señor, y que el mozo vaya con sus hermanos.
1 Samuel 10:22|Preguntaron pues otra vez á Jehová, si había aún de venir allí aquel varón. Y respondió Jehová: He aquí que él está escondido entre el bagaje.
1 Samuel 9:1-2|Y había un varón de Benjamín, hombre valeroso, el cual se llamaba Cis, hijo de Abiel, hijo de Seor, hijo de Bechôra, hijo de Aphia, hijo de un hombre de Benjamín. Y tenía él un hijo que se llamaba Saúl, mancebo y hermoso, que entre los hijos de Israel no había otro más hermoso que él; del hombro arriba sobrepujaba á cualquiera del pueblo.
1 Samuel 9:21|Y Saúl respondió, y dijo: ¿No soy yo hijo de Benjamín, de las más pequeñas tribus de Israel? Y mi familia ¿no es la más pequeña de todas las familias de la tribu de Benjamín? ¿por qué pues me has dicho cosa semejante?
1 Samuel 13:9|Entonces dijo Saúl: Traedme holocausto y sacrificios pacíficos. Y ofreció el holocausto.
1 Samuel 14:1|Y un día aconteció, que Jonathán hijo de Saúl dijo á su criado que le traía las armas: Ven, y pasemos á la guarnición de los Filisteos, que está á aquel lado. Y no lo hizo saber á su padre.
1 Samuel 26:12|Llevóse pues David la lanza y la botija de agua de la cabecera de Saúl, y fuéronse; que no hubo nadie que viese, ni entendiese, ni velase, pues todos dormían: porque un profundo sueño enviado de Jehová había caído sobre ellos.
1 Samuel 17:57|Y cuando David volvía de matar al Filisteo, Abner lo tomó, y llevólo delante de Saúl, teniendo la cabeza del Filisteo en su mano.
1 Samuel 31:4|Entonces dijo Saúl á su escudero: Saca tu espada, y pásame con ella, porque no vengan estos incircuncisos, y me pasen, y me escarnezcan. Mas su escudero no quería, porque tenía gran temor. Entonces tomó Saúl la espada, y echóse sobre ella.
Ester 5:10|Mas refrenóse Amán, y vino á su casa, y envió, é hizo venir sus amigos, y á Zeres su mujer.
Hechos 9:43|Y aconteció que se quedó muchos días en Joppe en casa de un cierto Simón, curtidor.
Hechos 9:34|Y le dijo Pedro: Eneas, Jesucristo te sana; levántate, y hazte tu cama. Y luego se levantó.
Hechos 8:18|Y como vió Simón que por la imposición de las manos de los apóstoles se daba el Espíritu Santo, les ofreció dinero,
Hechos 8:20|Entonces Pedro le dijo: Tu dinero perezca contigo, que piensas que el don de Dios se gane por dinero.
Hechos 1:15|Y en aquellos días, Pedro, levantándose en medio de los hermanos, dijo (y era la compañía junta como de ciento y veinte en número):
Hechos 3:1|Pedro y Juan subían juntos al templo á la hora de oración, la de nona.
Hechos 13:12|Entonces el procónsul, viendo lo que había sido hecho, creyó, maravillado de la doctrina del Señor.
Hechos 13:13|Y partidos de Papho, Pablo y sus compañeros arribaron á Perge de Pamphylia: entonces Juan, apartándose de ellos, se volvió á Jerusalem.
Hechos 14:19|Entonces sobrevinieron unos Judíos de Antioquía y de Iconio, que persuadieron á la multitud, y habiendo apedreado á Pablo, le sacaron fuera de la ciudad, pensando que estaba muerto.
Hechos 15:39|Y hubo tal contención entre ellos, que se apartaron el uno del otro; y Bernabé tomando á Marcos, navegó á Cipro.
Hechos 16:25|Mas á media noche, orando Pablo y Silas, cantaban himnos á Dios: y los que estaban presos los oían.
Hechos 16:30|Y sacándolos fuera, les dice: Señores, ¿qué es menester que yo haga para ser salvo?
Hechos 16:18-19|Y esto hacía por muchos días; mas desagradando á Pablo, se volvió y dijo al espíritu: Te mando en el nombre de Jesucristo, que salgas de ella. Y salió en la misma hora. Y viendo sus amos que había salido la esperanza de su ganancia, prendieron á Pablo y á Silas, y los trajeron al foro, al magistrado;
Hechos 17:22|Estando pues Pablo en medio del Areópago, dijo: Varones Atenienses, en todo os veo como más supersticiosos;
Hechos 19:24|Porque un platero llamado Demetrio, el cual hacía de plata templecillos de Diana, daba á los artífices no poca ganancia;
Hechos 19:12|De tal manera que aun se llevaban sobre los enfermos los sudarios y los pañuelos de su cuerpo, y las enfermedades se iban de ellos, y los malos espíritus salían de ellos.
Hechos 21:10-11|Y parando nosotros allí por muchos días, descendió de Judea un profeta, llamado Agabo; Y venido á nosotros, tomó el cinto de Pablo, y atándose los pies y las manos, dijo: Esto dice el Espíritu Santo: Así atarán los Judíos en Jerusalem al varón cuyo es este cinto, y le entregarán en manos de los Gentiles.
Hechos 22:25|Y como le ataron con correas, Pablo dijo al centurión que estaba presente: ¿Os es lícito azotar á un hombre Romano sin ser condenado?
Hechos 23:16|Entonces un hijo de la hermana de Pablo, oyendo las asechanzas, fué, y entró en la fortaleza, y dió aviso á Pablo.
Hechos 24:27|Mas al cabo de dos años recibió Félix por sucesor á Porcio Festo: y queriendo Félix ganar la gracia de los Judíos, dejó preso á Pablo.
Hechos 28:8|Y aconteció que el padre de Publio estaba en cama, enfermo de fiebres y de disentería: al cual Pablo entró, y después de haber orado, le puso las manos encima, y le sanó:
Hechos 27:1|Mas como fué determinado que habíamos de navegar para Italia, entregaron á Pablo y á algunos otros presos á un centurión, llamado Julio, de la compañía Augusta.
Hechos 20:17|Y enviando desde Mileto á Efeso, hizo llamar á los ancianos de la iglesia.
1 Samuel 17:15|Empero David había ido y vuelto de con Saúl, para apacentar las ovejas de su padre en Beth-lehem.
1 Samuel 17:5|Y traía un almete de acero en su cabeza, é iba vestido con corazas de planchas: y era el peso de la coraza cinco mil siclos de metal:
Éxodo 2:5|Y la hija de Faraón descendió á lavarse al río, y paseándose sus doncellas por la ribera del río, vió ella la arquilla en el carrizal, y envió una criada suya á que la tomase.
Éxodo 5:2|Y Faraón respondió: ¿Quién es Jehová, para que yo oiga su voz y deje ir á Israel? Yo no conozco á Jehová, ni tampoco dejaré ir á Israel.
Éxodo 8:15|Y viendo Faraón que le habían dado reposo, agravó su corazón, y no los escuchó; como Jehová lo había dicho.
Éxodo 14:6|Y unció su carro, y tomó consigo su pueblo;
1 Reyes 18:19|Envía pues ahora y júntame á todo Israel en el monte de Carmelo, y los cuatrocientos y cincuenta profetas de Baal, y los cuatrocientos profetas de los bosques, que comen de la mesa de Jezabel.
Génesis 19:1|Llegaron, pues, los dos ángeles á Sodoma á la caída de la tarde: y Lot estaba sentado á la puerta de Sodoma. Y viéndolos Lot, levantóse á recibirlos, é inclinóse hacia el suelo;
Génesis 25:25|Y salió el primero rubio, y todo él velludo como una pelliza; y llamaron su nombre Esaú.
Génesis 25:33|Y dijo Jacob: Júramelo en este día. Y él le juró, y vendió á Jacob su primogenitura.
Génesis 41:25|Entonces respondió José á Faraón: El sueño de Faraón es uno mismo: Dios ha mostrado á Faraón lo que va á hacer.
Génesis 41:41|Dijo más Faraón á José: He aquí yo te he puesto sobre toda la tierra de Egipto.
1 Samuel 24:4|Entonces los de David le dijeron: He aquí el día de que te ha dicho Jehová: He aquí que entrego tu enemigo en tus manos, y harás con él como te pareciere. Y levantóse David, y calladamente cortó la orilla del manto de Saúl.
Lucas 10:39|Y ésta tenía una hermana que se llamaba María, la cual sentándose á los pies de Jesús, oía su palabra.
Lucas 10:40|Empero Marta se distraía en muchos servicios; y sobreviniendo, dice: Señor, ¿no tienes cuidado que mi hermana me deja servir sola? Dile pues, que me ayude.
Juan 11:20|Entonces Marta, como oyó que Jesús venía, salió á encontrarle; mas María se estuvo en casa.
Juan 12:2|E hiciéronle allí una cena: y Marta servía, y Lázaro era uno de los que estaban sentados á la mesa juntamente con él.
Mateo 3:2|Y diciendo: Arrepentíos, que el reino de los cielos se ha acercado.
Juan 2:9|Y como el maestresala gustó el agua hecha vino, que no sabía de dónde era (mas lo sabían los sirvientes que habían sacado el agua), el maestresala llama al esposo,
Lucas 1:5|Hubo en los días de Herodes, rey de Judea, un sacerdote llamado Zacarías, de la suerte de Abías; y su mujer, de las hijas de Aarón, llamada Elisabet.
1 Samuel 2:1|Y Anna oró y dijo: mi corazón se regocija en Jehová, mi cuerno es ensalzado en Jehová; mi boca se ensanchó sobre mis enemigos, por cuanto me alegré en tu salud.
Lucas 1:40|Y entró en casa de Zacarías, y saludó á Elisabet.
Josué 14:6|Y los hijos de Judá vinieron á Josué en Gilgal; y Caleb, hijo de Jephone Cenezeo, le dijo: Tú sabes lo que Jehová dijo á Moisés, varón de Dios, en Cades-barnea, tocante á mí y á ti.
Josué 14:10|Ahora bien, Jehová me ha hecho vivir, como él dijo, estos cuarenta y cinco años, desde el tiempo que Jehová habló estas palabras á Moisés, cuando Israel andaba por el desierto: y ahora, he aquí, soy hoy día de ochenta y cinco años:
Josué 15:17|Y tomóla Othoniel, hijo de Cenez, hermano de Caleb; y él le dió por mujer á su hija Axa.
1 Reyes 12:14|Y hablóles conforme al consejo de los mancebos, diciendo: Mi padre agravó vuestro yugo, pero yo añadiré á vuestro yugo; mi padre os hirió con azotes, mas yo os heriré con escorpiones.
1 Reyes 6:14|Así que, Salomón labró la casa, y acabóla.
1 Reyes 12:13|Y el rey respondió al pueblo duramente, dejado el consejo de los ancianos que ellos le habían dado;
1 Reyes 10:1|Y oyendo la reina de Seba la fama de Salomón en el nombre de Jehová, vino á probarle con preguntas.
1 Reyes 14:21|Y Roboam hijo de Salomón reinó en Judá. De cuarenta y un años era Roboam cuando comenzó á reinar, y diecisiete años reinó en Jerusalem, ciudad que Jehová eligió de todas las tribus de Israel, para poner allí su nombre. El nombre de su madre fué Naama, Ammonita.
Hechos 9:9|Donde estuvo tres días sin ver, y no comió, ni bebió.
Hechos 4:37|Como tuviese una heredad, la vendió, y trajo el precio, y púsolo á los pies de los apóstoles.
Filipenses 1:1|Pablo y Timoteo, siervos de Jesucristo, á todos los santos en Cristo Jesús que están en Filipos, con los obispos y diáconos:
Hechos 9:27|Entonces Bernabé, tomándole, lo trajo á los apóstoles, y contóles cómo había visto al Señor en el camino, y que le había hablado, y cómo en Damasco había hablado confiadamente en el nombre de Jesús.
Génesis 16:12|Y él será hombre fiero; su mano contra todos, y las manos de todos contra él, y delante de todos sus hermanos habitará.
Génesis 21:21|Y habitó en el desierto de Parán; y su madre le tomó mujer de la tierra de Egipto.
Génesis 24:67|E introdújola Isaac á la tienda de su madre Sara, y tomó á Rebeca por mujer; y amóla: y consolóse Isaac después de la muerte de su madre.
Génesis 24:19|Y cuando acabó de darle á beber, dijo: También para tus camellos sacaré agua, hasta que acaben de beber.
Génesis 29:9|Estando aún él hablando con ellos, Rachêl vino con el ganado de su padre, porque ella era la pastora.
Génesis 24:29|Y Rebeca tenía un hermano que se llamaba Labán, el cual corrió afuera al hombre, á la fuente;
Génesis 30:24|Y llamó su nombre José, diciendo: Añádame Jehová otro hijo.
Éxodo 31:18|Y dió á Moisés, como acabó de hablar con él en el monte de Sinaí, dos tablas del testimonio, tablas de piedra escritas con el dedo de Dios.
Génesis 3:6|Y vió la mujer que el árbol era bueno para comer, y que era agradable á los ojos, y árbol codiciable para alcanzar la sabiduría; y tomó de su fruto, y comió; y dió también á su marido, el cual comió así como ella.
Génesis 1:19|Y fué la tarde y la mañana el día cuarto.
Éxodo 28:21|Y serán aquellas piedras según los nombres de los hijos de Israel, doce según sus nombres; como grabaduras de sello cada una con su nombre, vendrán á ser según las doce tribus.
Génesis 2:17|Mas del árbol de ciencia del bien y del mal no comerás de él; porque el día que de él comieres, morirás.
Génesis 3:7|Y fueron abiertos los ojos de entrambos, y conocieron que estaban desnudos: entonces cosieron hojas de higuera, y se hicieron delantales.
Génesis 8:4|Y reposó el arca en el mes séptimo, á diecisiete días del mes, sobre los montes de Armenia.
Génesis 41:2-4|Y que del río subían siete vacas, hermosas á la vista, y muy gordas, y pacían en el prado: Y que otras siete vacas subían tras ellas del río, de fea vista, y enjutas de carne, y se pararon cerca de las vacas hermosas á la orilla del río: Y que las vacas de fea vista y enjutas de carne devoraban á las siete vacas hermosas y muy gordas. Y despertó Faraón.
Nehemías 2:17|Díjeles pues: Vosotros veis el mal en que estamos, que Jerusalem está desierta, y sus puertas consumidas del fuego: venid, y edifiquemos el muro de Jerusalem, y no seamos más en oprobio.
Mateo 3:17|Y he aquí una voz de los cielos que decía: Este es mi Hijo amado, en el cual tengo contentamiento.
Mateo 4:21|Y pasando de allí vió otros dos hermanos, Jacobo, hijo de Zebedeo, y Juan su hermano, en el barco con Zebedeo, su padre, que remendaban sus redes; y los llamó.
Gálatas 5:22|Mas el fruto del Espíritu es: caridad, gozo, paz, tolerancia, benignidad, bondad, fe,
`;
const QS=BANK.trim().split("\n").map(l=>{const p=l.split("|"),b=B2I[bookOf(p[4])];return{q:p[1],a:p[2],d:p[3].split(";"),r:p[4],l:+p[0],b:b===undefined?5:b,id:(hstr(p[1])>>>0).toString(36)}});
const BOOKN={};QS.forEach(q=>{const k=bookOf(q.r);BOOKN[k]=(BOOKN[k]||0)+1});
/* ---------- Mapa de la Biblia: estrellas por libro ----------
   D.bq guarda, por libro, las preguntas DISTINTAS que acertaste (los últimos 4 caracteres del id de cada una). Las estrellas del libro:
   ⭐ con 1 acierto, ⭐⭐ con el 40 % de sus preguntas (mínimo 2) y ⭐⭐⭐ con el 80 % (mínimo 4). Las preguntas que ya no existan se ignoran. */
/* 6.7.0: lo que se juega con una semilla compartida (en línea, retos, desafío del día, torneo) usa SOLO las
   preguntas que ya tenían las versiones anteriores, para que todos los celulares saquen las mismas preguntas.
   Las preguntas nuevas (de NETN en adelante) se juegan en todo lo demás. */
const NETN=1927,QSN=QS.slice(0,NETN);
const BQS={};QS.forEach(q=>{const k=bookOf(q.r);(BQS[k]||(BQS[k]=[])).push(q)});
const NBOOKS=Object.keys(B2I).length;
const sid=q=>q.id.slice(-4);
const bkOk=k=>{const a=D.bq&&D.bq[k];if(!Array.isArray(a)||!a.length)return 0;const s=new Set(a);return(BQS[k]||[]).reduce((n,q)=>n+(s.has(sid(q))?1:0),0)};
/* Las estrellas ya ganadas NO se pierden: al sumar preguntas nuevas al banco (4.10.0) el 40 % y el 80 % se calculan sobre más preguntas,
   así que D.bs guarda, por libro, la mejor cantidad de estrellas alcanzada (0–3) y se muestra siempre el máximo entre eso y lo que sale de las reglas.
   La primera vez que se abre una versión que tiene D.bs se calcula con las reglas de antes: solo con las preguntas que ya existían (las primeras OLDN del banco). */
const OLDN=1428;
const bkRaw=(k,o=bkOk(k),n=(BQS[k]||[]).length)=>o<1?0:o>=Math.max(4,Math.ceil(n*.8))?3:o>=Math.max(2,Math.ceil(n*.4))?2:1;
const bkStars=(k,o=bkOk(k))=>{const r=bkRaw(k,o),b=(D.bs&&D.bs[k])|0;return r>b?r:b};
function bsUp(k){if(!D.bs||typeof D.bs!=="object"||Array.isArray(D.bs))D.bs={};const r=bkRaw(k);if(r>((D.bs[k])|0))D.bs[k]=r}
function bsMigrate(){
  if(D.bs&&typeof D.bs==="object"&&!Array.isArray(D.bs)){const c={};Object.keys(BQS).forEach(k=>{const v=Math.floor(+D.bs[k]);if(v>=1)c[k]=Math.min(3,v)});D.bs=c;return}
  const cnt={};QS.slice(0,OLDN).forEach(q=>{const k=bookOf(q.r);cnt[k]=(cnt[k]||0)+1});
  const c={};Object.keys(BQS).forEach(k=>{const n=cnt[k]||0,a=D.bq&&D.bq[k];if(!n||!Array.isArray(a)||!a.length)return;
    const have=new Set(a),o=BQS[k].slice(0,n).reduce((m,q)=>m+(have.has(sid(q))?1:0),0),r=bkRaw(k,o,n);if(r>0)c[k]=r});
  D.bs=c}
function mapInfo(){let stars=0,started=0,full=0;Object.keys(BQS).forEach(k=>{const s=bkStars(k);stars+=s;if(s>=1)started++;if(s>=3)full++});return{stars,max:NBOOKS*3,started,full}}
function bqMark(q){const k=bookOf(q.r);if(!BQS[k])return;if(!D.bq||typeof D.bq!=="object"||Array.isArray(D.bq))D.bq={};const a=D.bq[k]||(D.bq[k]=[]),s=sid(q);if(!a.includes(s)){a.push(s);bsUp(k)}}
const V={};VERSES.trim().split("\n").forEach(l=>{const i=l.indexOf("|");V[l.slice(0,i)]=l.slice(i+1)});
const LN=["Fácil","Intermedio","Difícil"],LE=["🌱","📖","🔥"],LC=["#2fbf7e","#3e82f7","#ef5a5a"];
const isNum=s=>/^\d[\d.,]*$/.test(s);
function optsOf(q,r){if(q.tf)return["Verdadero","Falso"];const o=[q.a,...q.d];return o.every(isNum)?o.sort((x,y)=>parseFloat(x.replace(/\./g,""))-parseFloat(y.replace(/\./g,""))):shuffle(o,r)}
/* Enlace a la Reina-Valera 1960 en BibliaTodo. La app NO copia ese texto (tiene derechos de autor): solo abre su página.
   En los libros de un solo capítulo «Judas 24-25» son versículos, no capítulos; un capítulo suelto o un rango de capítulos abre el primero. */
const BT1=["Abdías","Filemón","2 Juan","3 Juan","Judas"];
function btRef(r){
  r=String(r||"").replace(/[–—]/g,"-").replace(/\s+/g," ").trim();
  const m=r.match(/^(.+?) (\d+)(?::(\d+)(?:-(\d+))?|-(\d+))?$/);
  if(!m)return/\d/.test(r)?r:(r||"Génesis")+" 1";
  const b=m[1],c=m[2],v=m[3],v2=m[4],c2=m[5];
  if(v)return b+" "+c+":"+v+(v2?"-"+v2:"");
  if(BT1.includes(b))return c==="1"&&!c2?b+" 1":b+" 1:"+c+(c2?"-"+c2:"");
  return b+" "+c}
const btUrl=r=>"https://www.bibliatodo.com/concordancia-biblica?s="+encodeURIComponent(btRef(r)).replace(/%20/g,"+")+"&version=RV1960&ant=tb";
/* Dónde se abre la Reina-Valera 1960 (Ajustes → «Leer la Reina-Valera 1960 en»): BibliaTodo (la de siempre), YouVersion (abre la app «Biblia» si está
   instalada) o BibleGateway. En los tres casos solo se abre su página: la app NO copia el texto (el permiso de la Sociedad Bíblica Americana es
   por escrito y para apps hay que pedirlo). Si algo no se puede armar para YouVersion, cae a BibliaTodo. */
const RVN={bt:"BibliaTodo",yv:"YouVersion",bg:"BibleGateway"};
const rvKey=()=>RVN[D.set&&D.set.rv]?D.set.rv:"bt";
function rvUrl(r){const k=rvKey();
  if(k==="yv"){const u=usfmOf(r)||usfmOf(btRef(r)); /* un rango de capítulos («Apocalipsis 2-3») abre el primero, igual que en BibliaTodo */
    if(u)return`https://www.bible.com/bible/${YVID}/${u}.RVR1960`}
  if(k==="bg")return"https://www.biblegateway.com/passage/?search="+encodeURIComponent(btRef(r))+"&version=RVR1960";
  return btUrl(r)}
const rvHint=()=>({bt:"Se abre en el navegador (bibliatodo.com).",yv:"Si tienes la app «Biblia» de YouVersion, se abre ahí; si no, en el navegador.",bg:"Se abre en el navegador (biblegateway.com)."})[rvKey()];
function verseInfo(q){let t=V[q.r]||"",label=q.r;const m=t.match(/^\((\d+:\d+)\)\s*(.*)$/);if(m){label=bookOf(q.r)+" "+m[1];t=m[2]}
  return{label,text:t,url:rvUrl(label)}}
/* ---------- Lector de la Reina-Valera 1960 con la Plataforma de YouVersion: APAGADO (YV_ON=false) ----------
   Se probó con la clave de la app el 02/11/2026: YouVersion contesta «404 No encontrada» a la Biblia 149 (Reina-Valera 1960),
   o sea que no la ofrece en su Plataforma (el texto es de la American Bible Society / Sociedades Bíblicas Unidas); otro
   desarrollador reporta lo mismo. Con YV_ON en false la app no consulta a YouVersion ni muestra el botón o el bloque de
   Ajustes: queda la RV 1909 (dominio público) y el enlace a la RVR1960. El código queda por si algún día la ofrecen o para leer
   otra versión que sí tenga la clave: con YV_ON=true (o window.__TB_YVON=true) y una clave (YVK o la de Ajustes) vuelve a andar.
   Si se activa: el texto se baja al tocar el botón, se muestra con el aviso de derechos que entrega YouVersion y NO se guarda. */
const YV_ON=window.__TB_YVON!==undefined?!!window.__TB_YVON:false;
const YVK=window.__TB_YVK!==undefined?window.__TB_YVK:"ZC1gLTPf0VB6lOY5QackRks9fihjAyq5HBtGaknra29koG2l"; /* clave de la app en YouVersion (no es secreta) */
const YVURL=window.__TB_YV||"https://api.youversion.com/v1",YVMS=window.__TB_YVMS||10000,YVID=149; /* 149 = Reina-Valera 1960 */
const USFM={};{const UC="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split(" ");
  BLK.flatMap(k=>k.b.split(",")).forEach((n,i)=>USFM[n]=UC[i])}
const ONECH=new Set(["OBA","PHM","2JN","3JN","JUD"]); /* libros de un solo capítulo: «Judas 3» es el versículo 3 */
const yvKey=()=>String(D.yvk||YVK||"").replace(/["'\s]/g,"");
function usfmOf(r){
  const b=bookOf(r),c=USFM[b];if(!c)return null;const t=r.slice(b.length).trim();let m;
  if(m=t.match(/^(\d+):(\d+)(?:-(\d+))?$/))return`${c}.${m[1]}.${m[2]}${m[3]?"-"+m[3]:""}`;
  if(m=t.match(/^(\d+)(?:-(\d+))?$/)){if(ONECH.has(c))return`${c}.1.${m[1]}${m[2]?"-"+m[2]:""}`;if(!m[2])return`${c}.${m[1]}`}
  return null}
/* el botón de la RVR1960 solo aparece si YouVersion confirma que esta clave puede leerla de verdad (se comprueba al abrir la app):
   hay aviso de derechos y un pasaje de prueba se lee bien. Además se respeta la lista de libros que informa YouVersion y,
   si un libro falla, se deja de ofrecer en esa sesión (queda el enlace de siempre). */
const NAMEOF={};Object.keys(USFM).forEach(n=>NAMEOF[USFM[n]]=n);
let RVR_OK=null,RVR_BOOKS=null;const RVR_BAD=new Set(),RVR_FAIL=new Set(),RVR_GOOD=new Set(); /* RVR_BOOKS: libros que YouVersion dice tener · BAD: pasajes que fallaron · FAIL/GOOD: libros que fallaron / que sí se leyeron */
const rvrOn=r=>{const u=usfmOf(r);if(RVR_OK!==true||!u)return false;const b=u.split(".")[0];
  return!RVR_BAD.has(u)&&!(RVR_FAIL.has(b)&&!RVR_GOOD.has(b))&&(!RVR_BOOKS||RVR_BOOKS.has(b))};
const booksOf=m=>{const a=(m&&Array.isArray(m.books)?m.books:[]).map(x=>String(typeof x==="string"?x:x&&x.id||"").toUpperCase()).filter(Boolean);
  return a.includes("JHN")?new Set(a):null}; /* si la lista no trae ni Juan (que acaba de leerse bien), no es confiable y se ignora */
const yvState=()=>!yvKey()?"sin clave":RVR_OK===true?"con clave, funciona ✅"+(RVR_BOOKS&&RVR_BOOKS.size<66?` (en ${RVR_BOOKS.size} libros)`:""):RVR_OK===false?"con clave, pero no se pudo usar ❌":"con clave (comprobando…)";
function yvDone(m,p){ /* guarda lo que se supo de la Biblia y dice si se puede usar */
  const good=!!(m&&(m.copyright||m.promotional_content))&&!!String(p&&p.content||"").trim();
  RVR_OK=good;RVR_BOOKS=good?booksOf(m):null;RVR_BAD.clear();RVR_FAIL.clear();RVR_GOOD.clear();return good}
async function yvProbe(){
  if(!YV_ON||!yvKey()){RVR_OK=false;return false}
  try{const[m,p]=await Promise.all([yvGet(`/bibles/${YVID}`),yvPassage("JHN.3.16")]);yvDone(m,p)}catch(e){RVR_OK=false}
  return RVR_OK}
async function yvGet(path){
  const go=async(u,h)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),YVMS);
    try{const r=await fetch(u,{headers:h,signal:c.signal}),tx=await r.text();
      if(!r.ok)throw Object.assign(new Error("http"),{status:r.status,path,body:tx.replace(/\s+/g," ").trim().slice(0,160)});
      if(!tx.trim())return null; /* 204: sin contenido */
      try{return JSON.parse(tx)}catch(_){throw Object.assign(new Error("json"),{why:"YouVersion respondió algo que no es JSON",path})}}
    finally{clearTimeout(t)}};
  try{return await go(YVURL+path,{"X-YVP-App-Key":yvKey(),Accept:"application/json"})}
  catch(e){
    if(e&&(e.status||e.name==="AbortError"||e.why))throw e; /* el servidor respondió (o tardó): no insistir */
    /* sin respuesta (por ejemplo, el navegador no dejó mandar el encabezado): reintento con la clave en la dirección */
    return await go(YVURL+path+(path.includes("?")?"&":"?")+"app_key="+encodeURIComponent(yvKey()),{})}}
/* texto de un pasaje; si YouVersion no lo encontrara en formato simple, un segundo intento pide HTML y lo pasa a texto */
const htmlText=h=>{const d=new DOMParser().parseFromString(String(h||""),"text/html");
  d.querySelectorAll(".yv-vlbl,.va,.yv-n,.yv-h,script,style").forEach(n=>n.remove());
  d.querySelectorAll("p,div,br,li").forEach(n=>n.after(" "));
  return(d.body.textContent||"").replace(/\s+/g," ").trim()};
async function yvPassage(u){
  try{return await yvGet(`/bibles/${YVID}/passages/${u}?format=text`)}
  catch(e){
    if(!e||e.status!==404)throw e;
    try{const h=await yvGet(`/bibles/${YVID}/passages/${u}?format=html`),t=htmlText(h&&h.content);if(t)return{content:t}}catch(_){}
    throw e}}
function yvMsg(e){const s=e&&e.status;
  if(s===401)return"La clave de YouVersion no es válida (error 401).";
  if(s===403)return"Falta aceptar la licencia de la Reina-Valera 1960 en platform.youversion.com (error 403).";
  if(s===404)return e.path===`/bibles/${YVID}`?"YouVersion no ofrece la Reina-Valera 1960 en su Plataforma (error 404).":"YouVersion no tiene ese pasaje en la Reina-Valera 1960 (error 404).";
  if(s===412)return"La aplicación está archivada en YouVersion (error 412).";
  if(s===429)return"Hay demasiadas consultas. Espera un momento y vuelve a intentar.";
  if(s)return"YouVersion respondió con un error ("+s+").";
  if(e&&e.name==="AbortError")return"YouVersion tardó demasiado en responder.";
  if(e&&e.why)return"No se pudo mostrar el texto ("+e.why+").";
  return"No se pudo conectar con YouVersion. Revisa tu internet."}
const yvDet=e=>e&&e.status?`${e.status} · ${e.path||""}${e.body?" · "+e.body:""}`:e&&e.name==="AbortError"?"sin respuesta a tiempo":e&&e.why?e.why:String(e&&e.message||e||"").slice(0,80);
async function rvrRead(ref,label){
  const u=usfmOf(ref);if(!u||!yvKey())return;const bk=u.split(".")[0];
  const o=modal(`<h3>📖 ${esc(label||ref)}</h3><div class="rv"><div class="rvt" id="rvb">Cargando…</div></div><p class="rvd" id="rvd"></p><p class="rvc" id="rvc"></p>
    <a class="rvl" href="https://www.bible.com/bible/${YVID}/${u}.RVR1960" target="_blank" rel="noopener">Abrir en la app de YouVersion ↗</a>
    <a class="rvl" href="${btUrl(verseInfo({r:ref}).label)}" target="_blank" rel="noopener">Abrir en BibliaTodo ↗</a>`,[{t:"Cerrar",cls:"gold"}]);
  try{
    const[p,m]=await Promise.all([yvPassage(u),yvGet(`/bibles/${YVID}`)]);
    const tx=String(p&&p.content||"").trim(),cp=String(m&&(m.copyright||m.promotional_content)||"").trim();
    if(!tx)throw Object.assign(new Error("x"),{why:"texto vacío"});
    if(!cp)throw Object.assign(new Error("x"),{why:"YouVersion no envió el aviso de derechos"});
    RVR_GOOD.add(bk);
    if($("#modal")!==o)return;
    $("#rvb").textContent=tx;$("#rvc").textContent=(m.abbreviation?m.abbreviation+" · ":"")+cp}
  catch(e){
    if(e&&e.status===404){RVR_BAD.add(u);RVR_FAIL.add(bk)} /* ese pasaje (o ese libro) no está: no se vuelve a ofrecer el botón */
    if(e&&(e.status===401||e.status===403))RVR_OK=false;
    if($("#modal")!==o)return;
    const b=$("#rvb");b.textContent=yvMsg(e);b.classList.add("err");$("#rvd").textContent="Detalle: "+yvDet(e)}}
/* prueba desde Ajustes: dice qué anda y qué no con la Reina-Valera 1960 en YouVersion, y qué hacer */
async function yvTest(out){
  const say=(t,s)=>{out.textContent=t;out.dataset.s=s||""};say("Probando…");
  const T=async(f,...a)=>{try{return{v:await f(...a)}}catch(e){return{e}}};
  const err=e=>"❌ "+(e.status?"error "+e.status+(e.body?" «"+e.body.slice(0,70)+"»":""):e.name==="AbortError"?"tardó demasiado":e.why||"sin conexión");
  const Q="%5B%5D=",F=`&fields${Q}id&fields${Q}abbreviation&fields${Q}localized_title&page_size=*`;
  const lst=async x=>{let r=await T(yvGet,`/bibles?language_ranges${Q}es${F}${x}`);if(r.e&&r.e.status===400)r=await T(yvGet,`/bibles?language_ranges${Q}es${x}`); /* por si no acepta pedir pocos datos */
    return r.e?r:{v:Array.isArray(r.v)?r.v:r.v&&r.v.data||[]}};
  const meta=await T(yvGet,`/bibles/${YVID}`);
  if(meta.e){RVR_OK=false;const l=await lst("");
    say("❌ "+(meta.e.status===404?"YouVersion no ofrece la Reina-Valera 1960 en su Plataforma (la Biblia "+YVID+" no existe para tu clave).":yvMsg(meta.e))+"\nDetalle: "+yvDet(meta.e)+(l.v&&l.v.length?"\nBiblias en español que sí ve tu clave: "+l.v.slice(0,8).map(b=>`${b.abbreviation||b.title} (${b.id})`).join(", ")+".":""),"bad");return}
  const m=meta.v||{};
  const[jn,ps,pc,vis,all,lic]=await Promise.all([T(yvPassage,"JHN.3.16"),T(yvPassage,"PSA.37.4"),T(yvGet,`/bibles/${YVID}/passages/PSA.37?format=text`),lst(""),lst("&all_available=true"),T(yvGet,`/licenses?bible_id=${YVID}`)]);
  const good=yvDone(m,jn.e?null:jn.v),bk=booksOf(m),cp=String(m.copyright||m.promotional_content||"").trim();
  const miss=bk?Object.values(USFM).filter(c=>!bk.has(c)):[];
  const sample=r=>r.e?err(r.e):"✅ «"+String(r.v&&r.v.content||"").replace(/\s+/g," ").trim().slice(0,60)+"…»";
  const seen=!!(vis.v&&vis.v.some(b=>+b.id===YVID)),exists=!!(all.v&&all.v.some(b=>+b.id===YVID));
  const lc=lic.v&&(Array.isArray(lic.v)?lic.v:lic.v.data||[])[0];
  const lines=[good?"✅ La clave funciona y la Biblia está disponible.":"❌ La clave es válida, pero la Reina-Valera 1960 todavía no se puede leer.",
    `Biblia ${YVID}: ${m.localized_title||m.title||"?"}${m.abbreviation?" ("+m.abbreviation+")":""}`,
    bk?`Libros en YouVersion: ${bk.size} de 66${miss.length?" (faltan "+miss.slice(0,8).map(c=>NAMEOF[c]).join(", ")+(miss.length>8?"…":"")+")":""}`:"Libros en YouVersion: no informados",
    "Aviso de derechos: "+(cp?"sí":"❌ no lo envía"),
    "Juan 3:16 → "+sample(jn),"Salmos 37:4 → "+sample(ps),"Salmos 37 (capítulo) → "+(pc.e?err(pc.e):"✅"),
    "Tu clave la ve en su lista: "+(vis.e?"no se pudo saber":seen?"sí":exists?"❌ no (existe, pero falta aceptar su licencia)":"❌ no")];
  if(lc)lines.push(`Licencia que la cubre: ${lc.name||"?"}${lc.id?" (n.º "+lc.id+")":""}`);
  let why;
  if(!cp)why="YouVersion no manda el aviso de derechos de esta Biblia y, sin él, no se muestra el texto.";
  else if((jn.e&&jn.e.status===403)||(vis.v&&!seen&&exists))why="Falta aceptar la licencia de esta Biblia: entra a platform.youversion.com/platform/licenses, busca "+(lc&&lc.name?"«"+lc.name+"»":"la de la Reina-Valera 1960")+" y acéptala.";
  else if(jn.e)why="YouVersion no deja leer ni Juan 3:16 con esta clave. "+yvMsg(jn.e);
  else if(ps.e&&bk&&!bk.has("PSA"))why="Esta Biblia, en YouVersion, no incluye ese libro. El botón se oculta solo en los libros que faltan.";
  else if(ps.e&&!pc.e)why="Pedir un versículo suelto falla, pero el capítulo entero sí se lee.";
  else if(ps.e)why="Juan 3:16 se lee bien, pero Salmos 37:4 no. "+yvMsg(ps.e);
  else why="Todo en orden: el botón «Leer en la Reina-Valera 1960» aparece en las preguntas.";
  say(lines.join("\n")+"\n👉 "+why,good?(ps.e?"":"ok"):"bad")}
const verseHTML=q=>{const v=verseInfo(q);return`<div class="verse" data-ntv="${esc(v.label)}">📖 <b>${esc(v.label)}</b>${v.text?`<i>«${esc(v.text)}» <small>(RV 1909)</small></i>`:""}${rvrOn(q.r)?'<button class="vrv" type="button">📖 Leer en la Reina-Valera 1960</button>':`<a href="${v.url}" target="_blank" rel="noopener">Leer en ${RVN[rvKey()]} · <span class="nw">Reina-Valera 1960 ↗</span></a>`}${v.text?'<button class="vsh" type="button">🖼️ Compartir como imagen</button>':""}${v.text&&Tts.ok?'<button class="vsp" type="button">🔊 Escuchar el versículo</button>':""}</div>`};
const VOD=["Juan 3:16","Salmos 23:1","Proverbios 3:5","Proverbios 3:6","Isaías 40:31","Filipenses 4:13","Romanos 8:28","Salmos 119:105","Jeremías 29:11","Jeremías 33:3","Isaías 41:10","Josué 1:9","Mateo 11:28","Salmos 46:1","Lamentaciones 3:22","Lamentaciones 3:23","Mateo 6:33","1 Juan 4:8","2 Timoteo 1:7","Hebreos 11:1","Hebreos 13:8","Hebreos 4:16","Salmos 37:5","Salmos 37:4","Juan 14:6","Juan 14:27","Juan 14:1","Juan 15:5","Juan 8:12","Juan 8:32","Juan 11:25","Juan 10:11","Juan 1:1","Juan 13:34","Juan 16:33","Romanos 12:2","Romanos 5:8","Romanos 6:23","Romanos 10:9","Romanos 8:31","Romanos 15:13","Romanos 3:23","Gálatas 2:20","Gálatas 6:9","Gálatas 5:1","Efesios 2:8","Efesios 2:10","Efesios 4:32","Filipenses 4:6","Filipenses 4:7","Filipenses 4:19","Filipenses 1:6","Filipenses 4:4","Colosenses 3:23","Colosenses 3:2","1 Tesalonicenses 5:16","1 Tesalonicenses 5:17","1 Tesalonicenses 5:18","2 Corintios 5:17","2 Corintios 12:9","2 Corintios 5:7","1 Corintios 13:4","1 Corintios 13:13","1 Corintios 10:13","1 Corintios 16:14","1 Corintios 15:58","Santiago 1:5","Santiago 1:2","Santiago 1:17","1 Pedro 5:7","1 Pedro 2:9","2 Pedro 3:9","1 Juan 1:9","1 Juan 4:19","Apocalipsis 3:20","Apocalipsis 21:4","Miqueas 6:8","Zacarías 4:6","Sofonías 3:17","Nahúm 1:7","Habacuc 3:19","Malaquías 3:10","Joel 2:28","Isaías 26:3","Isaías 43:2","Isaías 53:5","Isaías 9:6","Isaías 55:8","Isaías 40:8","Isaías 1:18","Jeremías 17:7","Jeremías 31:3","Ezequiel 36:26","Deuteronomio 31:6","Deuteronomio 6:5","Josué 24:15","Números 6:24","1 Samuel 16:7","2 Crónicas 7:14","Nehemías 8:10","Salmos 27:1","Salmos 34:8","Salmos 51:10","Salmos 91:1","Salmos 100:4","Salmos 118:24","Salmos 121:1","Salmos 121:2","Salmos 139:14","Salmos 147:3","Salmos 16:11","Salmos 56:3","Salmos 84:11","Salmos 90:12","Salmos 30:5","Salmos 46:10","Salmos 119:11","Salmos 127:1","Salmos 133:1","Salmos 150:6","Proverbios 16:3","Proverbios 18:10","Proverbios 4:23","Proverbios 17:17","Proverbios 22:6","Proverbios 15:1","Proverbios 1:7","Proverbios 9:10","Proverbios 27:17","Eclesiastés 3:1","Eclesiastés 3:11","Mateo 5:14","Mateo 5:16","Mateo 5:9","Mateo 5:8","Mateo 5:3","Mateo 7:7","Mateo 7:12","Mateo 6:34","Mateo 6:9","Mateo 22:37","Mateo 28:20","Mateo 28:19","Mateo 18:20","Mateo 4:4","Marcos 16:15","Lucas 19:10","Lucas 2:11","Hechos 1:8","Hechos 16:31","Hechos 2:38","Tito 2:11","1 Timoteo 4:12","2 Timoteo 3:16","Hebreos 12:1","Hebreos 12:2","Hebreos 11:6","Génesis 1:1","Éxodo 20:12","Rut 1:16","Job 19:25","Juan 6:35","Juan 4:24","Juan 20:29","Juan 15:13","Romanos 1:16","Romanos 13:8","Jeremías 1:5","Habacuc 3:18","Isaías 53:7","Mateo 5:13"]; /* 6.9.0: 171 versículos conocidos (todos con su texto de la RV 1909 en V) */
let VODO=null; /* el orden mezclado fijo: el mismo para todos el mismo día, sin dos del mismo libro seguidos casi nunca */
function verseOfDay(){if(!VODO)VODO=shuffle(VOD.filter(r=>V[r]),rng(hstr("vod-6.9")>>>0));const n=new Date(),i=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(2026,0,1))/864e5);const r=VODO[((i%VODO.length)+VODO.length)%VODO.length];return{r,t:V[r]||"",url:rvUrl(r)}}

/* ---------- progreso guardado ---------- */
const DEF=()=>({pts:0,streak:0,best:0,last:"",st:{},pass:[0,0,0],name:"",pic:"",picS:"",yvk:"",miss:{},bq:{},fixed:0,rush:0,games:0,ok:0,tot:0,bk:{},wins:0,crowns:0,perfect:0,duels:0,online:0,combo:0,medals:{},set:{snd:1,mus:1,vib:1,theme:"auto",time:15,big:0,tts:0,vr:0,kv:1,fon:1,rv:"bt",lite:0,st:"com",ac:"oro",nav:"bar",an:2,qk:["daily","rl","esc","onl"]},kg:0,kst:[],lad:0,lai:0,whi:0,tfi:0,fid:"",fr:[],fsh:0,bs:null});
let D=DEF();
try{const s=JSON.parse(localStorage.getItem("tb")||"{}");Object.assign(D,s);D.set=Object.assign(DEF().set,s.set||{});delete D.set.mc;delete D.mcHi; /* ajustes de los compañeros (ya no existen) */
  if(!Array.isArray(D.pass))D.pass=[0,0,0];if(!D.medals||typeof D.medals!=="object")D.medals={};if(!D.bk)D.bk={};if(!D.st)D.st={};if(!D.miss||typeof D.miss!=="object")D.miss={};if(!D.bq||typeof D.bq!=="object"||Array.isArray(D.bq))D.bq={};D.kst=Array.isArray(D.kst)?[...new Set(D.kst.filter(i=>Number.isInteger(i)&&i>=0&&i<64))]:[];D.kg=Number.isFinite(+D.kg)&&+D.kg>0?Math.floor(+D.kg):0;D.lad=Number.isFinite(+D.lad)?Math.max(0,Math.min(15,Math.floor(+D.lad))):0;D.lai=D.lai?1:0;if(!okPic(D.pic)||!okPic(D.picS,12000)){D.pic="";D.picS=""}}catch(e){}
try{const had=D.bs&&typeof D.bs==="object"&&!Array.isArray(D.bs);bsMigrate();if(!had&&localStorage.getItem("tb"))localStorage.setItem("tb",JSON.stringify(D))}catch(e){}
/* rediseño: estilo, acento, navegación, animaciones y accesos rápidos (validados al leerlos) */
{const S=D.set;if(!["cel","gam","ele","com","cri","per","aur","cie"].includes(S.st))S.st="com";if(!["oro","zafiro","esmeralda","granate","violeta"].includes(S.ac))S.ac="oro";if(!["bar","lat","rap","full"].includes(S.nav))S.nav="bar";S.an=[0,1,2].includes(S.an)?S.an:2;
  if(!Array.isArray(S.qk))S.qk=["daily","rl","esc","onl"];S.qk=[...new Set(S.qk.filter(x=>typeof x==="string"))].slice(0,8)}
const sv=()=>{try{localStorage.setItem("tb",JSON.stringify(D))}catch(e){}};
/* tamaño del texto: 0 normal · 1 grande · 2 muy grande (antes era un interruptor: true/1 sigue valiendo «grande») */
const fsz=()=>D.set.big===2?2:D.set.big?1:0,FSN=["Texto normal","Texto grande","Texto muy grande"];
/* ---------- Modo fluido: para celulares lentos o viejos ----------
   Quita lo que solo es adorno (escenas de fondo, brillos, animaciones que no paran, sombras grandes, menos confeti) para que todo vaya más suave.
   set.lite: 0 automático · 1 sí · 2 no. En automático se usa lo que la app midió la última vez (set.liteA: 1 lento, 0 normal), así no cambia de cara al abrirse;
   la primera vez, antes de medir, se guía por la memoria y los núcleos que declara el teléfono. */
const liteHint=()=>{try{const m=navigator.deviceMemory,c=navigator.hardwareConcurrency;return!!((m&&m<=2)||(c&&c<=2))}catch(e){return false}};
const liteMem=()=>{try{const m=navigator.deviceMemory;return!!(m&&m<=1)}catch(e){return false}}; /* 1 GB de memoria o menos: siempre lento */
const liteWanted=()=>D.set.lite===1||(D.set.lite!==2&&(D.set.liteA===undefined?liteHint():D.set.liteA===1));
function applyLite(){LITE=liteWanted();document.documentElement.classList.toggle("lite",LITE)}
/* mide en silencio qué tan rápido es el celular: un cálculo corto (en una compu tarda ~2,5 ms, en un celular de gama media ~10 ms y en uno viejo 20 ms o más) */
function cpuRun(){const t0=performance.now();const a=[];let s=12345;
  for(let i=0;i<8000;i++){s=(s*1103515245+12345)&0x7fffffff;a.push({k:s%1000,t:"x"+(s%97)})}
  a.sort((p,q)=>p.k-q.k||(p.t<q.t?-1:1));let h=0;for(const o of a)h=(h*31+o.k+o.t.length)|0;
  return performance.now()-t0+(h===.5?1:0)}
const LITE_MS=18; /* de aquí para arriba el celular se considera lento */
function liteProbe(){
  if(D.set.lite===1||D.set.lite===2)return;
  /* si ya estaba como «lento», para volver a «normal» tiene que medir claramente mejor: así no cambia de cara en cada apertura */
  const thr=D.set.liteA===1?LITE_MS*.7:LITE_MS;let best=1e9,k=0;
  const fin=()=>{if(D.set.lite===1||D.set.lite===2)return; /* lo eligió a mano mientras se medía */
    const slow=best>=thr||liteMem();D.set.liteA=slow?1:0;sv();
    if(slow&&!LITE){applyLite();if(!D.set.liteT){D.set.liteT=1;sv();toast("Se activaron los efectos livianos para que la app vaya más suave en este celular. Lo cambias en Configuración.",{ms:6000})}}};
  /* hasta 3 mediciones, cada una en su turno (así no traba la pantalla); en un celular claramente rápido alcanza con una y se queda con la mejor */
  const step=()=>{best=Math.min(best,cpuRun());if(++k>=3||best<thr*.5)fin();else setTimeout(step,40)};
  step()}
/* Cambio de tema: al cambiar los colores de toda la pantalla, decenas de elementos empezaban a animar su transición a la vez y los cuadros siguientes al toque salían lentos.
   Mientras se aplica no se animan las transiciones: el cambio se ve al instante y se vuelve a lo normal en dos cuadros. */
function quietly(fn){const r=document.documentElement,off=()=>r.classList.remove("nt");r.classList.add("nt");try{fn()}finally{requestAnimationFrame(()=>requestAnimationFrame(off));setTimeout(off,400)}}
const STHEME={cri:"dark",aur:"dark",per:"light",cie:"light"};
function applyTheme(){applyLite();const t=STHEME[D.set.st]||D.set.theme,r=document.documentElement;if(t==="auto")r.removeAttribute("data-theme");else r.dataset.theme=t;if(r.dataset.esc)r.dataset.theme="dark"; /* durante una partida con escenario, siempre oscuro */r.classList.toggle("big",fsz()===1);r.classList.toggle("xbig",fsz()===2);
  r.dataset.st=D.set.st;r.dataset.ac=D.set.ac;r.dataset.an=D.set.an;
  const m=$('meta[name="theme-color"]');if(m){let c="";try{c=getComputedStyle(r).getPropertyValue("--bar").trim()}catch(e){}if(!/^#[0-9a-f]{6}$/i.test(c)){const dark=t==="dark"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);c=dark?"#0b1536":"#f6efd9"}m.content=c}
  try{navPaint()}catch(e){}}
applyTheme();
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",applyTheme)}catch(e){}

/* ---------- rangos y logros ---------- */
const RKC=["#5fcf80","#5aa2ff","#2cc2b3","#a06bff","#ff9a3d","#ff6fae","#f5b82e"]; /* color del aro de tu foto en el inicio: sube con tu rango */
const RANKS=[[0,"🌱","Semilla de mostaza"],[1500,"🕊️","Discípulo"],[4000,"🎣","Pescador de hombres"],[9000,"🐑","Pastor"],[16000,"📜","Escriba"],[28000,"🦉","Sabio"],[45000,"👑","Erudito bíblico"]];
function rank(p=D.pts){let i=0;while(i<RANKS.length-1&&p>=RANKS[i+1][0])i++;const[from,e,n]=RANKS[i],nx=RANKS[i+1];return{i,e,n,from,next:nx?nx[2]:null,pct:nx?Math.min(100,Math.round((p-from)/(nx[0]-from)*100)):100}}
const MEDALS=[
 {id:"first",e:"🌱",t:"Primer paso",d:"Termina tu primera partida",ok:()=>D.games>=1},
 {id:"perfect",e:"💯",t:"Perfecto",d:"Acierta 10 de 10",ok:()=>D.perfect>=1},
 {id:"ok100",e:"📖",t:"Estudioso",d:"100 respuestas correctas",ok:()=>D.ok>=100},
 {id:"ok500",e:"🎓",t:"Erudito",d:"500 respuestas correctas",ok:()=>D.ok>=500},
 {id:"s3",e:"🔥",t:"Constante",d:"3 días seguidos en el desafío diario",ok:()=>D.best>=3},
 {id:"s7",e:"🕯️",t:"Fiel",d:"7 días seguidos en el desafío diario",ok:()=>D.best>=7},
 {id:"crown1",e:"👑",t:"Primera corona",d:"Gana una corona en la ruleta",ok:()=>D.crowns>=1},
 {id:"win1",e:"🏆",t:"Coronado",d:"Gana una partida de ruleta",ok:()=>D.wins>=1},
 {id:"duel1",e:"⚔️",t:"Duelista",d:"Gana un duelo",ok:()=>D.duels>=1},
 {id:"lvl2",e:"🔓",t:"Subiendo",d:"Desbloquea el nivel Intermedio",ok:()=>!!D.pass[0]},
 {id:"lvl3",e:"🦁",t:"Valiente",d:"Desbloquea el nivel Difícil",ok:()=>!!D.pass[1]},
 {id:"all",e:"🌍",t:"Toda la Biblia",d:"Acierta en los 6 bloques",ok:()=>BLK.every((_,i)=>(D.bk[i]||[0])[0]>0)},
 {id:"combo",e:"⚡",t:"Imparable",d:"10 aciertos seguidos",ok:()=>D.combo>=10},
 {id:"friends",e:"🤝",t:"En comunidad",d:"Termina una partida con amigos",ok:()=>D.online>=1},
 {id:"rev10",e:"🔁",t:"Aprendiz",d:"Corrige 10 preguntas que habías fallado",ok:()=>D.fixed>=10},
 {id:"rush15",e:"⏱️",t:"Rayo",d:"15 aciertos en Contrarreloj",ok:()=>D.rush>=15},
 {id:"cloze",e:"✍️",t:"Escriba",d:"Completa 20 versículos",ok:()=>(D.cz||0)>=20},
 {id:"arma",e:"🧩",t:"Constructor",d:"Arma 10 versículos",ok:()=>(D.arm||0)>=10},
 {id:"arma0",e:"🧠",t:"Memorioso",d:"Arma 5 versículos sin errores ni pistas",ok:()=>(D.armP||0)>=5},
 {id:"reto1",e:"📨",t:"Retador",d:"Gana un reto a un amigo",ok:()=>(D.ret||0)>=1},
 {id:"map10",e:"🧭",t:"Explorador",d:"Consigue estrellas en 10 libros del mapa",ok:()=>mapInfo().started>=10},
 {id:"map5",e:"⛰️",t:"Peregrino",d:"Consigue las 3 estrellas en 5 libros",ok:()=>mapInfo().full>=5},
 {id:"map66",e:"🗺️",t:"Cartógrafo",d:"Consigue al menos 1 estrella en los 66 libros",ok:()=>mapInfo().started>=NBOOKS},
 {id:"kid1",e:"🧒",t:"Pequeño explorador",d:"Juega una partida en el Modo niños",ok:()=>(D.kg||0)>=1},
 {id:"kid12",e:"🖼️",t:"Coleccionista",d:"Consigue 12 figuritas en el Modo niños",ok:()=>(D.kst||[]).length>=12},
 {id:"kid24",e:"🏅",t:"Álbum completo",d:"Completa el álbum de figuritas del Modo niños",ok:()=>(D.kst||[]).length>=KST.length},
  {id:"lad5",e:"🛡️",t:"Primer seguro",d:"Llega al peldaño 5 de la Escalera de la fe",ok:()=>(D.lad||0)>=5},
  {id:"lad10",e:"🧗",t:"Escalador",d:"Llega al peldaño 10 de la Escalera de la fe",ok:()=>(D.lad||0)>=10},
  {id:"lad15",e:"🏔️",t:"En la cima",d:"Sube los 15 peldaños de la Escalera de la fe",ok:()=>(D.lad||0)>=15},
  {id:"who10",e:"🕵️",t:"Detective",d:"Adivina 10 personajes",ok:()=>(D.wh||0)>=10},
  {id:"who2",e:"💡",t:"Ojo de águila",d:"Adivina 5 personajes con solo 1 o 2 pistas",ok:()=>(D.whq||0)>=5},
  {id:"tf20",e:"🔎",t:"Cazador de mitos",d:"Acierta 20 afirmaciones en Verdadero o Falso",ok:()=>(D.tfo||0)>=20},
  {id:"tfp",e:"✅",t:"Ojo clínico",d:"Acierta 10 de 10 en Verdadero o Falso",ok:()=>(D.tfp||0)>=1},
  {id:"tor1",e:"🎟️",t:"Competidor",d:"Juega un torneo completo con amigos",ok:()=>(D.tor||0)>=1},
  {id:"torw",e:"🥇",t:"Campeón",d:"Gana un torneo con amigos",ok:()=>(D.torw||0)>=1}
];
MEDALS.push(...J_MEDALS()); /* 2.0: medallas de los juegos nuevos */
function checkMedals(){const nw=[];for(const m of MEDALS)if(!D.medals[m.id]&&m.ok()){D.medals[m.id]=todayS();nw.push(m)}if(nw.length){sv();if(typeof jMedalFx==="function")setTimeout(()=>jMedalFx(nw),700)}return nw} /* 6.5: cada medalla nueva se anuncia con su animación */
const AVC=["#2f6fe4","#14814f","#d93a41","#8648d8","#587f0e","#c4510d","#0f847b","#c2308f"]; /* v4.6: los 8 colores dan 4,5:1 o más con la letra blanca (antes el ámbar y el verde se leían mal) */
const avc=n=>AVC[Math.abs(hstr(String(n)))%AVC.length];
const ini=n=>(String(n).trim()[0]||"?").toUpperCase();
/* círculo de jugador: foto si la hay, si no la inicial del nombre */
const avCls=p=>okPic(p)?"av ph":typeof p==="string"&&p.startsWith("av:")?"av jem":"av"; /* 6.7.0: "av:id" = avatar de la colección (solo en tu propio perfil) */
const avIn=(n,p)=>okPic(p)?`<img src="${p}" alt="" draggable="false">`:typeof p==="string"&&p.startsWith("av:")&&typeof jAvtHTML==="function"?jAvtHTML(p.slice(3)):esc(ini(n));

/* ---------- sonido y vibración ---------- */
const Snd=(()=>{let c=null;
  const ctx=()=>{if(!c){try{c=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(c&&c.state==="suspended")c.resume().catch(()=>{});return c};
  const tone=(f,t,d,type="sine",v=.13,f2)=>{const x=ctx();if(!x)return;const o=x.createOscillator(),g=x.createGain(),s=x.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(x.destination);o.start(s);o.stop(s+d+.03)};
  const S={click:()=>tone(720,0,.045,"square",.035),
    ok:()=>[523.25,659.25,783.99].forEach((f,i)=>tone(f,i*.085,.18,"triangle",.16)),
    bad:()=>tone(233,0,.3,"sawtooth",.09,117),
    tick:()=>tone(1500,0,.022,"square",.03),
    time:()=>tone(880,0,.06,"square",.045),
    crown:()=>[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,i*.1,.3,"triangle",.17)),
    win:()=>[392,523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,i*.12,i==4?.7:.2,"triangle",.18)),
    lose:()=>[392,330,262].forEach((f,i)=>tone(f,i*.16,.24,"triangle",.13))};
  return{play(n){if(D.set.snd&&S[n]){try{S[n]()}catch(e){}}},unlock:ctx}})();
addEventListener("pointerdown",()=>Snd.unlock(),{once:true,passive:true});
const vib=p=>{if(D.set.vib&&navigator.vibrate){try{navigator.vibrate(p)}catch(e){}}};

/* ---------- leer en voz alta (con la voz en español del propio teléfono; sin internet ni servidores) ----------
   Se lee la pregunta con sus opciones o el versículo (RV 1909). El botón 🔊 enciende y apaga la lectura; se corta al responder, al cambiar de
   pantalla o si la app pasa a segundo plano. En Ajustes se puede activar la lectura automática y bajar la velocidad. */
const TTS_OK=typeof window.speechSynthesis==="object"&&!!window.speechSynthesis&&typeof window.SpeechSynthesisUtterance==="function";
const Tts={ok:TTS_OK,u:null,b:null,
  voice(){try{const es=(speechSynthesis.getVoices()||[]).filter(v=>/^es([-_]|$)/i.test(v.lang||"")),L=v=>String(v.lang).replace("_","-").toLowerCase();
    for(const p of["es-ar","es-us","es-mx","es-419","es-co","es-cl","es-uy","es-es"]){const f=es.find(v=>L(v)===p);if(f)return f}return es[0]||null}catch(e){return null}},
  stop(){if(!TTS_OK)return;this.u=null;if(this.b){this.b.classList.remove("on");this.b=null}try{speechSynthesis.cancel()}catch(e){}},
  say(text,btn,o={}){
    if(!TTS_OK||!text)return;this.stop();
    const u=new SpeechSynthesisUtterance(text),v=this.voice();u.lang=v&&v.lang?v.lang:"es-AR";if(v)u.voice=v;u.rate=o.rate||(D.set.vr?.8:1);if(o.pitch)u.pitch=o.pitch;
    const done=()=>{if(this.u===u){this.u=null;if(this.b){this.b.classList.remove("on");this.b=null}}};
    u.onend=done;u.onerror=done;this.u=u;if(btn){this.b=btn;btn.classList.add("on")}
    setTimeout(()=>{if(this.u===u){try{speechSynthesis.speak(u)}catch(e){done()}}},50)}, /* una pausa corta tras cancelar: algunos navegadores se comen la frase si no */
  toggle(text,btn,o){if(this.u&&this.b===btn){this.stop();return}this.say(text,btn,o)}};
/* textos para leer: «1 Juan 3:16» se dice «Primera de Juan, capítulo 3, versículo 16» */
function ttsRef(l){return String(l).replace(/^([123]) (Samuel|Reyes|Crónicas)\b/,(m,n,b)=>["Primero","Segundo","Tercero"][n-1]+" de "+b).replace(/^([123]) /,(m,n)=>["Primera","Segunda","Tercera"][n-1]+" de ")
  .replace(/(\d+):(\d+)-(\d+)/,"capítulo $1, versículos $2 al $3").replace(/(\d+):(\d+)/,"capítulo $1, versículo $2")}
const ttsVerse=(label,text)=>ttsRef(label)+". "+String(text).replace(/…/g,", ").replace(/\s+/g," ").trim();
const ttsCV=t=>String(t).replace(/(\d+):(\d+)-(\d+)/g,"capítulo $1, versículos $2 al $3").replace(/(\d+):(\d+)/g,"capítulo $1, versículo $2"); /* «3:16» lo dirían como una hora */
function ttsQuestion(q,o,gone=[]){ /* la pregunta (o el versículo con el hueco) y las opciones que siguen en juego */
  if(q.who){const n=G&&G.q===q&&G.wn?G.wn:1;return"¿Quién soy? "+q.cl.slice(0,n).map((c,i)=>"Pista "+(i+1)+": "+c.replace(/[«»]/g," ")).join(" ")+" "+o.map((x,i)=>gone.includes(i)?"":`Opción ${"ABCD"[i]}: ${x}.`).filter(Boolean).join(" ")}
  if(q.tf)return"¿Verdadero o falso? "+ttsCV(q.t.replace(/[«»]/g," "));
  const d=document.createElement("div");d.innerHTML=q.q;let pre="";const cz=d.querySelector(".czr");
  if(cz){pre=ttsRef(cz.textContent.replace(/^[^A-Za-z0-9ÁÉÍÓÚÑ¿¡]+/,"").replace(/\s*RV 1909\s*$/,""))+". ";cz.remove()}
  d.querySelectorAll(".blank").forEach(x=>x.textContent=" espacio en blanco ");
  const t=pre+ttsCV(d.textContent.replace(/[«»]/g," ").replace(/_{2,}/g," espacio en blanco ")).replace(/\s+/g," ").trim();
  return t+" "+o.map((x,i)=>gone.includes(i)?"":`Opción ${"ABCD"[i]}: ${ttsCV(x)}.`).filter(Boolean).join(" ")}
document.addEventListener("visibilitychange",()=>{if(document.hidden)Tts.stop()});
addEventListener("pagehide",()=>Tts.stop());

/* ---------- temporizador (se pausa si la app se oculta) ---------- */
const Tm={id:0,left:0,tot:0,last:0,tick:null,end:null,
  start(s,tick,end){this.stop();this.tot=this.left=s;this.last=performance.now();this.tick=tick;this.end=end;this.id=setInterval(()=>this.step(),100);tick&&tick(this.left,this.tot)},
  step(){const n=performance.now();if(document.hidden){this.last=n;return}this.left-=(n-this.last)/1000;this.last=n;if(this.left<=0){this.left=0;const e=this.end;this.stop();this.tick&&this.tick(0,this.tot);e&&e()}else this.tick&&this.tick(this.left,this.tot)},
  add(s){this.left+=s;this.tot=Math.max(this.tot,this.left)},
  stop(){clearInterval(this.id);this.id=0;this.pz=null},
  pause(){if(!this.id)return;const z={l:this.left,t:this.tot,k:this.tick,e:this.end};this.stop();this.pz=z},
  unpause(){const z=this.pz;this.pz=null;if(!z)return;this.start(z.l,z.k,z.e);this.tot=z.t;z.k&&z.k(z.l,z.t)}};
document.addEventListener("visibilitychange",()=>{Tm.last=performance.now()});

/* ---------- avisos, ventanas, confeti ---------- */
let toastT=0;
function toast(msg,o={}){const t=$("#toast");t.innerHTML=`<span>${msg}</span>${o.act?`<button type="button">${o.act}</button>`:""}`;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),o.ms||2600);
  if(o.act)$("button",t).onclick=()=>{t.classList.remove("on");o.fn&&o.fn()}}
const closeModal=()=>{const o=$("#modal");if(o){o.remove();Tm.unpause()}};
function modal(html,btns,cls){closeModal();const o=document.createElement("div");o.className="ov";o.id="modal";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
  o.innerHTML=`<div class="md2">${html}<div class="mbtns${cls?" "+cls:""}">${btns.map((b,i)=>`<button type="button" class="btn ${b.cls||""} sm" data-i="${i}">${b.t}</button>`).join("")}</div></div>`;
  document.body.appendChild(o);
  $$("button[data-i]",o).forEach(b=>b.onclick=()=>{const x=btns[+b.dataset.i];try{x.fn&&x.fn(o)}finally{if($("#modal")===o)closeModal()}});
  const f=$("input",o);if(f)f.focus();return o}
const confirmBox=(title,msg,okT,okFn,cls="red")=>modal(`<h3>${title}</h3><p>${msg}</p>`,[{t:"Cancelar",cls:"ghost"},{t:okT,cls,fn:okFn}]);
function confetti(n=140){if(REDUCED||D.set.an===0)return;if(D.set.an===1)n=Math.ceil(n*.5);if(LITE)n=Math.ceil(n*.4);const c=document.createElement("canvas");c.className="confetti";const W=c.width=innerWidth,H=c.height=innerHeight;document.body.appendChild(c);const x=c.getContext("2d");
  const cols=BLK.map(b=>b.c).concat(["#ffd466","#ffffff"]),T0=performance.now(),MAXT=LITE?3000:4500;
  const P=Array.from({length:n},()=>({x:W/2+(Math.random()-.5)*W*.4,y:H*.38,vx:(Math.random()-.5)*12,vy:-Math.random()*14-3,s:6+Math.random()*7,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0]}));
  /* cada trocito se dibuja con una sola matriz (sin save/restore) y los que ya cayeron fuera de la pantalla no se dibujan: menos trabajo para el celular */
  let last=T0;(function f(t){const dt=Math.min(32,t-last)/16;last=t;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);let alive=0;
    for(const p of P){p.vy+=.36*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.vx*=.995;if(p.y>=H+30)continue;alive++;
      const co=Math.cos(p.r),si=Math.sin(p.r);x.setTransform(co,si,-si,co,p.x,p.y);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6)}
    if(alive&&t-T0<MAXT)requestAnimationFrame(f);else c.remove()})(T0)}
async function shareTxt(text,url){
  try{if(navigator.share){await navigator.share(url?{text,url}:{text});return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(url?text+"\n"+url:text);toast("Copiado ✓ Ya puedes pegarlo")}catch(e){toast("No se pudo compartir")}}
const APPURL=location.origin+location.pathname.replace(/index\.html$/,"");

/* ---------- pantallas y botón «atrás» ---------- */
function view(html,name,cls=""){
  if(typeof jEscMark==="function")jEscMark(); /* el escenario de fantasía sigue solo si la pantalla nueva lo vuelve a pedir */
  if(typeof jReuLeave==="function")jReuLeave(name); /* 6.9.0: al salir del modo reunión, el celular vuelve a quedar derecho */
  Tts.stop();VIEW=name;A.className=cls;$$(".sheet").forEach(s=>s.remove());document.body.classList.remove("sheeted");
  A.innerHTML=`<div class="screen">${html}</div>`;window.scrollTo(0,0);try{A.focus({preventScroll:true})}catch(e){}
  if(TOPV.includes(name)&&name!=="home"){A.firstChild.insertAdjacentHTML("afterbegin",`<div class="tbar"><button type="button" class="ibtn mnu" aria-label="Abrir el menú">${ico("menu")}</button></div>`);$(".tbar .mnu").onclick=drawer}
  navPaint();rxBind();frPaint();chBadge();
  const qc=A.querySelector(".qcard"),bi=qc?parseInt(qc.style.getPropertyValue("--bi"),10):-1;setScene(qc&&!isNaN(bi)?bi:name in MENUSC?MENUSC[name]:-1)} /* la escena de fondo sigue al bloque de la pregunta; en las pantallas de preparación va el campamento o la pradera; si no, se apaga */
const TOPV=["home","modes","libros","stats","settings"];
/* navegación elegida en Configuración: barra inferior, solo menú lateral, botón de accesos rápidos o botón «Ver todo». El menú lateral (☰) está siempre arriba a la izquierda */
function navPaint(){const nv=$("#nav");if(!nv)return;const top=TOPV.includes(VIEW)&&!!A.firstChild,mode=D.set.nav,bar=top&&mode==="bar";
  nv.hidden=!bar;document.body.classList.toggle("hasnav",bar);let f=$("#fab");
  const want=top&&(mode==="rap"||mode==="full");document.body.classList.toggle("hasfab",want);
  if(!want){if(f)f.remove()}else{if(!f){f=document.createElement("button");f.type="button";f.id="fab";document.body.appendChild(f)}
    f.className="fab"+(mode==="full"?" full":"");f.innerHTML=mode==="full"?ico("grid")+"Ver todo":ico("grid")+"Accesos";f.onclick=()=>{Snd.play("click");if(mode==="full"){if(VIEW!=="modes")modos()}else quickSheet()}}
  if(bar)$$("#nav button").forEach(b=>b.classList.toggle("on",b.dataset.go===VIEW||(b.dataset.go==="more"&&VIEW==="settings")))}
const MENUSC={setup:6,menu:6,lobby:6,amigos:6,kids:7,kalbum:7};
function pushView(){try{if(!(history.state&&history.state.tb))history.pushState({tb:1},"")}catch(e){}}
function goHome(){const sub=history.state&&history.state.tb;VIEW="home";if(sub){try{history.back()}catch(e){}}home()}
function confirmExit(){confirmBox("¿Salir de la partida?","Se perderá el avance de esta partida.","Salir",goHome)}
addEventListener("popstate",()=>{if($(".drw")){ovClose();return}if($("#chp")){chClose();pushView();return}if(VIEW==="home")return;if(VIEW==="reu"&&typeof jReuBack==="function"){pushView();jReuBack();return}if(VIEW==="play"){pushView();confirmExit();return}home()});
let wl=null;
async function wake(on){try{if(on){if(!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}}else if(wl){const w=wl;wl=null;await w.release()}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&(G||R||RM||AR)&&!wl)wake(true)});
function stopAll(){wake(false);Tts.stop();Tm.stop();closeModal();if(G){clearTimeout(G.rtm);clearTimeout(G.adv);G=null}AR=null;if(R){clearTimeout(R.bt);R=null}if(RM){try{RM.leave()}catch(e){}RM=null;frBeat()}chReset();for(const k in PICS)delete PICS[k];for(const k in RXS)delete RXS[k];["rxr","rxl"].forEach(i=>{const e=$("#"+i);if(e)e.remove()})}
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);

const streakNow=()=>{const y=day(new Date(Date.now()-864e5));return D.last===todayS()||D.last===y?D.streak:0};
/* ============================================================
   INICIO
   ============================================================ */
const lk=i=>i>0&&!D.pass[i-1];
const miniWheel=()=>{let s='<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="49" fill="#7a4a00"/><circle r="46" fill="#fff6d6"/>';
  for(let i=0;i<6;i++){const a=(i*60-90)*Math.PI/180,b=((i+1)*60-90)*Math.PI/180;s+=`<path d="M0 0L${(42*Math.cos(a)).toFixed(1)} ${(42*Math.sin(a)).toFixed(1)}A42 42 0 0 1 ${(42*Math.cos(b)).toFixed(1)} ${(42*Math.sin(b)).toFixed(1)}Z" fill="${BLK[i].c}" stroke="#fff" stroke-width="1.5"/>`}
  return s+'<circle r="10" fill="#fff6d6" stroke="#7a4a00" stroke-width="2"/><path d="M-1.8-6h3.6v4.2h4.2v3.6h-4.2v6.6h-3.6v-6.6h-4.2v-3.6h4.2z" fill="#7a4a00"/></svg>'};
/* todos los modos, en un solo lugar: los usan el inicio (accesos rápidos), la pantalla «Jugar», el menú lateral y los enlaces */
const MG={solo:"Jugar solo",vers:"Con la Palabra",amigos:"Con amigos y familia"};
const MODES=[
  {id:"daily",g:"solo",c:"#e49b12",i:"star",t:"Desafío diario",s:"Desafío diario",d:()=>D.last===todayS()?"¡Completado! Vuelve mañana":"10 preguntas · una vez al día",off:()=>D.last===todayS(),tag:()=>D.last===todayS()?"":"Nuevo",
    go:()=>{if(D.last===todayS()){toast("Ya jugaste el desafío de hoy. ¡Vuelve mañana!");return}const q=shuffle(QSN,rng(hstr(todayS())));startGame(q,"daily")}},
  {id:"mix",g:"solo",c:"#8b47d9",i:"dice",t:"Partida rápida",s:"Rápida",d:()=>"10 preguntas al azar",go:()=>startGame(shuffle(inF()),"mix")},
  {id:"rush",g:"solo",c:"#d4531a",i:"timer",t:"Contrarreloj",s:"Contrarreloj",d:()=>D.rush?"Tu récord: "+D.rush+" aciertos":"60 segundos, ¡a toda!",go:()=>startGame(shuffle(inF()),"rush")},
  {id:"esc",g:"solo",c:"#a8641c",i:"ladder",t:"Escalera de la fe",s:"Escalera",d:()=>D.lad?"Tu récord: peldaño "+D.lad:"15 peldaños, ¡no te caigas!",tag:()=>D.lad?"":"Nuevo",go:()=>{Snd.play("click");ladGo()}},
  {id:"tf",g:"solo",c:"#c2308f",i:"tf",t:"Verdadero o Falso",s:"Verdadero o Falso",d:()=>"¿Es cierto o no? Decide y aprende",tag:()=>D.tfi?"":"Nuevo",go:()=>{Snd.play("click");tfGo()}},
  {id:"wh",g:"solo",c:"#6b46c1",i:"who",t:"Adivina el personaje",s:"Personajes",d:()=>"Pistas de a una: ¡mientras antes, más puntos!",tag:()=>D.whi?"":"Nuevo",go:()=>{Snd.play("click");whoGo()}},
  {id:"rev",g:"solo",c:"#0f8a8a",i:"refresh",t:"Repaso de errores",s:"Repaso",d:()=>{const n=missed().length;return n?n+" pregunta"+(n>1?"s":"")+" por repasar":"¡Sin errores pendientes!"},off:()=>!missed().length,go:()=>{const m=missed();if(m.length)startGame(shuffle(m),"rev");else toast("¡No tienes errores para repasar!")}},
  {id:"kd",g:"solo",c:"#e0732f",i:"smile",t:"Modo niños",s:"Niños",d:()=>"Preguntas fáciles, sin reloj"+(Tts.ok?" y con voz":""),go:()=>{Snd.play("click");kidsMenu()}},
  {id:"lib",g:"vers",c:"#2f6fe0",i:"map",t:"Mapa de la Biblia",s:"Mapa",d:()=>{const m=mapInfo();return m.stars+" de "+NBOOKS*3+" ⭐ · practica por libro"},go:()=>{Snd.play("click");libros()}},
  {id:"cz",g:"vers",c:"#b7791f",i:"pencil",t:"Completa el versículo",s:"Completa",d:()=>"Elige la palabra que falta",go:()=>{Snd.play("click");startCloze()}},
  {id:"az",g:"vers",c:"#7a4fd0",i:"puzzle",t:"Arma el versículo",s:"Arma",d:()=>"Toca las palabras en orden",go:()=>armaMenu()},
  {id:"rl",g:"amigos",c:"#c2308f",i:"wheel",t:"Ruleta de coronas",s:"Ruleta",d:()=>"Gira, responde y gana 3 coronas",go:()=>{Snd.play("click");rSetup()}},
  {id:"duel",g:"amigos",c:"#d93a40",i:"swords",t:"Duelo",s:"Duelo",d:()=>"Contra un rival, en este celular",go:()=>startGame(shuffle(inF()),"duel")},
  {id:"onl",g:"amigos",c:"#127850",i:"globe",t:"Con amigos",s:"En línea",d:()=>"Juega en línea",go:()=>{Snd.play("click");lobby()}},
  {id:"reu",g:"amigos",c:"#0f8a6a",i:"users",t:"Modo reunión",s:"Reunión",d:()=>"Equipos en un celular o en la tele",tag:()=>D.reuN?"":"Nuevo",go:()=>{Snd.play("click");jReunion()}},
  {id:"rt",g:"amigos",c:"#d9541e",i:"mail",t:"Reta a un amigo",s:"Reto",d:()=>"Juegas y le mandas el enlace",go:()=>retoMenu()}];
/* lugares que también pueden ir en los accesos rápidos */
const PLACES=[{id:"fr",i:"users",c:"#127850",t:"Mis amigos",s:"Amigos",go:()=>{Snd.play("click");amigos()}},{id:"stats",i:"medal",c:"#b7791f",t:"Logros y estadísticas",s:"Logros",go:()=>{Snd.play("click");stats()}},{id:"set",i:"gear",c:"#5a6890",t:"Configuración",s:"Ajustes",go:()=>{Snd.play("click");settings()}}];
const QITEMS=()=>[...MODES,...PLACES];
const qItem=id=>QITEMS().find(m=>m.id===id);
const mIcon=m=>`<span class="ic" style="--tc:${m.c}">${ico(m.i)}</span>`;
const modeTile=m=>{const off=m.off&&m.off(),tag=m.tag?m.tag():"";
  return`<button class="tile" id="${m.id}" ${off?'aria-disabled="true" data-off="1"':""} style="--tc:${m.c}">${mIcon(m)}<span class="tt"><b>${m.t}</b><small>${m.d()}</small></span>${tag?`<span class="tag">${tag}</span>`:""}</button>`};
const bindModes=root=>MODES.forEach(m=>{const b=$("#"+m.id,root);if(b)b.onclick=()=>m.go()});
function quickRow(){const it=D.set.qk.map(qItem).filter(Boolean);
  return`<h2 class="h2">Accesos rápidos <button type="button" class="lnk" id="qke">Cambiar</button></h2><div class="qk">${it.map(m=>`<button type="button" class="qb" data-q="${m.id}" style="--tc:${m.c}"><span class="qi">${ico(m.i)}</span><span>${m.s}</span></button>`).join("")}${it.length<4?`<button type="button" class="qb add" id="qka"><span class="qi">${ico("plus")}</span><span>Agregar</span></button>`:""}</div>`}
function bindQuick(root,after){$$("[data-q]",root).forEach(b=>b.onclick=()=>{after&&after();const m=qItem(b.dataset.q);if(m)m.go()})}
/* 2.0: el inicio nuevo está en juegos.js (jHome); el de la 5.0 queda acá por si hace falta volver */
function home(){jHome()}
function homeV5(){
  stopAll();
  const rk=rank(),me=D.name||"Jugador",vr=verseOfDay(),acc=D.tot?Math.round(100*D.ok/D.tot):0,done=D.last===todayS();
  const canInstall=!standalone()&&(IP||isIOS);
  view(`
  <div class="hero">${heroArt()}<header class="top"><button class="ibtn mnu" id="mnu" aria-label="Abrir el menú">${ico("menu")}</button><div class="brand"><img src="icons/icon-192.png" alt="" width="40" height="40"><b>Trivia Bíblica</b></div>
    <button class="ibtn" id="snd" aria-label="${D.set.snd?"Silenciar":"Activar sonido"}">${ico(D.set.snd?"sound":"mute")}</button>
    <button class="ibtn" id="pers" aria-label="Personalizar el estilo">${ico("brush")}</button></header></div>
  <section class="card"><div class="prof"><div class="avw" style="--rkc:${RKC[rk.i]}"><button class="${avCls(D.pic)}" id="avb" style="--avc:${avc(me)}" aria-label="Elegir mi foto de perfil">${avIn(me,D.pic)}</button><span class="cam" aria-hidden="true">📷</span></div>
    <div style="min-width:0"><button class="nm" id="nmb" type="button" aria-label="Cambiar mi nombre">${esc(me)}</button><div class="rk">${rk.e} ${rk.n}</div><div class="xp"><i style="--w:${rk.pct}%"></i></div>
    <div class="xpl"><span>${D.pts.toLocaleString("es")} pts</span><span>${rk.next?"Sigue: "+rk.next:"¡Rango máximo!"}</span></div></div></div>
    <div class="stats3"><div class="st3"><b>🔥 ${streakNow()}</b><span>Racha diaria</span></div><div class="st3"><b>👑 ${D.crowns}</b><span>Coronas</span></div><div class="st3"><b>${acc}%</b><span>Aciertos</span></div></div></section>
  <button class="btn gold play" id="go"><span class="pl">${ico("play")}</span><span><b>Partida rápida</b><small>10 preguntas al azar${F<0?"":" de "+BLK[F].s}</small></span></button>
  ${quickRow()}
  <section class="vod"><small>Versículo del día</small><p>«${esc(vr.t.replace(/^\(\d+:\d+\)\s*/,""))}»</p><div class="vr"><span class="vref">${esc(vr.r)} · RV 1909</span><span class="vact">${rvrOn(vr.r)?'<button id="vrd" type="button">Leer</button>':`<a href="${vr.url}" target="_blank" rel="noopener">Leer ↗</a>`}${Tts.ok?'<button id="vsp" type="button" aria-label="Escuchar el versículo">🔊</button>':""}<button id="vsh" type="button" aria-label="Compartir versículo como imagen">Compartir</button></span></div></section>
  <button class="cta" id="rlc">${miniWheel()}<div><b>Ruleta de coronas</b><span>Gira, responde y gana 3 coronas</span></div></button>
  <button class="btn ghost allm" id="allm">${ico("grid")}Ver todos los modos y niveles</button>
  ${canInstall?`<button class="tile" id="inst" style="width:100%;margin-top:.7rem"><span class="ic" style="--tc:#2f6fe0">📲</span><span class="tt"><b>Instalar la app</b><small>Ábrela desde tu pantalla de inicio, incluso sin internet</small></span></button>`:""}
  <p class="hlp"><button type="button" id="hlp" class="lnk">❓ Cómo jugar</button>${done?"":' · <button type="button" id="dlh" class="lnk">⭐ El desafío de hoy te espera</button>'}</p>`,"home");
  $("#mnu").onclick=drawer;$("#pers").onclick=()=>{Snd.play("click");settings("ap")};
  $("#snd").onclick=()=>{D.set.snd=D.set.snd?0:1;sv();Snd.play("click");home()};
  $("#hlp").onclick=help;if($("#dlh"))$("#dlh").onclick=()=>qItem("daily").go();
  $("#avb").onclick=()=>pickPhoto(home);
  $("#nmb").onclick=()=>askName(home);
  $("#vsh").onclick=()=>shareVerse(vr.r,vr.t.replace(/^\(\d+:\d+\)\s*/,""));
  if($("#vsp"))$("#vsp").onclick=()=>Tts.toggle(ttsVerse(vr.r,vr.t.replace(/^\(\d+:\d+\)\s*/,"")),$("#vsp"));
  if($("#vrd"))$("#vrd").onclick=()=>rvrRead(vr.r);
  $("#go").onclick=()=>qItem("mix").go();
  $("#rlc").onclick=()=>qItem("rl").go();
  $("#allm").onclick=()=>{Snd.play("click");modos()};
  bindQuick(A);$("#qke").onclick=()=>{Snd.play("click");settings("qk")};if($("#qka"))$("#qka").onclick=()=>{Snd.play("click");settings("qk")};
  if($("#inst"))$("#inst").onclick=installApp;
}
/* pantalla «Jugar»: niveles, tema y todos los modos, agrupados */
let MF="all";
function modos(){jGames()}
function modosV5(){
  if(VIEW!=="modes")pushView();
  const grp=g=>`<h2 class="h2">${MG[g]}</h2><div class="tiles">${MODES.filter(m=>m.g===g).map(modeTile).join("")}</div>`;
  view(`<h1 class="h1">Elige cómo jugar</h1><p class="sub">Todos los modos en un solo lugar</p>
  <div class="seg mf" role="group" aria-label="Mostrar">${[["all","Todos"],["solo","Solo"],["vers","Versículos"],["amigos","Amigos"]].map(([v,t])=>`<button type="button" data-mf="${v}" class="${MF===v?"on":""}" aria-pressed="${MF===v}">${t}</button>`).join("")}</div>
  ${MF==="all"||MF==="solo"?`<h2 class="h2">Niveles <small>10 preguntas · saca 7 para avanzar</small></h2>
  <div class="lvls">${LN.map((n,i)=>{const s=D.st[n]||[0,0],l=lk(i);return`<button class="lv" data-l="${i}" style="--lc:${LC[i]}" ${l?"disabled":""}><i>${ico(l?"lock":"lv"+i)}</i><b>${n}</b><small>${l?"Saca 7/10 en "+LN[i-1]:s[1]?Math.round(100*s[0]/s[1])+"% aciertos":"Sin jugar"}</small></button>`}).join("")}</div>
  <h2 class="h2">Tema <small>niveles, rápida, duelo y contrarreloj</small></h2>
  <div class="pills" role="group" aria-label="Filtrar por bloque"><button class="pill ${F<0?"on":""}" data-f="-1">📖 Toda la Biblia</button>${BLK.map((b,i)=>`<button class="pill ${F===i?"on":""}" data-f="${i}">${b.e} ${b.s}</button>`).join("")}</div>`:""}
  ${(MF==="all"?Object.keys(MG):[MF]).map(grp).join("")}`,"modes");
  tintTiles();bindModes(A);
  $$("[data-mf]").forEach(b=>b.onclick=()=>{MF=b.dataset.mf;Snd.play("click");modos()});
  $$(".lv").forEach(b=>b.onclick=()=>{const l=+b.dataset.l;startGame(pool(l),String(l))});
  $$(".pill[data-f]").forEach(b=>b.onclick=()=>{F=+b.dataset.f;Snd.play("click");modos()});
  frPaint()}
/* ---------- menú lateral y hoja de accesos rápidos ---------- */
function ovClose(){const o=$(".drw");if(!o)return;o.classList.add("out");const f=o.dataset.from;setTimeout(()=>o.remove(),LITE||D.set.an===0?0:180);if(f){const b=$("#"+f)||$(".mnu");try{b&&b.focus()}catch(e){}}}
function ovOpen(cls,html,from){ovClose();const o=document.createElement("div");o.className="drw "+cls;o.dataset.from=from||"";o.innerHTML=`<div class="drb"></div>${html}`;document.body.appendChild(o);pushView();
  $(".drb",o).onclick=()=>history.back();o.addEventListener("keydown",e=>{if(e.key==="Escape")history.back()});
  const c=$(".drx",o);if(c)c.onclick=()=>history.back();setTimeout(()=>{const f=$(".drp button",o);try{f&&f.focus()}catch(e){}},30);return o}
const go2=fn=>()=>{ovClose();Snd.play("click");setTimeout(fn,0)};
function drawer(){
  const me=D.name||"Jugador",rk=rank(),L=(i,t,id)=>`<button type="button" class="ln${VIEW===id?" on":""}" data-ln="${id}">${ico(i)}<span>${t}</span></button>`;
  const o=ovOpen("side",`<nav class="drp" aria-label="Menú"><div class="drh"><span class="${avCls(jMyPic())}${jMyFr()}" style="--avc:${avc(me)}">${avIn(me,jMyPic())}</span><div><b>${esc(me)}</b><small>${rk.e} ${rk.n}</small></div><button type="button" class="ibtn drx" aria-label="Cerrar el menú">${ico("close")}</button></div>
    ${L("home","Inicio","home")}
    <div class="gr">Jugar</div>${L("grid","Todos los modos y niveles","modes")}${L("smile","Modo niños","kd")}${L("globe","Con amigos en línea","onl")}${L("wheel","Ruleta de coronas","rl")}
    <div class="gr">Aprender</div>${L("map","Mapa de la Biblia","libros")}${L("book","Versículos","vers")}${L("refresh","Repaso de errores","rev")}
    <div class="gr">Tú</div>${L("medal","Logros y estadísticas","stats")}${L("users","Mis amigos","fr")}${L("gear","Configuración","settings")}${L("tf","Cómo jugar","help")}</nav>`,"mnu");
  const act={home:()=>{if(VIEW!=="home")goHome()},modes:()=>{MF="all";modos()},vers:()=>{MF="vers";modos()},libros,stats,settings:()=>settings(),help,fr:()=>amigos()};
  $$("[data-ln]",o).forEach(b=>b.onclick=()=>{const k=b.dataset.ln;ovClose();Snd.play("click");setTimeout(()=>{if(act[k])act[k]();else{const m=qItem(k);if(m)m.go()}},0)})}
function quickSheet(){
  const it=D.set.qk.map(qItem).filter(Boolean);
  const o=ovOpen("quick",`<section class="drp" aria-label="Accesos rápidos"><div class="drh"><b>Accesos rápidos</b><button type="button" class="ibtn drx" aria-label="Cerrar">${ico("close")}</button></div>
    <div class="qk">${[{id:"home",i:"home",c:"#2f6fe0",s:"Inicio"},{id:"all",i:"grid",c:"#5a6890",s:"Todos"},...it].map(m=>`<button type="button" class="qb" data-qs="${m.id}" style="--tc:${m.c}"><span class="qi">${ico(m.i)}</span><span>${m.s}</span></button>`).join("")}</div>
    <button type="button" class="btn ghost sm" id="qsc">Cambiar mis accesos</button></section>`,"fab");
  $$("[data-qs]",o).forEach(b=>b.onclick=()=>{const k=b.dataset.qs;ovClose();Snd.play("click");setTimeout(()=>{if(k==="home"){if(VIEW!=="home")goHome()}else if(k==="all")modos();else{const m=qItem(k);if(m)m.go()}},0)});
  $("#qsc",o).onclick=go2(()=>settings("qk"))}
const inF=()=>QS.filter(q=>F<0||q.b===F);
const pool=l=>{const b=inF();return[...shuffle(b.filter(q=>q.l===l)),...shuffle(b.filter(q=>q.l!==l))]};
async function installApp(){
  if(IP){IP.prompt();try{const r=await IP.userChoice;if(r.outcome==="accepted")toast("¡Instalando! 🎉")}catch(e){}IP=null;if(VIEW==="home")home();return}
  modal(`<h3>Instalar la app</h3><p>${isIOS?"En iPhone/iPad: toca el botón <b>Compartir</b> (el cuadrado con la flecha) y elige <b>«Añadir a pantalla de inicio»</b>.":"En Android: abre el menú <b>⋮</b> del navegador y elige <b>«Instalar aplicación»</b> o <b>«Añadir a pantalla de inicio»</b>."}</p>`,[{t:"Entendido",cls:"gold"}])}
/* ---------- foto de perfil: elegir de la galería, recortar al centro y achicar ---------- */
function squareJpeg(src,n,q){
  const w=src.naturalWidth||src.width,h=src.naturalHeight||src.height,s=Math.min(w,h),c=document.createElement("canvas");
  c.width=c.height=n;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,n,n);
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
  x.drawImage(src,(w-s)/2,(h-s)/2,s,s,0,0,n,n);return c.toDataURL("image/jpeg",q)}
function loadImg(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();
  i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error("img"))};i.src=u})}
/* si la foto tiene mucho detalle (una captura con texto, por ejemplo) se baja la calidad hasta que quede liviana */
function fitJpeg(img,n,qs,max){let u="";for(const q of qs){u=squareJpeg(img,n,q);if(u.length<=max)break}return u}
/* dos tamaños: 160 px para verte bien tú, 80 px para mandar a los amigos (pesa ~2-4 KB) */
async function setPhoto(file){
  try{const img=await loadImg(file);if(!(img.naturalWidth>0&&img.naturalHeight>0))throw 0;
    const big=fitJpeg(img,160,[.82,.7,.58,.46,.36],24000),small=fitJpeg(img,80,[.7,.55,.42,.3],6000);if(!okPic(big)||!okPic(small,12000))throw 0;
    D.pic=big;D.picS=small;if(D.cos&&D.cos.av)D.cos.av=""; /* eligió una foto nueva: se ve la foto, no el avatar */sv();return true}
  catch(e){toast("No se pudo usar esa foto. Prueba con otra.");return false}}
function pickPhoto(after){
  const f=$("#pf");if(!f)return;f.value="";
  f.onchange=async()=>{const file=f.files&&f.files[0];if(!file)return;const ok=await setPhoto(file);f.value="";if(ok){Snd.play("ok");toast("Foto guardada ✓");after&&after()}};
  f.click()}
function dropPhoto(after){D.pic="";D.picS="";sv();toast("Foto quitada");after&&after()}
function askName(after){
  modal(`<h3>¿Cómo te llamas?</h3><p>Tu nombre se usa en la ruleta y en las salas con amigos.</p><input id="nmi" maxlength="14" autocomplete="nickname" placeholder="Tu nombre" value="${esc(D.name||"")}">`,
    [{t:"Ahora no",cls:"ghost",fn:()=>{D.skipName=1;sv();after&&after()}},{t:"Guardar",cls:"gold",fn:()=>{const v=($("#nmi")||{}).value;D.name=(v||"").trim().slice(0,14);sv();after&&after()}}]);
  const i=$("#nmi");if(i){i.focus();i.onkeydown=e=>{if(e.key==="Enter"){const b=$$(".mbtns button")[1];b&&b.click()}}}}

/* ============================================================
   LOGROS
   ============================================================ */
function statsHTML(){
  const rk=rank(),acc=D.tot?Math.round(100*D.ok/D.tot):0,got=MEDALS.filter(m=>D.medals[m.id]).length;
  return`<h1 class="h1">Tu progreso</h1><p class="sub">${rk.e} ${rk.n}${rk.next?" · siguiente: "+rk.next:""}</p>
  <div class="card"><div class="xp" style="height:.8rem"><i style="--w:${rk.pct}%"></i></div><div class="xpl"><span>${D.pts.toLocaleString("es")} puntos</span><span>${rk.pct}%</span></div></div>
  <button type="button" class="btn gold" id="shp" style="margin-top:.9rem">📣 Compartir mi progreso</button>
  <div class="sgrid" style="margin-top:1.3rem">${[["#5aa2ff","🎮",D.games,"Partidas"],["#35c98a","✅",D.ok,"Respuestas correctas"],["#ffb940","🎯",acc+"%","Precisión"],["#ff7a3d","🔥",D.best,"Mejor racha diaria"],["#f5b82e","👑",D.crowns,"Coronas ganadas"],["#a06bff","🏆",D.wins,"Ruletas ganadas"],["#ee8a2e","🥇",D.torw||0,"Torneos ganados"],["#2cc2b3","🕵️",D.wh||0,"Personajes adivinados"]].map(([c,e,v,l])=>`<div class="sbox" style="--sc:${c}"><i class="sbi${l==="Precisión"?" pr":""}">${l==="Precisión"?`<s style="--p:${acc}"></s>`:""}${e}</i><div><b>${v}</b><span>${l}</span></div></div>`).join("")}</div>
  <h2 class="h2">Aciertos por bloque</h2><div class="card">${BLK.map((b,i)=>{const s=D.bk[i]||[0,0],p=s[1]?Math.round(100*s[0]/s[1]):0;return`<div class="bk" style="--cc:${b.c};--w:${p}%"><span>${b.e}</span><div><div style="margin-bottom:.25rem">${b.n}</div><div class="bar"><i></i></div></div><em>${s[1]?p+"%":"—"}</em></div>`}).join("")}</div>
  <h2 class="h2">Logros <small>${got} de ${MEDALS.length}</small></h2>
  <div class="medals">${MEDALS.map(m=>`<div class="md ${D.medals[m.id]?"on":"off"}"><i>${m.e}</i><b>${m.t}</b><small>${m.d}</small></div>`).join("")}</div>`}
function stats(){
  if(VIEW!=="stats")pushView();view(jProfileHTML()+statsHTML().replace('<h1 class="h1">Tu progreso</h1>','<h2 class="h2" style="margin-top:.4rem">Tu progreso</h2>'),"stats");
  $("#shp").onclick=()=>{Snd.play("click");shareProgress()};
  const pa=$("#jpav");if(pa)pa.onclick=()=>pickPhoto(stats);$$("[data-fg]").forEach(b=>b.onclick=()=>{Snd.play("click");jCover(b.dataset.fg)});const pi=$("#jpinv");if(pi)pi.onclick=()=>{Snd.play("click");jInventory()};const pw=$("#jpwh");if(pw)pw.onclick=()=>{Snd.play("click");jWheels()};const pv=$("#jpvit");if(pv)pv.onclick=()=>{Snd.play("click");jVitrina()};const pk=$("#jprk");if(pk)pk.onclick=()=>{Snd.play("click");jRanking()};const pc=$("#jpcol");if(pc)pc.onclick=()=>{Snd.play("click");jColeccion()};
}

/* ============================================================
   AJUSTES Y AYUDA
   ============================================================ */
/* ---------- copia de seguridad: un código con el progreso (sin foto ni clave) ----------
   TBP1z.<datos comprimidos>.<control>   (z = comprimido; u = sin comprimir, si el teléfono no sabe comprimir).
   Al recuperar se valida todo, campo por campo: lo que no es un dato conocido y razonable se descarta. */
const BK_NUM=["pts","streak","best","fixed","rush","games","ok","tot","wins","crowns","perfect","duels","online","combo","cz","arm","armP","ret","kg","lad","wh","whq","tor","torw","tfo","tfg","tfp"];
const bkHash=s=>{let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36).padStart(7,"0")};
const b64e=u=>{let s="";u.forEach(c=>s+=String.fromCharCode(c));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const b64d=t=>{t=t.replace(/-/g,"+").replace(/_/g,"/");while(t.length%4)t+="=";const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const bkZip=async(u,Cls)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new Cls("deflate-raw"))).arrayBuffer());
async function bkMake(){
  const o={};jProg();BK_NUM.concat(["last","st","pass","name","miss","bk","bq","bs","medals","set","kst"],J_BK).forEach(k=>{if(D[k]!==undefined)o[k]=D[k]});
  const json=JSON.stringify(o),raw=new TextEncoder().encode(json);let mode="u",body=raw;
  if(typeof CompressionStream==="function"){try{body=await bkZip(raw,CompressionStream);mode="z"}catch(e){body=raw}}
  return"TBP1"+mode+"."+b64e(body)+"."+bkHash(json)}
function bkClean(o){
  if(!o||typeof o!=="object"||Array.isArray(o))throw Object.assign(new Error("x"),{why:"el código no trae datos de la app"});
  const n=(v,max=1e8)=>Number.isFinite(+v)?Math.max(0,Math.min(max,Math.floor(+v))):0,R=DEF();
  BK_NUM.forEach(k=>R[k]=n(o[k]));R.lad=Math.min(15,R.lad);
  R.last=/^\d{4}-\d{2}-\d{2}$/.test(o.last)?o.last:"";
  R.name=String(o.name||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,14);
  const pairs=(src,keys)=>{const r={};if(src&&typeof src==="object")keys.forEach(k=>{const a=src[k];if(Array.isArray(a))r[k]=[n(a[0],1e6),n(a[1],1e6)]});return r};
  R.st=pairs(o.st,LN);R.bk=pairs(o.bk,["0","1","2","3","4","5"]);
  R.pass=[0,1,2].map(i=>o.pass&&(o.pass[i]===1||o.pass[i]===true)?1:0);
  const ids=new Set(QS.map(q=>q.id));R.miss={};
  if(o.miss&&typeof o.miss==="object")Object.keys(o.miss).filter(k=>ids.has(k)).slice(0,150).forEach(k=>R.miss[k]=n(o.miss[k],4e12));
  R.bq={};if(o.bq&&typeof o.bq==="object"&&!Array.isArray(o.bq))Object.keys(BQS).forEach(k=>{const a=o.bq[k];if(!Array.isArray(a))return;const ok=new Set(BQS[k].map(sid)),ids=[...new Set(a.filter(x=>typeof x==="string"&&ok.has(x)))];if(ids.length)R.bq[k]=ids});
  R.bs=null;if(o.bs&&typeof o.bs==="object"&&!Array.isArray(o.bs)){R.bs={};Object.keys(BQS).forEach(k=>{const v=Math.floor(+o.bs[k]);if(v>=1)R.bs[k]=Math.min(3,v)})} /* estrellas del mapa (si el código es de una versión vieja, se calculan al recuperar) */
  R.kst=Array.isArray(o.kst)?[...new Set(o.kst.filter(i=>Number.isInteger(i)&&i>=0&&i<KST.length))].sort((a,b)=>a-b):[];
  R.medals={};if(o.medals&&typeof o.medals==="object")MEDALS.forEach(m=>{if(o.medals[m.id])R.medals[m.id]=String(o.medals[m.id]).replace(/[^\d-]/g,"").slice(0,10)});
  const s=o.set&&typeof o.set==="object"?o.set:{};
  R.set={snd:s.snd===0||s.snd===false?0:1,vib:s.vib===0||s.vib===false?0:1,mus:s.mus===0||s.mus===false?0:1,big:s.big===2?2:s.big===1||s.big===true?1:0,tts:s.tts===1||s.tts===true?1:0,vr:s.vr===1||s.vr===true?1:0,kv:s.kv===0||s.kv===false?0:1,fon:s.fon===0||s.fon===false?0:1,theme:["auto","light","dark"].includes(s.theme)?s.theme:"auto",time:[0,15,30].includes(+s.time)?+s.time:15,rv:Object.keys(RVN).includes(s.rv)?s.rv:"bt",vt:s.vt==="rv"?"rv":"ntv",
    st:["cel","gam","ele","com","cri","per","aur","cie"].includes(s.st)?s.st:"com",ac:["oro","zafiro","esmeralda","granate","violeta"].includes(s.ac)?s.ac:"oro",nav:["bar","lat","rap","full"].includes(s.nav)?s.nav:"bar",an:[0,1,2].includes(s.an)?s.an:2,
    qk:Array.isArray(s.qk)?[...new Set(s.qk.filter(x=>typeof x==="string"&&/^[a-z]{2,6}$/.test(x)))].slice(0,8):["daily","rl","esc","onl"]};
  jBkClean(o,R); /* 2.0: monedas, historial, récords, favoritos, torre… */
  return R}
async function bkRead(code){
  const m=String(code||"").match(/TBP1([zu])\.([A-Za-z0-9_\-\s]+)\.([0-9a-z]{7})/);
  if(!m)throw Object.assign(new Error("x"),{why:/TBP1[zu]\./.test(String(code||""))?"el código está incompleto (se cortó al copiarlo)":"no parece un código de la app (tiene que empezar con TBP1)"});
  let body;try{body=b64d(m[2].replace(/\s+/g,""))}catch(e){throw Object.assign(new Error("x"),{why:"el código está dañado"})}
  if(m[1]==="z"){if(typeof DecompressionStream!=="function")throw Object.assign(new Error("x"),{why:"este teléfono no puede abrir códigos comprimidos"});
    try{body=await bkZip(body,DecompressionStream)}catch(e){throw Object.assign(new Error("x"),{why:"el código está incompleto o dañado"})}}
  const json=new TextDecoder().decode(body);
  if(bkHash(json)!==m[3])throw Object.assign(new Error("x"),{why:"el código está incompleto (se cortó al copiarlo)"});
  let o;try{o=JSON.parse(json)}catch(e){throw Object.assign(new Error("x"),{why:"el código está dañado"})}
  return bkClean(o)}
const bkSum=R=>`<b>${esc(R.name||"Sin nombre")}</b> · ${R.pts} puntos · ${R.games} partidas · ${R.coins||0} monedas · ${Object.keys(R.medals).length} logros`;
function bkShow(code){ /* si el teléfono no deja copiar solo, se muestra el código para copiarlo a mano */
  const o=modal(`<h3>💾 Tu código</h3><p>Mantén apretado el texto, elige «Copiar» y guárdalo en un lugar seguro (por ejemplo, en un mensaje para ti mismo).</p><textarea class="bkt" id="bkO" readonly rows="6"></textarea>`,[{t:"Listo",cls:"gold"}]);
  const t=$("#bkO",o);t.value=code;t.focus();t.select()}
async function bkCopy(){
  let c;try{c=await bkMake()}catch(e){toast("No se pudo armar el código");return}
  try{await navigator.clipboard.writeText(c);toast("Código copiado ✓ Guárdalo en un lugar seguro",{ms:4200})}catch(e){bkShow(c)}}
async function bkSend(){
  let c;try{c=await bkMake()}catch(e){toast("No se pudo armar el código");return}
  try{if(navigator.share){await navigator.share({title:"Mi progreso de Trivia Bíblica",text:c});return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(c);toast("Código copiado ✓ Guárdalo en un lugar seguro",{ms:4200})}catch(e){bkShow(c)}}
function bkRestore(prefill="",err=""){
  modal(`<h3>📥 Recuperar progreso</h3><p>Pega el código que guardaste (empieza con TBP1).</p>
    <textarea class="bkt" id="bkT" rows="5" placeholder="TBP1z.…" autocomplete="off" autocapitalize="none" spellcheck="false"></textarea>
    ${err?`<p class="note bad" id="bkE" role="alert">${esc(err)}</p>`:""}`,
   [{t:"Cancelar",cls:"ghost"},{t:"Revisar",cls:"gold",fn:o=>{const v=$("#bkT",o).value;
     bkRead(v).then(R=>bkConfirm(R),e=>bkRestore(v,"No se pudo recuperar: "+(e&&e.why||"el código no es válido")+"."))}}]);
  const t=$("#bkT");t.value=prefill;t.focus()}
function bkConfirm(R){
  const now=Object.keys(D.medals).length;
  modal(`<h3>📥 ¿Recuperar este progreso?</h3><p>${bkSum(R)}</p>
    <p>Ahora en este celular: ${D.pts} puntos, ${D.games} partidas, ${now} logros. Al recuperar, ese progreso se <b>reemplaza</b> por el del código.</p>
    ${R.pts<D.pts?'<p class="note bad"><b>Ojo:</b> el código tiene menos puntos que tu progreso actual.</p>':""}`,
   [{t:"Cancelar",cls:"ghost"},{t:"Sí, recuperar",cls:"gold",fn:()=>bkApply(R)}])}
function bkApply(R){
  const prev=JSON.stringify(D);
  const ls={lite:D.set.lite,liteA:D.set.liteA,liteT:D.set.liteT};
  D=Object.assign(DEF(),R,{pic:D.pic,picS:D.picS,yvk:D.yvk,fid:D.fid,fr:D.fr,fsh:D.fsh}); /* la foto, la clave y los amigos de este celular se quedan */
  D.set=Object.assign({},D.set,ls); /* y el Modo fluido también: depende de lo rápido que sea ESTE celular */
  bsMigrate();sv();applyTheme();
  modal(`<h3>✅ Progreso recuperado</h3><p>${bkSum(R)}</p><p>Se guardó en este celular.</p>`,
   [{t:"Deshacer",cls:"ghost",fn:()=>{D=Object.assign(DEF(),JSON.parse(prev));sv();applyTheme();toast("Volviste a tu progreso anterior");goHome()}},{t:"Listo",cls:"gold",fn:goHome}])}

const STYLES=[["com","Combinado","Lo mejor de los tres","linear-gradient(135deg,#0b1536 0%,#0b1536 45%,#f6c350 45%,#f6c350 62%,#3b3b97 62%,#3b3b97 100%)"],["cel","Celestial","Cielo y luz","radial-gradient(70% 90% at 50% 105%,#f3d48b,#8c5bd0 45%,#17154f 75%,#060821)"],["gam","Épico","Tipo videojuego","linear-gradient(125deg,#15161e 0%,#15161e 48%,#ff9a2e 48%,#ff9a2e 58%,#2b3040 58%,#2b3040 100%)"],["ele","Elegante","Limpio y sereno","linear-gradient(90deg,#ffffff 0%,#ffffff 60%,#17265c 60%,#17265c 100%)"],["cri","Cristal","Vidrio y aurora","linear-gradient(135deg,#4f46e5 0%,#a855f7 45%,#ec4899 70%,#22d3ee 100%)"],["per","Pergamino","Papel antiguo y oro","linear-gradient(135deg,#fbf4e3 0%,#ecd7a8 55%,#7a4f10 55%,#7a4f10 100%)"],["aur","Aurora","Colores vivos","linear-gradient(160deg,#3b1d8f 0%,#6d28d9 45%,#db2777 100%)"],["cie","Cielo","Claro y celeste","linear-gradient(180deg,#ffffff 0%,#d6ecff 55%,#2563eb 55%,#2563eb 100%)"]]; /* 6.10.0: cuatro estilos nuevos. Pergamino y Cielo son claros; Cristal y Aurora, oscuros: el tema lo pone el estilo */
const ACCS=[["oro","Dorado","#f6c350"],["zafiro","Zafiro","#5b9bff"],["esmeralda","Esmeralda","#3fcf92"],["granate","Granate","#f07a78"],["violeta","Violeta","#b38cff"]];
const navHint=()=>({bar:"Una barra abajo con Inicio, Jugar, Mapa, Logros y Más.",lat:"Sin barra abajo: todo está en el menú ☰, arriba a la izquierda.",rap:"Un botón abajo a la derecha abre tus accesos rápidos.",full:"Un botón abajo abre la lista completa de modos."})[D.set.nav];
const liteHint2=()=>`«Livianos» quita fondos, brillos y sombras grandes para que todo vaya más suave en celulares lentos. <b>Ahora: ${LITE?"livianos":"completos"}</b>${D.set.lite===0&&LITE?" (la app notó que este celular es lento)":""}.`;
function settingsHTML(){
  const s=D.set,inst=!standalone()&&(IP||isIOS);
  const sh=(c,e,t,d)=>`<div class="srow sch" style="--ic:${c}"><i class="sci" aria-hidden="true">${e}</i><div><b>${t}</b><small>${d}</small></div></div>`;
  const sw=(id,on,t,sm)=>`<div class="srow"><div><b>${t}</b><small>${sm}</small></div><button class="switch" role="switch" id="${id}" aria-checked="${!!on}" aria-label="${t}"></button></div>`;
  return`<h1 class="h1">Ajustes</h1><p class="sub">Personaliza tu experiencia</p>
  <div class="card"><div class="srow" style="padding-top:0"><span class="${avCls(D.pic)}" id="sav" style="--avc:${avc(D.name||"Jugador")}">${avIn(D.name||"Jugador",D.pic)}</span><div style="flex:1;min-width:0"><b>Foto de perfil</b><small>La ven tus amigos en la ruleta, los duelos y las salas</small></div></div>
  <div class="two"><button class="btn ghost sm" id="sPic">📷 ${D.pic?"Cambiar foto":"Elegir foto"}</button><button class="btn ghost sm" id="sPicX" ${D.pic?"":"disabled"}>Quitar foto</button></div>
  <label class="lbl" for="sname">Mi nombre</label><input id="sname" maxlength="14" placeholder="Tu nombre" value="${esc(D.name||"")}"></div>
  <div class="card" id="ap" style="margin-top:.8rem">${sh("#5aa2ff","🎨","Apariencia","Cómo se ve la app. Todo se guarda en este celular")}
  <div class="srow" style="display:block"><b>Estilo visual</b><div class="sty" id="sSt">${STYLES.map(([v,t,d,g])=>`<button type="button" data-v="${v}"><i class="sw-${v}" style="background:${g}" aria-hidden="true"></i><b>${t}</b><small>${d}</small></button>`).join("")}</div></div>
  <div class="srow" style="display:block"><b>Tema</b><div class="seg" id="sTh"><button data-v="auto">Automático</button><button data-v="light">Claro</button><button data-v="dark">Oscuro</button></div></div>
  <div class="srow" style="display:block"><b>Color de acento</b><div class="acs" id="sAc">${ACCS.map(([v,t,c])=>`<button type="button" data-v="${v}" aria-label="${t}" style="--ac:${c}"><i aria-hidden="true"></i><small>${t}</small></button>`).join("")}</div></div>
  <div class="srow" style="display:block"><b>Tamaño del texto</b><small>Para leer mejor en toda la app</small><div class="seg" id="sFs"><button data-v="0" style="font-size:16px">Normal</button><button data-v="1" style="font-size:19px">Grande</button><button data-v="2" style="font-size:22px">Muy grande</button></div></div></div>
  <div class="card" id="nv" style="margin-top:.8rem">${sh("#2cc2b3","🧭","Navegación","Cómo te mueves por la app. El menú ☰ de arriba está siempre")}
  <div class="seg sg2" id="sNv"><button data-v="bar">Barra inferior</button><button data-v="lat">Solo menú ☰</button><button data-v="rap">Accesos rápidos</button><button data-v="full">Ver todo</button></div><p class="note" id="sNvH" style="margin-top:.6rem">${navHint()}</p>
  <div class="srow" id="qk" style="display:block"><b>Tus accesos rápidos</b><small>Aparecen en el inicio${D.set.nav==="rap"?" y en el botón Accesos":""}. Hasta 8, en el orden que elijas</small><div id="qkl"></div></div></div>
  <div class="card" style="margin-top:.8rem">${sh("#a06bff","✨","Movimiento y efectos","Para celulares modestos, baja las animaciones o los efectos")}
  <div class="srow" style="display:block"><b>Animaciones</b><small>Transiciones, brillos que se mueven y celebraciones</small><div class="seg" id="sAn"><button data-v="2">Completas</button><button data-v="1">Suaves</button><button data-v="0">Ninguna</button></div></div>
  <div class="srow" style="display:block"><b>Efectos visuales</b><small id="sLtH">${liteHint2()}</small><div class="seg" id="sLt"><button data-v="0">Automático</button><button data-v="2">Completos</button><button data-v="1">Livianos</button></div></div></div>
  <div class="card" style="margin-top:.8rem">${sh("#e8a817","⏱️","Juego","Cuánto tiempo tienes para responder")}
  <div class="srow" style="display:block"><b>Tiempo por pregunta</b><small>Normal: 15 s · Relajado: 30 s. En línea siempre son 15 s</small><div class="seg" id="sTm"><button data-v="15">15 s</button><button data-v="30">30 s</button><button data-v="0">Sin tiempo</button></div></div></div>
  <div class="card" style="margin-top:.8rem">${sh("#ff9f43","🔔","Sonido y vibración","Efectos de juego y toques al responder")}${sw("sSnd",s.snd,"Sonidos","Efectos de acierto, error y ruleta")}${sw("sVib",s.vib,"Vibración","Al responder (solo en celulares compatibles)")}${sw("sMus",s.mus!==0,"Música de fondo","Suave y distinta en cada escenario de la partida (necesita «Sonidos»)")}</div>
  <div class="card" style="margin-top:.8rem">${sh("#35c98a","👥","Amigos","Agrégalos una vez y después los invitas a jugar con un toque.")}
  ${sw("sFon",s.fon!==0,"Aparecer en línea","Tus amigos ven que tienes la app abierta y pueden invitarte")}
  <button class="btn ghost sm" id="sFr" type="button" style="margin-top:.6rem;width:100%">👥 Mis amigos${D.fr.length?" ("+D.fr.length+")":""}</button></div>
  <div class="card" style="margin-top:.8rem">${sh("#a06bff","🔊","Leer en voz alta","El teléfono lee las preguntas y los versículos con su propia voz en español. Los botones 🔊 aparecen en cada pregunta y en cada versículo.")}
  ${Tts.ok?`${sw("sTts",s.tts,"Leer cada pregunta sola","Al empezar cada pregunta (menos en Contrarreloj)")}
  <div class="srow" style="display:block"><b>Velocidad de la voz</b><div class="seg" id="sVr"><button data-v="0">Normal</button><button data-v="1">Lenta</button></div></div>
  <button class="btn ghost sm" id="sTest" type="button" style="margin-top:.6rem;width:100%">▶️ Probar la voz</button><p class="note" id="sTestR" role="status" hidden></p>`:'<p class="note">Este navegador no puede leer en voz alta.</p>'}</div>
  ${typeof ntvAvail==="function"&&ntvAvail()?`<div class="card" style="margin-top:.8rem">${sh("#2f9e5b","📗","Versión de los versículos","Después de cada respuesta se muestra el versículo. La NTV se descarga con internet y queda guardada en el celular.")}
  <div class="seg" id="sVt"><button data-v="ntv">NTV</button><button data-v="rv">Reina-Valera 1909</button></div>
  <p class="note" style="margin-top:.6rem">NTV: ${esc(ntvC().cp||"Santa Biblia, Nueva Traducción Viviente. Usado con permiso.")} Texto por medio de API.Bible.${ntvCount()?" Guardados en este celular: "+ntvCount()+".":""}<br>Reina-Valera 1909: dominio público.</p></div>`:""}
  <div class="card" style="margin-top:.8rem">${sh("#e8a817","📖","Leer la Reina-Valera 1960 en",(typeof ntvOn==="function"&&ntvOn()?"Los versículos de la app son de la NTV (y, sin internet, de la Reina-Valera 1909).":"Los versículos de la app son de la Reina-Valera 1909.")+" La 1960 tiene derechos de autor, por eso la app abre el pasaje en el sitio o la app que elijas.")}
  <div class="seg" id="sRv"><button data-v="bt">BibliaTodo</button><button data-v="yv">YouVersion</button><button data-v="bg">BibleGateway</button></div><p class="note" id="sRvH" style="margin-top:.6rem">${rvHint()}</p></div>
  <div class="card" style="margin-top:.8rem">${sh("#2cc2b3","💾","Copia de seguridad","Guarda tu progreso en un código y recupéralo en otro celular o si se borran los datos. No incluye tu foto.")}
    <div class="two"><button class="btn ghost sm" id="bkC">📋 Copiar código</button><button class="btn ghost sm" id="bkS">📤 Compartir</button></div>
    <button class="btn ghost sm" id="bkR" style="margin-top:.6rem;width:100%">📥 Recuperar progreso</button></div>
  ${YV_ON?`<details class="card adv"><summary>📖 Reina-Valera 1960 dentro de la app (avanzado)</summary>
    <p class="sub" style="text-align:left;margin:.6rem 0 0">Para leer el versículo en la Reina-Valera 1960 sin salir de la app hace falta una clave gratuita de la Plataforma de YouVersion (platform.youversion.com) y que su licencia lo permita. Estado: <b id="yvS">${yvState()}</b>.</p>
    <label class="lbl" for="yvk">Clave de YouVersion</label><input id="yvk" placeholder="Pega aquí la clave" autocomplete="off" autocapitalize="none" spellcheck="false" value="${esc(D.yvk||"")}">
    <div class="two" style="margin-top:.7rem"><button class="btn ghost sm" id="yvT">Probar</button><button class="btn ghost sm" id="yvX" ${D.yvk?"":"disabled"}>Quitar clave</button></div>
    <p class="note" id="yvR" role="status"></p></details>`:""}
  <div style="margin-top:1rem">${inst?'<button class="btn green" id="sIn">📲 Instalar la app</button>':""}<button class="btn gold" id="sSh">📣 Compartir la app</button><button class="btn ghost" id="sHl">❓ Cómo jugar</button><button class="btn ghost" id="sAb">ℹ️ Acerca de</button><button class="btn ghost" id="sRs" style="color:var(--bad)">🗑️ Borrar mi progreso</button></div>
  <p class="sub" style="margin-top:1.2rem;font-size:.8rem">Versión ${APPV} · ${QS.length} preguntas</p>`}
function qkPaint(){const l=$("#qkl");if(!l)return;const q=D.set.qk,rest=QITEMS().filter(m=>!q.includes(m.id));
  l.innerHTML=(q.length?`<ol class="qkl">${q.map((id,i)=>{const m=qItem(id);if(!m)return"";return`<li style="--tc:${m.c}"><span class="qi">${ico(m.i)}</span><span class="qn">${m.t}</span><button type="button" class="ibtn" data-mv="${i},-1" ${i?"":"disabled"} aria-label="Subir ${m.t}">${ico("up")}</button><button type="button" class="ibtn" data-mv="${i},1" ${i<q.length-1?"":"disabled"} aria-label="Bajar ${m.t}">${ico("down")}</button><button type="button" class="ibtn" data-rm="${i}" aria-label="Quitar ${m.t}">${ico("close")}</button></li>`}).join("")}</ol>`:'<p class="note">No tienes accesos rápidos. Agrega alguno abajo.</p>')
   +(q.length<8&&rest.length?`<div class="qka"><label class="lbl" for="qks">Agregar un acceso</label><div class="two"><select id="qks">${rest.map(m=>`<option value="${m.id}">${m.t}</option>`).join("")}</select><button type="button" class="btn gold sm" id="qkb">${ico("plus")}Agregar</button></div></div>`:"");
  $$("[data-mv]",l).forEach(b=>b.onclick=()=>{const[i,d]=b.dataset.mv.split(",").map(Number),j=i+d;[q[i],q[j]]=[q[j],q[i]];sv();Snd.play("click");qkPaint();const n=$(`[data-mv="${j},${d}"]`,l)||$(`[data-mv="${j},${-d}"]`,l);try{n&&n.focus()}catch(e){}});
  $$("[data-rm]",l).forEach(b=>b.onclick=()=>{q.splice(+b.dataset.rm,1);sv();Snd.play("click");qkPaint()});
  const ab=$("#qkb",l);if(ab)ab.onclick=()=>{const v=$("#qks",l).value;if(v&&!q.includes(v)&&q.length<8){q.push(v);sv();Snd.play("ok");qkPaint();toast("Acceso agregado ✓")}}}
function settings(sec){
  pushView();view(settingsHTML(),"settings");
  if(sec){const t=$("#"+sec);if(t)setTimeout(()=>{try{t.scrollIntoView({block:"start",behavior:D.set.an===2&&!LITE?"smooth":"auto"})}catch(e){}},60)}
  qkPaint();
  const seg=(id,cur,fn)=>{const mark=()=>$$("#"+id+" button").forEach(b=>b.classList.toggle("on",b.dataset.v===String(cur())));mark();$$("#"+id+" button").forEach(b=>b.onclick=()=>{fn(b.dataset.v);sv();Snd.play("click");mark()})};
  $("#sname").onchange=e=>{D.name=e.target.value.trim().slice(0,14);sv();toast("Nombre guardado ✓")};
  const paintPic=()=>{const a=$("#sav");if(a){a.className=avCls(D.pic);a.innerHTML=avIn(D.name||"Jugador",D.pic)}$("#sPic").textContent="📷 "+(D.pic?"Cambiar foto":"Elegir foto");$("#sPicX").disabled=!D.pic};
  $("#sPic").onclick=()=>pickPhoto(paintPic);$("#sPicX").onclick=()=>dropPhoto(paintPic);
  $("#bkC").onclick=bkCopy;$("#bkS").onclick=bkSend;$("#bkR").onclick=()=>bkRestore();
  if(YV_ON){
    $("#yvT").onclick=()=>{D.yvk=($("#yvk").value||"").replace(/["'\s]/g,"");$("#yvk").value=D.yvk;sv();$("#yvX").disabled=!D.yvk;RVR_OK=null;$("#yvS").textContent=yvState();if(!D.yvk){$("#yvR").textContent="Pega primero la clave.";return}yvTest($("#yvR")).then(()=>{const s=$("#yvS");if(s)s.textContent=yvState()})};
    $("#yvX").onclick=()=>{D.yvk="";sv();$("#yvk").value="";$("#yvX").disabled=true;$("#yvR").textContent="";RVR_OK=null;$("#yvS").textContent=yvState();toast("Clave quitada");yvProbe().then(()=>{const s=$("#yvS");if(s)s.textContent=yvState()})};}
  const tg=(id,k,fn)=>$("#"+id).onclick=e=>{D.set[k]=D.set[k]?0:1;sv();e.currentTarget.setAttribute("aria-checked",!!D.set[k]);fn&&fn();Snd.play("click");if(k==="vib")vib(40)};
  tg("sSnd","snd",()=>jMusApply());tg("sVib","vib");tg("sMus","mus",()=>jMusApply());seg("sFs",fsz,v=>{D.set.big=+v;applyTheme()});
  tg("sFon","fon",()=>{frQuiet=0;frBeat()});$("#sFr").onclick=()=>{Snd.play("click");amigos()};
  if(Tts.ok){tg("sTts","tts");seg("sVr",()=>D.set.vr,v=>{D.set.vr=+v;Tts.stop()});
    $("#sTest").onclick=()=>{Tts.say("Hola, esta es la voz de Trivia Bíblica. «Lámpara es a mis pies tu palabra».");const v=Tts.voice(),r=$("#sTestR");r.hidden=false;
      r.textContent=v?"Voz: "+v.name+" ("+v.lang+")":"No encontré una voz en español instalada: se usa la que trae el teléfono. En Android puedes instalar una en Ajustes › Idioma › Texto a voz."}}
  seg("sTh",()=>D.set.theme,v=>{D.set.theme=v;quietly(applyTheme)});
  seg("sSt",()=>D.set.st,v=>{D.set.st=v;quietly(applyTheme)});seg("sAc",()=>D.set.ac,v=>{D.set.ac=v;quietly(applyTheme)});
  seg("sNv",()=>D.set.nav,v=>{D.set.nav=v;navPaint();$("#sNvH").textContent=navHint()});seg("sAn",()=>D.set.an,v=>{D.set.an=+v;quietly(applyTheme)});
  seg("sLt",()=>D.set.lite,v=>{D.set.lite=+v;applyLite();$("#sLtH").innerHTML=liteHint2();if(+v===0)setTimeout(liteProbe,50)});seg("sTm",()=>D.set.time,v=>D.set.time=+v);
  seg("sRv",rvKey,v=>{D.set.rv=v;$("#sRvH").textContent=rvHint()});
  if($("#sVt"))seg("sVt",()=>D.set.vt==="rv"?"rv":"ntv",v=>{D.set.vt=v==="rv"?"rv":"ntv"});
  if($("#sIn"))$("#sIn").onclick=installApp;
  $("#sSh").onclick=()=>shareTxt("✝️ Trivia Bíblica: pon a prueba tu conocimiento de la Palabra. ¡Juega conmigo!",APPURL);
  $("#sHl").onclick=help;$("#sAb").onclick=about;
  $("#sRs").onclick=()=>confirmBox("¿Borrar todo tu progreso?","Se borrarán tus puntos, rachas, logros, foto, amigos y ajustes. No se puede deshacer.","Borrar todo",()=>{const of=D.fid;D=DEF();sv();applyTheme();frReset(of);toast("Progreso borrado");home()});
}
function help(){
  modal(`<div class="help"><h3>Cómo jugar</h3>
  <h3>🎡 Ruleta de coronas</h3><p>Gira la ruleta: cae en un bloque de la Biblia y respondes una pregunta. Con <b>3 aciertos seguidos</b> consigues un <b>desafío de corona</b>: eliges el bloque y la pregunta es más difícil. Si fallas, pasa el turno. Gana quien reúna primero las coronas acordadas.</p>
  <h3>⭐ Desafío diario</h3><p>10 preguntas, las mismas para todos cada día. Juega todos los días para mantener tu racha 🔥.</p>
  <h3>🎲 Rápida y ⚔️ Duelo</h3><p>10 preguntas al azar. En el duelo compites contra un rival simulado.</p>
  <h3>✍️ Completa el versículo</h3><p>Un versículo con una palabra tapada: elige cuál falta entre 4 opciones. Al responder ves el versículo completo.</p>
  <h3>🕵️ Adivina el personaje</h3><p>Te damos <b>pistas de a una</b> sobre un personaje de la Biblia y eliges quién es. Con la 1.ª pista ganas <b>160 puntos</b>; cada pista más vale menos, hasta <b>40</b> con la 5.ª. Toca <b>«Otra pista»</b> cuando la necesites.</p>
  <h3>✅ Verdadero o Falso</h3><p>Lees una <b>afirmación</b> y decides si es <b>verdadera</b> o <b>falsa</b>. Después ves la explicación y el versículo. Son 10 por partida (mitad verdaderas, mitad falsas) y cada acierto vale hasta <b>100 puntos</b>.</p>
  <h3>🔊 Leer en voz alta</h3><p>Toca el botón 🔊 en una pregunta (lee la pregunta y las opciones) o en un versículo para escucharlo. En Ajustes puedes hacer que cada pregunta se lea sola y bajar la velocidad. Usa la voz en español de tu teléfono.</p>
  <h3>🗺️ Mapa de la Biblia</h3><p>Toca «Mapa de la Biblia» para ver los 66 libros. Cada libro se llena de estrellas a medida que aciertas preguntas distintas de ese libro (⭐ la primera, ⭐⭐⭐ cuando dominas casi todas). Toca un libro para practicar solo con sus preguntas; las que aún no acertaste salen primero.</p>
  <h3>📨 Reta a un amigo</h3><p>Respondes 10 preguntas y te damos un enlace para mandárselo a tu amigo por WhatsApp. Él juega <b>las mismas 10 preguntas</b> y la app compara los puntos. Son 15 segundos por pregunta y sin comodines, para que sea parejo.</p>
  <h3>🧩 Arma el versículo</h3><p>Para memorizar: toca las palabras en el orden correcto para reconstruir el versículo. Cada error resta puntos y <b>💡 Pista</b> te pone la siguiente palabra. Hay 3 niveles y no hay reloj.</p>
  <h3>🧗 Escalera de la fe</h3><p>Sube <b>15 peldaños</b> (5 fáciles, 5 intermedios y 5 difíciles) y cada uno vale más puntos. En los peldaños <b>5 y 10</b> hay un <b>🛡️ seguro</b>: si fallas, te quedas con el último que pasaste. Antes de cada pregunta puedes <b>💰 retirarte</b> y llevarte tus puntos. Tienes <b>50/50</b>, <b>👥 Público</b> (muestra qué porcentaje eligió cada respuesta) y <b>Cambiar</b>, una vez cada uno.</p>
  <h3>📣 Compartir mi progreso</h3><p>En <b>Logros</b>, toca «Compartir mi progreso»: la app arma una imagen con tu foto, tu rango, tus puntos y tus logros, para mandarla por WhatsApp o ponerla en tus estados.</p>
  <h3>🧒 Modo niños</h3><p>Para la escuela dominical y los más chicos: preguntas fáciles y cortas, <b>sin reloj</b>, con letras grandes y la voz que lee cada pregunta (se apaga en el mismo menú). Si aciertas 6 o más, ¡ganas una <b>figurita</b> para tu álbum!</p>
  <h3>🔠 Letra grande</h3><p>Toca el botón <b>Aa</b> del inicio para cambiar el tamaño del texto de toda la app: normal, grande o muy grande.</p>
  <h3>📚 Niveles</h3><p>Saca 7 de 10 para desbloquear el siguiente nivel.</p>
  <h3>🌍 Con amigos</h3><p>Crea una sala con nombre y contraseña; tus amigos entran con los mismos datos. Puedes jugar solo preguntas, ruleta por turnos o por equipos, o un torneo.</p>
  <h3>🏆 Torneo con amigos</h3><p>Son <b>3 rondas</b> con las mismas preguntas para todos: 🌱 Fácil, 📖 Intermedia y 🔥 Final, donde <b>los puntos valen doble</b>. Al terminar cada ronda ves las posiciones y la siguiente empieza cuando todos terminaron. Al final, ¡el podio! 🥇🥈🥉</p>
  <h3>📷 Tu foto</h3><p>En el inicio, toca tu círculo para elegir una foto de tu galería. Tus amigos la verán en la ruleta, los duelos y las salas. Para cambiar tu nombre, toca tu nombre.</p>
  <h3>💡 Comodines</h3><p>En partidas individuales tienes uno de cada uno: <b>50/50</b> quita dos respuestas, <b>+10 s</b> suma tiempo y <b>Cambiar</b> te da otra pregunta.</p>
  <h3>⭐ Puntos</h3><p>Cada acierto suma 100 puntos, más hasta 50 por rapidez y un bonus si encadenas aciertos.</p></div>`,[{t:"¡A jugar!",cls:"gold"}])}
function about(){
  modal(`<h3>✝️ Trivia Bíblica</h3><p>Versión ${APPV} · ${QS.length} preguntas de los 66 libros de la Biblia.</p><p>Los versículos que se muestran son de la Reina-Valera 1909 (dominio público). ${RVR_OK===true?"Con internet, el botón «Leer en la Reina-Valera 1960» muestra el pasaje desde YouVersion, con su aviso de derechos.":"Con el enlace de cada pregunta puedes leer el pasaje en la Reina-Valera 1960 (en BibliaTodo, YouVersion o BibleGateway: lo eliges en Ajustes). La app no copia ese texto: solo abre su página (Reina-Valera 1960 © Sociedades Bíblicas en América Latina)."}</p><p>Hecha para crecer juntos en la Palabra.</p>`,[{t:"Cerrar",cls:"gold"}])}


/* ============================================================
   PARTIDA INDIVIDUAL: niveles, rápida, diaria, duelo, contrarreloj,
   repaso de errores, por libro y «solo preguntas» en línea
   ============================================================ */
const MAXQ=10,BOTS=["Mateo","Lidia","Samuel","Rut","Daniel","Débora","Pablo","Ana"];
const MODEN={hist:"📖 Camino de la Biblia",historia:"📖 Camino de la Biblia",daily:"⭐ Desafío diario",mix:"🎲 Partida rápida",duel:"⚔️ Duelo",online:"🌍 Con amigos",rush:"⏱️ Contrarreloj",rev:"🔁 Repaso",cloze:"✍️ Completa el versículo",who:"🕵️ Adivina el personaje",tf:"✅ Verdadero o Falso",reto:"⚔️ Reto",kids:"🧒 Modo niños",lad:"🧗 Escalera de la fe",tower:"🏰 Torre",surv:"❤️ Supervivencia","0":"🌱 Fácil","1":"📖 Intermedio","2":"🔥 Difícil"};
const modeLabel=g=>g.mode==="book"?"📖 "+g.book:MODEN[g.mode];
const missed=()=>QS.filter(q=>D.miss[q.id]);
const booksQ=k=>BQS[k]||[];
/* a practicar un libro: primero las preguntas que todavía no acertaste (así las estrellas suben más rápido) */
function startBook(k){const s=new Set((D.bq&&D.bq[k])||[]),qs=booksQ(k);startGame([...shuffle(qs.filter(q=>!s.has(sid(q)))),...shuffle(qs.filter(q=>s.has(sid(q))))],"book",{book:k})}
let lastSec=0;

function logAnswer(q,good){
  if(q.tf){if(good)D.tfo=(D.tfo||0)+1;return} /* Verdadero o Falso lleva su propia cuenta: no entra al mapa, al repaso ni a las estadísticas por nivel */
  if(good&&!q.cz&&!q.who)bqMark(q);
  D.tot++;if(good)D.ok++;const bk=D.bk[q.b]||[0,0];bk[1]++;if(good)bk[0]++;D.bk[q.b]=bk;
  if(!q.cz&&!q.who&&q.r){const lk=bookOf(q.r);if(B2I[lk]!==undefined){if(!D.lb||typeof D.lb!=="object")D.lb={};const lb=D.lb[lk]||[0,0];lb[1]++;if(good)lb[0]++;D.lb[lk]=lb}} /* 6.10.0: aciertos e intentos por libro */const c=LN[q.l],s=D.st[c]||[0,0];s[1]++;if(good)s[0]++;D.st[c]=s;
  if(q.cz&&good)D.cz=(D.cz||0)+1; /* «Completa el versículo» no entra en el repaso de errores */
  if(q.who&&good){D.wh=(D.wh||0)+1;if(G&&G.wn<=2)D.whq=(D.whq||0)+1} /* «Adivina el personaje» tampoco */
  if(good){if(D.miss[q.id]){delete D.miss[q.id];D.fixed=(D.fixed||0)+1}}
  else if(!q.cz&&!q.who){D.miss[q.id]=Date.now();const ks=Object.keys(D.miss);if(ks.length>150)ks.sort((a,b)=>D.miss[a]-D.miss[b]).slice(0,ks.length-150).forEach(k=>delete D.miss[k])}}
function ringTick(l,t){const pg=$("#pg"),r=$("#ring");if(!pg)return;pg.style.strokeDashoffset=(100.53*(1-l/t)).toFixed(2);const sg=Math.ceil(l),rn=$("#rn");if(rn&&rn.dataset.s!==String(sg)){rn.dataset.s=sg;rn.textContent=sg} /* el número se toca solo cuando cambia de segundo */
  const w=l<=5&&l>0;r.classList.toggle("warn",w);if(w&&Math.ceil(l)!==lastSec){lastSec=Math.ceil(l);Snd.play("time")}}
function rushTick(l,t){const b=$("#gbar"),g=$("#gtime"),r=$(".rbar");if(b)b.style.width=Math.max(0,l/t*100).toFixed(1)+"%";if(g)g.textContent=Math.ceil(l);if(r){r.classList.toggle("warn",l<=10);if(l<=5&&l>0&&Math.ceil(l)!==lastSec){lastSec=Math.ceil(l);Snd.play("time")}}}
function rushEnd(){if(!G||G.over)return;G.over=1;clearTimeout(G.adv);Tm.stop();endGame()}
function showSheet({good,title,q,btn,btnCls,wait,next,kid,auto,note}){ /* auto: undefined = lo normal (leer el versículo si está activado); un texto = leerlo; false = no leer nada */
  document.body.classList.add("sheeted");
  const el=document.createElement("div");el.className="sheet "+(good?"ok":"bad")+(kid?" kid":"");el.setAttribute("role","status");
  el.innerHTML=`<div><h3>${title}</h3>${note?`<div class="lnote">${note}</div>`:""}${good||!q?"":`<p class="ans">Respuesta correcta: <b>${q.a}</b></p>`}${q?verseHTML(q):""}${btn?`<button class="btn ${btnCls||"blue"}" id="nx">${btn}</button>`:`<p class="sub" style="margin:.2rem 0 0">${wait||""}</p>`}</div>`;
  document.body.appendChild(el);
  if(typeof ntvFill==="function")ntvFill(el); /* 6.8.0: el versículo en NTV (si la APK tiene la clave de API.Bible) */
  const vb=$(".vsh",el);if(vb&&q){const v=verseInfo(q);vb.onclick=()=>shareVerse(v.label,v.text)}
  const rb=$(".vrv",el);if(rb&&q){const v=verseInfo(q);rb.onclick=()=>rvrRead(q.r,v.label)}
  const sp=$(".vsp",el);if(sp&&q){const v=verseInfo(q),vbx=$(".verse",el),tx=()=>ttsVerse(v.label,(vbx&&vbx.dataset.ntvText)||v.text); /* lee lo que se ve: la NTV si llegó */
    sp.onclick=()=>Tts.toggle(tx(),sp,kid?kidVoice():undefined);if(auto===undefined&&D.set.tts)setTimeout(()=>{if(el.isConnected)Tts.say(tx(),sp)},350)}
  if(auto&&Tts.ok)setTimeout(()=>{if(el.isConnected)Tts.say(auto,null,kidVoice())},250);
  const b=$("#nx");if(b){b.onclick=()=>{b.disabled=true;next&&next()};b.focus({preventScroll:true})}
  setTimeout(()=>{const ok=$(".opt.ok"),sh=$(".sheet>div");if(ok&&sh){const r=ok.getBoundingClientRect(),s=sh.getBoundingClientRect();if(r.bottom>s.top-10)window.scrollBy({top:r.bottom-s.top+18,behavior:REDUCED?"auto":"smooth"})}},60)}

/* ---------- versículo como imagen (para WhatsApp, estados, etc.) ---------- */
function wrapText(x,t,maxW){const w=t.split(/\s+/),L=[];let cur="";for(const word of w){const test=cur?cur+" "+word:word;if(x.measureText(test).width>maxW&&cur){L.push(cur);cur=word}else cur=test}if(cur)L.push(cur);return L}
function wheelMini(x,cx,cy,r){x.save();x.translate(cx,cy);x.beginPath();x.arc(0,0,r+7,0,6.2832);x.fillStyle="#e8a317";x.fill();
  for(let i=0;i<6;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,r,(i*60-90)*Math.PI/180,((i+1)*60-90)*Math.PI/180);x.closePath();x.fillStyle=BLK[i].c;x.fill();x.strokeStyle="#fff";x.lineWidth=2.5;x.stroke()}
  x.beginPath();x.arc(0,0,r*.3,0,6.2832);x.fillStyle="#fff6d6";x.fill();x.restore()}
/* fondo de las tarjetas para compartir: azul con degradé, cruces suaves y doble marco dorado. Devuelve rr(x,y,ancho,alto,radio) para dibujar rectángulos redondeados */
function cardBg(x,W,H){
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#1c3d95");g.addColorStop(.5,"#0f1d4d");g.addColorStop(1,"#070e26");x.fillStyle=g;x.fillRect(0,0,W,H);
  g=x.createRadialGradient(W/2,300,10,W/2,300,820);g.addColorStop(0,"rgba(246,195,80,.22)");g.addColorStop(1,"rgba(246,195,80,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle="rgba(255,255,255,.045)";x.lineWidth=5;x.lineCap="round";
  for(let i=0;i<W;i+=130)for(let j=0;j<H;j+=130){const cx=i+65,cy=j+65;x.beginPath();x.moveTo(cx,cy-16);x.lineTo(cx,cy+16);x.moveTo(cx-16,cy);x.lineTo(cx+16,cy);x.stroke()}
  const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
  x.strokeStyle="#f6c350";x.lineWidth=6;rr(44,44,W-88,H-88,44);x.stroke();
  x.strokeStyle="rgba(246,195,80,.4)";x.lineWidth=2;rr(68,68,W-136,H-136,32);x.stroke();
  return rr}
function verseCanvas(label,text){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const SER='"Iowan Old Style","Palatino Linotype",Palatino,"Noto Serif","Book Antiqua",Georgia,serif',SANS='system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  cardBg(x,W,H);
  x.fillStyle="#f6c350";x.fillRect(W/2-9,150,18,84);x.fillRect(W/2-34,172,68,18);x.fillRect(W/2-250,196,190,3);x.fillRect(W/2+60,196,190,3);
  x.textAlign="center";x.textBaseline="alphabetic";
  const t="«"+text+"»";let size=72,lines=[];
  for(;size>=34;size-=2){x.font=`italic 600 ${size}px ${SER}`;lines=wrapText(x,t,800);if(lines.length*size*1.38<=680)break}
  const lh=size*1.38,top=625-lines.length*lh/2+size*.9;
  x.fillStyle="#fff4d6";lines.forEach((l,i)=>x.fillText(l,W/2,top+i*lh));
  const ry=Math.min(1050,top+lines.length*lh+58);
  x.fillStyle="#f6c350";x.font=`bold 50px ${SANS}`;x.fillText(label,W/2,ry);
  x.fillStyle="rgba(255,244,214,.7)";x.font=`500 30px ${SANS}`;x.fillText("Reina-Valera 1909",W/2,ry+50);
  const cx=W/2-190,cy=1190;wheelMini(x,cx,cy,40);x.textAlign="left";x.fillStyle="#f6c350";x.font=`bold 52px ${SER}`;x.fillText("Trivia Bíblica",cx+66,cy+18);
  return c}
let svBusy=0;
async function shareVerse(label,text){
  if(svBusy)return;svBusy=1;toast("Preparando la imagen…",{ms:2500});
  try{
    let blob=null;try{blob=await new Promise(r=>verseCanvas(label,text).toBlob(r,"image/jpeg",.92))}catch(e){}
    if(!blob)return shareTxt(`«${text}» — ${label} (RV 1909)\n✝️ Trivia Bíblica`,APPURL);
    const file=new File([blob],"versiculo.jpg",{type:"image/jpeg"}),url=URL.createObjectURL(blob);
    const can=!!(navigator.canShare&&navigator.canShare({files:[file]}));
    modal(`<h3>Versículo para compartir</h3><img class="vimg" src="${url}" alt="${esc(label)}"><p>${can?"Compártelo por WhatsApp, en tus estados o donde quieras.":"Mantén presionada la imagen para guardarla."}</p>`,
      [{t:"Cerrar",cls:"ghost"},can?{t:"Compartir",cls:"gold",fn:()=>{navigator.share({files:[file],text:`«${text}» — ${label}`}).catch(()=>{})}}:{t:"Guardar",cls:"gold",fn:()=>{const a=document.createElement("a");a.href=url;a.download="versiculo.jpg";document.body.appendChild(a);a.click();a.remove()}}]);
  }finally{svBusy=0;$("#toast").classList.remove("on")}}

/* ---------- «Compartir mi progreso»: una tarjeta con tu foto, nombre, rango, puntos y logros (para WhatsApp, estados, etc.) ---------- */
function loadPicSrc(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(new Error("img"));i.src=src})}
async function progressCanvas(){
  const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  const SER='"Iowan Old Style","Palatino Linotype",Palatino,"Noto Serif","Book Antiqua",Georgia,serif',SANS='system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  const rr=cardBg(x,W,H),rk=rank(),nm=D.name||"Jugador bíblico",got=MEDALS.filter(m=>D.medals[m.id]).length,mi=mapInfo();
  const fit=(t,maxW,size,min,fnt)=>{for(;size>min;size-=2){x.font=fnt(size);if(x.measureText(t).width<=maxW)break}x.font=fnt(size)}; /* achica la letra hasta que el texto entre */
  x.textAlign="center";x.textBaseline="alphabetic";
  x.fillStyle="#f6c350";x.font=`bold 32px ${SANS}`;x.fillText("MI PROGRESO",W/2,120);
  const ax=W/2,ay=236,ar=84;let img=null;if(okPic(D.pic)){try{img=await loadPicSrc(D.pic)}catch(e){}}
  x.save();x.beginPath();x.arc(ax,ay,ar,0,6.2832);x.closePath();x.clip();
  if(img){const s=Math.max(2*ar/img.width,2*ar/img.height),w=img.width*s,h=img.height*s;x.drawImage(img,ax-w/2,ay-h/2,w,h)}
  else{x.fillStyle=avc(nm);x.fillRect(ax-ar,ay-ar,2*ar,2*ar);x.fillStyle="#fff";x.textBaseline="middle";x.font=`bold 96px ${SER}`;x.fillText(ini(nm),ax,ay+5);x.textBaseline="alphabetic"}
  x.restore();x.strokeStyle="#f6c350";x.lineWidth=9;x.beginPath();x.arc(ax,ay,ar+6,0,6.2832);x.stroke();
  fit(nm,820,76,40,s=>`bold ${s}px ${SER}`);x.fillStyle="#fff4d6";x.fillText(nm,W/2,424,820);
  const rt=`${rk.e} ${rk.n}`;fit(rt,820,44,28,s=>`bold ${s}px ${SANS}`);x.fillStyle="#f6c350";x.fillText(rt,W/2,482,820);
  const pts=D.pts.toLocaleString("es");fit(pts,820,132,64,s=>`bold ${s}px ${SER}`);x.fillStyle="#f6c350";x.fillText(pts,W/2,628,820);
  x.fillStyle="rgba(255,244,214,.75)";x.font=`500 36px ${SANS}`;x.fillText("puntos",W/2,676);
  x.fillStyle="rgba(255,255,255,.14)";rr(140,708,800,30,15);x.fill();
  if(rk.pct>0){const g=x.createLinearGradient(140,0,940,0);g.addColorStop(0,"#ffd870");g.addColorStop(1,"#f2a916");x.fillStyle=g;rr(140,708,Math.max(30,Math.round(800*rk.pct/100)),30,15);x.fill()}
  x.fillStyle="rgba(255,244,214,.8)";x.font=`500 30px ${SANS}`;
  const nx=rk.next?"Sigue: "+rk.next:"¡Rango máximo!";x.textAlign="left";x.fillText(nx,140,786,640);x.textAlign="right";x.fillText(rk.pct+"%",940,786);x.textAlign="center";
  const bxs=[[`🏅 ${got}/${MEDALS.length}`,"Logros"],[`⭐ ${mi.stars}/${mi.max}`,"Estrellas del mapa"],[`✅ ${D.ok.toLocaleString("es")}`,"Respuestas correctas"],[`🔥 ${D.best}`,"Mejor racha diaria"],[`👑 ${D.crowns}`,"Coronas"],[`🧗 ${D.lad||0}/15`,"Escalera de la fe"]];
  bxs.forEach(([v,l],k)=>{const bx=100+(k%3)*300,by=824+Math.floor(k/3)*140;
    x.fillStyle="rgba(255,255,255,.07)";rr(bx,by,280,120,26);x.fill();x.strokeStyle="rgba(246,195,80,.38)";x.lineWidth=2;rr(bx,by,280,120,26);x.stroke();
    fit(v,252,50,28,s=>`bold ${s}px ${SANS}`);x.fillStyle="#fff4d6";x.fillText(v,bx+140,by+62,252);
    fit(l,252,26,18,s=>`500 ${s}px ${SANS}`);x.fillStyle="rgba(255,244,214,.72)";x.fillText(l,bx+140,by+100,252)});
  const cx=W/2-190,cy=1180;wheelMini(x,cx,cy,40);x.textAlign="left";x.fillStyle="#f6c350";x.font=`bold 52px ${SER}`;x.fillText("Trivia Bíblica",cx+66,cy+18);
  x.textAlign="center";x.fillStyle="rgba(255,244,214,.7)";x.font=`500 28px ${SANS}`;x.fillText(APPURL.replace(/^https?:\/\//,"").replace(/\/$/,""),W/2,1250,820);
  return c}
let spBusy=0;
async function shareProgress(){
  if(spBusy)return;spBusy=1;toast("Preparando la imagen…",{ms:2500});
  try{
    const rk=rank(),txt=`✝️ Mi progreso en Trivia Bíblica\n${rk.e} ${rk.n} · ${D.pts.toLocaleString("es")} puntos\n${APPURL}`;
    let blob=null;try{const cv=await progressCanvas();blob=await new Promise(r=>cv.toBlob(r,"image/jpeg",.92))}catch(e){}
    if(!blob)return shareTxt(txt);
    const file=new File([blob],"mi-progreso.jpg",{type:"image/jpeg"}),url=URL.createObjectURL(blob);
    const can=!!(navigator.canShare&&navigator.canShare({files:[file]}));
    modal(`<h3>Mi progreso</h3><img class="vimg" src="${url}" alt="Mi progreso en Trivia Bíblica: ${esc(rk.n)}, ${D.pts} puntos"><p>${can?"Compártelo por WhatsApp, en tus estados o donde quieras.":"Mantén presionada la imagen para guardarla."}</p>`,
      [{t:"Cerrar",cls:"ghost"},can?{t:"Compartir",cls:"gold",fn:()=>{navigator.share({files:[file],text:txt}).catch(()=>{})}}:{t:"Guardar",cls:"gold",fn:()=>{const a=document.createElement("a");a.href=url;a.download="mi-progreso.jpg";document.body.appendChild(a);a.click();a.remove()}}]);
  }finally{spBusy=0;$("#toast").classList.remove("on")}}

/* ---------- Mapa de la Biblia: los 66 libros con sus estrellas; tocar uno es practicar solo ese libro ---------- */
const srow=s=>`<span class="sr" role="img" aria-label="${s} de 3 estrellas">${[1,2,3].map(i=>`<i class="${i<=s?"on":""}">★</i>`).join("")}</span>`;
function bkFit(){ /* un nombre largo (1 Tesalonicenses…) se achica solo lo justo si no cabe, p. ej. con la letra grande; con letra normal no se toca nada */
  requestAnimationFrame(()=>{
    const L=$$(".bkb b").map(e=>[e,e.scrollWidth,e.clientWidth,parseFloat(getComputedStyle(e).fontSize)||14]).filter(x=>x[1]>x[2]+1); /* primero se mide todo y después se escribe */
    L.forEach(([e,sw,cw,fs])=>{e.style.fontSize=Math.max(fs*.6,fs*cw/sw-.3).toFixed(2)+"px"})})}
function libros(){
  pushView();const mi=mapInfo();
  view(`<h1 class="h1"><span class="em">🗺️</span> Mapa de la Biblia</h1><p class="sub">Acierta preguntas de cada libro para llenarlo de estrellas. Toca un libro para practicar.</p>
  <div class="card mapsum"><div class="mst"><b>⭐ ${mi.stars}</b><span>de ${mi.max}</span></div><div class="xp"><i style="--w:${Math.round(100*mi.stars/mi.max)}%"></i></div><small>${mi.started} de ${NBOOKS} libros empezados · ${mi.full} dominados</small>
    <div class="mtes">${bkTes().map(t=>`<div><span>${t.n}</span><b>${t.p} %</b><i style="--w:${t.p}%"></i></div>`).join("")}</div></div>
  ${bkWeakHTML()}
  ${BLK.map((b,bi)=>{const ks=b.b.split(","),bs=ks.reduce((n,k)=>n+bkStars(k),0);
    return`<h2 class="h2 bkh" style="${catStyle(b)}">${sceneArt(bi,"bgm"+bi,"0 66 360 134")}<span>${b.e} ${b.n}</span><small>${bs}/${ks.length*3} ⭐</small></h2><div class="bkm">${ks.map(k=>{const n=BOOKN[k]||0,o=bkOk(k),s=bkStars(k,o);
      return`<button class="bkb s${s}" style="--cc:${b.c};--p:${n?Math.round(100*o/n):0}%" data-b="${esc(k)}" aria-label="${esc(k)}: ${s} de 3 estrellas, ${o} de ${n} preguntas acertadas"><b>${esc(k)}</b><span class="bkr">${srow(s)}<em>${o}/${n}</em></span><i class="bkp" aria-hidden="true"></i></button>`}).join("")}</div>`}).join("")}
  <p class="note">Las estrellas se ganan acertando preguntas <b>distintas</b> de cada libro: ⭐ con la primera, ⭐⭐ con el 40 % de las preguntas del libro y ⭐⭐⭐ con el 80 %. Cuentan todos los modos con preguntas (niveles, rápida, ruleta, retos…). Al practicar un libro salen primero las que aún no acertaste. Las estrellas que ya ganaste no se pierden, aunque se sumen preguntas nuevas.</p>
  <button class="btn ghost" id="bk" style="margin-top:1.2rem">Volver</button>`,"libros");
  $$(".bkb,.bkw").forEach(b=>b.onclick=()=>{Snd.play("click");startBook(b.dataset.b)});
  $("#bk").onclick=goHome;bkFit()}
/* 6.10.0 · progreso por libro: cuánto de cada Testamento ya acertaste, y los libros para practicar */
function bkTes(){const t=[["Antiguo Testamento",[0,1,2,3]],["Nuevo Testamento",[4,5]]];
  return t.map(([n,bl])=>{let o=0,c=0;bl.forEach(i=>BLK[i].b.split(",").forEach(k=>{o+=bkOk(k);c+=BOOKN[k]||0}));return{n,p:c?Math.round(100*o/c):0}})}
function bkWeak(){
  const L=[];BLK.forEach(b=>b.b.split(",").forEach(k=>{const n=BOOKN[k]||0;if(!n)return;const o=bkOk(k),lb=(D.lb&&D.lb[k])||[0,0],miss=QS.filter(q=>D.miss[q.id]&&bookOf(q.r)===k).length;
    L.push({k,o,n,p:o/n,acc:lb[1]>=3?lb[0]/lb[1]:null,miss,c:b.c,e:b.e})}));
  const st=L.filter(x=>x.o>0||x.miss);
  /* primero los que tienen errores para repasar o poca precisión; después los empezados con menos avance */
  st.sort((a,b)=>(b.miss>0)-(a.miss>0)||((a.acc==null?1:a.acc)-(b.acc==null?1:b.acc))||a.p-b.p);
  const out=st.filter(x=>x.p<.8).slice(0,4);
  if(out.length<4){const fresh=L.filter(x=>!x.o&&!x.miss);const pick=shuffle(fresh,rng(hstr("bk"+todayS())>>>0)).slice(0,4-out.length);pick.forEach(x=>x.nuevo=1);out.push(...pick)}
  return out}
function bkWeakHTML(){const W=bkWeak();if(!W.length)return"";
  return`<section class="card bkws"><h3>🎯 Para practicar</h3><p>Los libros donde más te cuesta, o que todavía no empezaste. Toca uno para practicarlo.</p><div class="bkwl">${W.map(x=>`<button type="button" class="bkw" style="--cc:${x.c};--p:${Math.round(100*x.p)}%" data-b="${esc(x.k)}"><span class="bkwe" aria-hidden="true">${x.e}</span><span class="bkwt"><b>${esc(x.k)}</b><small>${x.nuevo?"Sin empezar · "+x.n+" preguntas":`${Math.round(100*x.p)} % del libro${x.acc!=null?` · aciertas el ${Math.round(100*x.acc)} %`:""}${x.miss?` · ${x.miss} para repasar`:""}`}</small><i class="bkp" aria-hidden="true"></i></span><span class="jchev" aria-hidden="true">›</span></button>`).join("")}</div></section>`}

/* ============================================================
   MODO NIÑOS (escuela dominical): preguntas fáciles y cortas, sin reloj, con la voz leyendo sola, letras y botones grandes
   y un álbum de figuritas de premio (una figurita nueva cuando se aciertan 6 o más de 10)
   ============================================================ */
const KST=[ /* [dibujo, nombre, frase corta] */
 ["🌈","El arco iris","Dios prometió que nunca más cubriría la tierra con un diluvio."],
 ["🚢","El arca de Noé","Noé obedeció a Dios y cuidó a su familia y a los animales."],
 ["🌳","El huerto del Edén","Dios hizo un jardín hermoso para Adán y Eva."],
 ["🌟","La estrella de Belén","Unos magos siguieron una estrella para encontrar a Jesús."],
 ["👶","Jesús en el pesebre","Jesús nació en Belén y María lo acostó en un pesebre."],
 ["🐑","La oveja perdida","Jesús es el buen pastor: busca a cada oveja y la cuida."],
 ["🦁","Daniel y los leones","Dios cerró la boca de los leones y cuidó a Daniel."],
 ["🐋","Jonás y el gran pez","Jonás estuvo tres días dentro de un gran pez."],
 ["💪","David y Goliat","David confió en Dios y venció al gigante con una honda."],
 ["🔥","La zarza ardiente","Dios habló con Moisés desde una zarza que ardía sin quemarse."],
 ["🌊","El mar Rojo","Dios abrió el mar para que su pueblo pasara."],
 ["🍞","Panes y peces","Jesús dio de comer a miles de personas con cinco panes y dos peces."],
 ["🛶","Moisés en el Nilo","Su mamá lo puso en una canasta sobre el río para cuidarlo."],
 ["🧥","La túnica de colores","Jacob le regaló a su hijo José una túnica de colores."],
 ["🎺","Los muros de Jericó","El pueblo obedeció a Dios y los muros de Jericó cayeron."],
 ["🕊️","La paloma","Cuando Jesús fue bautizado, el Espíritu de Dios bajó como una paloma."],
 ["🎣","Pedro el pescador","Jesús llamó a Pedro, un pescador, para que lo siguiera."],
 ["🌿","Zaqueo en el árbol","Zaqueo subió a un árbol para ver a Jesús."],
 ["🏠","La casa sobre la roca","El hombre prudente edificó su casa sobre la roca."],
 ["📖","La Biblia","La Biblia tiene 66 libros con la Palabra de Dios."],
 ["🎶","David y el arpa","David tocaba el arpa y cantaba alabanzas a Dios."],
 ["👑","El rey Salomón","Salomón le pidió sabiduría a Dios."],
 ["🌅","¡Jesús resucitó!","Al tercer día Jesús resucitó. ¡Jesús vive!"],
 ["💡","La luz del mundo","Jesús dijo: «Yo soy la luz del mundo»."]];
const KC=["#e5484d","#2f6fe0","#22a869","#e49b12","#8b47d9","#14a39a","#d6409f","#d2601f"];
const KID_OK=["¡Muy bien!","¡Excelente!","¡Bravo!","¡Eso es!","¡Genial!","¡Qué bien!"];
const kidPick=a=>a[Math.random()*a.length|0];
const kidVoice=()=>({rate:D.set.vr?.72:.88,pitch:1.1}); /* la voz de los niños: más despacio y un poco más aguda */
const kidMsg=r=>r>=.9?"¡Eres un campeón de la Biblia! 🏆":r>=.7?"¡Muy bien! Sigues aprendiendo la Palabra.":r>=.4?"¡Bien! Cada vez sabrás más.":"¡No importa! Aprender es divertido. ¡Vamos otra vez!";
/* preguntas del Modo niños: solo del nivel Fácil, cortas, y sin temas pesados (muerte, violencia…) */
const KID_DARK=/\bmat(?:ó|ar|arás|aron|aba|an|e)(?![a-záéíóúñ])|muert|morir|muri[óe]|cort[óo]|crucific|traicion|sepulcro|sangre|guerra|diablo|espina|cruz/i;
const kidOk=q=>q.l===0&&q.q.length<=80&&q.a.length<=32&&q.d.every(x=>x.length<=32)&&!KID_DARK.test(q.q+" "+q.a);
/* primero salen las que todavía no acertó: así el Mapa de la Biblia también sube */
function kidsPool(){const all=QS.filter(kidOk),got=q=>{const a=D.bq&&D.bq[bookOf(q.r)];return Array.isArray(a)&&a.includes(sid(q))};
  return[...shuffle(all.filter(q=>!got(q))),...shuffle(all.filter(got))]}
/* con 6 o más aciertos hay una figurita nueva (si todavía falta alguna) */
function kidReward(ok){
  const miss=KST.map((_,i)=>i).filter(i=>!D.kst.includes(i));
  if(ok<6||!miss.length)return{i:-1,full:!miss.length};
  const i=miss[Math.random()*miss.length|0];D.kst.push(i);return{i,full:false}}
function startKids(){Snd.play("click");startGame(kidsPool(),"kids")}
function kidsMenu(){
  pushView();const n=D.kst.length,N=KST.length;
  view(`<h1 class="h1"><span class="em">🧒</span> Modo niños</h1><p class="sub">Preguntas fáciles de la Biblia, sin reloj${Tts.ok?" y con una voz que las lee":""}.</p>
  <button class="btn green kbig" id="kgo" type="button">▶️ ¡A jugar!</button>
  <div class="card kalb"><div class="khd"><b>🖼️ Mi álbum de figuritas</b><span>${n}/${N}</span></div><div class="xp" style="height:.8rem"><i style="--w:${Math.round(100*n/N)}%"></i></div>
    <p class="ksub">${n>=N?"¡Completaste el álbum! 🏆":"Acierta 6 o más preguntas de 10 y ganas una figurita nueva."}</p><button class="btn ghost sm" id="kal" type="button">Ver mi álbum</button></div>
  ${Tts.ok?`<div class="card" style="margin-top:.8rem"><div class="srow" style="padding:0"><div><b>🔊 Leer en voz alta</b><small>La voz lee cada pregunta y sus opciones, y dice si acertaste.</small></div><button class="switch" role="switch" id="kvs" aria-checked="${!!D.set.kv}" aria-label="Leer en voz alta en el Modo niños"></button></div></div>`:""}
  <button class="btn ghost" id="kbk" type="button" style="margin-top:1rem">Volver</button>`,"kids");
  $("#kgo").onclick=startKids;$("#kal").onclick=()=>{Snd.play("click");kidsAlbum()};$("#kbk").onclick=goHome;
  const sw=$("#kvs");if(sw)sw.onclick=e=>{D.set.kv=D.set.kv?0:1;sv();e.currentTarget.setAttribute("aria-checked",!!D.set.kv);Snd.play("click");if(!D.set.kv)Tts.stop()}}
function kidsAlbum(){
  pushView();const n=D.kst.length,N=KST.length;
  view(`<h1 class="h1"><span class="em">🖼️</span> Mi álbum</h1><p class="sub">${n>=N?"¡Completaste el álbum! 🏆":`Tienes ${n} de ${N} figuritas. Acierta 6 o más y ganas otra.`}</p>
  <div class="kst">${KST.map((s,i)=>D.kst.includes(i)?`<button type="button" class="ks on" style="--kc:${KC[i%KC.length]}" data-i="${i}" aria-label="${esc(s[1])}"><i aria-hidden="true">${s[0]}</i><b>${esc(s[1])}</b></button>`
    :`<div class="ks off" role="img" aria-label="Figurita sin descubrir"><i aria-hidden="true">❔</i><b>¿Cuál será?</b></div>`).join("")}</div>
  <button class="btn ghost" id="kbk" type="button" style="margin-top:1.2rem">Volver</button>`,"kalbum");
  $$(".ks.on").forEach(b=>b.onclick=()=>{Snd.play("click");kidStick(+b.dataset.i)});
  $("#kbk").onclick=kidsMenu}
function kidStick(i){
  const s=KST[i];if(!s)return;
  modal(`<div class="kmd" style="--kc:${KC[i%KC.length]}"><i aria-hidden="true">${s[0]}</i><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p>${Tts.ok?'<button type="button" class="btn ghost sm" id="ksp">🔊 Escuchar</button>':""}</div>`,[{t:"Cerrar",cls:"gold",fn:()=>Tts.stop()}]);
  const b=$("#ksp");if(b){const tx=s[1]+". "+s[2];b.onclick=()=>Tts.toggle(tx,b,kidVoice());if(D.set.kv)setTimeout(()=>{if($("#ksp")===b)Tts.say(tx,b,kidVoice())},350)}}

function startGame(qs,mode,x={}){
  const online=mode==="online",rush=mode==="rush",lad=mode==="lad",max=x.max||(rush?qs.length:lad?LADN:MAXQ);
  G=Object.assign({qs:qs.slice(0,max),spare:rush||lad?[]:qs.slice(max,max+3),mode,i:0,pts:0,ok:0,combo:0,best:0,rv:0,rn:BOTS[Math.random()*BOTS.length|0],res:[],tl:(online||mode==="reto")?15:(rush||mode==="kids")?0:lad?(D.set.time?30:0):D.set.time,life:{f:1,t:1,s:1,p:1},over:0,st0:mapInfo().stars},x);
  G.n=G.qs.length;wake(true);pushView();ask();
  if(rush)Tm.start(60,rushTick,rushEnd)}

/* ---------- Completa el versículo: un versículo exacto (RV 1909) con una palabra tapada y 4 opciones ----------
   Todo se arma en el teléfono con los versículos que ya trae la app: se elige una palabra de contenido (que no sea muy común
   ni esté repetida en el versículo) y 3 palabras parecidas (mismo largo, misma terminación y mayúscula) de otros versículos. */
const CZL="A-Za-zÁÉÍÓÚÜÑáéíóúüñ";
const czEn=w=>w.length>=5&&/[áéíóú]/.test(w)&&/(lo|la|le|los|las|les|me|te|se|nos|os)$/i.test(w); /* formas antiguas como «echólo» o «trajéronle»: no sirven de opción ni de palabra tapada */
const CZ_FN=new Set(("cuales cual quien quienes aquel aquella aquellos aquellas aquello alguno alguna algunos algunas ningun ninguno ninguna ningunos ningunas mismo misma mismos mismas todos todas todo toda cuanto cuantos cuanta cuantas mucho mucha muchos muchas poco pocos pocas otros otras otro otra ellos ellas nosotros vosotros "+
 "vuestro vuestra vuestros vuestras nuestro nuestra nuestros nuestras suyo suya suyos suyas entonces porque aunque siempre ahora antes despues delante donde cuando mientras sobre entre hasta desde segun contra hacia tambien tampoco apenas ademas asimismo luego aqui alli arriba abajo dentro fuera "+
 "estas estos esas esos aquestos aquestas cuyo cuya cuyos cuyas tanto tanta tantos tantas tales bien mejor mayor menor primero primera primeros primeras segundo segunda tercero tercera cierto cierta ciertos ciertas sino pues cinco seis siete ocho nueve diez doce veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa ciento cien mil "+
 "estaba estaban estais esteis habia habian hubiese hubiere hubiesen fueron sido siendo tenia tenian haber tener hacer poder deber querer saber venir decir").split(" ")); /* palabras que no sirven (pronombres, adverbios, números, verbos comodín): ni tapadas ni de opción falsa */
const czNorm=w=>w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
let CZP=null,CZS=null;
/* La lista de versículos de «Completa el versículo» se arma por pasos (czStep trabaja a lo sumo «ms» milisegundos y avisa si terminó): así se puede dejar lista en un momento libre,
   de a pedacitos, sin trancar el celular (armarla de golpe, la 1.ª vez que se tocaba, tardaba ~0,8 s en un celular lento). czInit() termina de una vez lo que falte. */
function czStart(){return CZS={ks:Object.keys(V),i:0,j:0,all:[],df:Object.create(null),idx:{},seen:new Set(),vs:[],re:new RegExp("^([^"+CZL+"]*)(["+CZL+"]+)([^"+CZL+"]*)$")}}
function czVerse(S,r){
  const vi=verseInfo({r}),tk=vi.text.split(/\s+/).filter(Boolean).map((raw,i,a)=>{
    const m=raw.match(S.re);if(!m)return{raw};
    const first=i===0||/[.?!:]["»”)]*$/.test(a[i-1])||/[«“¿¡"(—]/.test(m[1]);
    return{raw,pre:m[1],w:m[2],post:m[3],n:czNorm(m[2]),cap:/^[A-ZÁÉÍÓÚÜÑ]/.test(m[2]),first}});
  const ns=new Set(tk.filter(t=>t.n).map(t=>t.n));ns.forEach(n=>S.df[n]=(S.df[n]||0)+1);
  S.all.push({r,vi,tk,ns})}
function czEntry(S,e){
  const df=S.df,idx=S.idx,seen=S.seen;
  e.tk.forEach(t=>{ /* palabras "de contenido" para usar de opciones falsas */
    if(!t.n||t.first||t.n.length<4||df[t.n]>40||czEn(t.w)||CZ_FN.has(t.n)||seen.has(t.n+t.cap))return;seen.add(t.n+t.cap);
    (idx[(t.cap?"C":"l")+t.n.length]=idx[(t.cap?"C":"l")+t.n.length]||[]).push({w:t.w,n:t.n})});
  const tx=e.vi.text;
  if(/^…|…$/.test(tx)||/\d-\d+$/.test(e.vi.label)||tx.length<45||tx.length>210)return; /* sin fragmentos ni rangos; ni muy cortos ni muy largos */
  e.cand=e.tk.map((t,i)=>i).filter(i=>{const t=e.tk[i];return t.n&&!t.first&&t.n.length>=5&&df[t.n]<=25&&!czEn(t.w)&&!CZ_FN.has(t.n)&&e.tk.filter(x=>x.n===t.n).length===1});
  if(e.cand.length)S.vs.push(e)}
function czStep(S,ms){
  if(CZP)return true;
  const t0=performance.now();
  while(S.i<S.ks.length){czVerse(S,S.ks[S.i++]);if(performance.now()-t0>=ms)return false} /* 1.ª pasada: palabras de cada versículo y en cuántos sale cada una */
  while(S.j<S.all.length){czEntry(S,S.all[S.j++]);if(performance.now()-t0>=ms)return false} /* 2.ª pasada: palabras para opciones falsas y palabras que se pueden tapar */
  CZP={vs:S.vs,idx:S.idx};return true}
function czInit(){
  if(CZP)return CZP;
  czStep(CZS||czStart(),1e9);return CZP}
function czBuild(e){
  const P=CZP;
  for(const i of shuffle(e.cand).slice(0,5)){
    const t=e.tk[i],len=t.n.length,pool=[];
    for(let L=len-2;L<=len+2;L++)for(const x of P.idx[(t.cap?"C":"l")+L]||[])if(x.n!==t.n&&!e.ns.has(x.n)&&x.n.slice(0,3)!==t.n.slice(0,3))pool.push(x);
    if(pool.length<3)continue;
    const sc=x=>(x.n.slice(-2)===t.n.slice(-2)?2:x.n.slice(-1)===t.n.slice(-1)?1:0)+Math.random()*1.5-Math.abs(x.n.length-len)*.25,d=[];
    let same=0;pool.map(x=>[sc(x),x]).sort((p,q)=>q[0]-p[0]).forEach(([s,x])=>{const sf=x.n.slice(-2)===t.n.slice(-2); /* a lo sumo 2 con la misma terminación: si no, las opciones se vuelven demasiado parecidas */
      if(d.length<3&&!(sf&&same>=2)&&d.every(y=>y.n!==x.n&&y.n.slice(0,3)!==x.n.slice(0,3))){d.push(x);if(sf)same++}});
    if(d.length<3)continue;
    const bef=e.tk.slice(0,i).map(x=>x.raw).join(" "),aft=e.tk.slice(i+1).map(x=>x.raw).join(" "),b=B2I[bookOf(e.r)];
    return{cz:1,id:"z"+(hstr(e.r+"|"+i)>>>0).toString(36),l:1,b:b===undefined?5:b,r:e.r,a:t.w,d:d.map(x=>x.w),tk:e.tk,wi:i,
      q:`<span class="czr">📖 ${esc(e.vi.label)}</span>«${esc((bef?bef+" ":"")+t.pre)}<span class="blank">_____</span>${esc(t.post+(aft?" "+aft:""))}»`}}
  return null}
function czPool(n=13){ /* n preguntas, sin repetir versículo y con a lo sumo 2 por libro (si no alcanzan, se completa) */
  const P=czInit(),out=[],cnt={},used=new Set();
  for(const lim of[2,99])for(const e of shuffle(P.vs)){
    if(out.length>=n)break;const k=bookOf(e.r);
    if(used.has(e.r)||(cnt[k]||0)>=lim)continue;
    const q=czBuild(e);if(q){out.push(q);cnt[k]=(cnt[k]||0)+1;used.add(e.r)}}
  return out}
function startCloze(){
  const qs=czPool(MAXQ+3);
  if(qs.length<MAXQ){toast("No se pudo armar la partida, intenta de nuevo");return}
  startGame(qs,"cloze",{tl:D.set.time?Math.max(D.set.time,25):0})} /* leer un versículo lleva más tiempo: mínimo 25 s */

/* ---------- Adivina el personaje (v4.4) ----------
   Cada personaje trae 5 pistas, de la más difícil a la más fácil, y 3 nombres falsos (who.txt: nivel|Nombre|Libro cap:vers|pista1…5|falsa1;falsa2;falsa3).
   Se ve la 1.ª pista; con «Otra pista» aparece la siguiente. Acertar con la 1.ª vale 160 puntos; con la 2.ª, 130; 100; 70; y con la 5.ª, 40. Si fallas, 0.
   Una partida son 10 personajes: 3 fáciles, 4 intermedios y 3 difíciles (primero los que no salieron hace poco: D.wsn guarda los últimos 40).
   Entra en el mismo motor que las demás preguntas ({who:1,cl:[5 pistas]}); no cuenta para el mapa ni para el repaso de errores (como «Completa el versículo»).
   D.wh = personajes adivinados · D.whq = adivinados con solo 1 o 2 pistas · G.wn = pistas a la vista. */
const WHOD=`0|Adán|Génesis 2:20|Viví novecientos treinta años y después morí.|Dios me hizo dormir profundamente y tomó una de mis costillas.|Dios me puso en un huerto, en Edén, para que lo labrara y lo guardara.|Puse nombre a todos los animales, pero entre ellos no hallé una ayuda idónea para mí.|Fui el primer hombre que Dios creó, y mi esposa se llamó Eva.|Set;Enoc;Noé
0|Eva|Génesis 3:20|Cuando nació mi primer hijo, dije: «Adquirido he varón por Jehová».|Fui la madre de Caín y de Abel.|Dios me formó de una costilla de mi esposo mientras él dormía.|Una serpiente me engañó, y comí del fruto prohibido.|Fui la primera mujer y la esposa de Adán; me llamaron «madre de todos los vivientes».|Sara;Lea;Noemí
0|Caín|Génesis 4:8|Edifiqué una ciudad y le puse el nombre de mi hijo, Enoc.|Era labrador de la tierra, y la ofrenda que presenté no agradó a Dios.|Me fui a vivir como errante a la tierra de Nod, al oriente de Edén.|Cuando Dios me preguntó por mi hermano, respondí: «¿Soy yo guarda de mi hermano?».|Fui el primer hijo de Adán y Eva, y el primero que quitó la vida a otra persona.|Abel;Set;Lamec
0|Noé|Génesis 6:14|Mi padre me dio este nombre diciendo: «Este nos aliviará del trabajo de nuestras manos».|Tenía seiscientos años cuando el diluvio vino sobre la tierra.|Tuve tres hijos: Sem, Cam y Jafet.|Mandé una paloma, y volvió con una hoja de olivo en el pico.|Dios me ordenó construir un arca para salvar del diluvio a mi familia y a una pareja de cada animal.|Set;Enoc;Matusalén
0|Abraham|Génesis 22:13|Tenía setenta y cinco años cuando salí de Harán, y salí sin saber a dónde iba.|Dios me cambió el nombre y me puso por padre de muchas naciones.|Cuando Dios me dijo que tendría un hijo a los cien años, me reí.|Dios me pidió que ofreciera a mi hijo en un monte, pero proveyó un carnero.|Dios me prometió una descendencia como las estrellas del cielo, y me llamaron «amigo de Dios».|Lot;Jacob;Melquisedec
1|Sara|Génesis 21:2|Viví ciento veintisiete años.|Dios cambió mi nombre y me dijo que sería madre de naciones.|Me reí para mis adentros cuando oí que, ya envejecida, tendría un hijo.|Le entregué a mi esposo mi sierva Agar para tener hijos por medio de ella.|Fui la esposa de Abraham y la madre de Isaac, nacido cuando yo era anciana.|Rebeca;Lea;Raquel
1|Isaac|Génesis 22:7|Tenía cuarenta años cuando me casé con Rebeca.|Mi esposa era estéril, y oré por ella; Dios me escuchó y tuvimos dos hijos.|Cuando ya era viejo, mis ojos se ofuscaron y quedé sin vista.|Mi padre me llevó a un monte, y yo cargué la leña para el holocausto.|Fui el hijo que Dios prometió a Abraham y a Sara en su vejez.|Ismael;Lot;Labán
2|Rebeca|Génesis 24:58|Cuando me preguntaron si iría con aquel varón a una tierra lejana, respondí: «Sí, iré».|Le di agua de beber a un siervo y también a todos sus camellos.|Mi hermano se llamaba Labán.|Tuve dos hijos que se combatían dentro de mí.|Fui la esposa de Isaac y la madre de Esaú y de Jacob.|Sara;Lea;Raquel
0|Jacob|Génesis 32:28|Nací agarrado del calcañar de mi hermano gemelo.|Cambié un plato de lentejas por la primogenitura de mi hermano.|Soñé con una escalera apoyada en la tierra cuyo extremo tocaba el cielo, con ángeles que subían y bajaban.|Trabajé siete años por Raquel, y me parecieron pocos días porque la amaba.|Luché hasta el amanecer con un varón misterioso, y me cambiaron el nombre por Israel.|Isaac;Esaú;José
1|Esaú|Génesis 25:34|Nací rubio y todo velludo como una pelliza.|Fui diestro en la caza y hombre del campo.|Volví cansado del campo y pedí de aquel guisado rojo.|Mi hermano se llevó con engaño la bendición de nuestro padre.|Fui el hermano mayor y gemelo de Jacob, y también me llamaron Edom.|Ismael;Labán;Rubén
0|José, hijo de Jacob|Génesis 37:28|A los diecisiete años cuidaba las ovejas con mis hermanos.|Soñé que los manojos de mis hermanos se inclinaban ante el mío.|La esposa de mi amo mintió sobre mí y fui a parar a la cárcel.|Interpreté los sueños del faraón sobre siete vacas gordas y siete vacas flacas.|Mis hermanos me vendieron a unos mercaderes, pero llegué a gobernar Egipto y los perdoné.|Benjamín;Judá;Rubén
0|Moisés|Éxodo 2:10|Tenía ochenta años cuando hablé con el faraón.|Mi madre me escondió tres meses y luego me puso en una arquilla de juncos a la orilla del río.|Maté a un egipcio, huí a Madián y cuidé las ovejas de mi suegro.|Dios me habló desde una zarza que ardía sin consumirse.|Con la ayuda de Dios dividí el mar Rojo y en el monte recibí los diez mandamientos.|Aarón;Josué;Elías
1|Aarón|Éxodo 28:1|Tenía ochenta y tres años cuando hablamos con el faraón.|Mi hermano era tardo en el habla, y Dios dijo que yo hablaría por él.|Sostuve las manos de mi hermano en la batalla contra Amalec hasta que se puso el sol.|Con los zarcillos de oro que el pueblo me dio hice un becerro de fundición.|Fui el primer sumo sacerdote de Israel, y mi vara brotó, echó flores y produjo almendras.|Hur;Eleazar;Josué
1|Josué|Josué 24:15|Siendo joven, yo era el criado de Moisés y nunca me apartaba del tabernáculo.|De los doce espías que exploraron la tierra de Canaán, solo Caleb y yo quisimos entrar en ella.|Después de la muerte de Moisés, Dios me dijo: «Esfuérzate y sé valiente».|Crucé el Jordán con el pueblo, y los muros de Jericó cayeron al oír el gran grito.|Fui el sucesor de Moisés y dije: «Yo y mi casa serviremos a Jehová».|Aarón;Gedeón;Samuel
1|Rahab|Josué 2:1|Mi casa estaba pegada al muro de la ciudad, y yo vivía en el muro.|Escondí a dos hombres entre tascos de lino sobre mi terrado.|Les pedí que juraran salvar a mi familia, y até un cordón de grana en mi ventana.|Cuando mi ciudad fue tomada, Josué salvó mi vida y la de toda mi familia.|Fui una mujer de Jericó que ayudó a los espías de Israel, y aparezco en la genealogía de Jesús.|Débora;Rut;Jael
1|Gedeón|Jueces 7:7|Cuando un ángel me visitó, yo sacudía trigo en un lagar para esconderlo de los madianitas.|Dije que mi familia era pobre y que yo era el menor en la casa de mi padre.|Pedí una señal: un vellón de lana mojado de rocío mientras el suelo seguía seco.|Dios redujo mi ejército a trescientos hombres, los que lamieron el agua con la mano.|Vencí a los madianitas con trompetas, cántaros vacíos y antorchas.|Sansón;Barac;Samuel
0|Sansón|Jueces 16:30|Antes de nacer, un ángel anunció que yo sería nazareo y que ninguna navaja subiría sobre mi cabeza.|Despedacé con mis manos a un cachorro de león que venía bramando hacia mí.|Até teas a las colas de trescientas zorras y las solté entre los campos de mis enemigos.|Con una quijada de asno herí a mil hombres.|Dalila descubrió que mi fuerza estaba en mi cabello; al final derribé un edificio sobre mis enemigos.|Gedeón;Goliat;Jefté
1|Débora|Jueces 4:4|Estaba casada con un hombre llamado Lapidot.|Me sentaba bajo una palmera, entre Ramá y Betel, y los hijos de Israel subían a mí para que los juzgara.|Mandé llamar a Barac y le dije que Dios le ordenaba reunir diez mil hombres en el monte Tabor.|Fui con Barac a la batalla, y dije que Dios entregaría a Sísara en mano de una mujer.|Fui profetisa y jueza de Israel, y canté un cántico de victoria junto con Barac.|Rut;Ana;Dalila
0|Rut|Rut 1:16|Nací en Moab y me casé con un israelita que había venido allí por causa del hambre.|Quedé viuda, igual que mi suegra y mi cuñada.|Volví con mi suegra a Belén cuando comenzaba la siega de la cebada.|Fui a espigar al campo de un pariente de mi suegra llamado Booz.|Le dije a mi suegra: «Tu pueblo será mi pueblo, y tu Dios mi Dios»; fui bisabuela del rey David.|Noemí;Orfa;Ester
2|Noemí|Rut 1:20|Salí de Belén por el hambre con mi esposo y mis dos hijos.|Perdí a mi esposo y a mis dos hijos en tierra extranjera.|Pedí que ya no me llamaran por mi nombre, sino Mara, porque el Todopoderoso me había llenado de amargura.|Aconsejé a mi nuera que se acercara a nuestro pariente Booz, que aventaba la cebada en la era.|Mi nuera Rut se quedó conmigo, y yo cuidé en mi regazo a mi nieto Obed.|Orfa;Ana;Raquel
1|Ana|1 Samuel 1:11|Mi esposo me daba una parte escogida porque me amaba, aunque Dios había cerrado mi matriz.|Otra esposa de mi marido tenía hijos y me provocaba, porque yo no los tenía.|Oré con amargura en el santuario y el sacerdote pensó que yo estaba borracha.|Prometí a Dios que, si me daba un hijo varón, lo dedicaría a Él todos los días de su vida.|Fui la madre del profeta Samuel, y cada año le llevaba una túnica pequeña.|Noemí;Rut;Abigail
1|Samuel|1 Samuel 3:10|De niño ministraba delante de Dios, vestido con un efod de lino.|Una noche oí que me llamaban y pensé que era el sacerdote Elí, hasta que entendí que era Dios.|Levanté una piedra y la llamé «Eben-ezer»: «Hasta aquí nos ayudó Jehová».|Cuando el pueblo pidió un rey, ungí a Saúl con una ampolla de aceite.|Fui juez y profeta; mi madre, Ana, me dedicó a Dios desde pequeño, y después ungí a David.|Natán;Josué;Gedeón
0|Saúl|1 Samuel 9:2|Salí a buscar las asnas perdidas de mi padre, y encontré un reino.|Era tan alto que, del hombro arriba, sobrepasaba a cualquiera del pueblo.|Un espíritu malo me atormentaba, y me aliviaba el arpa de un joven pastor.|Dios me quitó el reino porque perdoné a Agag y lo mejor del ganado.|Fui el primer rey de Israel, y por celos perseguí a David.|Samuel;Jonatán;Abner
0|David|1 Samuel 17:49|Fui el menor de los hijos de Isaí, y cuidaba las ovejas de mi padre.|Con mis propias manos defendí al rebaño de un león y de un oso.|Samuel me ungió con aceite, y con mi arpa calmaba a un rey atormentado.|Vencí a un gigante filisteo con una honda y una piedra.|Fui el segundo rey de Israel, escribí muchos salmos y conquisté la fortaleza de Sión.|Saúl;Salomón;Jonatán
1|Jonatán|1 Samuel 18:4|Subí trepando una peña, con mi paje de armas detrás de mí, para atacar un puesto de los filisteos.|Dije que para Dios no es difícil salvar con mucha gente o con poca.|Mi alma quedó ligada con la de un joven pastor, y lo amé como a mi propia alma.|A mi amigo le di mi manto, mi espada, mi arco y mi talabarte.|Fui hijo del rey Saúl y el mejor amigo de David; morí con mi padre en el monte Gilboa.|Abner;Joab;Absalón
0|Goliat|1 Samuel 17:4|Mi ciudad era Gat.|Medía seis codos y un palmo de altura.|Mi coraza pesaba cinco mil siclos y el asta de mi lanza era como un enjullo de telar.|Durante cuarenta días desafié al ejército de Israel: «Dadme un hombre que pelee conmigo».|Un pastorcillo me derribó con una honda y me cortó la cabeza con mi propia espada.|Og;Sísara;Abner
0|Salomón|1 Reyes 3:5|Mi madre fue Betsabé, y Dios me amó desde que nací.|Tuve setecientas esposas y trescientas concubinas.|Dos mujeres se disputaban un niño, y propuse partirlo por la mitad.|Compuse tres mil proverbios y mil cinco cantares.|Fui el hijo de David que pidió a Dios un corazón entendido y edificó el templo en siete años.|Absalón;Roboam;Josías
2|Absalón|2 Samuel 18:9|Mandé a mis criados matar a mi hermano Amnón cuando su corazón estaba alegre por el vino.|No había en todo Israel un hombre tan hermoso como yo, y no tenía ningún defecto.|Cada año me cortaba el cabello, y pesaba doscientos siclos.|Me hice de carros, de caballos y de cincuenta hombres, y robé el corazón de los de Israel.|Me rebelé contra mi padre, el rey David, y mi cabeza quedó atrapada en un árbol, entre el cielo y la tierra.|Adonías;Joab;Roboam
1|Elías|1 Reyes 18:38|Dios me mandó esconderme junto a un arroyo, y unos cuervos me traían pan y carne.|Una viuda de Sarepta me dio de comer, y su harina y su aceite no se acabaron.|Abatido, me senté bajo un enebro y pedí morirme; luego Dios me habló en un silbo apacible y delicado.|En el monte Carmelo desafié a cuatrocientos cincuenta profetas de Baal, y cayó fuego del cielo.|No morí: subí al cielo en un torbellino, en un carro de fuego.|Eliseo;Samuel;Jonás
2|Eliseo|2 Reyes 5:10|Estaba arando con doce yuntas de bueyes cuando un profeta echó su manto sobre mí.|Pedí que las dos partes del espíritu de mi maestro fueran sobre mí.|Con el manto de mi maestro herí las aguas del Jordán, y se apartaron.|Eché un palo en el agua, y el hierro de un hacha salió nadando.|Le dije a un jefe del ejército, enfermo de lepra, que se lavara siete veces en el Jordán.|Elías;Isaías;Jeremías
2|Jezabel|1 Reyes 21:7|Mi padre era Et-baal, rey de los sidonios.|Mataba a los profetas de Dios, y a mi mesa comían cuatrocientos profetas de los bosques.|Me casé con el rey Acab, y juntos servimos a Baal.|Escribí cartas con el sello de mi esposo para que apedrearan a un hombre y quedarnos con su viña.|Me pinté los ojos y adorné mi cabeza, pero me arrojaron por una ventana, y los perros comieron mi carne.|Atalía;Dalila;Vasti
0|Jonás|Jonás 2:1|Mi padre se llamaba Amitai.|Dios me mandó a Nínive, pero huí en un barco rumbo a Tarsis.|Una gran tempestad sacudió el barco mientras yo dormía; pedí que me echaran al mar.|Dios preparó un gran pez que me tragó, y estuve en su vientre tres días y tres noches.|Prediqué en Nínive y la gente se arrepintió; luego me enojé, y Dios usó una calabacera para enseñarme.|Oseas;Amós;Elías
0|Daniel|Daniel 6:16|De joven me llevaron cautivo a Babilonia y me pusieron el nombre de Beltsasar.|Decidí no contaminarme con la comida ni con el vino del rey.|Dios me dio entendimiento en toda visión y sueños; expliqué al rey el sueño de una gran estatua.|Interpreté la escritura que apareció en la pared: «Mene, Mene, Tekel, Uparsin».|Seguí orando tres veces al día con mis ventanas abiertas hacia Jerusalén, y me echaron al foso de los leones.|Ezequiel;Jeremías;Nehemías
1|Nabucodonosor|Daniel 4:33|Vine a Jerusalén y la cerqué en el tercer año del reinado de Joacim.|Soñé con una gran imagen, y mi espíritu se turbó.|Hice una estatua de oro de sesenta codos de altura en el campo de Dura.|Mandé calentar un horno siete veces más, y vi a cuatro varones sueltos que se paseaban en medio del fuego.|Presumí de la gran Babilonia que edifiqué; por eso comí hierba como los bueyes hasta reconocer al Altísimo.|Belsasar;Darío;Ciro
0|Ester|Ester 4:14|Mi nombre hebreo era Hadasa.|Quedé huérfana y mi primo me crió como a su propia hija.|El rey me amó más que a todas las mujeres, y me puso la corona real en lugar de la reina Vasti.|Ayuné tres días con mi pueblo y dije: «Si perezco, que perezca».|Entré ante el rey sin ser llamada y acusé al malvado Amán, que quería exterminar a los judíos.|Rut;Débora;Abigail
0|Job|Job 1:21|Tenía siete hijos y tres hijas.|Mis bienes eran siete mil ovejas, tres mil camellos, quinientas yuntas de bueyes y quinientas asnas.|Perdí mis bienes y a mis hijos, rasgué mi manto y adoré a Dios.|Me cubrieron llagas de pies a cabeza, y me senté entre ceniza a rascarme con una teja.|Dije: «Jehová dio, y Jehová quitó»; después Dios me devolvió el doble de lo que había perdido.|Noé;Daniel;Jacob
2|Nehemías|Nehemías 4:17|Yo servía como copero del rey Artajerjes.|El rey me vio triste y me permitió ir a reconstruir la ciudad de mis padres.|De noche, con unos pocos hombres, recorrí los muros derribados de Jerusalén sin decir nada a nadie.|Mis enemigos Sanbalat y Tobías se enfurecieron; trabajábamos con una mano y con la otra sosteníamos la espada.|Terminamos de reconstruir el muro de Jerusalén en cincuenta y dos días.|Esdras;Zorobabel;Mardoqueo
1|Isaías|Isaías 6:8|Soy hijo de Amoz y profeté en los días de los reyes Uzías, Jotam, Acaz y Ezequías.|Por mandato de Dios anduve desnudo y descalzo como señal.|Vi al Señor sentado en un trono alto, y unos serafines con seis alas cubrían sus rostros.|Un serafín tomó con unas tenazas un carbón encendido del altar y tocó mi boca.|Anuncié que la virgen concebiría y daría a luz un hijo llamado Emanuel.|Jeremías;Ezequiel;Oseas
1|Jeremías|Jeremías 1:5|Mi padre, Hilcías, era sacerdote en Anatot, en tierra de Benjamín.|Cuando Dios me llamó, dije que era un niño y que no sabía hablar.|Fui a la casa del alfarero y lo vi trabajar sobre la rueda.|El rey cortó con un cuchillo el rollo que contenía mis palabras y lo echó al fuego.|Me echaron en una mazmorra donde me hundí en el cieno por anunciar la palabra de Dios.|Isaías;Ezequiel;Baruc
2|Ezequiel|Ezequiel 37:4|Fui sacerdote, hijo de Buzi, y estuve entre los cautivos junto al río Quebar.|Vi visiones de Dios: cuatro seres vivientes con ruedas que se movían a su lado.|Dios me dio a comer un rollo y me puso por atalaya sobre Israel.|Dibujé la ciudad de Jerusalén en un adobe y me acosté trescientos noventa días sobre un costado.|Vi un campo lleno de huesos secos, y al profetizar sobre ellos volvieron a vivir.|Daniel;Jeremías;Isaías
0|Juan el Bautista|Mateo 3:4|Mi padre Zacarías era sacerdote, y mi madre era estéril y ya anciana cuando nací.|Mi nacimiento fue anunciado por un ángel, y desde el vientre de mi madre fui lleno del Espíritu Santo.|Viví en el desierto, vestido de pelos de camello, y mi comida eran langostas y miel silvestre.|Prediqué en el Jordán el bautismo del arrepentimiento, y dije: «Es necesario que él crezca, y que yo mengüe».|Bauticé a Jesús, y por reprender a un rey, Herodes, me encarcelaron y me cortaron la cabeza.|Simeón;Andrés;Felipe
0|María, madre de Jesús|Lucas 1:38|Vivía en Nazaret, y estaba comprometida con un carpintero llamado José.|El ángel Gabriel me dijo: «Salve, muy favorecida; el Señor es contigo».|Respondí: «He aquí la sierva del Señor; hágase en mí conforme a tu palabra».|Mi hijo nació en Belén y lo acosté en un pesebre porque no había lugar en el mesón.|Estuve junto a la cruz de mi hijo; soy la madre de Jesús.|María Magdalena;Isabel;Marta
1|José, esposo de María|Mateo 1:20|Era de la casa de David, y mi oficio era el de carpintero.|Como era justo, quise dejar a mi prometida en secreto, pero un ángel me habló en sueños.|El ángel me dijo: «No temas recibir a María por esposa».|Subí a Belén para el censo con mi esposa, y allí nació el niño.|Otro sueño me avisó que huyera a Egipto con el niño y su madre porque Herodes quería matarlo.|Zacarías;Simeón;Nicodemo
2|Isabel|Lucas 1:41|Era descendiente de Aarón, y mi esposo era el sacerdote Zacarías.|Era estéril, y ya éramos ancianos, pero Dios nos dio un hijo.|Mi parienta María vino a visitarme, y la criatura saltó en mi vientre.|Fui llena del Espíritu Santo y dije a María: «Bendita tú entre las mujeres».|Fui la madre de Juan el Bautista.|Ana;Sara;Noemí
0|Pedro|Mateo 16:16|Era pescador en el mar de Galilea, junto a mi hermano.|Jesús me dijo: «Venid en pos de mí, y os haré pescadores de hombres».|Caminé sobre las aguas hacia Jesús, pero me hundí cuando tuve miedo.|Dije: «Tú eres el Cristo, el Hijo del Dios viviente», y Jesús dijo que sobre esta piedra edificaría su iglesia.|Con la espada corté la oreja de un siervo, y luego negué tres veces a Jesús antes de que cantara el gallo.|Andrés;Juan, el apóstol;Santiago
1|Andrés|Juan 1:40|Antes de seguir a Jesús fui discípulo de Juan el Bautista.|Soy de Betsaida y trabajaba como pescador.|Le dije a mi hermano: «Hemos hallado al Mesías».|Cuando había una multitud hambrienta, señalé a un muchacho que tenía cinco panes y dos peces.|Fui uno de los doce apóstoles y el hermano de Simón Pedro.|Mateo;Tomás;Felipe
1|Juan, el apóstol|Juan 13:23|Mi padre se llamaba Zebedeo, y mi hermano Santiago y yo éramos pescadores.|Jesús nos puso por sobrenombre «hijos del trueno».|En la última cena estuve recostado junto a Jesús, y me conocían como el discípulo a quien Jesús amaba.|Desde la cruz, Jesús me encargó el cuidado de su madre.|Estuve en la isla de Patmos, y allí recibí las visiones del Apocalipsis.|Pedro;Andrés;Felipe
1|Mateo|Mateo 9:9|Me sentaba a cobrar impuestos para los romanos.|Jesús me vio sentado al banco de los tributos.|Jesús me dijo: «Sígueme», y me levanté y lo seguí.|Preparé un gran banquete en mi casa para Jesús, con muchos otros cobradores de impuestos.|Fui un cobrador de impuestos que se hizo apóstol y escribió un Evangelio.|Andrés;Felipe;Bartolomé
0|Tomás|Juan 20:28|Dije: «Vamos también nosotros, para que muramos con él».|Pregunté a Jesús: «Señor, no sabemos adónde vas; ¿cómo podemos saber el camino?».|No estaba presente cuando Jesús resucitado se apareció a los demás discípulos.|Dije que no creería si no metía mi dedo en las marcas de los clavos y mi mano en su costado.|Cuando vi a Jesús, exclamé: «¡Señor mío, y Dios mío!».|Felipe;Andrés;Bartolomé
0|Judas Iscariote|Mateo 26:15|Era uno de los doce, y tenía la bolsa del dinero, de la cual sustraía.|Fui a los principales sacerdotes y les pregunté cuánto me darían si les entregaba a Jesús.|Me ofrecieron treinta piezas de plata.|Entregué a Jesús con un beso en el huerto.|Me arrepentí, devolví el dinero y me ahorqué.|Pedro;Tomás;Santiago
0|Zaqueo|Lucas 19:5|Era jefe de los publicanos y muy rico, y vivía en Jericó.|Era pequeño de estatura y no podía ver a Jesús por causa de la multitud.|Corrí delante y me subí a un árbol sicómoro.|Jesús me dijo: «Date prisa, desciende, porque hoy es necesario que me quede en tu casa».|Prometí dar la mitad de mis bienes a los pobres y devolver cuatro veces lo que hubiera defraudado.|Mateo;Nicodemo;Bartimeo
1|Nicodemo|Juan 3:3|Era fariseo, principal entre los judíos.|Fui a ver a Jesús de noche.|Jesús me dijo que el que no naciere de nuevo no puede ver el reino de Dios.|Pregunté: «¿Cómo puede un hombre nacer siendo viejo?».|Después llevé cerca de cien libras de mirra y áloe para sepultar a Jesús.|Gamaliel;Zaqueo;Caifás
1|Lázaro|Juan 11:43|Vivía en Betania con mis hermanas Marta y María.|Jesús lloró por mí.|Había estado cuatro días en el sepulcro cuando Jesús llegó.|Jesús gritó: «¡Ven fuera!», y salí con las manos y los pies atados con vendas.|Jesús me resucitó, y los principales sacerdotes también quisieron matarme.|Nicodemo;Bartimeo;Zaqueo
1|Marta|Lucas 10:41|Vivía en Betania con mi hermana María y mi hermano Lázaro.|Recibí a Jesús en mi casa y me ocupé en muchos quehaceres.|Le pedí a Jesús que dijera a mi hermana que me ayudara a servir.|Jesús me dijo que yo estaba cuidadosa y turbada con muchas cosas, y que solo una era necesaria.|Cuando murió mi hermano, dije a Jesús: «Yo he creído que tú eres el Cristo, el Hijo de Dios».|Isabel;Lidia;Dorcas
1|María Magdalena|Juan 20:16|Jesús había echado de mí siete demonios.|Estuve junto a la cruz de Jesús cuando murió.|Fui al sepulcro de madrugada y lo encontré vacío.|Me quedé llorando junto al sepulcro y creí que era el hortelano quien me hablaba.|Cuando Jesús me llamó por mi nombre, dije: «¡Raboni!», y fui la primera en verlo resucitado.|Marta;Isabel;Lidia
1|Poncio Pilato|Mateo 27:24|Fui gobernador de Judea en el año quince del emperador Tiberio.|Interrogué a Jesús y le pregunté: «¿Eres tú el Rey de los judíos?».|Mi esposa me mandó decir que no tuviera nada que ver con ese justo, por un sueño.|Pregunté: «¿Qué es la verdad?», y no hallé ninguna culpa en Jesús.|Me lavé las manos delante del pueblo y entregué a Jesús para que lo crucificaran.|Herodes;Caifás;Félix
1|Barrabás|Mateo 27:21|Era un preso famoso, y estaba en la cárcel con otros amotinados.|En una revuelta había cometido un homicidio.|Había la costumbre de soltar en la fiesta a un preso, a elección del pueblo.|El pueblo pidió mi libertad en lugar de la de Jesús.|Me soltaron a mí, y Jesús fue crucificado.|Caifás;Herodes;Pilato
1|Esteban|Hechos 7:60|Fui escogido como uno de los siete para servir, siendo un varón lleno de fe y del Espíritu Santo.|Hacía grandes prodigios y señales entre el pueblo.|Mis acusadores vieron mi rostro como el rostro de un ángel.|Dije: «Veo los cielos abiertos y al Hijo del Hombre a la diestra de Dios».|Fui el primer mártir cristiano: me apedrearon, y oré: «Señor, no les imputes este pecado».|Silas;Bernabé;Pedro
0|Pablo|Hechos 9:4|Nací en Tarso de Cilicia y me crié a los pies de Gamaliel.|Perseguía a los cristianos, y guardé las ropas de quienes apedrearon a Esteban.|Camino a Damasco, una luz del cielo me rodeó y una voz dijo: «Saulo, Saulo, ¿por qué me persigues?».|Mi oficio era hacer tiendas, y escribí muchas cartas a las iglesias.|Fui apóstol de los gentiles; me azotaron, me apedrearon y sufrí tres naufragios.|Pedro;Bernabé;Silas
1|Bernabé|Hechos 4:36|Me llamaba José, y los apóstoles me pusieron el sobrenombre «hijo de consolación».|Era levita, natural de Chipre, y vendí un campo para poner el dinero a los pies de los apóstoles.|Cuando todos temían a Saulo, yo lo presenté a los apóstoles.|Fui a Antioquía y busqué a Saulo en Tarso para que trabajara conmigo.|Viajé con Pablo en su primer viaje misionero, y luego nos separamos por causa de Marcos.|Silas;Timoteo;Esteban
1|Timoteo|Hechos 16:1|Era de Listra; mi madre era judía y mi padre griego.|Mi abuela Loida y mi madre Eunice me enseñaron la fe.|Desde niño conocí las Sagradas Letras.|Pablo me dijo: «Ninguno tenga en poco tu juventud».|Pablo me llamó «verdadero hijo en la fe» y me escribió dos cartas.|Tito;Silas;Bernabé
1|Lucas|Colosenses 4:14|Soy médico, y Pablo me llamó «el amado».|Estuve con Pablo en su prisión, y él escribió que yo era el único que estaba con él.|Escribí a un hombre llamado Teófilo para que supiera la certeza de lo que se le había enseñado.|Escribí un Evangelio y el libro de los Hechos.|En Hechos cuento muchos viajes de Pablo con la palabra «nosotros».|Marcos;Timoteo;Silas
2|Priscila|Hechos 18:2|Tuve que salir de Roma porque el emperador Claudio mandó que todos los judíos salieran.|En Corinto recibí a Pablo en mi casa, porque teníamos el mismo oficio: hacer tiendas.|Junto a mi esposo expliqué con más exactitud el camino de Dios a un varón elocuente.|Arriesgué mi cuello por la vida de Pablo.|Mi esposo se llamaba Aquila, y una iglesia se reunía en nuestra casa.|Lidia;Dorcas;Febe
2|Lidia|Hechos 16:14|Era vendedora de púrpura, de la ciudad de Tiatira.|Vivía en Filipos y adoraba a Dios.|Pablo habló junto al río, y el Señor abrió mi corazón.|Fui bautizada con toda mi familia.|Dije a Pablo y a sus compañeros: «Entrad en mi casa y quedaos».|Priscila;Dorcas;Febe
2|Dorcas|Hechos 9:36|Vivía en Jope y era una discípula de Jesús.|Mi otro nombre era Tabita.|Estaba llena de buenas obras y de limosnas que hacía.|Hacía túnicas y vestidos para las viudas.|Enfermé y morí, pero Pedro oró y me dijo: «Tabita, levántate».|Priscila;Lidia;Febe
2|Cornelio|Hechos 10:1|Era centurión de la compañía llamada la Italiana, en Cesarea.|Era piadoso y temeroso de Dios con toda mi casa, y hacía muchas limosnas.|Un ángel me dijo que mandara llamar a un hombre llamado Simón, que se llamaba Pedro.|Pedro llegó, y mientras hablaba en mi casa, el Espíritu Santo cayó sobre todos los que oían.|Siendo soldado romano, no judío, fui bautizado con toda mi casa.|Silas;Bernabé;Félix
2|Apolos|Hechos 18:24|Era natural de Alejandría, un judío elocuente.|Era poderoso en las Escrituras.|Solo conocía el bautismo de Juan.|Priscila y Aquila me explicaron con más exactitud el camino de Dios.|Pablo plantó y yo regué, pero Dios dio el crecimiento.|Silas;Tito;Marcos
2|Eutico|Hechos 20:9|Estaba en Troas, y Pablo hablaba hasta la medianoche.|Era un joven sentado en una ventana de un tercer piso.|Me venció un sueño profundo mientras Pablo alargaba su discurso.|Caí desde el piso tercero y me levantaron muerto.|Pablo se echó sobre mí y dijo: «No os alborotéis, que su alma está en él».|Timoteo;Silas;Tíquico`;
const WHO=WHOD.trim().split("\n").filter(Boolean).map(l=>{const p=l.split("|"),b=B2I[bookOf(p[2])];return{l:+p[0],a:p[1],r:p[2],cl:p.slice(3,8),d:p[8].split(";"),b:b===undefined?5:b,id:"w"+(hstr(p[1])>>>0).toString(36),who:1,q:"¿Quién soy?"}});
const WHO_PTS=[160,130,100,70,40];
const WHO_RULES=`<h3>🕵️ Adivina el personaje</h3><p>Te damos <b>pistas de a una</b> y tú eliges quién es.</p><p>Si aciertas con la 1.ª pista ganas <b>160 puntos</b>; con la 2.ª, 130; y así hasta <b>40</b> con la 5.ª. Si fallas, no sumas.</p><p>Toca <b>«Otra pista»</b> cuando quieras una más fácil.</p>`;
function whoPool(){
  const seen=Array.isArray(D.wsn)?D.wsn:[],take=(l,n)=>{const p=WHO.filter(w=>w.l===l);return[...shuffle(p.filter(w=>!seen.includes(w.id))),...shuffle(p.filter(w=>seen.includes(w.id)))].slice(0,n)};
  return[...take(0,3),...take(1,4),...take(2,3)]}
function whoHTML(q,n,done){ /* n = pistas a la vista; done = ya respondiste: se muestran las 5 (las que no habías visto, apagadas) */
  const cl=q.cl.map((c,i)=>i<n||done?`<li class="${i<n?"on":"off"}${!done&&i===n-1&&n>1?" new":""}"><i>${i+1}</i><span>${esc(c)}</span></li>`:"").join("");
  return`<div class="q who"><div class="whh"><span>🔎 ¿Quién soy?</span><b>${done?"Lo viste con "+n+" pista"+(n>1?"s":""):"Pista "+n+" de 5 · vale "+WHO_PTS[n-1]+" pts"}</b></div><ol class="clues">${cl}</ol></div>`}
const whoBtn=n=>n>=5?"Ya tienes todas las pistas":`💡 Otra pista · pasa a valer ${WHO_PTS[n]} pts`;
function whoMore(){
  if(!G||G.done||G.over||G.mode!=="who"||G.wn>=5)return;
  G.wn++;Snd.play("click");const q=G.q,box=$(".q.who");if(box)box.outerHTML=whoHTML(q,G.wn);
  const b=$("#clue");if(b){b.textContent=whoBtn(G.wn);if(G.wn>=5)b.disabled=true}
  sceneFit();
  const sp=$("#spk");if(D.set.tts&&Tts.ok&&sp)Tts.say("Pista "+G.wn+": "+q.cl[G.wn-1].replace(/[«»]/g," "),sp)}
function startWho(){
  const qs=whoPool();
  if(qs.length<MAXQ){toast("No se pudo armar la partida, intenta de nuevo");return}
  D.wsn=[...(Array.isArray(D.wsn)?D.wsn:[]),...qs.map(q=>q.id)].slice(-40);
  startGame(qs.map(w=>Object.assign({},w)),"who",{tl:D.set.time?Math.max(D.set.time,30):0})} /* leer pistas lleva más tiempo: mínimo 30 s */
function whoGo(){ /* la primera vez explica cómo se juega */
  if(D.whi){startWho();return}
  modal(WHO_RULES,[{t:"Volver",cls:"ghost"},{t:"¡A jugar!",cls:"gold",fn:()=>{D.whi=1;sv();startWho()}}])}

/* ---------- Verdadero o Falso (v4.11) ----------
   Una afirmación y dos botones grandes: ✓ Verdadero / ✕ Falso. TFS trae las afirmaciones (nivel|V o F|afirmación|referencia|explicación), todas comprobadas
   contra el versículo de la Reina-Valera 1909 que muestra la app; cada falsa es una verdadera con UN dato cambiado (un nombre, un número, un lugar).
   Una partida son 10: 3 fáciles, 4 intermedias y 3 difíciles, con 5 verdaderas y 5 falsas (nunca más de 3 seguidas iguales), sin repetir cita ni capítulo.
   Salen primero las que no viste (D.tsn guarda las últimas 250). Entra en el mismo motor que las demás preguntas ({tf:1}), pero no cuenta para el mapa,
   el repaso de errores ni las estadísticas por nivel (con solo 2 opciones se acierta más): cada acierto vale hasta 100 puntos y lleva su propia cuenta
   (D.tfo = aciertos · D.tfg = partidas · D.tfp = partidas de 10 de 10). Es solo para jugar solo: no entra en las salas con amigos (no cambia NETV). */
const TFS=`0|V|Dios creó los cielos y la tierra.|Génesis 1:1|Es la primera frase de la Biblia.
0|V|Dios descansó el séptimo día de la creación.|Génesis 2:2|Después de terminar su obra, reposó el día séptimo.
0|F|Dios formó al hombre del agua del mar.|Génesis 2:7|Lo formó del polvo de la tierra y sopló en su nariz aliento de vida.
0|V|Dios formó a la mujer de una costilla del hombre.|Génesis 2:22|Dios tomó una de sus costillas mientras Adán dormía.
0|F|Abel mató a su hermano Caín.|Génesis 4:8|Fue al revés: Caín mató a su hermano Abel, por envidia.
0|V|Noé construyó un arca por mandato de Dios.|Génesis 6:14|Dios le dijo: «Hazte un arca».
0|F|Durante el diluvio llovió cuarenta años seguidos.|Génesis 7:12|Llovió cuarenta días y cuarenta noches.
0|V|Dios puso su arco en las nubes como señal de su pacto con Noé.|Génesis 9:13|Fue la señal de que no habría otro diluvio que destruyera la tierra.
0|F|La mujer de Lot se convirtió en una columna de fuego.|Génesis 19:26|Se volvió estatua de sal.
0|V|La hija del faraón sacó a Moisés del río y lo adoptó.|Éxodo 2:10|Le puso Moisés porque dijo: «de las aguas lo saqué».
0|V|Dios habló a Moisés desde una zarza que ardía sin consumirse.|Éxodo 3:2|La zarza ardía en fuego, pero no se quemaba.
0|F|Los israelitas cruzaron el mar Rojo en barcas.|Éxodo 14|Pasaron por en medio del mar, en seco.
0|V|Dios alimentó a los israelitas en el desierto con el maná.|Éxodo 16:15|Moisés les dijo: «Es el pan que Jehová os da para comer».
0|F|Moisés recibió las tablas de la ley en el monte Carmelo.|Éxodo 31:18|Las recibió en el monte Sinaí.
0|V|Los Diez Mandamientos incluyen «No matarás».|Éxodo 20:13|Está en Éxodo 20, junto con «Honra a tu padre y a tu madre».
0|F|Moisés entró con el pueblo a la Tierra Prometida.|Deuteronomio 3:27|Dios solo le dejó verla de lejos; Josué guió al pueblo.
1|F|Abraham tenía cincuenta años cuando nació Isaac.|Génesis 21:5|Tenía cien años: ya era muy anciano.
1|F|Dios pidió a Abraham que sacrificara a su hijo Ismael.|Génesis 22:2|Le pidió a Isaac; al final un carnero ocupó su lugar.
1|F|Jacob soñó con una montaña que llegaba hasta el cielo.|Génesis 28:12|Soñó con una escalera, y los ángeles de Dios subían y descendían por ella.
1|F|Jacob vendió su primogenitura a Esaú por un guisado de lentejas.|Génesis 25:34|Fue al revés: Esaú menospreció su primogenitura y se la vendió a Jacob.
1|V|Después de luchar con un varón, Jacob recibió el nombre de Israel.|Génesis 32:28|«Has peleado con Dios y con los hombres, y has vencido», le dijo.
1|F|José fue vendido por sus hermanos por veinte piezas de oro.|Génesis 37:28|Fueron veinte piezas de plata.
1|F|El faraón puso a José sobre toda la tierra de Canaán.|Génesis 41:41|Lo puso sobre toda la tierra de Egipto: de la cárcel a gobernar, justo debajo del faraón.
1|F|José interpretó el sueño del faraón: siete años de abundancia y luego tres de hambre.|Génesis 41:29|Fueron siete años de abundancia y luego siete de hambre.
1|F|Moisés tenía cuarenta años cuando habló con el faraón.|Éxodo 7:7|Tenía ochenta años, y Aarón ochenta y tres.
1|F|Moisés estuvo diez días en el monte con Dios.|Éxodo 24:18|Estuvo cuarenta días y cuarenta noches.
1|F|Mientras Moisés estaba en el monte, el pueblo hizo un becerro de plata.|Éxodo 32:4|Era un becerro de oro: Aarón lo formó con el oro que le dieron.
1|F|Los israelitas vagaron diez años por el desierto.|Números 14:33|Fueron cuarenta años.
1|F|El animal que habló a Balaam fue un caballo.|Números 22:28|Fue su asna: Dios le abrió la boca.
1|F|Moisés golpeó la peña tres veces para que saliera agua.|Números 20:11|La golpeó dos veces con su vara.
1|F|Los dos espías que animaron al pueblo a entrar a Canaán fueron Josué y Aarón.|Números 14:6-9|Fueron Josué y Caleb.
1|V|La serpiente de metal que levantó Moisés sanaba a los mordidos por las serpientes.|Números 21:9|Quien la miraba, vivía.
1|V|Moisés tenía ciento veinte años cuando murió.|Deuteronomio 34:7|Su vista no se había oscurecido ni había perdido su vigor.
1|V|Los hombres de Babel quisieron edificar una torre cuya cúspide llegara al cielo.|Génesis 11:4|Dios confundió sus lenguas.
1|V|Dios mostró a Abraham el cielo y le dijo que contara las estrellas.|Génesis 15:5|Así de numerosa sería su descendencia.
1|F|Dios destruyó Sodoma y Gomorra con un diluvio.|Génesis 19:24|Hizo llover sobre ellas azufre y fuego desde el cielo.
1|V|Jacob nació agarrado del talón de su hermano Esaú.|Génesis 25:25-26|Por eso lo llamaron Jacob.
1|V|José dijo a sus hermanos que lo que ellos pensaron para mal, Dios lo encaminó para bien.|Génesis 50:20|Lo dijo después de la muerte de Jacob.
1|F|El primer sumo sacerdote de Israel fue Moisés.|Éxodo 28:1|Lo fue su hermano Aarón.
1|F|Según la ley, el cerdo era un animal limpio.|Levítico 11:7|Lo tendrían por inmundo.
1|V|La ley de Moisés mandaba trabajar seis días y reposar el séptimo.|Levítico 23:3|El día séptimo era de reposo y de santa convocación.
1|V|El mandamiento «Amarás a tu prójimo como a ti mismo» ya está en la ley de Moisés.|Levítico 19:18|Jesús también lo citó.
1|V|Nimrod fue un vigoroso cazador delante de Jehová.|Génesis 10:9|De ahí viene el dicho «como Nimrod, vigoroso cazador».
1|F|Noé tuvo tres hijos: Sem, Cam y Set.|Génesis 6:10|Sus hijos eran Sem, Cam y Jafet. Set era hijo de Adán.
1|V|La serpiente era más astuta que todos los animales del campo.|Génesis 3:1|Así la presenta Génesis 3.
1|F|La Biblia dice que el fruto prohibido era una manzana.|Génesis 3:6|El texto solo dice «el fruto del árbol»; no dice qué fruto era.
1|F|Dios creó el sol, la luna y las estrellas el primer día.|Génesis 1:19|Los hizo el cuarto día.
2|F|Adán vivió más años que Matusalén.|Génesis 5:27|Matusalén vivió 969 años, la vida más larga que registra la Biblia. Adán vivió 930.
2|F|Raquel murió al dar a luz a José.|Génesis 35:18|Murió al nacer Benjamín, en el camino a Efrata.
2|F|José murió en Egipto a los 120 años.|Génesis 50:26|Murió a los 110 años.
2|F|La hermana de Moisés se llamaba Séfora.|Éxodo 15:20|Se llamaba Miriam; Séfora era su esposa.
2|F|La madre de Moisés se llamaba Noemí.|Éxodo 6:20|Se llamaba Jocabed. Noemí fue la suegra de Rut.
2|F|Bezaleel, el artesano del tabernáculo, era de la tribu de Leví.|Éxodo 31:2|Era de la tribu de Judá.
2|F|La vara de Aarón reverdeció y dio higos.|Números 17:8|Echó flores y produjo almendras.
2|F|Cuatro hombres cargaron en un palo el racimo de uvas que cortaron los espías.|Números 13:23|Fueron dos hombres los que lo llevaron en un palo.
2|V|Nadie conoce el lugar donde fue sepultado Moisés.|Deuteronomio 34:6|Fue sepultado en el valle, en tierra de Moab, frente a Bet-peor.
2|F|Cada siete años se celebraba el año del jubileo.|Levítico 25:10|El jubileo era cada cincuenta años. Cada siete años era el año sabático.
2|V|Durante el Día de la Expiación, el macho cabrío vivo cargaba con los pecados del pueblo y era enviado al desierto.|Levítico 16:21|De ahí viene la expresión «chivo expiatorio».
2|V|El pectoral del sumo sacerdote llevaba doce piedras, una por cada tribu.|Éxodo 28:21|Cada piedra tenía grabado el nombre de una tribu.
2|F|El Arca del pacto se hizo de madera de cedro.|Éxodo 25:10|Se hizo de madera de acacia («Sittim») cubierta de oro.
2|F|Los levitas recibieron un gran territorio, como las demás tribus.|Números 18:20|No tuvieron heredad de tierra: Dios fue su porción.
2|F|José interpretó que los tres sarmientos del sueño del copero eran tres años.|Génesis 40:12|Eran tres días.
2|F|Melquisedec, rey de Sodoma, sacó pan y vino para Abraham.|Génesis 14:18|Era rey de Salem y sacerdote del Dios alto.
2|F|Cuando José tenía treinta años, apacentaba las ovejas con sus hermanos.|Génesis 37:2|Tenía diecisiete años. Tenía treinta cuando se presentó ante el faraón.
0|V|David era pastor de ovejas antes de ser rey.|1 Samuel 16:11|Era el menor de los hijos de Isaí.
0|F|David mató a Goliat con una espada.|1 Samuel 17|Lo venció con una honda y una piedra, sin tener espada en la mano.
0|F|El rey David construyó el templo de Jerusalén.|1 Reyes 6:1|Lo construyó su hijo Salomón.
0|F|Goliat, el gigante que desafió a David, era un soldado israelita.|1 Samuel 17:4|Era un filisteo de Gat.
0|V|Los muros de Jericó cayeron después de que el pueblo gritó.|Josué 6|Los sacerdotes tocaron las bocinas y el muro cayó.
0|V|Sansón perdió su fuerza cuando le cortaron el cabello.|Jueces 16|Le rapó siete guedejas mientras dormía.
0|V|Rut le dijo a Noemí: «Tu pueblo será mi pueblo, y tu Dios mi Dios».|Rut 1:16|Rut decidió quedarse con su suegra.
0|F|Josué fue quien sacó al pueblo de Israel de Egipto.|Josué 1:1|Fue Moisés; Josué lo sucedió después de su muerte.
0|F|Ester llegó a ser reina de Egipto.|Ester 2:17|Fue reina de Persia, esposa del rey Asuero.
0|F|Moisés subió al cielo en un torbellino, con un carro de fuego.|2 Reyes 2:11|Fue Elías quien subió al cielo en un torbellino.
1|F|Rahab entregó al rey de Jericó a los dos espías que Josué envió.|Josué 2:4|Los escondió y los ayudó a escapar.
1|F|Rahab era una sacerdotisa del templo de Jericó.|Josué 2:1|Era una mujer ramera que hospedó a los espías.
2|F|Rahab colgó una tela blanca en su ventana como señal.|Josué 2:18|Ató un cordón de grana (rojo) en la ventana.
1|V|Dios le dijo a Josué: «Esfuérzate y sé valiente».|Josué 1:9|También le prometió estar con él por dondequiera que fuera.
1|F|Josué dijo: «Yo y mi casa serviremos a Baal».|Josué 24:15|Dijo: «Yo y mi casa serviremos a Jehová».
1|V|Los sacerdotes con el arca se detuvieron en seco en medio del Jordán mientras el pueblo cruzaba.|Josué 3:17|Todo Israel pasó en seco.
1|F|Josué pidió que el sol se detuviera en Jericó.|Josué 10:12|Pidió que el sol se detuviera en Gabaón, y la luna en el valle de Ajalón.
2|F|Josué murió a los cien años.|Josué 24:29|Murió a los 110 años.
2|F|Caleb tenía cuarenta años cuando recibió Hebrón como herencia.|Josué 14:10|Tenía ochenta y cinco años. Tenía cuarenta cuando fue a reconocer la tierra.
2|V|Acán escondió en su tienda un manto babilónico, plata y oro del botín de Jericó.|Josué 7|Dios había prohibido tomar nada de la ciudad.
2|F|Los gabaonitas engañaron a Josué diciéndole que vivían muy cerca de Israel.|Josué 9|Le dijeron que venían de una tierra muy lejana, y así consiguieron que hiciera paz con ellos.
1|F|Gedeón venció a los madianitas con solo cien hombres.|Jueces 7:7|Dios redujo su ejército a solo trescientos hombres.
2|V|Los hombres de Gedeón llevaban trompetas, cántaros vacíos y teas encendidas.|Jueces 7:16|Rompieron los cántaros de noche y gritaron.
2|V|Gedeón pidió una señal a Dios con un vellón de lana en la era.|Jueces 6:37|Pidió que solo el vellón amaneciera mojado de rocío.
2|V|Dios mandó a Gedeón derribar el altar de Baal de su propio padre.|Jueces 6:25|Lo hizo de noche, por miedo.
1|V|Débora era profetisa y gobernaba a Israel.|Jueces 4|Era mujer de Lapidot.
1|F|Jael mató a Sísara con una espada.|Jueces 4:21|Le clavó en las sienes una estaca de la tienda.
1|F|Sansón venció a mil filisteos con una espada.|Jueces 15:15|Usó una quijada de asno que halló en el suelo.
1|V|Sansón mató más filisteos al morir que durante toda su vida.|Jueces 16:30|Derribó las columnas del edificio donde se burlaban de él.
2|F|Sansón era de la tribu de Judá.|Jueces 13:2|Era de la tribu de Dan, de Sora.
2|V|A Abimelec lo hirió en la cabeza una mujer con una piedra de molino.|Jueces 9:53|Murió poco después.
2|F|Abimelec mató a doce de sus hermanos sobre una piedra; solo se salvó Jotam.|Jueces 9:5|Fueron setenta hermanos.
2|V|Los de Galaad descubrían a los efraimitas porque no podían decir «Shibolet».|Jueces 12:6|Decían «Sibolet».
2|F|Aod, el libertador que mató al rey Eglón de Moab, era de la tribu de Judá.|Jueces 3:15|Era de la tribu de Benjamín.
1|F|Rut se quedó en Moab cuando Noemí volvió a Belén.|Rut 1:22|Rut volvió con Noemí; fue Orfa quien se quedó.
1|V|Rut espigó en el campo de Booz.|Rut 2:3|Allí conoció a quien sería su esposo.
2|F|Obed, hijo de Rut y Booz, fue el padre de David.|Rut 4:17|Obed fue el padre de Isaí, y Isaí el padre de David.
2|F|Noemí pidió que la llamaran Mara, que significa «alegre».|Rut 1:20|Mara significa «amarga»: el Todopoderoso la había llenado de amargura.
1|V|Ana prometió dedicar a Dios al hijo que le diera.|1 Samuel 1:11|Ese hijo fue Samuel.
1|F|Samuel fue siete veces a Elí creyendo que él lo llamaba.|1 Samuel 3:8|Fue tres veces; entonces Elí entendió que Jehová llamaba al niño.
1|F|David fue el primer rey de Israel.|1 Samuel 10|Fue Saúl; David fue el segundo.
2|F|Samuel ungió como rey a Eliab, el mayor de los hijos de Isaí.|1 Samuel 16:7|Dios lo rechazó y eligió a David, el menor.
1|V|Dios dijo a Samuel que el hombre mira lo que está delante de sus ojos, pero Jehová mira el corazón.|1 Samuel 16:7|Por eso no eligió por la estatura.
1|F|David tocaba la flauta para calmar a Saúl.|1 Samuel 16:23|David tomaba el arpa y la tocaba, y Saúl tenía refrigerio.
1|F|David escogió tres piedras lisas del arroyo para enfrentar a Goliat.|1 Samuel 17:40|Escogió cinco piedras lisas del arroyo.
1|F|Jonatán, el amigo de David, era su hermano.|1 Samuel 18:1|Era hijo del rey Saúl.
2|F|Los amalecitas capturaron el arca del pacto en la batalla de Afec.|1 Samuel 4:11|Se la llevaron los filisteos.
2|V|La imagen de Dagón cayó postrada delante del arca de Jehová.|1 Samuel 5:3|Pasó en el templo de los filisteos en Asdod.
2|V|En la cueva, David cortó la orilla del manto de Saúl, pero no le hizo daño.|1 Samuel 24:5|Después se arrepintió incluso de eso.
2|V|Saúl consultó a una mujer de Endor que tenía espíritu de adivinación.|1 Samuel 28:7|Lo hizo disfrazado, antes de su última batalla.
2|V|Saúl y sus tres hijos murieron en el monte Gilboa.|1 Samuel 31:8|Entre ellos, Jonatán.
2|V|Abigaíl era una mujer de buen entendimiento; su marido Nabal era duro y de malas obras.|1 Samuel 25:3|Después de la muerte de Nabal, se casó con David.
2|F|David tenía cuarenta años cuando comenzó a reinar.|2 Samuel 5:4|Tenía treinta años, y reinó cuarenta.
2|F|David reinó treinta y tres años en Hebrón y siete en Jerusalén.|2 Samuel 5:5|Fue al revés: siete años y seis meses en Hebrón, treinta y tres en Jerusalén.
2|V|Mical, hija de Saúl, despreció a David cuando lo vio bailar delante del arca.|2 Samuel 6:16|Lo miró desde una ventana.
2|F|Uza fue bendecido por tocar el arca de Dios.|2 Samuel 6:6|Murió allí junto al arca por su temeridad.
1|V|Betsabé era la esposa de Urías, el heteo.|2 Samuel 11:3|David hizo matar a Urías en la guerra.
1|F|El profeta Samuel le dijo a David: «Tú eres aquel hombre».|2 Samuel 12|Se lo dijo el profeta Natán, después de que David pecó con Betsabé.
2|V|David mostró bondad a Mefi-boset por amor a su padre Jonatán.|2 Samuel 9|Lo hizo comer siempre a su mesa.
1|F|Absalón murió ahogado en un río.|2 Samuel 18:9|Quedó enredado en un árbol, entre el cielo y la tierra.
2|V|David compró la era de Arauna por cincuenta siclos de plata.|2 Samuel 24:24|Dijo que no ofrecería a Dios algo que no le costara nada.
2|V|Por incitación de Satanás, David hizo contar al pueblo de Israel.|1 Crónicas 21:1|Fue un pecado que trajo castigo.
1|F|Salomón pidió a Dios riquezas y larga vida.|1 Reyes 3|Pidió un corazón entendido para juzgar al pueblo.
2|V|Dios dio a Salomón riquezas y gloria que él no había pedido.|1 Reyes 3:13|Además le dio la sabiduría que pidió.
1|F|Salomón reinó diez años en Jerusalén.|2 Crónicas 9:30|Reinó cuarenta años.
1|F|Salomón tardó tres años en construir el templo.|1 Reyes 6:38|Tardó siete años.
2|V|Salomón comenzó a edificar el templo en el monte Moria.|2 Crónicas 3:1|En la era de Ornán, el jebuseo.
1|V|La reina de Sabá fue a probar a Salomón con preguntas.|1 Reyes 10|Había oído de la fama de Salomón.
2|F|Salomón compuso mil cinco proverbios y tres mil cantares.|1 Reyes 4:32|Compuso tres mil proverbios y mil cinco cantares.
2|F|Salomón tuvo trescientas mujeres reinas y setecientas concubinas.|1 Reyes 11:3|Tuvo setecientas mujeres reinas y trescientas concubinas.
2|F|Roboam siguió el consejo de los ancianos y habló con bondad al pueblo.|1 Reyes 12|Dejó el consejo de los ancianos y respondió duramente al pueblo.
2|V|Jeroboam hizo dos becerros de oro y los puso en Betel y en Dan.|1 Reyes 12:28|Dijo: «He aquí tus dioses, oh Israel».
2|F|La reina Jezabel era hija del rey de Egipto.|1 Reyes 16:31|Era hija de Et-baal, rey de los sidonios.
1|V|Elías anunció a Acab que no habría lluvia ni rocío.|1 Reyes 17:1|Solo volvería a llover por la palabra de Elías.
1|F|A Elías lo alimentaron palomas junto al arroyo de Querit.|1 Reyes 17:6|Lo alimentaron cuervos con pan y carne.
2|V|Dios mandó a Elías a casa de una viuda de Sarepta de Sidón.|1 Reyes 17:9|Allí la harina y el aceite no se acabaron.
2|F|Elías se enfrentó en el Carmelo a setenta profetas de Baal.|1 Reyes 18:22|Eran cuatrocientos cincuenta profetas de Baal.
1|V|Cuando cayó fuego del cielo sobre el sacrificio de Elías, el pueblo dijo: «¡Jehová es el Dios!».|1 Reyes 18|El fuego consumió hasta las piedras y el agua.
2|V|Dios habló a Elías en un silbo apacible y delicado, no en el viento ni en el fuego.|1 Reyes 19:12|Elías se cubrió el rostro con su manto.
2|F|Elías echó su manto sobre Eliseo mientras este araba con tres yuntas de bueyes.|1 Reyes 19:19|Eliseo araba con doce yuntas de bueyes.
2|F|Acab quiso comprar la viña de Nabot para construir un palacio.|1 Reyes 21|Quería hacer un huerto de legumbres.
1|V|Eliseo pidió una doble porción del espíritu de Elías.|2 Reyes 2:9|Elías le dijo que se la daría si lo veía partir.
1|F|Naamán quedó limpio de la lepra después de sumergirse tres veces en el Jordán.|2 Reyes 5:14|Se sumergió siete veces, como le dijo Eliseo.
2|V|Giezi, el criado de Eliseo, quedó leproso por su codicia.|2 Reyes 5:27|Había pedido pago a Naamán a escondidas.
2|F|El niño que Eliseo resucitó estornudó tres veces.|2 Reyes 4:35|Estornudó siete veces y abrió los ojos.
2|V|Eliseo hizo flotar un hacha de hierro que había caído al agua.|2 Reyes 6:6|Echó un palo en el agua.
2|F|Un ángel de Jehová mató a 5.000 asirios en una noche.|2 Reyes 19:35|Mató a 185.000 asirios, y así se libró Jerusalén de Senaquerib.
2|F|Dios añadió cincuenta años a la vida del rey Ezequías.|2 Reyes 20:6|Le añadió quince años.
2|F|Joás tenía doce años cuando comenzó a reinar.|2 Reyes 11:21|Tenía siete años.
2|F|El profeta Jeremías halló el libro de la ley en la casa de Jehová.|2 Crónicas 34:14-15|Lo halló el sacerdote Hilcías, en tiempos del rey Josías.
1|F|Josías tenía veinte años cuando comenzó a reinar.|2 Crónicas 34:1|Tenía solo ocho años.
2|V|El rey Uzías quedó leproso por querer quemar incienso en el templo.|2 Crónicas 26:19|La lepra le salió en la frente.
2|V|Nabuzaradán, capitán de Nabucodonosor, quemó la casa de Jehová.|2 Reyes 25:8|Y las casas de Jerusalén.
2|V|Jabes oró para que Dios ensanchara su territorio.|1 Crónicas 4:10|Y Dios le concedió lo que pidió.
2|V|Esdras preparó su corazón para estudiar y cumplir la ley de Jehová y enseñarla.|Esdras 7:10|Era sacerdote y escriba.
1|F|Esdras era el copero del rey Artajerjes.|Nehemías 1:11|El copero era Nehemías.
2|F|Los muros de Jerusalén tardaron más de un año en reconstruirse en tiempos de Nehemías.|Nehemías 6:15|Se terminaron en cincuenta y dos días.
2|V|En la reconstrucción del muro, los obreros trabajaban con una mano y con la otra sostenían un arma.|Nehemías 4:17|Así se defendían de los que querían atacarlos.
2|V|Sanbalat, Tobías y Gesem se burlaron de Nehemías por reconstruir el muro.|Nehemías 2:19|Dijeron: «¿Os rebeláis contra el rey?».
2|V|Nehemías respondió a quienes lo buscaban: «Yo hago una grande obra, y no puedo ir».|Nehemías 6:3|Querían apartarlo de la obra.
1|V|Mardoqueo le dijo a Ester: «¿Quién sabe si para esta hora has llegado al reino?».|Ester 4|La animó a hablar al rey por su pueblo.
1|F|Ester pidió a los judíos que ayunaran siete días por ella antes de presentarse al rey.|Ester 4:16|Les pidió que ayunaran tres días.
1|F|Mardoqueo fue colgado en la horca que Amán había preparado.|Ester 7:10|Al revés: colgaron a Amán en su propia horca.
2|V|El rey Asuero reinó sobre ciento veintisiete provincias, desde la India hasta Etiopía.|Ester 1:1|Era un imperio enorme.
2|V|La fiesta de Purim recuerda cuando los judíos se libraron de Amán en tiempos de Ester.|Ester 9:26|El nombre viene de «Pur», la suerte.
0|V|Job era un hombre recto y temeroso de Dios.|Job 1:1|Vivía en la tierra de Hus (Uz).
1|F|Job tenía tres hijos y siete hijas.|Job 1:2|Tenía siete hijos y tres hijas.
1|F|Job tuvo cuatro amigos que fueron a consolarlo.|Job 2:11|Fueron tres: Elifaz, Bildad y Sofar.
1|V|Job dijo: «Yo sé que mi Redentor vive».|Job 19:25|Lo dijo en medio de su sufrimiento.
1|F|Cuando Job perdió todo, maldijo a Dios.|Job 1:20|Se postró y adoró, y dijo: «Jehová dio, y Jehová quitó».
1|V|Dios le respondió a Job: «¿Dónde estabas cuando yo fundaba la tierra?».|Job 38:4|Le habló desde la tempestad.
2|V|Eliú se enojó con Job porque este se justificaba más que a Dios.|Job 32:2|Era el más joven de los que hablaron.
2|F|Después de su prueba, Job vivió cuarenta años.|Job 42:16|Vivió ciento cuarenta años.
2|V|Job dijo a Dios: «De oídas te había oído; mas ahora mis ojos te ven».|Job 42:5|Fue su respuesta final al Señor.
0|F|El Salmo 23 comienza diciendo «Jehová es mi roca».|Salmos 23:1|Dice: «Jehová es mi pastor; nada me faltará».
0|V|El Salmo 119 dice que la palabra de Dios es «lámpara a mis pies».|Salmos 119:105|Y lumbrera a mi camino.
1|F|El Salmo 1 compara al que ama la ley de Dios con una roca en medio del mar.|Salmos 1:3|Lo compara con un árbol plantado junto a arroyos de aguas.
1|F|«Los cielos cuentan la gloria de Dios» es el comienzo del Salmo 23.|Salmos 19:1|Es el comienzo del Salmo 19. El Salmo 23 empieza con «Jehová es mi pastor».
1|V|En el Salmo 51 se pide: «Crea en mí, oh Dios, un corazón limpio».|Salmos 51:10|También pide un espíritu recto.
1|V|Jesús repitió en la cruz las palabras del Salmo 22: «Dios mío, Dios mío, ¿por qué me has dejado?».|Salmos 22:1|Mateo 27:46 lo recoge.
1|F|El Salmo 100 invita a cantar alegres solo a los habitantes de Jerusalén.|Salmos 100:1|Invita a todos los habitantes de la tierra.
2|F|«Junto a los ríos de Babilonia, allí nos sentábamos y llorábamos» es del Salmo 91.|Salmos 137:1|Es del Salmo 137: lloraban al acordarse de Sión.
2|V|«La piedra que desecharon los edificadores ha venido a ser cabeza del ángulo» está en el Salmo 118.|Salmos 118:22|Jesús la aplicó a sí mismo.
2|V|El Salmo 119 es el capítulo más largo de la Biblia.|Salmos 119|Tiene 176 versículos.
1|V|El último salmo termina con «Todo lo que respira alabe a Jah».|Salmos 150:6|Es el Salmo 150.
1|F|Proverbios manda al perezoso a mirar los caminos de la abeja.|Proverbios 6:6|Lo manda a la hormiga.
1|F|Proverbios dice que el principio de la sabiduría es la riqueza.|Proverbios 9:10|Dice que es el temor de Jehová.
1|F|Proverbios dice que la respuesta áspera quita la ira.|Proverbios 15:1|Dice que la blanda respuesta quita la ira, y la palabra áspera hace subir el furor.
1|F|Proverbios dice que antes de la caída va la humildad de espíritu.|Proverbios 16:18|Dice que antes de la caída va la altivez de espíritu, y antes del quebrantamiento, la soberbia.
1|V|«Hierro con hierro se aguza; y el hombre aguza el rostro de su amigo» es de Proverbios.|Proverbios 27:17|Habla del valor de la amistad.
2|V|Proverbios compara al necio que repite su necedad con un perro que vuelve a su vómito.|Proverbios 26:11|Lo cita también 2 Pedro.
1|V|Eclesiastés dice que hay tiempo de llorar y tiempo de reír.|Eclesiastés 3:4|Y tiempo de endechar y de bailar.
1|F|Eclesiastés dice que nada hay nuevo debajo de la luna.|Eclesiastés 1:9|Dice: «nada hay nuevo debajo del sol».
2|V|Eclesiastés dice que el cordón de tres dobleces no se rompe fácilmente.|Eclesiastés 4:12|Habla de la fuerza de no estar solo.
1|V|Eclesiastés termina con el consejo: «Teme a Dios, y guarda sus mandamientos».|Eclesiastés 12:13|Dice que eso es el todo del hombre.
2|V|«Yo soy la rosa de Sarón, y el lirio de los valles» es una frase del Cantar de los Cantares.|Cantares 2:1|Habla de la belleza de la amada.
2|V|El Cantar de los Cantares dice que el amor es fuerte como la muerte.|Cantares 8:6|Y el celo, duro como el sepulcro.
1|V|Isaías vio al Señor sentado sobre un trono alto y sublime.|Isaías 6:1|Fue el año en que murió el rey Uzías.
2|F|Los serafines que vio Isaías tenían cuatro alas cada uno.|Isaías 6:2|Tenían seis alas.
1|V|Cuando Dios preguntó «¿A quién enviaré?», Isaías respondió: «Heme aquí, envíame a mí».|Isaías 6:8|Así empezó su ministerio de profeta.
1|V|Isaías anunció que la virgen concebiría y daría a luz un hijo llamado Emanuel.|Isaías 7:14|Mateo lo cita para hablar de Jesús.
1|V|Isaías llamó «Príncipe de paz» al niño que nacería.|Isaías 9:6|También Admirable, Consejero, Dios fuerte y Padre eterno.
1|V|Isaías dijo que el lobo morará con el cordero.|Isaías 11:6|Y un niño los pastoreará.
1|V|Isaías 53 compara al siervo de Dios con un cordero llevado al matadero.|Isaías 53:7|No abrió su boca.
1|F|Isaías dice que los que esperan en Jehová levantarán las alas como palomas.|Isaías 40:31|Dice que levantarán las alas como águilas.
1|V|Dios dijo a Jeremías: «Antes que te formase en el vientre te conocí».|Jeremías 1:5|Lo había puesto como profeta a las naciones.
2|V|Jeremías respondió a Dios que no sabía hablar porque era un niño.|Jeremías 1:6|Dios le dijo que no temiera.
1|F|Jeremías fue echado a un horno de fuego ardiendo.|Jeremías 38:6|Lo echaron a una mazmorra con cieno, y Ebed-melec intercedió por él.
2|F|Jeremías compró un campo en Anatot por cien siclos de plata.|Jeremías 32:9|Lo compró por diecisiete siclos de plata.
2|V|El rey Joacim cortó con un cuchillo el rollo de Jeremías y lo echó al fuego.|Jeremías 36:23|Dios mandó escribirlo de nuevo.
2|F|Jeremías anunció que el cautiverio de Judá en Babilonia duraría cien años.|Jeremías 25:11|Duraría setenta años.
2|V|Jeremías vio al alfarero trabajando en la rueda.|Jeremías 18:3|Aprendió que Dios puede rehacer la vasija.
1|V|Lamentaciones dice que las misericordias de Dios son nuevas cada mañana.|Lamentaciones 3:23|Y grande es su fidelidad.
1|V|Ezequiel fue puesto por el Espíritu en un campo lleno de huesos.|Ezequiel 37:1|Dios le dijo que profetizara sobre ellos.
2|F|Ezequiel comió un rollo que en su boca fue amargo como la hiel.|Ezequiel 3:3|Fue dulce como la miel.
0|V|Daniel fue echado al foso de los leones.|Daniel 6:16|Lo echaron por orar a Dios.
0|F|Sadrac, Mesac y Abed-nego fueron echados al foso de los leones.|Daniel 3:21|Los echaron a un horno de fuego ardiendo.
1|F|Daniel y sus amigos pidieron comer legumbres y beber agua durante cuarenta días.|Daniel 1:12|La prueba fue de diez días.
1|F|A Daniel le pusieron el nombre babilónico de Sadrac.|Daniel 1:7|A Daniel le pusieron Beltsasar. Sadrac fue el nombre que le pusieron a su amigo Ananías.
1|F|La estatua que levantó Nabucodonosor en la llanura de Dura era de plata.|Daniel 3:1|Era de oro y medía sesenta codos de altura.
1|F|Dentro del horno, Nabucodonosor vio solo a tres varones, todavía atados.|Daniel 3:25|Vio cuatro varones sueltos, paseándose en medio del fuego.
1|V|Nabucodonosor perdió la razón y comió hierba como los bueyes.|Daniel 4:33|Después reconoció a Dios.
1|V|En el banquete de Belsasar apareció una escritura en la pared: «Mene, Mene, Tekel, Uparsin».|Daniel 5:25|Esa noche terminó su reino.
1|F|Daniel oraba una sola vez al día con las ventanas abiertas hacia Jerusalén.|Daniel 6:10|Oraba tres veces al día.
1|V|Daniel dijo que Dios envió a su ángel y cerró la boca de los leones.|Daniel 6:22|Porque se halló en él justicia.
2|F|El ángel Miguel tocó a Daniel mientras este oraba.|Daniel 9:21|Fue el varón Gabriel.
2|V|La cabeza de la gran estatua del sueño de Nabucodonosor era de fino oro.|Daniel 2:32|Sus pechos y brazos eran de plata.
0|F|Jonás obedeció a Dios y fue directamente a Nínive.|Jonás 1:3|Huyó en un barco hacia Tarsis.
0|V|Jonás estuvo tres días y tres noches dentro del gran pez.|Jonás 1:17|Dios había preparado el pez.
1|V|Jonás pidió a los marineros que lo echaran al mar para que cesara la tempestad.|Jonás 1:12|Y el mar se quietó.
1|F|Cuando Jonás predicó en Nínive, nadie le hizo caso.|Jonás 3:5|Los ninivitas creyeron a Dios y ayunaron.
2|F|Jonás anunció que Nínive sería destruida en tres días.|Jonás 3:4|Anunció que sería destruida en cuarenta días.
2|V|Dios hizo crecer una calabacera para dar sombra a Jonás.|Jonás 4:6|Jonás se alegró mucho por la planta.
2|V|En Nínive había más de ciento veinte mil personas que no distinguían su mano derecha de la izquierda.|Jonás 4:11|Por eso Dios tuvo piedad de la ciudad.
1|F|Miqueas anunció que de Nazaret saldría el que sería Señor en Israel.|Miqueas 5:2|Anunció que saldría de Belén Efrata.
2|V|Miqueas dice que Dios pide hacer justicia, amar misericordia y andar humildemente con Él.|Miqueas 6:8|Es un resumen de lo que Dios espera.
2|F|Amós era sacerdote del templo de Betel.|Amós 7:14|Era boyero y cogedor de cabrahigos; no era profeta de profesión.
2|F|Oseas se casó con Rut, hija de Diblaim.|Oseas 1:3|Se casó con Gomer, hija de Diblaim.
1|V|Joel profetizó que Dios derramaría su Espíritu sobre toda carne.|Joel 2:28|Pedro lo citó en Pentecostés.
2|F|Habacuc dijo que el justo vivirá por sus obras.|Habacuc 2:4|Dijo que el justo por su fe vivirá.
1|F|Zacarías dijo que el Rey de Sión llegaría sobre un caballo blanco.|Zacarías 9:9|Vendría humilde, sobre un asno; se cumplió en la entrada de Jesús a Jerusalén.
2|F|«No con ejército, ni con fuerza, sino con mi espíritu» es una palabra de Dios a Moisés.|Zacarías 4:6|Fue una palabra de Dios a Zorobabel.
2|V|Zacarías cuenta que pesaron treinta piezas de plata como salario.|Zacarías 11:12|Mateo lo relaciona con las treinta piezas que recibió Judas.
1|V|Malaquías pide que traigan todos los diezmos al alfolí.|Malaquías 3:10|Prometió abrir las ventanas de los cielos.
2|F|Malaquías anunció que Dios enviaría a Moisés el profeta antes del día de Jehová.|Malaquías 4:5|Anunció que enviaría a Elías el profeta.
1|F|Zacarías es el último libro del Antiguo Testamento.|Malaquías 4|El último libro es Malaquías.
0|F|Jesús nació en Nazaret.|Mateo 2:1|Nació en Belén de Judea; Nazaret fue el pueblo donde se crió.
0|F|Jesús nació en un palacio de Jerusalén.|Lucas 2:7|Nació en Belén y lo acostaron en un pesebre.
0|F|Los magos le ofrecieron a Jesús oro, plata y mirra.|Mateo 2:11|Le ofrecieron oro, incienso y mirra.
1|F|La Biblia dice que los magos que visitaron a Jesús eran tres.|Mateo 2:1|Solo dice «unos magos»; los regalos eran tres.
1|F|Un ángel avisó a José en sueños que huyera a Babilonia con el niño y su madre.|Mateo 2:13|Le avisó que huyera a Egipto, porque Herodes buscaba al niño para matarlo.
1|F|Herodes mandó matar a todos los niños de Belén menores de cinco años.|Mateo 2:16|Fue a los de dos años para abajo.
1|F|El ángel que anunció a María que sería madre de Jesús fue Miguel.|Lucas 1:26|Fue el ángel Gabriel, enviado a Nazaret.
1|F|Los ángeles anunciaron el nacimiento de Jesús a unos sacerdotes que servían en el templo de noche.|Lucas 2:8|Se lo anunciaron a unos pastores que cuidaban su ganado de noche.
2|V|Cuando María saludó a Elisabet, la criatura saltó en el vientre de Elisabet.|Lucas 1:41|Era Juan el Bautista, que aún no había nacido.
2|V|Simeón, un hombre justo, esperaba la consolación de Israel.|Lucas 2:25|El Espíritu Santo estaba sobre él.
1|V|A los doce años, Jesús fue hallado en el templo, sentado en medio de los maestros.|Lucas 2:46|Los oía y les hacía preguntas.
1|F|Jesús tenía unos cincuenta años cuando comenzó su ministerio.|Lucas 3:23|Tenía como treinta años.
1|F|Juan el Bautista vestía ropa de seda y comía pan y pescado.|Mateo 3:4|Vestía de pelo de camello y comía langostas y miel silvestre.
0|F|Pedro fue quien bautizó a Jesús.|Mateo 3:13|Lo bautizó Juan el Bautista, en el Jordán.
0|V|Cuando Jesús fue bautizado, el Espíritu de Dios descendió sobre él como paloma.|Mateo 3:16|Los cielos se abrieron.
0|F|Jesús ayunó tres días en el desierto antes de ser tentado.|Mateo 4:2|Ayunó cuarenta días y cuarenta noches.
1|V|Jesús respondió al tentador: «No con solo el pan vivirá el hombre».|Mateo 4:4|Citó lo que está escrito.
0|F|Pedro y Andrés eran recaudadores de impuestos cuando Jesús los llamó.|Mateo 4:18|Eran pescadores: echaban la red en el mar de Galilea.
0|F|Jesús escogió a siete apóstoles.|Lucas 6:13|Escogió a doce.
1|F|Mateo era pescador en el mar de Galilea.|Mateo 9:9|Era cobrador de impuestos y estaba sentado al banco.
2|F|A Jacobo y a Juan, hijos de Zebedeo, Jesús los apellidó «Boanerges», que significa «hijos de la luz».|Marcos 3:17|Significa «hijos del trueno».
2|V|Entre los doce apóstoles había un Simón llamado el Celador (Zelote).|Lucas 6:15|Y otro Simón era Pedro.
2|F|Andrés, uno de los apóstoles, era hermano de Juan.|Juan 1:40|Era hermano de Simón Pedro.
0|V|Jesús enseñó el Padrenuestro: «Padre nuestro que estás en los cielos».|Mateo 6:9|Es la oración que enseñó a sus discípulos.
0|V|Jesús enseñó a amar a los enemigos y orar por quienes nos persiguen.|Mateo 5:44|Es parte del Sermón del monte.
1|V|Jesús dijo que nadie puede servir a dos señores: a Dios y a las riquezas.|Mateo 6:24|«Mammón» significa riquezas.
1|V|Jesús dijo que mirásemos las aves del cielo: no siembran ni siegan, y el Padre celestial las alimenta.|Mateo 6:26|Y que valemos más que ellas.
1|V|Jesús dijo a sus discípulos: «Vosotros sois la luz del mundo».|Mateo 5:14|Una ciudad sobre un monte no se puede esconder.
2|V|Jesús comparó a quien oye sus palabras y las practica con un hombre prudente que edificó su casa sobre la peña.|Mateo 7:24|El insensato edificó sobre la arena.
1|V|Jesús dijo que con fe como un grano de mostaza se podría decir a un monte «pásate de aquí allá».|Mateo 17:20|Y nada sería imposible.
1|F|Jesús dijo que hay que perdonar hasta siete veces, y no más.|Mateo 18:22|Dijo: hasta setenta veces siete.
1|V|Jesús dijo que donde dos o tres se reúnen en su nombre, allí está él en medio.|Mateo 18:20|Es una promesa de su presencia.
0|V|Jesús dijo: «Dejad a los niños venir a mí, porque de los tales es el reino de los cielos».|Mateo 19:14|Los discípulos querían impedirlo.
1|F|Jesús dijo que es más fácil que un elefante pase por el ojo de una aguja que un rico entre al reino de Dios.|Marcos 10:25|Habló de un camello.
1|V|Jesús invitó: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar».|Mateo 11:28|Es una invitación al descanso.
2|V|Jesús dijo que los cabellos de nuestra cabeza están todos contados.|Lucas 12:7|Por eso no debemos temer.
1|V|Cuando le preguntaron sobre el tributo, Jesús dijo: «Pagad a César lo que es de César, y a Dios lo que es de Dios».|Mateo 22:21|Les mostró la moneda con la imagen del César.
1|V|Jesús dijo que el primer mandamiento es amar al Señor con todo el corazón, el alma y la mente.|Mateo 22:37|El segundo es amar al prójimo.
1|V|Jesús dijo: «Un mandamiento nuevo os doy: que os améis unos a otros».|Juan 13:34|Lo dijo en la última cena.
0|V|Jesús dijo: «Yo soy el camino, y la verdad, y la vida».|Juan 14:6|Nadie viene al Padre sino por él.
1|V|Jesús dijo: «Yo soy el pan de vida».|Juan 6:35|Quien viene a él nunca tendrá hambre.
1|V|Jesús dijo: «Yo soy la vid, vosotros los pámpanos».|Juan 15:5|Sin él nada podemos hacer.
1|V|A los acusadores de una mujer, Jesús les dijo: «El que de vosotros esté sin pecado, arroje la primera piedra».|Juan 8:7|Uno a uno se fueron.
2|F|Jesús dijo que en la casa de su Padre hay pocas moradas.|Juan 14:2|Dijo que hay muchas moradas.
1|V|Jesús dijo: «Yo soy el buen pastor: el buen pastor su vida da por las ovejas».|Juan 10:11|Dijo también que sus ovejas oyen su voz.
0|V|Juan 3:16 dice que Dios dio a su Hijo unigénito para que todo el que cree en él no se pierda.|Juan 3:16|Y tenga vida eterna.
1|V|Los discípulos le pidieron a Jesús: «Señor, enséñanos a orar».|Lucas 11:1|Así les enseñó el Padrenuestro.
1|F|En la parábola de las diez vírgenes, siete eran prudentes y tres insensatas.|Mateo 25:2|Cinco eran prudentes y cinco insensatas.
2|F|En la parábola de los talentos, el siervo temeroso escondió su talento en el techo de su casa.|Mateo 25:25|Lo escondió en la tierra.
1|F|En la parábola del hijo pródigo, el hijo mayor pidió a su padre la parte de la hacienda que le correspondía.|Lucas 15:12|Lo pidió el hijo menor, y después la malgastó lejos de casa.
1|F|Cuando el hijo pródigo volvió, su padre no quiso recibirlo.|Lucas 15:20|Su padre corrió, se echó sobre su cuello y lo besó.
1|F|En la parábola de la oveja perdida, el pastor tenía cincuenta ovejas.|Lucas 15:4|Tenía cien y dejó noventa y nueve para buscar la perdida.
2|F|En la parábola de la moneda perdida, la mujer tenía cien dracmas.|Lucas 15:8|Tenía diez dracmas.
1|V|Jesús dijo que el grano de mostaza es la más pequeña de todas las semillas.|Mateo 13:31-32|Pero cuando crece, llega a ser mayor que las demás plantas.
1|F|En la parábola del sembrador, la semilla que cayó junto al camino la comieron los perros.|Mateo 13:4|La comieron las aves.
1|F|En la parábola del fariseo y el publicano, el fariseo oraba: «Dios, sé propicio a mí pecador».|Lucas 18:13|Así oraba el publicano, sin atreverse ni a alzar los ojos.
2|V|Jesús habló de un mendigo llamado Lázaro, lleno de llagas, a la puerta de un rico.|Lucas 16:20|Es una parábola sobre el rico y Lázaro.
1|F|En la parábola del buen samaritano, el sacerdote fue el primero en ayudar al herido.|Lucas 10:33|El sacerdote y el levita pasaron de largo; ayudó el samaritano.
2|V|En la parábola de los obreros de la viña, el dueño acordó con ellos un denario al día.|Mateo 20:2|Los obreros llegaron a distintas horas.
2|V|Jesús dijo que el reino de los cielos es como un mercader que vendió todo para comprar una preciosa perla.|Mateo 13:46|Así de valioso es el reino.
2|V|Jesús dijo que antes de edificar una torre hay que calcular el costo.|Lucas 14:28|Era una enseñanza sobre seguirlo con compromiso.
0|V|Jesús caminó sobre el mar de Galilea.|Mateo 14:25|Lo hizo en la cuarta vigilia de la noche.
1|F|Juan caminó sobre el agua hacia Jesús, pero se hundió cuando tuvo miedo.|Mateo 14:29|Fue Pedro quien caminó sobre el agua y empezó a hundirse.
1|F|En la multiplicación de los cinco mil, Jesús usó siete panes y tres peces.|Mateo 14:17|Fueron cinco panes y dos peces.
1|F|Después de alimentar a los cinco mil, sobraron siete cestas de pedazos.|Mateo 14:20|Sobraron doce cestas. Siete cestas sobraron cuando alimentó a los cuatro mil.
0|V|Jesús convirtió el agua en vino en una boda en Caná.|Juan 2:1-11|Fue su primer milagro, según Juan.
2|F|En las bodas de Caná, Jesús convirtió en vino el agua de doce tinajas.|Juan 2:6|Eran seis tinajas de piedra.
1|V|Jesús calmó la tempestad diciendo al mar: «Calla, enmudece».|Marcos 4:39|Y se hizo grande bonanza.
1|V|El hombre poseído por espíritus dijo que se llamaba Legión, porque eran muchos.|Marcos 5:9|Jesús sacó a los espíritus de él.
2|V|Jesús resucitó a la hija de Jairo diciéndole «Talita cumi», que significa «Muchacha, levántate».|Marcos 5:41-42|La niña tenía doce años.
1|V|La mujer enferma de flujo de sangre fue sanada al tocar el vestido de Jesús.|Marcos 5:27|Había oído hablar de él.
1|V|Cuatro hombres no podían entrar por la multitud, y descubrieron el techo para bajar a su amigo paralítico delante de Jesús.|Marcos 2:4|Jesús vio su fe.
2|V|Jesús resucitó al joven hijo de una viuda en Naín diciéndole: «Mancebo, a ti digo, levántate».|Lucas 7:14|Tocó el féretro y los que lo llevaban se detuvieron.
1|V|Cuando Jesús resucitó a Lázaro, clamó a gran voz: «Lázaro, ven fuera».|Juan 11:43|Lázaro salió atado con vendas.
0|V|Jesús lloró ante la tumba de su amigo Lázaro.|Juan 11:35|Es uno de los versículos más cortos de la Biblia.
2|F|Lázaro vivía en Betania con sus hermanas Marta y Salomé.|Juan 11:1|Sus hermanas eran Marta y María.
1|F|Jesús sanó a un ciego mandándolo a lavarse en el río Jordán.|Juan 9:7|Lo mandó a lavarse en el estanque de Siloé.
2|F|El hombre al que Jesús sanó junto al estanque llevaba veinte años enfermo.|Juan 5:5|Llevaba treinta y ocho años enfermo.
2|F|El ciego Bartimeo gritaba: «Jesús, Hijo de Abraham, ten misericordia de mí».|Marcos 10:47|Gritaba «Hijo de David».
1|V|Zaqueo subió a un árbol para ver a Jesús.|Lucas 19:5|Jesús le dijo que se quedaría en su casa.
2|F|De los diez leprosos que Jesús sanó, los diez volvieron a dar gloria a Dios.|Lucas 17:15|Solo uno volvió, y era samaritano.
1|V|Jesús echó del templo a los vendedores con un azote de cuerdas.|Juan 2:15|Y derramó el dinero de los cambistas.
2|V|Natanael preguntó: «¿De Nazaret puede haber algo de bueno?».|Juan 1:46|Felipe le respondió: «Ven y ve».
1|V|Juan el Bautista dijo de Jesús: «He aquí el Cordero de Dios, que quita el pecado del mundo».|Juan 1:29|Lo dijo al verlo venir.
1|F|Nicodemo fue a ver a Jesús al mediodía.|Juan 3:2|Fue de noche.
2|V|Jesús conversó con una mujer samaritana junto a un pozo y le pidió de beber.|Juan 4:7|Le habló del agua viva.
2|V|María de Betania ungió los pies de Jesús con nardo y los secó con sus cabellos.|Juan 12:3|La casa se llenó del olor.
1|V|Cuando Jesús entró a Jerusalén, la gente tomó ramos de palmas y gritó «¡Hosanna!».|Juan 12:13|Lo recibían como Rey de Israel.
1|V|Jesús lavó los pies de sus discípulos.|Juan 13:5|Lo hizo con una toalla y un lebrillo con agua.
2|F|Jesús fue transfigurado delante de Pedro, Andrés y Felipe en un monte alto.|Marcos 9:2|Los testigos fueron Pedro, Jacobo y Juan.
2|V|Jesús envió a los doce de dos en dos y les dio potestad sobre los espíritus inmundos.|Marcos 6:7|Así comenzó a enviarlos.
2|F|Además de los doce, Jesús designó otros cien y los envió de dos en dos.|Lucas 10:1|Designó otros setenta.
2|V|Una viuda pobre echó dos blancas en el arca de las ofrendas.|Marcos 12:42|Jesús dijo que dio más que todos.
2|V|En Betania, en casa de Simón el leproso, una mujer quebró un alabastro de nardo sobre la cabeza de Jesús.|Marcos 14:3|Era un perfume de mucho precio.
2|V|Entre los hermanos de Jesús que nombraron en Nazaret estaban Jacobo, José, Simón y Judas.|Mateo 13:55|Lo dijeron al preguntar si no era el hijo del carpintero.
0|F|Judas traicionó a Jesús por cien monedas de oro.|Mateo 26:15|Fueron treinta piezas de plata.
1|V|Judas identificó a Jesús con un beso.|Mateo 26:48|Había dado esa señal a los que venían a prenderlo.
1|V|Jesús oró en el huerto de Getsemaní antes de ser arrestado.|Mateo 26:36|Pidió a sus discípulos que se sentaran mientras oraba.
2|V|En su agonía, el sudor de Jesús fue como grandes gotas de sangre.|Lucas 22:44|Oraba más intensamente.
0|F|Pedro negó a Jesús una sola vez.|Mateo 26:75|Lo negó tres veces, como Jesús le había dicho.
1|V|Después de la tercera negación, el Señor se volvió y miró a Pedro.|Lucas 22:61|Pedro lloró amargamente.
1|V|Pilato soltó a Barrabás y entregó a Jesús para ser crucificado.|Mateo 27:26|Antes lo azotó.
1|F|A Simón Pedro lo obligaron a llevar la cruz de Jesús.|Marcos 15:21|Obligaron a llevarla a Simón de Cirene, padre de Alejandro y de Rufo.
1|V|En la cruz, Jesús dijo: «Padre, perdónalos, porque no saben lo que hacen».|Lucas 23:34|Mientras repartían sus vestidos.
1|V|Jesús le dijo al ladrón arrepentido: «Hoy estarás conmigo en el paraíso».|Lucas 23:43|El ladrón le había pedido que se acordara de él.
2|V|El centurión que vio morir a Jesús dijo: «Verdaderamente este hombre era el Hijo de Dios».|Marcos 15:39|Vio cómo expiró.
2|V|José de Arimatea, senador noble, pidió a Pilato el cuerpo de Jesús.|Marcos 15:43|Esperaba el reino de Dios.
0|F|Jesús resucitó al séptimo día después de su muerte.|Mateo 28:6|Resucitó al tercer día, como dijo.
1|V|María Magdalena reconoció a Jesús resucitado cuando él la llamó por su nombre.|Juan 20:16|Ella le dijo: «¡Rabboni!».
1|F|Tomás creyó en la resurrección apenas se lo contaron los demás discípulos.|Juan 20:25|Dijo que no creería sin ver las marcas de los clavos.
1|V|Tomás exclamó ante Jesús resucitado: «¡Señor mío, y Dios mío!».|Juan 20:28|Ya había visto sus manos y su costado.
2|F|Los discípulos pescaron ciento cincuenta y tres peces grandes y la red se rompió.|Juan 21:11|La red no se rompió, aunque eran tantos.
1|V|Jesús le preguntó tres veces a Pedro «¿me amas?» y le dijo «Apacienta mis ovejas».|Juan 21:17|Pedro se entristeció la tercera vez.
2|F|Pedro le cortó la oreja a un soldado romano en el huerto.|Juan 18:10|Se la cortó a Malco, siervo del sumo sacerdote.
1|V|Jesús ordenó a sus discípulos: «Id por todo el mundo; predicad el evangelio a toda criatura».|Marcos 16:15|Es la Gran Comisión.
1|V|Jesús mandó bautizar en el nombre del Padre, y del Hijo, y del Espíritu Santo.|Mateo 28:19|Y hacer discípulos a todas las naciones.
2|V|Dos discípulos caminaban a Emaús con Jesús resucitado sin reconocerlo.|Lucas 24:13-16|Emaús estaba a sesenta estadios de Jerusalén.
1|F|El Evangelio de Mateo comienza con las palabras «En el principio era el Verbo».|Juan 1:1|Así comienza el Evangelio de Juan.
0|V|Jesús subió al cielo mientras sus discípulos lo miraban.|Hechos 1:9|Una nube lo recibió y lo quitó de sus ojos.
1|F|El apóstol que reemplazó a Judas Iscariote fue Bernabé.|Hechos 1:26|Fue Matías; lo eligieron echando suertes.
1|V|Jesús dijo a sus discípulos: «Me seréis testigos en Jerusalén, en toda Judea, en Samaria y hasta lo último de la tierra».|Hechos 1:8|Lo dijo poco antes de subir al cielo.
1|F|En Pentecostés, el Espíritu Santo descendió sobre los discípulos como una paloma.|Hechos 2:3|Aparecieron lenguas como de fuego sobre cada uno.
1|F|El día de Pentecostés se añadieron a la iglesia unas trescientas personas.|Hechos 2:41|Se añadieron unas tres mil personas.
1|F|Pedro y Juan sanaron a un ciego que pedía limosna en la puerta del templo llamada la Hermosa.|Hechos 3:2|Sanaron a un hombre cojo de nacimiento.
2|F|Bernabé significa «hijo de la paz».|Hechos 4:36|Significa «hijo de consolación».
1|V|Ananías cayó muerto después de mentir a Pedro sobre el dinero de la venta de su campo.|Hechos 5:5|Un gran temor vino sobre todos.
2|V|Esteban fue uno de los siete varones elegidos para servir a las viudas.|Hechos 6:5|Estaba lleno de fe y del Espíritu Santo.
1|F|A Esteban lo mataron a espada.|Hechos 7:59|Lo apedrearon, y él oró: «Señor Jesús, recibe mi espíritu».
1|F|Felipe bautizó a un eunuco egipcio que volvía de Jerusalén.|Hechos 8:27|Era un eunuco etíope, tesorero de la reina Candace.
0|F|Saulo se encontró con Jesús camino a Jerusalén.|Hechos 9:3|Fue cerca de Damasco.
1|V|Pablo escapó de Damasco cuando los discípulos lo bajaron por el muro en una espuerta.|Hechos 9:25|Lo hicieron de noche.
2|F|Pedro resucitó a Tabita en la ciudad de Antioquía.|Hechos 9:36|Fue en Jope; Tabita también se llamaba Dorcas.
2|F|El centurión Cornelio vivía en Antioquía.|Hechos 10:1|Vivía en Cesarea.
1|V|Pedro vio un gran lienzo que bajaba del cielo, atado por los cuatro cabos.|Hechos 10:11|Era una visión sobre los animales y los gentiles.
0|F|A los discípulos se les llamó cristianos por primera vez en Roma.|Hechos 11:26|Fue en Antioquía.
2|F|Herodes mató a espada a Juan, hermano de Jacobo.|Hechos 12:2|Mató a Jacobo, hermano de Juan.
1|V|Un ángel despertó a Pedro en la cárcel y las cadenas se le cayeron de las manos.|Hechos 12:7|Una luz resplandeció en la prisión.
2|F|La criada que reconoció la voz de Pedro en la puerta se llamaba Dorcas.|Hechos 12:13|Se llamaba Rode.
2|F|En Listra, la gente llamó Mercurio a Bernabé y Júpiter a Pablo.|Hechos 14:12|Llamaron Júpiter a Bernabé y Mercurio a Pablo, porque Pablo llevaba la palabra.
2|F|Timoteo era hijo de un padre judío y de una madre griega.|Hechos 16:1|Su madre era una mujer judía creyente y su padre era griego.
1|F|Lidia, a quien Pablo conoció en Filipos, vendía perfumes.|Hechos 16:14|Vendía púrpura y era de Tiatira.
1|F|En la cárcel de Filipos, un incendio abrió las puertas y soltó las cadenas de los presos.|Hechos 16:26|Fue un gran terremoto.
1|V|A su carcelero, Pablo y Silas le dijeron: «Cree en el Señor Jesucristo, y serás salvo tú, y tu casa».|Hechos 16:31|Aquella misma noche se bautizó.
2|V|Los de Berea examinaban cada día las Escrituras para comprobar lo que Pablo decía.|Hechos 17:11|Por eso fueron llamados más nobles que los de Tesalónica.
2|F|El altar que Pablo vio en Atenas tenía la inscripción «Al Dios Todopoderoso».|Hechos 17:23|Decía «Al Dios no conocido».
1|F|Pablo, Aquila y Priscila se dedicaban a la pesca.|Hechos 18:3|Su oficio era hacer tiendas.
2|F|Apolos era un judío elocuente, natural de Atenas.|Hechos 18:24|Era natural de Alejandría.
2|V|En Éfeso la gente gritaba: «¡Grande es Diana de los efesios!».|Hechos 19:28|Se enojaron porque el evangelio afectaba su negocio.
2|F|Un joven llamado Eutico cayó de una ventana mientras Pedro predicaba en Troas.|Hechos 20:9|Era Pablo quien hablaba largamente; Eutico se había dormido.
1|V|Pablo citó estas palabras de Jesús: «Más bienaventurada cosa es dar que recibir».|Hechos 20:35|Lo dijo a los ancianos de Éfeso.
1|F|Pablo nació en Jerusalén.|Hechos 22:3|Nació en Tarso de Cilicia y se crió en Jerusalén, a los pies de Gamaliel.
2|F|El gobernador Félix le dijo a Pablo: «Por poco me persuades a ser cristiano».|Hechos 26:28|Se lo dijo el rey Agripa.
2|F|En la nave que naufragó con Pablo iban cien personas.|Hechos 27:37|Iban doscientas setenta y seis.
1|F|Pablo naufragó en la isla de Chipre.|Hechos 28:1|Naufragó en Malta (Melita).
1|F|Cuando una víbora mordió a Pablo, murió de inmediato.|Hechos 28:5|La sacudió en el fuego y no sufrió ningún mal.
2|F|Pablo estuvo cinco años en Roma en su casa de alquiler.|Hechos 28:30|Estuvo dos años enteros.
1|F|Romanos 3:23 dice que solo algunos pecaron y están destituidos de la gloria de Dios.|Romanos 3:23|Dice que todos pecaron.
1|V|Romanos 6:23 dice que la paga del pecado es muerte, pero la dádiva de Dios es vida eterna.|Romanos 6:23|La vida eterna es en Cristo Jesús.
1|V|Romanos 8:28 dice que a los que aman a Dios todas las cosas les ayudan a bien.|Romanos 8:28|Son los que conforme a su propósito son llamados.
2|V|Pablo escribió que nada nos podrá apartar del amor de Dios: ni la muerte, ni la vida, ni lo alto, ni lo bajo.|Romanos 8:38-39|Lo dijo en Romanos 8.
1|F|Pablo escribió que, de la fe, la esperanza y el amor, el mayor es la fe.|1 Corintios 13:13|Escribió que el mayor es el amor (la RV 1909 dice «caridad»).
2|F|Pablo dijo que Cristo apareció a más de cien hermanos a la vez.|1 Corintios 15:6|Dijo que apareció a más de quinientos.
2|F|Pablo dijo que cinco veces recibió cuarenta azotes de los judíos.|2 Corintios 11:24|Recibió cuarenta azotes menos uno.
2|V|Pablo dijo que le fue dado un aguijón en su carne.|2 Corintios 12:7|Era un mensajero de Satanás para que no se enaltezca.
1|V|El Señor le dijo a Pablo: «Bástate mi gracia».|2 Corintios 12:9|Porque su poder se perfecciona en la debilidad.
1|V|Pablo escribió que Dios ama al dador alegre.|2 Corintios 9:7|No con tristeza ni por necesidad.
1|F|Entre el fruto del Espíritu que enumera Pablo está la sabiduría.|Gálatas 5:22-23|Enumera caridad, gozo, paz, tolerancia, benignidad, bondad, fe, mansedumbre y templanza.
2|F|Pablo subió a Jerusalén tres años después de su conversión y estuvo un año con Pedro.|Gálatas 1:18|Estuvo con Pedro quince días.
1|V|Pablo escribió: «Todo lo que el hombre sembrare, eso también segará».|Gálatas 6:7|Y añadió que Dios no puede ser burlado.
1|F|Pablo dice que la espada del Espíritu es la fe.|Efesios 6:17|Dice que es la palabra de Dios.
1|F|Pablo escribió que somos salvos por nuestras obras y no por gracia.|Efesios 2:8|Dice que por gracia somos salvos por la fe, y que es don de Dios.
1|V|Pablo escribió: «Todo lo puedo en Cristo que me fortalece».|Filipenses 4:13|Lo escribió desde la cárcel.
1|V|Pablo escribió: «Gozaos en el Señor siempre: otra vez digo: Que os gocéis».|Filipenses 4:4|Lo escribió estando preso.
1|F|Pablo describe a Lucas como «el soldado amado».|Colosenses 4:14|Lo llama «el médico amado».
2|V|Pablo le pidió a Timoteo que le llevara el capote que había dejado en Troas, en casa de Carpo.|2 Timoteo 4:13|Y también los libros, sobre todo los pergaminos.
1|V|Pablo escribió a Timoteo que toda Escritura es inspirada divinamente.|2 Timoteo 3:16|Y útil para enseñar, redargüir, corregir e instruir.
2|F|La fe de Timoteo vivió primero en su abuela Eunice y su madre Loida.|2 Timoteo 1:5|Fue al revés: su abuela Loida y su madre Eunice.
1|V|Pablo le dijo a Timoteo que nadie tuviera en poco su juventud.|1 Timoteo 4:12|Debía ser ejemplo de los fieles.
2|V|Pablo le aconsejó a Timoteo usar un poco de vino por causa de su estómago.|1 Timoteo 5:23|Y de sus continuas enfermedades.
1|F|La Biblia dice que «el dinero es la raíz de todos los males».|1 Timoteo 6:10|Dice que el amor al dinero es la raíz de todos los males.
2|F|Pablo dejó a Tito en Chipre para que corrigiera lo que faltaba y pusiera ancianos en las ciudades.|Tito 1:5|Lo dejó en Creta.
2|V|Pablo pidió a Filemón que recibiera a Onésimo como a un hermano amado, y no ya como siervo.|Filemón 16|Onésimo era su siervo.
1|V|Hebreos define la fe como la sustancia de las cosas que se esperan.|Hebreos 11:1|Y la demostración de las cosas que no se ven.
1|V|Hebreos dice que por la fe Enoc fue traspuesto para no ver muerte.|Hebreos 11:5|Había agradado a Dios.
2|V|Hebreos dice que por fe Moisés rehusó ser llamado hijo de la hija del faraón.|Hebreos 11:24|Lo hizo siendo ya adulto.
2|V|Hebreos menciona a Rahab entre los ejemplos de fe.|Hebreos 11:31|Recibió a los espías con paz.
1|V|Hebreos dice que Jesucristo es el mismo ayer, y hoy, y por los siglos.|Hebreos 13:8|Es una frase muy citada.
1|V|Hebreos compara la palabra de Dios con una espada de dos filos.|Hebreos 4:12|Dice que es viva y eficaz.
2|V|Hebreos dice que está establecido que los hombres mueran una vez, y después el juicio.|Hebreos 9:27|Está en Hebreos 9.
1|F|Santiago dice que la fe sin obras es suficiente para salvarse.|Santiago 2:26|Dice que la fe sin obras es muerta.
2|V|Santiago compara la lengua con un pequeño fuego que enciende un gran bosque.|Santiago 3:5|Es un miembro pequeño que se gloría de grandes cosas.
2|F|Santiago dice que Elías oró para que no lloviera y no llovió durante siete años.|Santiago 5:17|No llovió durante tres años y seis meses.
1|V|Santiago aconseja ser pronto para oír, tardío para hablar y tardío para airarse.|Santiago 1:19|Lo escribió a sus hermanos amados.
1|F|Pedro compara al diablo con una serpiente que acecha en silencio.|1 Pedro 5:8|Lo compara con un león rugiente.
1|V|Pedro escribió: «Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros».|1 Pedro 5:7|Es una invitación a confiar en Dios.
2|V|Pedro escribió que para el Señor un día es como mil años, y mil años como un día.|2 Pedro 3:8|Dice que el Señor no tarda su promesa.
2|F|Pedro dijo que Dios guardó a Noé, pregonero de justicia, con otras tres personas.|2 Pedro 2:5|Lo guardó con otras siete personas: en total eran ocho.
0|V|La Biblia dice que Dios es amor.|1 Juan 4:8|Lo dice 1 Juan.
1|V|1 Juan dice que si confesamos nuestros pecados, Dios es fiel y justo para perdonarnos.|1 Juan 1:9|Y limpiarnos de toda maldad.
1|V|1 Juan dice: «Nosotros le amamos a él, porque él nos amó primero».|1 Juan 4:19|El amor de Dios es lo primero.
2|V|En su tercera carta, Juan dice que no tiene mayor gozo que oír que sus hijos andan en la verdad.|3 Juan 4|Se la escribió a Gayo.
2|V|En su segunda carta, Juan dice que prefería hablar «boca a boca» antes que escribir con papel y tinta.|2 Juan 12|Quería que su gozo fuera cumplido.
2|V|Judas menciona que el arcángel Miguel contendía con el diablo por el cuerpo de Moisés.|Judas 9|Miguel dijo: «El Señor te reprenda».
2|V|Judas dice que Enoc fue el séptimo desde Adán.|Judas 14|Y que profetizó sobre la venida del Señor.
0|F|El libro de Apocalipsis fue escrito por el apóstol Pablo.|Apocalipsis 1:9|Lo escribió Juan, desde la isla de Patmos.
1|F|Juan recibió la visión del Apocalipsis en la isla de Creta.|Apocalipsis 1:9|Estaba en la isla de Patmos.
1|F|En su primera visión, Juan vio doce candeleros de oro.|Apocalipsis 1:12|Vio siete candeleros de oro, que representan a las siete iglesias.
2|V|Jesús dijo a la iglesia en Esmirna: «Sé fiel hasta la muerte, y yo te daré la corona de la vida».|Apocalipsis 2:10|Les anunció tribulación de diez días.
1|V|Jesús dice en Apocalipsis: «He aquí, yo estoy a la puerta y llamo».|Apocalipsis 3:20|Si alguien abre, entrará a cenar con él.
2|F|A la iglesia de Sardis se le dijo que era tibia, ni fría ni caliente.|Apocalipsis 3:16|Se le dijo a la iglesia de Laodicea.
2|F|Los cuatro seres vivientes del cielo tenían cuatro alas cada uno y estaban llenos de ojos.|Apocalipsis 4:8|Tenían seis alas cada uno.
2|V|Un anciano dijo a Juan: «He aquí el león de la tribu de Judá ha vencido para abrir el libro».|Apocalipsis 5:5|El libro estaba sellado con siete sellos.
1|F|Cuando el Cordero abrió los primeros sellos, aparecieron siete jinetes.|Apocalipsis 6:1-8|Aparecieron cuatro jinetes: el primero iba en un caballo blanco.
2|F|El número total de los sellados de las tribus de Israel fue de doce mil.|Apocalipsis 7:4|Fueron ciento cuarenta y cuatro mil, doce mil por tribu.
1|F|Apocalipsis dice que el número de la bestia es setecientos setenta y siete.|Apocalipsis 13:18|Dice que es seiscientos sesenta y seis: número de hombre.
1|V|El Apocalipsis llama a la serpiente antigua «Diablo y Satanás».|Apocalipsis 12:9|Fue lanzado a la tierra con sus ángeles.
2|V|El Apocalipsis menciona un lugar llamado en hebreo Armagedón.|Apocalipsis 16:16|Allí se congregan los reyes.
1|V|En el Apocalipsis, el nombre en la vestidura de Jesús es «Rey de reyes y Señor de señores».|Apocalipsis 19:16|Lo lleva escrito en su muslo.
0|V|Apocalipsis dice que Dios enjugará toda lágrima y que la muerte no será más.|Apocalipsis 21:4|Tampoco habrá llanto, ni clamor, ni dolor.
2|F|Las doce puertas de la nueva Jerusalén eran de oro macizo.|Apocalipsis 21:21|Cada puerta era una sola perla.
2|F|En la nueva Jerusalén está el árbol de la vida, que da siete frutos, uno cada día.|Apocalipsis 22:2|Da doce frutos, uno cada mes.
1|V|Jesús dice en el Apocalipsis: «Yo soy el Alfa y la Omega, el principio y el fin».|Apocalipsis 22:13|También: el primero y el postrero.
2|V|Juan vio la santa ciudad, la nueva Jerusalén, descender del cielo como una esposa ataviada para su marido.|Apocalipsis 21:2|Descendía de parte de Dios.
2|V|El profeta Abdías anunció el juicio de Dios contra Edom.|Abdías 1|Edom era la nación de los descendientes de Esaú.
2|F|Abdías es el libro más largo del Antiguo Testamento.|Abdías 21|Tiene un solo capítulo de veintiún versículos: es el más corto del Antiguo Testamento.
2|V|Nahúm anunció el juicio de Dios contra la ciudad de Nínive.|Nahúm 1|Su libro comienza con «Carga de Nínive».
2|V|Sofonías profetizó en tiempos del rey Josías.|Sofonías 1:1|Josías era hijo de Amón, rey de Judá.
2|F|Sofonías dijo que el día de Jehová estaba todavía muy lejano.|Sofonías 1:14|Dijo que el día grande de Jehová está cercano y muy presuroso.
2|V|Hageo animó al pueblo a reedificar la casa de Jehová.|Hageo 1:8|Era el templo: mientras tanto, la gente vivía en casas enmaderadas.
2|F|Hageo anunció que la gloria del templo postrero sería menor que la del primero.|Hageo 2:9|Anunció que sería mayor, y que Dios daría paz en ese lugar.
1|V|Pablo escribió a los tesalonicenses: «Orad sin cesar».|1 Tesalonicenses 5:17|Les pidió también estar siempre gozosos y dar gracias en todo.
1|F|Pablo escribió a los tesalonicenses: «Apagad el Espíritu».|1 Tesalonicenses 5:19|Escribió: «No apaguéis el Espíritu».
2|V|Pablo escribió que el día del Señor vendrá como ladrón de noche.|1 Tesalonicenses 5:2|Se lo escribió a los tesalonicenses.
2|F|Pablo escribió a los tesalonicenses: «El que no quiera trabajar, que otros lo mantengan».|2 Tesalonicenses 3:10|Escribió: «Si alguno no quisiere trabajar, tampoco coma».`;
let TFA=null;
const tfAll=()=>TFA||(TFA=TFS.trim().split("\n").filter(Boolean).map(l=>{const p=l.split("|"),b=B2I[bookOf(p[3])],v=p[1]==="V";
  return{l:+p[0],tf:1,a:v?"Verdadero":"Falso",d:[v?"Falso":"Verdadero"],t:p[2],x:p[4],r:p[3],b:b===undefined?5:b,id:"t"+(hstr(p[2])>>>0).toString(36),
    q:`<span class="tfl">¿Verdadero o falso?</span>${esc(p[2])}`}}));
const tfChap=r=>{const m=r.match(/^(.+?) (\d+)/);return m?m[1]+" "+m[2]:r};
const tfRun=s=>{let m=1,c=1;for(let i=1;i<s.length;i++){c=s[i].a===s[i-1].a?c+1:1;if(c>m)m=c}return m};
function tfPool(){
  const all=tfAll(),pos=new Map((Array.isArray(D.tsn)?D.tsn:[]).map((id,i)=>[id,i])),out=[],refs=new Set(),chs=new Set();
  const take=(l,ans,n)=>{ /* n afirmaciones del nivel l con esa respuesta: primero las no vistas, después las que hace más que no ves */
    const p=all.filter(q=>q.l===l&&q.a===ans),c=[...shuffle(p.filter(q=>!pos.has(q.id))),...p.filter(q=>pos.has(q.id)).sort((x,y)=>pos.get(x.id)-pos.get(y.id))];let got=0;
    for(const strict of[1,0])for(const q of c){if(got>=n)break;if(out.includes(q)||refs.has(q.r)||(strict&&chs.has(tfChap(q.r))))continue;out.push(q);refs.add(q.r);chs.add(tfChap(q.r));got++}};
  const k=Math.random()<.5?1:2; /* 1 o 2 fáciles verdaderas (y las difíciles al revés): siempre 5 verdaderas y 5 falsas */
  [[0,"Verdadero",k],[0,"Falso",3-k],[1,"Verdadero",2],[1,"Falso",2],[2,"Verdadero",3-k],[2,"Falso",k]].forEach(x=>take(...x));
  const seq=()=>[0,1,2].flatMap(l=>shuffle(out.filter(q=>q.l===l)));
  let s=seq();for(let i=0;i<40&&tfRun(s)>3;i++)s=seq();
  return s}
const TF_RULES=`<h3>✅ Verdadero o Falso</h3><p>Lees una <b>afirmación</b> y decides si es <b>verdadera</b> o <b>falsa</b>.</p><p>Cada acierto vale hasta <b>100 puntos</b>. Después de responder ves la explicación y el versículo, ¡así aprendes!</p><p>Son <b>10 afirmaciones</b>: la mitad verdaderas y la mitad falsas. No hay comodines.</p>`;
function startTF(){
  const qs=tfPool();
  if(qs.length<MAXQ){toast("No se pudo armar la partida, intenta de nuevo");return}
  const ids=new Set(qs.map(q=>q.id));D.tsn=[...(Array.isArray(D.tsn)?D.tsn:[]).filter(id=>!ids.has(id)),...ids].slice(-250);
  startGame(qs.map(q=>Object.assign({},q)),"tf",{tl:D.set.time?Math.max(D.set.time,20):0})} /* leer la afirmación lleva un poco más: mínimo 20 s */
function tfGo(){ /* la primera vez explica cómo se juega */
  if(D.tfi){startTF();return}
  modal(TF_RULES,[{t:"Volver",cls:"ghost"},{t:"¡A jugar!",cls:"gold",fn:()=>{D.tfi=1;sv();startTF()}}])}

/* ---------- Arma el versículo: se reconstruye un versículo exacto (RV 1909) tocando las palabras en orden ----------
   Sirve para memorizar. Se muestra la cita y el versículo con huecos; abajo están las palabras que faltan, mezcladas, y hay que
   tocarlas en el orden correcto (una palabra equivocada resta puntos; «Pista» pone la siguiente). Tres niveles: en el Fácil ya están
   puestas más de la mitad de las palabras, en el Medio un cuarto y en el Difícil ninguna (con versículos más cortos). Cinco versículos
   por partida, sin reloj. No usa preguntas: todo se arma en el teléfono con los versículos que ya trae la app. */
const AR_N=5,AR_LV=[{g:.55,w:[8,24]},{g:.25,w:[8,20]},{g:0,w:[6,15]}];
const AR_DESC=["Más de la mitad de las palabras ya están puestas","Solo la primera palabra y unas pocas más","Sin ayuda: armas todo desde cero (versículos más cortos)"];
const AR_LET=/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/;
let ARP=null;
const arToks=t=>{const m=[];for(const x of t.split(/\s+/).filter(Boolean)){if(!AR_LET.test(x)&&m.length)m[m.length-1]+=" "+x;else m.push(x)}return m}; /* un guion suelto se pega a la palabra anterior */
let ARS=null; /* igual que «Completa»: la lista de «Arma el versículo» se arma por pasos para poder dejarla lista en un momento libre */
function arOne(r){const vi=verseInfo({r}),tx=vi.text;
  if(!tx||/…/.test(tx)||/\d-\d+$/.test(vi.label)||!/\d+:\d+/.test(vi.label)||tx.length<35||tx.length>190)return null; /* sin fragmentos ni rangos; ni muy cortos ni muy largos */
  const toks=arToks(tx);return toks.length>=6&&toks.length<=24?{r,vi,toks}:null}
function arStep(S,ms){
  if(ARP)return true;
  const t0=performance.now();
  while(S.i<S.ks.length){const e=arOne(S.ks[S.i++]);if(e)S.out.push(e);if(performance.now()-t0>=ms)return false}
  ARP=S.out;return true}
function arInit(){
  if(ARP)return ARP;
  arStep(ARS||(ARS={ks:Object.keys(V),i:0,out:[]}),1e9);return ARP}
function arPool(lv,n=AR_N){ /* n versículos distintos, a lo sumo 2 por libro (si no alcanzan, se completa) */
  const w=AR_LV[lv].w,out=[],cnt={},used=new Set(),all=arInit().filter(e=>e.toks.length>=w[0]&&e.toks.length<=w[1]);
  for(const lim of[2,99])for(const e of shuffle(all)){
    if(out.length>=n)break;const k=bookOf(e.r);
    if(used.has(e.r)||(cnt[k]||0)>=lim)continue;out.push(e);cnt[k]=(cnt[k]||0)+1;used.add(e.r)}
  return out}
function arBuild(lv,e){
  const L=AR_LV[lv],n=e.toks.length,given=new Set();
  if(L.g>0){const m=Math.max(1,Math.min(n-3,Math.round(L.g*n)));given.add(0);shuffle([...Array(n).keys()].slice(1)).slice(0,m-1).forEach(i=>given.add(i))} /* la primera palabra siempre viene puesta */
  const need=[...Array(n).keys()].filter(i=>!given.has(i)),words=need.map(i=>e.toks[i]);
  let ch=shuffle(words);for(let t=0;t<6&&words.length>2&&ch.join("\u0001")===words.join("\u0001");t++)ch=shuffle(words); /* que no queden ya en orden */
  const b=B2I[bookOf(e.r)];
  return{r:e.r,label:e.vi.label,toks:e.toks,given,need,fill:e.toks.map(()=>0),chips:ch.map(t=>({t,used:0})),k:0,err:0,hint:0,b:b===undefined?5:b}}
function armaMenu(){
  Snd.play("click");const cur=[0,1,2].includes(D.arl)?D.arl:0;
  const o=modal(`<h3>🧩 Arma el versículo</h3><p>Toca las palabras en el orden correcto para reconstruir el versículo. Son ${AR_N} por partida y no hay reloj.</p>
    <div class="arlvs">${LN.map((n,i)=>`<button type="button" class="arlv${i===cur?" on":""}" data-l="${i}"><b>${LE[i]} ${n}</b><small>${AR_DESC[i]}</small></button>`).join("")}</div>`,[{t:"Cancelar",cls:"ghost"}]);
  $$(".arlv",o).forEach(b=>b.onclick=()=>{closeModal();Snd.play("click");startArma(+b.dataset.l)})}
function startArma(lv){
  const vs=arPool(lv);
  if(vs.length<AR_N){toast("No se pudo armar la partida, intenta de nuevo");return}
  D.arl=lv;sv();
  AR={lv,vs,i:0,n:vs.length,pts:0,perf:0,err:0,hint:0,need:0,res:[],e:null,lock:0};
  wake(true);pushView();arAsk()}
function arAsk(){
  const a=AR,e=arBuild(a.lv,a.vs[a.i]),b=BLK[e.b];a.e=e;a.lock=0;
  const dots=a.vs.map((_,i)=>`<i class="${i<a.i?"ok":i===a.i?"cur":""}"></i>`).join("");
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Salir de la partida">✕</button><div class="dots" role="img" aria-label="Versículo ${a.i+1} de ${a.n}">${dots}</div><div class="pill gold" id="sc">⭐ ${a.pts}</div></div>
  <div class="qcard" style="${catStyle(b)}"><div class="qhead"><div><span class="qn">🧩 Arma el versículo · ${LN[a.lv]} · ${a.i+1}/${a.n}</span>${b.e} ${b.n}</div><span class="arn" id="arn" aria-live="polite"></span></div>
    <p class="arref">📖 ${esc(e.label)} <small>RV 1909</small></p><p class="arv" id="arv"></p><div class="arbar" aria-hidden="true"><i id="arpg"></i></div></div>
  <div class="arch" id="arch" role="group" aria-label="Palabras para armar el versículo">${e.chips.map((c,i)=>`<button type="button" class="arw" data-i="${i}">${esc(c.t)}</button>`).join("")}</div>
  <div class="arbt"><button type="button" class="btn ghost sm" id="arh">💡 Pista <small>(−10 puntos)</small></button></div>`,"play");
  $("#ex").onclick=confirmExit;
  $("#arch").onclick=ev=>{const x=ev.target.closest(".arw");if(x&&!x.disabled)arTap(+x.dataset.i)};
  $("#arh").onclick=arHint;
  arPaint()}
function arPaint(just){
  const a=AR,e=a&&a.e;if(!e)return;const cur=e.need[e.k],tot=e.need.length;
  const w=t=>a.lv===2?2.6:Math.max(1.7,Math.min(6.5,t.length*.55)); /* el largo del hueco ayuda un poco; en el Difícil todos miden igual */
  $("#arv").innerHTML=e.toks.map((t,i)=>e.given.has(i)?`<span class="aw g">${esc(t)}</span>`
    :e.fill[i]?`<span class="aw f${e.fill[i]===2?" h":""}${i===just?" j":""}">${esc(t)}</span>`
    :`<span class="aw e${i===cur?" c":""}" style="min-width:${w(t).toFixed(1)}em"></span>`).join(" ");
  $("#arn").textContent=e.k+"/"+tot+(e.err?" · ❌"+e.err:"");
  $("#arpg").style.width=(tot?e.k/tot*100:100).toFixed(1)+"%";
  const h=$("#arh");if(h)h.disabled=!!a.lock||e.k>=tot}
function arPlace(i,ci,how){ /* how: 1 = la tocó la persona, 2 = pista */
  const a=AR,e=a.e;e.chips[ci].used=1;e.fill[i]=how;e.k++;
  const b=$$(".arw")[ci],had=!!b&&document.activeElement===b;
  if(b){b.classList.add("used");b.disabled=true;b.setAttribute("aria-hidden","true");b.tabIndex=-1}
  arPaint(i);
  if(e.k>=e.need.length){a.lock=1;const h=$("#arh");if(h)h.disabled=true;const c=$("#arch");if(c)c.classList.add("done");setTimeout(()=>{if(AR===a&&a.e===e)arDone()},REDUCED?150:520)}
  else if(had){const nx=$(".arw:not(.used)");if(nx)nx.focus({preventScroll:true})}}
function arTap(ci){
  const a=AR,e=a&&a.e;if(!e||a.lock)return;const c=e.chips[ci];if(!c||c.used)return;
  const i=e.need[e.k];
  if(e.toks[i]===c.t){Snd.play("click");vib(12);arPlace(i,ci,1)}
  else{e.err++;Snd.play("bad");vib([40,30,40]);const b=$$(".arw")[ci];if(b){b.classList.remove("wrong");void b.offsetWidth;b.classList.add("wrong");setTimeout(()=>b.classList.remove("wrong"),450)}arPaint()}}
function arHint(){
  const a=AR,e=a&&a.e;if(!e||a.lock||e.k>=e.need.length)return;
  const i=e.need[e.k],ci=e.chips.findIndex(c=>!c.used&&c.t===e.toks[i]);if(ci<0)return;
  e.hint++;Snd.play("click");arPlace(i,ci,2)}
function arDone(){
  const a=AR,e=a.e,nd=e.need.length,clean=!e.err&&!e.hint,gain=Math.max(0,nd*10-e.err*5-e.hint*10)+(clean?50:0);
  a.pts+=gain;a.perf+=clean?1:0;a.err+=e.err;a.hint+=e.hint;a.need+=nd;a.res[a.i]=clean?1:0;
  Snd.play("ok");vib(30);const sc=$("#sc");if(sc)sc.textContent="⭐ "+a.pts;
  const last=a.i+1>=a.n;
  showSheet({good:true,q:{r:e.r},title:clean?`¡Perfecto! <b>+${gain}</b>`:`¡Versículo armado! <b>+${gain}</b>`,btn:last?"Ver resultado":"Siguiente versículo",btnCls:"green",next:()=>{if(AR!==a)return;a.i++;a.i<a.n?arAsk():arEnd()}})}
function arEnd(){
  const a=AR,before=rank().i,acc=a.need/(a.need+a.err+2*a.hint),stars=acc>=.93?3:acc>=.8?2:acc>=.6?1:0;
  D.pts+=a.pts;D.games++;D.arm=(D.arm||0)+a.n;D.armP=(D.armP||0)+a.perf;
  const nm=checkMedals();sv();const rk=rank();
  const trophy=["🌱","📖","🎉","🏆"][stars],msg=["No te desanimes: repetir es la clave para memorizar.","¡Buen comienzo! Con práctica se te van a quedar.","¡Muy bien! Estás guardando la Palabra en tu corazón.","¡Impecable! Tu memoria bíblica va creciendo."][stars];
  view(`<div class="res"><div class="tro"><div class="trophy${stars?"":" dim"}">${laurelArt()}${trophy}</div></div>
  <div class="stars" aria-label="${stars} de 3 estrellas">${[0,1,2].map(i=>`<span class="${i<stars?"on":""}" style="animation-delay:${.35+i*.22}s">${starArt()}</span>`).join("")}</div>
  <div class="score" id="scn">0</div><p class="sub" style="margin:.1rem 0 0">puntos · ${a.n} versículos armados</p>
  <p class="msg">${msg}</p>
  <div class="chips"><span class="chip">🧩 ${LN[a.lv]}</span><span class="chip">💯 ${a.perf} sin errores ni pistas</span>${a.err?`<span class="chip">❌ ${a.err} error${a.err>1?"es":""}</span>`:""}${a.hint?`<span class="chip">💡 ${a.hint} pista${a.hint>1?"s":""}</span>`:""}${nm.map(m=>`<span class="chip new">${m.e} ${m.t}</span>`).join("")}${rk.i>before?`<span class="chip new">${rk.e} Nuevo rango: ${rk.n}</span>`:""}</div></div>
  <button class="btn gold" id="again">Jugar de nuevo</button><button class="btn ghost" id="shr">📣 Compartir resultado</button><button class="btn ghost" id="hm">Inicio</button>`,"result");
  countUp($("#scn"),a.pts);
  if(stars>=2){confetti();Snd.play("win")}else Snd.play("ok");
  $("#again").onclick=()=>startArma(a.lv);
  $("#shr").onclick=()=>shareTxt(`✝️ Trivia Bíblica · Arma el versículo (${LN[a.lv]})\n🧩 ${a.n} versículos · ${a.perf} sin errores ni pistas\n⭐ ${a.pts} puntos\n${APPURL}`);
  $("#hm").onclick=goHome}

function ask(){
  clearTimeout(G.rtm);
  const q=G.qs[G.i],b=BLK[q.b],online=G.mode==="online",duel=G.mode==="duel",rush=G.mode==="rush",kids=G.mode==="kids",lad=G.mode==="lad",tl=G.tl;
  G.q=q;G.o=optsOf(q);G.done=0;G.gone=[];G.wn=1;lastSec=0;
  const d0=G.tor?Math.floor(G.i/TOR_N)*TOR_N:0,d1=G.tor?d0+TOR_N:G.qs.length; /* torneo: los puntitos son solo los de la ronda */
  const dots=G.lives!=null?`<span class="jhearts" role="img" aria-label="${G.lives} vidas">${"❤️".repeat(Math.max(0,G.lives))}${"🖤".repeat(Math.max(0,(G.lives0||3)-G.lives))}</span><span class="jqn">#${G.i+1}</span>`:G.qs.slice(d0,d1).map((_,j)=>{const i=d0+j;return`<i class="${i<G.i?(G.res[i]?"ok":"bad"):i===G.i?"cur":""}${lad&&(i===4||i===9)?" cp":""}"></i>`}).join("");
  const ring=tl?`<div class="ring" id="ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="16"/><circle class="pg" id="pg" cx="20" cy="20" r="16"/></svg><b id="rn">${tl}</b></div>`:"";
  const lf=(online||rush||G.mode==="reto"||G.mode==="who"||G.mode==="tf")?"":`<div class="life"><button class="lf" data-k="f" ${G.life.f||jInvN("f")?"":"disabled"}><span>${ico(kids?"spark":"cut")}</span>${kids?"Ayuda":"50/50"}<em>${G.life.f+jInvN("f")}</em></button>${lad?`<button class="lf" data-k="p" ${G.life.p?"":"disabled"}><span>${ico("users")}</span>Público<em>${G.life.p}</em></button>`:tl?`<button class="lf" data-k="t" ${G.life.t||jInvN("t")?"":"disabled"}><span>${ico("timer")}</span>+10 s<em>${G.life.t+jInvN("t")}</em></button>`:""}<button class="lf" data-k="s" ${(G.life.s||jInvN("s"))&&(lad?G.sp[G.i]:G.spare.length)?"":"disabled"}><span>${ico("swap")}</span>${kids?"Otra":"Cambiar"}<em>${G.life.s+jInvN("s")}</em></button></div>`;
  const me=D.name||"Tú",vs=duel?`<div class="vs"><div class="p"><span class="${avCls(jMyPic())}${jMyFr()}" style="--avc:${avc(me)}">${avIn(me,jMyPic())}</span><b>${esc(me)}</b><span class="sc" id="my">${G.pts}</span></div><span class="x">VS</span><div class="p" id="rvp"><span class="av" style="--avc:${avc(G.rn)}">${esc(ini(G.rn))}</span><b>${esc(G.rn)}</b><span class="sc" id="rv">${G.rv}</span></div></div>`:"";
  const rl=rush&&G.i>0?Math.max(0,Tm.left):60;
  const bar=rush?`<div class="gtop"><button class="ibtn" id="ex" aria-label="Salir de la partida">✕</button><div class="rbar" role="timer" aria-label="Tiempo restante"><i id="gbar" style="width:${(rl/60*100).toFixed(1)}%"></i><b id="gtime">${Math.ceil(rl)}</b></div><div class="pill gold" id="sc">✅ ${G.ok}</div></div>`
    :`<div class="gtop"><button class="ibtn" id="ex" aria-label="Salir de la partida">✕</button><div class="dots" role="img" aria-label="${G.tor?torAria():"Pregunta "+(G.i+1)+" de "+G.n}">${dots}</div>${online?rxBtn()+chBtn():""}${duel||online?"":`<div class="pill gold" id="sc">⭐ ${G.pts}</div>`}</div>`;
  const rto=G.mode==="reto"&&G.rival?`<div class="live"><span>⚔️ Contra ${esc(G.rival.n)} · ${G.rival.p} pts (${G.rival.a}/10)</span></div>`:"";
  view(`${bar}${vs}${rto}${lad?ladBar():""}${online?'<div class="live" id="sb"></div>':""}
  <div class="qcard" style="${catStyle(b)}"><div class="qhead"><div><span class="qn">${G.tor?torLbl():modeLabel(G)+" · "+(rush||G.lives!=null?"#"+(G.i+1):(G.i+1)+"/"+G.n)}</span>${q.who?(q.b>=4?"✝️ Nuevo Testamento":"📜 Antiguo Testamento"):b.e+" "+b.n}</div><div class="qrt">${Tts.ok?'<button type="button" class="spk" id="spk" aria-label="Escuchar la pregunta">🔊</button>':""}${ring}</div></div>${q.who?whoHTML(q,1):`<p class="q${q.cz?" cz":q.tf?" tf":""}">${q.q}</p>`}</div>
  <div class="combo" id="cb" aria-live="polite">${G.combo>=3&&!rush?`<span>🔥 Racha de ${G.combo}</span>`:""}</div>
  <div class="opts${q.tf?" tf":""}" role="group" aria-label="Respuestas">${G.o.map((o,i)=>`<button class="opt" data-i="${i}"><span class="ltr">${q.tf?(i?"✕":"✓"):"ABCD"[i]}</span><span>${o}</span></button>`).join("")}</div>${q.who?`<button type="button" class="btn ghost sm" id="clue">${whoBtn(1)}</button>`:""}${lf}${lad&&G.i>=1?`<button type="button" class="btn ghost sm" id="ret">💰 Retirarme con ${G.pts} pts</button>`:""}`,"play",kids?"kids":lad?"lad":"");
  if(!kids)jEsc(q.b); /* escenario según el bloque de la pregunta (solo el fondo: la lógica no cambia) */
  $("#ex").onclick=confirmExit;
  $$(".opt").forEach(x=>x.onclick=()=>pick(+x.dataset.i));
  $$(".lf").forEach(x=>x.onclick=()=>useLife(x.dataset.k));
  const rtb=$("#ret");if(rtb)rtb.onclick=ladRetire;
  const wcb=$("#clue");if(wcb)wcb.onclick=whoMore;
  const spk=$("#spk");if(spk){const kv=kids?kidVoice():undefined;spk.onclick=()=>Tts.toggle(ttsQuestion(q,G.o,G.gone),spk,kv);if((kids?D.set.kv:D.set.tts)&&!rush)setTimeout(()=>{if(G&&G.q===q&&!G.done)Tts.say(ttsQuestion(q,G.o,G.gone),$("#spk"),kv)},kids?450:300)}
  if(tl)Tm.start(tl,ringTick,()=>pick(-1));
  if(online)updSB();
  if(duel){G.rdone=0;G.rt=3+Math.random()*9;G.rc=Math.random()<[.85,.7,.5][q.l];G.rtm=setTimeout(rivalAnswer,G.rt*1000)}
}
function rivalAnswer(){
  if(!G||G.rdone)return;G.rdone=1;
  if(G.rc)G.rv+=100+Math.round(Math.max(0,1-G.rt/(G.tl||15))*50);
  const e=$("#rv");if(e)e.textContent=G.rv;const p=$("#rvp");if(p){p.classList.remove("hit");void p.offsetWidth;p.classList.add("hit")}}
function useLife(k){
  if(!G||G.done)return;
  if(!G.life[k]){if(k==="s"&&!(G.mode==="lad"?G.sp&&G.sp[G.i]:G.spare.length))return;if(!jInvTake(k))return;G.life[k]++} /* sin comodines de la partida: se usa uno del inventario */
  if(k==="s"){if(G.mode==="lad"){const sq=G.sp&&G.sp[G.i];if(!sq)return;G.life.s--;G.qs[G.i]=sq;Snd.play("click");ask();return}if(!G.spare.length)return;G.life.s--;G.qs[G.i]=G.spare.shift();Snd.play("click");ask();return}
  G.life[k]--;Snd.play("click");
  if(k==="f"){const w=G.o.map((_,x)=>x).filter(x=>G.o[x]!==G.q.a&&!G.gone.includes(x));shuffle(w).slice(0,2).forEach(x=>{G.gone.push(x);const o=$$(".opt")[x];o.classList.add("gone");o.disabled=true})}
  if(k==="t")Tm.add(10);
  if(k==="p")ladPoll();
  const b=$(`.lf[data-k="${k}"]`);if(b){b.disabled=true;$("em",b).textContent=G.life[k]}}

function pick(i){
  if(!G||G.done||G.over)return;G.done=1;Tts.stop();const rush=G.mode==="rush";if(!rush)Tm.stop();
  if(G.mode==="duel"&&!G.rdone){clearTimeout(G.rtm);rivalAnswer()}
  const q=G.q,good=i>=0&&G.o[i]===q.a;
  $$(".opt").forEach((o,x)=>{o.disabled=true;if(G.o[x]===q.a)o.classList.add("ok");else if(x===i)o.classList.add("bad");else o.classList.add("dim")});
  $$(".lf").forEach(b=>b.disabled=true);
  if(q.who){const wb=$("#clue");if(wb)wb.disabled=true;const box=$(".q.who");if(box)box.outerHTML=whoHTML(q,G.wn,true)}
  if(good&&!rush)burstAt($(".opt.ok")); /* chispitas de festejo (no en Contrarreloj, que va muy rápido) */
  if(q.cz){const bl=$(".blank");if(bl){bl.textContent=q.a;bl.classList.add(good?"ok":"bad")}}
  if(G.mode==="lad")return ladPick(good,i,q);
  let gain=0,bonus=0;
  if(good){G.combo++;G.best=Math.max(G.best,G.combo);if(!q.tf)D.combo=Math.max(D.combo||0,G.combo);
    const tb=rush?0:G.tl?Math.round(Math.min(1,Tm.left/G.tl)*50):25;bonus=G.combo>=2?Math.min(5,G.combo-1)*10:0;gain=((q.who?WHO_PTS[Math.min(4,Math.max(0,(G.wn||1)-1))]:q.tf?60+Math.round(tb*.8):100+tb)+bonus)*torX();G.pts+=gain;G.ok++;Snd.play("ok");vib(30)}
  else{G.combo=0;Snd.play("bad");vib([60,40,60]);if(rush)Tm.left=Math.max(0,Tm.left-4);if(G.lives!=null){G.lives--;const h=$(".jhearts");if(h){h.innerHTML="❤️".repeat(Math.max(0,G.lives))+"🖤".repeat(Math.max(0,(G.lives0||3)-G.lives));h.classList.add("hit")}}}
  G.res[G.i]=good?1:0;logAnswer(q,good);
  if(G.mode==="online"&&RM)RM.presence(G.tor?torPres():{score:G.pts,i:G.i+1});
  const sc=$("#sc");if(sc)sc.textContent=rush?"✅ "+G.ok:"⭐ "+G.pts;const my=$("#my");if(my)my.textContent=G.pts;
  if(rush){const cb=$("#cb");if(cb)cb.innerHTML=good?`<span>✅ +${gain}${G.combo>=3?" · 🔥 x"+G.combo:""}</span>`:'<span style="background:linear-gradient(180deg,#d23f45,#b92b32);box-shadow:0 3px 0 #7d1b20">❌ −4 s</span>';
    G.adv=setTimeout(()=>{if(!G||G.over)return;G.i++;G.i<G.qs.length?ask():rushEnd()},good?420:950);return}
  if(good&&G.combo>=3)$("#cb").innerHTML=`<span>🔥 Racha de ${G.combo} · +${bonus}</span>`;else $("#cb").innerHTML="";
  const last=G.i+1>=G.n||(G.lives!=null&&G.lives<=0),rend=!!G.tor&&!last&&(G.i+1)%TOR_N===0,kid=G.mode==="kids",kt=kid?kidPick(KID_OK):"";
  showSheet({good,q,kid,note:q.tf?esc(q.x):q.who&&good?`Lo adivinaste con ${G.wn} pista${G.wn>1?"s":""}.`:good&&torX()>1?"🔥 Final: ¡los puntos valen doble!":"",auto:kid?(D.set.kv?(good?kt+" "+q.a+".":"¡Casi! La respuesta es: "+q.a+"."):false):undefined,
    title:kid?(good?`${kt} <b>+${gain}</b>`:"¡Casi! 💪"):good?`¡Correcto! <b>+${gain}</b>`:i<0?"¡Se acabó el tiempo!":"Incorrecto",
    btn:last?(G.tor?"Ver el podio":"Ver resultado"):rend?"Terminar la ronda":"Siguiente",btnCls:good?"green":"blue",next:()=>{G.i++;G.i<G.n?(rend?torBreak():ask()):endGame()}});
}

function countUp(el,to,ms=900){if(!el)return;if(REDUCED||!to){el.textContent=to;return}const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
function shareText(g){const n=g.mode==="rush"?g.res.length:g.n;
  const nm={tower:"Torre del Conocimiento",surv:"Supervivencia bíblica",cloze:"Completa el versículo",who:"Adivina el personaje",tf:"Verdadero o Falso",reto:"Reto a un amigo",daily:"Desafío diario "+todayS(),mix:"Partida rápida",duel:"Duelo",online:g.tor?"Torneo con amigos":"Partida con amigos",rush:"Contrarreloj",rev:"Repaso de errores",kids:"Modo niños",lad:"Escalera de la fe",book:"Libro de "+g.book,"0":"Nivel Fácil","1":"Nivel Intermedio","2":"Nivel Difícil"};
  const line=g.mode==="rush"?`⏱️ ${g.ok} aciertos en 60 s`:g.mode==="lad"?`🧗 Peldaño ${g.ok} de ${n} ${g.res.map(x=>x?"🟩":"🟥").join("")}`:`${g.res.map(x=>x?"🟩":"🟥").join("")} ${g.ok}/${n}`;
  return`✝️ Trivia Bíblica · ${nm[g.mode]}\n${line}\n⭐ ${g.pts} puntos${g.torPos?"\n"+g.torPos:""}\n${APPURL}`}
function endGame(){
  Tm.stop();const g=G,before=rank().i,rush=g.mode==="rush",n=rush||g.mode==="surv"?g.res.length:g.n;
  D.pts+=g.pts;D.games++;if(!rush&&g.mode!=="tf"&&g.ok===n&&n>=10)D.perfect++;if(g.mode==="tf"){D.tfg=(D.tfg||0)+1;if(g.ok===n&&n>=10)D.tfp=(D.tfp||0)+1}
  let extra="",duelTxt="",kidSay="";
  if(/^[012]$/.test(g.mode)&&g.ok>=7){const m=+g.mode,nw=!D.pass[m]&&m<2;D.pass[m]=1;if(nw)extra+=`<span class="chip new">🔓 Nivel ${LN[m+1]} desbloqueado</span>`}
  if(g.mode==="daily"){const y=day(new Date(Date.now()-864e5));D.streak=D.last===y?D.streak+1:1;D.last=todayS();D.best=Math.max(D.best,D.streak);extra+=`<span class="chip new">🔥 Racha: ${D.streak} día${D.streak>1?"s":""}</span>`}
  if(g.mode==="duel"){const w=g.pts>g.rv,t=g.pts===g.rv;if(w)D.duels++;
    duelTxt=`<p class="msg">${w?"🏆 ¡Ganaste el duelo!":t?"🤝 Empate":"Perdiste el duelo, ¡revancha!"}</p><p class="sub" style="margin:.1rem 0 .4rem">${esc(D.name||"Tú")}: ${g.pts} · ${esc(g.rn)}: ${g.rv}</p>`}
  if(g.mode==="online"){D.online++;if(g.tor)D.tor=(D.tor||0)+1;if(RM)RM.presence({score:g.pts,done:1})}
  if(g.mode==="reto"){
    retoSaved(g.seed,g.pts,!g.rival);
    if(g.rival){const r=g.rival,w=g.pts>r.p,t=g.pts===r.p;if(w)D.ret=(D.ret||0)+1;
      duelTxt=`<p class="msg">${w?"🏆 ¡Le ganaste a "+esc(r.n)+"!":t?"🤝 ¡Empate con "+esc(r.n)+"!":esc(r.n)+" ganó esta vez, ¡revancha!"}</p><p class="sub" style="margin:.1rem 0 .4rem">${esc(D.name||"Tú")}: ${g.pts} pts (${g.ok}/10) · ${esc(r.n)}: ${r.p} pts (${r.a}/10)</p>`}}
  if(g.mode==="kids"){D.kg=(D.kg||0)+1;const k=kidReward(g.ok);
    if(k.i>=0){duelTxt=`<div class="newst" role="status"><i aria-hidden="true">${KST[k.i][0]}</i><span>¡Ganaste una figurita!<b>${esc(KST[k.i][1])}</b></span></div>`;kidSay=" ¡Ganaste una figurita nueva: "+KST[k.i][1]+"!"}
    else if(k.full)extra+=`<span class="chip new">🏅 ¡Tienes todas las figuritas!</span>`}
  if(g.mode==="lad"){const rec=g.ok>(D.lad||0);if(rec)D.lad=g.ok;extra+=`<span class="chip new">🧗 Peldaño ${g.ok} de ${n}</span>${D.lad?`<span class="chip${rec?" new":""}">🏅 ${rec?"¡Nuevo récord! Peldaño":"Tu récord: peldaño"} ${D.lad}</span>`:""}`}
  if(g.mode==="tf")extra+=`<span class="chip">✅ ${D.tfo||0} aciertos en total</span>`;
  if(rush&&!g.czr){const rec=g.ok>(D.rush||0);if(rec)D.rush=g.ok;extra+=`<span class="chip new">🏅 ${rec?"¡Nuevo récord!":"Tu récord"}: ${D.rush}</span>`}
  const nm=checkMedals();
  const gs=mapInfo().stars-(g.st0||0);if(gs>0)extra+=`<span class="chip new">🗺️ +${gs} ⭐ en el mapa</span>`;
  if(g.mode==="rev"){const left=missed().length;extra+=`<span class="chip new">✅ ${g.ok} dominada${g.ok===1?"":"s"}</span><span class="chip">${left?left+" por repasar":"¡Sin pendientes!"}</span>`}
  sv();const rk=rank(),ratio=n?g.ok/n:0;
  const sr=rush||g.mode==="lad",tfm=g.mode==="tf",stars=sr?(g.ok>=15?3:g.ok>=10?2:g.ok>=5?1:0):tfm?(g.ok>=10?3:g.ok>=8?2:g.ok>=6?1:0):(ratio>=.9?3:ratio>=.7?2:ratio>=.4?1:0),good=sr?g.ok>=10:tfm?g.ok>=8:ratio>=.7;
  const msg=g.mode==="kids"?kidMsg(ratio):g.mode==="lad"?ladMsg(g):rush?(g.ok>=15?"¡Increíble velocidad!":g.ok>=8?"¡Muy buen tiempo!":"¡Buen intento, inténtalo otra vez!"):(ratio===1&&n>=3?"¡Perfecto! Eres un erudito bíblico.":ratio>=.7?"¡Muy bien! Sigue creciendo en la Palabra.":ratio>=.4?"Vas por buen camino, ¡sigue practicando!":"Sigue estudiando, ¡la Palabra es una luz!");
  const trophy=g.mode==="lad"?(g.ok>=15?"🏔️":g.ok>=10?"🧗":g.ok>=5?"🛡️":"🌱"):rush?(g.ok>=15?"🏆":g.ok>=10?"🎉":"⏱️"):(ratio===1&&n>=3?"🏆":ratio>=.7?"🎉":ratio>=.4?"📖":"🌱");
  let btns=`${g.mode==="daily"?"":'<button class="btn gold" id="again">Jugar de nuevo</button>'}<button class="btn ghost" id="shr">📣 Compartir resultado</button><button class="btn ghost" id="hm">Inicio</button>`;
  if(g.mode==="kids")btns=`<button class="btn gold" id="again">▶️ Jugar otra vez</button><button class="btn ghost" id="kal">🖼️ Mi álbum de figuritas</button><button class="btn ghost" id="hm">Inicio</button>`;
  if(g.mode==="reto")btns=g.rival?`<button class="btn gold" id="again">🔁 Revancha: ahora retas tú</button><button class="btn ghost" id="shr">📣 Contarle a ${esc(g.rival.n)}</button><button class="btn ghost" id="hm">Inicio</button>`
    :`<button class="btn gold" id="rsend">⚔️ Mandar el reto a un amigo</button><button class="btn ghost" id="again">Jugar otro reto</button><button class="btn ghost" id="hm">Inicio</button>`;
  if(g.mode==="online"&&RM)btns=btns.replace('<button class="btn ghost" id="shr">',chRes()+'<button class="btn ghost" id="shr">');
  view(`<div class="res"><div class="tro"><div class="trophy${stars?"":" dim"}">${laurelArt()}${trophy}</div></div>
  <div class="stars" aria-label="${stars} de 3 estrellas">${[0,1,2].map(i=>`<span class="${i<stars?"on":""}" style="animation-delay:${.35+i*.22}s">${starArt()}</span>`).join("")}</div>
  <div class="score" id="scn">0</div><p class="sub" style="margin:.1rem 0 0">puntos · ${g.mode==="lad"?`peldaño ${g.ok} de ${n}`:`${g.ok}/${n} correctas`}</p>
  <p class="msg">${msg}</p>${duelTxt}
  <div class="chips">${extra}${nm.map(m=>`<span class="chip new">${m.e} ${m.t}</span>`).join("")}${rk.i>before?`<span class="chip new">${rk.e} Nuevo rango: ${rk.n}</span>`:""}${g.best>=3?`<span class="chip">⚡ Mejor racha: ${g.best}</span>`:""}</div>
  ${g.mode==="online"?'<div class="card rank" id="rk"></div>':""}</div>
  ${btns}`,"result");
  countUp($("#scn"),g.pts);
  if(good){confetti();Snd.play("win")}else Snd.play(stars>=1?"ok":"lose");
  if(g.mode==="online")setTimeout(()=>updRank(),80);
  if(g.mode==="kids"){const ka=$("#kal");if(ka)ka.onclick=kidsAlbum;if(D.set.kv&&Tts.ok)setTimeout(()=>{if(VIEW==="result")Tts.say(kidMsg(ratio).replace(/[^\p{L}\p{N}\s¡!¿?.,]/gu,"").trim()+` Acertaste ${g.ok} de ${n}.`+kidSay,null,kidVoice())},700)}
  const ag=$("#again");if(ag)ag.onclick=()=>{const m=g.mode;if(tb2Again(m,g))return;
    if(m==="kids")startKids();
    else if(m==="mix"||m==="duel"||m==="rush")startGame(shuffle(inF()),m);
    else if(m==="lad")startLadder();
    else if(m==="cloze")startCloze();
    else if(m==="who")startWho();
    else if(m==="tf")startTF();
    else if(m==="reto")startReto();
    else if(m==="online")lobby();
    else if(m==="book")startBook(g.book);
    else if(m==="rev"){const ms=missed();if(ms.length)startGame(shuffle(ms),"rev");else{toast("¡No te quedan errores por repasar! 🎉");goHome()}}
    else startGame(pool(+m),m)};
  const sh=$("#shr");if(sh)sh.onclick=()=>shareTxt(g.mode==="reto"&&g.rival?retoReply(g):shareText(g));
  const rs=$("#rsend");if(rs)rs.onclick=()=>retoShare(g);
  $("#hm").onclick=goHome;
  tb2End(g,{stars,good}); /* 2.0: nivel, monedas, misiones y lo propio de la torre y Supervivencia */
}

/* ---------- Escalera de la fe (v4.1) ----------
   15 peldaños de toda la Biblia: 5 fáciles, 5 intermedios y 5 difíciles. Cada peldaño vale más (LADV) y los puntos que tienes son los del último peldaño que subiste.
   Seguros en el peldaño 5 y en el 10: si fallas o se acaba el tiempo, te quedas con el último seguro que pasaste.
   Antes de cada pregunta (desde la 2.ª) puedes retirarte y llevarte tus puntos.
   Ayudas, una vez cada una: 50/50, 👥 Público (porcentajes) y Cambiar (otra pregunta del mismo nivel, ya apartada en G.sp).
   Reloj: 30 s por pregunta, o sin reloj si en Ajustes está «Sin tiempo». D.lad = mejor peldaño alcanzado (0 a 15). G.how: "top" · "fall" · "retire". */
const LADV=[50,100,150,200,300,400,500,650,800,1000,1250,1500,2000,2500,3000],LADN=15;
const ladSafe=k=>k>=10?LADV[9]:k>=5?LADV[4]:0; /* puntos que te quedan si fallas en el peldaño k (0 = el primero) */
const LAD_RULES=`<h3>🧗 Escalera de la fe</h3><p>Sube <b>15 peldaños</b>: 5 fáciles, 5 intermedios y 5 difíciles. Cada uno vale más puntos.</p><p>🛡️ En los peldaños <b>5 y 10</b> hay un <b>seguro</b>: si fallas, te quedas con el último que pasaste.</p><p>💰 Puedes <b>retirarte</b> antes de una pregunta y llevarte tus puntos.</p><p>💡 Tienes 3 ayudas, una de cada una: <b>50/50</b>, <b>👥 Público</b> y <b>Cambiar</b>.</p>`;
function startLadder(){
  const qs=[],sp=[];
  [0,1,2].forEach(l=>{const p=shuffle(QS.filter(q=>q.l===l));qs.push(...p.slice(0,5));sp.push(...p.slice(5,10))});
  startGame(qs,"lad",{sp,how:""})}
function ladGo(){ /* la primera vez explica las reglas */
  if(D.lai){startLadder();return}
  modal(LAD_RULES,[{t:"Volver",cls:"ghost"},{t:"¡A subir!",cls:"gold",fn:()=>{D.lai=1;sv();startLadder()}}])}
const ladBar=()=>{const k=G.i,s=ladSafe(k);
  return`<div class="ladbar" role="group" aria-label="Peldaño ${k+1} de ${G.n}. Esta pregunta vale ${LADV[k]} puntos. ${s?"Si fallas te quedas con "+s+" puntos.":"Si fallas no te quedas con puntos."}"><span>🧗 Peldaño ${k+1} de ${G.n}</span><span class="lv">Vale ${LADV[k]} pts</span><span class="sf">🛡️ Seguro: ${s}</span></div>`};
function ladPoll(){ /* 👥 Público: porcentajes entre las respuestas que quedan (suman 100); el público acierta más en lo fácil y menos en lo difícil */
  const live=G.o.map((_,x)=>x).filter(x=>!G.gone.includes(x)),c=G.o.indexOf(G.q.a),n=live.length;
  const base=[.8,.6,.42][G.q.l]+(n<=2?.2:0),cs=Math.max(.3,Math.min(.95,base+(Math.random()-.5)*.16));
  const wr=live.filter(x=>x!==c),w=wr.map(()=>.35+Math.random()),sw=w.reduce((s,v)=>s+v,0);
  const top=Math.round(cs*100),rest=100-top,pc=w.map(v=>Math.floor(rest*v/sw));
  for(let j=0,left=rest-pc.reduce((s,v)=>s+v,0);left>0;j=(j+1)%pc.length,left--)pc[j]++;
  const out={};out[c]=top;wr.forEach((x,j)=>out[x]=pc[j]);
  live.forEach(x=>{const o=$$(".opt")[x];if(o&&!$(".pc",o)){const e=document.createElement("b");e.className="pc";e.textContent=out[x]+"%";o.appendChild(e)}});
  G.poll=out}
function ladPick(good,i,q){
  const k=G.i,top=k>=G.n-1,rb=$("#ret");if(rb)rb.disabled=true;
  G.res[k]=good?1:0;logAnswer(q,good);
  let title,note="",btn="Ver resultado";
  if(good){
    G.combo++;G.best=Math.max(G.best,G.combo);D.combo=Math.max(D.combo||0,G.combo);G.ok++;G.pts=LADV[k];Snd.play("ok");vib(30);
    title=`¡Correcto! <b>${LADV[k]} pts</b>`;
    if(top){G.how="top";note="🏔️ ¡Llegaste a la cima de la escalera!"}
    else{btn="Siguiente peldaño";if(k===4)note="🛡️ ¡Primer seguro! Aunque falles, te quedas con "+LADV[4]+" pts";else if(k===9)note="🛡️ ¡Segundo seguro! Ya tienes "+LADV[9]+" pts a salvo"}
  }else{
    G.combo=0;G.how="fall";G.pts=ladSafe(k);Snd.play("bad");vib([60,40,60]);
    title=i<0?"¡Se acabó el tiempo!":"Incorrecto";
    note=G.pts?"🛡️ Te quedas con "+G.pts+" pts (tu último seguro)":"Esta vez no quedan puntos a salvo. ¡Vuelve a subir!"}
  const sc=$("#sc");if(sc)sc.textContent="⭐ "+G.pts;
  showSheet({good,q,title,note,btn,btnCls:good?"green":"blue",next:()=>{if(good&&!top){G.i++;ask()}else endGame()}})}
function ladRetire(){
  if(!G||G.mode!=="lad"||G.done||G.over||G.i<1)return;
  Tm.pause();Tts.stop();
  const s=ladSafe(G.i);
  modal(`<h3>💰 ¿Retirarte ahora?</h3><p>Te llevas <b>${G.pts} puntos</b> y termina la partida. Si sigues y fallas, ${s?"te quedas con "+s+" (tu seguro)":"te quedas sin puntos"}.</p>`,
    [{t:"Seguir jugando",cls:"green"},{t:"Retirarme con "+G.pts,cls:"gold",fn:()=>{G.done=1;G.over=1;G.how="retire";endGame()}}],"col")}
const ladMsg=g=>g.how==="top"?"¡Llegaste a la cima! Eres un erudito de la fe.":g.how==="retire"?"Te retiraste a tiempo y te llevas tus puntos.":g.pts>=LADV[9]?"¡Casi llegas! El segundo seguro te dejó "+g.pts+" pts.":g.pts>=LADV[4]?"Te caíste, pero el primer seguro te dejó "+g.pts+" pts.":"Te caíste en los primeros peldaños. ¡Vuelve a subir!";

/* ---------- Reta a un amigo con un enlace (sin servidor) ----------
   Las 10 preguntas salen de un número («semilla») con el que se mezcla el banco: quien abre el enlace recibe las MISMAS 10, en el mismo orden.
   El enlace lleva la semilla, el nombre y el puntaje del retador, y la versión de las preguntas (NETV). Todo se valida antes de usarlo.
   Reto: 15 s por pregunta y sin comodines para los dos, así los puntos se pueden comparar. */
const retoQs=seed=>shuffle(QSN,rng((parseInt(seed,36)||1)^0x5bd1e995));
const retoSeed=()=>{let s;do{s=(Math.floor(Math.random()*1e9)+1e5).toString(36)}while(!/^[0-9a-z]{3,8}$/.test(s));return s};
const retoGet=seed=>(D.rts||[]).find(x=>x[0]===seed); /* retos que ya jugaste: [semilla, puntos, 1 si lo armaste tú] (los últimos 40) */
function retoSaved(seed,pts,own){if(!Array.isArray(D.rts))D.rts=[];if(!retoGet(seed))D.rts.push([seed,pts,own?1:0]);while(D.rts.length>40)D.rts.shift()}
function startReto(){const seed=retoSeed();startGame(retoQs(seed),"reto",{seed})}
function retoMenu(){ /* la primera vez se explica cómo funciona */
  Snd.play("click");if(D.rti){startReto();return}
  modal(`<h3>📨 Reta a un amigo</h3><p>Respondes 10 preguntas (15 segundos cada una, sin comodines). Al terminar te damos un <b>enlace</b>: se lo mandas a tu amigo por WhatsApp y él juega <b>las mismas 10 preguntas</b>. Gana quien saque más puntos.</p>`,
    [{t:"Cancelar",cls:"ghost"},{t:"¡Vamos!",cls:"gold",fn:()=>{D.rti=1;sv();startReto()}}])}
function retoLink(g){return`${APPURL}#reto=${g.seed}&de=${encodeURIComponent((D.name||"").trim()||"Un amigo")}&p=${g.pts}&a=${g.ok}&v=${NETV}`}
function retoShare(g){shareTxt(`⚔️ ¡Te reto en Trivia Bíblica! Respondí 10 preguntas y saqué ${g.pts} puntos (${g.ok}/10). ¿Puedes superarme?`,retoLink(g))}
function retoReply(g){const r=g.rival,w=g.pts>r.p,t=g.pts===r.p;
  return`⚔️ Acepté tu reto en Trivia Bíblica: yo ${g.pts} puntos (${g.ok}/10) y tú ${r.p} (${r.a}/10). ${w?"¡Te gané! 😄":t?"¡Empatamos! 🤝":"¡Ganaste tú! 👏"} ¿Revancha?\n${APPURL}`}
function retoOpen(p){ /* p: los datos del enlace (URLSearchParams); se limpian antes de mostrar nada */
  const seed=String(p.get("reto")||"").toLowerCase(),v=String(p.get("v")||"").slice(0,20);
  if(!/^[0-9a-z]{3,8}$/.test(seed)){toast("El enlace del reto no es válido");return}
  const nm=String(p.get("de")||"").replace(/[\u0000-\u001f<>]/g,"").trim().slice(0,14)||"Un amigo";
  const num=(k,max)=>{const n=parseInt(p.get(k),10);return Number.isFinite(n)?Math.max(0,Math.min(max,n)):0};
  const rival={n:nm,p:num("p",2000),a:num("a",10)};
  if(v!==NETV)return modal(`<h3>⚔️ Reto de otra versión</h3><p>El reto de <b>${esc(nm)}</b> se armó con otra versión de las preguntas${v?" ("+esc(v)+")":""} y esta app tiene la ${NETV}. Para jugarlo, los dos tienen que tener la app actualizada: cierra la app y ábrela dos veces. Después toca el enlace otra vez.</p>`,[{t:"Entendido",cls:"gold"}]);
  const done=retoGet(seed);
  if(done){const mine=done[1];
    return modal(`<h3>⚔️ Ya jugaste este reto</h3><p>${done[2]?`Este reto lo armaste tú: sacaste <b>${mine} puntos</b>. Mándaselo a un amigo desde la pantalla de resultado.`
      :`Sacaste <b>${mine} puntos</b> y ${mine>rival.p?"le ganaste a":mine===rival.p?"empataste con":"perdiste contra"} <b>${esc(nm)}</b> (${rival.p}). Cada reto se juega una sola vez; si quieres revancha, arma uno nuevo.`}</p>`,[{t:"Cerrar",cls:"ghost"},{t:"Nuevo reto",cls:"gold",fn:startReto}])}
  modal(`<h3>⚔️ ${esc(nm)} te retó</h3><p>Respondió las mismas 10 preguntas y sacó <b>${rival.p} puntos</b> (${rival.a}/10 correctas). ¿Puedes superarlo?</p><p class="sub" style="margin:0;text-align:left">15 segundos por pregunta y sin comodines.</p>`,
    [{t:"Ahora no",cls:"ghost"},{t:"¡Acepto!",cls:"gold",fn:()=>startGame(retoQs(seed),"reto",{seed,rival})}])}


/* ============================================================
   RULETA DE CORONAS
   Un solo motor para partida local y en línea: todo cambio de estado
   es un evento (s=giro, c=elige bloque, a=respuesta, n=continuar).
   En línea, cada jugador publica sus eventos y los demás los repiten.
   ============================================================ */
const PCOL=["#3e82f7","#e5484d","#2fbf7e","#9b5de5"];
const TMN=["🔵 Equipo azul","🔴 Equipo rojo"]; /* ruleta por equipos: cada equipo comparte sus coronas y sus jugadores se turnan */
let EV=[];
/* La ruleta son tres capas para que girar sea barato: una sombra fija, la rueda (que gira como capa propia, sin volver a dibujarse en cada cuadro)
   y el aro con las lamparitas, el centro y la flecha, fijo por encima (el aro es un anillo hueco para que se vea la rueda por dentro). */
function wheelSVG(){ /* rediseño: azul noche y dorado (se dibuja con la misma función que las ruletas de premios) */
  return jWheelSVG(BLK.map(b=>({e:b.e,lb:b.s,c:b.c})),{label:"Ruleta con los seis bloques de la Biblia"})}
function spinWheel(idx,done){
  const g=$("#whl"),ptr=$("#ptr"),box=$(".wheelbox");let fin=0;
  const dur=REDUCED?700:3400,th=360*5-(idx*60+30+(Math.random()-.5)*34),T0=performance.now();let lastK=0,pn=0,nf=0,slow=0;
  const put=a=>{g.style.transform="rotate("+a.toFixed(2)+"deg)"};
  const end=()=>{if(fin)return;fin=1;if(g){put(th);g.style.willChange=""}if(box)box.classList.remove("spinning");
    /* si la ruleta fue a tirones (más de 4 de cada 10 cuadros tardaron más de 25 ms, o sea que se saltaron al menos uno), el celular es lento: en automático se prende el Modo fluido */
    if(!REDUCED&&!LITE&&D.set.lite===0&&nf>=25&&slow/nf>.4){D.set.liteA=1;sv();applyLite();if(!D.set.liteT){D.set.liteT=1;sv();toast("Se activaron los efectos livianos para que la app vaya más suave en este celular. Lo cambias en Configuración.",{ms:6000})}}
    done()};
  if(!g){end();return}
  if(box)box.classList.add("spinning");
  g.style.willChange="transform";
  (function f(now){const p=Math.min(1,(now-T0)/dur),a=th*(1-Math.pow(1-p,4));put(a);
    if(pn&&now-pn<500){nf++;if(now-pn>25)slow++}pn=now;
    const k=Math.floor(a/60);if(k!==lastK){lastK=k;if(!REDUCED){Snd.play("tick");if(ptr){ptr.setAttribute("transform","rotate(-16 0 -127)");setTimeout(()=>ptr.removeAttribute("transform"),70)}}}
    if(p<1&&!fin)requestAnimationFrame(f);else end()})(T0);
  setTimeout(end,dur+300)}

const crownsHTML=(n,w)=>"👑".repeat(n)+(w>n?`<span class="off">${"👑".repeat(w-n)}</span>`:"");
const rBar=()=>`<div class="gtop"><button class="ibtn" id="ex" aria-label="Salir de la partida">✕</button><div class="ttl">🎡 Ruleta de coronas</div>${R.on?rxBtn()+chBtn():'<span style="width:2.75rem"></span>'}</div>`;
/* foto de cada jugador: en línea se busca entre los de la sala; en local viene con el jugador */
const picOf=(p,i)=>R.on?(i===R.mi?D.pic:peerPic(p.n)):(p.pic||"");
const boardP=()=>`<div class="board">${R.ps.map((p,i)=>{const pc=picOf(p,i);return`<div class="pl${i===R.t?" on":""}"><span class="${avCls(pc)}"${okPic(pc)?"":` style="background:${PCOL[i%4]}"`}>${avIn(p.n,pc)}</span><b>${esc(p.n)}${p.bot?" 🤖":""}${R.on&&i===R.mi?" (tú)":""}</b><span class="cr" aria-label="${p.cr} de ${R.win} coronas">${crownsHTML(p.cr,R.win)}</span></div>`}).join("")}</div>`;
const boardT=()=>`<div class="board teams">${R.TM.map((t,ti)=>{const on=R.ps[R.t]&&R.ps[R.t].tm===ti;return`<div class="tmb${on?" on":""}" style="--pc:${PCOL[ti]}"><b>${TMN[ti]}</b><span class="cr" aria-label="${t.cr} de ${R.win} coronas">${crownsHTML(t.cr,R.win)}</span><div class="mems">${t.mem.map(k=>{const p=R.ps[k],pc=picOf(p,k);return`<span class="${avCls(pc)}${k===R.t?" cur":""}"${okPic(pc)?"":` style="background:${PCOL[ti]}"`} title="${esc(p.n)}">${avIn(p.n,pc)}</span>`}).join("")}</div></div>`}).join("")}</div>`;
const board=()=>R.TM?boardT():boardP();
/* equipos: cada uno con los índices de sus jugadores y un turno rotativo; empieza el equipo azul */
function tmInit(){R.TM=[0,1].map(ti=>({cr:0,ptr:0,mem:R.ps.map((p,k)=>p.tm===ti?k:-1).filter(k=>k>=0)}));R.t=R.TM[0].mem[0];R.TM[0].ptr=1}
const nextT=()=>{if(!R.TM)return(R.t+1)%R.ps.length;const T=R.TM[(R.ps[R.t].tm+1)%2],k=T.mem[T.ptr%T.mem.length];T.ptr++;return k};
const pips=()=>`<div class="pips" aria-label="Racha ${R.row} de 3">${[0,1,2].map(i=>`<i class="${i<R.row?"on":""}"></i>`).join("")}<span style="margin-left:.4rem">${R.row>=3?"¡Desafío de corona!":"3 seguidas = desafío de corona"}</span></div>`;
const legend=()=>`<div class="legend">${BLK.map(b=>`<span style="--cc:${b.c}"><i></i>${b.e} ${b.s}</span>`).join("")}</div>`;
const humanTurn=()=>R.on?R.t===R.mi:!R.ps[R.t].bot;

function rSetup(){
  pushView();let mode="bot",win=3,n=2,per=2;const names=[D.name||"","","","","","","",""];
  view(`<h1 class="h1"><span class="em">🎡</span> Ruleta de coronas</h1><p class="sub">Gira la ruleta y responde. Con 3 aciertos seguidos juegas un desafío de corona. ¡Un error pasa el turno!</p>
  <div class="card"><label class="lbl" style="margin-top:0">¿Cómo quieres jugar?</label><div class="seg" id="rm"><button data-v="bot">🤖 Compu</button><button data-v="amigos">👥 Amigos</button><button data-v="equipos">🧩 Equipos</button></div>
  <div id="rin"></div><label class="lbl">Coronas para ganar</label><div class="seg" id="rw"><button data-v="2">2</button><button data-v="3">3</button><button data-v="4">4</button></div></div>
  <div style="margin-top:1rem"><button class="btn gold" id="gs">Empezar</button><button class="btn ghost" id="bk">Volver</button></div>`,"setup");
  const keep=()=>$$("#rin input").forEach(e=>names[+e.dataset.i]=e.value);
  const inp=(i,lb,ph)=>`<label class="lbl" for="p${i}">${lb}</label><input id="p${i}" data-i="${i}" maxlength="14" placeholder="${ph}" value="${esc(names[i])}" autocomplete="off">`;
  const draw=()=>{
    $$("#rm button").forEach(b=>b.classList.toggle("on",b.dataset.v===mode));$$("#rw button").forEach(b=>b.classList.toggle("on",+b.dataset.v===win));
    let h;
    if(mode==="bot")h=inp(0,"Tu nombre","Tu nombre")+'<p class="note">Jugarás contra un rival simulado 🤖.</p>';
    else if(mode==="amigos")h=Array.from({length:n},(_,i)=>inp(i,"Jugador "+(i+1),"Nombre del jugador "+(i+1))).join("")
      +`<div class="two" style="margin-top:.9rem"><button class="btn ghost sm" id="addp" ${n>=4?"disabled":""}>＋ Jugador</button><button class="btn ghost sm" id="delp" ${n<=2?"disabled":""}>－ Quitar</button></div>`;
    else h=`<label class="lbl">Jugadores por equipo</label><div class="seg" id="rp"><button data-v="2">2</button><button data-v="3">3</button></div>`
      +[0,1].map(ti=>`<h2 class="h2"><span>${TMN[ti]}</span></h2>`+Array.from({length:per},(_,k)=>inp(ti*3+k,"Jugador "+(k+1),"Nombre del jugador "+(k+1))).join("")).join("")
      +'<p class="note">Los dos equipos comparten sus coronas y sus jugadores se turnan. Gana el primer equipo que las reúna.</p>';
    $("#rin").innerHTML=h;
    const a=$("#addp"),d=$("#delp");if(a)a.onclick=()=>{keep();n++;draw()};if(d)d.onclick=()=>{keep();n--;draw()};
    $$("#rp button").forEach(b=>{b.classList.toggle("on",+b.dataset.v===per);b.onclick=()=>{keep();per=+b.dataset.v;Snd.play("click");draw()}})};
  $$("#rm button").forEach(b=>b.onclick=()=>{keep();mode=b.dataset.v;Snd.play("click");draw()});
  $$("#rw button").forEach(b=>b.onclick=()=>{keep();win=+b.dataset.v;Snd.play("click");draw()});
  draw();$("#bk").onclick=goHome;
  $("#gs").onclick=()=>{keep();let ps;
    if(mode==="bot"){const me=(names[0]||"").trim()||"Jugador";D.name=(names[0]||"").trim()||D.name;sv();let bn=BOTS[Math.random()*BOTS.length|0];if(bn===me)bn=BOTS[(BOTS.indexOf(bn)+1)%BOTS.length];ps=[{n:me,pic:D.pic},{n:bn,bot:true}]}
    else if(mode==="amigos"){const seen={};ps=names.slice(0,n).map((x,i)=>{let v=(x||"").trim()||"Jugador "+(i+1);if(seen[v.toLowerCase()])v+=" "+(i+1);seen[v.toLowerCase()]=1;return{n:v,pic:i===0?D.pic:""}});if((names[0]||"").trim()){D.name=names[0].trim();sv()}}
    else{const seen={};ps=[];[0,1].forEach(ti=>{for(let k=0;k<per;k++){const num=ti*per+k+1;let v=(names[ti*3+k]||"").trim()||"Jugador "+num;if(seen[v.toLowerCase()])v+=" "+num;seen[v.toLowerCase()]=1;ps.push({n:v,tm:ti,pic:ti===0&&k===0?D.pic:""})}});if((names[0]||"").trim()){D.name=names[0].trim();sv()}}
    ruleta(ps,win,false,undefined,0,mode==="equipos")}}
function ruleta(ps,win,on,seed,mi,teams){
  EV=[];R={on:!!on,ps:ps.map(p=>({n:p.n,cr:0,k:0,bot:!!p.bot,pic:p.pic||"",tm:teams?(p.tm?1:0):undefined})),t:0,row:0,used:new Set(),win:win||3,rg:on?rng(seed):Math.random,mi:mi||0,me:on?mi:0,phase:"turn",q:null};
  if(teams)tmInit();
  wake(true);pushView();rTurn("¡Comienza la partida!")}
function emit(e){if(!R)return;if(R.on){EV.push(e);R.ps[R.mi].k++;if(RM)RM.presence({ev:EV.slice()})}rApply(e)}
function pickQ(b,min){const all=(R.on?QSN:QS).filter(q=>q.b===b&&q.l>=min);let p=all.filter(q=>!R.used.has(q.q));if(!p.length){all.forEach(q=>R.used.delete(q.q));p=all}const q=p[Math.floor(R.rg()*p.length)];R.used.add(q.q);return q}
function rMake(i,cr){const q=pickQ(i,cr?1:0);return{q,o:optsOf(q,R.rg),i,cr}}
function botPick(){const q=R.q.q,o=R.q.o,ci=o.indexOf(q.a);if(Math.random()<[.85,.7,.5][q.l])return ci;const w=o.map((_,i)=>i).filter(i=>i!==ci);return w[Math.floor(Math.random()*w.length)]}
function rApply(e){
  if(!R)return;const k=e[0],v=e[1];
  if(k==="s"){if(R.phase!=="turn")return;R.q=rMake(v,false);R.phase="spin";const sp=$("#sp");if(sp)sp.disabled=true;
    spinWheel(v,()=>{if(!R||R.phase!=="spin")return;const b=BLK[v],sl=$("#slot");if(sl)sl.innerHTML=`<div class="catpill" style="${catStyle(b)}">${b.e} ${b.n}</div>`;Snd.play("click");
      setTimeout(()=>{if(R&&R.phase==="spin")rShowQ()},1100)})}
  else if(k==="c"){if(R.phase!=="crown")return;R.q=rMake(v,true);rShowQ()}
  else if(k==="a"){if(!R.q||(R.phase!=="ask"&&R.phase!=="spin"))return;rFin(v)}
  else if(k==="n"){if(R.phase!=="fin")return;rNext()}}
function rTurn(msg){
  R.phase="turn";R.q=null;clearTimeout(R.bt);Tm.stop();const p=R.ps[R.t],mine=humanTurn();
  view(`${rBar()}${board()}<p class="turn">${msg}<br><b>Turno de ${esc(p.n)}${R.on&&R.t===R.mi?" (tú)":""}</b>${R.TM?` · ${TMN[p.tm]}`:""}</p>${pips()}<div class="wheelbox">${wheelSVG()}</div>
  <div id="slot" aria-live="polite">${mine?'<button class="btn gold" id="sp">¡Girar!</button>':`<p class="sub" style="margin:.2rem 0">${p.bot?esc(p.n)+" está girando…":"Esperando a que "+esc(p.n)+" gire…"}</p>`}</div>${legend()}`,"play");
  jEsc(5);
  $("#ex").onclick=confirmExit;
  if(mine)$("#sp").onclick=()=>{Snd.play("click");emit(["s",Math.floor(Math.random()*6)])};
  else if(p.bot)R.bt=setTimeout(()=>{if(R&&R.phase==="turn")emit(["s",Math.floor(Math.random()*6)])},1000)}
function rCrown(){
  R.phase="crown";clearTimeout(R.bt);const p=R.ps[R.t],mine=humanTurn();
  view(`${rBar()}${board()}<h2 class="h1" style="margin-top:.9rem"><span class="em">👑</span> ¡Desafío de corona!</h2><p class="sub">${esc(p.n)}, elige el bloque${mine?":":"…"}</p>
  <div class="cats">${BLK.map((b,i)=>`<button class="cat" data-i="${i}" style="${catStyle(b)}" ${mine?"":"disabled"}><i>${b.e}</i>${b.n}</button>`).join("")}</div>`,"play");
  jEsc(5);
  $("#ex").onclick=confirmExit;
  if(mine)$$(".cat").forEach(b=>b.onclick=()=>{Snd.play("click");emit(["c",+b.dataset.i])});
  else if(p.bot)R.bt=setTimeout(()=>{if(R&&R.phase==="crown")emit(["c",Math.floor(Math.random()*6)])},1400)}
function rQView(){
  const{q,o,i,cr}=R.q,b=BLK[i],p=R.ps[R.t],mine=humanTurn(),tl=R.on?15:D.set.time;
  const ring=tl&&mine?`<div class="ring" id="ring" aria-hidden="true"><svg viewBox="0 0 40 40"><circle class="tr" cx="20" cy="20" r="16"/><circle class="pg" id="pg" cx="20" cy="20" r="16"/></svg><b id="rn">${tl}</b></div>`:"";
  view(`${rBar()}<div class="qcard" style="${catStyle(b)}"><div class="qhead"><div><span class="qn">${esc(p.n)}${R.TM?" · "+TMN[p.tm]:""}${cr?" · 👑 Desafío de corona":""}</span>${b.e} ${b.n}</div><div class="qrt">${Tts.ok?'<button type="button" class="spk" id="spk" aria-label="Escuchar la pregunta">🔊</button>':""}${ring}</div></div><p class="q">${q.q}</p></div>
  <div class="opts" style="margin-top:1rem" role="group" aria-label="Respuestas">${o.map((x,j)=>`<button class="opt" data-i="${j}" ${mine?"":"disabled"}><span class="ltr">${"ABCD"[j]}</span><span>${x}</span></button>`).join("")}</div>
  ${mine?"":`<p class="sub" style="margin-top:.9rem">${p.bot?esc(p.n)+" está pensando…":esc(p.n)+" está respondiendo…"}</p>`}`,"play");
  jEsc(i);
  $("#ex").onclick=confirmExit;
  const sp=$("#spk");if(sp)sp.onclick=()=>Tts.toggle(ttsQuestion(q,o),sp)}
function rShowQ(){
  R.phase="ask";rQView();const p=R.ps[R.t],mine=humanTurn(),tl=R.on?15:D.set.time;lastSec=0;
  if(mine){$$(".opt").forEach(x=>x.onclick=()=>{Tm.stop();Tts.stop();emit(["a",+x.dataset.i])});if(tl)Tm.start(tl,ringTick,()=>emit(["a",-1]))
    if(D.set.tts)setTimeout(()=>{if(R&&R.phase==="ask"&&R.q&&$(".opt"))Tts.say(ttsQuestion(R.q.q,R.q.o),$("#spk"))},300)}
  else if(p.bot)R.bt=setTimeout(()=>{if(R&&R.phase==="ask")emit(["a",botPick()])},2200)}
function rFin(j){
  if(!$(".opt"))rQView();
  R.phase="fin";Tm.stop();Tts.stop();clearTimeout(R.bt);
  const{q,o,cr}=R.q,p=R.ps[R.t],ok=j>=0&&o[j]===q.a,nm=esc(p.n),isMe=R.t===R.me,other=p.bot||(R.on&&!isMe);
  R.ok=ok;let msg;
  if(ok){if(cr){p.cr++;if(R.TM)R.TM[p.tm].cr++;R.row=0;msg=R.TM?`👑 ¡Corona para el ${TMN[p.tm]}!`:`👑 ¡Corona para ${nm}!`;if(isMe)D.crowns++;const cb=R.q.i,cn=R.TM?TMN[p.tm]:p.n;setTimeout(()=>jCrownFx(cn,cb),350)}else{R.row++;msg=other?nm+" acertó":"¡Correcto!"}}
  else{R.row=0;msg=j<0?"¡Se acabó el tiempo!":other?nm+" falló":"Incorrecto"}
  if(isMe){logAnswer(q,ok);sv()}
  $$(".opt").forEach((x,k)=>{x.disabled=true;if(o[k]===q.a)x.classList.add("ok");else if(k===j)x.classList.add("bad");else x.classList.add("dim")});
  if(ok&&cr){Snd.play("crown");confetti(60)}else Snd.play(ok?"ok":"bad");if(isMe)vib(ok?30:[60,40,60]);
  const can=R.on?R.t===R.mi:true;
  showSheet({good:ok,q,title:msg,btn:can?"Continuar":null,btnCls:ok?"green":"blue",wait:`Esperando a que ${nm} continúe…`,next:()=>emit(["n"])})}
function rNext(){
  const p=R.ps[R.t],ok=R.ok,cr=R.q&&R.q.cr;R.q=null;
  if(R.TM?R.TM[p.tm].cr>=R.win:p.cr>=R.win)return rEnd(R.TM?R.TM[p.tm]:p);
  if(ok&&cr)return rTurn("¡Sigue el turno!");
  if(ok&&R.row>=3)return rCrown();
  if(ok)return rTurn("¡Sigue tu turno!");
  R.t=nextT();R.row=0;rTurn("Cambio de turno")}
function rEnd(w){ /* w: el jugador ganador o, por equipos, el equipo ganador */
  R.phase="end";clearTimeout(R.bt);const T=!!R.TM,wi=T?R.TM.indexOf(w):-1,won=T?R.ps[R.me].tm===wi:w===R.ps[R.me];
  D.games++;if(won)D.wins++;if(R.on)D.online++;const nm=checkMedals();sv();
  const rows=T?R.TM.map((t,ti)=>`<div class="${ti===wi?"me":""}"><span>${TMN[ti]}<small style="display:block;color:var(--mut);font-weight:600">${t.mem.map(k=>esc(R.ps[k].n)).join(", ")}</small></span><span>${"👑".repeat(t.cr)||"—"}</span></div>`).join("")
    :R.ps.map((q,i)=>`<div class="${q===w?"me":""}"><span><i class="mav" style="--avc:${avc(q.n)}">${avIn(q.n,picOf(q,i))}</i>${esc(q.n)}${q.bot?" 🤖":""}</span><span>${"👑".repeat(q.cr)||"—"}</span></div>`).join("");
  view(`<div class="res"><div class="tro"><div class="trophy">${laurelArt()}🏆</div></div><h1 class="h1" style="font-size:1.9rem">¡${T?TMN[wi]:esc(w.n)} ganó!</h1><p class="sub">${won?"¡Felicidades, buen trabajo!":"¡Buena partida!"}</p>
  <div class="card rank">${rows}</div>
  <div class="chips">${nm.map(m=>`<span class="chip new">${m.e} ${m.t}</span>`).join("")}</div></div>
  <button class="btn gold" id="ag">${R.on?"Volver a la sala":"Revancha"}</button>${R.on&&RM?chRes():""}<button class="btn ghost" id="hm">Inicio</button>`,"result");
  if(won){confetti();Snd.play("win")}else Snd.play("lose");
  $("#ag").onclick=()=>{if(R.on)lobby();else{R.ps.forEach(q=>q.cr=0);if(R.TM)tmInit();else R.t=0;R.row=0;rTurn("¡Revancha!")}};
  $("#hm").onclick=goHome}
/* un jugador desconectado en su turno se saca de la partida (todos lo detectan igual) */
function dropPlayer(i){
  const p=R.ps[i],nm=esc(p.n);clearTimeout(R.bt);Tm.stop();R.ps.splice(i,1);if(R.mi>i)R.mi--;if(R.me>i)R.me--;
  if(R.TM){ /* se reacomodan los equipos; si uno se queda sin jugadores, gana el otro */
    R.TM=R.TM.map((t,ti)=>({cr:t.cr,ptr:t.ptr,mem:R.ps.map((q,k)=>q.tm===ti?k:-1).filter(k=>k>=0)}));
    const e=R.TM.findIndex(t=>!t.mem.length);if(e>=0)return rEnd(R.TM[1-e]);
    const T=R.TM[(p.tm+1)%2];R.t=T.mem[T.ptr%T.mem.length];T.ptr++;R.row=0;R.q=null;return rTurn(`${nm} salió de la partida`)}
  if(R.ps.length<2)return rEnd(R.ps[0]);
  R.t=i%R.ps.length;R.row=0;R.q=null;rTurn(`${nm} salió de la partida`)}
function rSync(){
  if(!R||!R.on||VIEW!=="play")return;
  for(let z=0;z<80;z++){
    if(!R||R.phase==="end"||R.t===R.mi)return;
    const p=R.ps[R.t],pe=RM.all().find(x=>x.presence.name===p.n),ev=(pe&&pe.presence.ev)||[];
    if(p.k<ev.length){rApply(ev[p.k++]);continue}
    if(!pe||pe.gone)dropPlayer(R.t);
    return}}

/* ============================================================
   EN LÍNEA: Firebase Realtime Database (REST + SSE) y salas
   ============================================================ */
const FBURL=window.__TB_FB||"https://trivia-biblica-ea536-default-rtdb.firebaseio.com",FBNS=window.__TB_NS?"ns="+window.__TB_NS:""; /* __TB_…: solo para las pruebas con el simulador */
/* Sesión anónima: cada celular tiene su propia identidad en Firebase, sin cuenta ni datos personales, y las reglas (firebase-reglas.json) solo lo dejan
   modificar lo suyo. La clave web no es secreta: solo dice qué proyecto es. Si el ingreso anónimo falla, se sigue sin sesión (lo que pase depende de las reglas). */
const FBA={K:"AIzaSyDhOI75pmfzFVVPF_zwJlb24ROepRdBIAI",LS:"tb_fbauth",uid:"",tok:"",exp:0,rt:"",no:0,p:null,
  url(k){return(window.__TB_AUTH||"https://")+(k==="t"?"securetoken.googleapis.com/v1/token":"identitytoolkit.googleapis.com/v1/accounts:signUp")+"?key="+this.K},
  async post(k,type,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
    try{const r=await fetch(this.url(k),{method:"POST",headers:{"Content-Type":type},body,signal:c.signal});return{s:r.status,j:await r.json().catch(()=>({}))}}finally{clearTimeout(t)}},
  set(uid,tok,rt,sec){this.uid=uid;this.tok=tok;this.rt=rt;this.exp=Date.now()+(+sec||3600)*1000;try{localStorage.setItem(this.LS,JSON.stringify({uid,rt}))}catch(e){}},
  async go(){
    if(!this.rt){try{const o=JSON.parse(localStorage.getItem(this.LS)||"null");if(o&&typeof o.rt==="string"&&typeof o.uid==="string"){this.rt=o.rt;this.uid=o.uid}}catch(e){}}
    if(this.rt){
      const a=await this.post("t","application/x-www-form-urlencoded","grant_type=refresh_token&refresh_token="+encodeURIComponent(this.rt));
      if(a.s===200&&a.j.id_token){this.set(a.j.user_id,a.j.id_token,a.j.refresh_token,a.j.expires_in);return}
      if(!/TOKEN_EXPIRED|USER_NOT_FOUND|USER_DISABLED|INVALID_REFRESH_TOKEN/.test(JSON.stringify(a.j)))throw new Error("fba"); /* falla pasajera: se conserva la identidad */
      this.rt=this.uid=this.tok=""}
    const b=await this.post("s","application/json",'{"returnSecureToken":true}');
    if(b.s===200&&b.j.idToken)this.set(b.j.localId,b.j.idToken,b.j.refreshToken,b.j.expiresIn);else throw new Error("fba")},
  /* deja lista la sesión (la renueva 5 minutos antes de que venza); nunca falla: si no se puede, espera un rato antes de volver a intentar */
  ready(){
    if(this.tok&&Date.now()<this.exp-3e5)return Promise.resolve();
    if(Date.now()<this.no)return Promise.resolve();
    return this.p||(this.p=this.go().catch(()=>{this.no=Date.now()+20000;if(Date.now()>=this.exp)this.tok=""}).then(()=>{this.p=null}))}};
const fbq=u=>{const q=[FBNS,FBA.tok?"auth="+FBA.tok:""].filter(Boolean).join("&");return q?u+"?"+q:u};
async function fbf(u,o){await FBA.ready();return fetch(fbq(u),o)}
const STALE=window.__TB_STALE||60000,GONE=window.__TB_GONE||25000;
const FB={async join(name){
  await FBA.ready();
  const id=(FBA.tok?FBA.uid+"-":"")+Math.random().toString(36).slice(2,10),url=FBURL+"/rooms/"+name,SV={".sv":"timestamp"};
  /* las fotos viven en una "sala hermana" (…-av) para que NO se descarguen en cada actualización de la sala */
  const avUrl=url+"-av";let avSent=0;
  let pr={},data={},cbs=[],q=Promise.resolve(),busy=0,again=0,dead=0,es=null,t1=0,t2=0,ok=true;
  const put=d=>{q=q.then(()=>dead?0:fbf(url+"/"+id+".json",{method:"PATCH",body:JSON.stringify(d)}).then(r=>{ok=r.ok}).catch(()=>{ok=false}));return q};
  const fire=()=>cbs.forEach(f=>{try{f()}catch(e){console.error(e)}});
  const pull=async()=>{if(dead)return;if(busy){again=1;return}busy=1;try{const r=await fbf(url+".json");if(r.ok){data=(await r.json())||{};ok=true;fire()}else ok=false}catch(e){ok=false}busy=0;if(again&&!dead){again=0;pull()}};
  const r0=await fbf(url+".json");if(!r0.ok)throw new Error("fb");data=(await r0.json())||{};
  await put({t:SV});if(!ok){dead=1;throw new Error("fb")}await pull();
  /* avisos al instante; la sesión dura una hora: cuando vence, se vuelve a conectar con la nueva (mientras tanto sigue la consulta cada 4 s) */
  const listen=async()=>{await FBA.ready();if(dead)return;try{const s=es=new EventSource(fbq(url+".json")),re=()=>{if(es!==s)return;s.close();es=null;setTimeout(()=>{if(!dead&&!es)listen()},3000)};
    s.addEventListener("put",pull);s.addEventListener("patch",pull);s.addEventListener("auth_revoked",re);s.addEventListener("cancel",re);s.onerror=()=>{if(s.readyState===2)re()}}catch(e){}};
  listen();
  t1=setInterval(pull,4000);t2=setInterval(()=>put(Object.assign({},pr,{t:SV})),8000);
  const all=()=>{const mx=Math.max(0,...Object.values(data).map(v=>v&&v.t||0));
    return Object.entries(data).filter(([k,v])=>v&&typeof v==="object").map(([k,v])=>({id:k,kind:"viewer",isMe:k===id,presence:k===id?pr:v,stale:mx-(v.t||0)>STALE,gone:k!==id&&mx-(v.t||0)>GONE}))};
  return{name,id,all,ok:()=>ok,
    onPeers:f=>{cbs.push(f)},
    presence:d=>{if(dead)return;Object.assign(pr,d);for(const k in pr)if(pr[k]===null)delete pr[k];put(Object.assign({},d,{t:SV}));setTimeout(fire,0)},
    peers:()=>all().filter(p=>p.isMe||!p.stale),
    /* sube mi foto chiquita una sola vez y avisa a los demás con una huella (ap) para que la bajen */
    setAvatar:u=>{const h=hh(u);avSent=1;q=q.then(()=>dead?0:fbf(avUrl+"/"+id+".json",{method:"PUT",body:JSON.stringify(u)}).then(r=>{if(!r.ok||dead)return;pr.ap=h;return fbf(url+"/"+id+".json",{method:"PATCH",body:JSON.stringify({ap:h,t:SV})}).then(()=>{setTimeout(fire,0)})}).catch(()=>{}));return q},
    getAvatar:async pid=>{const r=await fbf(avUrl+"/"+pid+".json");return r.ok?await r.json():null},
    leaveNow(){try{fetch(fbq(url+"/"+id+".json"),{method:"DELETE",keepalive:true}).catch(()=>{});if(avSent)fetch(fbq(avUrl+"/"+id+".json"),{method:"DELETE",keepalive:true}).catch(()=>{})}catch(e){}},
    leave(){if(dead)return;dead=1;clearInterval(t1);clearInterval(t2);try{es&&es.close()}catch(e){}cbs=[];q=q.then(()=>fbf(url+"/"+id+".json",{method:"DELETE"})).then(()=>avSent?fbf(avUrl+"/"+id+".json",{method:"DELETE"}):0).catch(()=>{})}}
}};
let ME="",CUR=null,MODE="q",seen=0,lobbyHTML="";
/* entrar a una sala (o crearla). Lo usan el formulario de «Con amigos», las invitaciones de un toque y «crear sala y invitar».
   o = {nm, cd, pw, host, view (pantalla en la que debe seguir la persona mientras se conecta), msg(texto), lock(bool), nf (texto si la sala no existe)} → true si entró */
async function roomEnter(o){
  const{nm,cd,pw,host}=o,msg=o.msg||(()=>{}),lock=o.lock||(()=>{});
  D.name=nm;sv();ME=nm;CUR={cd,pw};msg("Conectando…");lock(true);
  let room;try{room=await FB.join("trivia-"+cd+"-"+hh(pw))}catch(e){msg("No se pudo conectar. Revisa tu internet e inténtalo otra vez.");lock(false);return false}
  if(VIEW!==(o.view||"menu")){try{room.leave()}catch(e){}return false}
  RM=room;{const g0=RM.all().map(p=>p.presence.go).find(x=>x&&x.s);if(g0)seen=g0.s}
  chReset();
  RM.presence({name:nm,v:NETV,k:1,av:APPV, /* k:1 = esta app tiene la Carrera en línea */fc:frEnsure(),score:0,i:0,done:0,rd:0,rs:"",go:null,ev:[],host:host?{m:MODE}:null});
  if(okPic(D.picS,12000))RM.setAvatar(D.picS);
  EV=[];lobbyHTML="";wake(true);RM.onPeers(upd);VIEW="lobby";renderLobby();frBeat();
  if(!host)setTimeout(()=>{if(VIEW==="lobby"&&RM===room&&!RM.peers().some(p=>p.presence.host)){try{RM.leave()}catch(e){}RM=null;chReset();lobby();setTimeout(()=>{const m=$("#msg");if(m)m.textContent=o.nf||"Sala no encontrada o contraseña incorrecta."},60)}},3500);
  return true}
function lobby(inv){
  pushView();
  if(RM){EV=[];lobbyHTML="";RM.presence({score:0,i:0,done:0,rd:0,rs:"",go:null,ev:[]});VIEW="lobby";renderLobby();return}
  const nF=D.fr.length,nA=Object.keys(REQS).length+Object.keys(INVS).length;
  view(`<h1 class="h1"><span class="em">🌍</span> Con amigos</h1><p class="sub">Crea una sala con contraseña o únete a la de tu amigo con los mismos datos.</p>
  <div class="tiles" style="margin:0 0 .9rem"><button type="button" class="tile wide" id="fri" style="--tc:#127850"><span class="ic" style="--tc:#127850">${ico("users")}</span><span><b>Mis amigos</b><small>${nF?nF+" amigo"+(nF>1?"s":"")+(nA?" · 🔔 "+nA+" aviso"+(nA>1?"s":""):""):"Agrégalos e invítalos con un toque"}</small></span></button></div>
  <div class="card"><label class="lbl" for="nm" style="margin-top:0">Tu nombre</label><input id="nm" maxlength="14" placeholder="Tu nombre" value="${esc(D.name||"")}" autocomplete="nickname">
  <label class="lbl" for="cd">Nombre de la sala</label><input id="cd" maxlength="20" placeholder="ej. iglesia1" value="${esc((inv&&inv.sala)||"")}" autocapitalize="none" autocomplete="off">
  <label class="lbl" for="pw">Contraseña</label><input id="pw" maxlength="20" placeholder="Contraseña de la sala" value="${esc((inv&&inv.clave)||"")}" autocomplete="off">
  <label class="lbl">Modo de juego (al crear la sala)</label><div class="seg s4" id="md"><button data-m="q">❓ Preguntas</button><button data-m="r">🎡 Ruleta</button><button data-m="t">🧩 Equipos</button><button data-m="w">🏆 Torneo</button><button data-m="k">🏃 Carrera</button></div><p class="sub mdd" id="mdd" aria-live="polite"></p></div>
  <div style="margin-top:1rem"><button class="btn gold" id="cr">Crear sala</button><button class="btn" id="jn">Unirme a una sala</button><button class="btn ghost" id="bk">Volver</button></div><p class="sub" id="msg" role="status" style="margin-top:.8rem"></p>`,"menu");
  const MDD={q:"Todos responden las mismas 10 preguntas y gana quien suma más puntos.",r:"Gira la ruleta por turnos: gana quien junta 3 coronas primero.",t:"Dos equipos juegan la ruleta por turnos.",w:"3 rondas con las mismas preguntas para todos: Fácil, Intermedia y Final (¡la final vale doble!). Al terminar, el podio.",k:"Carrera contra el tiempo: 75 segundos, dos opciones por pregunta y todos ven a los demás en la pista. Gana quien suma más puntos."};
  const pm=()=>{$$("#md button").forEach(b=>b.classList.toggle("on",b.dataset.m===MODE));const d=$("#mdd");if(d)d.textContent=MDD[MODE]||""};pm();
  $$("#md button").forEach(b=>b.onclick=()=>{MODE=b.dataset.m;Snd.play("click");pm()});
  $("#bk").onclick=goHome;$("#fri").onclick=()=>{Snd.play("click");amigos()};
  const msg=t=>{const m=$("#msg");if(m)m.textContent=t},lock=v=>{["cr","jn"].forEach(i=>{const e=$("#"+i);if(e)e.disabled=v})};
  const enter=async(host,nf)=>{
    const nm=$("#nm").value.trim().slice(0,14)||"Amigo",cd=$("#cd").value.trim().toLowerCase().replace(/[^a-z0-9]/g,""),pw=$("#pw").value;
    if(!cd||!pw){msg("Escribe el nombre de la sala y la contraseña.");return}
    await roomEnter({nm,cd,pw,host,view:"menu",msg,lock,nf})};
  $("#cr").onclick=()=>enter(true);$("#jn").onclick=()=>enter(false);
  if(inv&&inv.auto&&inv.sala&&inv.clave)enter(false,"Esa sala ya no está abierta. Pídele a tu amigo que te vuelva a invitar.")} /* invitación de un toque: entra sola */
function renderLobby(){
  if(!RM||VIEW!=="lobby")return;
  const ps=RM.peers().filter(p=>p.isMe||!p.gone),h=ps.find(p=>p.presence.host),mo=h?h.presence.host.m:MODE,me=ps.find(p=>p.isMe);
  LMODE=mo;
  if(me&&ps.some(p=>!p.isMe&&p.presence.name===me.presence.name)){ME=ME.replace(/\d+$/,"")+Math.floor(Math.random()*90+10);RM.presence({name:ME})}
  if(!h&&me&&ps.length>=2&&ps.map(p=>p.id).sort()[0]===me.id)RM.presence({host:{m:MODE}});
  const T=mo==="t",tmv=p=>p.presence.tm?1:0;
  if(T&&me&&me.presence.tm===undefined){const c=[0,1].map(t=>ps.filter(p=>!p.isMe&&p.presence.tm===t).length);RM.presence({tm:c[0]<=c[1]?0:1})} /* cada uno entra al equipo con menos gente */
  const teamsOk=!T||(ps.some(p=>tmv(p)===0)&&ps.some(p=>tmv(p)===1));
  const frs=new Set(D.fr.map(f=>f.i));
  const fbtn=p=>{const c=p.presence.fc,nm=p.presence.name||"Amigo";if(p.isMe||p.gone||!fcOk(c)||c===D.fid)return"";
    return frs.has(c)?`<span class="isf" role="img" aria-label="${esc(nm)} es tu amigo" title="Es tu amigo">⭐</span>`:`<button type="button" class="addf" data-c="${c}" data-n="${esc(nm)}" aria-label="Agregar a ${esc(nm)} como amigo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5.5v13M5.5 12h13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>`};
  const prow=p=>`<div class="prow"><span class="${avCls(pic4(p))}" style="--avc:${avc(p.presence.name||"Amigo")}">${avIn(p.presence.name||"A",pic4(p))}</span><b class="pn"><span>${esc(p.presence.name||"Amigo")}</span>${p.isMe?"<i> (tú)</i>":""}</b>${p.presence.host?"<small>👑 anfitrión</small>":""}${fbtn(p)}</div>`;
  const teamsHTML=`<div class="teamsel">${[0,1].map(t=>`<div class="tcol" style="--pc:${PCOL[t]}"><b>${TMN[t]}</b>${ps.filter(p=>tmv(p)===t).map(prow).join("")||'<small class="mut">Sin jugadores</small>'}</div>`).join("")}</div>`;
  const iHost=!!(me&&me.presence.host),bad=ps.filter(p=>p.presence.v!==NETV||(mo==="k"&&!p.presence.k)),code=RM.name.slice(7).replace(/-[^-]*$/,"");
  const html=`<h1 class="h1">Sala</h1><div class="card room" style="position:relative"><span class="rxpos">${rxBtn()}</span><div class="code">${esc(code)}</div><p class="sub" style="margin:.2rem 0 0">Modo: <b>${mo==="r"?"🎡 Ruleta de coronas":T?"🧩 Ruleta por equipos":mo==="w"?"🏆 Torneo de 3 rondas":mo==="k"?"🏃 Carrera contra el tiempo":"❓ Solo preguntas"}</b> · ${ps.length} conectado${ps.length>1?"s":""}</p>
  ${T?teamsHTML:`<div class="plist">${ps.map(prow).join("")}</div>`}</div>
  ${bad.length?`<div class="warn">⚠️ ${bad.map(p=>esc(p.presence.name||"Alguien")).join(", ")} tiene otra versión de la app${mo==="k"?" (sin la Carrera en línea)":""}. Pídele que actualice o que cierre y vuelva a abrir la app para poder jugar juntos.</div>`:""}
  <div style="margin-top:1rem">${iHost?(ps.length<2?'<p class="sub" style="margin:0 0 .8rem">Esperando a que entre al menos un jugador más…</p><button class="btn gold" disabled>'+(mo==="w"?"Empezar el torneo":"Empezar partida")+'</button>':`${teamsOk?"":'<p class="sub" style="margin:0 0 .8rem">Cada equipo necesita al menos un jugador.</p>'}<button class="btn gold" id="st" ${bad.length||!teamsOk?"disabled":""}>${mo==="w"?"Empezar el torneo":"Empezar partida"}</button>`):'<p class="sub" style="margin:0 0 .8rem">Esperando a que el anfitrión empiece la partida…</p>'}
  ${T?'<button class="btn" id="swt">🔁 Cambiar de equipo</button>':""}<button class="btn" id="invf">👥 Invitar a mis amigos</button><button class="btn" id="inv">📣 Compartir enlace de la sala</button><button class="btn ghost" id="bk">Salir de la sala</button></div>`;
  if(html===lobbyHTML&&$("#lobbyroot"))return;lobbyHTML=html;
  if($("#lobbyroot"))$("#lobbyroot").innerHTML=html;else{view(`<div id="lobbyroot">${html}</div><div class="card chcard" id="chatroot"></div>`,"lobby");chMount($("#chatroot"),true)} /* el chat queda fuera de #lobbyroot: así no se borra lo que escribes cuando la sala se actualiza */
  const st=$("#st");if(st)st.onclick=()=>{Snd.play("click");RM.presence({go:{s:Math.floor(Math.random()*1e9)+1,m:mo,pl:ps.map(p=>p.presence.name),tm:ps.map(tmv),v:NETV}})};
  const sw=$("#swt");if(sw)sw.onclick=()=>{Snd.play("click");RM.presence({tm:tmv(me)?0:1})};
  rxBind();
  $("#invf").onclick=()=>{Snd.play("click");frSheet()};$$(".addf").forEach(b=>b.onclick=()=>{Snd.play("click");addFromRoom(b.dataset.c,b.dataset.n)});
  $("#inv").onclick=()=>{if(!CUR)return;shareTxt(`🎮 ¡Juega conmigo en Trivia Bíblica!\nSala: ${CUR.cd}\nContraseña: ${CUR.pw}\n${APPURL}#sala=${encodeURIComponent(CUR.cd)}&clave=${encodeURIComponent(CUR.pw)}`)};
  $("#bk").onclick=goHome}
function startFromGo(g){
  seen=g.s;lobbyHTML="";
  if(g.m==="w"){startTor(g);return}
  if(g.m==="k"){jCarOnline(g);return}
  if(g.m==="r"||g.m==="t"){const mi=g.pl.indexOf(ME);if(mi<0)return;ruleta(g.pl.map((n,i)=>({n,tm:g.tm?g.tm[i]:0})),3,true,g.s,mi,g.m==="t")}
  else startGame(shuffle(QSN,rng(g.s)),"online")}
function upd(){
  if(!RM)return;wantPics();rxPeers();chSync();
  if(R&&R.on&&VIEW==="play"){rSync();return}
  if(J_K&&J_K.on&&!J_K.end&&VIEW==="play"){jCarRivals();return}
  if(VIEW==="lobby"){const g=RM.peers().map(p=>p.presence.go).find(x=>x&&x.s);if(g&&g.s!==seen&&(g.m==="q"||g.pl.includes(ME))&&g.v===NETV){startFromGo(g);return}renderLobby();return}
  if(G&&G.mode==="online"&&VIEW==="play"){updSB();if(G.tor)torUpd()}
  if(VIEW==="result"&&$("#rk"))updRank()}
/* ---- reacciones con emojis: se mandan por la presencia y flotan en la pantalla de todos ---- */
const RXE=["👏","🙌","🙏","😮","😂","🔥"],RXS={};let RXN=0,rxLast=0;
const rxBtn=()=>'<button type="button" class="ibtn" id="rxo" aria-label="Enviar un emoji a tus amigos" aria-haspopup="true">😀</button>';
function rxBind(){const r=$("#rxr");if(r)r.remove();const b=$("#rxo");if(b)b.onclick=rxToggle}
function rxToggle(){
  const old=$("#rxr");if(old){old.remove();return}
  const r=document.createElement("div");r.id="rxr";r.setAttribute("role","group");r.setAttribute("aria-label","Emojis");
  r.innerHTML=RXE.map(e=>`<button type="button" data-e="${e}" aria-label="Enviar ${e}">${e}</button>`).join("");
  document.body.appendChild(r);$$("button",r).forEach(b=>b.onclick=()=>{rxSend(b.dataset.e);r.remove()})}
function rxShow(name,e){
  if(!RXE.includes(e))return; /* solo los emojis de la lista: lo demás se ignora */
  let box=$("#rxl");if(!box){box=document.createElement("div");box.id="rxl";box.setAttribute("aria-hidden","true");document.body.appendChild(box)}
  while(box.children.length>=8)box.firstChild.remove();
  const s=document.createElement("span");s.className="rxf";s.style.setProperty("--x",(8+Math.random()*72).toFixed(0)+"%");
  s.innerHTML=`<i>${e}</i><small>${esc(name)}</small>`;box.appendChild(s);setTimeout(()=>s.remove(),REDUCED?1800:2800)}
function rxSend(e){
  if(!RM||!RXE.includes(e))return;const now=Date.now();if(now-rxLast<1200)return;rxLast=now; /* una por vez, sin saturar */
  RM.presence({rx:{e,n:++RXN}});rxShow("Tú",e);Snd.play("click")}
function rxPeers(){ /* muestra las reacciones nuevas de los demás; lo que ya estaba al verlos por primera vez no se repite */
  if(!RM)return;
  RM.peers().forEach(p=>{if(p.isMe)return;const r=p.presence.rx,n=r&&+r.n||0;
    if(RXS[p.id]===undefined){RXS[p.id]=n;return}
    if(n>RXS[p.id]){RXS[p.id]=n;if(r&&!p.gone)rxShow(String(p.presence.name||"Amigo").slice(0,14),r.e)}})}
/* ---- fotos de los amigos: se bajan una sola vez cuando aparece su huella (ap) ---- */
const pic4=p=>p.isMe?D.pic:((PICS[p.id]||{}).u||"");
const mini=p=>{const n=p.presence.name||"Amigo";return`<i class="mav" style="--avc:${avc(n)}">${avIn(n,pic4(p))}</i>`};
function peerPic(n){if(!RM)return"";const p=RM.peers().find(x=>x.presence.name===n)||RM.all().find(x=>x.presence.name===n);return p?pic4(p):""}
function wantPics(){
  if(!RM)return;const rm=RM;
  rm.peers().filter(p=>!p.gone).forEach(p=>{const h=p.presence.ap;if(p.isMe||!h)return;const c=PICS[p.id];if(c&&c.h===h)return;
    PICS[p.id]={h,u:""};const id=p.id;
    rm.getAvatar(id).then(u=>{if(RM!==rm)return;PICS[id]={h,u:okPic(u,12000)?u:""};if(okPic(u,12000))paintPics()}).catch(()=>{})})}
function paintPics(){
  if(!RM)return;
  if(VIEW==="lobby"){renderLobby();return}
  if(R&&R.on&&VIEW==="play"){const b=$(".board");if(b)b.outerHTML=board();return}
  if(G&&G.mode==="online"&&VIEW==="play"){updSB();if(G.tor)torUpd()}
  if(VIEW==="result"&&$("#rk"))updRank()}
const byScore=()=>[...RM.peers().filter(p=>p.isMe||!p.gone)].sort((a,b)=>(b.presence.score||0)-(a.presence.score||0));
function updSB(){const sb=$("#sb");if(!sb||!RM)return;sb.innerHTML=byScore().map(p=>`<span class="${p.isMe?"me":""}">${mini(p)}${esc(p.presence.name||"Amigo")} · ${p.presence.score||0}</span>`).join("")}
function updRank(){const rk=$("#rk");if(!rk||!RM)return;if(G&&G.tor){torFinal();return}rk.innerHTML="<b>Clasificación</b>"+byScore().map((p,i)=>`<div class="${p.isMe?"me":""}"><span>${["🥇","🥈","🥉"][i]||(i+1)+"."} ${mini(p)}${esc(p.presence.name||"Amigo")}${p.presence.done?"":" · jugando…"}</span><b>${p.presence.score||0}</b></div>`).join("")}

/* ============================================================
   TORNEO CON AMIGOS (v4.4) — modo «w» de la sala
   3 rondas de TOR_N preguntas, las mismas para todos: 🌱 Fácil, 📖 Intermedia y 🔥 Final (los puntos valen ×2).
   Se juega como «Solo preguntas» (15 s, cada uno a su ritmo). Al terminar cada ronda hay una pantalla de posiciones y la ronda
   siguiente se abre cuando todos terminaron la anterior. Al final: podio y tabla.
   Presencia de cada jugador: score (su total), rd (rondas terminadas), rs («420,980»: su total al cerrar cada ronda) y done al terminar.
   G.tor = {pl: los jugadores del torneo, rs: mis totales por ronda, c: lo último que se supo de cada uno (los que terminan y se van siguen
            en el podio), br: ronda cuya pantalla de posiciones está abierta, fin: el final ya se anunció}.
   ============================================================ */
const TOR_N=5,TOR_RE=["🌱","📖","🔥"];
const torQs=s=>[0,1,2].flatMap(l=>shuffle(QSN.filter(q=>q.l===l),rng(s+l*7919)).slice(0,TOR_N));
const torRd=()=>Math.min(2,Math.floor(G.i/TOR_N));
const torX=()=>G&&G.tor&&G.i>=TOR_N*2?2:1;
const torLbl=()=>{const r=torRd();return`${TOR_RE[r]} ${r===2?"Final ×2":"Ronda "+(r+1)+"/3"} · ${G.i%TOR_N+1}/${TOR_N}`};
const torAria=()=>`Ronda ${torRd()+1} de 3, pregunta ${G.i%TOR_N+1} de ${TOR_N}`;
function torPres(){const pr={score:G.pts,i:G.i+1};if((G.i+1)%TOR_N===0){const r=(G.i+1)/TOR_N;G.tor.rs[r-1]=G.pts;pr.rd=r;pr.rs=G.tor.rs.join(",")}return pr}
function startTor(g){
  if(!RM||g.pl.indexOf(ME)<0)return;
  RM.presence({score:0,i:0,done:0,rd:0,rs:""});
  startGame(torQs(g.s),"online",{max:TOR_N*3,tor:{pl:g.pl.slice(),rs:[],c:{},br:0,fin:0}})}
const torRs=s=>String(s||"").split(",").filter(Boolean).map(x=>+x||0);
const tav=p=>`<i class="mav" style="--avc:${avc(p.n)}">${avIn(p.n,p.pc)}</i>`;
const torMed=n=>["🥇","🥈","🥉"][n-1]||n+".";
const torNm=(p,sm)=>`<span class="trn"><span>${esc(p.n)}${p.me?" (tú)":""}</span><small>${sm}</small></span>`;
function torPlayers(){ /* los del torneo que siguen en la sala + los que terminaron y se fueron (su último dato queda guardado) */
  const T=G&&G.tor;if(!T||!RM)return[];
  const here=new Set();
  RM.peers().forEach(p=>{const pr=p.presence||{},n=pr.name;if(!n||!T.pl.includes(n)||(!p.isMe&&p.gone))return;
    const rd=+pr.rd||0,old=T.c[n];
    if(old&&rd<old.rd)return; /* volvió a la sala o empezó otro torneo: se queda lo último que se supo (y ya no cuenta como presente) */
    here.add(n);T.c[n]={n,me:!!p.isMe,sc:+pr.score||0,rd,rs:torRs(pr.rs),dn:pr.done||rd>=3?1:0,pc:pic4(p)}});
  return T.pl.filter(n=>T.c[n]).map(n=>Object.assign({},T.c[n],{out:here.has(n)?0:1}))}
const torSort=(a,b,k)=>b[k]-a[k]||(a.n<b.n?-1:a.n>b.n?1:0);
function torBreak(){ /* pantalla de posiciones al terminar la ronda 1 o la 2 */
  const T=G.tor,r=G.i/TOR_N;T.br=r;
  view(`<div class="gtop"><button class="ibtn" id="ex" aria-label="Salir del torneo">✕</button><div class="ttl">🏆 Torneo</div>${rxBtn()+chBtn()}</div>
  <div class="trh"><i>${TOR_RE[r-1]}</i><h1>¡Terminó la ronda ${r}!</h1><p>Así van las posiciones</p></div>
  <div class="card trb" id="trb"></div><p class="sub trw" id="trw" role="status"></p>
  <button class="btn gold" id="trn" disabled>Esperando a los demás…</button>`,"play","tor");
  $("#ex").onclick=confirmExit;$("#trn").onclick=torNext;Snd.play("ok");torUpd()}
function torNext(){
  const T=G&&G.tor;if(!T||VIEW!=="play"||!T.br||G.i!==T.br*TOR_N)return;
  T.br=0;Snd.play("click");ask()}
function torUpd(){ /* se repinta cada vez que cambia algo en la sala */
  const T=G&&G.tor;if(!T)return;
  torPlayers(); /* se anota lo último de cada jugador aunque no esté la tabla a la vista: así, si alguien termina y se va, sigue en el podio */
  const rb=$("#trb");if(!T.br||!rb)return;
  const r=T.br,ps=torPlayers(),val=p=>p.rs[r-1]||0,pre=p=>r>1?p.rs[r-2]||0:0;
  const fin=ps.filter(p=>p.rd>=r).sort((a,b)=>val(b)-val(a)||(a.n<b.n?-1:a.n>b.n?1:0)),wait=ps.filter(p=>p.rd<r&&!p.out),left=ps.filter(p=>p.rd<r&&p.out);
  let last=-1,pos=0;
  const html=fin.map((p,i)=>{if(val(p)!==last){pos=i+1;last=val(p)}
      return`<div class="trr${p.me?" me":""}"><span class="trk">${torMed(pos)}</span>${tav(p)}${torNm(p,"+"+(val(p)-pre(p))+" en esta ronda")}<b>${val(p)}</b></div>`}).join("")
    +wait.map(p=>`<div class="trr wait"><span class="trk">⏳</span>${tav(p)}${torNm(p,"jugando…")}<b>…</b></div>`).join("")
    +left.map(p=>`<div class="trr wait"><span class="trk">🚪</span>${tav(p)}${torNm(p,"salió del torneo")}<b>—</b></div>`).join("");
  if(rb.dataset.h!==html){rb.dataset.h=html;rb.innerHTML=html}
  const all=!wait.length,w=$("#trw"),b=$("#trn");
  if(w)w.textContent=all?(r===2?"🔥 La Final vale doble: todos los puntos se multiplican por 2.":"¡Todos terminaron! Empieza la ronda "+(r+1)+" cuando estés listo."):`Faltan ${wait.length} por terminar…`;
  if(b){b.disabled=!all;b.textContent=all?(r===2?"🔥 ¡Empezar la Final!":"▶️ Empezar la ronda "+(r+1)):"Esperando a los demás…"}}
function torFinal(){ /* podio y tabla en la pantalla de resultado; el ganador se anuncia cuando todos terminaron */
  const T=G&&G.tor,rk=$("#rk");if(!T||!rk)return;
  rk.className="card trf";
  let done,wait;
  if(T.frz){done=T.frz.map(p=>Object.assign({},p,{pc:peerPic(p.n)||p.pc}));wait=[]} /* el podio ya se anunció: no cambia aunque alguien vuelva a la sala */
  else{const ps=torPlayers().filter(p=>p.dn||!p.out);done=ps.filter(p=>p.dn).sort((a,b)=>torSort(a,b,"sc"));wait=ps.filter(p=>!p.dn)}
  let last=-1,pos=0;done.forEach((p,i)=>{if(p.sc!==last){pos=i+1;last=p.sc}p.pos=pos});
  const me=done.find(p=>p.me),fin=!!T.frz||(!wait.length&&done.length>=2&&!!me),top=done.filter(p=>p.pos===1),won=!!(me&&me.pos===1);
  const others=top.filter(p=>!p.me).map(p=>esc(p.n)).join(" y ");
  const head=fin?(won?`<i>🏆</i><h2>¡Ganaste el torneo!</h2><p>${top.length>1?"Empataste el 1.er puesto con "+others+".":"¡Felicitaciones!"}</p>`
      :`<i>${torMed(me.pos)}</i><h2>${top.length>1?"¡"+others+" empataron en el 1.er puesto!":"¡"+others+" ganó el torneo!"}</h2><p>Tú quedaste en el puesto ${me.pos}.</p>`)
    :wait.length?`<i>⏳</i><h2>Esperando a los demás…</h2><p>Faltan ${wait.length} por terminar · posiciones provisorias</p>`
    :`<i>🚪</i><h2>Los demás salieron</h2><p>El torneo terminó sin ganador.</p>`;
  const pod=p=>`<div class="pd p${Math.min(3,p.pos)}"><span class="pdc">${p.pos===1?"👑":""}</span>${tav(p)}<span class="pn">${esc(p.n)}${p.me?" (tú)":""}</span><span class="pp">${p.sc}</span><div class="pb">${torMed(p.pos)}</div></div>`;
  const order=done.length>=3?[done[1],done[0],done[2]]:[done[1],done[0]];
  const row=p=>{const a=p.rs[0]||0,b=(p.rs[1]||0)-a,c=p.sc-(p.rs[1]||0);
    return`<div class="trr${p.me?" me":""}"><span class="trk">${torMed(p.pos)}</span>${tav(p)}${torNm(p,`R1 ${a} · R2 ${b} · Final ${c}`)}<b>${p.sc}</b></div>`};
  const html=`<div class="trh">${head}</div>${fin?`<div class="pod">${order.map(pod).join("")}</div>`:""}<div class="trl">${done.map(row).join("")}${wait.map(p=>`<div class="trr wait"><span class="trk">⏳</span>${tav(p)}${torNm(p,"jugando…")}<b>${p.sc}</b></div>`).join("")}</div>`;
  if(rk.dataset.h!==html){rk.dataset.h=html;rk.innerHTML=html}
  if(fin&&me&&!T.fin){T.fin=1;T.frz=done.map(p=>Object.assign({},p));
    G.torPos=`${["🥇","🥈","🥉"][me.pos-1]||"🏅"} Quedé ${me.pos}.º de ${done.length} en el torneo`;
    if(won)D.torw=(D.torw||0)+1;
    const nm=checkMedals();sv();
    setTimeout(()=>{if(VIEW!=="result"||!G||G.tor!==T)return;if(won){confetti();Snd.play("win")}else Snd.play("ok");
      const cs=$(".res .chips");if(cs)nm.forEach(m=>cs.insertAdjacentHTML("beforeend",`<span class="chip new">${m.e} ${m.t}</span>`))},250)}}

/* ============================================================
   AMIGOS Y CHAT (4.3)
   · Código de amigo propio, lista de amigos y pedidos de amistad.
   · Invitar con un toque: la invitación llega al buzón del amigo y, si tiene la app abierta, le aparece un cartel (dura 15 min).
   · «En línea»: cada celular con la app abierta avisa cada 30 s que está ahí (se puede apagar en Ajustes).
   · Chat de la sala: los mensajes viajan dentro de la presencia de cada jugador (campo ch), igual que las reacciones con emojis.
   Todo usa la misma base de datos y las mismas reglas de siempre (rooms/<sala>/<jugador>), sin tocar nada en Firebase:
     rooms/pr-<código>/<código>        presencia: {u dueño (sesión anónima), n nombre, t hora del servidor, o en línea, h oculto, r en una sala}
     rooms/fr-<código>/<remitente>-i   invitación: {k, c, n, t, s sala, p clave, m modo}
     rooms/fr-<código>/<remitente>-f   pedido de amistad: {k, c, n, t}
   ============================================================ */
const FRA="abcdefghjkmnpqrstuvwxyz23456789",FRMAX=60,INVTTL=15*60000,REQTTL=7*864e5,ONLMS=75000,FRQ=/^[a-hj-km-np-z2-9]{8}$/;
const fcOk=c=>typeof c==="string"&&FRQ.test(c);
const fcFmt=c=>String(c).toUpperCase().replace(/^(.{4})(.{4})$/,"$1-$2");
const fcParse=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
const nmClean=s=>String(s||"").replace(/[\u0000-\u001f\u007f<>]/g,"").replace(/\s+/g," ").trim().slice(0,14);
let frOff=0,frHas=0,frBeatT=0,frPollT=0,frBusy=0,frQuiet=0,frScrT=0,LMODE="q";
const INVS={},REQS={},FST={},FDIS=new Set(),FSHOWN={};
const frNow=()=>Date.now()+frOff,frUrl=(room,id)=>FBURL+"/rooms/"+room+(id?"/"+id:"")+".json";
const frAgo=ms=>{const m=Math.floor(ms/6e4);return m<2?"hace un momento":m<60?"hace "+m+" min":m<1440?"hace "+Math.floor(m/60)+" h":"hace "+Math.floor(m/1440)+" d"};
(function(){ /* lo que viene guardado (o de una copia de seguridad) se revisa siempre */
  if(!fcOk(D.fid))D.fid="";
  const seen=new Set(),a=[];
  (Array.isArray(D.fr)?D.fr:[]).forEach(f=>{if(f&&fcOk(f.i)&&f.i!==D.fid&&!seen.has(f.i)&&a.length<FRMAX){seen.add(f.i);a.push({i:f.i,n:nmClean(f.n)||"Amigo",t:Number.isFinite(+f.t)?+f.t:0})}});
  D.fr=a;D.fsh=Number.isFinite(+D.fsh)&&+D.fsh>0?+D.fsh:0})();

/* ---------- mi código y mi presencia ---------- */
function frEnsure(){
  if(!fcOk(D.fid)){
    let c="";try{for(const x of crypto.getRandomValues(new Uint8Array(8)))c+=FRA[x%FRA.length]}catch(e){c="";for(let i=0;i<8;i++)c+=FRA[Math.random()*FRA.length|0]}
    D.fid=c;sv();frHas=0;frQuiet=0;
    if(frBeatT){frBeat();frPoll()}}
  frStart();return D.fid}
function frStart(){
  if(frBeatT||!fcOk(D.fid))return;
  frBeatT=setInterval(frBeat,window.__TB_FRBEAT||30000);frPollT=setInterval(frPoll,window.__TB_FRPOLL||10000);
  frBeat();frPoll()}
async function frBeat(){
  if(!fcOk(D.fid)||document.hidden)return;
  const on=D.set.fon===0?0:1;
  if(!on&&frQuiet)return;frQuiet=on?0:1; /* sin «en línea»: se avisa una sola vez que estoy oculto */
  try{
    await FBA.ready();const r=await fetch(fbq(frUrl("pr-"+D.fid,D.fid)),{method:"PUT",body:JSON.stringify({u:FBA.uid||null,n:nmClean(D.name)||"Amigo",t:{".sv":"timestamp"},o:on,h:on?0:1,r:RM?1:0,ws:on?jWkPts():0,wk:on?jWkId():""})}); /* ws/wk: XP de la semana para el ranking de amigos */
    if(!r.ok){if(r.status===401)frLost();return}const j=await r.json().catch(()=>null);frHas=1;
    if(j&&typeof j.t==="number")frOff=j.t-Date.now();else frClock()
  }catch(e){}}
/* si este celular perdió su sesión (muy raro), su código de amigo quedó a nombre de la anterior: se crea uno nuevo. Solo si la base confirma que es de otra sesión */
async function frLost(){try{const c=D.fid,r=await fbf(frUrl("pr-"+c,c));if(!r.ok||!FBA.uid)return;const j=await r.json();
  if(j&&j.u&&j.u!==FBA.uid&&D.fid===c){D.fid="";frEnsure();toast("Tu código de amigo cambió. Compártelo otra vez con tus amigos.",{ms:7000})}}catch(e){}}
async function frClock(){try{const r=await fbf(frUrl("pr-"+D.fid,D.fid)),j=await r.json();if(j&&typeof j.t==="number")frOff=j.t-Date.now()}catch(e){}}
function frOffline(){if(!fcOk(D.fid))return;frQuiet=0;try{fetch(fbq(frUrl("pr-"+D.fid,D.fid)),{method:"PATCH",body:JSON.stringify({u:FBA.uid||null,o:0,r:0,t:{".sv":"timestamp"}}),keepalive:true}).catch(()=>{})}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!fcOk(D.fid))return;if(document.hidden)frOffline();else{frBeat();frPoll()}});
addEventListener("pagehide",frOffline);
function frReset(old){ /* «Borrar mi progreso»: también se borra lo de amigos de este celular */
  [INVS,REQS,FST,FSHOWN].forEach(o=>Object.keys(o).forEach(k=>delete o[k]));FDIS.clear();frHas=0;frQuiet=0;frOff=0;
  if(fcOk(old)){try{fbf(frUrl("pr-"+old,old),{method:"DELETE"}).catch(()=>{})}catch(e){}}
  const b=$("#invb");if(b)b.remove()}

/* ---------- el buzón: invitaciones y pedidos de amistad ---------- */
async function frPoll(){
  if(!fcOk(D.fid)||document.hidden||frBusy)return;frBusy=1;
  try{if(!frHas)await frBeat();const r=await fbf(frUrl("fr-"+D.fid));if(r.ok){const d=await r.json();frIn(d&&typeof d==="object"?d:{})}}catch(e){console.error(e)}
  frBusy=0}
function frIn(d){
  const now=frNow(),R2={},I2={};let fresh=0,auto=0;
  Object.keys(d).forEach(k=>{
    const v=d[k],m=/^([a-hj-km-np-z2-9]{8})-([if])$/.exec(k),del=()=>{fbf(frUrl("fr-"+D.fid,k),{method:"DELETE"}).catch(()=>{})};
    if(!m||!v||typeof v!=="object"){del();return}
    const c=m[1],kind=m[2],t=+v.t||0;
    if(v.c!==c||t<=0||now-t>(kind==="i"?INVTTL:REQTTL)){del();return} /* vencida o rara: se borra */
    const n=nmClean(v.n)||"Amigo",id=k+":"+t;
    if(FDIS.has(id))return;
    let isF=D.fr.some(f=>f.i===c);
    if(!isF&&D.fsh&&Date.now()-D.fsh<864e5&&frAdd(c,n)){isF=true;auto=n} /* compartí mi enlace o mi código hace poco: se acepta solo */
    if(kind==="f"){
      if(isF){del();FDIS.add(id);return}
      R2[k]=REQS[k]&&REQS[k].id===id?REQS[k]:(fresh=1,{id,k,c,n,t});return}
    const s=String(v.s||""),p=String(v.p||"");
    if(!/^[a-z0-9]{1,20}$/.test(s)||!p||p.length>20){del();return}
    if(!isF){R2[k]=REQS[k]&&REQS[k].id===id?REQS[k]:(fresh=1,{id,k,c,n,t,i:1});return} /* todavía no es amigo: se ve como pedido y la invitación espera */
    I2[k]=INVS[k]&&INVS[k].id===id?INVS[k]:(fresh=1,{id,k,c,n,s,p,m:["q","r","t","w"].includes(v.m)?v.m:"q",t})});
  const same=(a,b)=>{const x=Object.keys(a),y=Object.keys(b);return x.length===y.length&&x.every(k=>a[k]===b[k])};
  const ch=!same(R2,REQS)||!same(I2,INVS)||auto;
  [[REQS,R2],[INVS,I2]].forEach(([o,n])=>{Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,n)});
  if(auto)toast("¡"+esc(auto)+" ahora es tu amigo! 🎉");
  if(fresh||auto)Snd.play("ok");
  if(ch){frPaint();frListPaint()}}
async function frStatusAll(){
  if(!D.fr.length)return;let ch=0;
  if(!frHas)await frBeat();
  await Promise.all(D.fr.map(async f=>{
    try{const r=await fbf(frUrl("pr-"+f.i));if(!r.ok)return;const j=await r.json(),v=j&&j[f.i];
      if(v&&typeof v==="object"){FST[f.i]={n:nmClean(v.n),t:+v.t||0,o:v.o?1:0,h:v.h?1:0,r:v.r?1:0,ws:Math.max(0,Math.min(1e7,+v.ws||0)),wk:typeof v.wk==="string"?v.wk.slice(0,10):""};const n=FST[f.i].n;if(n&&n!==f.n){f.n=n;ch=1}}}catch(e){}}));
  if(ch)sv()}
const frOn=f=>{const s=FST[f.i];return!!(s&&s.o&&frNow()-s.t<ONLMS)};

/* ---------- amigos: agregar, quitar, mandar ---------- */
function frAdd(c,n){
  if(!fcOk(c)||c===D.fid)return false;
  if(D.fr.some(f=>f.i===c))return true;
  if(D.fr.length>=FRMAX){toast("Llegaste al máximo de "+FRMAX+" amigos");return false}
  D.fr.push({i:c,n:nmClean(n)||"Amigo",t:Date.now()});sv();return true}
function frDel(c){D.fr=D.fr.filter(f=>f.i!==c);delete FST[c];sv()}
async function frSend(c,kind,extra){
  if(!fcOk(c))return false;frEnsure();if(!frHas)await frBeat(); /* primero mi código tiene que estar a mi nombre */
  try{const r=await fbf(frUrl("fr-"+c,D.fid+"-"+kind),{method:"PUT",body:JSON.stringify(Object.assign({k:kind,c:D.fid,n:nmClean(D.name)||"Amigo",t:{".sv":"timestamp"}},extra||{}))});return r.ok}catch(e){return false}}
const frLink=()=>`${APPURL}#amigo=${D.fid}&n=${encodeURIComponent(nmClean(D.name)||"Amigo")}`;
function frShare(){frEnsure();D.fsh=Date.now();sv();shareTxt(`👥 ¡Agrégame como amigo en Trivia Bíblica!\nMi código: ${fcFmt(D.fid)}\n${frLink()}`)}
function frCopy(){frEnsure();D.fsh=Date.now();sv();const c=fcFmt(D.fid);(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>toast("Código copiado ✓"),()=>toast("Anota tu código: "+c,{ms:6000}))}
function reqAccept(r){
  if(!frAdd(r.c,r.n))return;delete REQS[r.k];
  if(r.i)setTimeout(frPoll,50); /* la invitación que venía con el pedido ahora sí cuenta */
  else{FDIS.add(r.id);fbf(frUrl("fr-"+D.fid,r.k),{method:"DELETE"}).catch(()=>{})}
  toast("¡"+esc(r.n)+" ahora es tu amigo! 🎉");frPaint();frListPaint();frStatusAll().then(frListPaint)}
function reqIgnore(r){delete REQS[r.k];FDIS.add(r.id);fbf(frUrl("fr-"+D.fid,r.k),{method:"DELETE"}).catch(()=>{});frPaint();frListPaint()}
function invDrop(v){delete INVS[v.k];FDIS.add(v.id);fbf(frUrl("fr-"+D.fid,v.k),{method:"DELETE"}).catch(()=>{});frPaint();frListPaint()}
function invJoin(v){
  invDrop(v);
  if(RM&&CUR&&CUR.cd===v.s){toast("Ya estás en esa sala");return}
  const go=()=>{stopAll();lobby({sala:v.s,clave:v.p,auto:1})};
  if(RM||VIEW==="play")confirmBox("¿Unirte a la sala de "+esc(v.n)+"?","Dejarás lo que estás haciendo para entrar a su sala.","Unirme",go,"gold");else go()}

/* ---------- el cartel de arriba (pedidos e invitaciones nuevos) ---------- */
function frPaint(){
  try{
    const b=$("#invb"),now=Date.now(),nq=Object.keys(REQS).length,ni=Object.keys(INVS).length;
    const items=[...Object.values(REQS).map(x=>({r:1,x})),...Object.values(INVS).map(x=>({r:0,x}))].filter(o=>!FSHOWN[o.x.id]||now-FSHOWN[o.x.id]<30000);
    const hint=$("#onl small");
    if(VIEW==="modes"&&hint){const n=nq+ni;hint.textContent=n?"🔔 "+n+" aviso"+(n>1?"s":"")+" de amigos":"Juega en línea"}
    if(VIEW==="play"||VIEW==="amigos"||!items.length){if(b)b.remove();return}
    const o=items[0],id=o.x.id;
    if(b&&b.dataset.id===id)return;
    if(b)b.remove();
    if(!FSHOWN[id]){FSHOWN[id]=now;setTimeout(frPaint,30500)}
    const el=document.createElement("div");el.id="invb";el.dataset.id=id;el.setAttribute("role","alert");
    el.innerHTML=`<span class="ie" aria-hidden="true">${o.r?"👥":"🎮"}</span><div><b>${esc(o.x.n)}</b><small>${o.r?(o.x.i?"Te invita a jugar":"Quiere ser tu amigo"):"Te invita a jugar"}</small></div><button type="button" class="btn gold sm" id="invy">${o.r?"Aceptar":"Unirme"}</button><button type="button" class="ibtn" id="invn" aria-label="Cerrar el aviso">✕</button>`;
    document.body.appendChild(el);
    $("#invy").onclick=()=>{Snd.play("click");el.remove();o.r?reqAccept(o.x):invJoin(o.x)};
    $("#invn").onclick=()=>{FSHOWN[id]=now-31000;el.remove()}
  }catch(e){console.error(e)}}

/* ---------- lista de amigos (pantalla «Mis amigos» y hoja de invitar de la sala) ---------- */
function frRow(f,sheet){
  const s=FST[f.i],on=frOn(f),nm=f.n||"Amigo",
    st=on?(s.r?"🟢 En una sala":"🟢 En línea"):s&&s.t&&!s.h?"⚪ "+frAgo(frNow()-s.t):"⚪ Sin conexión";
  return`<div class="frow" data-c="${f.i}"><span class="av" style="--avc:${avc(nm)}" aria-hidden="true">${esc(ini(nm))}</span><div class="fi"><b>${esc(nm)}</b><small class="fs${on?" on":""}">${st}</small></div><button type="button" class="btn gold sm fin" data-c="${f.i}" aria-label="Invitar a ${esc(nm)}">Invitar</button>${sheet?"":`<button type="button" class="ibtn fx" data-c="${f.i}" aria-label="Quitar a ${esc(nm)} de mis amigos">✕</button>`}</div>`}
function frListHTML(sheet){
  const rq=Object.values(REQS),iv=Object.values(INVS);
  const row=(n,ic,sub,yes,no,k,cy,cn)=>`<div class="frow"><span class="av" style="--avc:${avc(n)}" aria-hidden="true">${ic}</span><div class="fi"><b>${esc(n)}</b><small>${sub}</small></div><button type="button" class="btn gold sm ${cy}" data-k="${k}">${yes}</button><button type="button" class="ibtn ${cn}" data-k="${k}" aria-label="${no} de ${esc(n)}">✕</button></div>`;
  const avisos=rq.map(r=>row(r.n,esc(ini(r.n)),r.i?"Te invita a jugar · quiere ser tu amigo":"Quiere ser tu amigo","Aceptar","Ignorar el pedido",r.k,"rqa","rqx")).join("")+iv.map(v=>row(v.n,"🎮","Te invita a jugar","Unirme","Descartar la invitación",v.k,"ivj","ivx")).join("");
  const fl=D.fr.slice().sort((a,b)=>(frOn(a)?0:1)-(frOn(b)?0:1)||a.n.toLowerCase().localeCompare(b.n.toLowerCase())).map(f=>frRow(f,sheet)).join("");
  return`${avisos?`<h2 class="h2">Avisos</h2><div class="card flist">${avisos}</div>`:""}
  <h2 class="h2">Amigos <small>${D.fr.length}</small></h2>
  ${D.fr.length?`<div class="card flist">${fl}</div>`:`<div class="card"><p class="sub" style="margin:0;text-align:left">Todavía no tienes amigos agregados. Comparte tu enlace por WhatsApp o escribe el código de un amigo.</p></div>`}`}
function frListPaint(){const a=$("#frl"),b=$("#frs");if(a)a.innerHTML=frListHTML(0);if(b)b.innerHTML=frListHTML(1)}
function frListBind(root){root.onclick=e=>{
  const b=e.target.closest("button");if(!b||!root.contains(b))return;const c=b.dataset.c,k=b.dataset.k,has=n=>b.classList.contains(n);
  if(has("fin"))frInvite(c,b);
  else if(has("fx")){const f=D.fr.find(x=>x.i===c);if(f)confirmBox("¿Quitar a "+esc(f.n)+"?","Ya no podrás invitarlo con un toque. Puedes volver a agregarlo cuando quieras.","Quitar",()=>{frDel(c);frListPaint()})}
  else if(has("rqa")&&REQS[k])reqAccept(REQS[k]);
  else if(has("rqx")&&REQS[k])reqIgnore(REQS[k]);
  else if(has("ivj")&&INVS[k])invJoin(INVS[k]);
  else if(has("ivx")&&INVS[k])invDrop(INVS[k])}}
function amigos(){
  if(!D.name&&!D.skipName){askName(amigos);return}
  pushView();frEnsure();
  view(`<h1 class="h1"><span class="em">👥</span> Mis amigos</h1><p class="sub">Agrégalos una vez y después los invitas con un toque.</p>
  <div class="card fcard"><small>Tu código de amigo</small><div class="fcode" id="fcc">${fcFmt(D.fid)}</div>
  <div class="two"><button type="button" class="btn gold sm" id="fcs">📤 Compartir mi enlace</button><button type="button" class="btn ghost sm" id="fcp">📋 Copiar código</button></div></div>
  <button type="button" class="btn gold" id="frk" style="margin-top:.8rem">📊 Ranking de la semana</button>
  <div id="frl"></div>
  <div style="margin-top:1rem"><button type="button" class="btn" id="fca">➕ Agregar con un código</button><button type="button" class="btn ghost" id="fcb">Volver</button></div>`,"amigos");
  $("#fcs").onclick=frShare;$("#fcp").onclick=frCopy;$("#fca").onclick=()=>frCodeModal();$("#fcb").onclick=goHome;$("#frk").onclick=()=>{Snd.play("click");jRanking()};
  frListBind($("#frl"));frListPaint();
  const tick=()=>frStatusAll().then(()=>{if(VIEW==="amigos")frListPaint()});tick();
  clearInterval(frScrT);frScrT=setInterval(()=>{if(VIEW!=="amigos"){clearInterval(frScrT);return}tick()},10000)}
function frAddModal(){ /* tu código y tu enlace para pasárselos a un amigo */
  frEnsure();
  const o=modal(`<h3>➕ Agregar amigos</h3><p>Pásale tu enlace o tu código a tu amigo. Cuando lo abra, quedan agregados.</p>
  <div class="fcode" style="font-size:1.6rem">${fcFmt(D.fid)}</div>
  <div class="two"><button type="button" class="btn gold sm" id="fcs2">📤 Compartir mi enlace</button><button type="button" class="btn ghost sm" id="fcp2">📋 Copiar código</button></div>`,
  [{t:"Cerrar",cls:"ghost"},{t:"✍️ Tengo un código",cls:"gold",fn:()=>frCodeModal()}]);
  $("#fcs2",o).onclick=frShare;$("#fcp2",o).onclick=frCopy}
function frCodeModal(raw,err){ /* escribir el código que me pasó un amigo */
  const o=modal(`<h3>✍️ Código de tu amigo</h3><p>Escribe el código que te pasó (tiene 8 letras y números).</p>
  <input id="fcin" maxlength="12" placeholder="Ej. KQ7X-29MD" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="Código de tu amigo">
  ${err?`<p class="note bad" role="alert">${esc(err)}</p>`:""}`,
  [{t:"Cancelar",cls:"ghost"},{t:"Agregar",cls:"gold",fn:m=>{
    const v=$("#fcin",m).value,c=fcParse(v);if(!c)return;
    if(!fcOk(c))return frCodeModal(v,"Ese código no parece correcto. Revísalo: tiene 8 letras y números, por ejemplo KQ7X-29MD.");
    frEnsure();
    if(c===D.fid)return frCodeModal(v,"Ese es tu propio código 🙂");
    if(D.fr.some(f=>f.i===c))return frCodeModal(v,"Ya tienes a esa persona entre tus amigos.");
    if(!frAdd(c,"Amigo"))return;
    frSend(c,"f");toast("Agregado ✓ Le avisamos para que te acepte");
    frListPaint();frStatusAll().then(frListPaint)}}]);
  const i=$("#fcin",o);i.value=raw||"";i.onkeydown=e=>{if(e.key==="Enter"){const b=$$(".mbtns button",o)[1];b&&b.click()}}}
function frSheet(){ /* desde la sala: elegir a quién invitar */
  frEnsure();
  const o=modal(`<h3>👥 Invitar a mis amigos</h3><div id="frs"></div>`,
  [{t:"📤 Compartir enlace de la sala",cls:"ghost",fn:()=>{const b=$("#inv");if(b)b.click()}},{t:"➕ Agregar amigos",cls:"ghost",fn:()=>frAddModal()},{t:"Cerrar",cls:"ghost"}],"col");
  const root=$("#frs",o);
  frListBind(root);frListPaint();frStatusAll().then(frListPaint);
  const iv=setInterval(()=>{if(!o.isConnected){clearInterval(iv);return}frStatusAll().then(frListPaint)},8000)}
async function frInvite(c,btn){
  const f=D.fr.find(x=>x.i===c);if(!f)return;
  if(!RM||!CUR){frModePick(c);return}
  if(btn){btn.disabled=true;btn.textContent="Enviando…"}
  const ok=await frSend(c,"i",{s:CUR.cd,p:CUR.pw,m:LMODE}),on=frOn(f);
  if(btn&&btn.isConnected){btn.textContent=ok?"Invitado ✓":"Reintentar";if(!ok)btn.disabled=false}
  toast(ok?"Invitación enviada a "+esc(f.n)+" ✓"+(on?"":" · la verá cuando abra la app"):"No se pudo enviar. Revisa tu internet.",{ms:3200});
  if(ok&&btn)setTimeout(()=>{if(btn.isConnected){btn.disabled=false;btn.textContent="Invitar"}},20000)}
function frModePick(c){ /* sin sala todavía: se crea una y se invita */
  const f=D.fr.find(x=>x.i===c);if(!f)return;
  modal(`<h3>🎮 Crear una sala</h3><p>Elige cómo van a jugar. Le llega la invitación a <b>${esc(f.n)}</b> y después puedes invitar a más amigos desde la sala.</p>`,
  [{t:"❓ Solo preguntas",cls:"gold",fn:()=>quickHost(c,"q")},{t:"🎡 Ruleta de coronas",fn:()=>quickHost(c,"r")},{t:"🧩 Ruleta por equipos",fn:()=>quickHost(c,"t")},{t:"🏆 Torneo de 3 rondas",fn:()=>quickHost(c,"w")},{t:"Cancelar",cls:"ghost"}],"col")}
async function quickHost(c,mode){
  MODE=mode;frEnsure();
  const cd="sala"+Math.random().toString(36).replace(/[^a-z0-9]/g,"").slice(1,5).padEnd(4,"x"),pw=String(1000+Math.floor(Math.random()*9000));
  toast("Creando la sala…");
  const ok=await roomEnter({nm:D.name||"Amigo",cd,pw,host:true,view:VIEW,msg:t=>{if(/conectar/.test(t))toast(t,{ms:3600})}});
  if(ok&&RM&&CUR){const r=await frSend(c,"i",{s:cd,p:pw,m:mode});toast(r?"Invitación enviada ✓":"No se pudo enviar la invitación",{ms:3000})}}
function amigoOpen(p){ /* enlace #amigo=CÓDIGO&n=NOMBRE */
  const c=fcParse(p.get("amigo")),n=nmClean(p.get("n"))||"Amigo";
  if(!fcOk(c)){toast("Ese enlace de amigo no es válido");return}
  if(!D.name&&!D.skipName){askName(()=>amigoOpen(p));return}
  frEnsure();
  if(c===D.fid){toast("Ese es tu propio código 🙂");amigos();return}
  if(D.fr.some(f=>f.i===c)){toast(esc(n)+" ya es tu amigo");amigos();return}
  modal(`<h3>👥 ¿Agregar a ${esc(n)}?</h3><p>Será tu amigo en Trivia Bíblica: podrán invitarse a jugar con un toque y verse en línea.</p>`,
  [{t:"Ahora no",cls:"ghost"},{t:"Agregar",cls:"gold",fn:()=>{if(frAdd(c,n)){frSend(c,"f");amigos();toast("¡"+esc(n)+" ahora es tu amigo! 🎉")}}}])}
function addFromRoom(c,n){ /* tocando a un jugador de la sala */
  if(!fcOk(c)||c===D.fid)return;
  confirmBox("¿Agregar a "+esc(n)+"?","Será tu amigo y podrás invitarlo con un toque. Le llega un aviso para que te acepte.","Agregar",()=>{if(frAdd(c,n)){frSend(c,"f");toast(esc(n)+" agregado ✓");lobbyHTML="";renderLobby()}},"gold")}

/* ============================================================
   CHAT DE LA SALA
   ============================================================ */
const CHQ=["¿Listos?","¡Vamos!","Buena partida 👏","Dios te bendiga 🙏","Un momento…","¡Qué difícil! 😅"],CHEMPTY='<p class="chempty">Nadie escribió todavía. ¡Saluda! 👋</p>';
const CH={log:[],keys:new Set(),my:[],seq:0,init:0,unread:0,last:0,mounts:[]};
const chText=x=>String(x==null?"":x).replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim().slice(0,120);
const chBtn=()=>'<button type="button" class="ibtn chb" aria-label="Abrir el chat de la sala">💬<i class="bdg" hidden></i></button>';
const chRes=()=>'<button type="button" class="btn ghost chb" id="chr">💬 Chat de la sala<i class="bdg" hidden></i></button>';
const chSort=()=>CH.log.sort((a,b)=>a.s-b.s||(a.pid<b.pid?-1:a.pid>b.pid?1:0));
function chReset(){CH.log=[];CH.keys=new Set();CH.my=[];CH.seq=0;CH.init=0;CH.unread=0;CH.mounts=[];["chp","chov"].forEach(i=>{const e=$("#"+i);if(e)e.remove()});chBadge()}
function chSync(){ /* junta los mensajes de todos los jugadores (están en su presencia) */
  if(!RM)return;
  try{
    const fresh=[];let mx=CH.seq;
    RM.all().forEach(p=>{
      const a=p.presence&&p.presence.ch;if(!a||typeof a!=="object")return;
      (Array.isArray(a)?a:Object.values(a)).slice(-8).forEach(m=>{
        if(!m||typeof m!=="object")return;const s=Math.floor(+m.s),x=typeof m.x==="string"?chText(m.x):"";if(!(s>0&&s<1e9)||!x)return;mx=Math.max(mx,s);
        const k=p.id+":"+s;if(CH.keys.has(k))return;CH.keys.add(k);
        fresh.push({k,s,pid:p.id,me:!!p.isMe,n:nmClean(p.presence.name)||"Amigo",x})})});
    CH.seq=mx;
    if(fresh.length){
      CH.log.push(...fresh);chSort();if(CH.log.length>200)CH.log.splice(0,CH.log.length-200);
      const others=fresh.filter(m=>!m.me).length;
      if(CH.init&&others){if(!CH.mounts.some(m=>m.el.isConnected))CH.unread+=others;Snd.play("click")}}
    CH.init=1;if(fresh.length)chPaint();chBadge();chNote()
  }catch(e){console.error(e)}}
function chSend(raw){
  if(!RM)return false;const x=chText(raw);if(!x)return false;
  const now=Date.now();if(now-CH.last<1200){toast("Un momento… escribe más despacio 🙂");return false}CH.last=now;
  const s=CH.seq+1;CH.seq=s;CH.my.push({s,x});if(CH.my.length>8)CH.my.shift();
  const k=RM.id+":"+s;CH.keys.add(k);CH.log.push({k,s,pid:RM.id,me:true,n:nmClean(D.name)||"Tú",x});chSort();
  RM.presence({ch:CH.my.slice()});chPaint();return true}
const chHTML=x=>`<div class="chm${x.me?" me":""}" style="--avc:${avc(x.n)}"><b>${esc(x.n)}</b><span>${esc(x.x)}</span></div>`;
function chPaint(){
  CH.mounts=CH.mounts.filter(m=>m.el.isConnected);
  CH.mounts.forEach(m=>{const l=$(".chlist",m.el);if(!l)return;
    const stick=!m.n||l.scrollTop+l.clientHeight>=l.scrollHeight-30,n=CH.log.length;
    if(m.n&&n>=m.n&&CH.log[m.n-1].k===m.k){if(n>m.n)l.insertAdjacentHTML("beforeend",CH.log.slice(m.n).map(chHTML).join(""))} /* solo se agregan los nuevos */
    else l.innerHTML=n?CH.log.map(chHTML).join(""):CHEMPTY;
    m.n=n;m.k=n?CH.log[n-1].k:"";if(stick)l.scrollTop=l.scrollHeight});
  if(CH.mounts.length&&CH.unread){CH.unread=0;chBadge()}}
function chBadge(){const n=CH.unread,t=n>9?"9+":String(n);$$(".chb .bdg").forEach(i=>{i.textContent=t;i.hidden=!n})}
function chNote(){ /* avisa si alguien tiene una versión sin chat */
  const old=RM?RM.all().filter(p=>!p.isMe&&!p.gone&&p.presence&&p.presence.name&&!p.presence.av).map(p=>nmClean(p.presence.name)||"Alguien"):[];
  $$(".chnote").forEach(e=>{if(old.length){e.hidden=false;e.textContent=old.join(", ")+(old.length>1?" tienen una versión anterior de la app y no ven el chat.":" tiene una versión anterior de la app y no ve el chat.")}else e.hidden=true})}
function chMount(el,inline){
  el.innerHTML=`<div class="chat">${inline?'<div class="chh"><b>💬 Chat de la sala</b></div>':""}<div class="chlist" role="log" aria-label="Mensajes de la sala" aria-relevant="additions"></div><p class="chnote" hidden></p>
  <div class="chq" role="group" aria-label="Mensajes rápidos">${CHQ.map(q=>`<button type="button" class="pill" data-q="${esc(q)}">${esc(q)}</button>`).join("")}</div>
  <form class="chf" autocomplete="off"><input class="chi" maxlength="120" placeholder="Escribe un mensaje…" enterkeyhint="send" aria-label="Escribe un mensaje" autocomplete="off"><button class="chs" type="submit" aria-label="Enviar mensaje">➤</button></form></div>`;
  const inp=$(".chi",el);
  $(".chf",el).onsubmit=e=>{e.preventDefault();if(chSend(inp.value))inp.value="";inp.focus()};
  $$(".chq .pill",el).forEach(b=>b.onclick=()=>{if(chSend(b.dataset.q))Snd.play("click")});
  CH.mounts=CH.mounts.filter(m=>m.el.isConnected);CH.mounts.push({el,inline:!!inline,n:0,k:""});chPaint();chNote()}
function chOpen(){
  if(!RM||$("#chp"))return;
  const ov=document.createElement("div");ov.id="chov";ov.onclick=chClose;document.body.appendChild(ov);
  const p=document.createElement("div");p.id="chp";p.setAttribute("role","dialog");p.setAttribute("aria-modal","true");p.setAttribute("aria-label","Chat de la sala");
  p.innerHTML=`<header><b>💬 Chat de la sala</b><button type="button" class="ibtn" id="chx" aria-label="Cerrar el chat">✕</button></header><div class="chbody"></div>`;
  document.body.appendChild(p);chMount($(".chbody",p),false);$("#chx").onclick=chClose;chFit();
  CH.unread=0;chBadge()}
function chClose(){["chp","chov"].forEach(i=>{const e=$("#"+i);if(e)e.remove()});CH.mounts=CH.mounts.filter(m=>m.el.isConnected);chBadge()}
function chFit(){ /* el panel queda siempre entero a la vista, también con el teclado abierto */
  const p=$("#chp");if(!p)return;const v=window.visualViewport,h=v?v.height:innerHeight,t=v?v.offsetTop:0;
  p.style.top=`calc(env(safe-area-inset-top,0px) + ${Math.round(t)+8}px)`;p.style.maxHeight=Math.max(240,Math.round(h*(h<540?.95:.64)))+"px";
  chShort();requestAnimationFrame(()=>requestAnimationFrame(chShort));setTimeout(chShort,250)}
/* si no entra todo (teclado abierto + letra grande) se esconden los mensajes rápidos para que el cuadro de escribir siempre se vea; se mide un par de cuadros después porque el teléfono tarda en acomodar la altura */
function chShort(){const p=$("#chp");if(!p)return;p.classList.remove("short");if(p.scrollHeight>p.clientHeight+1)p.classList.add("short")}
if(window.visualViewport){visualViewport.addEventListener("resize",chFit);visualViewport.addEventListener("scroll",chFit)}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".chb");if(b){Snd.play("click");chOpen()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#chp"))chClose()});
if(fcOk(D.fid))setTimeout(frStart,600);


/* ============================================================
   ARRANQUE · instalación, actualizaciones, atajos y enlaces de invitación
   ============================================================ */
addEventListener("beforeinstallprompt",e=>{e.preventDefault();IP=e;if(VIEW==="home"&&!$("#modal"))home()});
addEventListener("appinstalled",()=>{IP=null;toast("¡App instalada! 🎉");if(VIEW==="home")home()});
addEventListener("pagehide",()=>{if(RM&&RM.leaveNow)RM.leaveNow()});
{const nm={home:"home",modes:"play",libros:"map",stats:"medal",more:"menu"};$$("#nav button").forEach(b=>{const sp=$("span",b);if(sp)sp.innerHTML=ico(nm[b.dataset.go])})} /* íconos propios en el menú de abajo */
$$("#nav button").forEach(b=>b.onclick=()=>{Snd.play("click");const t=b.dataset.go;if(t==="home"){if(VIEW!=="home")goHome()}else if(t==="modes"){if(VIEW!=="modes")modos()}else if(t==="libros"){if(VIEW!=="libros")libros()}else if(t==="stats"){if(VIEW!=="stats")stats()}else drawer()});
document.addEventListener("keydown",e=>{
  if(VIEW!=="play"||$("#modal")||e.target.tagName==="INPUT"||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();let i="abcd".indexOf(k);if(i<0)i="1234".indexOf(k);
  if(i>=0&&k.length===1){const b=$$(".opt")[i];if(b&&!b.disabled){b.click();e.preventDefault()}}});
function route(){
  const h=location.hash.replace(/^#/,"");if(!h)return;
  try{history.replaceState(history.state,"",location.pathname+location.search)}catch(e){}
  const p=new URLSearchParams(h);
  if(p.get("sala")){lobby({sala:p.get("sala"),clave:p.get("clave")||""});return true}
  if(p.get("reto")){retoOpen(p);return true}
  if(p.get("amigo")){amigoOpen(p);return true}
  if(h==="daily"){if(D.last!==todayS())qItem("daily").go()}
  else if(h==="ruleta")rSetup();
  else if(h==="amigos")lobby();
  return true}
addEventListener("hashchange",()=>{if(VIEW==="play"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch(e){}return}if(VIEW!=="home")home();route()});
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  addEventListener("load",()=>{
    let had=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").catch(()=>{});
    navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had)toast("Hay una versión nueva de la app",{act:"Actualizar",fn:()=>location.reload(),ms:15000});had=true})})}
window.__tb={bkWeak,bkTes,libros,jReunion,jReuStart,jReuCfg,jReuSaved,jReuPick,jVodRead,verseOfDay,VOD,ntvPid,ntvFill,ntvC,ntvOn,ntvAvail,ntvGet,QSN,jColeccion,jEvento,jEvNow,jEvSt,jEvClaim,jEvGain,jCos,jCosGive,jCosCheck,jEaster,jHistoria,jHisPlay,jHisEnd,jHisDone,jServerNow,jMusApply,get JM(){return JM},jRanking,jWkPts,jWkId,jVitrina,jMedalFx,jEsc,jEscOff,jCrownFx,get J_ESCNOW(){return J_ESCNOW},jWheels,jDoSpin,jInventory,jOpenChest,jExtraQ,jInv,jGive,jSpinsOf,J_WH,jTes,jEni,jVia,jErr,jCar,jLib,jPue,jTor,get J_T(){return J_T},get J_E(){return J_E},get J_V(){return J_V},get J_ER(){return J_ER},get J_K(){return J_K},get J_L(){return J_L},get J_P(){return J_P},get J_R(){return J_R},jCover,jStart,jTower,jFloor,jMissions,jGames,jOrd,jBat,jDet,jMem,jSurv,jWho,jTF,jCompleta,J_SEL,get J_O(){return J_O},get J_B(){return J_B},get J_D(){return J_D},get J_M(){return J_M},modos,drawer,quickSheet,settings,stats,libros,MODES,get CZP(){return CZP},get ARP(){return ARP},get G(){return G},get R(){return R},get D(){return D},get RM(){return RM},get VIEW(){return VIEW},QS,BLK,V,BQS,OLDN,sid,bkOk,bkStars,mapInfo,bqMark,bsMigrate,bkMake,bkRead,bkApply,home,startGame,startLadder,startTF,tfPool,tfAll,rSetup,lobby,stats,settings,optsOf,APPV,NETV,PICS,get RVR_OK(){return RVR_OK},amigos,frEnsure,frIn,frPoll,frBeat,frStatusAll,INVS,REQS,FST,CH,chSend,chOpen,fcOk,fcFmt,WHO,WHO_PTS,startWho,whoPool,whoMore};
try{history.replaceState({tb:0},"")}catch(e){}
home();
const routed=route();
window.__tbOk=1; /* la app arrancó: la plantilla deja de vigilar (si no llega aquí, muestra «no pudo arrancar» en vez de una pantalla en blanco) */
/* ¿puede esta clave leer la Reina-Valera 1960? Si sí, aparece el botón de lectura (sin internet o si no, queda el enlace) */
yvProbe().then(ok=>{if(ok&&VIEW==="home"&&!$("#modal"))home()});
if(!routed&&!D.name&&!D.skipName)setTimeout(()=>{if(VIEW==="home")askName(home)},500);

/* Precarga las tipografías en un momento libre: la primera vez que se usaban (al responder y salir el versículo) se notaba un tironcito */
{const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:3000}):setTimeout(f,1500);
 idle(()=>{try{["400 16px TBLora","italic 400 16px TBLora","500 16px TBPoppins","800 16px TBPoppins"].forEach(f=>document.fonts.load(f).catch(()=>{}))}catch(e){}});
 /* Modo fluido: con la app ya abierta y quieta, se mide en silencio qué tan rápido es el celular */
 idle(()=>setTimeout(()=>{try{liteProbe()}catch(e){}},1500));
 /* Precalienta Ajustes y Progreso: dibujar una pantalla de texto por primera vez en la sesión cuesta ~3 veces más que las siguientes (el celular prepara las
    letras y las palabras). Se dibujan una vez, fuera de pantalla y en un momento libre, para que al tocarlas por primera vez no se note. Si ya se está jugando, no se hace. */
 const warm=[settingsHTML,statsHTML],warmOne=()=>{const f=warm.shift();if(!f)return;
   if(VIEW!=="home"||document.hidden||$("#modal")||$(".sheet"))return;
   try{const d=document.createElement("div");d.setAttribute("aria-hidden","true");d.style.cssText="position:absolute;left:-9999px;top:0;width:calc(min(30rem,100vw) - 2rem);visibility:hidden;pointer-events:none";
     d.innerHTML=f();document.body.appendChild(d);void d.offsetHeight;d.remove()}catch(e){}
   idle(()=>setTimeout(warmOne,1200))};
 idle(()=>setTimeout(warmOne,4000));
 /* Deja listas, de a pedacitos, las listas de «Completa el versículo» y «Arma el versículo» (la 1.ª vez que se tocaban se armaban de golpe y tardaban casi 1 s en un celular lento).
    Cada pedacito dura ~6 ms, con la app quieta; si se está jugando o hay un aviso abierto espera. Si las tocas antes de que terminen, se termina lo que falte en ese momento. */
 let pw=0;const poolStep=()=>{
   if(document.hidden||VIEW==="play"||$("#modal")||$(".sheet")){setTimeout(poolStep,2500);return}
   let done=false;try{done=pw===0?(CZS||czStart(),czStep(CZS,6)):arStep(ARS||(ARS={ks:Object.keys(V),i:0,out:[]}),6)}catch(e){done=true}
   if(done){pw++;if(pw>1)return}
   setTimeout(poolStep,40)};
 idle(()=>setTimeout(poolStep,7000))}

