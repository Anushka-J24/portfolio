/* Anushka portfolio homepage. Plain JavaScript, no build step. */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const ease=t=>1-Math.pow(1-clamp(t),3);
  const eio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
  const lerp=(a,b,t)=>a+(b-a)*t;

  // ---------- content ----------
  const cardsData=[
    ['Website','Designed and hand-built sites that explain what you do in five seconds and make people get in touch.',
     `<path d="M40 120 L130 75 L220 120 L130 165 Z"/><path d="M40 120 v10 L130 175 L220 130 v-10"/><path class="draw" d="M75 108 L75 40 L170 -8 L170 60"/><path class="draw hl" d="M75 40 L170 -8"/><path class="draw" d="M88 50 L140 24 M88 62 L125 44 M88 80 L155 46 L155 64 L88 98 Z"/>`],
    ['App','Screens and flows that feel obvious to use, from first idea to clickable prototype.',
     `<ellipse cx="130" cy="140" rx="80" ry="28"/><path d="M50 140 v10 a80 28 0 0 0 160 0 v-10"/><path class="draw" d="M100 130 L100 20 Q100 8 112 8 L148 8 Q160 8 160 20 L160 130 Q160 142 148 142 L112 142 Q100 142 100 130Z"/><path class="draw hl" d="M112 30 h36 M112 44 h24"/><path class="draw" d="M112 60 h36 v28 h-36 Z M112 100 h36 M112 112 h20"/>`],
    ['Brand development','Name, logo, colours, type and voice, built as one system that works everywhere.',
     `<path d="M40 130 L130 85 L220 130 L130 175 Z"/><path d="M40 130 v10 L130 185 L220 140 v-10"/><circle class="draw hl" cx="130" cy="50" r="34"/><path class="draw" d="M112 66 L130 28 L148 66 M118 54 h24"/><path class="draw" d="M70 122 l18 -9 l18 9 l-18 9 Z M112 101 l18 -9 l18 9 l-18 9 Z M154 122 l18 -9 l18 9 l-18 9 Z"/>`],
    ['Social media','Content plans, post design and a calendar, so you show up consistently and sound like yourself.',
     `<path d="M40 130 L130 85 L220 130 L130 175 Z"/><path d="M40 130 v10 L130 185 L220 140 v-10"/><path class="draw" d="M86 30 h28 v28 h-28 Z M116 30 h28 v28 h-28 Z M146 30 h28 v28 h-28 Z M86 60 h28 v28 h-28 Z M146 60 h28 v28 h-28 Z"/><path class="draw hl" d="M116 60 h28 v28 h-28 Z"/><path class="draw hl" d="M130 118 c-8 -8 -18 -2 -12 6 l12 12 l12 -12 c6 -8 -4 -14 -12 -6 Z"/>`],
    ['Performance marketing','Campaigns on Meta and Google, tested and tracked, so you know what each rupee brings back.',
     `<path d="M40 130 L130 85 L220 130 L130 175 Z"/><path d="M40 130 v10 L130 185 L220 140 v-10"/><path class="draw" d="M80 128 v-20 l14 -7 v20 M110 113 v-40 l14 -7 v40 M140 98 v-60 l14 -7 v60"/><path class="draw hl" d="M70 70 Q110 60 125 40 T190 10"/><circle class="draw hl" cx="190" cy="10" r="5"/>`]
  ];
  document.getElementById('cards').innerHTML=cardsData.map((d,i)=>`<div class="card rv" style="transition-delay:${i*.1}s"><svg viewBox="0 -15 260 210" aria-hidden="true">${d[2]}</svg><div><h4 class="wide">${d[0]}</h4><p>${d[1]}</p></div></div>`).join('');
  const sayTxt='One person, every step. From the first sketch, to the code, to the brand, to the people who find it.';
  document.getElementById('sayp').innerHTML=sayTxt.split(' ').map(w=>`<span${/sketch|code|brand|find/.test(w)?' class="v"':''}>${w}</span>`).join(' ');
  const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
  const clks=[...document.querySelectorAll('.clock')];
  const tick=()=>{try{const v=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'});clks.forEach(c=>c.textContent=v)}catch(e){}};tick();setInterval(tick,15000);

  // reveals
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
  document.querySelectorAll('.rv,.contact').forEach(el=>io.observe(el));

  // ---------- smooth scroll ----------
  let lenis=null;
  if(window.Lenis&&!reduce){lenis=new Lenis({duration:1.15,smoothWheel:true});}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1){const t=document.querySelector(id);if(t){e.preventDefault();lenis?lenis.scrollTo(t):t.scrollIntoView()}}}));

  // ---------- screen canvas ----------
  const SW=1024,SH=640,sc=document.createElement('canvas');sc.width=SW;sc.height=SH;const c=sc.getContext('2d');
  const V='#ff5fa2';
  const code=[[['#5d5d68','// hero.jsx']],[],[['#ff9cc8','export default function '],['#7fc8ff','Hero'],['#d0d0d8','() {']],[['#ff9cc8','  return '],['#d0d0d8','(']],[['#d0d0d8','    <'],['#7fc8ff','section'],['#d0d0d8',' className='],['#8ef0b0','"hero"'],['#d0d0d8','>']],[['#d0d0d8','      <'],['#7fc8ff','h1'],['#d0d0d8','>'],['#ffffff','Make it memorable.'],['#d0d0d8','</'],['#7fc8ff','h1'],['#d0d0d8','>']],[['#d0d0d8','      <'],['#7fc8ff','Button'],['#d0d0d8',' to='],['#8ef0b0','"/work"'],['#d0d0d8','>See work</'],['#7fc8ff','Button'],['#d0d0d8','>']],[['#d0d0d8','    </'],['#7fc8ff','section'],['#d0d0d8','>']],[['#d0d0d8','  );']],[['#d0d0d8','}']]];
  const total=code.reduce((n,l)=>n+l.reduce((m,t)=>m+t[1].length,0),0);
  function rr(x,y,w,h,r,f){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fillStyle=f;c.fill()}
  function sceneCode(p){
    c.fillStyle='#0b0b10';c.fillRect(0,0,SW,SH);c.fillStyle='#111118';c.fillRect(0,0,190,SH);c.fillStyle='#17171f';c.fillRect(0,0,SW,40);
    ['#ff5f57','#febc2e','#28c840'].forEach((k,i)=>rr(18+i*20,14,12,12,6,k));
    c.font='500 17px "JetBrains Mono",monospace';
    ['src','components','  hero.jsx','  nav.jsx','pages','styles.css'].forEach((f,i)=>{if(i===2)rr(10,64+i*34,170,28,6,'rgba(255,95,162,.22)');c.fillStyle=i===2?'#fff':'#5d5d68';c.fillText(f,22,84+i*34)});
    let left=Math.floor(total*ease(p/0.85)),y=88;c.font='500 21px "JetBrains Mono",monospace';
    code.forEach((ln,li)=>{c.fillStyle='#3a3a44';c.fillText(String(li+1).padStart(2,' '),214,y);let x=262;
      for(const[col,t]of ln){if(left<=0)break;const s=t.slice(0,left);left-=t.length;c.fillStyle=col;c.fillText(s,x,y);x+=c.measureText(s).width}
      if(left<=0&&left>-999){c.fillStyle=(performance.now()/500|0)%2?V:'transparent';c.fillRect(x+2,y-18,11,24);left=-9999}y+=40});
  }
  function sceneSite(p){
    c.fillStyle='#f3f1ec';c.fillRect(0,0,SW,SH);const a=k=>ease((p-k)/0.25);
    c.globalAlpha=a(0);c.fillStyle='#111';c.font='500 22px "Inter Tight",sans-serif';c.fillText('Studio',60,64);[0,1,2].forEach(i=>rr(700+i*90,52,70,12,6,'#cfcbc2'));rr(880,40,90,36,18,'#111');
    c.globalAlpha=a(.1);c.font='400 68px Unbounded,sans-serif';c.fillStyle='#111';c.fillText('Make it',60,190-(1-a(.1))*30);c.fillText('memorable.',60,268-(1-a(.1))*30);
    c.globalAlpha=a(.25);const g=c.createLinearGradient(60,0,964,0);g.addColorStop(0,'#30121f');g.addColorStop(1,'#8f2f5e');rr(60,310,904,290-(1-a(.25))*60,18,g);
    c.globalAlpha=a(.35);c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(780,450,70*a(.35),0,7);c.fill();
    rr(100,520,240,44,22,'#fff');c.fillStyle='#111';c.font='500 20px "Inter Tight",sans-serif';c.fillText('See the work →',126,548);c.globalAlpha=1;
  }
  function phone(x,y,w,h,k,col){rr(x,y,w,h,34,'#0a0a0d');rr(x+8,y+8,w-16,h-16,28,'#16161c');rr(x+w/2-34,y+18,68,14,7,'#000');rr(x+24,y+52,w*.45,14,7,'#3a3a46');rr(x+24,y+80,w-48,h*.36*k,18,col);rr(x+24,y+100+h*.36,w-48,14,7,'#2a2a33');rr(x+24,y+124+h*.36,(w-48)*.6,14,7,'#2a2a33');rr(x+24,y+h-74,w-48,44,22,'#fff')}
  function sceneApp(p){
    c.fillStyle='#0b0b10';c.fillRect(0,0,SW,SH);const g=c.createRadialGradient(512,320,10,512,320,480);g.addColorStop(0,'rgba(255,95,162,.25)');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,SW,SH);
    [[200,V],[422,'#e9e4da'],[644,'#8f2f5e']].forEach(([x,col],i)=>{const k=ease((p-i*.12)/.35);c.globalAlpha=k;phone(x,60+(1-k)*80+(i===1?-20:20),180,540,k,col)});c.globalAlpha=1;
  }
  function sceneGrow(p){
    c.fillStyle='#0b0b10';c.fillRect(0,0,SW,SH);
    [['Visitors','12.4k'],['Sign-ups','860'],['Posts planned','24']].forEach(([l,v],i)=>{const k=ease((p-i*.08)/.3);c.globalAlpha=k;const x=60+i*310;rr(x,50,280,130,16,'#13131a');c.fillStyle='#8a8a93';c.font='500 20px "Inter Tight",sans-serif';c.fillText(l,x+24,92);c.fillStyle='#fff';c.font='300 46px Unbounded,sans-serif';c.fillText(v,x+24,152)});
    c.globalAlpha=1;c.strokeStyle='#1d1d25';c.lineWidth=1;for(let i=0;i<5;i++){c.beginPath();c.moveTo(60,240+i*80);c.lineTo(964,240+i*80);c.stroke()}
    const pts=[];for(let i=0;i<=40;i++){const t=i/40;pts.push([60+t*904,560-(Math.pow(t,1.7)*280+Math.sin(t*12)*14)])}
    const n=Math.floor(pts.length*ease(p/.75));
    if(n>1){const gr=c.createLinearGradient(0,240,0,560);gr.addColorStop(0,'rgba(255,95,162,.45)');gr.addColorStop(1,'rgba(255,95,162,0)');c.beginPath();c.moveTo(pts[0][0],560);pts.slice(0,n).forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(pts[n-1][0],560);c.fillStyle=gr;c.fill();
      c.beginPath();pts.slice(0,n).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle='#fff';c.lineWidth=4;c.stroke();const e=pts[n-1];c.fillStyle=V;c.beginPath();c.arc(e[0],e[1],9,0,7);c.fill()}
    c.fillStyle='#55555d';c.font='500 16px "Inter Tight",sans-serif';c.fillText('Sample data',60,600);
  }
  function sceneWeb(p){if(p<.55)sceneCode(p/.55);else sceneSite((p-.55)/.45)}
  function sceneBrand(p){
    c.fillStyle='#0b0b10';c.fillRect(0,0,SW,SH);const a=k=>ease((p-k)/.22);
    // logo mark drawing
    c.save();c.translate(250,280);c.strokeStyle=V;c.lineWidth=10;c.lineCap='round';
    c.beginPath();c.arc(0,0,120,-Math.PI/2,-Math.PI/2+Math.PI*2*a(0));c.stroke();
    c.globalAlpha=a(.15);c.fillStyle='#fff';c.font='400 150px Unbounded,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('L',4,8);c.restore();
    c.globalAlpha=a(.25);c.fillStyle='#fff';c.font='300 54px Unbounded,sans-serif';c.fillText('Lumen',170,500);
    c.fillStyle='#8a8a93';c.font='500 20px "Inter Tight",sans-serif';c.fillText('Sample brand',172,540);
    // swatches
    [['#ff5fa2','Violet'],['#f3f1ec','Chalk'],['#ff9b6b','Ember'],['#141418','Ink']].forEach(([col,n],i)=>{const k=a(.3+i*.08);c.globalAlpha=k;const y=70+i*112;rr(560,y+(1-k)*30,180,92,14,col);c.fillStyle='#d0d0d8';c.font='500 18px "Inter Tight",sans-serif';c.fillText(n,760,y+40);c.fillStyle='#5d5d68';c.fillText(col.toUpperCase(),760,y+66)});
    c.globalAlpha=a(.7);c.fillStyle='#fff';c.font='300 120px Unbounded,sans-serif';c.fillText('Aa',860,330);c.globalAlpha=1;c.textAlign='start';c.textBaseline='alphabetic';
  }
  function sceneSocial(p){
    c.fillStyle='#0b0b10';c.fillRect(0,0,SW,SH);
    c.fillStyle='#fff';c.font='500 22px "Inter Tight",sans-serif';c.fillText('@yourbrand',380,66);rr(330,44,32,32,16,V);
    const cols=['#ff5fa2','#f3f1ec','#ff9b6b','#8f2f5e','#e9e4da','#141418','#ff9b6b','#ff5fa2','#f3f1ec'];
    cols.forEach((col,i)=>{const k=ease((p-i*.07)/.3);c.globalAlpha=k;const x=330+(i%3)*124,y=100+Math.floor(i/3)*124;rr(x,y+(1-k)*24,116,116,10,col);
      if(i===4&&k>.5){c.fillStyle='#141418';c.font='400 22px Unbounded,sans-serif';c.fillText('New',x+18,y+66)}
      if(i===0&&k>.5){c.fillStyle='#fff';c.beginPath();c.arc(x+58,y+58,22,0,7);c.fill()}});
    c.globalAlpha=ease((p-.7)/.2);rr(700,420,240,120,16,'#13131a');c.fillStyle='#8a8a93';c.font='500 18px "Inter Tight",sans-serif';c.fillText('This week',724,456);c.fillStyle='#fff';c.font='300 34px Unbounded,sans-serif';c.fillText('5 posts',724,510);
    c.globalAlpha=1;
  }
  function scenePerf(p){
    c.fillStyle='#0b0b10';c.fillRect(0,0,SW,SH);
    [['Impressions','48.2k'],['Clicks','3.1k'],['Cost per lead','₹42']].forEach(([l,v],i)=>{const k=ease((p-i*.08)/.3);c.globalAlpha=k;const x=60+i*310;rr(x,50,280,130,16,'#13131a');c.fillStyle='#8a8a93';c.font='500 20px "Inter Tight",sans-serif';c.fillText(l,x+24,92);c.fillStyle='#fff';c.font='300 46px Unbounded,sans-serif';c.fillText(v,x+24,152)});
    c.globalAlpha=1;
    for(let i=0;i<12;i++){const k=ease((p-.15-i*.03)/.3);const h=(60+i*22+Math.sin(i*1.7)*30)*k;rr(80+i*72,560-h,44,h,6,i===11?V:'#24242c')}
    const pts=[];for(let i=0;i<12;i++)pts.push([102+i*72,520-(i*26+Math.sin(i*1.3)*18)]);
    const n=Math.floor(pts.length*ease((p-.4)/.5));
    if(n>1){c.beginPath();pts.slice(0,n).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle='#fff';c.lineWidth=4;c.stroke();const e=pts[n-1];c.fillStyle=V;c.beginPath();c.arc(e[0],e[1],9,0,7);c.fill()}
    c.fillStyle='#55555d';c.font='500 16px "Inter Tight",sans-serif';c.fillText('Sample data',60,600);
  }
  const scenes=[sceneWeb,sceneApp,sceneBrand,sceneSocial,scenePerf];

  // ---------- DOM refs for scroll ----------
  const story=document.getElementById('story'),hl=document.getElementById('hl'),hr=document.getElementById('hr'),hfoot=document.getElementById('hfoot'),fly=document.getElementById('fly'),nav=document.getElementById('nav');
  const caps=[...document.querySelectorAll('.cap')],prog=document.getElementById('prog'),bars=[...prog.querySelectorAll('i')];
  const say=document.getElementById('say'),words=[...document.querySelectorAll('#sayp span')],marq=document.getElementById('marq');
  const secP=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};

  let P=0;
  function onScroll(){
    const y=scrollY;P=secP(story);
    nav.classList.toggle('solid',y>innerHeight*5.6);
    const a=ease(P/0.1);
    const blur=a*14,op=1-a;
    hl.style.transform=`translateX(${-a*140}px) rotateY(${a*48}deg) translateZ(${-a*200}px)`;hl.style.filter=`blur(${blur}px)`;hl.style.opacity=op;
    hr.style.transform=`translateX(${a*140}px) rotateY(${-a*48}deg) translateZ(${-a*200}px)`;hr.style.filter=`blur(${blur}px)`;hr.style.opacity=op;
    hfoot.style.opacity=1-ease(P/0.05);
    // captions + progress
    const NS=5,sp=(P-0.12)/0.64,idx=Math.floor(clamp(sp,0,.9999)*NS);
    const showCaps=P>0.11&&P<0.8;
    caps.forEach((cp,i)=>cp.classList.toggle('on',showCaps&&i===idx));
    prog.style.opacity=showCaps?1:0;
    bars.forEach((b,i)=>b.style.transform=`scaleY(${clamp(sp*NS-i)})`);
    fly.style.opacity=clamp((P-0.93)/0.07);
    // statement words
    const wp=secP(say);const lit=Math.floor(wp*1.25*words.length);words.forEach((w,i)=>w.classList.toggle('lit',i<lit));
    // marquee tied to scroll
    marq.style.transform=`translateX(${-(y*0.35)%(marq.scrollWidth/3)}px)`;
  }
  if(lenis){lenis.on('scroll',onScroll);const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

  // ---------- 3D ----------
  const cv=document.getElementById('gl');
  let R;
  try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}
  catch(e){document.documentElement.classList.add('nogl');return}
  R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputEncoding=THREE.sRGBEncoding;
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.05,100);
  const tex=new THREE.CanvasTexture(sc);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
  const body=new THREE.MeshStandardMaterial({color:0x101014,metalness:.85,roughness:.32});
  const edgeV=new THREE.LineBasicMaterial({color:0xff7ab4,transparent:true,opacity:.95});
  const edgeW=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.35});
  const L=new THREE.Group();S.add(L);
  const BW=3.4,BD=2.3,BH=.09;
  const base=new THREE.Mesh(new THREE.BoxGeometry(BW,BH,BD),body);L.add(base);base.add(new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry),edgeV));
  const kb=new THREE.Mesh(new THREE.PlaneGeometry(BW*.82,BD*.42),new THREE.MeshStandardMaterial({color:0x07070a,roughness:.8}));kb.rotation.x=-Math.PI/2;kb.position.set(0,BH/2+.002,-.25);L.add(kb);
  const keyM=new THREE.MeshStandardMaterial({color:0x15151b,roughness:.6}),keyG=new THREE.PlaneGeometry(.17,.14);
  for(let r=0;r<5;r++)for(let k=0;k<13;k++){const m=new THREE.Mesh(keyG,keyM);m.rotation.x=-Math.PI/2;m.position.set(-1.29+k*.215,BH/2+.004,-.62+r*.19);L.add(m)}
  const pad=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.62),new THREE.MeshStandardMaterial({color:0x0c0c10,roughness:.5}));pad.rotation.x=-Math.PI/2;pad.position.set(0,BH/2+.003,.68);L.add(pad);pad.add(new THREE.LineSegments(new THREE.EdgesGeometry(pad.geometry),edgeW));
  const hinge=new THREE.Group();hinge.position.set(0,BH/2,-BD/2);L.add(hinge);
  const LH=2.2,LT=.06;
  const lid=new THREE.Mesh(new THREE.BoxGeometry(BW,LH,LT),body);lid.position.set(0,LH/2,0);hinge.add(lid);lid.add(new THREE.LineSegments(new THREE.EdgesGeometry(lid.geometry),edgeV));
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(BW*.92,LH*.9),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));scr.position.set(0,LH/2+.02,LT/2+.002);hinge.add(scr);
  const gc=document.createElement('canvas');gc.width=gc.height=256;const gx=gc.getContext('2d');const gg=gx.createRadialGradient(128,128,0,128,128,128);gg.addColorStop(0,'rgba(255,110,175,.42)');gg.addColorStop(.35,'rgba(255,110,175,.16)');gg.addColorStop(.7,'rgba(255,110,175,.04)');gg.addColorStop(1,'rgba(255,110,175,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(gc),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));glow.scale.set(8,6,1);glow.position.set(0,LH/2,-.6);hinge.add(glow);
  const fl=new THREE.Sprite(glow.material.clone());fl.scale.set(8,1.6,1);fl.position.set(0,-.35,0);fl.material.opacity=.35;L.add(fl);
  S.add(new THREE.AmbientLight(0x404050,.6));
  const kL=new THREE.DirectionalLight(0xff6fae,2.2);kL.position.set(-4,3,2);S.add(kL);
  const rL=new THREE.DirectionalLight(0xffffff,1.1);rL.position.set(5,2,-3);S.add(rL);
  const tL=new THREE.PointLight(0xffa6cb,1.4,8);tL.position.set(0,2.5,2.5);S.add(tL);

  let narrow=false;
  function size(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();narrow=w<900}
  new ResizeObserver(size).observe(cv);size();

  let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  const t0=performance.now();let autoScene=0,autoStart=0,lastKey='';
  const tilt=.18,scrC=new THREE.Vector3(0,BH/2+(LH/2)*Math.cos(tilt),-BD/2-(LH/2)*Math.sin(tilt)),nrm=new THREE.Vector3(0,Math.sin(tilt),Math.cos(tilt));
  const camPos=new THREE.Vector3(),camLook=new THREE.Vector3(),v1=new THREE.Vector3(),v2=new THREE.Vector3();
  let sP=0;
  function frame(now){
    const t=reduce?20:(now-t0)/1000;
    sP+= (P-sP)*.12;const p=reduce?P:sP;
    const rise=ease(t/1.6),open=ease((t-.7)/1.6),on=ease((t-1.9)/.8);
    const a=ease(p/0.12);              // hero -> story
    const z=eio((p-0.8)/0.2);          // fly into the screen
    const side=narrow?0:-1.55;
    // laptop pose
    const sway=reduce?-.25:Math.sin(t*.25)*.32;
    L.position.x=lerp(0,side,a)*(1-z);
    L.position.y=-1.2+rise*1.2+(reduce?0:Math.sin(t*.8)*.06)*(1-a);
    L.rotation.y=lerp(-.5+rise*.5+sway+mx*.25,narrow?0:.42,a)*(1-z);
    L.rotation.x=lerp(.08+my*.08,0,a);
    hinge.rotation.x=-Math.PI/2*(1-open)-tilt*open;
    // camera path
    v1.set(0,3.2,narrow?12.5:12);v2.set(0,2.1,narrow?10.5:8.4);camPos.lerpVectors(v1,v2,a);
    v1.set(0,narrow?.2:.55,0);v2.set(L.position.x*.55,1,-.6);camLook.lerpVectors(v1,v2,a);
    if(z>0){
      const tgt=scrC.clone();
      const endPos=tgt.clone().add(nrm.clone().multiplyScalar(narrow?3.4:1.85));
      camPos.lerp(endPos,z);camLook.lerp(tgt,z);
    }
    cam.position.copy(camPos);cam.lookAt(camLook);
    scr.material.color.setScalar(.15+.85*on);glow.material.opacity=on*(.8+.2*Math.sin(t*1.7))*(1-z);
    edgeV.opacity=(.55+.4*Math.max(0,Math.sin(t*1.3)))*(1-z*.8);
    // screen content
    if(t>1.9){
      if(p<0.11&&!reduce){ // autoplay before scrolling
        if(!autoStart)autoStart=now;const d=4200;let q=(now-autoStart)/d;if(q>=1){autoScene=(autoScene+1)%scenes.length;autoStart=now;q=0}
        scenes[autoScene](q);tex.needsUpdate=true;
      }else{
        const sp=clamp((p-0.12)/0.64,0,.9999),i=Math.floor(sp*scenes.length),q=sp*scenes.length-i;
        const key=i+':'+q.toFixed(3);
        if(reduce){sceneSite(1);tex.needsUpdate=true}
        else if(key!==lastKey||i===0){scenes[i](q*1.4);tex.needsUpdate=true;lastKey=key}
      }
    }else{c.fillStyle='#000';c.fillRect(0,0,SW,SH);tex.needsUpdate=true}
    const vis=story.getBoundingClientRect().bottom>0;
    if(vis)R.render(S,cam);
    requestAnimationFrame(frame);
  }
  Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))]).then(()=>requestAnimationFrame(frame));
})();
