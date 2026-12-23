(() => {
const {NAMEN,FARBEN,BRANCHEN,SYMBOLNAMEN,FORMEN,MUSTER,ausBranche,kontrast,lesbar,esc,karte,aufsteller,packen,entpacken,konfetti}=SK;
/* Empfänger der Anfragen. Leer = Anfrage wird nur kopiert.
   whatsapp: Nummer mit Landesvorwahl ohne Plus, zum Beispiel 49... */
const KONTAKT={whatsapp:''};
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const ic=(n,q=UI_SYMBOLE)=>`<svg viewBox="0 0 256 256" aria-hidden="true"><path d="${q[n]}"/></svg>`;
const basis=location.href.split(/[?#]/)[0].replace(/index\.html$/,'');
$$('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',ic(e.dataset.ic)));

/* Namen ausprobieren (nur im Entwurf) */
const start=new URLSearchParams(location.search).get('name'); let marke=NAMEN.includes(start)?start:NAMEN[0];
function setzeMarke(n){marke=n;$$('[data-marke]').forEach(e=>e.textContent=n);document.title=`${n}: digitale Stempelkarten für lokale Betriebe`;}
$('#namen').innerHTML='<legend class="weg">Name der Webseite</legend>'+NAMEN.map(n=>`<label><input class="weg" type="radio" name="marke" value="${n}" ${n===marke?'checked':''}><span>${n}</span></label>`).join('');
$('#namen').onchange=e=>{setzeMarke(e.target.value);history.replaceState(null,'','?name='+encodeURIComponent(marke)+location.hash)};setzeMarke(marke);

/* Laufband und Ladenkarten */
const bandteil=Object.values(BRANCHEN).map(b=>`<span>${ic(b[3],SYMBOLE)}${b[0]}</span>`).join('');
$('.band').innerHTML=`<div>${bandteil}</div><div aria-hidden="true">${bandteil}</div>`;

/* Startkarte: antippen und stempeln */
let k=ausBranche('nagel');
const heldK=ausBranche('nagel'); let hv=0;
function held(neu){const b=$('#held');b.innerHTML=karte(heldK,{voll:hv,link:basis});if(neu)$(`[data-i="${hv-1}"]`,b)?.classList.add('neu');}
function heldTipp(){if(hv>=heldK.z){hv=0;held();$('#heldtext').textContent='Tipp auf die Karte und mach sie voll';return}hv++;held(true);
  if(hv===heldK.z){konfetti($('#held'),['#f9b83c','#e8735d','#17605f','#fff5e6']);$('#heldtext').textContent='Voll! Die Maniküre geht aufs Haus'}else $('#heldtext').textContent=heldK.z-hv===1?'Nur noch ein Stempel':`Noch ${heldK.z-hv} Stempel bis zur Prämie`;}
$('#held').onclick=heldTipp;

/* Baukasten */
let ansicht='wallet', voll=3, art='produkt';
const radio=(name,wert,inhalt,titel,kl='',stil='')=>`<label class="wahl ${kl}" ${titel?`title="${titel}"`:''}><input type="radio" name="${name}" value="${wert}" ${titel?`aria-label="${titel}"`:''}><span ${stil?`style="${stil}"`:''}>${inhalt}</span></label>`;
$('#w-branche').innerHTML=Object.entries(BRANCHEN).map(([i,b])=>`<option value="${i}">${b[0]}</option>`).join('');
$('#w-farbe').innerHTML=Object.values(FARBEN).map((f,i)=>radio('farbe',i,'',f[0],'farbe',`--x:${f[1]};--y:${f[2]}`)).join('');
$('#w-symbol').innerHTML=Object.keys(SYMBOLNAMEN).map(s=>radio('symbol',s,ic(s,SYMBOLE),SYMBOLNAMEN[s],'sym')).join('');
$('#w-form').innerHTML=Object.entries(FORMEN).map(([i,n])=>radio('form',i,n)).join('');
$('#w-muster').innerHTML=Object.entries(MUSTER).map(([i,n])=>radio('muster',i,n)).join('');
const link=()=>basis+'karte.html#'+packen(k);
function zeichne(neu){
  $('#karte').innerHTML=ansicht==='wallet'?`<button type="button" aria-label="Karte stempeln, ${voll} von ${k.z} Stempeln">${karte(k,{voll,link:link()})}</button>`:aufsteller(k,link());
  if(neu)$(`#karte [data-i="${voll-1}"]`)?.classList.add('neu');
  $('#schautext').textContent=ansicht==='wallet'?(voll>=k.z?'Voll! Nochmal tippen für eine neue Karte':'Antippen zum Stempeln'):'Scan den Code und sieh dir die Karte am Handy an';
  $('#zahl').textContent=k.z; $('#kontrast').hidden=kontrast(k.f,k.a)>=1.7; meldung(false);
}
function felder(){ // Bedienelemente an die Karte anpassen
  $('#w-branche').value=k.b;$('#w-name').value=k.n;$('#w-ziel').value=k.z;$('#w-f').value=k.f;$('#w-a').value=k.a;$('#w-start').value=k.w;
  const setz=(n,v)=>$$(`input[name=${n}]`).forEach(e=>e.checked=e.value===String(v));
  setz('farbe',Object.values(FARBEN).findIndex(f=>f[1]===k.f&&f[2]===k.a));setz('symbol',k.s);setz('form',k.r);setz('muster',k.m);
  const m=k.p.match(/^(\d+)\s?(€|%) (?:auf )?(.*)$/);art=m?(m[2]==='€'?'euro':'prozent'):'produkt';setz('art',art);
  $('#w-praemie').value=m?m[3]:k.p;$('#w-wert').value=m?m[1]:10;artzeigen();$('#logoweg').hidden=!k.logo;
}
function artzeigen(){$('#wertfeld').hidden=art==='produkt';$('#praemientitel').textContent=art==='produkt'?'Was gibt es?':'Worauf gilt der Rabatt?';}
function praemie(){const t=$('#w-praemie').value.trim();if(art==='produkt'){k.p=t;return}const w=Math.min(art==='prozent'?100:999,Math.max(1,parseInt($('#w-wert').value)||1));k.p=`${w} ${art==='euro'?'€':'%'} ${t?'auf '+t.replace(/^auf /,''):'Rabatt'}`;}
function lade(b){const logo=k.logo;k=ausBranche(b);k.logo=logo;voll=3;felder();zeichne();}
$('#w-branche').onchange=e=>lade(e.target.value);
$('#w-name').oninput=e=>{k.n=e.target.value;zeichne()};
$('#w-ziel').oninput=e=>{k.z=+e.target.value;voll=Math.min(voll,k.z);zeichne()};
$('#w-start').onchange=e=>{k.w=+e.target.value;voll=k.w;zeichne()};
$('#w-farbe').onchange=e=>{const f=Object.values(FARBEN)[e.target.value];k.f=f[1];k.a=f[2];$('#w-f').value=k.f;$('#w-a').value=k.a;zeichne()};
['f','a'].forEach(x=>$('#w-'+x).oninput=e=>{k[x]=e.target.value;$$('input[name=farbe]').forEach(r=>r.checked=false);zeichne()});
$('#w-symbol').onchange=e=>{k.s=e.target.value;zeichne()};$('#w-form').onchange=e=>{k.r=e.target.value;zeichne()};$('#w-muster').onchange=e=>{k.m=e.target.value;zeichne()};
$('#w-art').onchange=e=>{art=e.target.value;const t=$('#w-praemie');t.value=art==='produkt'?BRANCHEN[k.b][5].replace(/^\d+ [€%].*/,'1 Behandlung gratis'):'den nächsten Besuch';artzeigen();praemie();zeichne()};
$('#w-praemie').oninput=$('#w-wert').oninput=()=>{praemie();zeichne()};
$('.ansicht').onchange=e=>{ansicht=e.target.value;zeichne()};
$('#karte').onclick=e=>{if(!e.target.closest('button'))return;if(voll>=k.z){voll=k.w;zeichne();return}voll++;zeichne(true);$('#karte button').focus({preventScroll:true});if(voll===k.z)konfetti($('#karte'),[k.f,k.a,'#f9b83c','#e8735d'])};

/* Logo bleibt im Browser, wird verkleinert */
$('#w-logo').onchange=async e=>{const d=e.target.files[0];e.target.value='';if(!d)return;const u=URL.createObjectURL(d);
  try{const b=new Image();b.src=u;await b.decode();const w=b.naturalWidth||300,h=b.naturalHeight||300,s=Math.min(1,320/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,w*s);c.height=Math.max(1,h*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);k.logo=c.toDataURL('image/png');$('#logoweg').hidden=false;zeichne()}
  catch{sag('Das Bild ließ sich nicht öffnen. Nimm PNG, JPG oder SVG.')}finally{URL.revokeObjectURL(u)}};
$('#logoweg').onclick=()=>{k.logo='';$('#logoweg').hidden=true;zeichne()};
const zufall=a=>a[Math.floor(Math.random()*a.length)];
$('#zufall').onclick=()=>{const f=zufall(Object.values(FARBEN).filter(f=>f[1]!==k.f));k.f=f[1];k.a=f[2];k.m=zufall(Object.keys(MUSTER));k.r=zufall(Object.keys(FORMEN));felder();zeichne()};
$('#neu').onclick=()=>{k.logo='';lade(k.b)};

/* Bild, Link, Anfrage */
let st;function sag(t){const m=$('.meldezeile');m.textContent=t;m.classList.add('an');clearTimeout(st);st=setTimeout(()=>m.classList.remove('an'),2800)}
async function kopiere(t,ok){try{await navigator.clipboard.writeText(t);sag(ok)}catch{const a=document.createElement('textarea');a.value=t;($('dialog[open]')||document.body).append(a);a.select();const j=document.execCommand('copy');a.remove();sag(j?ok:'Kopieren hat nicht geklappt. Markiere den Text von Hand.')}}
const b64=async u=>{const b=await(await fetch(u)).blob();return new Promise(r=>{const l=new FileReader();l.onload=()=>r(l.result);l.readAsDataURL(b)})};
$('#speichern').onclick=async()=>{try{
  const [g,i]=await Promise.all([b64('fonts/gabarito.woff2'),b64('fonts/instrument.woff2')]);
  const fett=`<style>@font-face{font-family:Gabarito;src:url(${g});font-weight:400 900}@font-face{font-family:"Instrument Sans";src:url(${i});font-weight:400 700}</style>`;
  const s=karte(k,{voll,link:link(),fett}).replace('<svg ','<svg width="960" height="1452" '),b=new Image();b.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await b.decode();await new Promise(r=>setTimeout(r,120));
  const c=document.createElement('canvas');c.width=960;c.height=1452;c.getContext('2d').drawImage(b,0,0,960,1452);
  const a=document.createElement('a');a.download='stempelkarte.png';a.href=URL.createObjectURL(await new Promise(r=>c.toBlob(r,'image/png')));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);sag('Karte als Bild gespeichert')}catch{sag('Das Bild ließ sich nicht speichern.')}};
$('#teilen').onclick=()=>kopiere(link(),k.logo?'Link kopiert. Dein Logo ist darin nicht enthalten':'Link zu deiner Karte kopiert');
const dlg=$('#anfrage');
const farbname=()=>(Object.values(FARBEN).find(f=>f[1]===k.f&&f[2]===k.a)||[`${k.f} mit Stempeln in ${k.a}`])[0];
const text=()=>`Hallo, ich möchte eine digitale Stempelkarte.\n\nLaden: ${k.n||'noch offen'} (${BRANCHEN[k.b][0]})\nPaket: ${$('input[name=paket]:checked').value}\nStempel: ${k.z}, davon ${k.w} geschenkt\nPrämie: ${k.p||'noch offen'}\nFarben: ${farbname()}\nLogo: ${k.logo?'schicke ich mit':'noch keins'}\n\nMeine Karte: ${link()}`;
const zeigText=()=>$('#anfragetext').textContent=text();
function oeffne(p){if(p)$$('input[name=paket]').forEach(e=>e.checked=e.value===p);zeigText();dlg.showModal()}
$$('[data-anfrage]').forEach(b=>b.onclick=()=>oeffne(b.dataset.anfrage));$('#w-paket').onchange=zeigText;
$('#zu').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#senden').textContent=KONTAKT.whatsapp?'Per WhatsApp anfragen':'Anfrage kopieren';$('#ohne').hidden=!!KONTAKT.whatsapp;
$('#senden').onclick=()=>KONTAKT.whatsapp?open(`https://wa.me/${KONTAKT.whatsapp}?text=${encodeURIComponent(text())}`,'_blank','noopener'):kopiere(text(),'Anfrage kopiert').then(()=>{$('#senden').textContent='Kopiert'});
dlg.onclose=()=>{if(!KONTAKT.whatsapp)$('#senden').textContent='Anfrage kopieren'};

/* Nachricht auf dem Handy, zeigt den Laden aus dem Baukasten */
function meldung(an=true){const t={geburtstag:['Alles Gute zum Geburtstag!','Bei uns wartet ein kleines Geschenk auf dich.'],erinnerung:['Wir haben dich lange nicht gesehen',`Dir fehlen noch ${Math.max(1,k.z-3)} Stempel: ${k.p||'deine Prämie'}.`],angebot:['Heute zählt jeder Besuch doppelt','Komm vorbei und hol dir zwei Stempel.']}[$('input[name=anlass]:checked').value];
  const m=$('.meldung');m.innerHTML=`<i style="background:${k.logo?'#fff':k.f}">${k.logo?`<img src="${k.logo}" alt="">`:`<svg viewBox="0 0 256 256" fill="${kontrast(k.f,k.a)>1.7?k.a:lesbar(k.f)}"><path d="${SYMBOLE[k.s]}"/></svg>`}</i><div><b>${esc(k.n||'Dein Laden')}</b>${esc(t[0])}<br>${esc(t[1])}</div>`;
  if(an){m.classList.remove('an');void m.offsetWidth;m.classList.add('an')}}
$('.anlass').onchange=()=>meldung();

$('#laeden').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;lade(b.dataset.b);$('#baukasten').scrollIntoView();$('#w-name').focus({preventScroll:true})};
/* Erst zeichnen, wenn die Schrift da ist, sonst stimmen die Textbreiten nicht */
Promise.all(['700 20px Gabarito','600 14px "Instrument Sans"'].map(f=>document.fonts.load(f))).catch(()=>{}).then(()=>{
  $('#laeden').innerHTML=Object.keys(BRANCHEN).map((b,i)=>`<button type="button" class="ladenkarte" data-b="${b}">${karte(ausBranche(b),{art:'quer',voll:[4,3,6,5,7,2][i%6]})}${BRANCHEN[b][0]}</button>`).join('');
  const h=location.hash.slice(1),von=h.includes('~')&&entpacken(h);if(von){k=von;voll=k.w}
  felder();zeichne();held();if(von)$('#baukasten').scrollIntoView();
  const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;if(ruhig){hv=3;held()}else [900,1350,1800].forEach(t=>setTimeout(()=>{if(hv<3){hv++;held(true)}},t));
  document.documentElement.dataset.fertig='1';
});
})();
