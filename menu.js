{const $=i=>document.getElementById(i);
{const b=$('menu'),n=$('nav');b.addEventListener('click',()=>{const a=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',a);n.classList.toggle('on',a);b.textContent=a?'Cerrar':'Menú'});
 const m=$('mas'),g=$('masg'),ab=x=>{m.setAttribute('aria-expanded',x);g.classList.toggle('on',x)};m.addEventListener('click',()=>ab(m.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('click',e=>{if(!e.target.closest('.nav-g'))ab(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&g.classList.contains('on')){ab(false);m.focus()}})}
// Conteo anónimo: qué botón de contacto se tocó, en qué página y desde qué tipo de sitio se llegó. Sin cookies ni datos de la persona.
{let o='';try{o=sessionStorage.getItem('origen')||''}catch{}
 if(!o){const q=new URLSearchParams(location.search),h=(document.referrer.match(/^https?:\/\/([^/]+)/)||[])[1]||'',c=(q.get('utm_campaign')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);
  o=q.has('gclid')||q.has('gbraid')||q.has('wbraid')||q.get('utm_medium')==='cpc'?'anuncio'+(c?'-'+c:''):/(^|\.)google\./.test(h)?'google':/instagram|facebook|linkedin|tiktok|youtube|lnkd/.test(h)?'redes':!h||h===location.host?'directo':'otro-sitio';try{sessionStorage.setItem('origen',o)}catch{}}
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||navigator.globalPrivacyControl)return;const t=a.href.includes('wa.me/')?'whatsapp':a.href.startsWith('tel:')?'telefono':a.href.startsWith('mailto:')?'correo':'';if(t&&navigator.sendBeacon)navigator.sendBeacon('/api/clic',JSON.stringify({q:t,p:location.pathname.replace(/index\.html$/,'').slice(0,60),o}))},true)}
}
