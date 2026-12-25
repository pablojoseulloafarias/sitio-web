// Entrada para Netlify. Las reglas del buzón están en atiende.mjs.
import {getStore} from '@netlify/blobs';
import {atiende} from './atiende.mjs';
export const config={path:['/api/panel','/api/panel/*','/api/caso/*']};
// Las versiones previas usan un buzón aparte: nunca tocan los datos reales
export default (r,x)=>atiende(r,{S:getStore({name:x?.deploy?.context==='production'?'causas':'causas-prueba',consistency:'strong'}),ip:x?.ip||''});
