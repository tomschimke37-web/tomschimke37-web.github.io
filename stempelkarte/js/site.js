(() => {
const {FARBEN,BRANCHEN,PASSEND,SYMBOLNAMEN,ausBranche,bildVon,kontrast,lesbar,esc,karte,packen,entpacken,holeBilder,konfetti}=SK;
const EMPFAENGER='stempel.kumpel@gmail.com'; // hier landen die Anfragen
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const ic=(n,q=UI_SYMBOLE)=>`<svg viewBox="0 0 256 256" aria-hidden="true"><path d="${q[n]}"/></svg>`;
const basis=location.href.split(/[?#]/)[0].replace(/index\.html$/,'');
addEventListener('scroll',()=>$('.kopf').classList.toggle('fest',scrollY>8),{passive:true});

/* Startkarte: antippen und stempeln */
let k=ausBranche('cafe');
const heldK=ausBranche('doener'); let hv=6;
function held(neu){const b=$('#held');b.innerHTML=karte(heldK,{voll:hv,link:basis});if(neu)$(`[data-i="${hv-1}"]`,b)?.classList.add('neu');}
function heldTipp(){if(hv>=heldK.z){hv=0;held();$('#heldtext').textContent='Tipp auf die Karte';return}hv++;held(true);
  if(hv===heldK.z){konfetti($('#held'),['#d63610','#f7c325','#ffffff','#17171a']);$('#heldtext').textContent='Voll. Der Döner geht aufs Haus'}else $('#heldtext').textContent=heldK.z-hv===1?'Noch ein Stempel':`Noch ${heldK.z-hv} Stempel`;}
$('#held').onclick=heldTipp;

/* Baukasten */
let voll=3, art='produkt';
const radio=(name,wert,inhalt,titel,kl='',stil='')=>`<label class="wahl ${kl}" ${titel?`title="${titel}"`:''}><input type="radio" name="${name}" value="${wert}" ${titel?`aria-label="${titel}"`:''}><span ${stil?`style="${stil}"`:''}>${inhalt}</span></label>`;
$('#w-branche').innerHTML=Object.entries(BRANCHEN).map(([i,b])=>`<option value="${i}">${b[0]}</option>`).join('');
$('#w-farbe').innerHTML=Object.values(FARBEN).map((f,i)=>radio('farbe',i,'',f[0],'farbe',`--x:${f[1]};--y:${f[2]}`)).join('');
const link=()=>basis+'karte.html#'+packen(k);
function zeichne(neu){
  $('#karte').innerHTML=`<button type="button" class="stempelknopf" aria-label="Karte stempeln, ${voll} von ${k.z} Stempeln">${karte(k,{voll,link:link()})}</button>`;
  if(neu)$(`#karte [data-i="${voll-1}"]`)?.classList.add('neu');
  $('#schautext').textContent=voll>=k.z?'Voll. Nochmal tippen für eine neue Karte':'Tipp auf die Karte zum Stempeln';
  $('#zahl').textContent=k.z; meldung(false);
}
function felder(){ // Bedienelemente an die Karte anpassen, Symbole und Foto passend zur Branche
  $('#w-symbol').innerHTML=[...new Set([...PASSEND[k.b],k.s])].map(s=>radio('symbol',s,ic(s,SYMBOLE),SYMBOLNAMEN[s],'sym')).join('');
  const fb=BRANCHEN[k.m]?k.m:k.b;
  $('#w-foto').innerHTML=radio('foto',fb,`<img src="img/s/${fb}.webp" alt="" width="92" height="56">`,'Foto '+BRANCHEN[fb][0])+(k.foto?radio('foto','eigen','Deins','Eigenes Foto'):'')+radio('foto','ohne','Kein Foto');
  $('#w-branche').value=k.b;$('#w-name').value=k.n;$('#w-ziel').value=k.z;
  const setz=(n,v)=>$$(`input[name=${n}]`).forEach(e=>e.checked=e.value===String(v));
  setz('farbe',Object.values(FARBEN).findIndex(f=>f[1]===k.f&&f[2]===k.a));setz('symbol',k.s);setz('foto',k.m);
  const m=k.p.match(/^(\d+)\s?(€|%) (?:auf )?(.*)$/);art=m?(m[2]==='€'?'euro':'prozent'):'produkt';setz('art',art);
  $('#w-praemie').value=m?m[3]:k.p;$('#w-wert').value=m?m[1]:10;artzeigen();$('#logoweg').hidden=!k.logo;
}
function artzeigen(){$('#wertfeld').hidden=art==='produkt';$('#praemientitel').textContent=art==='produkt'?'Was gibt es?':'Worauf gilt der Rabatt?';}
function praemie(){const t=$('#w-praemie').value.trim();if(art==='produkt'){k.p=t;return}const w=Math.min(art==='prozent'?100:999,Math.max(1,parseInt($('#w-wert').value)||1));k.p=`${w} ${art==='euro'?'€':'%'} ${t?'auf '+t.replace(/^auf /,''):'Rabatt'}`;}
function lade(b){const {logo,foto}=k;k=ausBranche(b);k.logo=logo;k.foto=foto;voll=3;felder();zeichne();}
$('#w-branche').onchange=e=>lade(e.target.value);
$('#w-name').oninput=e=>{k.n=e.target.value;zeichne()};
$('#w-ziel').oninput=e=>{k.z=+e.target.value;voll=Math.min(voll,k.z);zeichne()};
$('#w-farbe').onchange=e=>{const f=Object.values(FARBEN)[e.target.value];k.f=f[1];k.a=f[2];zeichne()};
$('#w-symbol').onchange=e=>{k.s=e.target.value;zeichne()};$('#w-foto').onchange=e=>{k.m=e.target.value;zeichne()};
$('#w-art').onchange=e=>{art=e.target.value;const t=$('#w-praemie');t.value=art==='produkt'?BRANCHEN[k.b][5].replace(/^\d+ [€%].*/,'1 Behandlung gratis'):'den nächsten Besuch';artzeigen();praemie();zeichne()};
$('#w-praemie').oninput=$('#w-wert').oninput=()=>{praemie();zeichne()};
$('#karte').onclick=e=>{if(!e.target.closest('button'))return;if(voll>=k.z){voll=k.w;zeichne();return}voll++;zeichne(true);$('#karte button').focus({preventScroll:true});if(voll===k.z)konfetti($('#karte'),[k.f,k.a,'#d63610','#f7c325'])};

/* Logo und Foto bleiben im Browser, sie werden nur verkleinert */
async function einlesen(e,max,typ){const d=e.target.files[0];e.target.value='';if(!d)return'';const u=URL.createObjectURL(d);
  try{const b=new Image();b.src=u;await b.decode();const w=b.naturalWidth||300,h=b.naturalHeight||300,s=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,w*s);c.height=Math.max(1,h*s);const x=c.getContext('2d');if(typ==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(b,0,0,c.width,c.height);return c.toDataURL(typ,.86)}
  catch{sag('Das Bild ließ sich nicht öffnen. Nimm PNG oder JPG.');return''}finally{URL.revokeObjectURL(u)}}
$('#w-logo').onchange=async e=>{const b=await einlesen(e,320,'image/png');if(b){k.logo=b;$('#logoweg').hidden=false;zeichne()}};
$('#w-eigen').onchange=async e=>{const b=await einlesen(e,1640,'image/jpeg');if(b){k.foto=b;k.m='eigen';felder();zeichne()}};
$('#logoweg').onclick=()=>{k.logo='';$('#logoweg').hidden=true;zeichne()};
/* Reiter */
const reiter=$$('.reiter button');
function zeigReiter(i,fokus){reiter.forEach((r,n)=>{const an=n===i;r.setAttribute('aria-selected',an);r.tabIndex=an?0:-1;$('#'+r.getAttribute('aria-controls')).hidden=!an});if(fokus)reiter[i].focus()}
reiter.forEach((r,i)=>{r.onclick=()=>zeigReiter(i);r.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();zeigReiter((i+d+3)%3,true)}}});
$('#neu').onclick=()=>{k.logo='';k.foto='';lade(k.b)};

/* Bild, Link, Anfrage */
let st;function sag(t){const m=$('.meldezeile');m.textContent=t;m.classList.add('an');clearTimeout(st);st=setTimeout(()=>m.classList.remove('an'),2800)}
async function kopiere(t,ok){try{await navigator.clipboard.writeText(t);sag(ok)}catch{const a=document.createElement('textarea');a.value=t;($('dialog[open]')||document.body).append(a);a.select();const j=document.execCommand('copy');a.remove();sag(j?ok:'Kopieren hat nicht geklappt. Markiere den Text von Hand.')}}
const b64=async u=>{const b=await(await fetch(u)).blob();return new Promise(r=>{const l=new FileReader();l.onload=()=>r(l.result);l.readAsDataURL(b)})};
async function kartenbild(){ // Karte als Bild, 960 breit
  const bv=bildVon(k),[g,bild]=await Promise.all([b64('fonts/schibsted.woff2'),bv?b64(bv):'']);
  const stil=`<style>@font-face{font-family:"Schibsted Grotesk";src:url(${g});font-weight:400 900}</style>`;
  const s=karte(k,{voll,link:link(),stil,bild}).replace('<svg ','<svg width="960" height="1224" '),b=new Image();b.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await b.decode();await new Promise(r=>setTimeout(r,150));
  const c=document.createElement('canvas');c.width=960;c.height=1224;c.getContext('2d').drawImage(b,0,0,960,1224);
  return c}
$('#speichern').onclick=async()=>{try{const c=await kartenbild(),a=document.createElement('a');a.download='stempelkarte.png';a.href=URL.createObjectURL(await new Promise(r=>c.toBlob(r,'image/png')));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);sag('Karte als Bild gespeichert')}catch{sag('Das Bild ließ sich nicht speichern.')}};
$('#teilen').onclick=()=>kopiere(link(),k.logo||k.m==='eigen'?'Link kopiert, ohne deine eigenen Bilder':'Link zu deiner Karte kopiert');
const dlg=$('#anfrage');
const farbname=()=>(Object.values(FARBEN).find(f=>f[1]===k.f&&f[2]===k.a)||[`${k.f} mit Stempeln in ${k.a}`])[0];
const eigene=()=>!!(k.logo||k.m==='eigen'), nachreichen='vorhanden, schicke ich dir';
/* bid: Kennung, unter der die eigenen Bilder zum Link abgelegt sind. an: Bilder hängen an der E-Mail */
let bid='';
const anfragelink=mit=>link()+(mit&&eigene()?'&b='+bid:'');
const text=(mit=false)=>`Hallo, ich interessiere mich für eine digitale Stempelkarte.\n\n${$('#a-name').value.trim()?'Name: '+$('#a-name').value.trim()+'\n':''}${$('#a-kontakt').value.trim()?'Erreichbar über: '+$('#a-kontakt').value.trim()+'\n':''}Laden: ${k.n||'noch offen'} (${BRANCHEN[k.b][0]})\nPaket: All-Inclusive, 39,99 € im Monat${SK_VERKAUF.an?'':' plus einmalig 99 € Startgebühr'}\nStempel: ${k.z}\nPrämie: ${k.p||'noch offen'}\nFarben: ${farbname()}\nLogo: ${k.logo?(mit?'im Anhang':nachreichen):'noch keins'}${k.m==='eigen'?'\nEigenes Foto: '+(mit?'im Anhang':nachreichen):''}\n\nMeine Karte: ${anfragelink(mit)}`;
/* Direktversand über Web3Forms. Ohne Schlüssel öffnet sich wie bisher die E-Mail-App. */
const SCHLUESSEL='d961645c-fcd8-49c1-81cf-5272e517f0e8',betreff=()=>'Anfrage Stempelkarte'+(k.n?': '+k.n:'');
const maillink=()=>`mailto:${EMPFAENGER}?subject=${encodeURIComponent(betreff())}&body=${encodeURIComponent(text().replace(/\n/g,'\r\n'))}`;
function mailtext(){$('#anfragetext').textContent=text(!!SK_ANNAHME);$('#mail').href=maillink();$('#kopie').textContent='Text kopieren'}
const fehler=t=>{$('#a-fehler').textContent=t};
['#a-name','#a-kontakt'].forEach(i=>$(i).oninput=()=>{$(i).removeAttribute('aria-invalid');fehler('');mailtext()});
const knopftext=SCHLUESSEL?'Anfrage schicken':'E-Mail öffnen';$('#senden').textContent=knopftext;
if(!SCHLUESSEL)$('#direkt').textContent='Gleich öffnet sich deine E-Mail-App mit dem fertigen Text. Tipp dort nur noch auf Senden. Dein Logo und Foto hängst du einfach an.';
$$('[data-anfrage]').forEach(b=>b.onclick=()=>{bid=[...crypto.getRandomValues(new Uint8Array(16))].map((x,i)=>([4,6,8,10].includes(i)?'-':'')+x.toString(16).padStart(2,'0')).join('');$('#formular').hidden=false;$('#danke').hidden=true;fehler('');mailtext();dlg.showModal();dlg.scrollTop=0});
$('#formular').onsubmit=async e=>{e.preventDefault();
  for(const [i,t] of [['#a-name','Trag bitte deinen Namen ein.'],['#a-kontakt','Trag bitte ein, wie ich dich erreiche.']])if(!$(i).value.trim()){$(i).setAttribute('aria-invalid','true');fehler(t);$(i).focus();return}
  if(!SCHLUESSEL){location.href=maillink();return}
  const b=$('#senden');b.disabled=true;b.textContent='Wird geschickt';fehler('');
  const kontakt=$('#a-kontakt').value.trim(),daten={access_key:SCHLUESSEL,subject:betreff(),from_name:'Stempelkumpel Webseite',message:text(),botcheck:$('#a-falle').checked};
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt))daten.replyto=kontakt;
  const fertig=mit=>{$('#nachreichen').hidden=mit||!eigene();$('#formular').hidden=true;$('#danke').hidden=false;dlg.scrollTop=0;$('#danke h2').focus();b.disabled=false;b.textContent=knopftext};
  /* Zuerst mit Kartenbild, Logo und Foto über den eigenen Empfänger, sonst ohne Bilder über Web3Forms */
  if(SK_ANNAHME)try{
    const vorschau=await kartenbild().then(c=>c.toDataURL('image/jpeg',.85)).catch(()=>'');
    const r=await fetch(SK_ANNAHME,{method:'POST',body:JSON.stringify({id:bid,betreff:betreff(),text:text(true),link:anfragelink(true),kontakt,falle:$('#a-falle').checked,vorschau,logo:k.logo,foto:k.m==='eigen'?k.foto:''}),signal:AbortSignal.timeout(45000)});
    if(!(await r.json()).ok)throw 0;
    fertig(true);return
  }catch{}
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(daten),signal:AbortSignal.timeout(20000)});
    if(!r.ok||!(await r.json()).success)throw 0;
    fertig(false)
  }catch{fehler('Das hat nicht geklappt. Versuch es noch einmal oder schreib mir direkt per E-Mail.')}
  b.disabled=false;b.textContent=knopftext};
