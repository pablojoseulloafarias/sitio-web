# sitio-web

Sitio de pabloulloa.cl. Las páginas se arman con `python3 _src/construir.py`.

## Seguimiento de causas
- `panel/`: panel del abogado, con clave. `c/`: página que ve el cliente.
- `_src/buzon/buzon.mjs`: buzón cifrado. Se empaqueta en `_src/buzon/paquete.mjs` con esbuild y lo usa `netlify/functions/buzon.mjs`.
- El servidor solo guarda textos cifrados. La clave de cada causa va en el enlace, después del `#`, y no llega al servidor.
- `.well-known/assetlinks.json`: permite que el enlace abra la app de Android. Al publicar en Google Play hay que agregar la huella de esa firma.

## Publicación en Cloudflare
- `wrangler.jsonc` describe la publicación. Comando: `npx wrangler deploy`. No hay que compilar.
- `_src/buzon/atiende.mjs` tiene las reglas del buzón; `cloudflare.mjs` y `buzon.mjs` son las entradas para Cloudflare y Netlify.
- Fuera de pabloulloa.cl se usa un buzón de prueba, separado del real.
