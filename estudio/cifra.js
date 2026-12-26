// Cifrado de las novedades: AES-GCM de 256 bits. Lo comparten la app, el panel y la página del cliente.
const CIFRA=(()=>{const T=new TextEncoder(),b64=u=>{let s='';for(const x of new Uint8Array(u))s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un=s=>Uint8Array.from(atob(String(s).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const k=(u,m)=>crypto.subtle.importKey('raw',u,'AES-GCM',false,[m]);
return{b64,un,azar:n=>crypto.getRandomValues(new Uint8Array(n)),
// "para" ata el texto cifrado a su lugar: no sirve si alguien lo copia a otra causa o a otra versión
async sella(clave,o,para,largo=0){let t=JSON.stringify(o);const f=largo-T.encode(t).length;if(f>0)t+=' '.repeat(f);const iv=crypto.getRandomValues(new Uint8Array(12));return{iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:T.encode(para)},await k(clave,'encrypt'),T.encode(t)))}},
async abre(clave,c,para){return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(c.iv),additionalData:T.encode(para)},await k(clave,'decrypt'),un(c.ct))))},
// De la clave salen dos mitades: una se muestra al servidor para entrar; la otra abre los datos y nunca sale del equipo
async deriva(clave,sal){const b=await crypto.subtle.importKey('raw',T.encode(clave.normalize('NFKC')),'PBKDF2',false,['deriveBits']),u=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:un(sal),iterations:600000},b,512));return{auth:b64(u.slice(0,32)),kek:u.slice(32)}},
enlace:t=>{const m=String(t||'').match(/[#/]([A-Za-z0-9_-]{22})\.([A-Za-z0-9_-]{43})$/);return m?{id:m[1],key:m[2]}:null}}})();
