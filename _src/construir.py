#!/usr/bin/env python3
"""Arma el sitio: python3 _src/construir.py
Edita los textos en _src/secciones/ y vuelve a ejecutar. No edites los index.html a mano."""
import re,html,hashlib,datetime,json
from pathlib import Path
R=Path(__file__).resolve().parent.parent;S=R/'_src';L=lambda p:(S/p).read_text().strip()
MARCA='Pablo José Ulloa Farías · Abogado Laboral';U='https://pabloulloa.cl'
# carpeta, menú, título, descripción, secciones
P=[
('',None,MARCA,'Pablo José Ulloa Farías, abogado laboral en Concepción. Asesoría a trabajadores, sindicatos y empresas: despidos, Ley Karin, negociación colectiva y cumplimiento laboral. Más de 10 años, 600 causas laborales y 1.200 clientes atendidos.',['inicio','opiniones','portada-accesos']),
('como-ayudo','Cómo ayudo','Cómo te puedo ayudar','Asesoría laboral para trabajadores, sindicatos y empresas: despidos, tutela de derechos, negociación colectiva, Ley Karin y compliance laboral.',['ayuda']),
('compliance-laboral',None,'Compliance laboral para empresas y MIPYMES','Compliance laboral para empresas y MIPYMES en Chile: diagnóstico, contratos, jornada, reglamento interno, Ley Karin y qué hacer ante una fiscalización.',['compliance']),
('despido',None,'Abogado por despido injustificado en Concepción','¿Te despidieron? Tienes 60 días hábiles para demandar. Reviso tu carta, tu finiquito y tus indemnizaciones. Primera consulta gratuita.',['despido']),
('ley-karin',None,'Ley Karin: abogado por acoso laboral en Concepción','Acoso laboral, acoso sexual o violencia en el trabajo: cómo denunciar, qué plazos hay y cómo protegerte. Primera consulta gratuita.',['ley-karin']),
('orientacion','Calculadora',None,None,None),
('plazos','Plazos','Plazos para demandar','Plazos generales del Código del Trabajo para reclamar un despido, una vulneración de derechos o prestaciones adeudadas.',['plazos']),
('documentos','Documentos','Documentos laborales','Código del Trabajo, leyes, dictámenes de la Dirección del Trabajo, Contraloría y SUSESO, poderes, declaraciones y formularios laborales para descargar.',['documentos']),
('precedentes','Precedentes','Precedentes','Sentencias favorables en causas laborales en que ha participado Pablo Ulloa, con tribunal, fecha y rol.',['causas']),
('fallos','Fallos','Fallos relevantes','Sentencias laborales recientes de la Corte Suprema y las Cortes de Apelaciones, explicadas en simple y con enlace a la sentencia.',['fallos']),
('publicaciones','Publicaciones y medios','Publicaciones y medios','Columnas, entrevistas y capacitaciones de Pablo Ulloa sobre derecho laboral chileno: despidos, Ley Karin, sindicatos y cambios legales.',['publicaciones','medios']),
('sobre-mi','Sobre mí','Sobre mí','Trayectoria, formación y roles directivos de Pablo José Ulloa Farías, abogado laboral en Concepción.',['sobre','trayectoria']),
('contacto','Contacto','Contacto','Escríbele a Pablo Ulloa, abogado laboral en Concepción, con atención en todo Chile. Teléfono, WhatsApp y correo.',['contacto']),
('privacidad',None,'Política de privacidad','Qué datos personales trata pabloulloa.cl, para qué los usa y cómo ejercer tus derechos.',['privacidad']),
]
# Dibujos de la app: {{dib:nombre}} en los textos, ic[nombre] en sitio.js
D=json.loads(L('dibujos.json'))
dib=lambda t:re.sub(r'\{\{dib:(\w+)\}\}',lambda m:f'<svg class="dib" viewBox="0 0 64 64" aria-hidden="true">{D[m[1]]}</svg>',t)
(R/'estilos.css').write_text('\n'.join(L(f'estilos-{x}.css') for x in ('fondo','base','paginas','tema','portada','menu'))+'\n')
# La calculadora y las columnas traen su propio estilo; aparte.css les pone la misma paleta y el mismo fondo
(R/'aparte.css').write_text(L('estilos-fondo.css')+'\n'+L('estilos-aparte.css')+'\n')
js=L('sitio.js');usa=sorted(set(re.findall(r"\{i:'(\w+)'",js)))
(R/'sitio.js').write_text(js.replace('/*DIBUJOS*/{}',json.dumps({k:D[k] for k in usa},ensure_ascii=False))+'\n')
MAS=('precedentes','fallos','publicaciones')
(R/'menu.css').write_text(L('estilos-menu.css')+'\n')
(R/'menu.js').write_text('{const $=i=>document.getElementById(i);\n'+re.search(r'// Menú en celular\n(.*?)// Enlaces antiguos',js,re.S)[1]+'}\n')
v=lambda f:f'/{f}?v='+hashlib.md5((R/f).read_bytes()).hexdigest()[:8]
for d,m,t,desc,sec in P:
    url=f'{U}/{d}/' if d else U+'/'
    act=d if d not in('compliance-laboral','despido','ley-karin') else 'como-ayudo'
    enl=lambda q:''.join(f'<a href="/{a}/"'+(' aria-current="page"' if a==act else '')+f'>{b}</a>' for a,b,*_ in P if b and q(a))
    todos=enl(lambda a:True)
    menu=enl(lambda a:a not in MAS and a!='contacto')+f'<div class="nav-g"><button type="button" id="mas" aria-expanded="false" aria-controls="masg"{" class=act" if act in MAS else ""}>Fallos y columnas</button><div id="masg">{enl(lambda a:a in MAS)}</div></div>'+enl(lambda a:a=='contacto')
    if sec is None:
        # la calculadora es una página propia: aquí solo recibe el menú del sitio
        f=R/d/'index.html';cab=L('cabecera.html').replace('{{menu}}',menu).replace('class="top"','class="top sitio"')
        f.write_text(re.sub(r'<!--menu-->.*?<!--/menu-->',lambda _:'<!--menu-->'+cab+'<!--/menu-->',f.read_text(),flags=re.S));continue
    cuerpo='\n\n'.join(dib(L(f'secciones/{x}.html')) for x in sec)
    if d:
        cuerpo=re.sub(r'<h2>(.*?)</h2>',r'<h1>\1</h1>',cuerpo,count=1)
        if d not in('contacto','privacidad'):cuerpo+='\n\n'+dib(L('secciones/llamado.html'))
    titulo=t if not d else f'{t} · Pablo José Ulloa Farías, abogado laboral'
    js=[x for x,c in (('fallos.js',d in('','fallos')),('causas.js',d=='precedentes'),('documentos.js',d=='documentos')) if c]+['sitio.js']
    e=html.escape
    cinta=f'\n<div class="cinta" style="--c:url(/img/cinta-{d}.webp)" aria-hidden="true"></div>' if d else ''
    pag=f'''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="{MARCA}">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{U}/img/logo-compartir.png">
<meta name="twitter:card" content="summary_large_image">
{L('icono-y-fuentes.html')}
<link rel="stylesheet" href="{v('estilos.css')}">
{L('datos.html') if not d else ''}
</head>
<body{' data-c="e"' if d=='compliance-laboral' else ''}>
{L('cabecera.html').replace('{{menu}}',menu)}{cinta}
<main{' class="pag"' if d else ''}>
{cuerpo}
</main>
{L('pie.html').replace('{{menu}}',todos)}
{chr(10).join(f'<script src="{v(x)}"></script>' for x in js)}
</body>
</html>
'''
    (R/d).mkdir(exist_ok=True);(R/d/'index.html').write_text(pag)
hoy=datetime.date.today().isoformat()
urls=[f'{U}/{d}/' if d else U+'/' for d,*_ in P]+[f'{U}/publicaciones/{f.name}' for f in sorted((R/'publicaciones').iterdir()) if f.name!='index.html']+[f'{U}/documentos/{f.name}' for f in sorted((R/'documentos').glob('*.pdf'))]
(R/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{u}</loc><lastmod>{hoy}</lastmod></url>\n' for u in urls)+'</urlset>\n')
print(len(urls),'direcciones')
