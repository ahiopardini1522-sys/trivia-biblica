/* Trivia Bíblica · service worker. Cambia V en cada versión nueva (y APPV en app1.js: el armado avisa si no coinciden). */
const V="6.4.0",VER="trivia-biblica-v"+V,JS="./app.js?v="+V;
const CORE=["./","./index.html",JS,"./juegos.js?v="+V,"./juegos.css?v="+V,"./juegos-3d.js?v="+V,"./vendor/three.module.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==="navigate"){
    /* páginas: primero la red (para tener siempre la última versión); si tarda o no hay internet, la copia guardada */
    e.respondWith(new Promise(res=>{
      let done=false;const fallback=()=>caches.match("./index.html").then(c=>{if(!done&&c){done=true;res(c)}});
      const t=setTimeout(fallback,4000);
      fetch(r).then(n=>{clearTimeout(t);if(n.ok){const cp=n.clone();caches.open(VER).then(c=>c.put("./index.html",cp))}if(!done){done=true;res(n)}}).catch(()=>{clearTimeout(t);fallback().then(()=>{if(!done){done=true;res(Response.error())}})})}));
    return}
  /* el programa de la app (app.js?v=…): cada versión tiene su propio nombre, así que la copia guardada nunca queda vieja.
     Se entrega tal cual está en la caché y NO se vuelve a guardar: así el navegador conserva el código ya "preparado" y arranca más rápido */
  if(u.pathname.endsWith("/app.js")){
    e.respondWith(caches.match(r).then(c=>c||fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(VER).then(x=>x.put(r,cp))}return n})));
    return}
  /* resto de archivos: copia guardada al instante y se actualiza en segundo plano */
  e.respondWith(caches.match(r).then(c=>{const net=fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(VER).then(x=>x.put(r,cp))}return n}).catch(()=>c);return c||net}))});
