// Motor de cálculo: montos y plazos laborales (Chile). Sin dependencias ni acceso a la página.
// PARÁMETROS QUE SE ACTUALIZAN: revisar cada vez que cambien la UF, el ingreso mínimo o la jornada.
const PAR={uf:41614.21,ufFecha:'2026-12-23',imm:553553,immDesde:'2026-05-01',jornada:42};
const FER={2023:"0102 0407 0408 0501 0621 0626 0815 0918 0919 1009 1027 1101 1208 1225",2024:"0101 0329 0330 0501 0521 0620 0629 0716 0815 0918 0919 0920 1012 1031 1101 1225",2025:"0101 0418 0419 0501 0521 0620 0716 0815 0918 0919 1031 1101 1208 1225",2026:"0101 0403 0404 0501 0521 0629 0716 0815 0918 0919 1012 1031 1208 1225",2027:"0101 0326 0327 0501 0521 0621 0628 0716 0917 0918 1011 1101 1208 1225",2028:"0101 0414 0415 0501 0620 0626 0815 0918 0919 1009 1027 1101 1208 1225",2029:"0101 0330 0331 0501 0521 0620 0702 0716 0815 0917 0918 0919 1015 1101 1102 1208 1225"};
const CT='https://www.bcn.cl/leychile/navegar?idNorma=207436',PJ='https://juris.pjud.cl/busqueda/pagina_detalle_sentencia/?k=';
// t: ley | juris | admin | regl | calc
const F={
a9:{t:'ley',n:'Código del Trabajo, art. 9',d:'El contrato debe constar por escrito.',u:CT},
a30:{t:'ley',n:'Código del Trabajo, arts. 30 y 32',d:'Las horas extraordinarias se pagan con un recargo de 50% sobre el sueldo convenido.',u:CT},
a45:{t:'ley',n:'Código del Trabajo, art. 45',d:'Semana corrida: los domingos y festivos se pagan con el promedio de lo devengado, dividido por los días que legalmente se debió trabajar. Con sueldo mensual y variables, se usa solo la parte variable. No cuentan gratificaciones, aguinaldos ni bonificaciones accesorias.',u:CT},
l20281:{t:'ley',n:'Ley 20.281',d:'Extendió la semana corrida a quienes tienen sueldo mensual más remuneraciones variables.',u:'https://www.bcn.cl/leychile/'},
l20613:{t:'ley',n:'Ley 20.613',d:'Incluye la semana corrida en la base de cálculo del feriado.',u:'https://www.bcn.cl/leychile/navegar?idNorma=1042711'},
dtSC:{t:'admin',n:'Dirección del Trabajo, ORD. 6555 (14-12-2015)',d:'Permite calcular por mes: se suman las variables y se dividen por los días que se debió trabajar en ese mes.',u:'https://dt.gob.cl/legislacion/1624/w3-article-108376.html'},
dtSC5:{t:'admin',n:'Dirección del Trabajo, ORD. 1036/50 (08-02-1996)',d:'Sostiene que no hay semana corrida con jornada distribuida en menos de 5 días a la semana.',u:'https://dt.gob.cl/legislacion/1624/w3-article-88403.html'},
sSC:{t:'juris',n:'Corte Suprema, rol 55.275-2024 (20-10-2026)',d:'Con sueldo mensual y variables, no se exige que la parte variable se devengue día a día. Fallo con voto en contra.',u:'https://actualidadjuridica.doe.cl/corte-suprema-rechaza-exigir-devengo-diario-para-semana-corrida/'},
sSC2:{t:'juris',n:'Corte Suprema, rol 2.919-2023 (06-03-2024)',d:'Unificación, por mayoría: el devengo diario no es requisito de la semana corrida en la remuneración mixta.',u:'https://vlex.cl/vid/sentencia-n-2919-2023-1025713680'},
a47:{t:'ley',n:'Código del Trabajo, arts. 47 y 50',d:'Gratificación legal: 25% de lo devengado, con tope anual de 4,75 ingresos mínimos.',u:CT},
a63:{t:'ley',n:'Código del Trabajo, arts. 63 y 173',d:'Reajustes e intereses de las sumas adeudadas.',u:CT},
a67:{t:'ley',n:'Código del Trabajo, arts. 67, 69, 71 y 73',d:'Feriado anual de 15 días hábiles, sábado inhábil para este efecto, y compensación al término.',u:CT},
a159:{t:'ley',n:'Código del Trabajo, art. 159',d:'Causales objetivas de término, como vencimiento del plazo o conclusión de la obra.',u:CT},
a162:{t:'ley',n:'Código del Trabajo, art. 162',d:'Comunicación del despido, indemnización sustitutiva del aviso previo y nulidad por cotizaciones impagas.',u:CT},
a163:{t:'ley',n:'Código del Trabajo, art. 163',d:'Años de servicio: 30 días por año y fracción superior a 6 meses, tope 330 días. Obra o faena: 2,5 días por mes.',u:CT},
a168:{t:'ley',n:'Código del Trabajo, art. 168',d:'Acción por despido injustificado: recargos, 60 días hábiles, suspensión por reclamo y límite de 90 días hábiles.',u:CT},
a171:{t:'ley',n:'Código del Trabajo, art. 171',d:'Despido indirecto: 60 días hábiles desde el término y aumento de 50% o de hasta 80%.',u:CT},
a172:{t:'ley',n:'Código del Trabajo, art. 172',d:'Define la última remuneración mensual y su tope de 90 UF.',u:CT},
a177:{t:'ley',n:'Código del Trabajo, art. 177',d:'Finiquito: formalidades y 10 días hábiles para ponerlo a disposición.',u:CT},
a201:{t:'ley',n:'Código del Trabajo, arts. 174 y 201',d:'Fuero maternal hasta un año después del descanso de maternidad y 60 días hábiles para pedir la reincorporación.',u:CT},
a243:{t:'ley',n:'Código del Trabajo, arts. 174 y 243',d:'Fuero de los directores sindicales y autorización judicial previa.',u:CT},
a452:{t:'ley',n:'Código del Trabajo, art. 452',d:'La demanda se contesta por escrito con al menos 5 días de anticipación a la audiencia preparatoria.',u:CT},
a500:{t:'ley',n:'Código del Trabajo, art. 500',d:'Procedimiento monitorio: 10 días hábiles para reclamar de la sentencia.',u:CT},
a503:{t:'ley',n:'Código del Trabajo, art. 503',d:'Reclamo judicial de una multa administrativa: 15 días hábiles.',u:CT},
a485:{t:'ley',n:'Código del Trabajo, arts. 485 y 486',d:'Tutela de derechos fundamentales durante la relación laboral: 60 días desde la vulneración, con la misma suspensión del art. 168.',u:CT},
a489:{t:'ley',n:'Código del Trabajo, art. 489',d:'Tutela con ocasión del despido: indemnización adicional de 6 a 11 meses. El despido injustificado se demanda en subsidio.',u:CT},
a510:{t:'ley',n:'Código del Trabajo, art. 510',d:'Prescripción: 2 años, 6 meses desde el término, 6 meses para nulidad del despido y 6 meses para horas extraordinarias.',u:CT},
karin:{t:'ley',n:'Ley 21.643 (Ley Karin), arts. 211-A y siguientes del Código',d:'Protocolo de prevención, denuncia, medidas de resguardo e investigación de acoso y violencia.',u:CT},
ds21:{t:'regl',n:'Decreto 21 de 2024, Ministerio del Trabajo',d:'Reglamento de los procedimientos de investigación de acoso sexual, laboral y violencia en el trabajo.',u:'https://www.bcn.cl/leychile/'},
ds44:{t:'regl',n:'Decreto 44 de 2024, Ministerio del Trabajo',d:'Reglamento de gestión preventiva de los riesgos laborales.',u:'https://www.bcn.cl/leychile/'},
l19728:{t:'ley',n:'Ley 19.728, art. 13',d:'Permite imputar el aporte del empleador al seguro de cesantía cuando se despide por el art. 161.',u:'https://www.bcn.cl/leychile/'},
l17322:{t:'ley',n:'Ley 17.322, art. 31 bis',d:'El cobro de cotizaciones prescribe en 5 años desde el término de los servicios.',u:'https://www.bcn.cl/leychile/'},
l16744:{t:'ley',n:'Ley 16.744, arts. 69 y 79',d:'Accidentes del trabajo: indemnización por culpa del empleador y prescripción de 5 años.',u:'https://www.bcn.cl/leychile/'},
l21561:{t:'ley',n:'Ley 21.561 (40 horas)',d:'Jornada ordinaria máxima de 42 horas semanales desde el 26 de abril de 2026.',u:'https://www.bcn.cl/leychile/'},
l21830:{t:'ley',n:'Ley 21.830',d:'Ingreso mínimo mensual de $553.553 desde el 1 de mayo de 2026.',u:'https://www.bcn.cl/leychile/navegar?idLey=21830'},
cc1556:{t:'ley',n:'Código Civil, art. 1556',d:'La indemnización de perjuicios comprende el daño emergente y el lucro cesante.',u:'https://www.bcn.cl/leychile/'},
sBase:{t:'juris',n:'Corte Suprema, rol 40.802-2022 (18-12-2023)',d:'La base incluye todo pago permanente, sea o no remuneración según el art. 41.',u:PJ+'K3kxVVFYemdJNUIyVWRud2VibVo2dz09'},
sHE:{t:'juris',n:'Corte Suprema, unificación de 2026 sobre horas extra habituales',d:'Las horas extraordinarias pagadas en forma habitual integran la base del art. 172. Fallo con voto en contra.',u:'https://www.diarioconstitucional.cl/2026/05/08/horas-extra-habituales-si-integran-indemnizacion-fija-corte-suprema/'},
sAFC:{t:'juris',n:'Corte Suprema, rol 25.068-2024 (04-12-2024)',d:'Si el despido por necesidades de la empresa se declara improcedente, no procede descontar el aporte al seguro de cesantía.',u:PJ+'U2ZxcGlVeWd1NlZvRXJJR25tMXJFUT09'},
sLucro:{t:'juris',n:'Corte Suprema, rol 87.575-2023 (11-03-2024)',d:'El lucro cesante por término anticipado es compatible con la indemnización sustitutiva del aviso previo.',u:PJ+'aElxQjdsbjNKbWl3aTd0WTh0M05qdz09'},
sFuero:{t:'juris',n:'Corte Suprema, rol 607-2024 (24-01-2025)',d:'Procede compensar el fuero maternal aunque no se haya pedido la reincorporación.',u:PJ+'eVhnaDBsTE5SUUFDRm5GWkppekRndz09'},
sNul:{t:'juris',n:'Corte Suprema, rol 17.814-2026 (08-05-2026)',d:'La nulidad del despido no se aplica a órganos de la Administración del Estado cuando el vínculo nació como honorarios.',u:'https://www.diarioconstitucional.cl/2026/06/22/cs-descarta-nulidad-del-despido-en-caso-de-trabajador-a-honorarios-de-municipalidad/'},
s60:{t:'juris',n:'Corte Suprema, rol 42.249-2026 (29-10-2026)',d:'El plazo es uno solo, de 60 días hábiles. El reclamo lo detiene mientras dura el trámite, pero no lo transforma en 90. Fallo dividido.',u:PJ+'RTVaRHB1aytqS0huSDJIUjFoU01tZz09'},
sAuto:{t:'juris',n:'Corte Suprema, rol 170.471-2022 (10-05-2023)',d:'La suspensión por reclamo administrativo también opera en el despido indirecto.',u:PJ+'RlZpTUdxekloL1pwN3V6Z0p1OXZyQT09'},
sPrej:{t:'juris',n:'Corte Suprema, rol 59.037-2024 (26-06-2026)',d:'Presentar una medida prejudicial probatoria dentro del plazo evita la caducidad.',u:PJ+'ZjM3bC8wS1NoNGZxdnZXTG55ZlNYQT09'},
sRel:{t:'juris',n:'Corte Suprema, rol 1.994-2022 (21-02-2023)',d:'La acción para declarar la relación laboral prescribe en 2 años desde el término de los servicios.',u:PJ+'YUhUOFp6dmhMM1RyK0U5b2RiRGlTQT09'},
sFer:{t:'juris',n:'Corte Suprema, unificación informada el 03-12-2026',d:'La compensación del feriado prescribe en 2 años contados desde el término del contrato.',u:'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/150807'},
sRem:{t:'juris',n:'Corte de Apelaciones de Temuco, 2026',d:'Las remuneraciones adeudadas prescriben en 2 años y no en 6 meses.',u:'https://www.diarioconstitucional.cl/2026/05/26/corte-de-temuco-anula-fallo-que-declaro-prescrita-accion-laboral-por-cobro-de-remuneraciones/'},
sMoral:{t:'juris',n:'Corte Suprema, fallo informado el 26-11-2026',d:'El daño moral puede sumarse a la indemnización del art. 489 si se prueba; en ese caso se rechazó.',u:'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/150612'},
bar:{t:'juris',n:'Baremo Jurisprudencial de Daño Moral, Poder Judicial y Universidad de Concepción',d:'Base oficial de sentencias por accidentes del trabajo. Es referencial y no vinculante. Aquí se usa una estadística propia sobre 2.035 causas con sentencias de 2009 a 2018, consultada el 24-12-2026.',u:'https://baremo.pjud.cl/'},
a184:{t:'ley',n:'Código del Trabajo, art. 184',d:'El empleador debe proteger eficazmente la vida y salud de los trabajadores.',u:CT},
cc2330:{t:'ley',n:'Código Civil, art. 2330',d:'La indemnización puede reducirse si quien sufrió el daño se expuso a él imprudentemente.',u:'https://www.bcn.cl/leychile/'},
sDM:{t:'juris',n:'Corte Suprema, unificación informada el 26-04-2025',d:'El daño moral debe acreditarse, pero puede probarse con presunciones cuando nace de lesiones físicas graves.',u:'https://www.diarioconstitucional.cl/2025/04/26/se-presume-el-dano-moral-derivado-de-un-accidente-laboral-que-causo-lesiones-graves-e-incapacidad-funcional/'},
sLC:{t:'juris',n:'Corte Suprema, rol 7.886-2022 (23-08-2023)',d:'Reguló el lucro cesante según el grado de incapacidad y el tiempo que faltaba para cumplir 65 años.',u:'https://www.diarioconstitucional.cl/wp-content/uploads/2023/08/4.2.-SR-ROL-No7886-2022.pdf'},
sLC15:{t:'juris',n:'Corte Suprema, rol 3.211-2025 (2026)',d:'Mantuvo un fallo que negó el lucro cesante a un trabajador con 15% de incapacidad y solo dio daño moral.',u:'https://www.diarioconstitucional.cl/laboral/corte-suprema-rechaza-unificacion-y-mantiene-fallo-que-nego-lucro-cesante-a-trabajador-con-15-por'},
dm1:{t:'juris',n:'Juzgado del Trabajo de Iquique (2026): $1.000.000',d:'Despido con vulneración de derechos en una relación de poco más de un año.',u:'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/147727'},
dm2:{t:'juris',n:'Juzgado del Trabajo de Concepción (2026): $2.000.000',d:'Enfermedad laboral causada por acoso. Se habían pedido $10.000.000.',u:'https://eldesconcierto.cl/actualidad/jefaturas-vigilaban-fotografiaban-y-gritaban-trabajadora-desarrollo-trastorno-laboral-y-deberan-pagarle-2-millones-n5462963'},
dm4:{t:'juris',n:'2º Juzgado del Trabajo de Santiago (2026): $4.000.000',d:'Acoso laboral a una funcionaria municipal de Cerro Navia.',u:'https://eldesconcierto.cl/actualidad/jefa-llamaba-viejas-mier-funcionarias-y-una-trabajadora-demando-acoso-municipio-debera-pagarle-4-millones-n5460689'},
dm5:{t:'juris',n:'2º Juzgado del Trabajo de Santiago (2026): $5.000.000',d:'Vulneración de la integridad psíquica de un vendedor.',u:'https://www.diarioconstitucional.cl/2026/02/18/juzgado-del-trabajo-condena-a-empleador-a-pagar-5-millones-por-vulnerar-integridad-psiquica-de-vendedor/'},
dm10:{t:'juris',n:'Juzgado del Trabajo de Calama (2026): $10.000.000',d:'Acoso sexual y laboral, con autodespido y daño psíquico acreditado.',u:'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/147801'},
dm60:{t:'juris',n:'2º Juzgado del Trabajo de Santiago (2026): $60.000.000',d:'Caso excepcional: tutela de una jueza que falleció, continuada por sus herederos.',u:'https://www.diarioconstitucional.cl/2026/04/14/fisco-es-condenado-a-pagar-60-millones-por-vulneracion-de-derechos-fundamentales-a-jueza-fallecida-en-la-serena/'},
cc2515:{t:'ley',n:'Código Civil, arts. 2514 y 2515',d:'Prescripción ordinaria de 5 años desde que la obligación se hizo exigible. Se aplica a conceptos creados por leyes especiales o decretos, fuera del Código del Trabajo.',u:'https://www.bcn.cl/leychile/'},
s5:{t:'juris',n:'Corte Suprema, unificación rol 37.778-2017',d:'Aplicó 5 años al cobro de la bonificación proporcional de la Ley 19.933, por las reglas del derecho común.',u:'https://derechopedia.cl/Unificaci%C3%B3n_Rol_N%C2%B0_37.778-2017'},
s2:{t:'juris',n:'Corte Suprema, rol 161.267-2022 (03-11-2023)',d:'Aplicó 2 años a la asignación de experiencia: atiende a la naturaleza del pago fijo y mensual, no a la norma que lo creó.',u:'https://www.diarioconstitucional.cl/2023/11/08/accion-para-exigir-el-pago-de-la-asignacion-de-experiencia-para-el-personal-paradocente-prescribe-en-el-plazo-de-dos-anos-resuelve-la-corte-suprema/'},
sMuni:{t:'juris',n:'Corte Suprema, rol 37.181-2025 (informado el 22-09-2026)',d:'Trabajador municipal a honorarios: la acción de despido depende de la declaración de relación laboral y sigue su mismo plazo de 2 años, no el de 60 días.',u:'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/148687'},
sInf:{t:'juris',n:'Corte Suprema, rol 2.223-2026',d:'Para reconocer una relación laboral no formalizada rige la prescripción de 2 años desde el término, no la caducidad de 60 días.',u:'https://www.diarioconstitucional.cl/2026/05/24/corte-suprema-revoca-caducidad-de-demanda-por-relacion-laboral-no-formalizada-y-fija-plazo-de-prescripcion-de-dos-anos/'},
sPact2:{t:'juris',n:'Corte Suprema, rol 104.758-2020 (26-04-2022)',d:'El plazo de 6 meses del inciso segundo del art. 510 se aplica a las obligaciones que derivan de los acuerdos de las partes.',u:'https://www.diarioconstitucional.cl/wp-content/uploads/2022/04/Acoge-104758-2020.pdf'},
sPact:{t:'juris',n:'Corte Suprema, rol 4.783-2025 (informado el 19-11-2026)',d:'Al resolver sobre feriados, distingue los derechos mínimos (2 años) de lo pactado por sobre ellos (6 meses desde el término).',u:'https://www.pjud.cl/prensa-y-comunicaciones/noticias-del-poder-judicial/150422'},
dtHE:{t:'admin',n:'Dirección del Trabajo, cálculo de la hora extraordinaria',d:'Con 42 horas semanales el factor es 0,0083333 del sueldo mensual.',u:'https://dt.gob.cl/portal/1628/w3-article-95182.html'},
calc:{t:'calc',n:'Criterio de cálculo de esta app',d:'Supuesto prudente adoptado para estimar. El abogado lo revisa en cada caso.',u:''}
};
const dd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const mas=(d,n)=>{const r=new Date(d);r.setDate(r.getDate()+n);return r};
const masM=(d,n)=>{const r=new Date(d.getFullYear(),d.getMonth()+n,1,12),u=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();r.setDate(Math.min(d.getDate(),u));return r};
const esFer=d=>(FER[d.getFullYear()]||'').split(' ').includes(iso(d).slice(5).replace('-',''));
const habil=d=>d.getDay()!==0&&!esFer(d);                       // plazos para demandar: lunes a sábado
const habilV=d=>habil(d)&&d.getDay()!==6;                       // feriado legal y plazos administrativos: lunes a viernes
const cuentaH=(a,b,f=habil)=>{let n=0,x=a;while(x<b){x=mas(x,1);if(f(x))n++}return n};
const sumaH=(a,n,f=habil)=>{let x=a;while(n>0){x=mas(x,1);if(f(x))n--}return x};
const restaH=(a,n,f=habil)=>{let x=a;while(n>0){x=mas(x,-1);if(f(x))n--}return x};
const dias=(a,b)=>Math.round((b-a)/864e5);
const tiempo=(a,b)=>{let m=0;while(masM(a,m+1)<=b)m++;return{m,d:dias(masM(a,m),b)}};
const N=v=>Math.max(0,+v||0);

