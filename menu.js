{const $=i=>document.getElementById(i);
{const b=$('menu'),n=$('nav');b.addEventListener('click',()=>{const a=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',a);n.classList.toggle('on',a);b.textContent=a?'Cerrar':'Menú'});
 const m=$('mas'),g=$('masg'),ab=x=>{m.setAttribute('aria-expanded',x);g.classList.toggle('on',x)};m.addEventListener('click',()=>ab(m.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('click',e=>{if(!e.target.closest('.nav-g'))ab(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&g.classList.contains('on')){ab(false);m.focus()}})}
}