$('#fertig').onclick=()=>dlg.close();
/* Selbstkauf: weiter zur Anleitung mit den Angaben der Karte */
$$('[data-start]').forEach(b=>b.onclick=()=>{try{sessionStorage.setItem('sk-logo',k.logo||'');sessionStorage.setItem('sk-foto',k.m==='eigen'?k.foto:'')}catch{}location.href='start.html'+location.search+'#'+packen(k)});
$('#zu').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('#kopie').onclick=()=>kopiere(text(),'Anfrage kopiert').then(()=>{$('#kopie').textContent='Kopiert'});

/* Nachricht auf dem Handy, zeigt den Laden aus dem Baukasten */
function meldung(an=true){const t={geburtstag:['Alles Gute zum Geburtstag!','Bei uns wartet ein kleines Geschenk auf dich.'],erinnerung:['Wir haben dich lange nicht gesehen','Komm vorbei und sammle weiter.'],angebot:['Heute zählt jeder Besuch doppelt','Komm vorbei und hol dir zwei Stempel.']}[$('input[name=anlass]:checked').value];
  const m=$('.meldung');m.innerHTML=`<i style="background:${k.logo?'#fff':k.f}">${k.logo?`<img src="${k.logo}" alt="">`:`<svg viewBox="0 0 256 256" fill="${kontrast(k.f,k.a)>1.7?k.a:lesbar(k.f)}"><path d="${SYMBOLE[k.s]}"/></svg>`}</i><div><b>${esc(k.n||'Dein Laden')}</b>${esc(t[0])}<br>${esc(t[1])}</div>`;
  if(an){m.classList.remove('an');void m.offsetWidth;m.classList.add('an')}}
