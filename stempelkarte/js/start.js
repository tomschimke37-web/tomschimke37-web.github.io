(()=>{const {FARBEN,ausBranche,karte,packen,entpacken,holeBilder,bildVon,esc}=SK,$=s=>document.querySelector(s);
/* Verkauf noch aus: zurück zur Startseite */
if(!SK_VERKAUF.an){location.replace('./'+location.hash);return}
const k=entpacken(location.hash.slice(1))||ausBranche('cafe');
try{k.logo=sessionStorage.getItem('sk-logo')||'';const f=sessionStorage.getItem('sk-foto');if(f){k.foto=f;k.m='eigen'}}catch{}
$('#portal').href=SK_VERKAUF.portal;$('#zurueck').href='./'+location.search+'#'+packen(k);
const w=[['Name',k.n],['Hintergrund',k.f],['Stempelfarbe',k.a],['Anzahl Stempel',String(k.z)],['Prämie',k.p]].filter(x=>x[1]);
$('#werte').innerHTML=w.map(([t,v],i)=>`<button type="button" class="wert" data-w="${i}"><span>${t}</span><b>${v[0]==='#'?`<i style="background:${v}"></i>`:''}${esc(v)}</b></button>`).join('');
let st;const sag=t=>{const m=$('.meldezeile');m.textContent=t;m.classList.add('an');clearTimeout(st);st=setTimeout(()=>m.classList.remove('an'),2200)};
$('#werte').onclick=async e=>{const b=e.target.closest('[data-w]');if(!b)return;const [t,v]=w[b.dataset.w];try{await navigator.clipboard.writeText(v);sag(`${t} kopiert`)}catch{sag(v)}};
const laden=(b,name,text)=>{const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(b);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);sag(text)};
/* Zeichen ohne Kreis: den Kreis zeichnet das Konto selbst in der Stempelfarbe */
const zeichen=(s,name)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=SK.lesbar(k.a);x.translate(64,64);x.scale(1.5,1.5);x.fill(new Path2D(SYMBOLE[s]));c.toBlob(b=>laden(b,name,'Bild geladen'),'image/png')};
$('#symbol').onclick=()=>zeichen(k.s,'stempelsymbol.png');
$('#geschenk').onclick=()=>zeichen('geschenk','belohnungssymbol.png');
$('#logo').onclick=async()=>laden(await(await fetch(k.logo)).blob(),'logo.png','Logo geladen');
/* Foto etwas höher als der Stempelblock: 7stamp zeigt ihn je nach Ansicht im Format 2,5 bis 3 zu 1. So fällt nur oben und unten etwas weg, nie der Streifen rechts. Foto abgedunkelt, mit Stempelkumpel am Rand */
const knoepfe=()=>{$('#logo').hidden=!k.logo;$('#foto').hidden=!bildVon(k)};knoepfe();
$('#foto').onclick=async()=>{try{const b=new Image();b.src=bildVon(k);await b.decode();const W=1640,H=684,c=document.createElement('canvas');c.width=W;c.height=H;
  const x=c.getContext('2d'),m=Math.max(W/b.naturalWidth,H/b.naturalHeight),w=b.naturalWidth*m,h=b.naturalHeight*m;
  x.drawImage(b,(W-w)/2,(H-h)/2,w,h);x.fillStyle='rgba(11,11,12,.36)';x.fillRect(0,0,W,H);const B=142,L=496,f=SK.lesbar(k.f);x.fillStyle=k.f;x.fillRect(W-B,0,B,H);
  /* Zeichen und Name so groß, wie die Höhe es hergibt */
  await document.fonts.load('700 60px "Schibsted Grotesk"');x.font='700 100px "Schibsted Grotesk"';
  const px=L/(x.measureText('Stempelkumpel').width/100+1.45),g=px*1.45,l=-L/2;x.font=`700 ${px}px "Schibsted Grotesk"`;
  x.fillStyle=x.strokeStyle=f;x.textBaseline='alphabetic';x.translate(W-B/2,H/2);x.rotate(-Math.PI/2);x.fillText('Stempelkumpel',l+g,px*.35);
  x.translate(l-g*.16,px*.35-px*1.08);x.scale(g/200,g/200);x.fill(new Path2D(SK.ZEICHEN[0]));x.lineWidth=16;x.lineCap='round';x.stroke(new Path2D(SK.ZEICHEN[1]));
  c.toBlob(b=>laden(b,'stempelblock.jpg','Foto geladen'),'image/jpeg',.95)}catch{sag('Das Foto ließ sich nicht laden')}};
document.fonts.load('700 20px "Schibsted Grotesk"').catch(()=>{}).then(()=>{const z=()=>{$('#karte').innerHTML=karte(k,{voll:3,kurz:true})};z();
  if(k.bild){sag('Bilder werden geladen');holeBilder(k).then(ja=>{if(ja){knoepfe();z()}sag(ja?'Eigene Bilder geladen':'Die eigenen Bilder ließen sich nicht laden')})}});
})();
