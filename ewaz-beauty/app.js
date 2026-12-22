(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Menue
const b=$('.burger'),n=$('.kopf nav');const zu=()=>{b.setAttribute('aria-expanded','false');n.classList.remove('offen')};
b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);n.classList.toggle('offen',o)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('offen')){zu();b.focus()}});n.addEventListener('click',e=>e.target.closest('a')&&zu());
// Einblenden, Zahl
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('on');
const z=e.target.querySelector('[data-zahl]');if(z&&!still){const t0=performance.now(),ziel=+z.dataset.zahl;(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1300)),v=ziel*(1-(1-k)**3);z.textContent=v.toFixed(1).replace('.',',');k<1&&requestAnimationFrame(f)})(t0)}}),{threshold:0,rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(e=>io.observe(e));
// Laufband
$$('.band button').forEach(k=>k.onclick=()=>{const h=k.parentElement.classList.toggle('halt');k.setAttribute('aria-label',h?'Laufband abspielen':'Laufband anhalten')});
// Saeulenreihe
$$('.reihe').forEach(r=>{const s=$$('.s',r);s.forEach(x=>$('button',x).onclick=()=>{const schmal=innerWidth<=860,war=x.classList.contains('auf');s.forEach(y=>{const o=y===x&&!(schmal&&war);y.classList.toggle('auf',o);$('button',y).setAttribute('aria-expanded',o)});
if(schmal&&!war)requestAnimationFrame(()=>{const t=x.getBoundingClientRect().top;if(t<90)scrollBy({top:t-100,behavior:still?'auto':'smooth'})})})});
// Zonenwahl
const w=$('.wahl');if(w){const I=$$('input',w),L=$('.tafel ul',w),S=$('output',w),A=$('.tafel .btn',w),H=$('.hinweis',w),E=$('.leer',w),ex=[['Arme, komplett','Oberarme','Unterarme'],['Beine, komplett','Oberschenkel','Unterschenkel'],['Brust und Bauch','Brust','Bauch']];
const get=v=>I.find(i=>i.value===v);
w.addEventListener('change',e=>{const c=e.target;if(c.checked){if(c.value==='Ganzkörper')I.forEach(i=>i.checked=i===c);else get('Ganzkörper').checked=false;
for(const [g,...t] of ex){if(c.value===g)t.forEach(x=>get(x).checked=false);if(t.includes(c.value))get(g).checked=false}}mal()});
function mal(){const a=I.filter(i=>i.checked),s=a.reduce((x,i)=>x+ +i.dataset.p,0);L.replaceChildren(...a.map(i=>{const l=document.createElement('li'),p=document.createElement('b');l.textContent=i.value;p.textContent=i.dataset.p+' €';l.append(p);return l}));
S.textContent=s+' €';E.hidden=!!a.length;H.hidden=s<=250;A.href='https://wa.me/491725813030?text='+encodeURIComponent(a.length?`Hallo, ich interessiere mich für die Laser-Haarentfernung: ${a.map(i=>i.value).join(' + ')} (laut Preisliste ${s} €). Wann hätten Sie einen Termin für mich?`:'Hallo, ich interessiere mich für die Laser-Haarentfernung. Wann hätten Sie einen Termin für mich?')}mal()}
// Falter
const F=()=>{const d=document.createElement('div');d.className='falter';d.setAttribute('aria-hidden','true');d.innerHTML='<svg viewBox="1476 128 270 192"><use class="fl" href="#fl"/><use class="fr" href="#fr"/></svg>';return d};
function flieg(el,x,y,ms){const a=el._p||{x,y};el._p={x,y};const fertig=()=>{el.classList.remove('fliegt');el.style.transform=`translate(${x}px,${y}px) rotate(${el._r||0}deg)`};if(still||!ms)return fertig();
const dx=x-a.x,dy=y-a.y,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,k=(Math.random()<.5?-1:1)*Math.min(150,l*.3),f=[];
for(let i=0;i<=24;i++){const t=i/24,u=t*t*(3-2*t),q=Math.sin(t*Math.PI),o=q*k+Math.sin(t*15)*13*q;f.push({transform:`translate(${a.x+dx*u+nx*o}px,${a.y+dy*u+ny*o+Math.sin(t*21)*9*q}px) rotate(${(el._r||0)+q*Math.max(-24,Math.min(24,dx*.06))}deg)`})}
el.classList.add('fliegt');el._a?.cancel();const an=el._a=el.animate(f,{duration:ms,fill:'none'});el.style.transform=f[24].transform;an.onfinish=fertig}
const hero=$('.hero'),lf=$('.platte .falterlogo');
if(hero&&!still){const box=$('.schwarm'),M=()=>innerWidth<=860,P=()=>M()?[[.02,.012],[.87,.012],[.32,.585],[.57,.56],[.45,.63],[.45,.52]]:[[.17,.09],[.80,.07],[.045,.05],[.92,.06],[.2,.5],[.76,.53],[.25,.3],[.73,.29]];
const st=()=>{const h=hero.getBoundingClientRect(),q=lf.getBoundingClientRect();return{x:q.left-h.left+q.width*.4,y:q.top-h.top}};
const V=P().slice(0,M()?4:6).map((_,i)=>{const e=F();e.classList.add(i%3===1?'zart':'weiss');e.style.width=(M()?[30,38,26,34,28]:[56,44,38,60,34,50])[i]+'px';e._r=[-14,12,8,-8,16,-12][i];e.style.visibility='hidden';box.append(e);e._i=i;return e});
const hin=(e,i,ms)=>{e._i=i;const p=P()[i];flieg(e,p[0]*hero.clientWidth,p[1]*hero.clientHeight,ms)};
V.forEach((e,i)=>setTimeout(()=>{e._p=st();e.style.visibility='';hin(e,i,2000+i*170)},2150+i*150));
const frei=()=>{const u=V.map(v=>v._i),f=P().map((_,i)=>i).filter(i=>!u.includes(i));return f[Math.random()*f.length|0]};
hero.addEventListener('pointermove',m=>{const h=hero.getBoundingClientRect();for(const e of V){if(!e._p||e.classList.contains('fliegt')||e.style.visibility)continue;if(Math.hypot(m.clientX-h.left-e._p.x-25,m.clientY-h.top-e._p.y-18)<80){hin(e,frei(),1500);break}}});
setInterval(()=>{if(document.hidden||scrollY>hero.offsetHeight)return;const e=V[Math.random()*V.length|0];e._p&&!e.style.visibility&&!e.classList.contains('fliegt')&&hin(e,frei(),2200)},5200);
addEventListener('resize',()=>V.forEach(e=>{if(e._i>=P().length)e._i=0;e._p&&hin(e,e._i,0)}))}
// Begleiter: fliegt von Ueberschrift zu Ueberschrift
const T=$$('.land');if(T.length){const e=F();e.id='begleiter';document.body.append(e);e._r=-6;let cur;
const pos=t=>{const r=t.getBoundingClientRect(),h=e.offsetHeight||40,v=t.closest('.rv'),m=v?new DOMMatrix(getComputedStyle(v).transform).f:0;return[r.left+scrollX+10,r.top+scrollY-m+r.height/2-h/2]};
const setz=t=>{e.className='falter '+(t.closest('.mag,.plum,.sub')?'weiss':'')+(e.classList.contains('fliegt')?' fliegt':'')};
if(lf){const r=lf.getBoundingClientRect();e._p={x:r.left+scrollX,y:r.top+scrollY}}e.style.visibility='hidden';
let tick;const sieh=()=>{tick=0;let t=null;for(const x of T)if(x.getBoundingClientRect().top<innerHeight*.78)t=x;if(!t||t===cur)return;const erst=!cur;cur=t;const p=pos(t);setz(t);e.style.visibility='';flieg(e,...p,erst&&!lf?0:1500)};
addEventListener('scroll',()=>{tick||=requestAnimationFrame(sieh)},{passive:true});setTimeout(sieh,lf?2600:60);
const neu=()=>{if(cur&&!e.classList.contains('fliegt'))flieg(e,...pos(cur),0)};addEventListener('resize',neu);new ResizeObserver(()=>neu()).observe(document.body)}
})();
