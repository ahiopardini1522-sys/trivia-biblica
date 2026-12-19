/* Solo va dentro de la APK (se carga antes que app.js): conecta la app con el teléfono.
   El WebView de Android no trae voz, «compartir» ni pantalla encendida; acá se agregan con los mismos nombres que usa el navegador. */
(function(){
"use strict";
const A=window.AndroidTB;if(!A)return;
const def=(o,k,v)=>{try{Object.defineProperty(o,k,{value:v,configurable:true,writable:true})}catch(e){}};

/* los archivos ya vienen en la APK: no hace falta service worker, y el de la web mezclaría versiones */
try{delete Navigator.prototype.serviceWorker}catch(e){}
def(navigator,"standalone",true); /* ya está instalada: no ofrecer «Instalar la app» */

/* voz */
let cur=null,n=0;
window.SpeechSynthesisUtterance=function(t){this.text=String(t);this.lang="es-AR";this.rate=1;this.pitch=1;this.voice=null;this.onend=this.onerror=null};
def(window,"speechSynthesis",{
  getVoices(){try{return JSON.parse(A.voces())}catch(e){return[]}},
  speak(u){cur={id:"v"+(++n),u};if(!A.decir(cur.id,u.text,u.lang||"es-AR",u.voice?u.voice.name:"",u.rate||1,u.pitch||1)){cur=null;if(u.onerror)u.onerror({})}},
  cancel(){cur=null;A.callar()},addEventListener(){},removeEventListener(){}});
window.__vozFin=id=>{if(cur&&cur.id===id){const u=cur.u;cur=null;if(u.onend)u.onend({})}};

/* compartir y copiar */
def(navigator,"canShare",()=>true);
def(navigator,"share",async d=>{
  const f=d.files&&d.files[0],t=[d.text,d.url].filter(Boolean).join("\n");let b="";
  if(f)b=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(",")[1]||"");r.onerror=no;r.readAsDataURL(f)});
  if(!A.compartir(t,b,f?f.name:"",f?f.type:""))throw new Error("no se pudo compartir")});
def(navigator,"clipboard",{writeText:async t=>{A.copiar(String(t))}});

/* pantalla encendida durante la partida */
def(navigator,"wakeLock",{request:async()=>{A.despierta(true);return{addEventListener(){},release:async()=>{A.despierta(false)}}}});

/* barras de arriba y de abajo del color del tema */
const m=document.querySelector('meta[name="theme-color"]');
if(m){const p=()=>{const c=m.content;A.barras(c,parseInt(c.slice(1,3),16)<128)};new MutationObserver(p).observe(m,{attributes:true});p()}

/* botón «atrás»: cierra la ventana abierta, vuelve al inicio o pregunta si salir de la partida. false = salir de la app */
window.__atras=()=>{
  const T=window.__tb;if(!T)return false;
  const dw=document.querySelector(".drw");if(dw){history.back();return true} /* menú lateral o accesos rápidos abiertos: se cierran */
  const o=document.getElementById("modal");
  if(o){const bs=o.querySelectorAll(".mbtns button"),g=o.querySelector(".mbtns button.ghost")||(bs.length===1?bs[0]:null);if(g){g.click();return true}}
  if(T.VIEW==="home")return false;
  if(history.state&&history.state.tb)history.back();else T.home();
  return true};

/* aviso de APK nueva: una vez por día mira la última publicada en GitHub (sin mandar ningún dato de la persona) */
addEventListener("load",()=>setTimeout(async()=>{try{
  const K="tb_apk_visto",hoy=new Date().toDateString();if(localStorage.getItem(K)===hoy)return;
  const r=await fetch("https://api.github.com/repos/ahiopardini1522-sys/trivia-biblica/releases/latest");if(!r.ok)return;
  const j=await r.json();localStorage.setItem(K,hoy);
  const c=+(/^apk-.*-(\d+)$/.exec(j.tag_name||"")||[])[1],a=(j.assets||[]).find(x=>/\.apk$/.test(x.name));
  if(a&&c>A.codigo()&&typeof window.toast==="function")window.toast("Hay una versión nueva de la app",{act:"Descargar",ms:15000,fn:()=>{location.href=a.browser_download_url}});
}catch(e){}},4000));
})();
