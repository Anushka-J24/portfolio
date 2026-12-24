/* Inner pages (About, Services, Portfolio). Plain JavaScript, no build step. */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

  // year + India clock
  const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
  const clks=[...document.querySelectorAll('.clock')];
  const tick=()=>{try{const v=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'});clks.forEach(c=>c.textContent=v)}catch(e){}};tick();setInterval(tick,15000);

  // page title: letters rise in one by one
  document.querySelectorAll('.ptitle [data-split]').forEach(el=>{
    const words=el.textContent.trim().split(' ');let k=0;
    el.innerHTML=words.map(w=>`<span class="w">${[...w].map(ch=>`<i style="transition-delay:${(k++)*.025}s">${ch}</i>`).join('')}</span>`).join(' ');
  });
  requestAnimationFrame(()=>document.body.classList.add('ready'));

  // reveals
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18});
  document.querySelectorAll('.rv,.contact').forEach(el=>io.observe(el));

  // smooth scroll
  let lenis=null;
  if(window.Lenis&&!reduce){lenis=new Lenis({duration:1.15,smoothWheel:true});}
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1){const t=document.querySelector(id);if(t){e.preventDefault();lenis?lenis.scrollTo(t,{offset:-80}):t.scrollIntoView()}}}));

  // glass cards catch a light that follows the pointer
  document.querySelectorAll('.card,.glass').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')}));

  // live screens (Services page): each one builds its design when it scrolls into view, then keeps a gentle loop
  const screens=[...document.querySelectorAll('canvas[data-scene]')].map(cv=>{
    const SW=1024,SH=640,KS=Math.min(2,Math.max(1.25,devicePixelRatio||1));cv.width=SW*KS;cv.height=SH*KS;
    const c=cv.getContext('2d');c.setTransform(KS,0,0,KS,0,0);
    const S=window.AScreens(c,SW,SH),fn=S[cv.dataset.scene];
    return {cv,c,fn,start:0,visible:false,done:false};
  });
  const sio=new IntersectionObserver(es=>es.forEach(e=>{const s=screens.find(x=>x.cv===e.target);if(!s)return;s.visible=e.isIntersecting;if(e.isIntersecting&&!s.start)s.start=performance.now()}),{threshold:.25});
  screens.forEach(s=>{sio.observe(s.cv);if(reduce){s.fn(1.4);s.done=true}});

  // scroll-linked: marquee drift, nav glass, screen tilt
  const nav=document.getElementById('nav'),marq=document.getElementById('marq');
  const tilts=[...document.querySelectorAll('.device')];
  function frame(now){
    lenis&&lenis.raf(now);
    const y=lenis?lenis.scroll:scrollY;
    nav.classList.toggle('solid',y>40);
    if(marq)marq.style.transform=`translateX(${-(y*0.35)%(marq.scrollWidth/3)}px)`;
    if(!reduce)tilts.forEach(d=>{const r=d.getBoundingClientRect();const k=clamp((r.top+r.height/2)/innerHeight,-.2,1.2)-.5;d.style.transform=`perspective(1600px) rotateX(${k*10}deg) rotateY(${d.dataset.side==='l'?k*-8:k*8}deg) scale(${1-Math.abs(k)*.06})`});
    screens.forEach(s=>{if(s.done||!s.visible||!s.start)return;const p=(now-s.start)/2600;s.fn(Math.min(p,1.4));if(p>=1.4)s.done=true});
    requestAnimationFrame(frame);
  }
  Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))]).then(()=>requestAnimationFrame(frame));
})();
