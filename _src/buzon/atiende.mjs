// Buzón cifrado entre el panel del abogado y la app del cliente.
// El servidor solo guarda textos cifrados: no conoce la clave del panel ni la de cada causa.
// Huella del enlace de un solo uso con que se crea la clave del panel. El enlace no está en este repositorio.
const ALTA='38f7c3628e0cb23e49e10c84e7780f4df5e2ef1c1dd3320a8d98f58afcb05af8';
const ID=/^[A-Za-z0-9_-]{22}$/,TOPE=400000,CADA=15*60e3;
const hex=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
// Compara huellas sin revelar por el tiempo en qué letra difieren
const igual=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
const res=(c,o,x)=>new Response(o===undefined?null:JSON.stringify(o),{status:c,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','x-robots-tag':'noindex',...x}});
const LIBRE={'access-control-allow-origin':'*'},PASE={...LIBRE,'access-control-allow-methods':'GET, POST, PUT, DELETE','access-control-allow-headers':'content-type, authorization','access-control-max-age':'86400'};
const txt=(v,n)=>typeof v==='string'&&v.length>0&&v.length<=n,caja=(o,n)=>o&&txt(o.iv,40)&&txt(o.ct,n);
async function cuerpo(r){const t=await r.text();if(t.length>TOPE)throw 413;try{const o=JSON.parse(t);if(o&&typeof o==='object')return o}catch{}throw 400}
export async function atiende(r,{S,ip,alta=ALTA}){
 const u=new URL(r.url),[,,zona,a,b]=u.pathname.split('/'),M=r.method;
 try{
  if(zona==='caso'){
   if(M==='OPTIONS')return res(204,undefined,PASE);
   if(!ID.test(a||''))return res(404,{e:'no'},LIBRE);
   if(M==='GET'&&!b){const c=await S.get('caso/'+a,{type:'json'});if(!c)return res(404,{e:'no'},LIBRE);
    // ?n: número de lo último que el abogado envió. ?a: lo último que escribió el cliente. Solo números.
    const s=u.searchParams;if(s.has('n')||s.has('a')){const m=await charla(S,a),q=de=>m.m.reduce((x,y)=>y.de===de&&y.t>x?y.t:x,0);return res(200,{n:s.has('a')?q('c'):Math.max(c.n,q('a'))},LIBRE)}
    return res(200,{n:c.n,iv:c.iv,ct:c.ct},LIBRE)}
   if(b==='msj'){if(!await S.get('caso/'+a,{type:'json'}))return res(404,{e:'no'},LIBRE);if(M==='GET')return res(200,await charla(S,a),LIBRE);
    if(M==='POST'){const o=await cuerpo(r);if(!caja(o,6000))return res(400,{e:'datos'},LIBRE);const n=await agrega(S,a,'c',o);return n?res(200,{t:n},LIBRE):res(429,{e:'espera'},LIBRE)}}
   if(M==='POST'&&b==='leido'){const o=await cuerpo(r);if(!await S.get('caso/'+a,{type:'json'}))return res(404,{e:'no'},LIBRE);await lee1(S,a,'lc',o.t);return res(200,{ok:1},LIBRE)}
   // El cliente avisa que vio la novedad número n. Solo queda ese número y la fecha.
   if(M==='POST'&&b==='visto'){const o=await cuerpo(r),c=await S.get('caso/'+a,{type:'json'});if(!c)return res(404,{e:'no'},LIBRE);const v=await S.get('visto/'+a,{type:'json'});if(o.n===c.n&&(!v||v.n!==c.n))await S.setJSON('visto/'+a,{n:c.n,t:Date.now()});return res(200,{ok:1},LIBRE)}
   if((M==='PUT'||M==='DELETE')&&!b){const d=esCuenta(r)?(await cuenta(r,S,ip)).c.did:(await dueno(r,S,ip),''),c=await S.get('caso/'+a,{type:'json'});
    if(c&&(c.d||'')!==d)return res(403,{e:'ajena'},LIBRE);
    if(M==='DELETE'){await borraCaso(S,a);return res(200,{ok:1},LIBRE)}
    const o=await cuerpo(r);if(!Number.isSafeInteger(o.n)||!caja(o,6000))return res(400,{e:'datos'},LIBRE);if(c&&c.n>=o.n)return res(409,{e:'antiguo'},LIBRE);await S.setJSON('caso/'+a,{n:o.n,iv:o.iv,ct:o.ct,...(d?{d}:{})});return res(200,{ok:1},LIBRE)}
   return res(405,{e:'metodo'},LIBRE)}
  // Conteo de toques en WhatsApp, teléfono y correo: solo suma. No guarda la conexión ni nada de la persona.
  if(zona==='clic'){if(M!=='POST')return res(405,{e:'metodo'});if(r.headers.get('origin')!==u.origin)return res(403,{e:'no'});
   const o=await cuerpo(r);if(!['whatsapp','telefono','correo'].includes(o.q)||!/^\/[a-z0-9\/.-]{0,60}$/.test(o.p||'')||!/^[a-z0-9-]{1,40}$/.test(o.o||''))return res(400,{e:'datos'});
   const d=new Date().toLocaleDateString('en-CA',{timeZone:'America/Santiago'}),k='clics/'+d.slice(0,7),c=[d,o.q,o.p,o.o].join('|');
   for(let i=0;i<4;i++){const w=await S.getWithMetadata(k,{type:'json'}),m=w?.data||{};if(!m[c]&&Object.keys(m).length>=3000)return res(204);if(m[c]>=5000)return res(204);m[c]=(m[c]||0)+1;if((await S.setJSON(k,m,w?{onlyIfMatch:w.etag}:{onlyIfNew:true})).modified)break}
   return res(204)}
  if(zona==='despacho')return await despacho(r,{S,ip,alta,M,a,b});
  if(zona==='panel'){
   if(M==='POST'&&a==='clics'){await dueno(r,S,ip);const h=new Date(),L=[0,1,2].map(i=>new Date(Date.UTC(h.getUTCFullYear(),h.getUTCMonth()-i,1)).toISOString().slice(0,7));return res(200,Object.assign({},...await Promise.all(L.map(async x=>await S.get('clics/'+x,{type:'json'})||{}))))}
   if(M==='GET'&&!a){const p=await S.get('panel',{type:'json'});return res(200,p?{alta:false,sal:p.sal,salR:p.salR}:{alta:true})}
   if(M==='POST'&&a==='alta'){await freno(S,ip);const o=await cuerpo(r);if(!igual(await hex(String(o.ficha||'')),alta)){await falla(S,ip);return res(403,{e:'enlace'})}
    if(!txt(o.sal,60)||!txt(o.salR,60)||!txt(o.auth,90)||!txt(o.authR,90)||!caja(o.wP,200)||!caja(o.wR,200)||!caja(o.datos,1000))return res(400,{e:'datos'});
    const w=await S.setJSON('panel',{sal:o.sal,salR:o.salR,hA:await hex(o.auth),hR:await hex(o.authR),wP:o.wP,wR:o.wR},{onlyIfNew:true});if(!w.modified)return res(409,{e:'ya'});await S.setJSON('datos',o.datos);return res(200,{ok:1})}
   if(M==='POST'&&a==='entra'){const{p,rec}=await dueno(r,S,ip,true),d=await S.getWithMetadata('datos',{type:'json'});return res(200,{w:rec?p.wR:p.wP,datos:d.data,v:d.etag})}
   // Cambio de clave: con la clave actual o con el código de respaldo
   if(M==='POST'&&a==='clave'){const{p}=await dueno(r,S,ip,true),o=await cuerpo(r);if(!txt(o.sal,60)||!txt(o.auth,90)||!caja(o.wP,200))return res(400,{e:'datos'});await S.setJSON('panel',{...p,sal:o.sal,hA:await hex(o.auth),wP:o.wP});return res(200,{ok:1})}
   if(M==='PUT'&&a==='datos'){await dueno(r,S,ip);const o=await cuerpo(r);if(!caja(o.datos,TOPE)||!txt(o.v,200))return res(400,{e:'datos'});const w=await S.setJSON('datos',o.datos,{onlyIfMatch:o.v});return w.modified?res(200,{v:w.etag}):res(409,{e:'otro'})}
   if(M==='POST'&&a==='vistos'){await dueno(r,S,ip);const o=await cuerpo(r),L=(Array.isArray(o.ids)?o.ids:[]).filter(i=>typeof i==='string'&&ID.test(i)).slice(0,300);return res(200,Object.fromEntries(await Promise.all(L.map(async i=>[i,await S.get('visto/'+i,{type:'json'})]))))}
   return res(405,{e:'metodo'})}
  return res(404,{e:'no'})
 }catch(e){if(typeof e==='number')return res(e,{e:e===401?'clave':e===429?'espera':'datos'},['caso','despacho'].includes(zona)?LIBRE:{});console.error('buzon',e&&e.name);return res(500,{e:'falla'},LIBRE)}}
// Intentos fallidos: 10 por conexión cada 15 minutos, y un tope general amplio
const huella=async ip=>'freno/'+(await hex('buzon '+ip)).slice(0,24);
const lee=async(S,k)=>{const f=await S.get(k,{type:'json'});return f&&Date.now()-f.t<CADA?f:{c:0,t:Date.now()}};
async function freno(S,ip){if((await lee(S,await huella(ip))).c>=10||(await lee(S,'freno/todos')).c>=300)throw 429}
async function falla(S,ip){for(const k of[await huella(ip),'freno/todos']){const f=await lee(S,k);await S.setJSON(k,{c:f.c+1,t:f.t})}}
async function dueno(r,S,ip,conRespaldo){await freno(S,ip);const p=await S.get('panel',{type:'json'}),h=(r.headers.get('authorization')||'').match(/^(Clave|Respaldo) ([A-Za-z0-9_-]{20,90})$/);
 if(p&&h){const x=await hex(h[2]);if(h[1]==='Clave'&&igual(x,p.hA))return{p};if(conRespaldo&&h[1]==='Respaldo'&&igual(x,p.hR))return{p,rec:true}}
 await falla(S,ip);throw 401}

// ---------- mensajes entre abogado y cliente, cifrados con la llave de la causa ----------
const charla=async(S,id)=>await S.get('msj/'+id,{type:'json'})||{m:[],lc:0,la:0};
const cambia=async(S,k,fn)=>{for(let i=0;i<6;i++){const w=await S.getWithMetadata(k,{type:'json'}),[v,x]=fn(w?.data||null);if(v===undefined)return x;if((await S.setJSON(k,v,w?{onlyIfMatch:w.etag}:{onlyIfNew:true})).modified)return x}throw 500};
// Hasta 30 mensajes cada 10 minutos por lado; se conservan los últimos 300
const agrega=(S,id,de,o)=>cambia(S,'msj/'+id,v=>{v=v||{m:[],lc:0,la:0};const h=Date.now();if(v.m.filter(x=>x.de===de&&h-x.t<6e5).length>=30)return[undefined,0];const t=Math.max(h,(v.m.at(-1)?.t||0)+1);v.m=[...v.m,{de,t,iv:o.iv,ct:o.ct}].slice(-300);v[de==='c'?'lc':'la']=t;return[v,t]});
const lee1=(S,id,k,t)=>cambia(S,'msj/'+id,v=>{const u=v?.m.at(-1)?.t||0;if(!v||!Number.isSafeInteger(t)||t>u||v[k]>=t)return[undefined];v[k]=t;return[v]});
const borraCaso=async(S,id)=>{for(const k of['caso/','visto/','msj/'])await S.delete(k+id)};
// ---------- cuentas de abogados y estudios ----------
// Una cuenta se reconoce por la huella de su correo: el correo no se guarda.
const esCuenta=r=>/^(Cuenta|Codigo) /.test(r.headers.get('authorization')||'');
async function cuenta(r,S,ip,conCodigo){await freno(S,ip);const h=(r.headers.get('authorization')||'').match(/^(Cuenta|Codigo) ([A-Za-z0-9_-]{22})\.([A-Za-z0-9_-]{20,90})$/),c=h&&await S.get('u/'+h[2],{type:'json'});
 if(c){const x=await hex(h[3]);if(h[1]==='Cuenta'&&igual(x,c.hA))return{c,uid:h[2]};if(conCodigo&&h[1]==='Codigo'&&igual(x,c.hR))return{c,uid:h[2],rec:true}}
 await falla(S,ip);throw 401}
const SEM=7*864e5;
async function despacho(r,{S,ip,alta,M,a,b}){
 if(M==='OPTIONS')return res(204,undefined,PASE);const ya=(c,o)=>res(c,o,LIBRE);
 // Si la cuenta no existe responde igual, para no revelar quién está inscrito
 if(M==='GET'&&a==='sal'&&ID.test(b||'')){const c=await S.get('u/'+b,{type:'json'});if(c)return ya(200,{sal:c.sal,salR:c.salR});
  const p=await cambia(S,'pimienta',v=>v?[undefined,v]:(v=crypto.randomUUID(),[v,v])),f=async x=>btoa(String.fromCharCode(...(await hex(p+x+b)).slice(0,32).match(/../g).map(y=>parseInt(y,16)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return ya(200,{sal:await f('s'),salR:await f('r')})}
 if(M!=='POST'&&M!=='PUT'&&M!=='DELETE')return ya(405,{e:'metodo'});
 // Abre una invitación de equipo: entrega la llave envuelta, que solo se abre con la parte del enlace que no viaja
 if(M==='POST'&&a==='invitacion'){await freno(S,ip);const o=await cuerpo(r),i=await S.get('inv/'+await hex(String(o.ficha||'')),{type:'json'});if(!i||i.v<Date.now()){await falla(S,ip);return ya(403,{e:'enlace'})}return ya(200,{w:i.w})}
 if(M==='POST'&&a==='alta'){await freno(S,ip);const o=await cuerpo(r);if(!ID.test(o.uid||'')||!txt(o.sal,60)||!txt(o.salR,60)||!txt(o.auth,90)||!txt(o.authR,90)||!caja(o.wP,200)||!caja(o.wR,200))return ya(400,{e:'datos'});
  if(await S.get('u/'+o.uid,{type:'json'}))return ya(409,{e:'ya'});
  const hf=await hex(String(o.ficha||'')),k=o.equipo?'inv/'+hf:'cod/'+hf,i=await S.get(k,{type:'json'}),raiz=!o.equipo&&igual(hf,alta)&&!await S.get('usado',{type:'json'});
  if(!raiz&&(!i||i.v<Date.now())){await falla(S,ip);return ya(403,{e:'enlace'})}
  if(!o.equipo&&!caja(o.datos,4000))return ya(400,{e:'datos'});
  const did=o.equipo?i.did:'d'+crypto.randomUUID().replace(/-/g,''),D=o.equipo?await S.get('d/'+did,{type:'json'}):null;if(o.equipo&&(!D||D.u.length>=30))return ya(403,{e:'enlace'});
  const w=await S.setJSON('u/'+o.uid,{did,due:!o.equipo,sal:o.sal,salR:o.salR,hA:await hex(o.auth),hR:await hex(o.authR),wP:o.wP,wR:o.wR},{onlyIfNew:true});if(!w.modified)return ya(409,{e:'ya'});
  if(raiz)await S.setJSON('usado',1);else await S.delete(k);
  if(o.equipo)await cambia(S,'d/'+did,v=>[{...v,u:[...v.u,o.uid]}]);else{await S.setJSON('datos/'+did,o.datos);await S.setJSON('d/'+did,{u:[o.uid],raiz})}
  return ya(200,{ok:1})}
 const{c,uid,rec}=await cuenta(r,S,ip,['entra','clave'].includes(a)),did=c.did,D=await S.get('d/'+did,{type:'json'});if(!D||!D.u.includes(uid))throw 401;
 const mio=async i=>typeof i==='string'&&ID.test(i)&&(await S.get('caso/'+i,{type:'json'}))?.d===did;
 if(M==='POST'&&a==='entra'){const d=await S.getWithMetadata('datos/'+did,{type:'json'});return ya(200,{w:rec?c.wR:c.wP,datos:d.data,v:d.etag,due:c.due,raiz:!!D.raiz,uid,u:D.u})}
 if(M==='POST'&&a==='clave'){const o=await cuerpo(r);if(!txt(o.sal,60)||!txt(o.auth,90)||!caja(o.wP,200))return ya(400,{e:'datos'});await S.setJSON('u/'+uid,{...c,sal:o.sal,hA:await hex(o.auth),wP:o.wP});return ya(200,{ok:1})}
 if(M==='PUT'&&a==='datos'){const o=await cuerpo(r);if(!caja(o.datos,TOPE)||!txt(o.v,200))return ya(400,{e:'datos'});const w=await S.setJSON('datos/'+did,o.datos,{onlyIfMatch:o.v});return w.modified?ya(200,{v:w.etag}):ya(409,{e:'otro'})}
 // Por cada causa: qué novedad vio el cliente, su último mensaje y hasta dónde leyó cada uno
 if(M==='POST'&&a==='estado'){const o=await cuerpo(r),L=(Array.isArray(o.ids)?o.ids:[]).slice(0,400),R={};for(const i of L)if(await mio(i)){const v=await S.get('visto/'+i,{type:'json'}),m=await charla(S,i);R[i]={v,uc:m.m.reduce((x,y)=>y.de==='c'?y.t:x,0),ut:m.m.at(-1)?.t||0,nl:m.m.filter(x=>x.de==='c'&&x.t>m.la).length}}return ya(200,R)}
 if(M==='POST'&&(a==='msj'||a==='leido')){const o=await cuerpo(r);if(!await mio(o.id))return ya(404,{e:'no'});if(a==='leido'){await lee1(S,o.id,'la',o.t);return ya(200,{ok:1})}if(!caja(o,6000))return ya(400,{e:'datos'});const n=await agrega(S,o.id,'a',o);return n?ya(200,{t:n}):ya(429,{e:'espera'})}
 if(M==='POST'&&a==='borra'){const o=await cuerpo(r);if(!c.due){await S.delete('u/'+uid);await cambia(S,'d/'+did,v=>[{...v,u:v.u.filter(x=>x!==uid)}]);return ya(200,{ok:1})}
  for(const i of(Array.isArray(o.ids)?o.ids:[]).slice(0,2000))if(await mio(i))await borraCaso(S,i);for(const x of D.u)await S.delete('u/'+x);await S.delete('datos/'+did);await S.delete('d/'+did);return ya(200,{ok:1})}
 if(!c.due)return ya(403,{e:'dueno'});
 if(M==='POST'&&a==='clics'&&D.raiz){const h=new Date(),L=[0,1,2].map(i=>new Date(Date.UTC(h.getUTCFullYear(),h.getUTCMonth()-i,1)).toISOString().slice(0,7));return ya(200,Object.assign({},...await Promise.all(L.map(async x=>await S.get('clics/'+x,{type:'json'})||{}))))}
 if(M==='POST'&&a==='invita'){const o=await cuerpo(r);if(!/^[0-9a-f]{64}$/.test(o.h||'')||!caja(o.w,200))return ya(400,{e:'datos'});await S.setJSON('inv/'+o.h,{did,w:o.w,v:Date.now()+SEM});return ya(200,{ok:1})}
 if(M==='POST'&&a==='codigo'){if(!D.raiz)return ya(403,{e:'dueno'});const o=await cuerpo(r);if(!/^[0-9a-f]{64}$/.test(o.h||''))return ya(400,{e:'datos'});await S.setJSON('cod/'+o.h,{v:Date.now()+4*SEM});return ya(200,{ok:1})}
 if(M==='DELETE'&&a==='miembro'&&ID.test(b||'')){if(b===uid||!D.u.includes(b))return ya(400,{e:'datos'});await S.delete('u/'+b);await cambia(S,'d/'+did,v=>[{...v,u:v.u.filter(x=>x!==b)}]);return ya(200,{ok:1})}
 return ya(405,{e:'metodo'})}
