(()=>{
const d=document, still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const b=d.querySelector('.burger'), m=d.querySelector('.menu');
const shut=()=>{m.classList.remove('open');b.setAttribute('aria-expanded','false')};
b.onclick=()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)};
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
m.addEventListener('click',e=>{if(e.target.closest('a'))shut()});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
d.querySelectorAll('.rv').forEach(e=>io.observe(e));

d.querySelectorAll('[data-count]').forEach(el=>{if(still)return;const to=+el.dataset.count,dec=+el.dataset.dec||0,suf=el.dataset.suf||'';let t0;
const step=t=>{t0??=t;const p=Math.min((t-t0)/1300,1),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',')+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});

// Liegende Acht
const dot=d.getElementById('dot'), path=d.getElementById('acht'), btn=d.getElementById('play');
if(dot){const len=path.getTotalLength();let on=false,pos=0,last;
const put=()=>{const p=path.getPointAtLength(pos*len);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y)};
const tick=t=>{if(!on)return;if(last!==undefined)pos=(pos+(t-last)/9000)%1;last=t;put();requestAnimationFrame(tick)};
btn.onclick=()=>{on=!on;last=undefined;btn.textContent=on?'Pause anhalten':'Kurze Pause starten';if(on)requestAnimationFrame(tick)};put();}

// Jahreszeiten
const tabs=[...d.querySelectorAll('[role=tab]')];
if(tabs.length){const show=(i,focus)=>{tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;d.getElementById(t.getAttribute('aria-controls')).hidden=n!==i});if(focus)tabs[i].focus()};
tabs.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();show((i+k+tabs.length)%tabs.length,true)}}});
const h=tabs.findIndex(t=>'#'+t.getAttribute('aria-controls')===location.hash);show(h<0?0:h);}

const wd=new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Berlin',weekday:'short'}).format(new Date());
d.querySelector('.hours tr[data-d*="'+wd+'"]')?.classList.add('today');

// Nachricht vorbereiten: nichts wird auf dieser Seite gespeichert oder gesendet
const f=d.getElementById('anfrage');
if(f){f.onsubmit=e=>{e.preventDefault();const n=f.elements.name.value.trim(),t=f.elements.text.value.trim(),a=f.elements.anliegen.value,err=d.getElementById('err');
if(!t){err.hidden=false;f.elements.text.focus();return}err.hidden=true;
const msg=`Hallo Annika,\n\nes geht um: ${a}\n\n${t}\n\n${n?'Viele Grüße\n'+n:''}`;
if(e.submitter.value==='wa')open('https://wa.me/491754205342?text='+encodeURIComponent(msg),'_blank','noopener');
else location.href=f.dataset.mail+'?subject='+encodeURIComponent('Anfrage: '+a)+'&body='+encodeURIComponent(msg)}}
})();
