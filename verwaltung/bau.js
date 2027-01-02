// Baukasten: fuellt die Vorlage eines Studios mit seinen Inhalten. Laeuft gleich im Browser (Vorschau) und im Dienst (Veroeffentlichen).
// Platzhalter: [[p:id]] Preis · [[n:id]] Preis als Zahl · [[d:id]] Dauer · [[ab:bereich]] · [[min:a,b]] · [[summe:a,b]] · [[zahl]] · [[zahl:bereich]]
// [[wenn:a,b]]..[[sonst]]..[[/wenn]] · [[je b=laser]]Zeile[[/je]] (auch h=, ids=, angebote, zeiten; json, ohne=fest, mit=dauer) · [[zeitenld]] · [[b|bw|bh:bild]] · [[ba:bild]]Text[[/ba]] · [[teil:css]]
export const TAGE=['Mo','Di','Mi','Do','Fr','Sa','So'];
const LD=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const js=s=>JSON.stringify(String(s??'')).slice(1,-1).replace(/</g,'\\u003c');
export const euro=x=>{const [a,b]=(Number.isInteger(+x)?String(+x):(+x).toFixed(2)).split('.');return a.replace(/\B(?=(\d{3})+$)/g,'.')+(b?','+b:'')};
export const dauer=m=>!m?'':m<60?`${m} Min.`:`${Math.floor(m/60)} Std.`+(m%60?` ${m%60} Min.`:'');
// Mitteleuropaeische Zeit ohne Intl (spart Rechenzeit). Im Sommer wechselt der Tag eine Stunde zu spaet, die Website blendet Abgelaufenes selbst aus
export const heute=()=>new Date(Date.now()+36e5).toISOString().slice(0,10);
const datum=d=>d?d.split('-').reverse().map(Number).join('.'):'';
const uhr=t=>{const [h,m]=t.split(':');return +h+(m==='00'?'':':'+m)};
const zeit=z=>z.length?z.map(([a,b])=>`${uhr(a)} bis ${uhr(b)}`).join(' und ')+' Uhr':'geschlossen';
export function tageGruppen(Z){const G=[];Z.forEach((z,i)=>{const k=JSON.stringify(z),l=G[G.length-1];if(l&&l.k===k)l.bis=i;else G.push({k,von:i,bis:i,z})});return G.map(g=>({tage:g.von===g.bis?TAGE[g.von]:g.bis===g.von+1?`${TAGE[g.von]} und ${TAGE[g.bis]}`:`${TAGE[g.von]} bis ${TAGE[g.bis]}`,zeit:zeit(g.z)}))}
export function baue(V,I,opt={}){
  const M=new Map(I.leistungen.map(l=>[l.id,l])),offen=I.leistungen.filter(l=>!V.nurRechner?.includes(l.id)),tag=opt.heute||heute(),A=I.angebote.filter(a=>a.an&&(!a.bis||a.bis>=tag));
  const ids=s=>s.split(',').map(x=>M.get(x)).filter(Boolean),imB=b=>offen.filter(l=>l.b.includes(b));
  const min=L=>L.length?euro(Math.min(...L.map(l=>l.preis))):'';
  const bild=n=>({...V.bilder[n],...(I.bilder[n]||{})});
  const F={p:a=>euro(M.get(a)?.preis??0),n:a=>String(M.get(a)?.preis??0),d:a=>esc(dauer(M.get(a)?.dauer)),ab:a=>{const L=imB(a),H=L.filter(l=>!l.neben);return min(H.length?H:L)},min:a=>min(ids(a)),max:()=>euro(Math.max(0,...I.leistungen.map(l=>l.preis))),summe:a=>euro(ids(a).reduce((s,l)=>s+l.preis,0)),zahl:a=>String(a?imB(a).filter(l=>!l.neben).length:offen.length),
    b:a=>{const n=bild(a).src;return opt.bild?.(n)||n},bw:a=>bild(a).w,bh:a=>bild(a).h,
    zeitenld:()=>JSON.stringify(I.zeiten.flatMap((z,i)=>z.map(([a,b])=>({"@type":"OpeningHoursSpecification",dayOfWeek:LD[i],opens:a,closes:b}))))};
  const zeilen=(kopf,z)=>{const o={},fl=new Set;kopf.trim().split(/\s+/).forEach(t=>{const i=t.indexOf('=');i<0?fl.add(t):o[t.slice(0,i)]=t.slice(i+1)});
    let L;if(fl.has('angebote'))L=A.map(a=>({...a,datum:datum(a.bis)}));else if(fl.has('zeiten'))L=tageGruppen(I.zeiten);
    else{L=o.ids?ids(o.ids):o.b?imB(o.b):o.h?offen.filter(l=>l.b[0]===o.h):offen;if(o.ohne)L=L.filter(l=>!o.ohne.split(',').some(x=>l[x]));if(o.mit)L=L.filter(l=>l[o.mit]);
      if(o.ids&&o.b){const n=o.ids.split(',').length;for(const l of imB(o.b)){if(L.length>=n)break;if(!L.includes(l)&&!l.neben)L.push(l)}}
      if(V.sortiert==='preis')L=[...L].sort((x,y)=>y.preis-x.preis);
      const vor=(o.an||'').split(',');L=L.map(l=>({...l,zeit:dauer(l.dauer),euro:(l.ab?'ab ':'')+euro(l.preis),an:vor.includes(l.id)?'1':''}))}
    const e=fl.has('json')?js:esc;return L.map(l=>z.replace(/\{\?(\w+)\}([\s\S]*?)\{\/\1\}/g,(_,k,t)=>l[k]?t:'').replace(/\{(\w+)\}/g,(_,k)=>e(l[k]))).join(fl.has('json')?',':'')};
  // Ein Durchlauf: Text aus dem Studio wird direkt angehaengt und nie noch einmal als Platzhalter gelesen
  const lauf=s=>{let o='',p=0;for(;;){const i=s.indexOf('[[',p);if(i<0)return o+s.slice(p);const e=s.indexOf(']]',i),t=e<0?'':s.slice(i+2,e),k=t.search(/[: ]/),w=k<0?t:t.slice(0,k),a=k<0?undefined:t.slice(k+1);
    const block=()=>{const z=s.indexOf(`[[/${w}]]`,e),x=s.slice(e+2,z);p=z+w.length+5;return x};o+=s.slice(p,i);p=e+2;
    if(w==='wenn'){const[x,b='']=block().split('[[sonst]]');o+=lauf((a==='angebote'?A.length:a.split(',').every(x=>M.has(x)))?x:b)}
    else if(w==='ba'){const x=block();o+=I.bilder[a]?(I.bilder[a].alt&&x?esc(I.bilder[a].alt):''):x}
    else if(w==='je')o+=zeilen(a,block());else if(w==='teil')o+=V.teile[a];else if(Object.hasOwn(F,w))o+=F[w](a);else{o+='[';p=i+1}}};
  return Object.fromEntries(Object.entries(V.seiten).map(([f,t])=>[f,lauf(t)]))}
