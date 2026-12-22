(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Menue
const b=$('.burger'),n=$('.kopf nav'),zu=()=>{b.setAttribute('aria-expanded','false');n.classList.remove('offen')};
b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);n.classList.toggle('offen',o)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('offen')){zu();b.focus()}});n.addEventListener('click',e=>e.target.closest('a')&&zu());
const k=$('.kopf'),ks=()=>k.classList.toggle('rollt',scrollY>8);addEventListener('scroll',ks,{passive:true});ks();
// Einblenden
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('on')}}),{threshold:0,rootMargin:'0px 0px -10% 0px'});$$('.rv').forEach(e=>io.observe(e));
// Wimpern: t=0 gerade, t=1 gehoben
const au=$('.auge');if(au){const P=[[60,205],[190,82],[404,54],[570,180]],g=$('.wimpern',au),r=$('input',au),N=27,L=[];
for(let i=0;i<N;i++){const p=document.createElementNS('http://www.w3.org/2000/svg','path');g.append(p);L.push(p)}
const bz=u=>[0,1].map(c=>(1-u)**3*P[0][c]+3*(1-u)**2*u*P[1][c]+3*(1-u)*u*u*P[2][c]+u**3*P[3][c]),m=(a,b,t)=>a+(b-a)*t;
const mal=t=>L.forEach((p,i)=>{const s=i/(N-1),u=.09+s*.9,[x,y]=bz(u),q=(s-.36)*1.5,v=[0,5,-4,3,-3][i%5],l=(34+42*Math.sin(Math.PI*(.12+s*.58))+v)*m(.72,1,t);
const w0=q*m(1.5,.95,t)+v*.008,w1=q*m(1.9,.35,t)+v*.012,h=m(.34,1,t),mx=x+Math.sin(w0)*l*.62,my=y-Math.cos(w0)*l*.5*h,ex=mx+Math.sin(w1)*l*.42,ey=my-Math.cos(w1)*l*.62*h,f=n=>n.toFixed(1);
p.setAttribute('d',`M${f(x-2.6)} ${f(y+1)}Q${f(mx-1.3)} ${f(my)} ${f(ex)} ${f(ey)}Q${f(mx+1.7)} ${f(my+1)} ${f(x+2.6)} ${f(y+1)}Z`)});
r.oninput=()=>{selbst=true;mal(r.value/100)};let selbst=ruhig;const set=v=>{r.value=v*100;mal(v)};set(ruhig?1:0);
if(!ruhig)new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();let t0;const f=t=>{if(selbst)return;t0??=t+500;const p=Math.min(1,Math.max(0,(t-t0)/1900));set(p<.5?4*p**3:1-(2-2*p)**3/2);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.6}).observe($('svg',au))}
// Zonenwahl
const w=$('.wahl');if(w){const I=$$('input',w),O=$('output',w),A=$('.tafel .btn',w),ex=[['Arme komplett','Oberarme','Unterarme'],['Beine komplett','Oberschenkel','Unterschenkel'],['Gesicht komplett','Oberlippe','Kinn']],get=v=>I.find(i=>i.value===v);
const mal=()=>{const a=I.filter(i=>i.checked).map(i=>i.value);O.textContent=a.length?a.join(', '):'Noch nichts ausgewählt. Tippen Sie auf die Zonen, die Sie interessieren.';
A.href='https://wa.me/4917680273092?text='+encodeURIComponent(a.length?`Hallo, ich interessiere mich für die Laser-Haarentfernung: ${a.join(', ')}. Was kostet das und wann hätten Sie Zeit für eine Beratung?`:'Hallo, ich interessiere mich für die Laser-Haarentfernung. Wann hätten Sie Zeit für eine Beratung?')};
w.addEventListener('change',e=>{const c=e.target;if(c.checked){if(c.value==='Ganzkörper')I.forEach(i=>i.checked=i===c);else get('Ganzkörper').checked=false;for(const[g,...t]of ex){if(c.value===g)t.forEach(x=>get(x).checked=false);if(t.includes(c.value))get(g).checked=false}}mal()});mal()}
// Oeffnungsstand (Zeit in Pfungstadt, Feiertage in Hessen)
const S=$$('.stand'),Z=[null,[10,19],[10,19],[10,19],[10,19],[10,19],[11,15]],T=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const frei=d=>{const j=d.getFullYear(),a=j%19,b=j/100|0,c=j%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,m=(a+11*h+22*l)/451|0,q=h+l-7*m+114,o=new Date(j,(q/31|0)-1,q%31+1);
return['1.1','1.5','3.10','24.12','25.12','26.12','31.12'].includes(d.getDate()+'.'+(d.getMonth()+1))||[-2,1,39,50,60].includes(Math.round((new Date(j,d.getMonth(),d.getDate())-o)/864e5))};
const tick=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Berlin'})),h=d.getHours()+d.getMinutes()/60,t=d.getDay(),z=Z[t];let x,o=false;
$$('tr[data-t]').forEach(r=>r.classList.toggle('heute',+r.dataset.t===t));
if(frei(d))x='Heute gelten vielleicht andere Zeiten. Bitte fragen Sie kurz nach.';else if(z&&h>=z[0]&&h<z[1]){x=`Jetzt geöffnet, heute bis ${z[1]} Uhr`;o=true}else if(z&&h<z[0])x=`Heute ab ${z[0]} Uhr geöffnet`;
else{const m=new Date(d);let i=0;do{m.setDate(m.getDate()+1);i++}while(!Z[m.getDay()]||frei(m));x=`Gerade geschlossen, ${i===1?'morgen':'am '+T[m.getDay()]} ab ${Z[m.getDay()][0]} Uhr wieder da`}
S.forEach(s=>{s.textContent=x;s.classList.toggle('auf',o)})};tick();setInterval(tick,3e4)})();
