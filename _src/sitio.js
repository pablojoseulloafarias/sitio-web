{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=/*DIBUJOS*/{};
const svcs={p:[
 {i:'despido',t:'Despidos',d:'Revisión de la carta de despido y demanda si la causal es injustificada, indebida o improcedente.',l:['Indemnizaciones y recargos','Nulidad del despido por cotizaciones impagas','Revisión del finiquito antes de firmar'],u:'/despido/',v:'Me despidieron, ¿qué hago?'},
 {i:'escudo',t:'Tutela de derechos',d:'Cuando el empleador vulnera tu dignidad, honra, privacidad o te discrimina, o te represalia por reclamar.',l:['Acoso laboral y sexual (Ley Karin)','Discriminación','Represalias por denunciar'],u:'/ley-karin/',v:'Cómo funciona la Ley Karin'},
 {i:'deuda',t:'Cobro de prestaciones',d:'Remuneraciones, horas extra, feriado o cotizaciones que no te pagaron.',l:['Horas extraordinarias','Feriado proporcional','Cotizaciones previsionales']}],
s:[
 {i:'negociacion',t:'Negociación colectiva',d:'Acompañamiento completo: proyecto de contrato, respuesta del empleador, mediación y huelga.',l:['Estrategia y cálculo de costos','Servicios mínimos','Mediación ante la Inspección']},
 {i:'sindical',t:'Prácticas antisindicales',d:'Denuncia y litigio cuando se presiona a socios, se despide a dirigentes o se obstaculiza al sindicato.',l:['Fuero sindical','Desafuero','Multas y reintegro']},
 {i:'asesoria',t:'Asesoría permanente',d:'Respaldo jurídico mensual para la directiva: consultas, asambleas, estatutos y elecciones.',l:['Reforma de estatutos','Capacitación a socios','Revisión de instrumentos colectivos']}],
e:[
 {i:'ley',t:'Compliance laboral',d:'Diagnóstico y plan para corregir contratos, jornada, remuneraciones y cotizaciones antes de una multa o un juicio.',l:['Diagnóstico y plan por prioridad','Reglamento interno','Seguimiento de cambios legales'],u:'/compliance-laboral/',v:'Ver cómo funciona'},
 {i:'privado',t:'Compliance para MIPYMES',d:'Lo que te exige la ley según cuántas personas trabajan contigo, sin documentos de más.',l:['Obligaciones según tu tamaño','Contratos y protocolos básicos','Plazos y rebajas de multas'],u:'/compliance-laboral/#mipymes',v:'Ver el plan para MIPYMES'},
 {i:'escudo',t:'Ley Karin',d:'Protocolo de prevención, procedimiento de investigación y capacitación para jefaturas y equipos.',l:['Protocolo y canal de denuncia','Investigaciones','Medidas de resguardo']},
 {i:'finiquito',t:'Contratos y despidos',d:'Revisión antes de contratar o despedir, que es cuando todavía se puede corregir.',l:['Contratos y anexos','Causal y carta de aviso','Finiquitos']},
 {i:'constitucion',t:'Capacitación',d:'Charlas y talleres para jefaturas, equipos y encargados de personas.',l:['Ley Karin','Jornada y remuneraciones','Trato y prevención de conflictos']},
 {i:'demanda',t:'Defensa y fiscalizaciones',d:'Representación en juicios laborales, comparendos y recursos contra multas de la Inspección del Trabajo.',l:['Contestación de demandas','Comparendos de conciliación','Reconsideración de multas']}]};
const $=i=>document.getElementById(i);
// /contacto/?para=empresa deja elegida la opción
if($('ft')){const o={empresa:'Empresa',sindicato:'Sindicato'}[new URLSearchParams(location.search).get('para')];if(o)$('ft').value=o}
// Menú en celular
{const b=$('menu'),n=$('nav');b.addEventListener('click',()=>{const a=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',a);n.classList.toggle('on',a);b.textContent=a?'Cerrar':'Menú'});
 const m=$('mas'),g=$('masg'),ab=x=>{m.setAttribute('aria-expanded',x);g.classList.toggle('on',x)};m.addEventListener('click',()=>ab(m.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('click',e=>{if(!e.target.closest('.nav-g'))ab(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&g.classList.contains('on')){ab(false);m.focus()}})}
// Conteo anónimo: qué botón de contacto se tocó, en qué página y desde qué tipo de sitio se llegó. Sin cookies ni datos de la persona.
{let o='';try{o=sessionStorage.getItem('origen')||''}catch{}
 if(!o){const q=new URLSearchParams(location.search),h=(document.referrer.match(/^https?:\/\/([^/]+)/)||[])[1]||'',c=(q.get('utm_campaign')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);
  o=q.has('gclid')||q.has('gbraid')||q.has('wbraid')||q.get('utm_medium')==='cpc'?'anuncio'+(c?'-'+c:''):/(^|\.)google\./.test(h)?'google':/instagram|facebook|linkedin|tiktok|youtube|lnkd/.test(h)?'redes':!h||h===location.host?'directo':'otro-sitio';try{sessionStorage.setItem('origen',o)}catch{}}
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||navigator.globalPrivacyControl)return;const t=a.href.includes('wa.me/')?'whatsapp':a.href.startsWith('tel:')?'telefono':a.href.startsWith('mailto:')?'correo':'';if(t&&navigator.sendBeacon)navigator.sendBeacon('/api/clic',JSON.stringify({q:t,p:location.pathname.replace(/index\.html$/,'').slice(0,60),o}))},true)}
// Enlaces antiguos (pabloulloa.cl/#causas) llevan a la página nueva
if(location.pathname==='/'){const v={ayuda:'como-ayudo',fallos:'fallos',causas:'precedentes',terreno:'publicaciones/#medios',medios:'publicaciones/#medios',publicaciones:'publicaciones',plazos:'plazos',sobre:'sobre-mi',trayectoria:'sobre-mi',contacto:'contacto'};const ir=()=>{const d=v[location.hash.slice(1)];if(d)location.replace('/'+d+(d.includes('#')?'':'/'))};ir();addEventListener('hashchange',ir)}
// Portada: ver la obra completa
if($('obra')){const o=$('obra');$('verobra').onclick=$('verobra2').onclick=()=>o.showModal();o.onclick=e=>{if(e.target===o||e.target.closest('button'))o.close()}}
// Cada bloque funciona solo en la página que contiene su sección
if($('svcs')){
const sv=$('svcs');
const drawS=w=>sv.innerHTML=svcs[w].map(s=>`<article class="svc"><span class="ico"><svg class="dib" viewBox="0 0 64 64" aria-hidden="true">${ic[s.i]}</svg></span><h3>${s.t}</h3><p style="margin:0">${s.d}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul>${s.u?`<a class="vm" href="${s.u}">${s.v}</a>`:''}</article>`).join('');
document.querySelectorAll('.who button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.who button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.body.dataset.c=b.dataset.w;drawS(b.dataset.w)}));
{const k={trabajador:'p',sindicato:'s',empresa:'e'}[new URLSearchParams(location.search).get('para')]||'p';document.querySelector(`.who button[data-w=${k}]`).click()}
}

// Causas: precedentes del CV. Agrega objetos aquí. n: 1 Corte Suprema · 2 Corte de Apelaciones · 3 primera instancia
const lvl={1:['Corte Suprema','st-ganada'],2:['Corte de Apelaciones','st-apel'],3:['Primera instancia','st-curso']};
const fdia=x=>{const [y,m,d]=x.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'})};
const chips=(el,l,on)=>el.innerHTML=l.map(([k,v])=>`<button class="chip" data-k="${k}" aria-pressed="${on==k}">${esc(v)}</button>`).join('');
// Causas: destacadas primero, luego por instancia y fecha
if($('cases')){let nv='0',tema='',ver=9;const cf=document.getElementById('cf'),ct=document.getElementById('ct'),cg=document.getElementById('cases'),cm=document.getElementById('cmas'),cn=document.getElementById('ccount');
const ord=[...causas].sort((a,b)=>(b.h||0)-(a.h||0)||a.n-b.n||b.f.localeCompare(a.f));
ct.innerHTML='<option value="">Todos los temas</option>'+[...new Set(causas.map(c=>c.c))].sort((a,b)=>a.localeCompare(b,'es')).map(c=>`<option>${esc(c)}</option>`).join('');
const draw=()=>{chips(cf,[['0','Todas'],['1','Corte Suprema'],['2','Cortes de Apelaciones'],['3','Primera instancia']],nv);
 const l=ord.filter(c=>(nv=='0'||c.n==nv)&&(!tema||c.c==tema));
 cg.innerHTML=l.slice(0,ver).map(c=>`<article class="case"><div><span class="tag ${lvl[c.n][1]}">${lvl[c.n][0]}</span></div><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p><div class="fte"><b>Fuente:</b> sentencia de ${fdia(c.f)}, ${esc(c.tr)}. ${esc(c.r)}.</div></article>`).join('')||'<p class="empty">No hay causas publicadas con ese filtro.</p>';
 cn.textContent=l.length?`Mostrando ${Math.min(ver,l.length)} de ${l.length}`:'';cm.hidden=l.length<=ver};
cf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;nv=b.dataset.k;ver=9;draw()});
ct.addEventListener('change',()=>{tema=ct.value;ver=9;draw()});
cm.addEventListener('click',()=>{const n=ver;ver+=12;draw();const x=cg.children[n];if(x){x.tabIndex=-1;x.focus({preventScroll:true})}});draw()}
// Fallos relevantes
if($('fl')){let fn='0',ver=6;const ff=document.getElementById('ff'),fl=document.getElementById('fl'),fm=document.getElementById('fmas');
const ln=([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`;
const draw=()=>{chips(ff,[['0','Todos'],['1','Corte Suprema'],['2','Cortes de Apelaciones']],fn);const l=fallos.filter(x=>fn=='0'||x.n==fn).sort((a,b)=>b.f.localeCompare(a.f));
 fl.innerHTML=l.slice(0,ver).map(x=>`<article class="fallo"><div class="k">${esc(x.tr)}<br>${fdia(x.f)}</div><div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><p><b>Por qué importa.</b> ${esc(x.p)}</p><div class="fte"><b>Fuente oficial:</b> ${esc(x.r)}. ${ln(x.s)}${x.dc?', publicada por Diario Constitucional':''}${x.x?' · '+ln(x.x):''}</div></div></article>`).join('');fm.hidden=l.length<=ver};
ff.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fn=b.dataset.k;ver=6;draw()});
fm.addEventListener('click',()=>{const n=ver;ver+=20;draw();const x=fl.children[n];if(x){x.tabIndex=-1;x.focus({preventScroll:true})}});draw()}

// Publicaciones: la más reciente aparece destacada. Agrega objetos al inicio del arreglo.
const posts=[
 {f:'2026-12-19',c:'Opinión',t:'El debate sobre la embargabilidad de los bienes municipales',r:'Por qué la inembargabilidad del artículo 32 de la Ley 18.695 no puede ser un escudo absoluto frente a las sentencias laborales, incluso respecto de fondos de libre disposición como el Royalty Minero.',b:'Convertir la inembargabilidad municipal en un blindaje generalizado deja sin efecto práctico las sentencias laborales y entrega su cumplimiento a la voluntad del propio deudor. Los aportes del Royalty Minero son de libre disposición y la ley no los declara inembargables; la jurisprudencia exige texto legal expreso o afectación material acreditada a un servicio que no puede paralizarse. La embargabilidad debe ser la regla y la inembargabilidad, una excepción estricta.',u:'/publicaciones/embargabilidad-bienes-municipales.html',m:'https://www.diarioconstitucional.cl/cartas-al-director/el-debate-sobre-la-embargabilidad-de-los-bienes-municipales'},
 {f:'2026-12-10',c:'Opinión',t:'Asignación de experiencia en la educación municipal: el plazo de prescripción de cinco años y la controversia sobre su base de cálculo',r:'Por qué los bienios y trienios de los asistentes de la educación municipal prescriben a los cinco años y sobre qué sueldo debe calcularse su porcentaje.',b:'Los bienios y trienios de los asistentes de la educación municipal nacen de reglamentos y decretos alcaldicios, no del Código del Trabajo. Por eso no les resulta aplicable el plazo de dos años ni el de seis meses de ese código: rige la prescripción quinquenal del Código Civil, que permite reclamar las diferencias devengadas hasta cinco años hacia atrás. Además, el porcentaje de antigüedad debe aplicarse sobre el sueldo base real de cada trabajador y no sobre la Remuneración Básica Mínima Nacional de los docentes. Lo explico con dos causas en las que litigué en Concepción y Tomé.',u:'/publicaciones/asignacion-experiencia-educacion-municipal.pdf'},
 {f:'2026-12-08',c:'Opinión',t:'La declaración de relación laboral: el caballo de Troya jurídico laboral',r:'Cómo la acción declarativa de relación laboral, con dos años de prescripción, permite llevar al juicio otras acciones que de otro modo caducarían.',b:'Contratar a honorarios no basta para evitar el Código del Trabajo. Si el vínculo cumple los indicios de subordinación y dependencia, la acción declarativa puede deducirse hasta dos años después del término de los servicios y, en el mismo libelo, incluir el despido, las cotizaciones impagas, el feriado y las prestaciones. Las diferencias entre el sector privado y el Estado cambian el alcance de la sanción de nulidad del despido.',u:'/publicaciones/declaracion-relacion-laboral.html',m:'https://www.diarioconstitucional.cl/cartas-al-director/la-declaracion-de-relacion-laboral-el-caballo-de-troya-juridico-laboral'},
 {f:'2026-12-02',c:'Cambios legales',t:'Jornada de 42 horas: qué cambió y qué viene',r:'Desde abril de 2026 la jornada ordinaria máxima es de 42 horas semanales, y en 2028 llegará a 40. Te explico cómo revisar tu contrato.',b:'La Ley 21.561 rebaja la jornada de forma gradual: 44 horas desde abril de 2024, 42 desde abril de 2026 y 40 desde abril de 2028. La rebaja no puede significar una disminución de tu remuneración. Si tu empleador no ajustó la jornada o redujo tu sueldo, guarda tus liquidaciones y registros de asistencia: es una infracción que se puede denunciar ante la Inspección del Trabajo o reclamar judicialmente.'},
 {f:'2026-11-24',c:'Sindicatos',t:'Fuero sindical: a quién protege y por cuánto tiempo',r:'Dirigentes, candidatos y trabajadores en negociación tienen protección contra el despido. Los casos y los plazos.',b:'El fuero impide despedir sin autorización previa del tribunal (desafuero). Protege a los directores sindicales durante su mandato y hasta seis meses después, a los candidatos en el período de elecciones y a los trabajadores involucrados en una negociación colectiva durante el proceso. Un despido de un trabajador con fuero sin desafuero es nulo y procede el reintegro.'},
 {f:'2026-11-12',c:'Acoso y Ley Karin',t:'Ley Karin: qué debe hacer tu empleador cuando denuncias',r:'Desde agosto de 2024 toda empresa debe investigar las denuncias de acoso y adoptar medidas de resguardo de inmediato.',b:'La Ley 21.643 obliga a contar con un protocolo de prevención, recibir la denuncia, adoptar medidas de resguardo (como separar espacios o redistribuir jornada) e investigar en plazo, ya sea internamente o derivando a la Dirección del Trabajo. Si la empresa no actúa o te perjudica por denunciar, puede proceder una tutela de derechos fundamentales.'},
 {f:'2026-10-30',c:'Despidos',t:'Antes de firmar el finiquito, revisa estas cinco cosas',r:'Firmar sin reserva puede cerrar la puerta a reclamar. Una lista simple para llevar a la notaría.',b:'Revisa que la causal coincida con la carta, que estén las indemnizaciones que correspondan, el feriado proporcional, las remuneraciones pendientes y que tus cotizaciones estén pagadas. Si no estás de acuerdo con algo, puedes firmar con reserva de derechos, escribiendo de tu puño y letra qué reclamarás. Sin esa reserva, el finiquito tiene poder liberatorio respecto de lo que en él se señala.'}];
const fmt=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'})};
if($('pfeat')){
let pcat='Todo',q='';const pf=document.getElementById('pf'),pfe=document.getElementById('pfeat'),pm=document.getElementById('pmore');
const cats=['Todo',...new Set(posts.map(p=>p.c))];
const drawPF=()=>pf.innerHTML=cats.map(c=>`<button class="chip" data-c="${esc(c)}" aria-pressed="${pcat===c}">${esc(c)}</button>`).join('');
const card=(p,feat)=>`<article class="post ${feat?'feat':'mini'}"><div class="k">${fmt(p.f)} · ${esc(p.c)}</div><h3>${esc(p.t)}</h3><p style="margin:4px 0 0">${esc(p.r)}</p><details><summary>${p.u?'Leer resumen':'Leer completo'}</summary><div class="body">${esc(p.b)}</div></details>${p.u?`<p style="margin:10px 0 0"><a href="${p.u}">Leer el artículo completo</a>${p.m?` · <a href="${p.m}" target="_blank" rel="noopener">También en Diario Constitucional</a>`:''}</p>`:''}</article>`;
const drawP=()=>{const n=q.toLowerCase();const l=posts.filter(p=>(pcat==='Todo'||p.c===pcat)&&(!n||(p.t+p.r+p.b+p.c).toLowerCase().includes(n))).sort((a,b)=>b.f.localeCompare(a.f));
 if(!l.length){pfe.innerHTML='<p class="empty">No encontré publicaciones con esa búsqueda.</p>';pm.innerHTML='';return}
 pfe.innerHTML=card(l[0],true);pm.innerHTML=l.slice(1).map(p=>card(p,false)).join('')||'<p class="empty">Sin más publicaciones en este tema.</p>'};
pf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pcat=b.dataset.c;drawPF();drawP()});
document.getElementById('q').addEventListener('input',e=>{q=e.target.value;drawP()});
drawPF();drawP();
}
// Documentos laborales
if($('dl')){const T={normas:'Normas',formularios:'Formularios y declaraciones',guias:'Guías'};let v=T[location.hash.slice(1)]?location.hash.slice(1):'normas';const s=$('dq'),nz=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const it=x=>`<li><div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><small>${esc(x.f)}</small></div><div class="dlk">${x.l.map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(x.t+': '+t)}">${esc(t)}</a>`).join('')}</div></li>`;
const draw=()=>{const q=nz(s.value.trim()).split(/\s+/).filter(Boolean);const cu=k=>documentos[k].map(g=>({g:g.g,i:g.i.filter(x=>{const h=nz([x.t,x.d,x.f,x.k,g.g].join(' '));return q.every(w=>h.includes(w))})})).filter(g=>g.i.length);
 const n={};for(const k in T)n[k]=cu(k).reduce((a,g)=>a+g.i.length,0);
 if(q.length&&!n[v])for(const k in T)if(n[k]){v=k;break}
 $('dt').innerHTML=Object.keys(T).map(k=>`<button type="button" data-k="${k}" aria-pressed="${k===v}">${T[k]} <span>${n[k]}</span></button>`).join('');
 const l=cu(v);$('dl').innerHTML=l.map((g,i)=>`<details class="dg"${q.length||i===0?' open':''}><summary><h2>${esc(g.g)}</h2><span>${g.i.length}</span></summary><ul>${g.i.map(it).join('')}</ul></details>`).join('')||'<p class="empty">No encontré documentos con esa búsqueda. Prueba con una sola palabra, como despido, licencia o jornada.</p>'};
$('dt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;v=b.dataset.k;history.replaceState(null,'','#'+v);draw()});s.addEventListener('input',draw);draw()}
// Portada: lo último
if($('ult')){const u=(k,x,h)=>`<li><small>${k} · ${fmt(x.f)}</small><a href="${h}">${esc(x.t)}</a></li>`;const z=l=>[...l].sort((a,b)=>b.f.localeCompare(a.f));
 $('ult').innerHTML=z(fallos).slice(0,3).map(x=>u(x.n==1?'Fallo, Corte Suprema':'Fallo, Corte de Apelaciones',x,'/fallos/')).join('');$('ulp').innerHTML=z(posts).slice(0,3).map(x=>u(x.c,x,x.u||'/publicaciones/')).join('')}

if($('f')){
// Contacto: el sitio no envía correos; arma el mensaje para copiarlo.
const f=document.getElementById('f'),out=document.getElementById('out');
f.addEventListener('submit',e=>{e.preventDefault();
 const n=document.getElementById('fn').value.trim(),m=document.getElementById('fm').value.trim(),t=document.getElementById('ft').value,d=document.getElementById('fd').value;
 if(!n||!m){out.className='out on';out.textContent='Completa tu nombre y una breve descripción de lo que pasó.';return}
 const txt=`Hola Pablo, soy ${n} (${t}).${d?' Fecha: '+fmt(d)+'.':''}\n\n${m}`;
 out.className='out on';out.innerHTML=`<b>Tu mensaje está listo.</b> Cópialo y envíalo a pabl.ulloa@gmail.com, o mándalo directo por WhatsApp.<pre>${esc(txt)}</pre><button type="button" class="btn" id="cp">Copiar mensaje</button> <a class="wa" style="margin-top:8px" target="_blank" rel="noopener" href="https://wa.me/56978538983?text=${encodeURIComponent(txt)}">Enviar por WhatsApp</a>`;
 document.getElementById('cp').addEventListener('click',async ev=>{try{await navigator.clipboard.writeText(txt);ev.target.textContent='Copiado'}catch(_){ev.target.textContent='Selecciona el texto y cópialo'}});
});
}
}
