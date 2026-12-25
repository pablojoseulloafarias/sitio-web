// Entrada del buzón cifrado. El código está en _src/buzon/buzon.mjs y su paquete en _src/buzon/paquete.mjs.
import atiende from '../../_src/buzon/paquete.mjs';
export default (r,x)=>atiende(r,x);
export const config={path:['/api/panel','/api/panel/*','/api/caso/*']};
