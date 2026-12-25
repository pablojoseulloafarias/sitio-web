"""Recorta las franjas de cada sección desde la pintura animada (cuadro del segundo 3).
Uso: con el sitio servido en localhost:8123, python3 _src/herramientas/cintas.py (requiere playwright y Pillow)."""
import base64,io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
# alto de inicio de cada detalle, sobre 884
C={'como-ayudo':52,'compliance-laboral':120,'orientacion':205,'plazos':532,'documentos':700,'precedentes':395,'fallos':455,'publicaciones':262,'medios':610,'sobre-mi':560,'contacto':8,'privacidad':640}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1920,'height':1000});g.add_init_script('window.GRABAR=1');g.goto('http://localhost:8123/');g.wait_for_function('()=>!!window.pintarObra')
    d=g.evaluate("()=>{window.pintarObra(3);return document.querySelector('.obra canvas').toDataURL('image/png')}")
I=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB');e=I.width/1920
for k,y in C.items():I.crop((0,round(y*e),I.width,round((y+100)*e))).save(f'img/cinta-{k}.webp',quality=76,method=6)
print(I.size)