// Prueft und saeubert Inhalte. Wirft einen verstaendlichen Fehler, laesst nur bekannte Felder durch.
export class Hinweis extends Error{}
export function pruefe(I,V){
  const fehl=t=>{throw new Hinweis(t)},txt=(x,max,was,pflicht)=>{const s=String(x??'').replace(/[\u0000-\u001f\u007f]+/g,' ').replace(/\s+/g,' ').trim();if(pflicht&&!s)fehl(`${was} fehlt.`);if(s.length>max)fehl(`${was} ist zu lang (höchstens ${max} Zeichen).`);return s};
  if(!I||!Array.isArray(I.leistungen)||!Array.isArray(I.angebote)||!Array.isArray(I.zeiten))fehl('Die Daten sind unvollständig.');
  if(I.leistungen.length>400||I.angebote.length>12)fehl('Das sind zu viele Einträge.');
  const B=new Set(V.bereiche.map(b=>b.id)),da=new Set,id=x=>{if(!/^[a-z0-9-]{1,60}$/.test(x)||da.has(x))fehl('Ein Eintrag ist doppelt. Bitte neu laden.');da.add(x);return x};
  const L=I.leistungen.map(l=>{const n=txt(l.name,90,'Der Name einer Leistung',true),b=[...new Set(l.b)].filter(x=>B.has(x)),p=Math.round(+l.preis*100)/100,d=Math.round(+l.dauer||0);if(!b.length)fehl(`„${n}“ braucht einen Bereich.`);if(l.preis===''||l.preis==null||!(p>0&&p<100000))fehl(`„${n}“ braucht einen Preis.`);if(d<0||d>1440)fehl(`Die Dauer bei „${n}“ passt nicht.`);
    const o={id:id(l.id),b,name:n,info:txt(l.info,200,`Der Zusatz bei „${n}“`),preis:p,dauer:d};if(l.neben)o.neben=true;if(l.ab)o.ab=true;if(V.fest.includes(l.id))o.fest=true;return o});
  for(const f of V.fest)if(!da.has(f))fehl('Eine Leistung aus dem Preisrechner fehlt. Bitte neu laden.');
  for(const b of V.bereiche)if(!L.some(l=>l.b.includes(b.id)))fehl(`Im Bereich „${b.name}“ muss mindestens eine Leistung stehen.`);
  const A=I.angebote.map(a=>{const t=txt(a.titel,70,'Der Titel eines Angebots',true);if(a.bis&&!/^\d{4}-\d\d-\d\d$/.test(a.bis))fehl(`Das Enddatum bei „${t}“ passt nicht.`);return{id:id(a.id),an:!!a.an,titel:t,text:txt(a.text,300,`Der Text bei „${t}“`),preis:txt(a.preis,30,`Der Preis bei „${t}“`),bis:a.bis||''}});
  if(I.zeiten.length!==7)fehl('Die Öffnungszeiten sind unvollständig.');
  const Z=I.zeiten.map((z,i)=>{if(!Array.isArray(z)||z.length>2)fehl('Die Öffnungszeiten passen nicht.');let v='';return z.map(([a,b])=>{if(![a,b].every(x=>/^([01]\d|2[0-3]):[0-5]\d$/.test(x))||a>=b||a<=v&&v)fehl(`Die Zeiten am ${TAGE[i]} passen nicht. Der Beginn muss vor dem Ende liegen.`);v=b;return[a,b]})});
  const P={};for(const [n,x] of Object.entries(I.bilder||{})){if(!Object.hasOwn(V.bilder,n))continue;if(!/^img\/u-[a-z0-9]{8,24}\.(webp|jpg)$/.test(x.src))fehl('Ein Bild konnte nicht gelesen werden.');P[n]={src:x.src,w:V.bilder[n].w,h:V.bilder[n].h,alt:txt(x.alt,160,'Die Bildbeschreibung',true)}}
  return{nr:Math.max(0,Math.floor(+I.nr||0)),leistungen:L,angebote:A,zeiten:Z,bilder:P}}
