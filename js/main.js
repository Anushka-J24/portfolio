/* Anushka portfolio homepage. Plain JavaScript, no build step. */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const ease=t=>1-Math.pow(1-clamp(t),3);
  const eio=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
  const lerp=(a,b,t)=>a+(b-a)*t;

  // ---------- content ----------
  const cardsData=[
    ['Website','Websites designed around your brand and built to load fast, rank on Google and bring in enquiries.',
     `<path d="M40 120 L130 75 L220 120 L130 165 Z"/><path d="M40 120 v10 L130 175 L220 130 v-10"/><path class="draw" d="M75 108 L75 40 L170 -8 L170 60"/><path class="draw hl" d="M75 40 L170 -8"/><path class="draw" d="M88 50 L140 24 M88 62 L125 44 M88 80 L155 46 L155 64 L88 98 Z"/>`],
    ['App','Clean, intuitive app screens from first idea to clickable prototype, ready for your developers.',
     `<ellipse cx="130" cy="140" rx="80" ry="28"/><path d="M50 140 v10 a80 28 0 0 0 160 0 v-10"/><path class="draw" d="M100 130 L100 20 Q100 8 112 8 L148 8 Q160 8 160 20 L160 130 Q160 142 148 142 L112 142 Q100 142 100 130Z"/><path class="draw hl" d="M112 30 h36 M112 44 h24"/><path class="draw" d="M112 60 h36 v28 h-36 Z M112 100 h36 M112 112 h20"/>`],
    ['Brand development','Logo, colours, typography and voice, built as one system that looks right everywhere.',
     `<path d="M40 130 L130 85 L220 130 L130 175 Z"/><path d="M40 130 v10 L130 185 L220 140 v-10"/><circle class="draw hl" cx="130" cy="50" r="34"/><path class="draw" d="M112 66 L130 28 L148 66 M118 54 h24"/><path class="draw" d="M70 122 l18 -9 l18 9 l-18 9 Z M112 101 l18 -9 l18 9 l-18 9 Z M154 122 l18 -9 l18 9 l-18 9 Z"/>`],
    ['Social media','Strategy, post design and a monthly calendar, so your brand shows up consistently.',
     `<path d="M40 130 L130 85 L220 130 L130 175 Z"/><path d="M40 130 v10 L130 185 L220 140 v-10"/><path class="draw" d="M86 30 h28 v28 h-28 Z M116 30 h28 v28 h-28 Z M146 30 h28 v28 h-28 Z M86 60 h28 v28 h-28 Z M146 60 h28 v28 h-28 Z"/><path class="draw hl" d="M116 60 h28 v28 h-28 Z"/><path class="draw hl" d="M130 118 c-8 -8 -18 -2 -12 6 l12 12 l12 -12 c6 -8 -4 -14 -12 -6 Z"/>`],
    ['Performance marketing','Campaigns on Meta and Google, tested and tracked, so you know what each rupee brings back.',
     `<path d="M40 130 L130 85 L220 130 L130 175 Z"/><path d="M40 130 v10 L130 185 L220 140 v-10"/><path class="draw" d="M80 128 v-20 l14 -7 v20 M110 113 v-40 l14 -7 v40 M140 98 v-60 l14 -7 v60"/><path class="draw hl" d="M70 70 Q110 60 125 40 T190 10"/><circle class="draw hl" cx="190" cy="10" r="5"/>`]
  ];
  document.getElementById('cards').innerHTML=cardsData.map((d,i)=>`<div class="card rv" style="transition-delay:${i*.1}s"><svg viewBox="0 -15 260 210" aria-hidden="true">${d[2]}</svg><div><h4 class="wide">${d[0]}</h4><p>${d[1]}</p></div></div>`).join('');
  const sayTxt='One person, every step. From the first sketch, to the brand, to the launch, to the people who find it.';
  document.getElementById('sayp').innerHTML=sayTxt.split(' ').map(w=>`<span${/sketch|launch|brand|find/.test(w)?' class="v"':''}>${w}</span>`).join(' ');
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
  // ---------- screen designs (sample brands, drawn on a canvas so they stay sharp in 3D) ----------
  const SW=1024,SH=640,KS=2,sc=document.createElement('canvas');sc.width=SW*KS;sc.height=SH*KS;const c=sc.getContext('2d');c.setTransform(KS,0,0,KS,0,0);
  const {sceneSite,sceneApp,sceneBrand,sceneSocial,scenePerf}=window.AScreens(c,SW,SH),sceneWeb=sceneSite;
  // ---------- screen chrome: a thin menu bar so each screen reads like a real device ----------
  function bar(){
    c.fillStyle='rgba(10,7,9,.72)';c.fillRect(0,0,SW,22);
    c.fillStyle='#f7eef2';c.font='600 12px "Inter Tight",sans-serif';c.fillText('Studio',16,15);
    c.fillStyle='rgba(247,238,242,.72)';c.font='500 12px "Inter Tight",sans-serif';['File','Edit','View','Window'].forEach((w,i)=>c.fillText(w,70+i*48,15));
    let tm='';try{tm=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})}catch(e){}
    c.textAlign='right';c.fillText(tm,SW-16,15);c.textAlign='start';
  }
  function draw(fn,q){c.save();c.translate(0,22);c.scale(1,(SH-22)/SH);fn(q);c.restore();bar()}
  const scenes=[sceneWeb,sceneApp,sceneBrand,sceneSocial,scenePerf];

  // ---------- splash: wordmark + animated mark, then it melts into the scene ----------
  try{history.scrollRestoration='manual'}catch(e){}scrollTo(0,0);
  const splash=document.getElementById('splash');
  const seen=(()=>{try{return sessionStorage.getItem('splash')==='1'}catch(e){return false}})();
  const SPLASH_HOLD=reduce?0:2.35;   // seconds before the splash opens
  let lenisRef=null;
  function openSplash(){
    if(!splash){return}
    try{sessionStorage.setItem('splash','1')}catch(e){}
    if(SPLASH_HOLD===0){splash.remove();document.documentElement.classList.remove('locked');return}
    splash.classList.add('out');
    const t1=performance.now(),D=1250;
    (function step(n){const k=eio((n-t1)/D),r=k*160;
      const m=`radial-gradient(circle at 50% 50%, transparent ${r}vmax, #000 ${r+0.5}vmax)`;
      splash.style.webkitMaskImage=m;splash.style.maskImage=m;
      if(k<1)requestAnimationFrame(step);else{splash.remove()}
      if(k>.35){document.documentElement.classList.remove('locked');if(lenisRef)lenisRef.start()}
    })(t1);
  }
  if(splash){
    if(SPLASH_HOLD===0)splash.remove();
    else{document.documentElement.classList.add('locked');setTimeout(openSplash,SPLASH_HOLD*1000)}
  }
  const T0=SPLASH_HOLD+.15; // the 3D intro starts as the splash opens

  // ---------- headline: letters for the reveal ----------
  ['hl','hr'].forEach((id,k)=>{const s=document.querySelector('#'+id+' span');if(!s)return;const t=s.textContent;s.textContent='';s.setAttribute('aria-label',t);
    [...t].forEach((ch,i)=>{const e=document.createElement('em');e.textContent=ch;e.setAttribute('aria-hidden','true');e.style.animationDelay=(T0+1.1+k*.3+i*.03)+'s';e.style.backgroundPosition=(((k*t.length+i)/(2*t.length))*100)+'% 0';s.appendChild(e)})});
  document.querySelectorAll('.hfoot .fade').forEach((el,i)=>el.style.animationDelay=(T0+1.9+i*.4)+'s');
  document.documentElement.style.setProperty('--t0',T0+'s');

  // ---------- DOM refs for scroll ----------
  const story=document.getElementById('story'),hl=document.getElementById('hl'),hr=document.getElementById('hr'),hfoot=document.getElementById('hfoot'),fly=document.getElementById('fly'),nav=document.getElementById('nav');
  const caps=[...document.querySelectorAll('.cap')],prog=document.getElementById('prog'),bars=[...prog.querySelectorAll('i')];
  const say=document.getElementById('say'),words=[...document.querySelectorAll('#sayp span')],marq=document.getElementById('marq');
  const secP=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))};
  // story phases (share of the pinned story section)
  const PH={hero:.1,zoom:[.1,.22],slides:[.22,.8],out:[.8,1]};
  const slideP=p=>clamp((p-PH.slides[0])/(PH.slides[1]-PH.slides[0]),0,.9999);

  let P=0;
  function onScroll(){
    const y=scrollY;P=secP(story);
    nav.classList.toggle('solid',y>innerHeight*5.6);
    const a=ease(P/PH.hero);
    const blur=a*14,op=1-a;
    hl.style.transform=`translateY(${-a*60}px)`;hl.style.filter=`blur(${blur}px)`;hl.style.opacity=op;
    hr.style.transform=`translateY(${-a*40}px)`;hr.style.filter=`blur(${blur}px)`;hr.style.opacity=op;
    hfoot.style.opacity=1-ease(P/0.05);
    const NS=5,sp=slideP(P),idx=Math.floor(sp*NS);
    const showCaps=P>PH.slides[0]-.01&&P<PH.slides[1];
    caps.forEach((cp,i)=>cp.classList.toggle('on',showCaps&&i===idx));
    prog.style.opacity=showCaps?1:0;
    bars.forEach((b,i)=>b.style.transform=`scaleY(${clamp(((P-PH.slides[0])/(PH.slides[1]-PH.slides[0]))*NS-i)})`);
    fly.style.opacity=clamp((P-0.94)/0.06);
    const wp=secP(say);const lit=Math.floor(wp*1.25*words.length);words.forEach((w,i)=>w.classList.toggle('lit',i<lit));
    marq.style.transform=`translateX(${-(y*0.35)%(marq.scrollWidth/3)}px)`;
  }
  if(lenis){lenisRef=lenis;if(document.documentElement.classList.contains('locked'))lenis.stop();lenis.on('scroll',onScroll);const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

  // glass cards catch a light that follows the pointer
  document.querySelectorAll('.card').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));

  // ---------- 3D ----------
  const cv=document.getElementById('gl');
  let R;
  try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}
  catch(e){document.documentElement.classList.add('nogl');return}
  R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.outputEncoding=THREE.sRGBEncoding;
  R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.setClearColor(0x000000,0);
  const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.05,120);
  const BG=new THREE.Color(0x0e0a0c);S.fog=new THREE.FogExp2(BG,.055);
  const srgb=t=>{t.encoding=THREE.sRGBEncoding;return t};

  // studio environment for the chrome: plum room with rose and champagne softboxes
  (function(){
    const E=new THREE.Scene();
    E.add(new THREE.Mesh(new THREE.BoxGeometry(30,20,30),new THREE.MeshBasicMaterial({color:0x0a0507,side:THREE.BackSide})));
    const box=(w,h,col,x,y,z,ry,rx)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);E.add(m)};
    box(10,4,0xfff0e8,-8,6,-4,.9,.4);box(1.2,10,0xffffff,-6,0,-8,.5);       // big warm softbox, top left
    box(2,12,0xfff3ea,12,1,2,-1.57);       // tall champagne strip, right
    box(14,3,0x9a3654,0,-8,0,0,-1.57);     // wine bounce from below
    box(6,1.2,0xffffff,4,7,-9,0,.3);       // thin white kicker
    box(3,8,0xe8a090,-12,0,6,1.57);        // rose fill, left back
    box(8,2,0x5a1f33,0,3,13,3.14);         // dark plum behind camera
    const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(E,.035).texture;pm.dispose();
  })();

  // chrome rose-gold "A" monogram, extruded with a soft bevel
  function aShape(){
    const s=new THREE.Shape();
    s.moveTo(-1.05,-1.25);s.lineTo(-.3,1.25);s.lineTo(.3,1.25);s.lineTo(1.05,-1.25);s.lineTo(.58,-1.25);s.lineTo(.4,-.62);s.lineTo(-.4,-.62);s.lineTo(-.58,-1.25);s.closePath();
    const h=new THREE.Path();h.moveTo(-.27,-.2);h.lineTo(0,.72);h.lineTo(.27,-.2);h.closePath();s.holes.push(h);return s;
  }
  const chrome=new THREE.MeshPhysicalMaterial({color:0xf7d2c2,metalness:1,roughness:.045,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6});
  const aGeo=new THREE.ExtrudeGeometry(aShape(),{depth:.42,bevelEnabled:true,bevelThickness:.12,bevelSize:.075,bevelSegments:10,curveSegments:8});aGeo.center();
  const mono=new THREE.Group();const A=new THREE.Mesh(aGeo,chrome);mono.add(A);S.add(mono);
  // ring around the monogram
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.95,.035,24,160),chrome);mono.add(ring);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.25,.012,16,160),new THREE.MeshPhysicalMaterial({color:0xe8b4a8,metalness:1,roughness:.2,envMapIntensity:1.2}));mono.add(ring2);
  // soft glow behind it
  const sprite=(r,g,b,a0)=>{const k=document.createElement('canvas');k.width=k.height=256;const x=k.getContext('2d');const gg=x.createRadialGradient(128,128,0,128,128,128);gg.addColorStop(0,`rgba(${r},${g},${b},${a0})`);gg.addColorStop(.35,`rgba(${r},${g},${b},${a0*.35})`);gg.addColorStop(.75,`rgba(${r},${g},${b},${a0*.06})`);gg.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=gg;x.fillRect(0,0,256,256);return srgb(new THREE.CanvasTexture(k))};
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:sprite(232,140,140,.32),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false,fog:false}));halo.scale.set(7.5,7.5,1);halo.position.z=-1.2;mono.add(halo);

  // ---------- floating screens ----------
  // finished frames of each sample screen, drawn once into their own textures
  const thumbs=[sceneSite,sceneApp,sceneBrand,sceneSocial,scenePerf,sceneSite,sceneApp].map(fn=>{
    draw(fn,1.6);const k=document.createElement('canvas');k.width=640;k.height=400;const x=k.getContext('2d');
    x.beginPath();x.roundRect?x.roundRect(0,0,640,400,18):x.rect(0,0,640,400);x.clip();x.drawImage(sc,0,0,640,400);
    x.strokeStyle='rgba(246,220,207,.35)';x.lineWidth=3;x.stroke();
    const t=srgb(new THREE.CanvasTexture(k));t.anisotropy=4;return t});
  const panels=new THREE.Group();S.add(panels);
  const pGeo=new THREE.PlaneGeometry(2.4,1.5);const plist=[];
  const RAD=11;
  for(let row=-2;row<=2;row++)for(let i=0;i<14;i++){
    const th=(i/14)*Math.PI*2+(row%2?Math.PI/14:0);
    const front=Math.abs(Math.atan2(Math.sin(th),Math.cos(th)))<.55;   // keep the centre clear
    if(front&&Math.abs(row)<=1)continue;
    const m=new THREE.Mesh(pGeo,new THREE.MeshBasicMaterial({map:thumbs[(i*3+row+14)%thumbs.length],transparent:true,toneMapped:false}));
    const y=row*2.3,rr=RAD+(Math.sin(i*7.1+row)*1.4);
    m.position.set(Math.sin(th)*rr,y,-Math.cos(th)*rr);m.lookAt(0,y*.6,0);
    m.userData={th,y,rr,ph:Math.random()*6.28,tilt:(Math.random()-.5)*.35,q:m.quaternion.clone()};
    m.material.color.setScalar(.82);
    panels.add(m);plist.push(m);
  }

  // ---------- hero screen: flies in and becomes the stage for the service slides ----------
  const tex=srgb(new THREE.CanvasTexture(sc));tex.anisotropy=R.capabilities.getMaxAnisotropy();
  const HW=4.8,HH=3;
  const hero=new THREE.Group();S.add(hero);
  const heroM=new THREE.MeshBasicMaterial({map:tex,toneMapped:false,transparent:true,fog:false});
  // rounded screen via alpha mask
  const am=document.createElement('canvas');am.width=480;am.height=300;const ax=am.getContext('2d');ax.fillStyle='#000';ax.fillRect(0,0,480,300);ax.fillStyle='#fff';ax.beginPath();ax.roundRect?ax.roundRect(0,0,480,300,14):ax.rect(0,0,480,300);ax.fill();
  heroM.alphaMap=new THREE.CanvasTexture(am);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(HW,HH),heroM);hero.add(scr);
  // thin chrome frame around it
  const fr=new THREE.Mesh(new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape(),w=HW/2+.07,h=HH/2+.07,r=.12;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const o=new THREE.Path(),iw=HW/2,ih=HH/2;o.moveTo(-iw,-ih);o.lineTo(-iw,ih);o.lineTo(iw,ih);o.lineTo(iw,-ih);o.closePath();s.holes.push(o);return s})(),{depth:.06,bevelEnabled:true,bevelThickness:.02,bevelSize:.015,bevelSegments:4}),chrome);
  fr.position.z=-.04;hero.add(fr);
  const heroGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:sprite(240,170,160,.35),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false,fog:false}));heroGlow.scale.set(12,8,1);heroGlow.position.z=-.6;hero.add(heroGlow);

  // drifting light particles
  const NP=reduce?0:420,pp=new Float32Array(NP*3),pv=[];for(let i=0;i<NP;i++){const a=Math.random()*6.28,r=2+Math.random()*12;pp[i*3]=Math.sin(a)*r;pp[i*3+1]=(Math.random()-.5)*12;pp[i*3+2]=-Math.cos(a)*r;pv.push(.3+Math.random()*.7)}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const dust=new THREE.Points(pg,new THREE.PointsMaterial({map:sprite(255,226,214,.9),size:.08,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:0,toneMapped:false}));S.add(dust);

  // ---------- layout ----------
  let narrow=false,W=1,H=1;
  function size(){W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();narrow=W<900}
  addEventListener('resize',size);size();
  const vis=d=>{const h=2*d*Math.tan(THREE.MathUtils.degToRad(cam.fov/2));return {h,w:h*cam.aspect}};

  let mx=0,my=0,smx=0,smy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  const tStart=performance.now();
  let autoScene=0,autoStart=0,lastKey='',sP=0,cleared=false;
  let shown=-1,flipFrom=-1,flipStart=-1e9;
  const v1=new THREE.Vector3(),v2=new THREE.Vector3();

  function frame(now){
    requestAnimationFrame(frame);
    const t=reduce?40:(now-tStart)/1000-T0;     // intro clock starts when the splash opens
    sP+=(P-sP)*.1;const p=reduce?P:sP;
    smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
    const inStory=story.getBoundingClientRect().bottom>0;
    cv.style.opacity=String(1-clamp((p-.93)/.06));
    if(!inStory||p>.995){if(!cleared){R.clear();cleared=true}return}
    cleared=false;

    // intro: the space fades up and the monogram flies in from deep space
    const intro=eio(t/2.2),lit=ease(t/1.6);
    chrome.envMapIntensity=.2+1.9*lit;
    dust.material.opacity=.7*lit;
    if(NP){for(let i=0;i<NP;i++){pp[i*3+1]+=pv[i]*.0025;if(pp[i*3+1]>6)pp[i*3+1]=-6}pg.attributes.position.needsUpdate=true}

    const zoom=eio((p-PH.zoom[0])/(PH.zoom[1]-PH.zoom[0]));
    const out=eio((p-PH.out[0])/(PH.out[1]-PH.out[0]));
    const heroX=narrow?0:2.3;

    // camera: gentle drift plus pointer parallax, then pushes forward through the space
    cam.position.set(smx*.6,-smy*.4,6+(1-intro)*4-zoom*1.5+out*3);
    cam.lookAt(smx*.3,-smy*.2,-4);

    // monogram
    const mz=-3.2-(1-intro)*30;
    mono.position.set(lerp(heroX,heroX+1.2,zoom),lerp(narrow?1.05:0,3.5,zoom)+Math.sin(t*.8)*.08,mz-zoom*6);
    mono.rotation.y=(reduce?.4:t*.45)+smx*.8+(1-intro)*4;
    mono.rotation.x=.12+smy*.3;
    A.rotation.y=Math.sin(t*.6)*.25;
    ring.rotation.x=Math.PI/2+Math.sin(t*.5)*.4;ring.rotation.y=t*.3;
    ring2.rotation.x=Math.PI/2.4;ring2.rotation.z=-t*.2;
    const ms=narrow?.62:1;mono.scale.setScalar(ms*(1-zoom*.35));
    halo.material.opacity=lit*(1-zoom*.6);
    chrome.opacity=1;

    // floating screens: slow orbit, spin faster while zooming (motion feel)
    panels.rotation.y=(reduce?0:t*.035)+p*3.2+smx*.15;
    panels.position.z=6-intro*0+zoom*2;
    plist.forEach((m,i)=>{const u=m.userData;m.position.y=u.y+Math.sin(t*.5+u.ph)*.15;m.quaternion.copy(u.q);m.rotateZ(u.tilt+Math.sin(t*.3+u.ph)*.03);
      m.material.opacity=lit*(1-out*.9)*(1-zoom*.35)});

    // hero screen
    const d=narrow?6.2:5.2,vv=vis(d);
    const fitW=narrow?vv.w*.9:vv.w*.6,sc1=Math.min(fitW/HW,(vv.h*(narrow?.46:.74))/HH);
    const targetX=cam.position.x+(narrow?0:vv.w*.15),targetY=cam.position.y+(narrow?vv.h*.17:-vv.h*.035),targetZ=cam.position.z-d;
    v1.set(heroX*.5,0,-40);v2.set(targetX,targetY,targetZ);
    hero.position.lerpVectors(v1,v2,zoom);
    if(out>0){v1.set(targetX,targetY,targetZ);v2.set(-1,1,-30);hero.position.lerpVectors(v1,v2,out)}
    const sOut=lerp(1,.3,out);hero.scale.setScalar(lerp(.6,sc1,zoom)*sOut);
    // per-slide transition: a quick card turn between services
    const NS=scenes.length,sp=slideP(p),idx=Math.floor(sp*NS),q=sp*NS-idx;
    if(shown!==idx&&p>PH.slides[0]){if(shown>=0){flipFrom=shown;flipStart=now}shown=idx}
    const fk=(now-flipStart)/700;
    let ry=lerp(-.9,narrow?0:-.1,zoom)+smx*.1,showIdx=idx,showQ=q;
    if(fk<1&&!reduce){if(fk<.5){ry+=eio(fk/.5)*Math.PI/2;showIdx=flipFrom;showQ=1}else{ry-=(1-eio((fk-.5)/.5))*Math.PI/2}}
    hero.rotation.set(lerp(.25,0,zoom)-smy*.05,ry+out*1.2,lerp(-.08,0,zoom));
    heroM.opacity=clamp((p-PH.zoom[0]+.02)/.04)*(1-clamp((out-.7)/.3));
    fr.visible=heroM.opacity>0;heroGlow.material.opacity=heroM.opacity*.8;

    // what the hero screen shows
    if(heroM.opacity>0){
      if(p<PH.slides[0]){ // still flying in: keep the first slide playing
        if(!autoStart)autoStart=now;draw(scenes[0],((now-autoStart)/3000)%1.4);tex.needsUpdate=true;
      }else{
        const k=showIdx+':'+showQ.toFixed(3);
        if(reduce){draw(scenes[idx],1.4);tex.needsUpdate=true}
        else if(k!==lastKey||showIdx===0){draw(scenes[showIdx],Math.min(1.4,showQ*1.6));tex.needsUpdate=true;lastKey=k}
      }
    }
    R.render(S,cam);
  }
  Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))]).then(()=>requestAnimationFrame(frame));
})();
