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
  // ---------- screen designs (sample brands, drawn on a canvas so they stay sharp in 3D) ----------
  const SW=1024,SH=640,KS=2,sc=document.createElement('canvas');sc.width=SW*KS;sc.height=SH*KS;const c=sc.getContext('2d');c.setTransform(KS,0,0,KS,0,0);
  const V='#e8b4a8',INK='#1d1417',CREAM='#f6efe9',WINE='#6e2d3d',ROSE='#d99a8a';
  const F=(w,s,f)=>`${w} ${s}px ${f==='d'?'Unbounded':'"Inter Tight"'},sans-serif`;
  function rr(x,y,w,h,r,f){c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(f){c.fillStyle=f;c.fill()}}
  function txt(t,x,y,font,col,al){c.font=font;c.fillStyle=col;c.textAlign=al||'left';c.fillText(t,x,y);c.textAlign='left'}
  function lg(x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
  function shadow(b,y,col){c.shadowColor=col||'rgba(40,10,20,.28)';c.shadowBlur=b;c.shadowOffsetY=y}
  function noShadow(){c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0}
  const ap=(p,k,d)=>ease((p-k)/(d||.22));          // appear progress for an element starting at k
  function show(p,k,fn,dy){const a=ap(p,k);if(a<=0)return;c.save();c.globalAlpha=a;c.translate(0,(1-a)*(dy||18));fn();c.restore()}
  // a skincare bottle, used across the sample brand
  function bottle(x,y,w,h,body,label,cap){
    shadow(24,14);rr(x,y+h*.18,w,h*.82,w*.22,body);noShadow();
    rr(x+w*.28,y,w*.44,h*.2,6,cap||'#2a1a1f');
    rr(x+w*.12,y+h*.42,w*.76,h*.3,6,'rgba(255,255,255,.88)');
    txt(label,x+w/2,y+h*.56,F(600,Math.max(9,w*.13)),INK,'center');
    txt('SERUM',x+w/2,y+h*.65,F(500,Math.max(7,w*.08)),'#8a6b72','center');
    c.fillStyle='rgba(255,255,255,.25)';rr(x+w*.1,y+h*.24,w*.1,h*.6,6,'rgba(255,255,255,.28)');
  }

  // 01 website: a boutique skincare landing page
  function sceneSite(p){
    c.fillStyle=CREAM;c.fillRect(0,0,SW,SH);
    show(p,0,()=>{txt('Maison Rosé',48,54,F(400,20,'d'),INK);
      ['Shop','Rituals','Our story','Journal'].forEach((t,i)=>txt(t,420+i*96,52,F(500,15),'#5a474c'));
      rr(866,30,110,36,18,INK);txt('Bag (2)',921,53,F(600,14),'#fff','center')},-10);
    show(p,.12,()=>{txt('NEW  ·  THE GLOW EDIT',48,150,F(600,13),'#a0646f');
      txt('Skin that',46,214,F(300,54,'d'),INK);txt('glows from',46,276,F(300,54,'d'),INK);txt('within.',46,338,F(300,54,'d'),WINE)});
    show(p,.28,()=>{txt('Clean, small-batch serums made with',48,388,F(400,17),'#5a474c');txt('Indian botanicals. Kind to every skin type.',48,412,F(400,17),'#5a474c')});
    show(p,.38,()=>{rr(48,446,170,52,26,WINE);txt('Shop the edit  →',133,478,F(600,15),'#fff','center');
      rr(232,446,150,52,26,null);c.strokeStyle='#cbb4b6';c.lineWidth=1.5;c.stroke();txt('Our rituals',307,478,F(600,15),INK,'center')});
    show(p,.48,()=>{['Free shipping across India','Cruelty free','Dermatologist tested'].forEach((t,i)=>{c.fillStyle=WINE;c.beginPath();c.arc(54+i*178,548,4,0,7);c.fill();txt(t,64+i*178,553,F(500,13),'#6d5a5f')})});
    // hero visual: arch with product
    show(p,.18,()=>{shadow(40,20,'rgba(110,45,61,.25)');c.save();c.beginPath();c.moveTo(560,600);c.lineTo(560,260);c.arc(752,260,192,Math.PI,0);c.lineTo(944,600);c.closePath();
      c.fillStyle=lg(560,100,944,600,['#f3cfc4','#e2a596','#b86b6a']);c.fill();c.restore();noShadow();
      c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.arc(700,190,60,0,7);c.fill()},30);
    show(p,.34,()=>{bottle(640,300,96,230,lg(0,300,0,530,['#7a3245','#4e1d2b']),'GLOW','#e8c2b4');bottle(752,350,80,180,lg(0,350,0,530,['#f6e6dd','#e3c3b5']),'DEW')},40);
    show(p,.5,()=>{shadow(20,8);rr(820,460,150,74,14,'#fff');noShadow();txt('Glow Serum',836,488,F(600,14),INK);txt('₹1,450',836,514,F(500,14),'#a0646f');rr(930,486,28,28,14,WINE);txt('+',944,505,F(600,16),'#fff','center')});
  }

  // 02 app: three screens of a mindful-habits app
  function phone(x,y,w,h,draw){
    shadow(40,24,'rgba(0,0,0,.45)');rr(x,y,w,h,36,'#0d0a0b');noShadow();
    c.save();rr(x+7,y+7,w-14,h-14,30,null);c.clip();draw(x+7,y+7,w-14,h-14);c.restore();
    rr(x+w/2-38,y+16,76,20,10,'#0d0a0b');
  }
  function status(x,y,w,dark){const col=dark?'#fff':INK;txt('9:41',x+22,y+28,F(600,12),col);rr(x+w-48,y+18,24,11,3,col);rr(x+w-66,y+20,12,8,2,col)}
  function sceneApp(p){
    c.fillStyle=lg(0,0,SW,SH,['#2a1219','#140b0f']);c.fillRect(0,0,SW,SH);
    const g=c.createRadialGradient(512,330,20,512,330,460);g.addColorStop(0,'rgba(232,180,168,.25)');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,SW,SH);
    const W=232,H=480,Y=80;
    show(p,0,()=>phone(128,Y+30,W,H,(x,y,w,h)=>{c.fillStyle=lg(x,y,x,y+h,['#f7d9cf','#e8a99a']);c.fillRect(x,y,w,h);status(x,y,w);
      c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(x+w/2,y+150,70,0,7);c.fill();
      c.strokeStyle=WINE;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x+w/2,y+190);c.quadraticCurveTo(x+w/2-6,y+150,x+w/2,y+110);c.stroke();
      c.fillStyle=WINE;c.beginPath();c.ellipse(x+w/2-18,y+130,18,9,-.6,0,7);c.fill();c.beginPath();c.ellipse(x+w/2+18,y+120,18,9,.6,0,7);c.fill();
      txt('Grow one small',x+22,y+272,F(400,19,'d'),INK);txt('habit a day.',x+22,y+300,F(400,19,'d'),INK);
      txt('Gentle reminders, no pressure.',x+22,y+330,F(400,13),'#6d5a5f');
      rr(x+20,y+h-84,w-40,48,24,INK);txt('Get started',x+w/2,y+h-54,F(600,14),'#fff','center')}),40);
    show(p,.18,()=>phone(396,Y,W,H,(x,y,w,h)=>{c.fillStyle=CREAM;c.fillRect(x,y,w,h);status(x,y,w);
      txt('Good morning,',x+20,y+76,F(400,13),'#8a6b72');txt('Riya',x+20,y+102,F(400,22,'d'),INK);
      rr(x+16,y+122,w-32,124,20,WINE);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=9;c.beginPath();c.arc(x+w-56,y+184,30,0,7);c.stroke();
      c.strokeStyle='#f3cfc4';c.lineCap='round';c.beginPath();c.arc(x+w-56,y+184,30,-Math.PI/2,-Math.PI/2+Math.PI*2*.72*ap(p,.3,.5));c.stroke();
      txt('Today',x+32,y+158,F(500,12),'rgba(255,255,255,.7)');txt('5 of 7',x+32,y+192,F(400,22,'d'),'#fff');txt('habits done',x+32,y+214,F(500,12),'rgba(255,255,255,.7)');
      [['Morning walk','15 min','#e8b4a8',1],['Drink water','6 / 8 glasses','#cfe0d6',1],['Read','10 pages','#f1dcc2',0],['Journal','2 min','#e3d5ef',0]].forEach(([t,s,col,d],i)=>{const yy=y+262+i*58;
        rr(x+16,yy,w-32,48,14,'#fff');rr(x+26,yy+10,28,28,9,col);txt(t,x+64,yy+22,F(600,13),INK);txt(s,x+64,yy+38,F(400,11),'#8a6b72');
        c.strokeStyle=d?WINE:'#d8c8ca';c.lineWidth=2;c.beginPath();c.arc(x+w-38,yy+24,9,0,7);c.stroke();if(d){c.fillStyle=WINE;c.fill();c.strokeStyle='#fff';c.beginPath();c.moveTo(x+w-42,yy+24);c.lineTo(x+w-39,yy+27);c.lineTo(x+w-34,yy+21);c.stroke()}});
      rr(x,y+h-56,w,56,0,'#fff');['●','◆','▲','■'].forEach((s,i)=>txt(s,x+30+i*(w-60)/3,y+h-22,F(500,14),i===0?WINE:'#c9b8bb','center'))}),40);
    show(p,.34,()=>phone(664,Y+30,W,H,(x,y,w,h)=>{c.fillStyle='#1a1013';c.fillRect(x,y,w,h);status(x,y,w,true);
      txt('Your week',x+20,y+86,F(400,20,'d'),'#fff');txt('Streak: 12 days',x+20,y+110,F(500,12),'#e8b4a8');
      const vals=[.4,.65,.5,.85,.7,.95,.6];vals.forEach((v,i)=>{const bh=150*v*ap(p,.45+i*.03,.3);rr(x+22+i*27,y+290-bh,16,bh,8,i===5?'#e8b4a8':'#4a2a33');txt('MTWTFSS'[i],x+30+i*27,y+312,F(500,10),'#9c8a8f','center')});
      rr(x+16,y+336,w-32,92,18,'#2a1a1f');txt('Best time to focus',x+30,y+364,F(500,12),'#c9b2b8');txt('7:00 – 8:30 am',x+30,y+394,F(400,17,'d'),'#fff');txt('Based on your check-ins',x+30,y+414,F(400,11),'#8f7a80')}),40);
  }

  // 03 brand: identity board for a sample brand
  function sceneBrand(p){
    c.fillStyle='#120b0e';c.fillRect(0,0,SW,SH);
    show(p,0,()=>{rr(36,36,420,568,22,lg(36,36,456,604,['#f3cfc4','#d99a8a']));
      const cx=246,cy=250;c.strokeStyle=WINE;c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(cx,cy,92,-Math.PI/2,-Math.PI/2+Math.PI*2*ap(p,.05,.5));c.stroke();
      txt('L',cx+4,cy+40,F(300,120,'d'),WINE,'center');
      txt('Lumen',cx,430,F(300,44,'d'),INK,'center');txt('CANDLES  ·  HOME FRAGRANCE',cx,466,F(600,12),'#7a3a4a','center');
      txt('Sample brand identity',cx,568,F(500,12),'rgba(29,20,23,.6)','center')});
    [['#e8b4a8','Rose gold','#E8B4A8'],['#6e2d3d','Wine','#6E2D3D'],['#f6efe9','Chalk','#F6EFE9'],['#1d1417','Ink','#1D1417']].forEach(([col,n,h],i)=>
      show(p,.2+i*.07,()=>{const x=484+i*126;rr(x,36,112,150,16,col);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;rr(x,36,112,150,16,null);c.stroke();txt(n,x,212,F(600,13),'#f6efe9');txt(h,x,232,F(500,12),'#9c8a8f')}));
    show(p,.45,()=>{rr(484,262,240,170,16,'#1d1417');txt('Aa',508,350,F(300,72,'d'),'#f6efe9');txt('Unbounded Light',508,392,F(600,13),'#f6efe9');txt('Headlines',508,412,F(500,12),'#9c8a8f');
      rr(736,262,252,170,16,'#1d1417');txt('Aa',760,350,F(500,72),'#f6efe9');txt('Inter Tight',760,392,F(600,13),'#f6efe9');txt('Body text',760,412,F(500,12),'#9c8a8f')});
    show(p,.6,()=>{c.save();c.translate(610,530);c.rotate(-.06);shadow(30,16,'rgba(0,0,0,.5)');rr(-120,-62,240,124,10,CREAM);noShadow();
      txt('L',-92,-12,F(300,30,'d'),WINE);txt('Aditi Rao',-92,26,F(600,13),INK);txt('Founder',-92,44,F(400,11),'#8a6b72');c.restore();
      c.save();c.translate(850,525);c.rotate(.05);shadow(30,16,'rgba(0,0,0,.5)');rr(-115,-62,230,124,10,WINE);noShadow();txt('Light that',-90,-8,F(300,18,'d'),'#f6dccf');txt('feels like home.',-90,20,F(300,18,'d'),'#f6dccf');c.restore()});
  }

  // 04 social: an Instagram-style profile grid + content calendar
  function post(x,y,s,i){
    c.save();rr(x,y,s,s,6,null);c.clip();
    if(i===0){c.fillStyle=lg(x,y,x+s,y+s,['#f3cfc4','#d99a8a']);c.fillRect(x,y,s,s);bottle(x+s*.36,y+s*.16,s*.28,s*.7,lg(0,y,0,y+s,['#7a3245','#4e1d2b']),'GLOW','#e8c2b4')}
    else if(i===1){c.fillStyle=WINE;c.fillRect(x,y,s,s);txt('“Glow is a',x+12,y+s*.42,F(300,s*.1,'d'),'#f6dccf');txt('habit, not a',x+12,y+s*.56,F(300,s*.1,'d'),'#f6dccf');txt('filter.”',x+12,y+s*.7,F(300,s*.1,'d'),'#f6dccf')}
    else if(i===2){c.fillStyle=CREAM;c.fillRect(x,y,s,s);txt('3 steps to',x+12,y+s*.3,F(600,s*.085),INK);txt('morning glow',x+12,y+s*.42,F(600,s*.085),INK);[0,1,2].forEach(k=>{rr(x+12,y+s*.52+k*s*.13,s*.1,s*.1,s*.05,ROSE);rr(x+12+s*.15,y+s*.55+k*s*.13,s*.55,s*.04,3,'#d8c8ca')})}
    else if(i===3){c.fillStyle=lg(x,y,x,y+s,['#2a1219','#4e1d2b']);c.fillRect(x,y,s,s);txt('NEW',x+s/2,y+s*.48,F(400,s*.2,'d'),'#e8b4a8','center');txt('The Dew Mist',x+s/2,y+s*.66,F(500,s*.075),'#f6dccf','center')}
    else if(i===4){c.fillStyle=lg(x,y,x+s,y+s,['#f6e6dd','#e3c3b5']);c.fillRect(x,y,s,s);c.fillStyle='rgba(110,45,61,.18)';c.beginPath();c.arc(x+s*.5,y+s*.5,s*.32,0,7);c.fill();bottle(x+s*.38,y+s*.2,s*.24,s*.62,lg(0,y,0,y+s,['#f6e6dd','#e3c3b5']),'DEW')}
    else if(i===5){c.fillStyle='#1d1417';c.fillRect(x,y,s,s);txt('Live tonight',x+12,y+s*.3,F(600,s*.08),'#e8b4a8');txt('Skin Q&A',x+12,y+s*.5,F(300,s*.12,'d'),'#fff');txt('8 pm IST',x+12,y+s*.66,F(500,s*.075),'#9c8a8f')}
    else if(i===6){c.fillStyle='#e8b4a8';c.fillRect(x,y,s,s);txt('Before',x+s*.25,y+s*.2,F(600,s*.07),INK,'center');txt('After',x+s*.75,y+s*.2,F(600,s*.07),INK,'center');rr(x+s*.08,y+s*.28,s*.38,s*.6,6,'#d99a8a');rr(x+s*.54,y+s*.28,s*.38,s*.6,6,'#f3cfc4')}
    else if(i===7){c.fillStyle=CREAM;c.fillRect(x,y,s,s);txt('Swipe for our',x+12,y+s*.4,F(600,s*.08),INK);txt('night ritual →',x+12,y+s*.52,F(600,s*.08),WINE);rr(x+12,y+s*.66,s*.4,s*.04,3,'#d8c8ca')}
    else {c.fillStyle=lg(x,y,x+s,y+s,['#4e1d2b','#7a3245']);c.fillRect(x,y,s,s);txt('20% off',x+12,y+s*.45,F(400,s*.12,'d'),'#fff');txt('this weekend',x+12,y+s*.6,F(500,s*.075),'#f3cfc4')}
    c.restore();
  }
  function sceneSocial(p){
    c.fillStyle='#120b0e';c.fillRect(0,0,SW,SH);
    show(p,0,()=>phone(96,26,300,590,(x,y,w,h)=>{c.fillStyle='#fff';c.fillRect(x,y,w,h);status(x,y,w);
      txt('maisonrose',x+18,y+66,F(700,15),INK);
      c.fillStyle=lg(x+18,y+84,x+80,y+146,['#f3cfc4','#6e2d3d']);c.beginPath();c.arc(x+48,y+116,30,0,7);c.fill();txt('M',x+48,y+124,F(400,22,'d'),'#fff','center');
      txt('Maison Rosé',x+92,y+108,F(700,13),INK);txt('Clean skincare, made in India',x+92,y+126,F(400,11),'#6d5a5f');
      rr(x+16,y+160,(w-40)/2,30,8,'#efe7e9');txt('Following',x+16+(w-40)/4,y+180,F(600,12),INK,'center');rr(x+24+(w-40)/2,y+160,(w-40)/2,30,8,'#efe7e9');txt('Message',x+24+(w-40)*.75,y+180,F(600,12),INK,'center');
      const s=(w-4)/3;for(let i=0;i<9;i++){const a=ap(p,.15+i*.05,.2);if(a<=0)continue;c.save();c.globalAlpha=a;post(x+(i%3)*(s+2),y+206+Math.floor(i/3)*(s+2),s,i);c.restore()}}),30);
    show(p,.25,()=>{txt('Content calendar',452,74,F(300,26,'d'),'#f6efe9');txt('March · sample plan',452,100,F(500,13),'#9c8a8f');
      const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];days.forEach((d,i)=>txt(d,452+i*76,140,F(600,12),'#9c8a8f'));
      const plan={0:['Reel','#e8b4a8'],2:['Carousel','#f3cfc4'],3:['Story','#cfa1a8'],5:['Launch','#6e2d3d'],7:['Reel','#e8b4a8'],9:['Q&A live','#cfa1a8'],11:['Post','#f3cfc4'],13:['Offer','#6e2d3d'],15:['Reel','#e8b4a8'],18:['Carousel','#f3cfc4'],20:['Story','#cfa1a8']};
      for(let k=0;k<21;k++){const x=452+(k%7)*76,y=156+Math.floor(k/7)*96;rr(x,y,68,86,10,'#1f1418');txt(String(k+4),x+10,y+22,F(500,12),'#6f5d62');
        const it=plan[k];if(it&&ap(p,.35+k*.02,.2)>0){c.save();c.globalAlpha=ap(p,.35+k*.02,.2);rr(x+6,y+46,56,28,8,it[1]);txt(it[0],x+34,y+65,F(600,10),it[1]==='#6e2d3d'?'#fff':INK,'center');c.restore()}}
      });
  }

  // 05 performance marketing: an ads dashboard with sample numbers
  function scenePerf(p){
    c.fillStyle='#120b0e';c.fillRect(0,0,SW,SH);
    show(p,0,()=>{txt('Campaign overview',40,62,F(300,26,'d'),'#f6efe9');txt('Last 30 days · Sample data',40,88,F(500,13),'#9c8a8f');
      ['Meta','Google'].forEach((t,i)=>{rr(780+i*104,40,96,34,17,i?'#1f1418':'#e8b4a8');txt(t,828+i*104,62,F(600,13),i?'#c9b2b8':INK,'center')})});
    [['Impressions','4.8 L','+18%'],['Clicks','12,400','+24%'],['Leads','620','+31%'],['Cost per lead','₹42','−12%']].forEach(([l,v,d],i)=>show(p,.1+i*.06,()=>{const x=40+i*240;rr(x,112,224,112,16,'#1f1418');txt(l,x+20,146,F(500,13),'#9c8a8f');txt(v,x+20,190,F(300,30,'d'),'#fff');rr(x+150,128,58,24,12,'rgba(232,180,168,.15)');txt(d,x+179,145,F(600,12),'#e8b4a8','center')}));
    show(p,.3,()=>{rr(40,244,600,360,16,'#1f1418');txt('Leads per week',60,276,F(600,14),'#f6efe9');
      const n=10,pts=[],H=i=>60+i*20+Math.sin(i*1.7)*18;
      for(let i=0;i<n;i++){const h=H(i)*ap(p,.35+i*.03,.25);rr(70+i*58,580-h,30,h,6,i===n-1?'#e8b4a8':'#3a242c');pts.push([85+i*58,580-H(i)-16])}
      const m=Math.max(1,Math.floor(n*ap(p,.5,.5)));c.beginPath();pts.slice(0,m).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle='#f6dccf';c.lineWidth=3;c.stroke();const e=pts[m-1];c.fillStyle='#e8b4a8';c.beginPath();c.arc(e[0],e[1],7,0,7);c.fill()});
    show(p,.45,()=>{rr(660,244,324,360,16,'#1f1418');txt('Top campaigns',680,276,F(600,14),'#f6efe9');
      [['Glow Edit launch','Meta',.92],['Search: serum','Google',.74],['Retargeting','Meta',.58],['Diwali gifting','Meta',.41]].forEach(([n2,ch,v],i)=>{const y=312+i*70;txt(n2,680,y,F(600,13),'#fff');txt(ch,680,y+20,F(500,11),'#9c8a8f');rr(680,y+32,284,8,4,'#3a242c');rr(680,y+32,284*v*ap(p,.55+i*.05,.3),8,4,i?'#b9776b':'#e8b4a8')})});
  }
  // sceneWeb kept as the website slide name used by the slide list
  const sceneWeb=sceneSite;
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