// Plazo de caducidad del art. 168 con suspensión por reclamo ante la Inspección
function caducidad(sep,rec,fin,hoy){
  const base=sumaH(sep,60),max=sumaH(sep,90);
  const r={sep,base,max,usados:0,susp:0,estado:'sin'};
  if(!rec||rec<sep){r.vence=base;r.usados=cuentaH(sep,hoy);r.quedan=60-r.usados;r.vencido=hoy>base;return r}
  const u=cuentaH(sep,rec);
  if(u>60){r.vence=base;r.estado='tarde';r.usados=u;r.quedan=0;r.vencido=true;return r}
  r.alRec=u;
  if(!fin||fin>hoy){r.estado='abierto';r.vence=max;r.usados=u;r.susp=cuentaH(rec,hoy);r.quedan=60-u;r.vencido=hoy>max;return r}
  let v=60-u?sumaH(fin,60-u):fin;if(v>max)v=max;
  r.estado='cerrado';r.susp=cuentaH(rec,fin);r.vence=v;r.usados=Math.min(u+cuentaH(fin,hoy),999);r.quedan=60-r.usados;r.vencido=hoy>v;return r;
}

function calcular(a,hoy){
  const items=[],plazos=[],av=[];
  const o=a.otros||{},emp=a.quien==='empresa';
  const base0=N(a.sueldo)+N(a.grat)+N(a.colmov)+N(a.variable)+N(a.hehab);
  const tope=90*(N(a.uf)||PAR.uf),base=Math.min(base0,tope);
  const ini=a.inicio?dd(a.inicio):null;
  const vig=a.evento==='vigente';
  const ter=a.termino&&!vig?dd(a.termino):null,T=ter||hoy;
  const desp=a.evento==='despido',auto=a.evento==='auto',imp=desp||auto;
  const hon=a.contrato==='honorarios',estado=hon&&a.publico==='si',casa=a.contrato==='casa',fijo=a.contrato==='fijo',obra=a.contrato==='obra';
  const cad=imp&&ter?caducidad(ter,a.reclamo==='si'&&a.recIni?dd(a.recIni):null,a.reclamo==='si'&&a.recFin?dd(a.recFin):null,hoy):null;
  // Honorarios o trabajo sin contrato: la acción principal es la declaración de relación laboral (2 años)
  // y las acciones accesorias (despido, tutela, nulidad, fuero, horas extra, lo pactado) siguen ese mismo plazo.
  const dec=hon||(!!o.informal&&a.escrito!=='si'),decV=masM(T,24);
  const venc=dec?!vig&&hoy>decV:!!(cad&&cad.vencido);
  const add=(id,g,n,min,max,f,fu,nota,ex)=>items.push({id,g:dec&&g==='cierto'?'juicio':g,n,min:Math.round(min),max:Math.round(max),f,fu,nota:nota||'',ex:ex||''});
  const t=ini?tiempo(ini,T):{m:0,d:0},ant=Math.floor(t.m/12),fr=t.m%12;
  let anos=ant>=1?ant+((fr>6||(fr===6&&t.d>0))?1:0):0;
  const viejo=ini&&ini<dd('1981-08-14');if(!viejo)anos=Math.min(anos,11);
  const baseI=viejo?base0:base,$=x=>'$'+Math.round(x).toLocaleString('es-CL');
  const FB=['a172','sBase'].concat(N(a.hehab)?['sHE']:[]);
  const pact=a.finPactado?dd(a.finPactado):null;
  // vencimiento natural de un contrato a plazo u obra terminada: no hay despido que indemnizar
  const natural=desp&&((fijo&&a.causal==='159'&&pact&&pact<=T)||(obra&&a.causal==='159'&&a.obraFin==='si'));
  const exV=venc?'Plazo vencido: ya no se suma':'';
  const c161=a.causal==='161';
  if(dec)av.push('Lo primero es que el tribunal declare la relación laboral. Los demás montos dependen de esa declaración y se piden en la misma demanda.');
  if(imp&&base0){
    if(!natural){
      const pag=N(a.pagAviso);
      if(desp&&a.aviso==='si')av.push('Hubo aviso con 30 días o se pagó ese mes, así que no se suma la indemnización sustitutiva.');
      else add('aviso',c161?'cierto':'juicio','Indemnización sustitutiva del aviso previo',Math.max(0,baseI-pag),Math.max(0,baseI-pag),`Un mes de la última remuneración: ${$(baseI)}${base0>tope&&!viejo?' (con tope de 90 UF)':''}${pag?` menos ${$(pag)} ya pagados`:''}`,['a162','a168',...FB],hon?'Requiere que el tribunal declare la relación laboral.':'',c161&&!dec?'':exV);
      if(!casa){
        const ias=anos*baseI,pi=N(a.pagIas);
        if(ias)add('ias',c161?'cierto':'juicio','Indemnización por años de servicio',Math.max(0,ias-pi),Math.max(0,ias-pi),`${anos} ${anos===1?'año':'años'} × ${$(baseI)}${pi?` menos ${$(pi)} ya pagados`:''}`,['a163',...FB],anos===11&&ant>=11?'Se aplica el tope legal de 330 días, es decir, 11 años.':'',c161&&!dec?'':exV);
        else av.push('No alcanza a un año de servicio, por lo que no hay indemnización legal por años de servicio.');
        if(ias){
          let p,q,k;
          if(auto){[p,q]=a.causal==='171-7'?[.5,.5]:[0,.8];k='a171'}
          else{[p,q]=c161?[.3,.3]:a.causal==='160g'?[.8,1]:a.causal==='160'?[.8,.8]:[.5,.5];k='a168'}
          const pt=p===q?`${p*100}%`:auto?'Hasta 80%':`${p*100}% a ${q*100}%`;
          add('rec','juicio','Recargo legal',ias*p,ias*q,`${pt} de ${$(ias)}`,[k,'a163'],auto?(p===q?'Por incumplimiento grave de las obligaciones del contrato.':'La ley fija un máximo; el tribunal decide el porcentaje.'):a.causal==='160g'?'Llega a 100% si el despido carece de motivo plausible.':'Procede si el tribunal declara el despido injustificado, indebido o improcedente.',exV);
        }
      }else av.push('En casa particular no se pagan años de servicio: existe un fondo a todo evento en la AFP, financiado con 1,11% mensual del empleador (art. 163). Revisa que esté pagado.');
      if(c161&&N(a.afc))add('afc','juicio','Devolución del descuento por seguro de cesantía',N(a.afc),N(a.afc),`Lo descontado en el finiquito: ${$(N(a.afc))}`,['l19728','sAFC'],'Procede si el despido por necesidades de la empresa se declara improcedente.',exV);
      if(desp&&(fijo||obra)&&pact&&pact>T){
        const m=dias(T,pact)/30;
        add('lucro','juicio','Lucro cesante por término anticipado',m*base0,m*base0,`${m.toFixed(1).replace('.',',')} meses que faltaban × ${$(base0)}`,['cc1556','sLucro'],'Se calcula hasta la fecha pactada o estimada de término. Puede reducirse si hubo otro trabajo en ese período.',exV);
      }
    }else{
      av.push('Con esos datos el contrato habría terminado por su propia causa, no por un despido. Conviene revisar si hubo renovaciones o si siguieron los servicios, porque el contrato pudo pasar a ser indefinido.');
      if(obra){const mm=t.m+(t.d>15?1:0);if(mm>=1)add('obra','cierto','Indemnización por término de obra o faena',Math.max(0,base/30*2.5*mm-N(a.pagIas)),Math.max(0,base/30*2.5*mm-N(a.pagIas)),`2,5 días × ${mm} meses × ${$(base/30)} diarios`,['a163',...FB],ini&&ini<dd('2023-01-01')?'En contratos anteriores a 2023 la ley fijó menos días por mes en forma transitoria. Requiere revisión.':'')}
    }
  }
  if(a.edDoc&&imp&&base0&&ter){
    const dic=new Date(T.getFullYear(),11,31,12),m=dias(T,dic)/30;
    if(c161&&a.edAviso!=='si'&&T.getMonth()>=2&&m>0)add('ed87','cierto','Indemnización adicional docente',m*base0,m*base0,`${m.toFixed(1).replace('.',',')} meses hasta el 31 de diciembre × ${$(base0)}`,['ed87'],'Se paga además de los años de servicio, cuando no hubo aviso con 60 días para terminar el día anterior al inicio de clases.',exV&&!c161?exV:'');
    if(T.getMonth()===11&&t.m>=6)add('ed82','cierto','Remuneraciones de enero y febrero',base0*2,base0*2,`2 meses × ${$(base0)}`,['ed82'],'El contrato vigente en diciembre se prorroga por ley. Es incompatible con la indemnización adicional docente.');
    const x=items.find(i=>i.id==='ed87'),y=items.find(i=>i.id==='ed82');if(x&&y)(x.max>y.max?y:x).ex='Incompatible con el otro concepto docente: se suma solo el mayor';
  }
  const moral=(n,tipo)=>{const d=a.dmQ==='si'?danoMoral({...a,dmTipo:tipo},hoy):null;
    items.push({id:'moral',g:'info',n,f:d?`Estimación: ${$(d.min)} a ${$(d.max)}. No está sumada en el total, porque el monto lo fija el tribunal.`:'Lo fija el tribunal según la prueba. No hay tabla legal.',fu:d?d.fu:tipo==='acoso'?['sMoral']:['bar','sDM'],nota:'',ex:'',dm:d})};
  if(o.vulnera&&base0){
    if(imp)add('tutela','juicio','Indemnización adicional por vulneración de derechos',base*6,base*11,`De 6 a 11 meses × ${$(base)}${base0>tope?' (con tope de 90 UF)':''}`,['a489',...FB],'El tribunal fija el número de meses. La demanda por despido injustificado va en subsidio, en el mismo juicio.',exV);
    if(!o.accidente)moral('Daño moral por la vulneración','acoso');
  }
  if(o.accidente){moral('Daño moral por accidente o enfermedad laboral','accidente');
    const d=a.dmQ==='si'&&danoMoral({...a,dmTipo:'accidente'},hoy);
    items.push({id:'acc',g:'info',n:'Lucro cesante por accidente o enfermedad laboral',f:d&&d.lc?`Hasta ${$(d.lc.monto)}: ${$(d.lc.rem)} × ${d.lc.pc}% de incapacidad × ${d.lc.m} meses hasta los 65 años.`:'Se calcula con la remuneración, el porcentaje de incapacidad y los años que faltan para los 65.',fu:['l16744','cc1556','sLC','sLC15'],nota:'Es discutido, sobre todo con incapacidades bajas, y suele descontarse lo pagado por el seguro. No está sumado en el total.',ex:''})}
  let nul=0;
  if(o.cotiz){
    if(estado)av.push('Por el criterio actual de la Corte Suprema, la nulidad del despido no se aplica a organismos del Estado cuando el contrato nació como honorarios. Las cotizaciones igual pueden cobrarse.');
    else if(imp&&base0){
      nul=Math.max(0,dias(T,hoy)/30);
      const ven=hoy>(dec?decV:masM(T,6));
      add('nulidad','juicio','Remuneraciones por nulidad del despido',nul*base0,nul*base0,`${nul.toFixed(1).replace('.',',')} meses desde el término hasta hoy × ${$(base0)}`,['a162','a510'].concat(hon?['calc']:[]),`Crece cada mes hasta que se paguen las cotizaciones y se comunique ese pago (${$(base0)} mensuales).`,ven?`Plazo de ${dec?'2 años':'6 meses'} vencido: no se suma`:'');
    }
    items.push({id:'cot',g:'info',n:'Cotizaciones previsionales, de salud y cesantía impagas',f:'Se pagan a las instituciones, no al trabajador, con reajustes e intereses.',fu:['l17322','a162'],nota:'',ex:''});
  }
  if(o.fuero&&imp&&base0&&a.fueroFin&&dd(a.fueroFin)>T){
    const m=dias(T,dd(a.fueroFin))/30;
    add('fuero','juicio','Remuneraciones del período de fuero',m*base0,m*base0,`${m.toFixed(1).replace('.',',')} meses hasta el fin del fuero × ${$(base0)}`,a.fueroTipo==='sindical'?['a243','calc']:['a201','sFuero'],'Con fuero, el empleador necesita autorización judicial previa. También puede pedirse la reincorporación.');
  }
  // Conceptos que cubren los mismos meses: solo se suma el mayor
  const cub=items.filter(i=>['nulidad','fuero','lucro'].includes(i.id)&&!i.ex).sort((x,y)=>y.max-x.max);
  cub.slice(1).forEach(i=>i.ex='Cubre los mismos meses que otro concepto: no se suma dos veces');
  // Deudas: la fuente de la obligación define cuánto tiempo hay para demandar
  const mT=vig?0:Math.max(0,dias(T,hoy)/30.4375),DE={};
  const deuda=(k,g,n,monto,desde,meses,fu,txt)=>{if(!o[k])return;const d=desde?dd(desde):null,lim=masM(hoy,-meses);let fr=1;
    if(lim>=T)fr=0;else if(d&&d<lim&&T>d)fr=(T-lim)/(T-d);
    DE[k]={d,lim,fr};if(!N(monto))return;
    add(k,g,n,N(monto)*fr,N(monto)*fr,fr<1?`${$(N(monto))} indicados, menos lo ya prescrito`:'Monto que indicaste',[...fu,...(fr<1&&fr>0?['calc']:[]),'a63'],txt+(fr<1&&fr>0?` Se descuenta lo anterior al ${iso(lim).split('-').reverse().join('-')}, repartido en partes iguales por período.`:''),fr===0?'Plazo vencido: no se suma':'')};
  deuda('remun','cierto','Remuneraciones ordinarias pendientes',a.remMonto,a.remDesde,24,['a510','sRem'],'Prescriben a los 2 años desde que debió pagarse cada una.');
  deuda('especial','cierto','Asignaciones o bonos de leyes especiales o decretos',a.espMonto,a.espDesde,60,['cc2515','s5','s2'],'Prescriben a los 5 años desde que debió pagarse cada uno, por nacer de una norma distinta del Código.');
  {const x=items.find(i=>i.id==='especial');if(x&&!x.ex){const l=masM(hoy,-24),d=DE.especial.d;const f2=l>=T?0:d&&d<l&&T>d?(T-l)/(T-d):1;x.min=Math.round(N(a.espMonto)*f2);if(x.min<x.max)x.nota+=` El mínimo del rango supone 2 años, criterio aplicado en 2023 a asignaciones fijas y mensuales.`}}
  if(o.pactado&&N(a.pacMonto))add('pactado','cierto','Beneficios pactados en el contrato o convenio',N(a.pacMonto),N(a.pacMonto),'Monto que indicaste',['a510','sPact','sPact2','a63'],'Es lo acordado por sobre el mínimo legal. '+(dec?'Se demanda junto con la declaración de relación laboral, dentro de 2 años.':'Se demanda dentro de los 6 meses siguientes al término.'),!vig&&hoy>(dec?decV:masM(T,6))?`Plazo de ${dec?'2 años':'6 meses'} vencido: no se suma`:'');
  const sc=o.corrida?semanaCorrida(a,hoy,vig?null:T):null;
  if(o.feriado&&!vig&&ini){
    const bf=N(a.sueldo)+N(a.variable)+(sc?sc.mes:0),an=a.extrema==='si'?20:15;
    const med=((t.m%12)+t.d/30)*an/12,tot=N(a.ferPend)+med;
    let c=0,h=0,x=T;const ent=Math.floor(tot);while(h<ent){x=mas(x,1);c++;if(habilV(x))h++}
    const cor=c+(tot-ent);
    add('fer','cierto','Feriado legal y proporcional',cor*bf/30,cor*bf/30,`${tot.toFixed(2).replace('.',',')} días hábiles, que son ${cor.toFixed(2).replace('.',',')} días corridos × ${$(bf/30)}`,['a67','sFer'].concat(sc&&sc.mes?['l20613']:[]),`Suma ${N(a.ferPend)} días pendientes y ${med.toFixed(2).replace('.',',')} proporcionales. ${sc&&sc.mes?`Incluye ${$(sc.mes)} mensuales de semana corrida. `:''}No incluye colación, movilización ni gratificación.`,hoy>decV?'Plazo de 2 años vencido: no se suma':'');
  }
  if(o.horas&&N(a.heNum)){
    const j=N(a.jornada)||PAR.jornada,v=N(a.sueldo)/30*28/(j*4)*1.5;
    add('he','cierto','Horas extraordinarias',v*N(a.heNum),v*N(a.heNum),`${N(a.heNum)} horas × ${$(v)}`,['a30','l21561','dtHE'],`Valor hora con jornada de ${j} horas y recargo de 50%. ${dec?'Se piden junto con la declaración de relación laboral.':'Solo cuentan las que debieron pagarse en los últimos 6 meses.'}`,dec&&!vig&&hoy>decV?'Plazo de 2 años vencido: no se suma':'');
  }
  if(o.gratif&&N(a.gratM)){
    const m=Math.max(0,Math.min(24-mT,N(a.gratM))),g=Math.min((N(a.sueldo)+N(a.variable))*.25,4.75*PAR.imm/12);
    add('gra','juicio','Gratificación legal no pagada',0,g*m,`Hasta ${$(g)} mensuales × ${m.toFixed(1).replace('.',',')} meses no prescritos`,['a47','l21830'],'Depende de que la empresa haya tenido utilidades y esté obligada a gratificar.');
  }
  if(sc){
    if(sc.motivo)items.push({id:'sc',g:'info',n:'Semana corrida',f:sc.motivo,fu:sc.fu,nota:'',ex:''});
    else if(sc.filas.length&&sc.total){
      add('sc','cierto','Semana corrida',sc.total,sc.total,`${sc.filas.length} ${sc.filas.length===1?'mes':'meses'}, calculados uno a uno`,sc.fu,'En cada mes: variables ÷ días que debiste trabajar × domingos y festivos.'+(sc.antes?' Se dejaron fuera los meses con más de 2 años.':''));
      items[items.length-1].tabla=sc;
      if(imp&&base0&&sc.mes&&!natural&&!venc){
        const nb=viejo?base0+sc.mes:Math.min(base0+sc.mes,tope),dif=nb-baseI;
        if(dif>1)items.push({id:'scb',g:'info',n:'Efecto de la semana corrida en las indemnizaciones',f:`La última remuneración subiría de ${$(baseI)} a ${$(nb)}. Son ${$(dif)} más por el mes de aviso${casa?'':` y ${$(dif*anos)} más por años de servicio, antes del recargo`}.`,fu:['a172','a45','calc'],nota:'No está sumado en el total. Se pide como diferencia y puede ser discutido.',ex:''});
      }
    }else if(!sc.filas.length&&a.scDesde)items.push({id:'sc',g:'info',n:'Semana corrida',f:'Los meses que indicaste tienen más de 2 años, por lo que ya habrían prescrito.',fu:['a45','a510'],nota:'',ex:''});
  }
  if(items.some(i=>i.g!=='info'))items.push({id:'int',g:'info',n:'Reajustes e intereses',f:'Se agregan al momento del pago.',fu:['a63'],nota:'',ex:''});
  const suma=k=>items.reduce((s,i)=>s+(i.g!=='info'&&!i.ex?i[k]:0),0);

  // ---------- PLAZOS ----------
  const pru=(f,txt)=>{const x=iso(f).split('-').reverse().join('-');return f>=hoy?`Lo más prudente es demandar antes del ${x}, dentro de su plazo habitual de ${txt}.`:`Su plazo habitual de ${txt} se cumplió el ${x}, por lo que la empresa o institución podría discutirlo.`};
  const P=(id,n,f,fu,nota,x)=>plazos.push({id,n,f,fu,nota:nota||'',quedan:dias(hoy,f),...(x||{})});
  if(!emp||imp){
    if(dec&&!vig&&ter){
      const f60=cad&&iso(cad.vence).split('-').reverse().join('-');
      P('rel','Demandar la declaración de relación laboral',decV,['a510','sRel','sInf'],'Es la acción principal. Son 2 años desde el término de los servicios.',{princ:true});
      if(cad)P('desp',auto?'Demandar el despido indirecto, junto con la declaración':'Demandar el despido injustificado, junto con la declaración',decV,['a510','a168','sMuni','sInf'],`Depende de la declaración de relación laboral, por lo que la Corte Suprema le aplica los mismos 2 años. ${cad.vencido?`Algunos tribunales han aplicado los 60 días hábiles, que se cumplieron el ${f60}, y la Corte Suprema lo ha corregido.`:`Lo más prudente es demandar antes del ${f60}, cuando se cumplen los 60 días hábiles que algunos tribunales han aplicado.`}`);
    }else if(cad){
      const fs=['s60','sPrej'].concat(auto?['a171','sAuto']:['a168']).reverse();
      P('desp',auto?'Demandar por despido indirecto (autodespido)':'Demandar por despido injustificado',cad.vence,fs,
       cad.estado==='abierto'?`El plazo está detenido por el reclamo. Al cerrarse quedarán ${cad.quedan} días hábiles. Esta fecha es el límite absoluto, aunque el trámite siga abierto.`:
       cad.estado==='tarde'?'El reclamo se ingresó después del día 60, así que no detuvo el plazo.':
       cad.estado==='cerrado'?`El reclamo detuvo el plazo durante ${cad.susp} días hábiles.`:'Un reclamo en la Inspección dentro de los 60 días detiene el plazo mientras dura el trámite.',{cad,princ:true});
    }
    if(o.vulnera){
      if(imp&&cad)P('tut','Denunciar vulneración de derechos por el despido (tutela)'+(dec?', junto con la declaración':''),dec?decV:cad.vence,dec?['a510','a489','sMuni']:['a489','a168','s60'],dec?`Es accesoria a la declaración de relación laboral y sigue su plazo de 2 años. ${pru(cad.vence,'60 días hábiles')}`:'Tiene el mismo plazo y la misma suspensión que el despido injustificado, y se presenta en la misma demanda.');
      else if(a.vulFecha){const v=dd(a.vulFecha),c=caducidad(v,a.reclamo==='si'&&a.recIni?dd(a.recIni):null,a.reclamo==='si'&&a.recFin?dd(a.recFin):null,hoy);
        P('tut','Denunciar vulneración de derechos (tutela)',c.vence,['a485','a168'],'Se cuenta desde el último hecho, con la misma regla y suspensión que el despido injustificado.',{cad:c,princ:!cad})}
    }
    if(o.fuero&&imp&&a.fueroTipo!=='sindical')P('fue','Pedir la reincorporación por fuero maternal',dec?decV:sumaH(T,60),['a201','sFuero'].concat(dec?['a510']:[]),(dec?`Es accesoria a la declaración de relación laboral y sigue su plazo de 2 años. ${pru(sumaH(T,60),'60 días hábiles')} `:'')+'Se presenta el certificado médico o de matrona.');
    if(!vig&&ter){
      const m6=masM(T,6);let ext='';
      if(a.reclamo==='si'&&a.recIni&&a.recFin&&dd(a.recIni)>=T&&dd(a.recIni)<=m6){let e=mas(m6,dias(dd(a.recIni),dd(a.recFin))),y=masM(T,12);if(e>y)e=y;ext=` Con la suspensión por tu reclamo podría llegar al ${iso(e).split('-').reverse().join('-')}, si fue notificado y versó sobre lo mismo.`}
      if(o.cotiz&&!estado&&imp)P('nul','Demandar la nulidad del despido'+(dec?', junto con la declaración':''),dec?decV:m6,['a510','a162'].concat(dec?['sMuni']:[]),dec?`Es accesoria a la declaración de relación laboral y sigue su plazo de 2 años. ${pru(m6,'6 meses')}`:'Seis meses desde el término.'+ext);
      if(o.pactado)P('pactado','Cobrar beneficios pactados en el contrato o convenio',dec?decV:m6,['a510','sPact','sPact2'],dec?`Es accesoria a la declaración de relación laboral y sigue su plazo de 2 años. ${pru(m6,'6 meses')}`:'Seis meses desde el término de los servicios.'+ext);
      if(o.informal&&!dec)P('rel','Pedir que se reconozca el tiempo trabajado sin contrato',decV,['a510','sRel'],'Dos años desde el término de los servicios. Como al terminar había contrato escrito, el despido mantiene su plazo de 60 días hábiles.');
      if(imp&&!dec&&(c161||N(a.pagIas)))P('dif','Cobrar indemnizaciones reconocidas en la carta o diferencias del finiquito',m6,['a510'],'Fecha más segura: 6 meses desde el término.'+ext);
      if(o.feriado)P('fer','Cobrar las vacaciones pendientes',masM(T,24),['a510','sFer'],'Dos años desde el término del contrato.');
      if(o.cotiz)P('cot','Cobrar cotizaciones impagas',masM(T,60),['l17322'],'Cinco años desde el término de los servicios.');
    }else if(vig&&o.pactado)av.push('Los 6 meses para cobrar lo pactado en el contrato o convenio empiezan a correr cuando terminan los servicios (art. 510).');
    if(vig&&(hon||o.informal))av.push('El plazo de 2 años para pedir que se declare la relación laboral empieza a correr cuando terminan los servicios (rol 1.994-2022). Mientras trabajas puedes pedirlo igual.');
    const fl=x=>iso(x).split('-').reverse().join('-');
    const pd=(k,n,meses,fu,per)=>{const z=DE[k];if(!z)return;const u=masM(T,meses);
      if(z.d&&z.d>z.lim)P(k,n,masM(z.d,meses),fu,`${per} desde que debió pagarse cada monto. En esta fecha empieza a perderse lo más antiguo${vig?'':`; lo último se pierde el ${fl(u)}`}.`);
      else if(vig)av.push(`${n}: hoy solo puede demandarse lo que debió pagarse desde el ${fl(z.lim)} (${per.toLowerCase()}).`);
      else P(k,n,u,fu,`${per} desde que debió pagarse cada monto.${z.d&&z.lim<u&&hoy<=u?` Lo anterior al ${fl(z.lim)} ya prescribió y cada mes se pierde otro.`:' Lo más antiguo vence antes.'}`)};
    if(sc&&sc.filas.length&&sc.total){const z=sc.filas[0],u=sc.filas[sc.filas.length-1];P('sc','Cobrar la semana corrida',z.prescribe<hoy?u.prescribe:z.prescribe,['a510','a45'],`Dos años por cada mes adeudado. En esta fecha se pierde el mes más antiguo${vig?'':`; el último, el ${fl(u.prescribe)}`}.`)}
    if(!o.remun&&o.gratif)DE.remun={d:null,lim:masM(hoy,-24)};
    pd('remun','Cobrar remuneraciones ordinarias',24,['a510','sRem'],'Dos años');
    {const n0=plazos.length;pd('especial','Cobrar asignaciones de leyes especiales o decretos',60,['cc2515','s5','s2'],'Cinco años');
      const z=DE.especial,p=plazos[n0];if(z&&p){p.nota+=z.d&&masM(z.d,24)>hoy?` Fecha más segura: ${fl(masM(z.d,24))}, porque un fallo de 2023 aplicó 2 años a una asignación fija y mensual.`:` Con el criterio de 2 años, que un fallo de 2023 aplicó a una asignación fija y mensual, lo anterior al ${fl(masM(hoy,-24))} ya estaría prescrito.`}}
    if(o.horas&&dec&&!vig)P('he','Cobrar horas extra, junto con la declaración',decV,['a510'],'Es accesoria a la declaración de relación laboral y sigue su plazo de 2 años. Por prudencia, considera que fuera de este caso el Código da solo 6 meses para cada mes adeudado.');
    else if(o.horas)av.push(`Horas extra: hoy solo pueden cobrarse las que debieron pagarse desde el ${iso(masM(hoy,-6)).split('-').reverse().join('-')} en adelante (art. 510). Cada mes que pasa se pierde uno.`);
    if(o.accidente&&a.accFecha)P('acc','Demandar por accidente o enfermedad laboral',masM(dd(a.accFecha),60),['l16744'],'Cinco años desde el accidente o el diagnóstico de la enfermedad.');
  }
  if(emp&&imp&&ter)P('fin','Poner el finiquito a disposición y pagarlo',sumaH(T,10,habilV),['a177'],'Diez días hábiles desde la separación.');
  if(emp&&a.audiencia)P('cont','Contestar la demanda por escrito',restaH(dd(a.audiencia),6),['a452'],'Con al menos 5 días hábiles completos antes de la audiencia preparatoria.',{princ:true});
  plazos.sort((x,y)=>(y.princ?1:0)-(x.princ?1:0)||x.f-y.f);
  return{items,plazos,av,base0,base,tope,anos,t,min:suma('min'),max:suma('max'),cad};
}
// Daño moral. BAR: UF otorgadas en el baremo judicial, percentiles 10, 25, 50, 75 y 90 [n, valores]
// por grado de incapacidad y según exista o no un diagnóstico de salud mental. Estadística propia sobre baremo.pjud.cl.
const BAR={na:{t:'sin porcentaje fijado',no:[849,58,121,231,454,843],sm:[545,122,225,438,885,1830]},
a:{t:'menos de 15%',no:[43,64,127,212,334,557],sm:[26,102,204,275,346,634]},
b:{t:'15% a 24%',no:[129,151,213,305,477,800],sm:[103,146,276,401,602,827]},
c:{t:'25% a 39%',no:[61,177,262,455,815,1036],sm:[64,222,437,735,1116,1437]},
d:{t:'40% a 69%',no:[41,275,565,1076,1897,2719],sm:[73,399,530,1315,2117,3228]},
e:{t:'70% o más',no:[49,417,1157,2277,3675,4561],sm:[48,485,867,2153,3919,6240]}};
const ACOSO=[6,1e6,2e6,4e6,5e6,10e6];           // muestra de fallos de 2026, no es estadística
const PQ=[10,25,50,75,90];
const enP=(v,p)=>{p=Math.max(10,Math.min(90,p));let i=0;while(i<3&&p>PQ[i+1])i++;return v[i]+(v[i+1]-v[i])*(p-PQ[i])/(PQ[i+1]-PQ[i])};
const FDM={ // puntos que mueven la posición dentro del rango (criterio de cálculo)
  dmTiempo:{t1:[-10,'Menos de un mes de recuperación o de hechos'],t2:[0,'Uno a seis meses'],t3:[8,'Seis meses a un año'],t4:[15,'Más de un año']},
  dmVida:{v1:[-12,'Afectación leve de la vida diaria'],v2:[0,'Afectación moderada'],v3:[12,'Afectación alta'],v4:[20,'Dependencia o cambio de vida completo']},
  chk:{cir:[7,'Cirugías, hospitalización o dolor crónico'],est:[7,'Amputación, cicatriz o secuela visible'],rei:[8,'Conducta reiterada o de varias personas'],den:[7,'La empresa supo y no actuó'],sex:[8,'Acoso sexual o discriminación']}};
