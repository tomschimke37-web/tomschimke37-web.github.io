(()=>{
const d=document, still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const b=d.querySelector('.burger'), m=d.querySelector('.menu');
const set=o=>{m.classList.toggle('offen',o);b.setAttribute('aria-expanded',o);b.textContent=o?'Schließen':'Menü'};
b.onclick=()=>set(!m.classList.contains('offen'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('offen')){set(false);b.focus()}});
m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv').forEach(e=>io.observe(e));

const band=d.querySelector('.band'), stop=band?.querySelector('button');
if(stop)stop.onclick=()=>{stop.textContent=band.classList.toggle('paused')?'Laufband starten':'Laufband anhalten'};

// Pusteblume: einzelne Samen loesen sich von selbst, beim Antippen fliegen alle
const p=d.querySelector('.puste');
if(p&&!still){
  const s=[...p.querySelectorAll('.same')], r=(a,z)=>a+Math.random()*(z-a);
  const los=(e,wait=0)=>{if(e.dataset.f)return;e.dataset.f=1;setTimeout(()=>{
    e.style.setProperty('--x',r(-900,-260)+'px');e.style.setProperty('--y',r(-420,-40)+'px');e.style.setProperty('--w',r(-80,60)+'deg');e.style.setProperty('--z',r(3,5.5)+'s');e.classList.add('fliegt')},wait)};
  s.forEach(e=>e.addEventListener('animationend',()=>{e.classList.remove('fliegt');e.classList.add('neu');setTimeout(()=>{e.classList.remove('neu');delete e.dataset.f},900)}));
  p.onclick=()=>{s.forEach(e=>los(e,r(0,500)));p.querySelector('.tipp')?.remove()};
  let sicht=true;new IntersectionObserver(e=>sicht=e[0].isIntersecting).observe(p);
  setInterval(()=>{if(sicht&&!d.hidden)los(s[Math.random()*s.length|0])},1100);
}
})();
