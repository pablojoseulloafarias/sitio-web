// Apartado de educación: docentes y asistentes, sector público y particular. Usa las funciones de motor.js
if(typeof module!=='undefined')Object.assign(globalThis,require('./motor.js'));
const ED='https://www.bcn.cl/leychile/navegar?idNorma=60439',AE='https://www.bcn.cl/leychile/navegar?idNorma=1123513';
Object.assign(F,{
ed41:{t:'ley',n:'Estatuto Docente, art. 41 bis',d:'Sector municipal: el contrato vigente en diciembre se prorroga por enero y febrero si hay más de 6 meses continuos de servicio.',u:ED},
ed48:{t:'ley',n:'Estatuto Docente, art. 48',d:'Asignación de experiencia: 3,38% de la remuneración básica por el primer bienio y 3,33% por cada uno siguiente, con tope de 50%.',u:ED},
ed49:{t:'ley',n:'Estatuto Docente, art. 49',d:'Asignación por tramo de desarrollo profesional: suma un componente de experiencia, uno de progresión y uno fijo.',u:ED},
ed50:{t:'ley',n:'Estatuto Docente, art. 50',d:'Reconocimiento por docencia con alta concentración de alumnos prioritarios: 20% de la asignación de tramo más un monto fijo.',u:ED},
ed73:{t:'ley',n:'Estatuto Docente, art. 73',d:'Supresión de horas: un mes de las remuneraciones de las horas suprimidas por cada año de servicio y fracción superior a 6 meses, con máximo de 11.',u:ED},
ed75:{t:'ley',n:'Estatuto Docente, art. 75',d:'Si el término no cumple la ley, se reclama ante el tribunal del trabajo en 60 días desde la notificación y se pide la reincorporación.',u:ED},
ed82:{t:'ley',n:'Estatuto Docente, art. 82',d:'Sector particular: el contrato vigente en diciembre se prorroga por enero y febrero si hay más de 6 meses continuos de servicio.',u:ED},
ed87:{t:'ley',n:'Estatuto Docente, art. 87',d:'Sector particular: si se despide por el art. 161, se pagan además las remuneraciones hasta el término del año laboral, salvo aviso con 60 días y término el día anterior al inicio de clases.',u:ED},
brp:{t:'ley',n:'Ley 20.158 (BRP)',d:'Bonificación de reconocimiento profesional por título y mención, proporcional a las horas y con tope de 30.',u:'https://www.bcn.cl/leychile/'},
l20903:{t:'ley',n:'Ley 20.903 (Carrera Docente)',d:'Crea los tramos y las asignaciones del sistema de desarrollo profesional docente.',u:'https://www.bcn.cl/leychile/'},
l21806:{t:'ley',n:'Ley 21.806',d:'Reajustó las remuneraciones del sector público en 2,0% desde diciembre de 2025 y 1,4% desde junio de 2026.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2026/02/05/44368-B/01/2766382.pdf'},
v21:{t:'admin',n:'Mineduc (CPEIP), valores 2021 de la Carrera Docente',d:'Montos oficiales desde los que se aplica cada ley de reajuste.',u:'https://estandaresdocentes.mineduc.cl/valores-2021-cd/'},
l21405:{t:'ley',n:'Ley 21.405, art. 1',d:'Reajuste de 6,1% desde el 1 de diciembre de 2021.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2021/12/22/43134/01/2060825.pdf'},
l21526:{t:'ley',n:'Ley 21.526, art. 1',d:'Reajuste de 12% desde el 1 de diciembre de 2022, también para la unidad de subvención educacional.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2022/12/28/43437-B/01/2245252.pdf'},
l21647:{t:'ley',n:'Ley 21.647, arts. 1 y 100',d:'Reajuste de 4,3% desde el 1 de diciembre de 2023 y de 0,5% desde el 1 de junio de 2024.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2023/12/23/43733-B/01/2428562.pdf'},
d608:{t:'regl',n:'Decreto 608 de 2024, Hacienda',d:'Declara cumplida la condición del reajuste de 0,5% desde el 1 de junio de 2024.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2024/06/04/43867/01/2499974.pdf'},
l21724:{t:'ley',n:'Ley 21.724, art. 1',d:'Reajustes de 3,0% desde diciembre de 2024, 1,2% desde enero de 2025 y 0,64% desde junio de 2025.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2025/01/03/44039/01/2592142.pdf'},
b58:{t:'ley',n:'Ley 21.806, art. 58',d:'Bono extraordinario 2026 para asistentes municipales con contrato vigente al 31 de octubre de 2025, según bienios y categoría.',u:'https://www.diariooficial.interior.gob.cl/publicaciones/2026/02/05/44368-B/01/2766382.pdf'},
ct168:{t:'ley',n:'Código del Trabajo, arts. 168 y 1',d:'Se aplica en forma supletoria a los asistentes de la educación: 60 días hábiles para reclamar, con suspensión por reclamo administrativo y tope de 90.',u:'https://www.bcn.cl/leychile/navegar?idNorma=207436'},
dtTramo:{t:'admin',n:'Dirección del Trabajo, criterio sobre particulares subvencionados',d:'Al ingresar a la carrera docente se tiene derecho a las asignaciones de experiencia, de tramo y de alumnos prioritarios, si se cumplen los requisitos.',u:'https://www.dt.gob.cl/legislacion/1611/w3-article-127070.html'},
dt73:{t:'admin',n:'Dirección del Trabajo, art. 73 del Estatuto Docente',d:'Mientras no se pague el total de la indemnización, la relación laboral se entiende vigente.',u:'https://www.dt.gob.cl/legislacion/1611/w3-article-125032.html'},
s2829:{t:'juris',n:'Corte Suprema, rol 2.829-2014 (05-05-2015)',d:'El plazo de 2 años del art. 510 alcanza a los derechos regidos por el Código. Los creados por otra norma siguen las reglas del Código Civil.',u:'https://pabloulloa.cl/publicaciones/asignacion-experiencia-educacion-municipal.pdf'},
sTome:{t:'juris',n:'Juzgado de Letras de Tomé, RIT O-30-2019 (28-03-2022)',d:'Los bienios de asistentes de la educación municipales se calculan sobre el sueldo base real y no sobre la remuneración básica docente. Causa patrocinada por Pablo José Ulloa Farías.',u:'https://pabloulloa.cl/publicaciones/asignacion-experiencia-educacion-municipal.pdf'},
sLota:{t:'juris',n:'Juzgado de Letras y Garantía de Lota, RIT O-13-2019',d:'Condenó a la municipalidad a pagar el bono de desempeño laboral a 44 asistentes de la educación.',u:'https://pabloulloa.cl/'},
l19464:{t:'ley',n:'Ley 19.464',d:'Bonificación para asistentes de la educación. Los municipales se rigen por el Código del Trabajo.',u:'https://www.bcn.cl/leychile/'},
ae34:{t:'ley',n:'Ley 21.109, arts. 33 y 34',d:'Término de asistentes de Servicios Locales. Por ajuste de dotación: un mes por año de servicio, con máximo de 11.',u:AE},
ae48:{t:'ley',n:'Ley 21.109, art. 48',d:'Asignación de experiencia en Servicios Locales: 2% de la remuneración mínima de la categoría por cada bienio, con límite de 30 años.',u:AE},
ae50:{t:'ley',n:'Ley 21.109, art. 50',d:'Bono de desempeño laboral anual de hasta 10 UF por jornada completa, con contrato vigente al 31 de agosto.',u:AE},
retD:{t:'ley',n:'Ley 20.976, retiro voluntario docente',d:'Bonificación proporcional a horas y años de servicio en el sector público.',u:'https://www.colegiodeprofesores.cl/wp-content/uploads/2026/06/BONO-RETIRO-DOCENTE-PREGUNTAS-FRECUENTES-23.03.2026-2.pdf'},
retA:{t:'ley',n:'Ley 20.964, retiro voluntario de asistentes',d:'Contempla 2.500 cupos para 2026 y una bonificación adicional según los años de servicio.',u:'https://www.bcn.cl/leychile/navegar?idNorma=1096100'}});
// Valores fijados por ley. Fuente: Mineduc 2021 más cada ley de reajuste, contrastados con las escalas publicadas.
// Al publicarse un nuevo reajuste se agrega una fila. Orden: hora [básica, media]; prog [inicial, temprano, avanzado, experto I, experto II]; fijo [avanzado, I, II]; si/no = BRP [título, mención] dentro o fuera de la carrera; pri [fijo, adicional]
const EDU=[
{d:'2021-12',p:6.1,hora:[15694,16513],prog:[15523,51155,102955,385970,830622],fijo:[106856,148412,225586],si:[275763,91923],no:[78564,26189],pri:[51915,71238]},
{d:'2022-12',p:12,hora:[17577,18495],prog:[17386,57294,115310,432286,930297],fijo:[119679,166221,252656],si:[308855,102954],no:[87992,29332],pri:[58145,79787]},
{d:'2023-12',p:4.3,hora:[18333,19290],prog:[18134,59758,120268,450874,970300],fijo:[124825,173369,263520],si:[322136,107381],no:[91776,30593],pri:[60645,83218]},
{d:'2024-06',p:0.5,hora:[18425,19386],prog:[18225,60057,120869,453128,975152],fijo:[125449,174236,264838],si:[323747,107918],no:[92235,30746],pri:[60948,83634]},
{d:'2024-12',p:3,hora:[18978,19968],prog:[18772,61859,124495,466722,1004406],fijo:[129212,179463,272783],si:[333459,111156],no:[95002,31668],pri:[62776,86143]},
{d:'2025-01',p:1.2,hora:[19206,20208],prog:[18997,62601,125989,472323,1016460],fijo:[130763,181617,276056],si:[337461,112490],no:[96142,32047],pri:[63529,87177]},
{d:'2025-06',p:0.64,hora:[19329,20337],prog:[19119,63002,126795,475346,1022964],fijo:[131600,182779,277823],si:[339621,113210],no:[96757,32253],pri:[63936,87735]},
{d:'2025-12',p:2,hora:[19716,20744],prog:[19501,64262,129331,484853,1043424],fijo:[134232,186435,283379],si:[346413,115474],no:[98692,32898],pri:[65215,89490]},
{d:'2026-06',p:1.4,hora:[19992,21034],prog:[19774,65162,131142,491641,1058031],fijo:[136111,189045,287346],si:[351263,117091],no:[100074,33359],pri:[66128,90743]}
];
const LEYR={'2021-12':'Ley 21.405','2022-12':'Ley 21.526','2023-12':'Ley 21.647','2024-06':'Decreto 608','2024-12':'Ley 21.724','2025-01':'Ley 21.724','2025-06':'Ley 21.724','2025-12':'Ley 21.806','2026-06':'Ley 21.806'};
// Remuneración mínima, art. 21 de la Ley 19.429: [auxiliar, administrativo, técnico]
const MINR=[['2021-01',403904,449506,478170],['2022-01',428542,476926,507338],['2023-01',479967,534157,568219],['2024-01',503005,559797,595494],['2025-01',534191,594504,632415],['2025-06',537712,598423,636583],['2026-01',564598,628344,668412]];
const BONO58={profesional:72088,tecnico:60880,administrativo:57232,auxiliar:51424};
const FEDU=['v21','l21405','l21526','l21647','d608','l21724','l21806'];
const val=k=>EDU.filter(x=>x.d<=k).pop()||EDU[0],minR=k=>MINR.filter(x=>x[0]<=k).pop()||MINR[0],TR=['inicial','temprano','avanzado','exp1','exp2'];
const publico=a=>a.edSec==='slep'||a.edSec==='muni';
// Bienios cumplidos en un mes: retrocede uno por cada período anterior al último cumplido. Sin fecha, supone que se cumplió hoy (lo más bajo).
function bien(a,k,hoy){const n=Math.floor(N(a.edBien)),p=12*(a.edRol==='asistente'&&a.edSec==='muni'&&a.edRegl==='otro'?N(a.edPerA)||3:2),f=a.edFBien||iso(hoy);
  const u=(+f.slice(0,4))*12+(+f.slice(5,7)),c=(+k.slice(0,4))*12+(+k.slice(5,7));return Math.max(0,c>=u?n:n-Math.ceil((u-c)/p))}
