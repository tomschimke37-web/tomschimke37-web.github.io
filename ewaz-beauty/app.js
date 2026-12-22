(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Menue
const b=$('.burger'),n=$('.kopf nav');const zu=()=>{b.setAttribute('aria-expanded','false');n.classList.remove('offen')};
b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);n.classList.toggle('offen',o)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('offen')){zu();b.focus()}});n.addEventListener('click',e=>e.target.closest('a')&&zu());
// Einblenden
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('on')}}),{threshold:0,rootMargin:'0px 0px -10% 0px'});$$('.rv').forEach(e=>io.observe(e));
const k=$('.kopf'),ks=()=>k.classList.toggle('weg',scrollY>8);addEventListener('scroll',ks,{passive:true});ks();
// Leistungen auf und zu
$$('.z').forEach(z=>$('button',z).onclick=()=>$('button',z).setAttribute('aria-expanded',z.classList.toggle('auf')));
// Zonenwahl
const w=$('.wahl');if(w){const I=$$('input',w),L=$('.tafel ul',w),S=$('output',w),A=$('.tafel .btn',w),H=$('.hinweis',w),E=$('.leer',w),ex=[['Arme, komplett','Oberarme','Unterarme'],['Beine, komplett','Oberschenkel','Unterschenkel'],['Brust und Bauch','Brust','Bauch']];
const get=v=>I.find(i=>i.value===v);
w.addEventListener('change',e=>{const c=e.target;if(c.checked){if(c.value==='Ganzkörper')I.forEach(i=>i.checked=i===c);else get('Ganzkörper').checked=false;
for(const [g,...t] of ex){if(c.value===g)t.forEach(x=>get(x).checked=false);if(t.includes(c.value))get(g).checked=false}}mal()});
function mal(){const a=I.filter(i=>i.checked),s=a.reduce((x,i)=>x+ +i.dataset.p,0);L.replaceChildren(...a.map(i=>{const l=document.createElement('li'),p=document.createElement('b');l.textContent=i.value;p.textContent=i.dataset.p+' €';l.append(p);return l}));
S.textContent=s+' €';E.hidden=!!a.length;H.hidden=s<=250;A.href='https://wa.me/491725813030?text='+encodeURIComponent(a.length?`Hallo, ich interessiere mich für die Laser-Haarentfernung: ${a.map(i=>i.value).join(' + ')} (laut Preisliste ${s} €). Wann hätten Sie einen Termin für mich?`:'Hallo, ich interessiere mich für die Laser-Haarentfernung. Wann hätten Sie einen Termin für mich?')}mal()}
})();
