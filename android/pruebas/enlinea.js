/* Juego en línea contra el simulador oficial de Firebase (Auth + Realtime Database) con las reglas de firebase-reglas.json */
const {chromium}=require("playwright"),fs=require("fs");
const DB="http://127.0.0.1:9000",NS="trivia-biblica-ea536-default-rtdb",AU="http://127.0.0.1:9099/",zz=ms=>new Promise(r=>setTimeout(r,ms));
let mal=0;const ok=(n,v,x="")=>{console.log((v?"OK   ":"FALLA ")+n,x);if(!v)mal++};
const reglas=async t=>{const r=await fetch(`${DB}/.settings/rules.json?ns=${NS}`,{method:"PUT",headers:{Authorization:"Bearer owner"},body:t});return[r.status,await r.text()]};
const dueno=async p=>(await fetch(`${DB}/${p}.json?ns=${NS}`,{headers:{Authorization:"Bearer owner"}})).json();
const espera=async(p,e,ms=15000)=>{for(let t=0;t<ms;t+=300){if(await p.evaluate(e).catch(()=>0))return true;await zz(300)}return false};
const PIC="data:image/jpeg;base64,"+"/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=";
(async()=>{
  const br=await chromium.launch({executablePath:"/usr/bin/google-chrome"}),errs=[];
  const jug=async(n,port=8123,auth=AU)=>{const c=await br.newContext({viewport:{width:412,height:915},serviceWorkers:"block"});
    await c.addInitScript(`window.__TB_FB="${DB}";window.__TB_NS="${NS}";window.__TB_AUTH="${auth}";window.__TB_FRPOLL=1500;window.__TB_FRBEAT=3000;`+(port===8123?"":`
      const f0=window.fetch;window.fetch=(u,o)=>f0(String(u).startsWith("${DB}")?u+"?ns=${NS}":u,o);const E0=window.EventSource;window.EventSource=function(u){return new E0(u+"?ns=${NS}")};`));
    const p=await c.newPage();p.on("pageerror",e=>errs.push(n+": "+e.message));await p.goto(`http://127.0.0.1:${port}/index.html`);await zz(700);
    await p.evaluate(n=>{const o=document.querySelector("#modal");if(o)o.remove();__tb.D.name=n;__tb.home()},n);return p};
  const sala=async(p,cd,host)=>{await p.evaluate(([cd,host])=>{__tb.lobby();document.querySelector("#cd").value=cd;document.querySelector("#pw").value="clave1";document.querySelector(host?"#cr":"#jn").click()},[cd,host]);return espera(p,"__tb.VIEW==='lobby'")};
  const partida=async(t,a,b,cd)=>{
    ok(t+": crear sala",await sala(a,cd,true));ok(t+": el amigo entra",await sala(b,cd,false));
    ok(t+": se ven los dos",await espera(a,"__tb.RM.peers().length===2")&&await espera(b,"__tb.RM.peers().length===2"));
    ok(t+": empieza para los dos",await espera(a,"(()=>{const s=document.querySelector('#st');if(s&&!s.disabled){s.click();return true}return false})()")&&await espera(a,"__tb.VIEW==='play'")&&await espera(b,"__tb.VIEW==='play'"));
    ok(t+": mismas preguntas",(await a.evaluate("__tb.G.q.q"))===(await b.evaluate("__tb.G.q.q")));
    await a.evaluate("[...document.querySelectorAll('.opt')].forEach((b,i)=>0)||document.querySelectorAll('.opt')[0].click()");
    ok(t+": el avance de uno le llega al otro",await espera(b,"__tb.RM.peers().some(p=>!p.isMe&&p.presence.i>0)")||await b.evaluate("JSON.stringify(__tb.RM.peers().map(p=>p.presence))").then(x=>{console.log(x);return false}))};

  /* ---- reglas abiertas (las de hoy): la versión nueva convive con la anterior y sin sesión anónima ---- */
  const AB='{"rules":{"rooms":{"$room":{".read":true,"$player":{".write":true}}}}}';
  console.log("reglas abiertas",await reglas(AB));
  {const a=await jug("Nuevo"),v=await jug("Viejo",8124);await partida("abiertas, 4.13 con 4.12.1",a,v,"mezcla");await a.context().close();await v.context().close();
   const s=await jug("SinSes",8123,"http://127.0.0.1:9/"),b=await jug("Otro");await partida("abiertas, uno sin sesión",s,b,"sinses");ok("  de verdad no tenía sesión",!(await s.evaluate("FBA.tok")));await s.context().close();await b.context().close()}

  /* ---- reglas seguras ---- */
  const rr=await reglas(fs.readFileSync("firebase-reglas.json","utf8"));ok("Firebase acepta las reglas",rr[0]===200,rr[1]);
  const a=await jug("Ana"),b=await jug("Beto"),x=await jug("Intruso");
  await a.evaluate(p=>{__tb.D.picS=p},PIC);
  await partida("seguras",a,b,"iglesia1");
  ok("la foto llega",await espera(b,"Object.values(__tb.PICS).some(p=>p.u)"));
  await b.evaluate("__tb.chSend?__tb.chSend('hola'):0");ok("el chat llega",await espera(a,"JSON.stringify(__tb.RM.peers().map(p=>p.presence.ch||0)).includes('hola')"));
  const uid=await a.evaluate("FBA.uid"),t0=await a.evaluate("FBA.tok");await a.evaluate("FBA.exp=0");await zz(9500);
  ok("la sesión se renueva sola y sigue siendo la misma",(await a.evaluate("FBA.uid"))===uid&&(await a.evaluate("FBA.exp>Date.now()&&__tb.RM.ok()")),(await a.evaluate("FBA.tok"))!==t0?"":"(mismo token)");

  /* amigos */
  for(const p of[a,b,x])await p.evaluate("__tb.frEnsure()");await zz(2500);
  const ca=await a.evaluate("__tb.D.fid"),cb=await b.evaluate("__tb.D.fid");
  ok("mi código queda a mi nombre",((await dueno(`rooms/pr-${ca}/${ca}`))||{}).u===uid);
  ok("mandar pedido de amistad",await a.evaluate(c=>frSend(c,"f"),cb));ok("el pedido llega",await espera(b,"Object.keys(__tb.REQS).length===1"));
  await b.evaluate("reqAccept(Object.values(__tb.REQS)[0])");await zz(1500);ok("aceptar lo borra del buzón",!(await dueno(`rooms/fr-${cb}`)));
  ok("mandar invitación",await a.evaluate(c=>frSend(c,"i",{s:"iglesia1",p:"clave1",m:"q"}),cb));ok("la invitación llega",await espera(b,"Object.keys(__tb.INVS).length===1"));
  await b.evaluate("frAdd('"+ca+"','Ana')");await b.evaluate("frStatusAll()");ok("ve al amigo en línea",await b.evaluate(c=>frOn({i:c}),ca));
  /* ranking semanal: Ana suma puntos y Beto la ve en su tabla */
  await a.evaluate("(()=>{__tb.jWkPts();__tb.D.pts+=480;__tb.D.wk={id:__tb.jWkId(),b:__tb.D.pts-480}})()");await a.evaluate("frBeat()");await zz(800);
  await b.evaluate("__tb.jRanking()");ok("ranking: Beto ve los puntos de Ana de esta semana",await espera(b,"[...document.querySelectorAll('.jrkl>div')].some(d=>/Ana/.test(d.textContent)&&/480/.test(d.textContent))"),await b.evaluate("(document.querySelector('.jrkl')||{}).textContent"));
  /* giro diario con la fecha del servidor (Firebase), no la del celular */
  {const t=await a.evaluate("__tb.jServerNow()");ok("giro diario: Firebase da la hora",typeof t==="number"&&Math.abs(t-Date.now())<120000,t);
   await zz(1500);ok("giro diario: no queda nada guardado de la consulta",!(await dueno("rooms/trivia-hora")));
   await a.evaluate("(()=>{__tb.D.pts=60000;__tb.D.rd='';__tb.jWheels('d')})()");const h=await a.evaluate("__tb.D.phist.length");
   await a.evaluate("document.querySelector('#jspin').click()");ok("giro diario: con internet da el premio",await espera(a,"__tb.D.phist.length==="+(h+1)));
   await zz(800);await a.evaluate("document.querySelector('#modal')&&document.querySelector('#modal').remove()");
   await a.evaluate("__tb.jDoSpin(__tb.J_WH[0])");await zz(1500);ok("giro diario: el mismo día del servidor no da otro",(await a.evaluate("__tb.D.phist.length"))===h+1)}

  /* el intruso conoce TODO (sala, códigos, ids) y aun así no puede tocar lo ajeno */
  const room=await a.evaluate("__tb.RM.name"),ida=await a.evaluate("__tb.RM.id");
  const in_=(ruta,o)=>x.evaluate(async([u,o])=>{await FBA.ready();return(await fetch(fbq(FBURL+"/"+u+".json"),o)).status},[ruta,o]);
  const J=o=>JSON.stringify(o),T={".sv":"timestamp"},no=async(n,r,o)=>{const s=await in_(r,o);ok("intruso NO puede "+n,s===401,s)};
  const uidx=await x.evaluate("FBA.uid"),cx=await x.evaluate("__tb.D.fid");
  await no("cambiar los puntos de otro",`rooms/${room}/${ida}`,{method:"PATCH",body:J({score:9999,t:T})});
  await no("echar a otro de la sala",`rooms/${room}/${ida}`,{method:"DELETE"});
  await no("borrar la sala entera",`rooms/${room}`,{method:"DELETE"});
  await no("cambiar la foto de otro",`rooms/${room}-av/${ida}`,{method:"PUT",body:J("x")});
  await no("ver la lista de salas",`rooms`);await no("leer toda la base","");
  await no("leer el buzón de otro",`rooms/fr-${cb}`);
  await no("borrar invitaciones ajenas",`rooms/fr-${cb}/${ca}-i`,{method:"DELETE"});
  await no("invitar haciéndose pasar por otro",`rooms/fr-${cb}/${ca}-i`,{method:"PUT",body:J({k:"i",c:ca,n:"Ana",t:T,s:"trampa",p:"x"})});
  await no("quedarse con el código de otro",`rooms/pr-${ca}/${ca}`,{method:"PUT",body:J({u:uidx,n:"Yo",t:T,o:1})});
  await no("escribir en otro lado de la base","otra/cosa",{method:"PUT",body:"1"});
  await no("guardar textos enormes",`rooms/trivia-zz/${uidx}-1`,{method:"PUT",body:J("x".repeat(20000))});
  ok("el intruso sí puede usar lo suyo",(await in_(`rooms/trivia-zz/${uidx}-1`,{method:"PUT",body:J({t:T})}))===200&&(await in_(`rooms/fr-${cx}`))===200);
  const sin=await fetch(`${DB}/rooms/${room}.json?ns=${NS}`);ok("sin sesión no se lee nada",sin.status===401,sin.status);

  /* salir limpia; al volver a abrir es la misma persona */
  await a.evaluate("goHome();stopAll()");await zz(1500);const q=await dueno("rooms/"+room);ok("al salir se borra de la sala",!q||!q[ida]);ok("y su foto también",!((await dueno("rooms/"+room+"-av"))||{})[ida]);
  await a.reload();await zz(3500);ok("al volver a abrir conserva su identidad",(await a.evaluate("FBA.uid"))===uid&&(await a.evaluate("__tb.D.fid"))===ca);
  /* otros modos en línea con las reglas seguras */
  await b.evaluate("goHome();stopAll()");await zz(800);
  /* Carrera contra el tiempo en línea: mismas preguntas y opciones, el rival se ve en la pista, clasificación al final */
  {await a.evaluate("MODE='k'");ok("carrera: sala",await sala(a,"carrera1",true)&&await sala(b,"carrera1",false)&&await espera(a,"__tb.RM.peers().length===2"));
   ok("carrera: el modo se ve en la sala",await espera(b,"document.body.textContent.includes('Carrera contra el tiempo')"));
   ok("carrera: empieza para los dos",await espera(a,"(()=>{const s=document.querySelector('#st');if(s&&!s.disabled){s.click();return true}return false})()")&&await espera(a,"__tb.VIEW==='play'&&!!__tb.J_K&&__tb.J_K.on")&&await espera(b,"__tb.VIEW==='play'&&!!__tb.J_K&&__tb.J_K.on"));
   const opc=p=>p.evaluate("document.querySelector('.qtx').textContent+'|'+[...document.querySelectorAll('.jbo2')].map(x=>x.textContent).join('|')");
   ok("carrera: misma pregunta y mismas opciones",(await opc(a))===(await opc(b)),await opc(a));
   for(let k=0;k<4;k++){await a.evaluate("(()=>{const K=__tb.J_K,q=[...K.used].pop();const bs=[...document.querySelectorAll('.jbo2')];const g=bs.find(x=>QS.find(z=>z.id===q).a===x.textContent)||bs[0];g.click()})()");await zz(500)}
   ok("carrera: el rival aparece en la pista del otro",await espera(b,"(()=>{const r=document.querySelector('#jtrack .jriv');return !!r})()")&&await espera(b,"__tb.RM.peers().some(p=>!p.isMe&&p.presence.i>0)"));
   for(const p of[a,b])await p.evaluate("Tm.stop();jCarEnd()");
   ok("carrera: los dos ven la clasificación",await espera(a,"__tb.VIEW==='result'&&document.querySelectorAll('#rk div').length>=2")&&await espera(b,"__tb.VIEW==='result'&&document.querySelectorAll('#rk div').length>=2"));
   ok("carrera: la clasificación pone primero a quien sumó más",await espera(b,"(()=>{const d=document.querySelector('#rk div');return !!d&&d.textContent.includes('Ana')})()"),await b.evaluate("(document.querySelector('#rk')||{}).textContent"));
   for(const p of[a,b])await p.evaluate("goHome();stopAll()");await zz(1200)}
  for(const[m,n]of[["r","ruleta"],["t","equipos"],["w","torneo"]]){
    await a.evaluate(m=>{MODE=m},m);ok(n+": sala",await sala(a,"modo"+m,true)&&await sala(b,"modo"+m,false)&&await espera(a,"__tb.RM.peers().length===2"));
    ok(n+": empieza para los dos",await espera(a,"(()=>{const s=document.querySelector('#st');if(s&&!s.disabled){s.click();return true}return false})()")&&await espera(a,"__tb.VIEW==='play'")&&await espera(b,"__tb.VIEW==='play'"));
    for(const p of[a,b])await p.evaluate("goHome();stopAll()");await zz(1200)}
  ok("sin errores en la app",!errs.length,errs.join("\n"));
  console.log(mal?`\n${mal} pruebas fallaron`:"\nTodo pasó (en línea)");process.exit(mal?1:0)
})().catch(e=>{console.error("FALLA",e);process.exit(1)});
