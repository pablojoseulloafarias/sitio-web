# sitio-web

Sitio de pabloulloa.cl. Las páginas se arman con `python3 _src/construir.py`.

## Causas, abogados y clientes
- `estudio/`: app para abogados y estudios, copia de `app-laboral/abogados/www`. `c/`: página que ve el cliente. `caso/`: la misma, para clientes de otros abogados.
- `_src/buzon/atiende.mjs`: servidor de cuentas, novedades y mensajes. Solo guarda textos cifrados; la llave de cada causa va en el enlace, después del `#`, y no llega al servidor.
- `.well-known/assetlinks.json`: permite que los enlaces abran las apps de Android. Al publicar en Google Play hay que agregar la huella de esa firma.

## Publicación en Cloudflare
- `wrangler.jsonc` describe la publicación. Comando: `npx wrangler deploy`. No hay que compilar.
- `_src/buzon/atiende.mjs` tiene las reglas del buzón; `cloudflare.mjs` y `buzon.mjs` son las entradas para Cloudflare y Netlify.
- Fuera de pabloulloa.cl se usa un buzón de prueba, separado del real.

## Apariencia

- `_src/estilos-fondo.css`: paleta Pantone, sello de agua (`img/trazos.svg`), franjas (`img/cinta-*.webp`) y recuadro de los dibujos. Es la misma de la app y del panel.
- `_src/estilos-portada.css`: forma de tarjetas, botones, menú y portada.
- `_src/estilos-aparte.css`: lo mismo para la calculadora y las columnas, que traen su propio estilo. `construir.py` genera `aparte.css`.
- `_src/dibujos.json`: dibujos de la app. En un texto se usan con `{{dib:calcular}}`.
- Color por perfil: `data-c="p"` (personas), `"e"` (empresas), `"s"` (sindicatos).
