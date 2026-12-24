// Documentos laborales. Salvo el grupo «guias», que es material propio con sus fuentes al final, todos los enlaces llevan al sitio oficial o a una copia de la versión oficial; se abrieron el 24-12-2026.
// g: grupo · t: título · d: para qué sirve · l: [[texto, enlace], …] · f: fuente · k: palabras para el buscador
const documentos=(()=>{
const D='https://www.dt.gob.cl/portal/1626/articles-',J='https://www.dt.gob.cl/legislacion/1624/articles-',S='https://www.suseso.gob.cl/',C='https://www.chileatiende.gob.cl/fichas/';
const ley=(id,v,n,t,d,k)=>({t,d,k,f:'Biblioteca del Congreso Nacional',l:[['PDF, versión del '+v.split('-').reverse().join('-'),`https://nuevo.leychile.cl/servicios/Consulta/Exportar?radioExportar=Normas&exportar_formato=pdf&nombrearchivo=${n}&exportar_con_notas_bcn=False&exportar_con_notas_originales=False&exportar_con_notas_al_pie=False&hddResultadoExportar=${id}.${v}.0.0%23`],['Texto vigente hoy',`https://www.bcn.cl/leychile/navegar?idNorma=${id}`]]});
const dt=(id,n,fe,t,d,a='recurso_pdf')=>({t,d,k:n,f:`Dirección del Trabajo, ${n}, ${fe}`,l:[['PDF',`${J}${id}_${a}.pdf`]]});
const doc=(t,d,l,f='Dirección del Trabajo',k='')=>({t,d,l,f,k});
return{
normas:[
{g:'Constitución y códigos',i:[
 {...ley('207436','2026-07-23','Codigo-del-Trabajo','Código del Trabajo','Contratos, jornada, remuneraciones, despido, maternidad, sindicatos, negociación colectiva y juicio laboral.','dfl 1'),l:[['PDF, al 11-12-2026',J+'95516_recurso_1.pdf'],['Texto vigente hoy','https://www.bcn.cl/leychile/navegar?idNorma=207436']],f:'Dirección del Trabajo y Biblioteca del Congreso Nacional'},
 ley('242302','2026-04-16','Constitucion-Politica','Constitución Política de la República','Libertad de trabajo, no discriminación, sindicalización y seguridad social están en el artículo 19.','derechos fundamentales')]},
{g:'Leyes laborales y de seguridad social',i:[
 ley('1200096','2025-01-03','Ley-21643','Ley 21.643, Ley Karin','Prevención, investigación y sanción del acoso laboral, sexual y la violencia en el trabajo.','acoso'),
 ley('1191554','2025-07-11','Ley-21561','Ley 21.561, 40 horas','Reducción gradual de la jornada de trabajo.','jornada 42 horas'),
 ley('1199604','2024-01-29','Ley-21645','Ley 21.645, conciliación','Trabajo a distancia y otras medidas para quienes tienen responsabilidades de cuidado.','teletrabajo familia'),
 ley('1225354','2026-06-22','Ley-21830','Ley 21.830, ingreso mínimo','Reajusta el ingreso mínimo mensual y las asignaciones familiares.','sueldo mínimo'),
 ley('184979','2026-06-01','Ley-19728','Ley 19.728, seguro de cesantía','Cotizaciones, giros y Fondo de Cesantía Solidario.','afc'),
 ley('28650','2022-03-10','Ley-16744','Ley 16.744, accidentes del trabajo','Seguro por accidentes del trabajo, de trayecto y enfermedades profesionales.','mutual'),
 ley('28919','2026-06-01','Ley-17322','Ley 17.322, cobranza de cotizaciones','Cómo se cobran judicialmente las cotizaciones impagas.','previsión'),
 ley('254080','2007-01-14','Ley-20123','Ley 20.123, subcontratación','Responsabilidad de la empresa principal y servicios transitorios.','contratista'),
 ley('1094436','2023-05-30','Ley-20940','Ley 20.940, relaciones laborales','Modernizó la negociación colectiva y la huelga.','sindicato'),
 ley('1103997','2024-08-24','Ley-21015','Ley 21.015, inclusión laboral','Contratación de personas con discapacidad.','')]},
{g:'Sector público, educación y salud municipal',i:[
 ley('236392','2025-09-01','Estatuto-Administrativo','Estatuto Administrativo (Ley 18.834)','Derechos y obligaciones de los funcionarios de la Administración del Estado.','contrata planta dfl 29'),
 ley('30256','2025-09-01','Ley-18883','Estatuto de Funcionarios Municipales (Ley 18.883)','Carrera, calificaciones, sumarios y derechos en las municipalidades.',''),
 ley('30663','2023-12-23','Ley-19296','Ley 19.296, asociaciones de funcionarios','Constitución, fuero y permisos de los dirigentes.','fuero gremial'),
 ley('60439','2026-07-01','Estatuto-Docente','Estatuto Docente (Ley 19.070)','Carrera, remuneraciones y término de funciones de los profesionales de la educación.','profesores dfl 1'),
 ley('1123513','2026-07-01','Ley-21109','Ley 21.109, asistentes de la educación','Estatuto de los asistentes de la educación pública.',''),
 ley('30745','2016-01-22','Ley-19378','Ley 19.378, salud municipal','Estatuto de atención primaria de salud municipal.','aps cesfam')]},
{g:'Reglamentos',i:[
 ley('1204689','2024-08-01','Decreto-21','Decreto 21, investigación de la Ley Karin','Reglas que debe seguir toda investigación de acoso o violencia en el trabajo.',''),
 ley('1205298','2025-02-01','Decreto-44','Decreto 44, prevención de riesgos','Gestión preventiva, comités paritarios y reglamento interno de higiene y seguridad.',''),
 ley('167766','2026-01-16','Decreto-594','Decreto 594, condiciones sanitarias','Baños, comedores, ventilación, ruido y otras condiciones básicas del lugar de trabajo.',''),
 ley('3485','2021-10-01','DFL-2','DFL 2, Dirección del Trabajo','Funciones y facultades de la Inspección del Trabajo.','comparendo')]},
{g:'Dictámenes de la Dirección del Trabajo',i:[
 dt('130016','dictamen 2000-D2','07-12-2026','Multas a micro y pequeñas empresas','Con hasta 49 trabajadores, el criterio es dar primero cinco días hábiles o más para corregir, salvo riesgo inminente.'),
 dt('130015','dictamen 2000-D1','07-12-2026','Control del reposo médico','La empresa puede disponer visitas al lugar de reposo, solo para constatar si el trabajador está allí.'),
 dt('129983','dictamen 594/37','01-12-2026','Plataformas digitales','Cuándo quien trabaja en una aplicación es dependiente y cuándo es independiente.'),
 dt('130016','dictamen 2000-D2/2026','07-12-2026','Micro y pequeña empresa: multas','Plazo para corregir, rebaja y cambio de la multa por capacitación, hasta 49 trabajadores.'),
 dt('129643','dictamen 388/32','02-09-2026','Fatiga y somnolencia','Son un riesgo laboral cuando el trabajo las produce o agrava, y el empleador debe controlarlas.'),
 dt('129410','dictamen 307/28','22-06-2026','Ingreso mínimo mensual','Montos vigentes desde la Ley 21.830 y sus efectos laborales.'),
 dt('129189','dictamen 253/21','16-04-2026','Jornada de 42 horas','Cómo se aplica la rebaja de 44 a 42 horas cuando no hay acuerdo entre las partes.'),
 dt('129188','dictamen 252/20','16-04-2026','Trabajadores sin límite de jornada','Qué se mira para aplicar la excepción del artículo 22, inciso segundo.'),
 dt('129067','dictamen 196/17','06-03-2026','Ley Karin: medidas de resguardo','No pueden perjudicar a quien denuncia ni bajar su remuneración.'),
 dt('129021','dictamen 146/13','24-02-2026','Ley Karin: denuncias incompletas','El empleador debe dar un plazo para completarlas y no puede omitirlas.'),
 dt('128901','dictamen 57/04','26-01-2026','Ley Karin: plazo de investigación','Son 30 días hábiles administrativos.'),
 dt('128171','dictamen 541/24','11-08-2025','No discriminación','Protege desde la oferta de trabajo hasta el término del contrato.'),
 dt('128078','dictamen 495/19','23-07-2025','Cáncer y trabajo','No se puede condicionar la contratación, la permanencia ni un ascenso a no haber tenido cáncer.','recurso_1'),
 dt('127877','dictamen 387/11','03-06-2025','Horas extra por días de feriado','Requisitos para compensarlas; la empresa no puede agregar otros.','recurso_doc')]},
{g:'Ordinarios de la Dirección del Trabajo',i:[
 dt('130071','ordinario 642','11-12-2026','Cambio de horario','El empleador no puede cambiar por su cuenta el horario de ingreso ni exigir firmar anexos, salvo la facultad del artículo 12.'),
 dt('130064','ordinario 627','10-12-2026','Huella dactilar en el control de asistencia','Requiere consentimiento y una alternativa que no use datos biométricos.'),
 dt('130034','ordinario 600','03-12-2026','Colación','No es obligatorio marcarla, pero la empresa debe otorgarla y reflejarla bien en la jornada.'),
 dt('130010','ordinario 588','26-11-2026','Cómo se rebajan las dos horas','En jornadas de cinco días y sin acuerdo, se descuentan al término de dos días distintos.'),
 dt('129990','ordinario 569','26-11-2026','Cambio de ropa y elementos de protección','El tiempo exigido para vestirse y protegerse es jornada de trabajo.'),
 dt('129927','ordinario 530','06-11-2026','Modificación del contrato','Lo pactado, de forma expresa o tácita, solo cambia por acuerdo de ambas partes.')]},
{g:'Contraloría General de la República',i:[
 {t:'Honorarios y Ley Karin',d:'Quienes trabajan a honorarios pueden denunciar acoso de funcionarios y recibir medidas de resguardo.',f:'Dictamen D73N26, 20-02-2026. Copia publicada por Lizama Abogados',k:'municipal',l:[['PDF','https://leykarin.lizamabogados.cl/wp-content/uploads/2026/03/D73.pdf']]},
 {t:'Teletrabajo de personas a honorarios con discapacidad',d:'Una municipalidad puede pactarlo si la labor lo permite y se mantiene el control del servicio.',f:'Dictamen D121N26, 16-03-2026. Copia publicada por Diario Constitucional',k:'municipal',l:[['PDF','https://www.diarioconstitucional.cl/wp-content/uploads/2026/03/Dictamen-D121N26.pdf']]},
 {t:'Contratas y confianza legítima',d:'La Contraloría se abstuvo de seguir resolviendo sobre el plazo que la origina, porque la materia pasó a discutirse en tribunales.',f:'Oficio E561358/2024, 06-11-2024. Copia publicada por Diario Constitucional',k:'renovación',l:[['PDF','https://diarioconstitucional.cl/wp-content/uploads/2024/11/No-E561358-2024.pdf']]},
 {t:'Ley Karin en las municipalidades',d:'Aclara un error de referencia de la ley: se aplica a la prohibición de acoso del artículo 82 de la Ley 18.883.',f:'Oficio E502639/2024, 19-06-2024. Subsecretaría de Previsión Social',k:'funcionarios',l:[['PDF','https://previsionsocial.gob.cl/wp-content/uploads/2024/06/Dictamen-Ley-Karin-Funcionarios-muncicipales.pdf']]}]},
{g:'Superintendencia de Seguridad Social (SUSESO)',i:[
 {t:'Plazo para reclamar una licencia rechazada',d:'Seis meses, en días corridos, desde el término de cada licencia. La circular contempla excepciones.',f:'SUSESO, Circular 3917, 21-07-2026',k:'compin isapre',l:[['PDF',S+'612/articles-785798_archivo_01.pdf']]},
 {t:'Licencias de dentistas y matronas',d:'En qué casos pueden emitirlas y qué pasa si exceden su ámbito.',f:'SUSESO, Circular 3931, 23-10-2026',k:'',l:[['PDF',S+'612/articles-792753_archivo_01.pdf']]},
 {t:'Rechazo de licencias por la Isapre',d:'Cómo revisa la COMPIN el rechazo o la reducción y cómo se coordina con tu reclamo.',f:'SUSESO, Circular 3926, 23-09-2026',k:'',l:[['PDF',S+'612/articles-790656_archivo_01.pdf']]},
 {t:'Accidente en teletrabajo sin contrato que lo autorice',d:'Se consideró de origen común: no había anexo ni conocimiento del empleador.',f:'SUSESO, Dictamen 16543-2026, 02-02-2026',k:'',l:[['Página oficial',S+'612/w3-article-773740.html']]},
 {t:'Actividades durante una licencia médica',d:'Rendir la evaluación docente con licencia se consideró incumplimiento del reposo.',f:'SUSESO, Dictamen O-01-S-02953-2026, 14-07-2026',k:'profesores',l:[['Página oficial',S+'612/w3-article-786193.html']]}]}
],
formularios:[
{g:'Para comparecer ante la Inspección del Trabajo',i:[
 doc('Poder simple del trabajador','Para que otra persona te represente en el comparendo de conciliación. No necesita notario. Incluye la facultad de llegar a acuerdo: léelo antes de firmar.',[['PDF',D+'102544_recurso_3.pdf']]),
 doc('Poder simple del empleador','Para que otra persona represente a la empresa en el comparendo. No necesita notario.',[['PDF',D+'102544_recurso_1.pdf']],undefined,'empresa'),
 doc('Reclamo por despido','Guía para pedir el comparendo cuando no te pagaron indemnizaciones, sueldos u otros montos al terminar el contrato.',[['Guía PDF',D+'125086_recurso_1.pdf'],['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-125086.html']],undefined,'comparendo'),
 doc('Denuncia laboral y Ley Karin','Guía para denunciar incumplimientos, acoso o vulneración de derechos fundamentales.',[['Guía PDF',D+'126452_recurso_1.pdf'],['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-126452.html']]),
 doc('Constancia laboral','Para dejar registro ante la Dirección del Trabajo de hechos que podrían terminar en un despido o una sanción.',[['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-116451.html']])]},
{g:'Declaraciones juradas',i:[
 doc('Término de contrato para el seguro de cesantía','Si no tienes finiquito, carta de aviso ni otro documento para cobrar el seguro.',[['Guía PDF',D+'119178_recurso_1.pdf'],['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-119178.html']],undefined,'afc'),
 doc('Término de contrato de casa particular','La misma declaración para trabajadoras y trabajadores de casa particular.',[['Guía PDF',D+'119179_recurso_1.pdf'],['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-119179.html']]),
 doc('Empleador que no tramita la licencia médica','Te permite presentarla tú ante la COMPIN, la Isapre o la caja de compensación.',[['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-116455.html']],'Dirección del Trabajo'),
 doc('Trabajo pesado','Uno de los antecedentes que pide la Comisión Ergonómica Nacional.',[['Hacer el trámite','https://www.dt.gob.cl/portal/1626/w3-article-116452.html']],'Dirección del Trabajo'),
 doc('Pensión de alimentos en el finiquito','La firma quien representa al empleador al ratificar un finiquito.',[['PDF',D+'117245_recurso_1.pdf']],undefined,'empresa')]},
{g:'Término del contrato',i:[
 doc('Renuncia voluntaria','Formulario oficial. Debe ratificarse ante un ministro de fe, como la Inspección del Trabajo o un notario.',[['PDF',D+'116645_recurso_2.pdf'],['Guía en línea',D+'116645_recurso_1.pdf']]),
 doc('Finiquito electrónico','Cómo revisar, aceptar o rechazar un finiquito, y dejar reserva de derechos si no estás de acuerdo.',[['Guía PDF',D+'117245_recurso_2.pdf']]),
 doc('Mutuo acuerdo','Cómo responder una propuesta de término por acuerdo de las partes.',[['Guía PDF',D+'121663_recurso_1.pdf']])]},
{g:'Familia y cuidados',i:[
 doc('Aviso de hijo o hija con autismo (TEA)','Para usar el permiso del artículo 66 quinquies del Código del Trabajo.',[['PDF',D+'123868_recurso_1.pdf']])]},
{g:'SUSESO: accidentes y licencias médicas',i:[
 doc('Denuncia de accidente del trabajo (DIAT)','También puedes presentarla tú si tu empleador no lo hace.',[['PDF',S+'606/articles-19908_formularios_diat.pdf']],'SUSESO','mutual trayecto'),
 doc('Denuncia de enfermedad profesional (DIEP)','Para una enfermedad causada por el trabajo.',[['PDF',S+'606/articles-19908_formularios_diep.pdf']],'SUSESO','mutual'),
 doc('Reclamo por licencia médica rechazada','Si es por reposo injustificado, antes debes pedir reposición ante la COMPIN.',[['Reclamar en SUSESO',S+'606/w3-article-40310.html']],'SUSESO','apelación compin')]},
{g:'Contraloría: funcionarias y funcionarios públicos',i:[
 doc('Reclamo funcionario','Se presenta en línea. El plazo es de 10 días hábiles, o 60 si se trata de remuneraciones, asignaciones o viáticos.',[['Ficha PDF',C+'113234/1/pdf'],['Reglas del procedimiento, PDF','https://www.diariooficial.interior.gob.cl/publicaciones/2023/05/06/43544/01/2310227.pdf']],'ChileAtiende y Diario Oficial (Resolución 922 de 2023)','estatuto administrativo municipal sumario')]},
{g:'Sindicatos y asociaciones',i:[
 doc('Estatuto de sindicato de empresa','Modelo para constituirlo o reformarlo.',[['Word',D+'117360_recurso_1.doc']]),
 doc('Estatuto de sindicato interempresa','Modelo para trabajadores de distintas empresas.',[['Word',D+'117361_recurso_1.doc']]),
 doc('Estatuto de sindicato de independientes','Modelo para trabajadores independientes.',[['Word',D+'118332_recurso_1.doc']]),
 doc('Estatuto de asociación de funcionarios','Modelo para el sector público.',[['Word',D+'119239_recurso_1.doc']]),
 doc('Clave de la Ventanilla Sindical','Cómo la pide un dirigente para hacer trámites en línea.',[['Guía PDF',D+'100357_recurso_1.pdf']])]},
{g:'Modelos y trámites para empresas',i:[
 doc('Contrato a plazo fijo','Modelo oficial, para adaptar a cada caso.',[['Word',D+'97403_PlazoFijo.doc']],undefined,'empleador'),
 doc('Contrato de casa particular','Modelos puertas afuera y puertas adentro.',[['Puertas afuera, Word',D+'97403_casa_particular_puertas_afuera.doc'],['Puertas adentro, Word',D+'97403_casa_particular_puertas_adentro.doc']],undefined,'empleador'),
 doc('Aviso de término de contrato','Modelo de carta de despido.',[['Word',D+'97403_AvisoTerminoContrato.doc']],undefined,'empleador carta'),
 doc('Finiquito','Modelo oficial.',[['Word',D+'97403_FiniquitoContratoTrabajo.doc']],undefined,'empleador'),
 doc('Ley Karin: derivar o informar una investigación','Manual para la empresa que recibe una denuncia.',[['Manual PDF',D+'126453_recurso_1.pdf']],undefined,'empleador acoso'),
 doc('Recurso contra una multa','Solicitud para pedir reconsideración o sustitución. El formulario indica 30 días hábiles administrativos.',[['PDF',D+'89195_recurso_1.pdf'],['Declaración jurada, PDF',D+'89194_recurso_1.pdf']],undefined,'empleador'),
 doc('Tipificador de infracciones','Qué hechos multa la Inspección y con qué montos. Versión del 15-09-2026.',[['PDF',D+'108710_recurso_1.pdf']],undefined,'empleador multas')]}
],
guias:[
{g:'Guías para trabajadoras y trabajadores',i:[
 doc('Guía de acoso laboral: ¿me están acosando en el trabajo?','Señales, ejemplos, un test, cómo juntar pruebas y dónde denunciar. Trae una bitácora y un modelo de denuncia para imprimir.',[['PDF, 17 páginas','/documentos/guia-acoso-laboral.pdf']],'Pablo José Ulloa Farías. Fuentes oficiales al final de la guía','ley karin mobbing hostigamiento maltrato denuncia tutela autodespido')]}
]}})();
