/* Prueba la APK de verdad en un Android emulado, manejando la pantalla por adb y la página por el depurador del WebView. */
const {execFileSync}=require("child_process"),fs=require("fs");
const APK=process.argv[2],P="io.github.ahiopardini.triviabiblica";
const adb=(...a)=>execFileSync("adb",a,{maxBuffer:1<<26}).toString().trim(),sh=c=>{try{return adb("shell",c)}catch(e){return""}};
const zz=ms=>new Promise(r=>setTimeout(r,ms));fs.mkdirSync("capturas",{recursive:true});
/* 6.9.0: mantiene vivo el proceso; sin esto, si el WebView deja de contestar, node terminaba «bien» a mitad de la prueba */
const VIVO=setInterval(()=>{},1<<30);
const foto=n=>fs.writeFileSync(`capturas/${n}.png`,execFileSync("adb",["exec-out","screencap","-p"],{maxBuffer:1<<26}));
let ws,id=0,esp={},errs=[],mal=0;
const ok=(n,v,x="")=>{console.log((v?"OK   ":"FALLA ")+n,x);if(!v)mal++};
async function conectar(){
  for(let i=0;i<60;i++){try{
    const pid=sh(`pidof ${P}`);if(!pid)throw 0;adb("forward","tcp:9222",`localabstract:webview_devtools_remote_${pid}`);
    const t=(await(await fetch("http://127.0.0.1:9222/json")).json()).find(x=>x.url.includes("trivia-biblica"));if(!t)throw 0;
    ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise((a,b)=>{ws.onopen=a;ws.onerror=b});
    ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&esp[d.id]){esp[d.id](d);delete esp[d.id]}if(d.method==="Runtime.exceptionThrown")errs.push(JSON.stringify(d.params.exceptionDetails).slice(0,300))};
    await cdp("Runtime.enable");if(await js("!!window.__tbOk"))return}catch(e){}await zz(1000)}
  throw new Error("la app no abrió")}
