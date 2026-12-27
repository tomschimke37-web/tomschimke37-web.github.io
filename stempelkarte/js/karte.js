/* Gemeinsame Logik: Branchen, Farben, Karte zeichnen, Karte in einen Link packen */
(() => {
// Kartenfarbe, Stempelfarbe
const FARBEN = {
  schwarz: ['Schwarz und Weiß', '#17171a', '#ffffff'], gold: ['Schwarz und Gold', '#1b1a18', '#e9bd6a'],
  rot: ['Rot und Weiß', '#b3241c', '#ffffff'], gruen: ['Dunkelgrün und Weiß', '#16402f', '#ffffff'],
  blau: ['Nachtblau und Weiß', '#13294b', '#ffffff'], braun: ['Kaffee und Creme', '#3d2419', '#f7e3c6'],
  wein: ['Weinrot und Rosé', '#5a1730', '#f6cdd3'],
  rose: ['Rosé und Weinrot', '#f5dcdc', '#7d1f3b']
};
// id: Branche, Beispielname, Farbe, Symbol, Stempel, Prämie. Foto: img/s/<id>.webp
const BRANCHEN = {
  cafe: ['Café', 'Café Morgenrot', 'braun', 'kaffee', 10, '1 Cappuccino gratis'],
  doener: ['Döner und Imbiss', 'Kebap Eck', 'rot', 'doener', 10, '1 Döner gratis'],
  kosmetik: ['Kosmetikstudio', 'Hautnah Kosmetik', 'rose', 'glanz', 8, '1 Gesichtsmaske gratis'],
  barber: ['Barbershop', 'Bart und Klinge', 'gold', 'schere', 10, '1 Haarschnitt gratis'],
  pizzeria: ['Pizzeria', 'Pizzeria Basilico', 'gruen', 'pizza', 10, '1 Pizza Margherita gratis'],
  nagel: ['Nagelstudio', 'Lack und Liebe', 'wein', 'nagellack', 10, '1 Maniküre gratis'],
  baeckerei: ['Bäckerei', 'Backstube Krümel', 'braun', 'brot', 8, '1 Brot nach Wahl gratis'],
  friseur: ['Friseursalon', 'Salon Haarmonie', 'schwarz', 'foehn', 8, '10 € auf den nächsten Schnitt'],
  restaurant: ['Restaurant', 'Gasthaus Linde', 'gruen', 'besteck', 8, '1 Dessert zum Menü'],
  burger: ['Burgerladen', 'Patty Haus', 'schwarz', 'burger', 10, '1 Burger gratis'],
  eis: ['Eisdiele', 'Eiscafé Dolomiti', 'rose', 'eis', 10, '1 großer Becher gratis'],
  massage: ['Massage und Wellness', 'Ruhepol Massage', 'gruen', 'lotus', 6, '15 Minuten extra'],
  asia: ['Asia-Küche', 'Nudelhaus Lan', 'schwarz', 'schale', 10, '1 Nudelsuppe gratis'],
  konditorei: ['Konditorei', 'Tortenzauber', 'wein', 'torte', 8, '1 Stück Torte gratis'],
  blumen: ['Blumenladen', 'Blumen Tausendschön', 'gruen', 'tulpe', 8, '1 Strauß gratis'],
  hund: ['Hundesalon', 'Pfotenglück', 'blau', 'pfote', 6, '1 Krallenschnitt gratis'],
  auto: ['Autowäsche', 'Glanzwerk', 'blau', 'auto', 6, '1 Außenwäsche gratis'],
  rad: ['Fahrradladen', 'Radwerk Süd', 'blau', 'fahrrad', 6, '1 Sicherheitscheck gratis'],
  fitness: ['Fitness und Yoga', 'Kraftraum Nord', 'schwarz', 'hantel', 12, '1 Kurs für eine Begleitung'],
  bar: ['Bar und Kneipe', 'Zur blauen Stunde', 'gold', 'cocktail', 8, '1 Getränk gratis']
};
// Je Branche drei passende Stempelsymbole
const PASSEND = {
  cafe:['kaffee','torte','herz'], doener:['doener','pepper','besteck'], kosmetik:['glanz','tropfen','lotus'], barber:['schere','foehn','krone'],
  pizzeria:['pizza','pepper','besteck'], nagel:['nagellack','hand','glanz'], baeckerei:['brot','torte','kaffee'], friseur:['foehn','schere','glanz'],
  restaurant:['besteck','fisch','stern'], burger:['burger','besteck','stern'], eis:['eis','torte','herz'], massage:['lotus','hand','tropfen'],
  asia:['schale','fisch','pepper'], konditorei:['torte','kaffee','herz'], blumen:['tulpe','blatt','herz'], hund:['pfote','schere','herz'],
  auto:['auto','tropfen','glanz'], rad:['fahrrad','haken','stern'], fitness:['hantel','lotus','herz'], bar:['cocktail','bier','stern']
};
const SYMBOLNAMEN = {kaffee:'Kaffeetasse',brot:'Brot',doener:'Döner',besteck:'Besteck',burger:'Burger',pizza:'Pizza',schale:'Suppenschale',eis:'Eis',torte:'Torte',fisch:'Fisch',pepper:'Paprika',cocktail:'Cocktail',bier:'Bier',schere:'Schere',foehn:'Föhn',nagellack:'Nagellack',glanz:'Glanz',lotus:'Lotus',tropfen:'Tropfen',hand:'Hand mit Herz',tulpe:'Tulpe',blatt:'Blatt',pfote:'Pfote',auto:'Auto',fahrrad:'Fahrrad',hantel:'Hantel',tasche:'Tasche',herz:'Herz',stern:'Stern',haken:'Haken',krone:'Krone',smiley:'Smiley'};

const ausBranche = b => { const v = BRANCHEN[b] || BRANCHEN.cafe; b = BRANCHEN[b] ? b : 'cafe'; return {b, n:v[1], f:FARBEN[v[2]][1], a:FARBEN[v[2]][2], s:v[3], z:v[4], p:v[5], m:b, r:'kreis', w:0, logo:'', foto:''}; };
const bildVon = k => k.m === 'eigen' ? k.foto : BRANCHEN[k.m] ? `img/s/${k.m}.webp` : '';

/* Farben */
const rgb = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const hell = h => { const [r,g,b] = rgb(h).map(v => (v/=255) <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4); return .2126*r+.7152*g+.0722*b; };
const kontrast = (a,b) => { const x=hell(a), y=hell(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
const lesbar = h => kontrast(h,'#ffffff') >= kontrast(h,'#17171a') ? '#ffffff' : '#17171a';

const misch = (a,b,q) => '#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*q).toString(16).padStart(2,'0')).join('');

/* Text */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let mess;
const breite = (t, px, w=700, f='Schibsted Grotesk') => { mess = mess || document.createElement('canvas').getContext('2d'); mess.font = `${w} ${px}px ${f}, sans-serif`; return mess.measureText(t).width; };
function kuerze(t, px, max, w, f) { if (breite(t,px,w,f) <= max) return t; while (t.length > 1 && breite(t+'…',px,w,f) > max) t = t.slice(0,-1); return t.trim()+'…'; }
// passt Text in eine oder zwei Zeilen ein
function einpassen(t, max, gross, klein) {
  t = t.trim();
  for (let px=gross; px>=klein+3; px--) if (breite(t,px) <= max) return {px, zeilen:[t]};
  for (let px=Math.min(gross,klein+6); px>=klein; px--) {
    const w = t.split(/\s+/); for (let i=w.length-1;i>0;i--) { const a=w.slice(0,i).join(' '), b=w.slice(i).join(' '); if (breite(a,px)<=max && breite(b,px)<=max) return {px, zeilen:[a,b]}; }
  }
  return {px:klein, zeilen:[kuerze(t,klein,max)]};
}

/* Bausteine */
const symbol = (s, x, y, g, farbe, extra='') => `<path transform="translate(${x-g/2} ${y-g/2}) scale(${g/256})" d="${SYMBOLE[s]||SYMBOLE.stern}" fill="${farbe}" ${extra}/>`;
function qrPfad(text, x, y, g, farbe) {
  const q = qrcode(0,'M'); q.addData(text); q.make(); const n=q.getModuleCount(), k=g/n; let d='';
  for (let r=0;r<n;r++) for (let c=0;c<n;c++) if (q.isDark(r,c)) d += `M${(x+c*k).toFixed(2)} ${(y+r*k).toFixed(2)}h${(k+.04).toFixed(2)}v${(k+.04).toFixed(2)}h-${(k+.04).toFixed(2)}z`;
  return `<path d="${d}" fill="${farbe}"/>`;
}
const spaltenFuer = z => ({4:4,5:5,6:3,7:4,8:4,9:5,10:5,11:6,12:6}[z] || 5);

/* Absender: Stempelkumpel-Zeichen mit Name, zentriert um x. Steht im Fotostreifen, weil 7stamp unter dem Code kein Feld dafür hat */
const ZEICHEN=['M100 10a33 33 0 0 1 20 59.300c-5 4-6.5 8.7-4.5 13.700a7 7 0 0 0 6.5 4H138a26 26 0 0 1 26 26v11a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8v-11a26 26 0 0 1 26-26h16a7 7 0 0 0 6.5-4c2-5 .5-9.7-4.5-13.700A33 33 0 0 1 100 10z','M45 153c12 43 98 43 110 0'];
const absender = (x, y, px, farbe) => {
  const b=breite('Stempelkumpel',px,700), g=px*1.45, l=x-(b+g)/2;
  return `<g fill="${farbe}"><g transform="translate(${l-g*.16} ${y-px*1.08}) scale(${g/200})"><path d="${ZEICHEN[0]}"/><path d="${ZEICHEN[1]}" fill="none" stroke="${farbe}" stroke-width="16" stroke-linecap="round"/></g><text x="${l+g}" y="${y}" font-size="${px}" font-weight="700" letter-spacing="-.1">Stempelkumpel</text></g>`;
};

/* Karte als SVG, aufgebaut wie ein echter Wallet-Pass. kurz: ohne Code. voll: Anzahl Stempel */
let nr = 0;
function karte(k, {kurz=false, voll=3, link='', stil='', bild=bildVon(k)}={}) {
  const id='k'+(++nr), W=320, H=kurz?252:408, t=lesbar(k.f), aufA=lesbar(k.a), v=Math.min(voll,k.z);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`Stempelkarte ${k.n}, ${v} von ${k.z} Stempeln, Prämie: ${k.p}`)}" font-family="Schibsted Grotesk, sans-serif">${stil}<defs><clipPath id="${id}c"><rect width="${W}" height="${H}" rx="16"/></clipPath><clipPath id="${id}l"><circle cx="35" cy="33" r="19"/></clipPath></defs><g clip-path="url(#${id}c)"><rect width="${W}" height="${H}" fill="${k.f}"/>`;
  // Kopf
  s += k.logo ? `<circle cx="35" cy="33" r="19" fill="#fff"/><image href="${esc(k.logo)}" x="20" y="18" width="30" height="30" preserveAspectRatio="xMidYMid meet" clip-path="url(#${id}l)"/>` : `<circle cx="35" cy="33" r="19" fill="${k.a}"/>`+symbol(k.s,35,33,22,aufA);
  const zahl=`${v}/${k.z}`, zb=Math.max(46,breite(zahl,19,600)), nam=einpassen(k.n||'Dein Laden',W-66-zb-28,18,13);
  nam.zeilen.forEach((z,i)=> s+=`<text x="66" y="${33+nam.px*.35+(nam.zeilen.length>1?(i-.5)*nam.px*1.12:0)}" font-size="${nam.px}" font-weight="700" letter-spacing="-.2" fill="${t}">${esc(z)}</text>`);
  s += `<text x="304" y="26" text-anchor="end" font-size="11" font-weight="600" fill="${t}" opacity=".8">Stempel</text><text x="304" y="47" text-anchor="end" font-size="19" font-weight="600" fill="${t}">${zahl}</text>`;
  // Fotostreifen
  const leer=misch(k.f,t,.24), rand=misch(k.f,t,.5), matt=misch(k.f,t,.62);
  s += bild ? `<svg x="0" y="66" width="320" height="110"><image href="${esc(bild)}" width="320" height="110" preserveAspectRatio="xMidYMid slice"/></svg><rect y="66" width="320" height="110" fill="#0b0b0c" opacity=".36"/>` : `<rect y="66" width="320" height="110" fill="${t}" opacity=".07"/>`;
  const sp=spaltenFuer(k.z), rh=Math.ceil(k.z/sp), gy=50, dx=sp>5?46:54, R=sp>5?19.5:21, top=121-gy*rh/2;
  for (let i=0;i<k.z;i++) {
    const rz=Math.floor(i/sp), inR=Math.min(sp,k.z-rz*sp), x=146+((i%sp)-(inR-1)/2)*dx, y=top+(rz+.5)*gy, an=i<v, letzt=i===k.z-1;
    s += an ? `<g data-i="${i}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${R}" fill="${k.a}"/>${symbol(k.s,x,y,R*1.2,aufA)}</g>`
            : `<g data-i="${i}"><circle cx="${x}" cy="${y}" r="${R-.75}" fill="${leer}" stroke="${rand}" stroke-width="1.5"/>${symbol(letzt?'geschenk':k.s,x,y,R*(letzt?1.05:1.2),letzt?t:matt)}</g>`;
  }
  s += `<rect x="292" y="66" width="28" height="110" fill="${k.f}"/><g transform="rotate(-90 306 121)">${absender(306,125.1,11.8,t)}</g>`;
  // Prämie
  const pr=einpassen(k.p||'Deine Prämie',288,20,14);
  s += `<text x="16" y="203" font-size="12" font-weight="600" fill="${t}" opacity=".8">${v>=k.z?'Karte voll. Deine Prämie':`Prämie bei ${k.z} Stempeln`}</text>`;
  pr.zeilen.forEach((z,i)=> s+=`<text x="16" y="${227+i*pr.px*1.1}" font-size="${pr.px}" font-weight="700" letter-spacing="-.2" fill="${t}">${esc(z)}</text>`);
  if (!kurz) s += `<rect x="98" y="262" width="124" height="124" rx="10" fill="#fff"/>` + (link ? qrPfad(link,108,272,104,'#17171a') : '');
  return s + (k.f.toLowerCase()==='#ffffff'?`<rect x=".5" y=".5" width="${W-1}" height="${H-1}" rx="15.5" fill="none" stroke="#dcdce0"/>`:'') + '</g></svg>';
}

/* Karte <-> Link. Das Logo bleibt außen vor, es wäre zu groß */
const FELD=['b','n','f','a','s','z','p','m','r','w'];
const packen = k => FELD.map(f => encodeURIComponent(String(f==='m'&&k.m==='eigen'?'ohne':k[f]).replace('#',''))).join('~');
function entpacken(h) {
  const bild=/&b=([0-9a-f-]{36})$/.exec(h); if (bild) { h=h.slice(0,bild.index); const k=entpacken(h); if (k) k.bild=bild[1]; return k; }
  const v=h.split('~').map(x=>{try{return decodeURIComponent(x)}catch{return ''}}); if (v.length!==FELD.length) return null;
  const k={logo:'',foto:''}; FELD.forEach((f,i)=>k[f]=v[i]); if (!/^[0-9a-f]{6}$/i.test(k.f)||!/^[0-9a-f]{6}$/i.test(k.a)) return null;
  k.f='#'+k.f; k.a='#'+k.a; k.z=Math.min(12,Math.max(4,+k.z||10)); k.w=0; k.r='kreis'; k.n=k.n.slice(0,32); k.p=k.p.slice(0,44);
  if (!BRANCHEN[k.b]) k.b='cafe'; if (!SYMBOLE[k.s]) k.s='stern'; if (!BRANCHEN[k.m]) k.m='ohne'; return k;
}

/* Eigene Bilder einer abgeschickten Anfrage nachladen, der Link enthält dafür nur eine Kennung */
async function holeBilder(k) {
  if (!k.bild||!window.SK_ANNAHME) return false;
  try { const d=await (await fetch(`${SK_ANNAHME}?b=${k.bild}`,{signal:AbortSignal.timeout(20000)})).json(), ok=u=>/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(u||'')?u:'';
    k.logo=ok(d.logo); if (ok(d.foto)) { k.foto=d.foto; k.m='eigen'; } return !!(k.logo||k.foto); } catch { return false; }
}

/* Konfetti in den Farben der Karte */
function konfetti(el, farben) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r=el.getBoundingClientRect();
  for (let i=0;i<46;i++) {
    const s=document.createElement('i'); s.className='konfetti'; s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height*.42}px;background:${farben[i%farben.length]};border-radius:${i%3?2:9}px`;
    document.body.append(s); const w=Math.random()*Math.PI*2, d=90+Math.random()*190;
    s.animate([{transform:'translate(-50%,-50%) scale(.6)'},{transform:`translate(${Math.cos(w)*d}px,${Math.sin(w)*d-90}px) rotate(${Math.random()*500}deg)`,offset:.45,easing:'ease-in'},{transform:`translate(${Math.cos(w)*d*1.25}px,${Math.sin(w)*d+300}px) rotate(${Math.random()*900}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.23,1,.32,1)'}).onfinish=()=>s.remove();
  }
}
SYMBOLE.geschenk = UI_SYMBOLE.geschenk;
window.SK={ZEICHEN,FARBEN,BRANCHEN,PASSEND,SYMBOLNAMEN,ausBranche,bildVon,kontrast,lesbar,esc,karte,packen,entpacken,holeBilder,konfetti};
})();