function sueldoDocente(a,k,b){
  const e=val(k),h=Math.min(44,N(a.edHoras)),car=a.edCar!=='no',L=[];b=Math.min(15,b);
  const add=(k,n,v,fu)=>L.push({k,n,v:Math.round(v),fu});
  const rb=e.hora[a.edNivel==='media'?1:0]*h;add('rb','Remuneración básica',rb,FEDU);
  const pe=b?(car?Math.min(50,3.38+3.33*(b-1)):Math.min(100,6.76+6.66*(b-1))):0,ex=rb*pe/100;
  if(car||publico(a))add('ex','Asignación de experiencia',ex,['ed48']);
  if(car){
    const t=Math.max(0,TR.indexOf(a.edTramo)),at=ex+e.prog[t]*h/44*b/15+(t>1?e.fijo[t-2]:0)*h/44;
    add('tr','Asignación por tramo',at,['ed49','l20903'].concat(a.edSec==='subv'?['dtTramo']:[]));
    if(a.edPrio==='60'||a.edPrio==='80')add('pr','Alumnos prioritarios',at*.2+(e.pri[0]+(a.edPrio==='80'&&t>1?e.pri[1]:0))*h/44,['ed50']);
  }
  const B=car?e.si:e.no,m=a.edTit==='ambos'?B[0]+B[1]:a.edTit==='titulo'?B[0]:0;
  if(m)add('br','Reconocimiento profesional (BRP)',m*Math.min(h,30)/30,['brp']);
  if(N(a.edZona)&&publico(a))add('zo','Asignación de zona',rb*Math.min(N(a.edZona),100)/100,['calc']);
  return L;
}
// base(k): sueldo base del mes, o null si no se conoce
function sueldoAsistente(a,k,b,hoyK){
  const j=Math.min(44,N(a.edHoras)||44)/44;
  if(a.edSec==='slep'){
    const c={auxiliar:1,administrativo:2,tecnico:3}[a.edCat],base=c?minR(k)[c]:N(a.edBase)*val(k).hora[0]/val(hoyK||k).hora[0];
    return[{k:'ex',n:'Asignación de experiencia',v:Math.round(base*.02*Math.min(b,15)*j),fu:['ae48']}];
  }
  const y=k.slice(0,4),Y=(hoyK||k).slice(0,4),base=y===Y?N(a.edBase):N(a['edB'+y]),p=a.edRegl==='otro'?N(a.edPctP)*b:b?Math.min(100,6.76+6.66*(b-1)):0;
  return[{k:'ex',n:'Asignación de experiencia',v:base?Math.round(base*p/100):null,fu:['sTome','l19464','s2829']}];
}
function eduDif(a,hoy){
  const doc=a.edRol==='docente',fin=a.edHasta&&dd(a.edHasta)<hoy?dd(a.edHasta):hoy,kr=iso(fin).slice(0,7),mes=k=>doc?sueldoDocente(a,k,bien(a,k,hoy)):sueldoAsistente(a,k,bien(a,k,hoy),kr);
  const L=mes(kr),r={doc,kr,filas:[],mes:0,min:0,max:0,total:L.reduce((s,x)=>s+(x.v||0),0),extra:[],falta:[],per:[]},prop={};
  for(const x of L){const p=a['edP_'+x.k],hay=p!==undefined&&p!=='',dif=hay?Math.max(0,x.v-N(p)):null;r.filas.push({...x,pag:hay?N(p):null,dif});prop[x.k]=dif&&x.v?dif/x.v:0}
  r.mes=r.filas.reduce((s,x)=>s+(x.dif||0),0);
  const ini=a.edDesde?dd(a.edDesde):null;
  if(ini&&r.mes){
    const lim=masM(hoy,-60),l2=masM(hoy,-24),d0=ini>lim?ini:lim,fal=new Set();
    let d=new Date(d0.getFullYear(),d0.getMonth(),1,12);
    while(d<=fin){
      const k=iso(d).slice(0,7),n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),f=new Date(d.getFullYear(),d.getMonth(),n,12);
      const frac=de=>{const x=de>d?de:d,y=fin<f?fin:f;return y<x?0:(dias(x,y)+1)/n};
      const M=mes(k);let v=0;for(const x of M){if(x.v===null)fal.add(k.slice(0,4));else v+=x.v*(prop[x.k]||0)}
      r.max+=v*frac(d0);r.min+=v*frac(ini>l2?ini:l2);
      if(doc){const e=val(k);if(!r.per.includes(e))r.per.push(e)}
      d=new Date(d.getFullYear(),d.getMonth()+1,1,12);
    }
    r.falta=[...fal];r.rec=ini<lim;
  }
  if(!doc&&publico(a)&&N(a.edBono)){const n=Math.min(5,Math.floor(N(a.edBono))),h=Math.min(44,N(a.edHoras)||44)/44;r.extra.push({n:'Bono de desempeño laboral',min:6*PAR.uf*h*n,max:10*PAR.uf*h*n,f:`${n} ${n===1?'año':'años'} × 6 a 10 UF${h<1?', proporcional a la jornada':''}`,fu:['ae50','sLota']})}
  if(!doc&&a.edSec==='muni'&&BONO58[a.edB58]){
    const b=Math.min(15,a.edRegl==='otro'?Math.floor(bien(a,'2026-01',hoy)*(N(a.edPerA)||3)/2):bien(a,'2026-01',hoy)),h=Math.min(44,N(a.edHoras)||44)/44,v=BONO58[a.edB58]*b*h;
    if(v)r.extra.push({n:'Bono extraordinario 2026, por años de servicio',min:v,max:v,f:`${b} ${b===1?'bienio':'bienios'} × $${BONO58[a.edB58].toLocaleString('es-CL')}${h<1?', proporcional a la jornada':''}`,fu:['b58']});
  }
  if(N(a.edOtro))r.extra.push({n:'Otras bonificaciones impagas',min:N(a.edOtro),max:N(a.edOtro),f:'Total que indicaste',fu:['l19464','cc2515']});
  r.tmin=r.min+r.extra.reduce((s,x)=>s+x.min,0);r.tmax=r.max+r.extra.reduce((s,x)=>s+x.max,0);
  r.prox=ini?masM(ini>masM(hoy,-60)?ini:masM(hoy,-60),60):null;
  return r;
}
function eduTermino(a,hoy){
  const doc=a.edRol==='docente',T=dd(a.termino),I=dd(a.inicio),t=tiempo(I,T),R=N(a.edRem),items=[],$=x=>'$'+Math.round(x).toLocaleString('es-CL');
  const an=Math.floor(t.m/12),fr=t.m%12,anos=Math.min(11,an+((fr>6||(fr===6&&t.d>0))?1:0));
  if(a.edCausal==='horas'){
    const H=N(a.edHoras)||44,S=Math.min(H,N(a.edHSup)||H),v=R*(doc?S/H:1)*anos,pg=N(a.pagIas);
    items.push({n:doc?'Indemnización por supresión de horas':'Indemnización por ajuste de dotación',v:Math.max(0,v-pg),f:`${anos} ${anos===1?'año':'años'} × ${$(R*(doc?S/H:1))}${doc&&S<H?` (${S} de ${H} horas)`:''}${pg?` menos ${$(pg)} pagados`:''}`,fu:doc?['ed73']:['ae34']});
    if(doc&&v-pg>1&&T<hoy)items.push({n:'Remuneraciones mientras no se pague la indemnización',v:R*S/H*dias(T,hoy)/30,f:`${(dias(T,hoy)/30).toFixed(1).replace('.',',')} meses × ${$(R*S/H)}. Aumenta cada mes.`,fu:['ed73','dt73']});
  }
  if(doc&&T.getMonth()===11&&(t.m>6||(t.m===6&&t.d>0))&&a.edCausal==='plazo')items.push({n:'Remuneraciones de enero y febrero',v:R*2,f:`2 meses × ${$(R)}`,fu:['ed41']});
  const c=caducidad(T,null,null,hoy);
  return{doc,items,anos,total:items.reduce((s,x)=>s+x.v,0),seguro:mas(T,60),habil:c.base,T};
}
if(typeof module!=='undefined')module.exports={...require('./motor.js'),EDU,MINR,val,minR,bien,sueldoDocente,sueldoAsistente,eduDif,eduTermino};