$('.anlass').onchange=()=>meldung();

$('#laeden').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;lade(b.dataset.b);zeigReiter(0);$('#baukasten').scrollIntoView()};
$('#alle').onclick=()=>{$$('.kachel[hidden]').forEach(e=>e.hidden=false);$('#alle').parentNode.hidden=true;$$('.kachel')[8].focus({preventScroll:true})};
/* Erst zeichnen, wenn die Schrift da ist, sonst stimmen die Textbreiten nicht */
document.fonts.load('700 20px "Schibsted Grotesk"').catch(()=>{}).then(()=>{
  $('#laeden').innerHTML=Object.keys(BRANCHEN).map((b,i)=>`<button type="button" class="kachel" data-b="${b}" ${i>7?'hidden':''}>${karte(ausBranche(b),{kurz:true,voll:[4,6,3,7,5,8,2,6][i%8]})}${BRANCHEN[b][0]}</button>`).join('');
  $$('[data-pass]').forEach((e,i)=>e.innerHTML=karte(ausBranche(e.dataset.pass),{voll:[5,3,7,4][i],link:basis}));
  const h=location.hash.slice(1),von=h.includes('~')&&entpacken(h);if(von){k=von;voll=k.w}
  felder();zeichne();held();if(von){$('#baukasten').scrollIntoView();holeBilder(k).then(ja=>{if(ja&&k===von){felder();zeichne()}})}
  const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!ruhig)setTimeout(()=>{if(hv===6)heldTipp()},1500);
  document.documentElement.dataset.fertig='1';
});
})();