const cdp=(m,p={})=>new Promise((r,x)=>{const n=++id;esp[n]=r;ws.send(JSON.stringify({id:n,method:m,params:p}));setTimeout(()=>x(new Error("sin respuesta: "+m)),20000).unref()});
const js=async e=>{const r=await cdp("Runtime.evaluate",{expression:e,awaitPromise:true,returnByValue:true,userGesture:true});if(r.result.exceptionDetails)throw new Error(e.slice(0,80)+" → "+JSON.stringify(r.result.exceptionDetails).slice(0,300));return r.result.result.value};
const abrir=async()=>{sh(`am start -W -n ${P}/.MainActivity`);await conectar();await zz(1200)};
const toca=s=>js(`(()=>{const b=document.querySelector(${JSON.stringify(s)});if(!b)return false;b.click();return true})()`);
const est=()=>js("({v:__tb.VIEW,m:(document.querySelector('#modal h3')||{}).textContent||''})");
let FUERA=0;const atras=async()=>{const f=enfoque();if(!f.includes(P)){FUERA++;console.log("     (la app no estaba al frente: "+f.trim().slice(0,140)+")");if(/Not Responding/.test(f)){sh("am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS");sh("input keyevent 66")}sh("input keyevent 4");await zz(500);sh(`am start -n ${P}/.MainActivity`);await zz(1200)}sh("input keyevent 4");await zz(700)};
const enfoque=()=>sh("dumpsys window | grep -E 'mCurrentFocus'");
let ULT="";async function inicio(){const tr=[];for(let i=0;i<6;i++){const s=await est();tr.push(s.v+(s.m?"["+s.m+"]":"")+(await js("history.state?JSON.stringify(history.state):'-'"))+(await js("document.querySelector('.drw')?'drw':''")));if(s.v==="home"&&!s.m)return true;if(/Salir/.test(s.m)){await toca("#modal .btn.red");await zz(500)}else await atras()}ULT=tr.join(" > ");console.log("     recorrido:",ULT);return false}
(async()=>{
  sh("settings put secure immersive_mode_confirmations confirmed");
  sh("settings put global hide_error_dialogs 1");sh("am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS"); /* el emulador a veces muestra «no responde» de su propio lanzador y tapa la app */ /* el aviso del sistema de «pantalla completa» del emulador tapaba la app y se comía las teclas */
  adb("install","--no-incremental","-r",APK);
  sh("svc wifi disable");sh("svc data disable");await zz(3000);
  await abrir();await zz(4000);foto("01-primera-vez");
  ok("abre sin internet",true,await js("__tb.APPV+' · '+navigator.userAgent.match(/Chrome.[0-9]+/)[0]"));
  /* 6.10.0: 2191 preguntas; las partidas con semilla compartida usan las 1927 de siempre (compatibles con las versiones anteriores) */
  ok("2191 preguntas, 1927 compartidas en línea",(await js("__tb.QS.length"))===2191&&(await js("__tb.QSN.length"))===1927&&(await js("__tb.QSN.every((q,i)=>q===__tb.QS[i])")),await js("__tb.QS.length+'/'+__tb.QSN.length"));
  ok("no ofrece instalarse",!(await js("/Instalar la app/.test(document.body.innerText)")));
  /* 6.8.0 · NTV por medio de API.Bible: solo informa (no hace fallar la prueba si API.Bible no contesta) */
  try{
    if(!(await js("!!(window.AndroidTB&&AndroidTB.ntv&&AndroidTB.ntv())")))console.log("   NTV: esta APK no tiene la clave de API.Bible (muestra la Reina-Valera 1909)");
    else console.log("   NTV:",await js(`new Promise(ok=>{__tb.ntvGet("JHN.3.16").then(x=>ok(x?"lee Juan 3:16 bien · «"+x.t.slice(0,45)+"…» · aviso: "+(x.c||"(sin aviso)").slice(0,90):"no pudo leer Juan 3:16: "+(__tb.ntvC().id?"la NTV está, pero el pasaje no llegó":"la NTV no aparece entre las Biblias en español de la clave (hay que agregarla en API.Bible). Ve: "+((__tb.ntvC().seen||[]).join(", ")||"ninguna")))).catch(e=>ok("error: "+e))})`));
    if(await js("!!(window.AndroidTB&&AndroidTB.ntv&&AndroidTB.ntv())"))console.log("   NTV · API.Bible contesta a la lista de Biblias:",await js(`new Promise(ok=>{const prev=window.__ntvRes;
      window.__ntvRes=(i,st,b)=>{if(i==="diag"){window.__ntvRes=prev;ok(st+" · "+String(b).replace(/\\s+/g," ").slice(0,240))}else if(prev)prev(i,st,b)};
      AndroidTB.ntvPedir("diag","/v1/bibles?language=spa");setTimeout(()=>ok("sin respuesta en 15 s"),15000)})`));
    globalThis.NTV_DIAG=1;
  }catch(e){console.log("   NTV: no se pudo probar ("+e.message.slice(0,120)+")")}
  await js("(()=>{const i=document.querySelector('#modal input');if(i)i.value='Prueba'})()");await toca("#modal .btn.gold");await zz(600);foto("02-inicio");
  const JG=["saber","quien","completa","vf","ordena","batalla","detective","memoria","superv","torre","tesoro","enigma","viaje","error","carrera","libros","puertas","torneo"];
  for(const m of[...JG,"kd","daily","mix","duel","rush","az","esc","rt","rl","lib"]){
    if(JG.includes(m)){await js(m==="torre"?"__tb.jTower()":`__tb.jCover("${m}")`);await zz(600);if(m==="ordena")foto("portada-ordena");await toca("#jgo");await zz(900)}
    else{await js("__tb.modos()");await zz(500);await toca("#"+m);await zz(700)}let s=await est();
    if(s.m){await toca("#modal [data-l],#modal [data-lv],#modal .btn.gold");await zz(700);s=await est()}
    foto("modo-"+m);let resp=false;
    if(s.v==="play"&&await js("!!document.querySelector('#jbgo')")){await toca("#jbgo");await zz(600)}
    if(m==="ordena"){await js("document.querySelector('#opool [data-e]').click()");await zz(400);foto("modo-ordena-tarjeta")}
    if(m==="memoria"){await js("document.querySelectorAll('.jmc')[0].click()");await zz(500)}
    if(s.v==="play"){resp=await js("(()=>{const b=[...document.querySelectorAll('.opt,.tfb,button')].find(b=>b.classList.contains('opt')&&!b.disabled);if(b){b.click();return true}return false})()");await zz(m==="rush"?3500:900);if(resp)foto("modo-"+m+"-respuesta")}
    const an=await js("document.documentElement.scrollWidth-innerWidth");
    ok("modo "+m,s.v!=="home"&&an<=0,`pantalla ${s.v}${resp?" · respondió":""}`);
    ok("  atrás vuelve al inicio",await inicio())}
  /* ruletas de premios: sin internet, el giro diario avisa y no se gasta (la fecha la da Firebase) */
  await js("__tb.jWheels('d')");await zz(900);foto("07-ruleta");const h0=await js("__tb.D.phist.length");await toca("#jspin");await zz(9500);foto("07b-ruleta-sin-internet");
  ok("sin internet el giro diario avisa y no se gasta",(await js("__tb.D.phist.length"))===h0&&!(await js("__tb.D.rd"))&&/internet/i.test(await js("(document.querySelector('#modal h3')||{}).textContent||''")),await js("(document.querySelector('#modal h3')||{}).textContent"));
  await js("document.querySelector('#modal')&&document.querySelector('#modal').remove()");await inicio();
  await js("__tb.settings()");await zz(4000);foto("03-ajustes");await inicio();
  await toca("#mnu");await zz(900);foto("03b-menu");ok("el menú lateral se abre",await js("!!document.querySelector('.drw')"));await atras();ok("atrás cierra el menú",!(await js("!!document.querySelector('.drw')"))&&(await est()).v==="home");
  for(const st of["cel","gam","ele","com"]){await js(`__tb.D.set.st="${st}";__tb.settings("ap");document.querySelector('#sSt [data-v="${st}"]').click()`);await zz(1500);foto("03c-estilo-"+st);if(st==="cel")console.log("     muestra de estilo:",await js("(()=>{const i=document.querySelector('#sSt i');const c=i&&getComputedStyle(i);return c?c.backgroundImage.slice(0,40)+' '+c.height:'no está'})()"));ok("estilo "+st,(await js("document.documentElement.dataset.st"))===st)}
  await inicio();
  const voces=await js("speechSynthesis.getVoices().length");
  console.log("     voces en español del emulador:",voces,"| acepta leer:",await js("new Promise(r=>{const u=new SpeechSynthesisUtterance('Hola');u.onend=()=>r('terminó');u.onerror=()=>r('sin motor de voz');speechSynthesis.speak(u);setTimeout(()=>r('sin aviso de fin'),8000)})"));
  await toca("#vsh");await zz(2500);foto("04-versiculo");await toca("#modal .btn.gold");await zz(3000);foto("05-compartir");
  const f=enfoque();ok("compartir abre el menú de Android",/Chooser|Resolver|intentresolver/i.test(f),f);sh("input keyevent 4");await zz(1200);await inicio();
  await js("__tb.stats()");await zz(800);foto("08-perfil");await toca("#jpav");await zz(2500);foto("06-foto");const g=enfoque();ok("la foto de perfil abre la galería",!g.includes(P),g);sh("input keyevent 4");await zz(1500);
  await js("navigator.clipboard.writeText('hola')");ok("copiar",true);
  await inicio();const n0=await js("__tb.D.name");
  await atras();ok("atrás en el inicio sale de la app",!enfoque().includes(P),enfoque());
  ws.close();sh(`am force-stop ${P}`);adb("install","-r",APK);await abrir();
  ok("guarda el progreso al cerrar y reinstalar encima",(await js("__tb.D.name"))===n0&&!!n0,n0);
  sh("svc wifi enable");sh("svc data enable");
  let red=false;for(let i=0;i<20&&!red;i++){await zz(2000);red=await js("fetch('https://api.github.com/repos/ahiopardini1522-sys/trivia-biblica',{cache:'no-store'}).then(r=>true,()=>false)")}
  console.log("     internet en el emulador:",red);
  if(red){ /* una sala de prueba en la base del juego; se sale y se borra lo creado */
    await js("__tb.modos()");await zz(500);await toca("#onl");await zz(900);
    await js("(()=>{const r=Math.random().toString(36).slice(2,10);document.querySelector('#cd').value='prueba'+r;document.querySelector('#pw').value=r;document.querySelector('#cr').click()})()");await zz(6000);
    const s=await est();foto("07-sala");ok("la sala no muestra código",!(await js("document.body.innerText.includes('${')")));console.log("     sala en línea:",s.v==="lobby"?"se creó bien":"NO se pudo crear → "+await js("(document.querySelector('#msg')||{}).textContent"));
    await inicio();await zz(1500);
    /* con internet, el giro diario usa la fecha de Firebase y da el premio */
    await js("__tb.jWheels('d')");await zz(900);const h1=await js("__tb.D.phist.length");await toca("#jspin");await zz(9000);foto("07c-ruleta-premio");
    ok("con internet el giro diario da y guarda un premio",(await js("__tb.D.phist.length"))===h1+1&&!!(await js("__tb.D.rd")),await js("(__tb.D.phist[0]||{}).t"));
    await js("document.querySelector('#modal')&&document.querySelector('#modal').remove()");await inicio();
    if(globalThis.NTV_DIAG)console.log("   NTV · otra vez, con la red ya lista:",await js(`new Promise(ok=>{const prev=window.__ntvRes;
      window.__ntvRes=(i,st,b)=>{if(i==="diag2"){window.__ntvRes=prev;let t=String(b);try{const L=JSON.parse(t).data||[];t=L.map(x=>x.abbreviationLocal||x.abbreviation).join(", ")}catch(e){t=t.replace(/\\s+/g," ").slice(0,200)}ok(st+" · "+t)}else if(prev)prev(i,st,b)};
      AndroidTB.ntvPedir("diag2","/v1/bibles?language=spa");setTimeout(()=>ok("sin respuesta en 15 s"),15000)})`));
    console.log("     reglas del Firebase real:",await js("fetch('https://trivia-biblica-ea536-default-rtdb.firebaseio.com/rooms.json?shallow=true',{cache:'no-store'}).then(r=>r.status===401?'SEGURAS (sin sesión no se lee nada)':r.status===200?'ABIERTAS (cualquiera puede leer y escribir)':'respuesta '+r.status,()=>'no se pudo consultar')"));
    console.log("     sesión anónima en el Firebase real:",await js("FBA.ready().then(()=>FBA.tok?'activada':'NO activada')"));
    await js("fbf(frUrl('pr-'+__tb.D.fid,__tb.D.fid),{method:'DELETE'}).then(()=>1,()=>0)");
    await js("FBA.tok?fetch('https://identitytoolkit.googleapis.com/v1/accounts:delete?key='+FBA.K,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:FBA.tok})}).then(()=>1,()=>0):0")} /* se borra el usuario de prueba */
  ws.close();sh(`am start -a android.intent.action.VIEW -d 'https://ahiopardini1522-sys.github.io/trivia-biblica/#sala=abc&clave=xyz' ${P}`);await conectar();await zz(1500);
  ok("abre un enlace de sala",(await est()).v==="menu"&&(await js("(document.querySelector('#cd')||{}).value"))==="abc");
  ok("sin errores en la app",!errs.length,errs.join("\n"));
  try{ws.close()}catch(e){}sh(`am force-stop ${P}`);
  /* 6.9.0 · firma: la APK nueva tiene que instalarse ENCIMA de la última publicada sin perder lo guardado
     (con la misma firma o con la firma nueva y su linaje). Va al final: después de desinstalar, el WebView del emulador a veces no vuelve a contestar. */
  const VIEJA=process.env.APK_VIEJA;
  const abrir2=async q=>{await zz(2500);try{await abrir()}catch(e){ /* el emulador a veces tarda: se cuenta qué pasó y se intenta otra vez */
    console.log(`     (${q}: no abrió a la primera · ${enfoque().trim().slice(0,140)} · proceso: ${sh(`pidof ${P}`)||"ninguno"})`);foto("actualizar-"+q);
    sh(`am force-stop ${P}`);await zz(3000);await abrir()}};
  if(VIEJA&&fs.existsSync(VIEJA)){
    try{console.log("     desinstalar:",sh(`pm uninstall ${P}`));console.log("     instalar la anterior:",adb("install","--no-incremental",VIEJA).replace(/\s+/g," ").slice(-60));await abrir2("anterior");
      await js("(()=>{const D=__tb.D;D.name='Prueba de firma';D.coins=4321;localStorage.setItem('tb',JSON.stringify(D));return 1})()");
      await zz(7000);ws.close();sh(`am force-stop ${P}`); /* el WebView guarda en el disco unos segundos después */
      let inst="";try{inst=adb("install","--no-incremental","-r",APK)}catch(e){inst=String(e.stderr||e.message||e)}
      ok("se instala encima de la última APK publicada",/Success/.test(inst),inst.replace(/\s+/g," ").slice(0,200));
      if(/Success/.test(inst)){await abrir2("nueva");const d=await js("({n:__tb.D.name,c:__tb.D.coins,v:__tb.APPV})");ok("después de actualizar sigue el progreso",d.n==="Prueba de firma"&&d.c===4321,JSON.stringify(d));ws.close();sh(`am force-stop ${P}`)}
    }catch(e){ok("se instala encima de la última APK publicada",false,String(e.message||e).slice(0,200))}
  }else console.log("     (no hay APK anterior para probar la actualización)");
  console.log(mal?`\n${mal} pruebas fallaron`:"\nTodo pasó");process.exit(mal?1:0)
})().catch(e=>{console.error("FALLA",e);try{foto("error")}catch(x){}process.exit(1)});
