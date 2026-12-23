/* Gemeinsame Logik: Branchen, Farben, Karte zeichnen, Karte in einen Link packen */
(() => {
const NAMEN = ['Stempelkumpel', 'Komm gern wieder', 'Vollkarte', 'Stempelmio', 'Stempelfink'];

// Kartenfarbe, Stempelfarbe
const FARBEN = {
  pflaume: ['Pflaume und Senf', '#43163c', '#f9b83c'], creme: ['Creme und Koralle', '#fdeeda', '#d9553f'],
  petrol: ['Petrol und Creme', '#14595a', '#fbe3b8'], koralle: ['Koralle und Pflaume', '#ef8a74', '#43163c'],
  nacht: ['Nachtblau und Himmel', '#17264d', '#9fd0f5'], wald: ['Tannengrün und Butter', '#1f4631', '#f3d679'],
  rose: ['Rosé und Beere', '#f8d9dc', '#9c2348'], schoko: ['Schokolade und Aprikose', '#4a2a1c', '#f5a968'],
  minze: ['Minze und Tanne', '#cdeadd', '#1d5a47'], rot: ['Tomate und Creme', '#b52a22', '#ffe9c4'],
  schwarz: ['Schwarz und Weiß', '#1c1b1f', '#ffffff'], sonne: ['Sonne und Schwarz', '#fbc531', '#221c12']
};
// id: Name der Branche, Beispielname, Farbe, Symbol, Stempel, Prämie, Muster, Stempelform
const BRANCHEN = {
  cafe: ['Café', 'Café Morgenrot', 'schoko', 'kaffee', 10, '1 Cappuccino gratis', 'bogen', 'kreis'],
  baeckerei: ['Bäckerei', 'Backstube Krümel', 'creme', 'brot', 8, '1 Brot nach Wahl gratis', 'karo', 'kreis'],
  doener: ['Döner und Imbiss', 'Kebap Eck', 'rot', 'doener', 10, '1 Döner gratis', 'streifen', 'kreis'],
  restaurant: ['Restaurant', 'Gasthaus Linde', 'wald', 'besteck', 8, '1 Dessert zum Menü', 'keins', 'kreis'],
  pizzeria: ['Pizzeria', 'Pizzeria Basilico', 'petrol', 'pizza', 10, '1 Pizza Margherita gratis', 'karo', 'kreis'],
  burger: ['Burgerladen', 'Patty Haus', 'sonne', 'burger', 10, '1 Burger gratis', 'streifen', 'blume'],
  asia: ['Asia-Küche', 'Nudelhaus Lan', 'nacht', 'schale', 10, '1 Nudelsuppe gratis', 'bogen', 'kreis'],
  konditorei: ['Konditorei', 'Tortenzauber', 'rose', 'torte', 8, '1 Stück Torte gratis', 'karo', 'blume'],
  eis: ['Eisdiele', 'Eiscafé Dolomiti', 'minze', 'eis', 10, '1 großer Becher gratis', 'punkte', 'blume'],
  friseur: ['Friseursalon', 'Salon Haarmonie', 'rose', 'foehn', 8, '10 € auf den nächsten Schnitt', 'bogen', 'kreis'],
  barber: ['Barbershop', 'Bart und Klinge', 'schwarz', 'schere', 10, '1 Haarschnitt gratis', 'streifen', 'ecke'],
  nagel: ['Nagelstudio', 'Lack und Liebe', 'pflaume', 'nagellack', 10, '1 Maniküre gratis', 'punkte', 'blume'],
  kosmetik: ['Kosmetikstudio', 'Hautnah Kosmetik', 'creme', 'glanz', 8, '1 Gesichtsmaske gratis', 'bogen', 'blume'],
  massage: ['Massage und Wellness', 'Ruhepol Massage', 'minze', 'lotus', 6, '15 Minuten extra', 'bogen', 'kreis'],
  blumen: ['Blumenladen', 'Blumen Tausendschön', 'koralle', 'tulpe', 8, '1 Strauß gratis', 'punkte', 'blume'],
  hund: ['Hundesalon', 'Pfotenglück', 'petrol', 'pfote', 6, '1 Krallenschnitt gratis', 'punkte', 'kreis'],
  auto: ['Autowäsche', 'Glanzwerk Autowäsche', 'nacht', 'auto', 6, '1 Außenwäsche gratis', 'streifen', 'ecke'],
  rad: ['Fahrradladen', 'Radwerk Süd', 'sonne', 'fahrrad', 6, '1 Sicherheitscheck gratis', 'streifen', 'kreis'],
  fitness: ['Fitness und Yoga', 'Kraftraum Nord', 'schwarz', 'hantel', 12, '1 Kurs für eine Begleitung', 'karo', 'ecke'],
  bar: ['Bar und Kneipe', 'Zur blauen Stunde', 'nacht', 'cocktail', 8, '1 Getränk gratis', 'punkte', 'kreis']
};
const SYMBOLNAMEN = {kaffee:'Kaffeetasse',brot:'Brot',doener:'Döner',besteck:'Besteck',burger:'Burger',pizza:'Pizza',schale:'Suppenschale',eis:'Eis',torte:'Torte',fisch:'Fisch',pepper:'Paprika',cocktail:'Cocktail',bier:'Bier',schere:'Schere',foehn:'Föhn',nagellack:'Nagellack',glanz:'Glanz',lotus:'Lotus',tropfen:'Tropfen',hand:'Hand mit Herz',tulpe:'Tulpe',blatt:'Blatt',pfote:'Pfote',auto:'Auto',fahrrad:'Fahrrad',hantel:'Hantel',tasche:'Tasche',herz:'Herz',stern:'Stern',haken:'Haken',krone:'Krone',smiley:'Smiley'};
const FORMEN = {kreis:'Rund', blume:'Blume', ecke:'Eckig', siegel:'Siegel'};
const MUSTER = {keins:'Ohne', punkte:'Punkte', streifen:'Streifen', karo:'Karo', bogen:'Bögen'};

const ausBranche = b => { const v = BRANCHEN[b] || BRANCHEN.nagel; return {b, n:v[1], f:FARBEN[v[2]][1], a:FARBEN[v[2]][2], s:v[3], z:v[4], p:v[5], m:v[6], r:v[7], w:0, logo:''}; };

/* Farben */
const rgb = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const hell = h => { const [r,g,b] = rgb(h).map(v => (v/=255) <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4); return .2126*r+.7152*g+.0722*b; };
const kontrast = (a,b) => { const x=hell(a), y=hell(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); };
const lesbar = h => kontrast(h,'#ffffff') >= kontrast(h,'#24101f') ? '#ffffff' : '#24101f';

/* Text */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let mess;
const breite = (t, px, w=700, f='Gabarito') => { mess = mess || document.createElement('canvas').getContext('2d'); mess.font = `${w} ${px}px ${f}, sans-serif`; return mess.measureText(t).width; };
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
function form(r, x, y, R, attr) {
  if (r === 'ecke') return `<rect x="${x-R*.94}" y="${y-R*.94}" width="${R*1.88}" height="${R*1.88}" rx="${R*.46}" ${attr}/>`;
  if (r === 'kreis') return `<circle cx="${x}" cy="${y}" r="${R}" ${attr}/>`;
  const n = r === 'blume' ? 8 : 16, tief = r === 'blume' ? .1 : .07, pkt = [];
  for (let i=0;i<=96;i++) { const w=i/96*Math.PI*2, q=R*(1-tief+tief*Math.cos(n*w)); pkt.push(`${(x+q*Math.cos(w)).toFixed(2)} ${(y+q*Math.sin(w)).toFixed(2)}`); }
  return `<path d="M${pkt.join('L')}Z" ${attr}/>`;
}
const symbol = (s, x, y, g, farbe, extra='') => `<path transform="translate(${x-g/2} ${y-g/2}) scale(${g/256})" d="${SYMBOLE[s]||SYMBOLE.stern}" fill="${farbe}" ${extra}/>`;
function muster(m, id, farbe) {
  const k = {punkte:[22,`<circle cx="5" cy="5" r="2.6"/><circle cx="16" cy="16" r="2.6"/>`], streifen:[26,`<path d="M0 26L26 0h-13L0 13zM26 26V13L13 26z"/>`], karo:[36,`<path d="M0 0h18v18H0zM18 18h18v18H18z"/>`], bogen:[44,`<g fill="none" stroke="${farbe}" stroke-width="2.4"><circle cx="22" cy="44" r="20"/><circle cx="22" cy="44" r="11"/><circle cx="0" cy="22" r="20"/><circle cx="0" cy="22" r="11"/><circle cx="44" cy="22" r="20"/><circle cx="44" cy="22" r="11"/></g>`]}[m];
  return k ? `<pattern id="${id}" width="${k[0]}" height="${k[0]}" patternUnits="userSpaceOnUse" fill="${farbe}">${k[1]}</pattern>` : '';
}
function qrPfad(text, x, y, g, farbe) {
  const q = qrcode(0,'M'); q.addData(text); q.make(); const n=q.getModuleCount(), k=g/n; let d='';
  for (let r=0;r<n;r++) for (let c=0;c<n;c++) if (q.isDark(r,c)) d += `M${(x+c*k).toFixed(2)} ${(y+r*k).toFixed(2)}h${(k+.04).toFixed(2)}v${(k+.04).toFixed(2)}h-${(k+.04).toFixed(2)}z`;
  return `<path d="${d}" fill="${farbe}"/>`;
}
const spaltenFuer = z => ({4:4,5:5,6:3,7:4,8:4,9:5,10:5,11:4,12:4}[z] || 5);

/* Karte als SVG. art: hoch (Wallet) oder quer (Vorschau). voll: Anzahl Stempel */
let nr = 0;
function karte(k, {art='hoch', voll=3, link='', marke='', fett=''}={}) {
  const id='m'+(++nr), hoch=art==='hoch', W=hoch?320:340, H=hoch?484:214, t=lesbar(k.f), aufA=lesbar(k.a), v=Math.min(voll,k.z);
  const zart = t==='#ffffff' ? .13 : .1;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`Stempelkarte ${k.n}, ${v} von ${k.z} Stempeln, Prämie: ${k.p}`)}" font-family="Gabarito, sans-serif">${fett}<defs><clipPath id="${id}c"><rect width="${W}" height="${H}" rx="22"/></clipPath>${muster(k.m,id,t)}</defs><g clip-path="url(#${id}c)"><rect width="${W}" height="${H}" fill="${k.f}"/>`;
  if (k.m!=='keins') s += `<rect width="${W}" height="${hoch?84:H}" fill="url(#${id})" opacity="${hoch?zart:zart*.7}"/>`;
  const L = hoch?52:42, lx=20, ly=hoch?18:16;
  s += `<rect x="${lx}" y="${ly}" width="${L}" height="${L}" rx="${L*.28}" fill="${k.logo?'#fff':k.a}"/>`;
  s += k.logo ? `<clipPath id="${id}l"><rect x="${lx}" y="${ly}" width="${L}" height="${L}" rx="${L*.28}"/></clipPath><image href="${esc(k.logo)}" x="${lx+3}" y="${ly+3}" width="${L-6}" height="${L-6}" preserveAspectRatio="xMidYMid meet" clip-path="url(#${id}l)"/>` : symbol(k.s,lx+L/2,ly+L/2,L*.62,aufA);
  const zahl=`${v}/${k.z}`, zb=breite(zahl,20), nx=lx+L+12, nam=einpassen(k.n||'Dein Laden',W-nx-zb-30,hoch?22:20,14);
  const my=ly+L/2;
  nam.zeilen.forEach((z,i)=> s+=`<text x="${nx}" y="${my+nam.px*.34+(nam.zeilen.length>1?(i-.5)*nam.px*1.08:0)}" font-size="${nam.px}" font-weight="700" fill="${t}">${esc(z)}</text>`);
  s += `<text x="${W-20}" y="${my+7}" text-anchor="end" font-size="20" font-weight="700" fill="${t}">${zahl}</text>`;
  // Stempel
  const sp=spaltenFuer(k.z), rh=Math.ceil(k.z/sp), top=hoch?98:70, hf=hoch?160:86, gx=(W-40)/sp, gy=hf/rh, R=Math.min(gx,gy)*.42, dx=Math.min(gx,R*3.1), off=(W-dx*sp)/2;
  for (let i=0;i<k.z;i++) {
    const rz=Math.floor(i/sp), inR=Math.min(sp,k.z-rz*sp), x=off+(sp-inR)*dx/2+(i%sp+.5)*dx, y=top+(rz+.5)*gy, an=i<v, letzt=i===k.z-1;
    s += an ? `<g class="st" data-i="${i}" style="transform-origin:${x}px ${y}px">${form(k.r,x,y,R,`fill="${k.a}"`)}${symbol(k.s,x,y,R*1.22,aufA)}</g>`
            : `<g data-i="${i}">${form(k.r,x,y,R-.8,`fill="${t}" fill-opacity=".07" stroke="${t}" stroke-opacity=".5" stroke-width="1.6"`)}${symbol(letzt?'geschenk':k.s,x,y,R*1.1,t,`opacity="${letzt?.75:.28}"`)}</g>`;
  }
  // Prämie
  const pr=einpassen(k.p||'Deine Prämie', W-40, hoch?22:18, 14), voller=v>=k.z;
  if (hoch) {
    s += `<text x="${W/2}" y="284" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="13.5" font-weight="600" fill="${t}" opacity=".85">${voller?'Karte voll. Zeig sie am Tresen:':`Bei ${k.z} Stempeln bekommst du`}</text>`;
    pr.zeilen.forEach((z,i)=> s+=`<text x="${W/2}" y="${309+i*pr.px*1.08}" text-anchor="middle" font-size="${pr.px}" font-weight="700" fill="${t}">${esc(z)}</text>`);
    s += `<rect x="99" y="340" width="122" height="122" rx="14" fill="#fff"/>` + (link ? qrPfad(link,109,350,102,'#1c1b1f') : '');
  } else pr.zeilen.forEach((z,i)=> s+=`<text x="20" y="${(pr.zeilen.length>1?179:192)+i*pr.px*1.08}" font-size="${pr.px}" font-weight="700" fill="${t}">${esc(z)}</text>`);
  return s + '</g></svg>';
}

/* Aufsteller für den Tresen */
function aufsteller(k, link) {
  const t=lesbar(k.f), aufA=lesbar(k.a), id='a'+(++nr), nam=einpassen(k.n||'Dein Laden',264,30,18), pr=einpassen(k.p||'Deine Prämie',250,22,15);
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 484" role="img" aria-label="${esc('Aufsteller für den Tresen von '+k.n)}" font-family="Gabarito, sans-serif"><defs><clipPath id="${id}c"><rect x="14" width="292" height="452" rx="20"/></clipPath>${muster(k.m,id,t)}</defs><path d="M44 452h232l22 24a5 5 0 0 1-4 8H26a5 5 0 0 1-4-8z" fill="${k.a}"/><g clip-path="url(#${id}c)"><rect x="14" width="292" height="452" fill="${k.f}"/>${k.m==='keins'?'':`<rect x="14" width="292" height="118" fill="url(#${id})" opacity=".12"/>`}`;
  s += k.logo ? `<rect x="132" y="22" width="56" height="56" rx="16" fill="#fff"/><image href="${esc(k.logo)}" x="136" y="26" width="48" height="48" preserveAspectRatio="xMidYMid meet"/>` : `<rect x="132" y="22" width="56" height="56" rx="16" fill="${k.a}"/>`+symbol(k.s,160,50,36,aufA);
  nam.zeilen.forEach((z,i)=> s+=`<text x="160" y="${108+i*nam.px*1.05}" text-anchor="middle" font-size="${nam.px}" font-weight="700" fill="${t}">${esc(z)}</text>`);
  s += `<rect x="69" y="146" width="182" height="182" rx="20" fill="#fff"/>${qrPfad(link,83,160,154,'#1c1b1f')}<text x="160" y="360" text-anchor="middle" font-size="22" font-weight="700" fill="${t}">Scannen und sammeln</text><text x="160" y="389" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="14" font-weight="600" fill="${t}" opacity=".88">Bei ${k.z} Stempeln bekommst du</text>`;
  pr.zeilen.forEach((z,i)=> s+=`<text x="160" y="${414+i*pr.px*1.05}" text-anchor="middle" font-size="${pr.px}" font-weight="700" fill="${t}">${esc(z)}</text>`);
  return s+'</g></svg>';
}

/* Karte <-> Link. Das Logo bleibt außen vor, es wäre zu groß */
const FELD=['b','n','f','a','s','z','p','m','r','w'];
const packen = k => FELD.map(f => encodeURIComponent(String(k[f]).replace('#',''))).join('~');
function entpacken(h) {
  const v=h.split('~').map(x=>{try{return decodeURIComponent(x)}catch{return ''}}); if (v.length!==FELD.length) return null;
  const k={logo:''}; FELD.forEach((f,i)=>k[f]=v[i]); if (!/^[0-9a-f]{6}$/i.test(k.f)||!/^[0-9a-f]{6}$/i.test(k.a)) return null;
  k.f='#'+k.f; k.a='#'+k.a; k.z=Math.min(12,Math.max(4,+k.z||10)); k.w=Math.min(3,Math.max(0,+k.w||0)); k.n=k.n.slice(0,32); k.p=k.p.slice(0,44);
  if (!BRANCHEN[k.b]) k.b='nagel'; if (!SYMBOLE[k.s]) k.s='stern'; if (!MUSTER[k.m]) k.m='keins'; if (!FORMEN[k.r]) k.r='kreis'; return k;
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
window.SK={NAMEN,FARBEN,BRANCHEN,SYMBOLNAMEN,FORMEN,MUSTER,ausBranche,kontrast,lesbar,esc,karte,aufsteller,packen,entpacken,konfetti};
})();
