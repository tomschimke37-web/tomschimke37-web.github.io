(()=>{const $=(s,r=document)=>[...r.querySelectorAll(s)],ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const k=$('.kopf')[0],f=()=>k.classList.toggle('fest',scrollY>8);addEventListener('scroll',f,{passive:true});f();
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});$('.rv,.zweig').forEach(e=>io.observe(e));
// Preis mit Extras
$('.karte').forEach(c=>{const o=$('output',c)[0],g=+c.dataset.preis;let jetzt=g,lauf;
const neu=()=>{const ziel=g+$('input:checked',c).reduce((s,i)=>s+ +i.value,0),von=jetzt,t0=performance.now();cancelAnimationFrame(lauf);
const n=t=>{const p=ruhig?1:Math.min(1,Math.max(0,(t-t0)/380));jetzt=von+(ziel-von)*(1-(1-p)**3);o.textContent=Math.round(jetzt)+' €';if(p<1)lauf=requestAnimationFrame(n)};n(t0)};
$('input',c).forEach(i=>i.addEventListener('change',neu));neu()});
// Uhr und Oeffnungsstand (Zeit in Babenhausen, Feiertage in Hessen)
const s=$('.stand')[0];if(!s)return;const Z=[null,[9,18],[9,18],[9,18],[9,18],[9,18],[9,13]],T=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const frei=d=>{const j=d.getFullYear(),a=j%19,b=j/100|0,c=j%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,m=(a+11*h+22*l)/451|0,q=h+l-7*m+114,o=new Date(j,(q/31|0)-1,q%31+1);
return ['1.1','1.5','3.10','25.12','26.12'].includes(d.getDate()+'.'+(d.getMonth()+1))||[-2,1,39,50,60].includes(Math.round((new Date(j,d.getMonth(),d.getDate())-o)/864e5))};
const tick=()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Berlin'})),h=d.getHours()+d.getMinutes()/60,t=d.getDay(),z=Z[t];
$('#std')[0].setAttribute('transform',`rotate(${h*30} 60 60)`);$('#min')[0].setAttribute('transform',`rotate(${d.getMinutes()*6} 60 60)`);
$('tr[data-t]').forEach(r=>r.classList.toggle('heute',+r.dataset.t===t));
if(frei(d))s.textContent='Heute ist Feiertag. Bitte rufen Sie vorher an.';else if(z&&h>=z[0]&&h<z[1])s.textContent=`Jetzt geöffnet, heute bis ${z[1]} Uhr.`;else if(z&&h<z[0])s.textContent=`Heute ab ${z[0]} Uhr geöffnet.`;
else{const n=new Date(d);let i=0;do{n.setDate(n.getDate()+1);i++}while(!Z[n.getDay()]||frei(n));s.textContent=`Gerade geschlossen. ${i===1?'Morgen':'Am '+T[n.getDay()]} wieder ab 9 Uhr.`}};tick();setInterval(tick,2e4)})();
