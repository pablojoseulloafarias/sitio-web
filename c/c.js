// Página del cliente: descifra en su propio teléfono la última novedad de su causa. La clave va después del # y nunca llega al servidor.
{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],dd=t=>new Date(t+'T12:00'),fe=t=>{const d=dd(t);return d.getDate()+' '+MES[d.getMonth()]+' '+d.getFullYear()},falta=t=>{const h=new Date();h.setHours(12,0,0,0);return Math.round((dd(t)-h)/864e5)};
const OJV='https://oficinajudicialvirtual.pjud.cl/home/index.php',WA='https://wa.me/56978538983?text=',pl=k=>`<span class="pl">${dib(k)}</span>`;
const di=t=>{$('av').textContent=t;$('av').hidden=false;clearTimeout(di.t);di.t=setTimeout(()=>$('av').hidden=true,3500)};
const cab=(t,s)=>{$('tit').textContent=t;$('sub').textContent=s||''};
let con=null,ult=0;const kk=()=>'causa-'+con.id;const acep=()=>{try{return!!localStorage.getItem(kk())}catch{return false}};
const app=()=>/Android/.test(navigator.userAgent)?`<a class="b" href="intent://c/${con.id}.${con.key}#Intent;scheme=micasolaboral;package=cl.pabloulloa.micasolaboral;end">Ya tengo la app: abrir ahí</a>`:'';
function error(t,s){cab(t,s);$('m').innerHTML=`<div class="gra">${pl('nose')}</div><a class="b p" href="${WA+encodeURIComponent('Hola Pablo José, no puedo abrir el enlace de mi causa.')}" target="_blank" rel="noopener">Escribir a mi abogado</a><button class="b" type="button" id="ot">Intentar de nuevo</button>`;$('ot').onclick=()=>con?trae():location.reload()}
function pide(){cab('En qué va tu causa','Pablo José Ulloa Farías, tu abogado, te la muestra aquí.');$('m').innerHTML=`<div class="gra">${pl('juez')}</div><button class="b p" type="button" id="si">Ver mi causa</button>${app()}<p class="s">Al continuar aceptas ver aquí los datos de tu causa. Viajan cifrados: solo este enlace los abre, así que no lo compartas. Tu abogado sabrá qué día viste cada novedad.</p>`;$('si').onclick=()=>{try{localStorage.setItem(kk(),'1')}catch{}trae()}}
async function trae(){if(!ult)cab('Un momento…');let c;try{const r=await fetch('/api/caso/'+con.id,{cache:'no-store'});if(r.status===404){error('Este enlace ya no funciona','Pídele uno nuevo a tu abogado.');return}if(!r.ok)throw 0;c=await r.json()}catch{if(ult)di('Sin conexión');else error('No se pudo abrir','Revisa tu internet e inténtalo de nuevo.');return}
 if(c.n===ult)return;let j=null;try{j=NOVEDAD(await CIFRA.abre(CIFRA.un(con.key),c,con.id+'.'+c.n))}catch{}if(!j){error('El enlace está incompleto','Ábrelo desde el mensaje original de tu abogado.');return}
 ult=c.n;muestra(j);fetch('/api/caso/'+con.id+'/visto',{method:'POST',body:JSON.stringify({n:c.n})}).catch(()=>{})}
function muestra(j){document.documentElement.dataset.c={trabajador:'vino',empresa:'azul',sindicato:'verde'}[j.rol];const L=ETAPAS[j.tipo],i=L.findIndex(e=>e[0]===j.eta),e=L[i],n=j.aud?falta(j.aud):-1;cab(e[1],e[3]);
 $('m').innerHTML=`${n>=0?`<div class="aud ${n<=7?'ur':n<=30?'oj':''}" style="margin-top:0"><strong>${n===0?'Tu audiencia es hoy':n===1?'Tu audiencia es mañana':`Faltan ${n} días para tu audiencia`}</strong>${fe(j.aud)}${j.hor?', a las '+esc(j.hor):''}</div>`:''}
 ${j.nota?`<div class="caj"><small>Mensaje de tu abogado, ${fe(j.nf)}</small><p>${esc(j.nota)}</p></div>`:''}
 <h2 style="margin-top:26px">El camino de tu juicio</h2><ol class="flu">${L.map((x,k)=>{const ya=k<i,aq=k===i;if(ya&&(x[0]==='nul'||j.eta==='fin'))return'';return`<li class="nd ${ya?'ya':aq?'aqui':'fal'}"${aq?' aria-current="step"':''}>${pl(ya?'si':x[2])}<div class="cu">${aq?'<em>Estás aquí</em>':''}<h3>${x[1]}${ya?'<span class="vo">, listo</span>':''}</h3>${ya?'':`<p>${x[3]}</p>`}</div></li>`}).join('')}</ol>
 <div class="caj"><small>RIT de tu causa</small><strong>${esc(j.rit)}</strong>${esc(j.tri)}</div>
 <a class="b p" href="${WA+encodeURIComponent(`Hola Pablo José, tengo una pregunta sobre mi causa ${j.rit}.`)}" target="_blank" rel="noopener">Preguntar a mi abogado</a><a class="b" id="oj" href="${OJV}" target="_blank" rel="noopener">Ver en el Poder Judicial</a>${app()}
 <p class="s">Última novedad: ${fe(j.nf)}. Guarda este enlace: siempre muestra lo último. Tu juicio puede saltarse etapas; lo que vale es lo que dice el Poder Judicial.</p>`;
 $('oj').onclick=()=>navigator.clipboard?.writeText(j.rit).then(()=>di('RIT copiado'),()=>{})}
const parte=()=>{con=CIFRA.enlace(location.href);ult=0;if(!con){con=null;error('El enlace está incompleto','Ábrelo desde el mensaje original de tu abogado.');return}acep()?trae():pide()};
addEventListener('hashchange',parte);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&con&&ult)trae()});parte();
}
