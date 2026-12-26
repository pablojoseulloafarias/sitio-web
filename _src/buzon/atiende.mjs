// Buzón cifrado entre el panel del abogado y la app del cliente.
// El servidor solo guarda textos cifrados: no conoce la clave del panel ni la de cada causa.
// Huella del enlace de un solo uso con que se crea la clave del panel. El enlace no está en este repositorio.
const ALTA='38f7c3628e0cb23e49e10c84e7780f4df5e2ef1c1dd3320a8d98f58afcb05af8';
const ID=/^[A-Za-z0-9_-]{22}$/,TOPE=400000,CADA=15*60e3;
const hex=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
// Compara huellas sin revelar por el tiempo en qué letra difieren
const igual=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0};
const res=(c,o,x)=>new Response(o===undefined?null:JSON.stringify(o),{status:c,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','x-robots-tag':'noindex',...x}});
const LIBRE={'access-control-allow-origin':'*'};
const txt=(v,n)=>typeof v==='string'&&v.length>0&&v.length<=n,caja=(o,n)=>o&&txt(o.iv,40)&&txt(o.ct,n);
async function cuerpo(r){const t=await r.text();if(t.length>TOPE)throw 413;try{const o=JSON.parse(t);if(o&&typeof o==='object')return o}catch{}throw 400}
export async function atiende(r,{S,ip,alta=ALTA}){
 const u=new URL(r.url),[,,zona,a,b]=u.pathname.split('/'),M=r.method;
 try{
  if(zona==='caso'){
   if(M==='OPTIONS')return res(204,undefined,{...LIBRE,'access-control-allow-methods':'GET, POST','access-control-allow-headers':'content-type','access-control-max-age':'86400'});
   if(!ID.test(a||''))return res(404,{e:'no'},LIBRE);
   if(M==='GET'&&!b){const c=await S.get('caso/'+a,{type:'json'});if(!c)return res(404,{e:'no'},LIBRE);return res(200,u.searchParams.has('n')?{n:c.n}:c,LIBRE)}
   // El cliente avisa que vio la novedad número n. Solo queda ese número y la fecha.
   if(M==='POST'&&b==='visto'){const o=await cuerpo(r),c=await S.get('caso/'+a,{type:'json'});if(!c)return res(404,{e:'no'},LIBRE);const v=await S.get('visto/'+a,{type:'json'});if(o.n===c.n&&(!v||v.n!==c.n))await S.setJSON('visto/'+a,{n:c.n,t:Date.now()});return res(200,{ok:1},LIBRE)}
   if((M==='PUT'||M==='DELETE')&&!b){await dueno(r,S,ip);
    if(M==='DELETE'){await S.delete('caso/'+a);await S.delete('visto/'+a);return res(200,{ok:1})}
    const o=await cuerpo(r);if(!Number.isSafeInteger(o.n)||!caja(o,6000))return res(400,{e:'datos'});const c=await S.get('caso/'+a,{type:'json'});if(c&&c.n>=o.n)return res(409,{e:'antiguo'});await S.setJSON('caso/'+a,{n:o.n,iv:o.iv,ct:o.ct});return res(200,{ok:1})}
   return res(405,{e:'metodo'},LIBRE)}
  // Conteo de toques en WhatsApp, teléfono y correo: solo suma. No guarda la conexión ni nada de la persona.
  if(zona==='clic'){if(M!=='POST')return res(405,{e:'metodo'});if(r.headers.get('origin')!==u.origin)return res(403,{e:'no'});
   const o=await cuerpo(r);if(!['whatsapp','telefono','correo'].includes(o.q)||!/^\/[a-z0-9\/.-]{0,60}$/.test(o.p||'')||!/^[a-z0-9-]{1,40}$/.test(o.o||''))return res(400,{e:'datos'});
   const d=new Date().toLocaleDateString('en-CA',{timeZone:'America/Santiago'}),k='clics/'+d.slice(0,7),c=[d,o.q,o.p,o.o].join('|');
   for(let i=0;i<4;i++){const w=await S.getWithMetadata(k,{type:'json'}),m=w?.data||{};if(!m[c]&&Object.keys(m).length>=3000)return res(204);if(m[c]>=5000)return res(204);m[c]=(m[c]||0)+1;if((await S.setJSON(k,m,w?{onlyIfMatch:w.etag}:{onlyIfNew:true})).modified)break}
   return res(204)}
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
 }catch(e){if(typeof e==='number')return res(e,{e:e===401?'clave':e===429?'espera':'datos'},zona==='caso'&&(M==='POST')?LIBRE:{});console.error('buzon',e&&e.name);return res(500,{e:'falla'})}}
// Intentos fallidos: 10 por conexión cada 15 minutos, y un tope general amplio
const huella=async ip=>'freno/'+(await hex('buzon '+ip)).slice(0,24);
const lee=async(S,k)=>{const f=await S.get(k,{type:'json'});return f&&Date.now()-f.t<CADA?f:{c:0,t:Date.now()}};
async function freno(S,ip){if((await lee(S,await huella(ip))).c>=10||(await lee(S,'freno/todos')).c>=300)throw 429}
async function falla(S,ip){for(const k of[await huella(ip),'freno/todos']){const f=await lee(S,k);await S.setJSON(k,{c:f.c+1,t:f.t})}}
async function dueno(r,S,ip,conRespaldo){await freno(S,ip);const p=await S.get('panel',{type:'json'}),h=(r.headers.get('authorization')||'').match(/^(Clave|Respaldo) ([A-Za-z0-9_-]{20,90})$/);
 if(p&&h){const x=await hex(h[2]);if(h[1]==='Clave'&&igual(x,p.hA))return{p};if(conRespaldo&&h[1]==='Respaldo'&&igual(x,p.hR))return{p,rec:true}}
 await falla(S,ip);throw 401}
