// Entrada para Cloudflare. Las reglas del buzón están en atiende.mjs: aquí solo cambia dónde se guarda.
import {atiende} from './atiende.mjs';
const REAL=new Set(['pabloulloa.cl','www.pabloulloa.cl']);
// Misma forma de uso que el almacén de Netlify, sobre el almacenamiento del objeto
const almacen=s=>({
 async get(k){return (await s.get(k))?.d??null},
 async getWithMetadata(k){const x=await s.get(k);return x?{data:x.d,etag:x.v}:null},
 async setJSON(k,d,o={}){return s.transaction(async t=>{const x=await t.get(k);if((o.onlyIfNew&&x)||(o.onlyIfMatch&&x?.v!==o.onlyIfMatch))return{modified:false};const v=crypto.randomUUID();await t.put(k,{d,v});return{modified:true,etag:v}})},
 async delete(k){await s.delete(k)}
});
// Un solo objeto atiende el buzón, así dos cambios a la vez no se pisan
export class Buzon{
 constructor(estado,env){this.S=almacen(estado.storage);this.env=env}
 fetch(r){return atiende(r,{S:this.S,ip:r.headers.get('x-buzon-ip')||'',...(this.env.ALTA_PRUEBA?{alta:this.env.ALTA_PRUEBA}:{})})}
}
export default{async fetch(r,env){
 const u=new URL(r.url);
 if(u.pathname.startsWith('/api/')){
  // Las direcciones de prueba usan un buzón aparte: nunca tocan los datos reales
  const n=REAL.has(u.hostname)?'causas':'causas-prueba',q=new Request(r);q.headers.set('x-buzon-ip',r.headers.get('cf-connecting-ip')||'');
  return env.BUZON.get(env.BUZON.idFromName(n)).fetch(q)}
 // Las columnas conservan su dirección terminada en .html
 let x=await env.ASSETS.fetch(r);const a=x.headers.get('location');
 if(x.status===307&&a&&u.pathname.endsWith('.html')&&!u.pathname.endsWith('/index.html'))x=await env.ASSETS.fetch(new Request(new URL(a,u),r));
 return x}};
