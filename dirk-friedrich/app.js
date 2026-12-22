(()=>{
const d=document, still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const b=d.querySelector('.burger'), m=d.querySelector('.menu');
const set=o=>{m.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Schließen':'Menü'};
b.onclick=()=>set(!m.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open')){set(false);b.focus()}});
m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv').forEach(e=>io.observe(e));

// Wasserringe: ab und zu von selbst, sonst dort, wo der Zeiger ist
if(!still)d.querySelectorAll('.pond,.pondlet').forEach(w=>{
  const drop=(x,y)=>{if(w.childElementCount>7)return;const r=d.createElement('i');r.className='ring';r.style.left=x+'px';r.style.top=y+'px';r.onanimationend=()=>r.remove();w.append(r)};
  let seen=false,last=0;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(w);
  setInterval(()=>{if(seen&&!d.hidden)drop(Math.random()*w.clientWidth,Math.random()*w.clientHeight)},1700);
  w.parentElement.addEventListener('pointermove',e=>{if(e.timeStamp-last<170)return;last=e.timeStamp;const r=w.getBoundingClientRect();drop(e.clientX-r.left,e.clientY-r.top)});
});

const band=d.querySelector('.band'), stop=band?.querySelector('button');
if(stop)stop.onclick=()=>{stop.textContent=band.classList.toggle('paused')?'Laufband starten':'Laufband anhalten'};

const tabs=[...d.querySelectorAll('[role=tab]')];
if(tabs.length){const show=(i,f)=>{tabs.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;d.getElementById(t.getAttribute('aria-controls')).hidden=n!==i});if(f)tabs[i].focus()};
tabs.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();show((i+k+tabs.length)%tabs.length,true)}}});show(0)}

const day=new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Berlin',weekday:'short'}).format(new Date());
d.querySelectorAll('tr[data-d*="'+day+'"]').forEach(r=>r.classList.add('today'));
})();
