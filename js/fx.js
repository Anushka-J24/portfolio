/* Small premium touches shared by every page: scroll, hover, click and page transitions.
   Everything here switches off when the visitor has "reduce motion" turned on. */
(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const html=document.documentElement;

  // ---------- page transitions: a rose curtain between pages ----------
  const curtain=document.createElement('div');curtain.className='curtain';curtain.innerHTML='<span class="wide">Anushka</span>';document.body.appendChild(curtain);
  let came=false;try{came=sessionStorage.getItem('pt')==='1';sessionStorage.removeItem('pt')}catch(e){}
  if(came&&!reduce){curtain.classList.add('cover');requestAnimationFrame(()=>requestAnimationFrame(()=>curtain.classList.add('leave')))}
  addEventListener('pageshow',e=>{if(e.persisted)curtain.classList.remove('cover','enter')});
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');if(!a||reduce||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
    const href=a.getAttribute('href')||'';if(!/\.html(#.*)?$/.test(href)||/^https?:/.test(href))return;
    const here=location.pathname.split('/').pop()||'index.html';if(href.split('#')[0]===here)return;
    e.preventDefault();try{sessionStorage.setItem('pt','1')}catch(x){}
    curtain.classList.remove('leave','cover');curtain.classList.add('enter');
    setTimeout(()=>{location.href=href},620);
  });

  // ---------- scroll progress line + back to top ----------
  const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  const top=document.createElement('button');top.className='to-top';top.setAttribute('aria-label','Back to top');top.innerHTML='<span aria-hidden="true">↑</span>';document.body.appendChild(top);
  top.addEventListener('click',()=>{const L=window.__lenis;L?L.scrollTo(0,{duration:1.6}):scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

  // ---------- big signature in the footer ----------
  const foot=document.querySelector('footer');
  if(foot&&!document.querySelector('.sig')){const sig=document.createElement('div');sig.className='sig wide';sig.setAttribute('aria-hidden','true');sig.innerHTML=[...'Anushka'].map((c,i)=>`<i style="transition-delay:${i*.06}s">${c}</i>`).join('');foot.parentNode.insertBefore(sig,foot)}

  // ---------- headings: words rise from behind a mask, one after another ----------
  $$('.sec h2, .svc h2, #services .big, .sig').forEach(h=>{
    if(!h.classList.contains('sig')){
      const words=h.textContent.trim().split(/\s+/);
      h.innerHTML=words.map((w,i)=>`<span class="wm"><i style="transition-delay:${(i*.07).toFixed(2)}s">${w}</i></span>`).join(' ');
    }
    h.classList.add('lines');
  });
  const lio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');lio.unobserve(e.target)}}),{threshold:.3});
  $$('.lines').forEach(h=>lio.observe(h));

  // ---------- numbers count up when they appear ----------
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=+el.dataset.count;if(reduce){el.textContent=to;return}
    const t0=performance.now();(function f(n){const p=clamp((n-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
  $$('[data-count]').forEach(el=>{el.textContent='0';cio.observe(el)});

  // ---------- menu links roll on hover ----------
  $$('nav .mid a').forEach(a=>{const t=a.textContent.trim();a.innerHTML=`<span class="roll" data-t="${t}"><span>${t}</span></span>`});

  // ---------- buttons: sheen + press + magnetic pull ----------
  $$('.pill').forEach(b=>{
    if(!b.querySelector('.sheen')){const s=document.createElement('span');s.className='sheen';s.setAttribute('aria-hidden','true');b.appendChild(s)}
    if(!fine||reduce)return;
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--tx',((e.clientX-r.left-r.width/2)*.28).toFixed(1)+'px');b.style.setProperty('--ty',((e.clientY-r.top-r.height/2)*.38).toFixed(1)+'px')});
    b.addEventListener('pointerleave',()=>{b.style.setProperty('--tx','0px');b.style.setProperty('--ty','0px')});
  });

  // ---------- cards tilt toward the cursor ----------
  if(fine&&!reduce)$$('.card,.glass,.proj').forEach(el=>{
    el.addEventListener('pointermove',e=>{if(el.classList.contains('rv')&&!el.classList.contains('in'))return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transition='transform .18s ease-out,border-color .3s';el.style.transform=`perspective(900px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*9).toFixed(2)}deg) translateY(-6px)`;
      el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')});
    el.addEventListener('pointerleave',()=>{el.style.transition='transform .9s cubic-bezier(.2,1.5,.4,1),border-color .3s';el.style.transform='';setTimeout(()=>{el.style.transition=''},900)});
  });

  // ---------- custom cursor ----------
  if(fine&&!reduce){
    const dot=document.createElement('div'),ring=document.createElement('div');dot.className='cur-dot';ring.className='cur-ring';ring.innerHTML='<span>View</span>';
    document.body.append(dot,ring);html.classList.add('has-cursor');
    let x=-100,y=-100,rx=-100,ry=-100;
    addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`;
      const t=e.target.closest&&e.target;ring.classList.toggle('link',!!(t&&t.closest('a,button,[role=button],.filters button')));
      ring.classList.toggle('view',!!(t&&t.closest('.proj,.device,.card')));});
    addEventListener('pointerdown',()=>ring.classList.add('down'));addEventListener('pointerup',()=>ring.classList.remove('down'));
    document.addEventListener('pointerleave',()=>{dot.style.opacity=ring.style.opacity=0});document.addEventListener('pointerenter',()=>{dot.style.opacity=ring.style.opacity=''});
    (function f(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
  }

  // ---------- scroll-linked: smart header, progress, momentum marquee, parallax ----------
  const nav=document.getElementById('nav'),marq=document.getElementById('marq'),pars=$$('[data-par]');
  let last=scrollY,vel=0,off=0,lt=performance.now();
  function frame(now){
    const y=scrollY,dt=Math.min(50,now-lt)||16;lt=now;
    const dy=y-last;last=y;vel+=(dy/dt*16-vel)*.12;
    const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
    bar.style.transform=`scaleX(${clamp(y/max)})`;
    top.classList.toggle('on',y>innerHeight*1.2);
    if(nav&&!html.classList.contains('locked')){if(y<120||dy<-2)nav.classList.remove('away');else if(dy>4)nav.classList.add('away')}
    if(marq){const w=marq.scrollWidth/3||1;off=(off+(reduce?0:.5)+Math.abs(vel)*.6)%w;marq.style.transform=`translateX(${-off}px) skewX(${reduce?0:clamp(-vel*.25,-8,8)}deg)`}
    if(!reduce)pars.forEach(el=>{const r=el.getBoundingClientRect();const k=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.translate=`0 ${(k*+el.dataset.par*100).toFixed(1)}px`});
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