function danoMoral(a,hoy){
  const acoso=a.dmTipo==='acoso',k=a.dmChk||{},uf=N(a.uf)||PAR.uf;
  if(!acoso&&!a.dmGrado)return null;
  const B=acoso?null:BAR[a.dmGrado],q=acoso?ACOSO:k.sm?B.sm:B.no,v=q.slice(1).map(x=>acoso?x:x*uf);
  let p=50;const mov=[];
  const m=(x)=>{if(x&&x[0]){p+=x[0];mov.push([x[1],x[0]>0])}};
  m(FDM.dmTiempo[a.dmTiempo]);m(FDM.dmVida[a.dmVida]);
  for(const c of acoso?['rei','den','sex']:['cir','est'])if(k[c])m(FDM.chk[c]);
  if(acoso&&k.sm)m([10,'Diagnóstico de salud mental']);
  const ed=N(a.dmEdad);if(!acoso&&ed&&ed<35)m([5,'Persona joven, con más años de secuelas por delante']);
  p=Math.max(25,Math.min(80,p));
  const red=!acoso&&k.exp?.7:1,r={acoso,n:q[0],grupo:B&&B.t,sm:!!k.sm,v,p,mov,red,min:enP(v,p-15)*red,max:enP(v,p+12)*red,centro:enP(v,p)*red};
  // lucro cesante: remuneración × % de incapacidad × meses hasta los 65
  const pc=N(a.dmPct),rem=N(a.dmRem)||N(a.sueldo)+N(a.grat)+N(a.variable);
  if(!acoso&&pc>=15&&ed&&ed<65&&rem)r.lc={m:(65-ed)*12,pc,rem,monto:rem*Math.min(pc,100)/100*(65-ed)*12};
  r.fu=acoso?['dm1','dm2','dm4','dm5','dm10','dm60','sMoral','calc']:['bar','a184','l16744','sDM','calc'].concat(red<1?['cc2330']:[]);
  return r;
}
// Semana corrida, mes a mes con el calendario real
// a: scPago mixta|dia|fijo, scDias 5|6|4|turnos, scDesde, hasta, scVar (promedio), scMes {'2026-01':monto}, scPagado
const ym=d=>iso(d).slice(0,7);
function semanaCorrida(a,hoy,hasta){
  const r={filas:[],total:0,mes:0,motivo:'',fu:['a45','l20281','sSC','sSC2','dtSC']};
  if(a.scPago==='fijo'){r.motivo='Con un sueldo mensual fijo, los domingos y festivos ya están pagados, por lo que no hay semana corrida.';r.fu=['a45'];return r}
  if(a.scDias==='4'){r.motivo='La Dirección del Trabajo ha sostenido que no corresponde cuando la jornada se reparte en menos de 5 días. Conviene revisarlo, sobre todo si en la práctica se trabajaban más días.';r.fu=['a45','dtSC5'];return r}
  if(a.scDias==='turnos'){r.motivo='En turnos o jornadas excepcionales se calcula sobre los descansos compensatorios de cada ciclo. Requiere ver el sistema de turnos y las liquidaciones.';r.fu=['a45'];return r}
  if(!a.scDesde)return r;
  if(a.scPago==='dia')r.fu=['a45','dtSC'];
  const fin=hasta&&hasta<hoy?hasta:hoy,trab=a.scDias==='6'?habil:habilV,lim=masM(hoy,-24),dt=dd(a.scDesde);
  let p=new Date(dt.getFullYear(),dt.getMonth(),1,12);
  while(p<=fin){
    const u=new Date(p.getFullYear(),p.getMonth()+1,0,12),k=ym(p);
    if(u>=lim){
      let D=0,F=0,Dm=0;
      for(let x=p;x<=u;x=mas(x,1)){const t=trab(x),dentro=x>=dt&&x<=fin;if(t){Dm++;if(dentro)D++}else if(dentro&&(x.getDay()===0||esFer(x)))F++}
      const det=a.scMes&&a.scMes[k]!==undefined&&a.scMes[k]!=='',V=det?N(a.scMes[k]):Dm?N(a.scVar)*D/Dm:0;
      const deb=D?V/D*F:0,pag=N(a.scPagado)*(Dm?D/Dm:0),sal=Math.max(0,deb-pag);
      r.filas.push({k,V,D,F,deb,pag,sal,prescribe:masM(u,24)});r.total+=sal;
    }else r.antes=true;
    p=new Date(p.getFullYear(),p.getMonth()+1,1,12);
  }
  const ult=r.filas.filter(f=>f.D>15).slice(-3);r.mes=ult.length?ult.reduce((s,f)=>s+f.sal,0)/ult.length:0;
  return r;
}
// Plazos de la empresa que no nacen de un despido
function plazosEmpresa(tipo,fecha,hoy){
  const f=dd(fecha),P=(n,x,fu,nota)=>({n,f:x,fu,nota,quedan:dias(hoy,x)});
  if(tipo==='multa')return[P('Reclamar la multa ante el tribunal',sumaH(f,15),['a503'],'Quince días hábiles desde la notificación.')];
  if(tipo==='monitorio')return[P('Reclamar de la sentencia monitoria',sumaH(f,10),['a500'],'Diez días hábiles desde la notificación. Si no se reclama, queda firme.')];
  if(tipo==='karin')return[P('Definir si se investiga internamente o se deriva a la Dirección del Trabajo',sumaH(f,3,habilV),['karin','ds21'],'Tres días desde la denuncia. Las medidas de resguardo se adoptan de inmediato.'),P('Terminar la investigación interna',mas(f,30),['karin','ds21'],'Treinta días. Se muestra la fecha en días corridos, que es la más segura.')];
  return[];
}
if(typeof module!=='undefined')module.exports={PAR,F,FER,dd,iso,N,dias,tiempo,sumaH,cuentaH,sumaH,caducidad,calcular,semanaCorrida,danoMoral,BAR,plazosEmpresa,habil,habilV,mas,masM,restaH};
