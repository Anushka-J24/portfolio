/* Sample screen designs (fictional brands), drawn on a 2D canvas.
   Shared by the homepage 3D screen and the Services page. */
window.AScreens=function(c,SW,SH){
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const ease=t=>1-Math.pow(1-clamp(t),3);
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
  return {sceneSite,sceneApp,sceneBrand,sceneSocial,scenePerf,post};
};
