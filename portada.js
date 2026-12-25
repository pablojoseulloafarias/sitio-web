/* Portada: la pintura de Gustavo Fuentealba Andrades cobra vida.
   Miles de pinceladas con los colores del propio cuadro viajan por la corriente del cielo
   y giran en cada estrella. El cuadro se ve siempre completo y la firma queda quieta. */
(() => {
  const caja = document.querySelector('.obra'); if (!caja) return;
  const lienzo = caja.querySelector('canvas'), D = caja.dataset; let boton = document.querySelector('.obra-pausa');
  /* sin aceleracion grafica se muestra un video liviano de la misma animacion */
  const sinBoton = () => { if (!D.video || caja.querySelector('video')) return; const v = document.createElement('video'); Object.assign(v, {muted: true, loop: true, playsInline: true, src: D.video}); v.setAttribute('aria-hidden', 'true');
    let va = !matchMedia('(prefers-reduced-motion:reduce)').matches; const poner = () => { caja.parentNode.classList.toggle('quieta', !va); if (boton) boton.textContent = va ? 'Pausar' : 'Animar'; if (va) v.play().catch(() => { va = false; if (boton) boton.textContent = 'Animar'; }); else v.pause(); };
    if (boton) { const b = boton.cloneNode(true); boton.replaceWith(b); b.addEventListener('click', () => { va = !va; poner(); }); boton = b; }
    caja.append(v); poner(); };
  const gl = lienzo.getContext('webgl', {alpha: false, antialias: false, preserveDrawingBuffer: !!window.GRABAR});
  if (!gl || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 2) return sinBoton();

  const COMUN = `precision highp float;const vec2 S=vec2(1920.,884.);const float T=6.2831853;uniform float t;
float az(float n){return fract(sin(n*127.1)*43758.5453);}`;
  const FLUJO = `uniform sampler2D B;vec2 fl(vec2 p){return (TEX(B,p/S).rg-.50196)*90.;}
vec2 viaje(vec2 p,float s){float d=s/5.;for(int i=0;i<5;i++){vec2 f=fl(p);p+=fl(p+f*d*.5)*d;}return p;}`;
  const V = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,-p.y)*.5+.5;gl_Position=vec4(p,0.,1.);}';

  /* 1. cielo de base, suave y en movimiento */
  const CIELO = COMUN + 'varying vec2 v;uniform sampler2D E;' + FLUJO.replace('TEX', 'texture2D') + `
void main(){vec2 p=v*S;float x=fract(t/6.),y=fract(t/6.+.5);
float s=1.2*smoothstep(1.,8.,length(fl(p)));vec3 a=texture2D(E,viaje(p,(.5-x)*3.)/S,s).rgb,b=texture2D(E,viaje(p,(.5-y)*3.)/S,s).rgb;
gl_FragColor=vec4(mix(a,b,abs(x*2.-1.)),1.);}`;

  /* 2. pinceladas sueltas */
  const PV = COMUN.replace('precision highp float;', '') + 'attribute vec4 a;attribute vec2 q;varying vec2 u;varying vec4 k;varying float r;uniform float agua;uniform sampler2D E;' + FLUJO.replace('TEX', 'texture2DLod').replace('p/S)', 'p/S,0.)') + `
void main(){float g=fract(t/6.+a.z),z=az(a.w),e=(g-.5)*6.;vec2 p=a.xy,d;float giro=0.;float largo,ancho;
if(agua<.5){vec2 f0=fl(p);p=viaje(p,e);d=fl(p);float m=length(d);
largo=mix(9.,17.,z)*smoothstep(3.,16.,m)+4.;ancho=mix(2.7,4.6,az(a.w+7.));if(length(f0)<2.5||m<2.)largo=0.;else{vec2 n=d/m,f=fl(p+n*largo),b=fl(p-n*largo);if(length(f)>1.&&length(b)>1.){f=normalize(f);b=normalize(b);giro=clamp((n.x*(f.y-b.y)-n.y*(f.x-b.x))*.25,-.5,.5);}}}
else{float c=smoothstep(600.,880.,p.y);p.y+=e*mix(4.,8.,z);p.x+=sin(t*T/6.+a.w)*mix(3.,9.,c)+sin(t*T/4.+p.y*.05)*2.5;
d=vec2(1.,.10*sin(t*T/6.+z*T));largo=mix(6.,12.,z)*(.75+.6*c);ancho=mix(1.9,3.,az(a.w+7.))*(.8+.5*c);}
d=length(d)>.01?normalize(d):vec2(1.,0.);
vec3 col=texture2DLod(E,a.xy/S,1.6).rgb;float l=dot(col,vec3(.3,.59,.11));
col=mix(vec3(l),col,1.22);col*=.94+.16*az(a.w+3.);
if(agua>.5)col*=1.+.22*smoothstep(.3,.7,l)*sin(t*T/3.+a.w);
float vis=smoothstep(0.,.16,g)*(1.-smoothstep(.84,1.,g));
if(ancho*vis<.05)largo=0.;
p+=d*q.x*largo*(.6+.4*vis)+vec2(-d.y,d.x)*(q.y*ancho+giro*largo*q.x*q.x);
u=q;r=a.w;k=vec4(col,vis*(agua>.5?.80:.92));vec2 c2=p/S*2.-1.;gl_Position=vec4(c2.x,-c2.y,0.,largo>0.?1.:0.);}`;
  const PF = COMUN + `varying vec2 u;varying vec4 k;varying float r;
void main(){float y=u.y+.16*sin(u.x*3.+r)*(1.-abs(u.y));float punta=abs(u.x)+.10*sin(y*9.+r*3.);
float m=smoothstep(1.,.80,punta)*smoothstep(1.,.62,abs(y)+.30*smoothstep(.3,1.,abs(u.x)));
float cerda=sin(y*8.+r)*.5+sin(y*17.+r*2.+u.x)*.3;
gl_FragColor=vec4(k.rgb*(1.+.10*cerda)+.05*(.4-y),m*k.a);}`;

  /* 3. cerro y agua, por delante del cielo */
  const FRENTE = COMUN + `varying vec2 v;uniform sampler2D A,B,C,K;
void main(){vec2 q=v*S;vec4 m=texture2D(C,v);float a=texture2D(B,v).b;
q.x+=m.r*m.r*(sin(t*T/6.+q.x*.012)*4.4+sin(t*T/4.+q.x*.05)*1.5);
float h=smoothstep(570.,860.,q.y);
q.x+=a*(sin(q.y*.075-t*T/4.)*mix(1.,3.2,h)+sin(q.y*.17+t*T/3.+q.x*.01)*.9);q.y+=a*1.6*sin(q.x*.03+t*T/6.);
vec3 k=texture2D(A,q/S).rgb;float l=dot(k,vec3(.3,.59,.11));
k*=1.+a*.16*smoothstep(.3,.7,l)*sin(t*T/3.+q.x*.07+q.y*.045);
k*=1.+(1.-a)*.45*smoothstep(.5,.8,l)*smoothstep(330.,430.,q.y)*(1.-smoothstep(690.,720.,q.y))*sin(t*T/3.+q.x*.31+q.y*.23);
gl_FragColor=vec4(k,texture2D(K,q/S).r);}`;

  /* 4. relieve del oleo y brillo de la luna */
  const OLEO = COMUN + `varying vec2 v;uniform sampler2D H,C;uniform vec2 d;
float l(vec2 o){return dot(texture2D(H,vec2(v.x,1.-v.y)+o*d).rgb,vec3(.3,.59,.11));}
void main(){vec3 k=texture2D(H,vec2(v.x,1.-v.y)).rgb;
vec2 g=vec2(l(vec2(1.,0.))-l(vec2(-1.,0.)),l(vec2(0.,-1.))-l(vec2(0.,1.)));float r=-dot(g,vec2(.6,.8));
k+=clamp(r,-.2,.25)*.22+vec3(1.,.97,.9)*pow(clamp(r*2.,0.,1.),2.)*.12;
k+=vec3(.16,.10,.02)*texture2D(C,v).b*(.5+.5*sin(t*T/6.))*.6;gl_FragColor=vec4(k,1.);}`;

  const pieza = (tipo, src) => { const o = gl.createShader(tipo); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(o)); return o; };
  const armar = (vs, fs, at) => { const P = gl.createProgram(); gl.attachShader(P, pieza(gl.VERTEX_SHADER, vs)); gl.attachShader(P, pieza(gl.FRAGMENT_SHADER, fs)); at.forEach((n, i) => gl.bindAttribLocation(P, i, n)); gl.linkProgram(P);
    const u = {}; return {P, ok: gl.getProgramParameter(P, gl.LINK_STATUS), u: n => n in u ? u[n] : u[n] = gl.getUniformLocation(P, n)}; };
  const cielo = armar(V, CIELO, ['p']), trazo = armar('precision highp float;' + PV, PF, ['a', 'q']), frente = armar(V, FRENTE, ['p']), oleo = armar(V, OLEO, ['p']);
  if (![cielo, trazo, frente, oleo].every(x => x.ok)) return sinBoton();
  [[cielo, {E: 4, B: 1}], [trazo, {E: 4, B: 1}], [frente, {A: 0, B: 1, C: 2, K: 3}], [oleo, {H: 5, C: 2}]].forEach(([x, m]) => { gl.useProgram(x.P); for (const n in m) gl.uniform1i(x.u(n), m[n]); });

  /* siembra de pinceladas: posicion, fase y azar */
  let semilla = 7; const az = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const linea = (ps, x) => { for (let i = 1; i < ps.length; i++) if (x <= ps[i][0]) { const [a, b] = ps[i - 1], [c, d] = ps[i]; return b + (d - b) * (x - a) / (c - a); } return ps[ps.length - 1][1]; };
  const orilla = [[0, 640], [150, 650], [300, 645], [450, 625], [600, 605], [800, 585], [1000, 572], [1200, 565], [1350, 570], [1500, 590], [1650, 620], [1800, 645], [1920, 665]];
  const arboles = [[0, 612], [150, 625], [300, 588], [500, 550], [700, 520], [850, 480], [930, 440], [980, 375], [1020, 310], [1110, 285], [1200, 315], [1240, 385], [1400, 390], [1600, 405], [1750, 435], [1920, 475]];
  const sembrar = (n, agua) => { const d = new Float32Array(n * 144); let k = 0;
    for (let i = 0; i < n;) { const x = az() * 1960 - 20, X = Math.min(1920, Math.max(0, x)); let y;
      if (agua) { const o = linea(orilla, X) + 14; y = o + az() * (878 - o); if (az() * 884 > 884 * (878 - o) / 300 || (x > 20 && x < 212 && y > 796)) continue; }
      else { y = az() * 640 - 8; if (y > linea(arboles, X) + 34) continue; }
      const f = az(), r = az() * 997; for (let s = -1; s < 1; s += .5) for (const [a, b] of [[0, -1], [.5, -1], [0, 1], [0, 1], [.5, -1], [.5, 1]]) { d.set([x, y, f, r, s + a, b], k); k += 6; } i++; }
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return [b, n]; };
  const chico = Math.min(screen.width, screen.height) < 600, aire = sembrar(chico ? 9000 : 15000, false), mar = sembrar(chico ? 3500 : 6000, true);
  const plano = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, plano); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);

  const ajustar = (w, f) => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); };
  const cargar = (src, i) => new Promise((ok, mal) => { const im = new Image(); im.onload = () => {
    let f = im; const grande = i === 0 || i === 4; if (grande) { f = document.createElement('canvas'); f.width = 2048; f.height = 1024; f.getContext('2d').drawImage(im, 0, 0, 2048, 1024); }
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, f);
    if (grande) gl.generateMipmap(gl.TEXTURE_2D); ajustar(grande ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE, grande ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); ok(); }; im.onerror = mal; im.src = src; });

  const hoja = gl.createTexture(), marco = gl.createFramebuffer();
  const medir = () => { const r = caja.getBoundingClientRect(), e = Math.min(devicePixelRatio || 1, 2.5, 1920 / r.width);
    lienzo.width = Math.max(2, Math.round(r.width * e)); lienzo.height = Math.max(2, Math.round(r.height * e)); gl.viewport(0, 0, lienzo.width, lienzo.height);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, hoja); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, lienzo.width, lienzo.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); ajustar(gl.CLAMP_TO_EDGE, gl.LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, marco); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, hoja, 0);
    gl.useProgram(oleo.P); gl.uniform2f(oleo.u('d'), 1 / lienzo.width, 1 / lienzo.height); };
  let carga = 1, suma = 0, cuenta = 0; /* si el equipo es lento, dibuja menos pinceladas */
  const lamina = (x, t) => { gl.useProgram(x.P); gl.uniform1f(x.u('t'), t); gl.disableVertexAttribArray(1); gl.bindBuffer(gl.ARRAY_BUFFER, plano); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const trazos = ([b, n], agua, t) => { gl.useProgram(trazo.P); gl.uniform1f(trazo.u('t'), t); gl.uniform1f(trazo.u('agua'), agua); gl.uniform1i(trazo.u('E'), agua ? 0 : 4); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16); gl.drawArrays(gl.TRIANGLES, 0, Math.floor(n * carga) * 24); };
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const pintar = t => { gl.bindFramebuffer(gl.FRAMEBUFFER, marco); gl.disable(gl.BLEND); lamina(cielo, t); gl.enable(gl.BLEND); trazos(aire, 0, t); lamina(frente, t); trazos(mar, 1, t);
    gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null); lamina(oleo, t); };

  let reloj = 0, antes = 0, visible = true, activo = !matchMedia('(prefers-reduced-motion:reduce)').matches, listo = false, cuadro = 0;
  const paso = ahora => { cuadro = 0; if (!activo || !visible) return; const d = ahora - antes;
    if (d >= 30) { reloj = (reloj + Math.min(d, 100) / 1000) % 12; antes = ahora; pintar(reloj);
      suma += d; if (++cuenta === 40) { if (suma / 40 > 52 && carga > .6) carga *= .85; suma = cuenta = 0; } } cuadro = requestAnimationFrame(paso); };
  const seguir = () => { if (listo && !cuadro && !window.GRABAR) { antes = performance.now(); cuadro = requestAnimationFrame(paso); } };
  const rotulo = () => { caja.parentNode.classList.toggle('quieta', !activo); if (boton) boton.textContent = activo ? 'Pausar' : 'Animar'; };
  boton && boton.addEventListener('click', () => { activo = !activo; rotulo(); seguir(); }); rotulo();
  Promise.all([cargar(D.obra, 0), cargar(D.flujo, 1), cargar(D.zonas, 2), cargar(D.capa, 3), cargar(D.cielo, 4)]).then(() => {
    listo = true; medir(); pintar(0); lienzo.classList.add('ver'); window.pintarObra = pintar;
    new ResizeObserver(() => { medir(); pintar(reloj); }).observe(caja);
    new IntersectionObserver(e => { visible = e[0].isIntersecting; seguir(); }).observe(caja);
    if (!window.GRABAR) seguir(); }).catch(sinBoton);
  lienzo.addEventListener('webglcontextlost', () => { activo = false; lienzo.classList.remove('ver'); sinBoton(); });
})();
