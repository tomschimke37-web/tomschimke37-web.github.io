(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap;
if(still) document.documentElement.classList.remove('motion');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), step=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};

/* ---------- Funktionen, die immer laufen ---------- */
// Menü
const menu=$('#menu'), burger=$('.burger');
burger.onclick=()=>{menu.showModal();burger.setAttribute('aria-expanded','true');lenis&&lenis.stop()};
menu.addEventListener('close',()=>{burger.setAttribute('aria-expanded','false');lenis&&lenis.isStopped&&lenis.start()});
$('.close',menu).onclick=()=>menu.close();

// Türen
$$('.door h3 button').forEach(b=>b.onclick=()=>{
  $$('.door').forEach(d=>{const on=d.contains(b);d.classList.toggle('open',on);$('h3 button',d).setAttribute('aria-expanded',on)});
  window.ScrollTrigger&&setTimeout(()=>ScrollTrigger.refresh(),950);
});

// Preise
const tabs=$$('[role=tab]');
const pick=(t,focus)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
  if(focus)t.focus();
  if(!still){gsap.fromTo($$('li','string'==typeof t?t:$('#'+t.getAttribute('aria-controls'))),{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.5,stagger:.035,ease:'power3.out'});ScrollTrigger.refresh()}};
tabs.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{const n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(n===undefined)return;e.preventDefault();pick(tabs[(n+tabs.length)%tabs.length],true)}});

// Aktionen verschwinden von selbst, sobald sie abgelaufen sind
$$('[data-until]').forEach(e=>{if(new Date()>=new Date(e.dataset.until+'T00:00:00+01:00'))e.remove()});

// Gutschein: nur eine vorbereitete WhatsApp-Nachricht, kein Kauf
const gift=$('#gift'), msg=$('.msg');
const text=()=>{const r=$('input[name=w]:checked',gift),to=gift.elements.to.value.trim(),from=gift.elements.from.value.trim();
  $('.v-w').textContent=r.value;$('.v-n').textContent=to?'Für '+to+(from?', von '+from:''):from?'Von '+from:'Gutschein';
  return `Hallo SeelenGlück, ich möchte gerne einen Gutschein anfragen: ${r.value} (${r.dataset.p}).${to?` Für: ${to}.`:''}${from?` Von: ${from}.`:''} Wie geht es weiter?`};
const send=$('.send',gift),draw=()=>{const t=text();msg.textContent=t;send.href='https://wa.me/491716196744?text='+encodeURIComponent(t)};
gift.addEventListener('input',e=>{draw();if(!still&&e.target.type==='radio')gsap.fromTo('.bub',{y:16,scale:.97},{y:0,scale:1,duration:.6,ease:'power3.out',transformOrigin:'100% 0'})});
gift.addEventListener('submit',e=>{e.preventDefault();send.click()});draw();

// Geöffnet oder nicht, in Reinheimer Zeit
(()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
 const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),m=(+p.hour%24)*60+ +p.minute,W=[[600,870],[960,1200]],H=[[[720,1080]],[],W,W,W,W,W];
 const f=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`,N=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
 let s;const now=H[d].find(([a,b])=>m>=a&&m<b),later=H[d].find(([a])=>a>m);
 if(now)s=`Jetzt geöffnet bis ${f(now[1])} Uhr`;else if(later)s=`Öffnet heute um ${f(later[0])} Uhr`;else{let k=1;while(!H[(d+k)%7].length)k++;s=`Öffnet ${k===1?'morgen':'am '+N[(d+k)%7]} um ${f(H[(d+k)%7][0][0])} Uhr`}
 const e=$('.status');e.textContent=s;e.hidden=false})();

// Pfotenspuren an den Übergängen
$$('.trail').forEach(t=>{const dir=+t.dataset.trail,n=innerWidth<820?9:18;for(let i=0;i<n;i++){const u=i/(n-1),x=dir>0?4+u*84:88-u*84,y=50+Math.sin(u*5)*26+(i%2?15:-15),a=dir*90+Math.cos(u*5)*dir*18;
  t.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 64 64" style="left:${x}%;top:${y}%;rotate:${a}deg"><use href="#paw"/></svg>`)}});

// Katze streicheln
const pet=$('.pet');let purrT;
const purr=()=>{pet.classList.add('purr');clearTimeout(purrT);purrT=setTimeout(()=>pet.classList.remove('purr'),2200);
  if(still)return;const h=$('.hearts');for(let i=0;i<5;i++){h.insertAdjacentHTML('beforeend','<svg viewBox="0 0 64 64"><use href="#paw"/></svg>');const e=h.lastChild;
   gsap.fromTo(e,{x:(i-2)*34,y:0,scale:.3,rotation:(i-2)*12,autoAlpha:1},{x:(i-2)*62,y:-90-Math.random()*90,scale:1,autoAlpha:0,duration:1.6,delay:i*.07,ease:'power2.out',onComplete:()=>e.remove()})}};
