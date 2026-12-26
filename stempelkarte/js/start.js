(()=>{const {FARBEN,ausBranche,karte,packen,entpacken,bildVon,esc,SYMBOLNAMEN}=SK,$=s=>document.querySelector(s);
/* Verkauf noch aus: zurück zur Startseite */
if(!SK_VERKAUF.an){location.replace('./'+location.hash);return}
const k=entpacken(location.hash.slice(1))||ausBranche('cafe');
$('#portal').href=SK_VERKAUF.portal;$('#zurueck').href='./'+location.search+'#'+packen(k);
const w=[['Name',k.n],['Hintergrund',k.f],['Stempelfarbe',k.a],['Anzahl Stempel',String(k.z)],['Prämie',k.p]].filter(x=>x[1]);
$('#werte').innerHTML=w.map(([t,v],i)=>`<button type="button" class="wert" data-w="${i}"><span>${t}</span><b>${v[0]==='#'?`<i style="background:${v}"></i>`:''}${esc(v)}</b></button>`).join('');
let st;const sag=t=>{const m=$('.meldezeile');m.textContent=t;m.classList.add('an');clearTimeout(st);st=setTimeout(()=>m.classList.remove('an'),2200)};
$('#werte').onclick=async e=>{const b=e.target.closest('[data-w]');if(!b)return;const [t,v]=w[b.dataset.w];try{await navigator.clipboard.writeText(v);sag(`${t} kopiert`)}catch{sag(v)}};
const foto=bildVon(k);if(foto){$('#foto').href=foto;$('#foto').download='stempelkarte-foto.webp'}else $('#foto').hidden=true;
/* Symbol als PNG: Kreis in der Stempelfarbe, Zeichen in der lesbaren Farbe */
$('#symbol').onclick=()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=k.a;x.beginPath();x.arc(256,256,256,0,7);x.fill();x.fillStyle=SK.lesbar(k.a);x.translate(106,106);x.scale(300/256,300/256);x.fill(new Path2D(SYMBOLE[k.s]));
  c.toBlob(b=>{const a=document.createElement('a');a.download=`stempel-${k.s}.png`;a.href=URL.createObjectURL(b);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);sag(`${SYMBOLNAMEN[k.s]||'Symbol'} geladen`)},'image/png')};
document.fonts.load('700 20px "Schibsted Grotesk"').catch(()=>{}).then(()=>{$('#karte').innerHTML=karte(k,{voll:3,kurz:true})});
})();