pet.onclick=purr;

let lenis=null;
if(still){pet.classList.remove('purr');return}

/* ---------- Bewegung ---------- */
gsap.registerPlugin(ScrollTrigger,SplitText);gsap.defaults({ease:'power3.out'});ScrollTrigger.config({ignoreMobileResize:true});
lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
const light={on:0,f:1,x:0,y:0,ax:0,ay:0};
addEventListener('pointermove',e=>{light.ax=e.clientX/innerWidth-.5;light.ay=e.clientY/innerHeight-.5},{passive:true});

// Kerzenlicht auf verputzter Wand (WebGL, sonst bleibt der CSS-Verlauf stehen)
const hero=$('.hero'), cv=$('.wall'), candle=$('.hero .candle');let gl,U={};
const size=()=>{const s=Math.min(1,900/innerWidth)*(innerWidth<820?1.4:1);cv.width=Math.round(hero.clientWidth*s);cv.height=Math.round(hero.clientHeight*s);if(!gl)return;gl.viewport(0,0,cv.width,cv.height);
  const h=hero.getBoundingClientRect(),c=candle.getBoundingClientRect();gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.c,(c.left+c.width/2-h.left)/h.width,1-(c.top+c.height*.26-h.top)/h.height)};
try{gl=cv.getContext('webgl',{antialias:false,alpha:false});const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},p=gl.createProgram();
gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r,c,m;uniform float l,t;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float b(vec2 p){return n(p)*.55+n(p*2.3+7.)*.3+n(p*5.1+3.)*.15;}
void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 q=vec2(u.x*a,u.y),k=vec2(c.x*a,c.y)+m*.05;vec2 d=k-q;float s=length(d);
vec2 g=q*9.;float e=.06;vec2 grd=vec2(b(g+vec2(e,0.))-b(g-vec2(e,0.)),b(g+vec2(0.,e))-b(g-vec2(0.,e)));
float rel=1.+dot(normalize(d+1e-4),grd)*.95;float w=exp(-s*s*(a<1.?2.9:1.45)/max(l*l,.02))*l;float halo=exp(-s*9.)*l;
vec3 dark=vec3(.145,.04,.052),mid=vec3(.50,.17,.06),hot=vec3(.86,.45,.12);
vec3 col=mix(dark,mid,smoothstep(0.,.62,w*rel));col=mix(col,hot,smoothstep(.5,1.05,w*rel)*.85);col+=vec3(1.,.66,.28)*halo*.55;
float leftDim=a>1.?mix(.62,1.,smoothstep(.2,.62,u.x)):mix(1.,.62,smoothstep(.5,.75,u.y));col=mix(dark,col,leftDim);
col+=(h(gl_FragCoord.xy+fract(t))-.5)*.018;gl_FragColor=vec4(col,1.);}`));
gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw 'link';gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(p,'p'),2,gl.FLOAT,false,0,0);
for(const k of 'rcmlt')U[k]=gl.getUniformLocation(p,k);size()}catch(e){gl=null;cv.remove()}
addEventListener('resize',size);

// ein Antrieb für alles, was vom Licht abhängt
const flames=$$('.flame'),shadow=$('.shadow'),head=$('.cat .head'),pupils=$('.pupils'),glow=$('.glow');let heroOn=true,endOn=false;
ScrollTrigger.create({trigger:hero,start:'top bottom',end:'bottom top',onToggle:s=>heroOn=s.isActive});
ScrollTrigger.create({trigger:'.end',start:'top bottom',end:'max',onToggle:s=>endOn=s.isActive});
gsap.ticker.add(t=>{if(!heroOn&&!endOn)return;
  const k=1-Math.pow(.94,gsap.ticker.deltaRatio());light.x+=(light.ax-light.x)*k;light.y+=(light.ay-light.y)*k;
  const f=light.f=1+Math.sin(t*2.1)*.022+Math.sin(t*5.3+1)*.014+Math.sin(t*11.7)*.007;
  const fl=`skewX(${Math.sin(t*1.7)*3+light.x*-9}deg) scale(${light.on},${light.on*(f*2-1+Math.sin(t*7)*.02)})`;flames.forEach(e=>e.style.transform=fl);
  if(heroOn){shadow.style.transform=`translate3d(${light.x*-34}px,0,0) scale(${(.62+.38*light.on)*(f*.5+.5)},${(.5+.5*light.on)*(f*.6+.4)}) skewX(${light.x*5+Math.sin(t*1.1)*.5}deg)`;shadow.style.opacity=.6*light.on;
    head.style.transform=`rotate(${light.x*7+Math.sin(t*.6)*1.2}deg)`;pupils.style.transform=`translate(${light.x*17}px,${light.y*18}px)`;
    if(gl){gl.uniform1f(U.l,light.on*f);gl.uniform1f(U.t,t%10);gl.uniform2f(U.m,light.x,-light.y);gl.drawArrays(gl.TRIANGLES,0,3)}}
  if(endOn)glow.style.opacity=.9*(f*3-2)});

// Auftakt: erst Augen im Dunkeln, dann die Kerze
const intro=gsap.timeline({defaults:{ease:'power3.out'}});const ink=$$('.cat .fur,.cat .solid:not(.ns),.cat .thin,.cat path');
intro.set('.hero-txt,.top',{autoAlpha:0}).set(hero,{backgroundColor:'#2A0D10'});
const veil=document.createElement('div');veil.style.cssText='position:absolute;inset:0;background:#1c0709;z-index:1;pointer-events:none';$('.still').before(veil);
gsap.set('.still,.hero-txt',{zIndex:2});gsap.set('.hero .candle,.shelf',{opacity:0});gsap.set(ink,{opacity:0});gsap.set('.lids',{scaleY:0,transformOrigin:'50% 50%',animation:'none'});
intro.to('.lids',{scaleY:1,duration:.35},.1).to('.lids',{scaleY:.05,duration:.09,yoyo:true,repeat:1,ease:'none'},.55)
 .to('.hero .candle,.shelf',{opacity:1,duration:.3},.8).to(light,{on:1,duration:1.3,ease:'back.out(1.5)'},.8).to(veil,{opacity:0,duration:.8,ease:'power1.out'},.8).to(ink,{opacity:1,duration:.5},.85)
 .set('.hero-txt',{autoAlpha:1},.85).from('h1 span',{yPercent:40,opacity:0,duration:.9,stagger:.09},.85).from('.sub,.hero-txt .row',{y:22,opacity:0,duration:.8,stagger:.1},1.15).to('.top',{autoAlpha:1,duration:.4},1).from('.sign',{yPercent:-110,duration:.9},1)
 .add(()=>{veil.remove();gsap.set(ink,{clearProps:'opacity'});gsap.set('.lids',{clearProps:'all'})});
if(scrollY>innerHeight*.5)intro.progress(1);
gsap.to('.hero-txt',{y:-90,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});

document.fonts.ready.then(()=>{
// Satz wird Wort für Wort hell
const lit=SplitText.create('.lit',{type:'words'});gsap.fromTo(lit.words,{opacity:.22},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'.lit',start:'top 78%',end:'bottom 45%',scrub:.4}});
gsap.from('.mood li',{y:40,autoAlpha:0,duration:.8,stagger:.07,scrollTrigger:{trigger:'.mood',start:'top 85%'}});

/* Raumreise: Scrollposition ist der einzige Zustand. Jeder Raum öffnet sich wie eine Katzenpupille. */
const rooms=$$('.room'),N=rooms.length,DW=1,MV=.95,CY=DW+MV,SPAN=N*DW+(N-1)*MV,track=$('.rooms'),stage=$('.stage'),iris=$('.iris'),lid=$('.lid'),lp=$('.lid path'),rail=$$('.rail button'),paws=$$('.rail .steps svg');
const fx=$('.fx'),c=fx.getContext('2d');let dpr=1;
const irisC=['','#E0A21E','#C8861A','#E8971C','#3F8FE0'];let cur={i:0,f:0},live=-1,vw,vh;const parts=rooms.map(r=>$$('.room-txt>*',r)),imgs=rooms.map(r=>$('.room-img img',r));
const eye=(cx,cy,w,h)=>`M${cx-w} ${cy}Q${cx} ${cy-h*2} ${cx+w} ${cy}Q${cx} ${cy+h*2} ${cx-w} ${cy}Z`,slit=(cx,cy,w,h)=>`M${cx} ${cy-h}Q${cx+w*2} ${cy} ${cx} ${cy+h}Q${cx-w*2} ${cy} ${cx} ${cy-h}Z`;
const show=(i,v,up)=>parts[i].forEach((e,j)=>{const t=clamp(v*1.6-j*.085);e.style.opacity=t;e.style.transform=`translate3d(0,${(1-t)*(up?-26:34)}px,0)`});
function apply(p){const u=Math.min(SPAN-1e-4,p*SPAN),i=Math.min(N-1,Math.floor(u/CY)),loc=u-i*CY,dw=clamp(loc/DW),f=i<N-1?clamp((loc-DW)/MV):0;cur={i,f,dw};
  rooms.forEach((r,k)=>{const on=k===i||(f>0&&k===i+1);r.classList.toggle('on',on);r.style.zIndex=k===i?1:6;if(k!==i+1)r.style.clipPath='none'});
  imgs[i].style.transform=`scale(${1.1-.06*dw+.1*f})`;show(i,i===0&&loc<DW?1:clamp(1-f*5),true);
  const op=f>0&&f<1;iris.style.visibility=lid.style.visibility=op?'visible':'hidden';
  if(op){const o=step(0,.34,f),g=step(.36,1,f),big=Math.pow(Math.hypot(vw,vh)*2.6/(vw*.34),g*g),cx=vw/2,cy=vh/2,m=Math.min(vw*.4,vh*.62),ew=m*(.6+.4*o)*big,eh=m*.56*o*big,pr=step(.12,.36,f),pw=m*(.015+.05*pr)*Math.pow(big,1.28)*(1+g*3),ph=eh*.93;
    const d=eye(cx,cy,ew,eh);iris.style.clipPath=`path("${d}")`;iris.style.setProperty('--iris',irisC[i+1]);lp.setAttribute('d',d);lid.style.opacity=1-step(.6,.8,f);
    rooms[i+1].style.clipPath=`path("${slit(cx,cy,pw,ph)}")`;imgs[i+1].style.transform=`scale(${1.35-.25*g})`;show(i+1,step(.74,1,f))}
  const now=f>.5?i+1:i;if(now!==live){live=now;rail.forEach((b,k)=>k===now?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
  const walked=(i+f)*3;paws.forEach((e,k)=>e.classList.toggle('on',k<walked-.2))}
const st=ScrollTrigger.create({trigger:track,start:'top top',end:'bottom bottom',onUpdate:s=>apply(s.progress),onRefresh:s=>{vw=stage.clientWidth;vh=stage.clientHeight;fit();apply(s.progress)},onToggle:s=>0});
const goto=k=>lenis.scrollTo(st.start+(st.end-st.start)*(k*CY+DW*.45)/SPAN,{duration:1.8});

// leise Effekte pro Raum: Wellen, Blüten, Schnurren, Glut, Atem
function fit(){dpr=Math.min(1.5,devicePixelRatio);fx.width=vw*dpr;fx.height=vh*dpr}
const S=Array.from({length:34},()=>({x:Math.random(),y:Math.random(),s:.5+Math.random(),p:Math.random()*9}));let fxOn=false;ScrollTrigger.create({trigger:track,start:'top 60%',end:'bottom 40%',onToggle:s=>fxOn=s.isActive});
const FX=[(t,L,w,h)=>{c.lineWidth=2;for(let k=0;k<3;k++)for(let i=0;i<4;i++){const q=(t*.16+i/4+k*.13)%1,x=L+w*(.25+.28*k),y=h*(.8-.1*(k%2));c.strokeStyle=`rgba(222,255,240,${(1-q)*.5})`;c.beginPath();c.ellipse(x,y,q*w*.26,q*w*.065,0,0,7);c.stroke()}},
(t,L,w,h)=>{for(const s of S.slice(0,24)){const y=((s.y+t*.035*s.s)%1.1-.05)*h,x=L+w*s.x+Math.sin(t*.7+s.p)*40;c.save();c.translate(x,y);c.rotate(t*.5*s.s+s.p);c.scale(1,.55+.45*Math.sin(t+s.p));c.fillStyle=`rgba(255,${170+s.s*30|0},200,.82)`;c.beginPath();c.moveTo(0,-11*s.s);c.quadraticCurveTo(12*s.s,-2,0,12*s.s);c.quadraticCurveTo(-12*s.s,-2,0,-11*s.s);c.fill();c.restore()}},
(t,L,w,h)=>{c.lineWidth=2.5;for(let k=0;k<7;k++){c.strokeStyle=`rgba(214,255,250,${.5-k*.055})`;c.beginPath();const pulse=.55+.45*Math.sin(t*1.6-k*.35);for(let x=0;x<=w;x+=7){const e=Math.sin(x/w*Math.PI),y=h*.82+(k-3)*13+Math.sin(x*.045+t*5+k*.5)*15*e*pulse+Math.sin(x*.4+t*34)*1.6*e;x?c.lineTo(L+x,y):c.moveTo(L,y)}c.stroke()}},
(t,L,w,h)=>{for(const s of S){const q=(s.y+t*.05*s.s)%1,x=L+w*s.x+Math.sin(t*.9+s.p)*26,y=h*(1.02-q),r=(2.2+s.s*3.4),a=Math.sin(q*Math.PI)*.9,g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,`rgba(255,214,130,${a})`);g.addColorStop(.3,`rgba(255,140,40,${a*.5})`);g.addColorStop(1,'rgba(255,110,20,0)');c.fillStyle=g;c.fillRect(x-r*4,y-r*4,r*8,r*8)}},
(t,L,w,h)=>{const b=.5-.5*Math.cos(t*.75);c.lineWidth=2;for(let i=0;i<5;i++){c.strokeStyle=`rgba(206,230,255,${.6-i*.1})`;c.beginPath();c.arc(L+w*.5,h*.5,(60+i*44)*(.8+b*(.35+i*.06)),0,7);c.stroke()}}];
gsap.ticker.add(t=>{if(!fxOn)return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,vw,vh);const m=vw<820,a=cur.f>0?(cur.f<.5?1-step(0,.2,cur.f):step(.82,1,cur.f)):1;if(a<=0)return;c.globalAlpha=a;c.save();if(m){c.beginPath();c.rect(0,0,vw,vh*.52);c.clip()}FX[cur.f>.5?cur.i+1:cur.i](t,m?0:vw*.46,m?vw:vw*.54,m?vh*.54:vh);c.restore()});

// Anker, auch für Räume
document.addEventListener('click',e=>{const g=e.target.closest('[data-goto]');if(g){e.preventDefault();return goto(+g.dataset.goto)}
  const a=e.target.closest('a[href^="#"]');if(!a)return;const to=$(a.getAttribute('href'));if(!to)return;e.preventDefault();menu.open&&menu.close();lenis.start();lenis.scrollTo(a.hash==='#top'?0:to,{duration:1.5});if(a.classList.contains('skip')){to.tabIndex=-1;to.focus({preventScroll:true})}});

gsap.fromTo('.tea-img img',{scale:1.18},{scale:1,ease:'none',scrollTrigger:{trigger:'.tea',start:'top bottom',end:'bottom bottom',scrub:true}});
gsap.fromTo('.tea-img',{clipPath:'inset(16% 22% 0% 22% round 400px 400px 0px 0px)'},{clipPath:'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',ease:'none',scrollTrigger:{trigger:'.tea',start:'top 85%',end:'top top',scrub:true}});
gsap.from('.door',{yPercent:22,duration:1.1,stagger:.08,scrollTrigger:{trigger:'.doors',start:'top 88%'}});
if($('.now'))gsap.from('.now-a b',{scale:.5,rotation:-8,transformOrigin:'0 100%',duration:1.1,ease:'back.out(1.6)',scrollTrigger:{trigger:'.now',start:'top 70%'}});
gsap.from('.trio svg',{y:60,scale:.6,autoAlpha:0,duration:.9,stagger:.12,ease:'back.out(1.5)',scrollTrigger:{trigger:'.trio',start:'top 88%'}});
gsap.from('.phone',{y:120,rotation:9,duration:1.3,scrollTrigger:{trigger:'.phone',start:'top 92%'}});
gsap.fromTo('.us figure img',{scale:1.14},{scale:1,ease:'none',scrollTrigger:{trigger:'.us',start:'top bottom',end:'bottom bottom',scrub:true}});
gsap.from('.cats span',{yPercent:60,rotation:()=>gsap.utils.random(-9,9),autoAlpha:0,duration:.9,stagger:.09,ease:'back.out(1.4)',scrollTrigger:{trigger:'.cats',start:'top 88%'}});
$$('.trail').forEach(t=>{const p=$$('svg',t);ScrollTrigger.create({trigger:t,start:'top 95%',end:'bottom 35%',onUpdate:s=>p.forEach((e,i)=>e.classList.toggle('on',i<s.progress*(p.length+1)))})});
ScrollTrigger.create({start:()=>innerHeight*.9,end:'max',onToggle:s=>$('.fab').classList.toggle('show',s.isActive)});
ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{if(Math.abs(s.getVelocity())>60)document.body.classList.toggle('away',s.direction>0&&scrollY>innerHeight*.6)}});
$$('.bar li a').forEach(a=>{const s=$(a.getAttribute('href'));s&&ScrollTrigger.create({trigger:s,start:'top 45%',end:'bottom 45%',onToggle:x=>x.isActive?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})});
ScrollTrigger.refresh();size();
if(location.hash){const r=$(location.hash);r&&r.classList.contains('room')?goto(+r.dataset.room):r&&lenis.scrollTo(r,{immediate:true})}
});
})();
