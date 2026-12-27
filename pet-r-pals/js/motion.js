/* Scroll motion and depth. Everything is switched off when the visitor asks for reduced motion,
   and the page is fully visible without this file. */
const Motion = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  if (calm.matches || !('IntersectionObserver' in window)) return { scan() {}, words() {} };
  const root = document.documentElement; root.classList.add('mo');
  calm.addEventListener('change', () => location.reload());

  // Headings whose words pop up one after another
  const WORDS = 'h1,.head h2,.cols>h2,.tops h2,.our h2,.hub h2,.who h2,.block>.h3,.news h2';
  // Pictures, cards and tiles that pop in as they arrive
  const POPS = '.mosaic a,.card,.pp,.bundle,.art,.chead .photo,.who .photo,.tale .photo,.tops .photo,.gal,.rows>div,.lead,.ct p,.our p,.our .btn,.duo,.reads li,.hub p,.head p,.who p,.who .btn';

  const io = new IntersectionObserver(es => {
    let i = 0;
    es.forEach(e => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.style.setProperty('--d', Math.min(i++, 6) * 80 + 'ms'); e.target.classList.add('in'); io.unobserve(e.target);
    });
  }, { threshold: .08, rootMargin: '0px 0px -7% 0px' });

  const words = h => {
    const t = h.textContent.trim().split(/[ \n]+/);
    h.replaceChildren(...t.flatMap((w, i) => {
      const o = document.createElement('span'), s = document.createElement('span');
      o.className = 'w'; s.textContent = w; s.style.setProperty('--i', i); o.append(s); return i ? [' ', o] : [o];
    }));
    h.classList.remove('in'); h.classList.add('words'); io.observe(h);
  };
  const scan = (el = document) => {
    $$(WORDS, el).forEach(h => h.classList.contains('words') || words(h));
    $$(POPS, el).forEach(x => { if (!x.classList.contains('pop')) { x.classList.add('pop'); io.observe(x); } });
    move();
  };

  // Photos drift inside their frames, and the homepage picks drift in front of their cards
  let queued = 0;
  const move = () => {
    queued = 0; const vh = innerHeight;
    $$('.photo,.pp,.mosaic a').forEach(f => { const r = f.getBoundingClientRect(); if (r.bottom > -80 && r.top < vh + 80) f.style.setProperty('--p', Math.max(-1, Math.min(1, ((r.top + r.height / 2) / vh - .5) * 2)).toFixed(3)); });
    const h = $('.hero'); if (h && scrollY < h.offsetHeight) h.style.setProperty('--s', scrollY + 'px');
  };
  const ask = () => { if (!queued) queued = requestAnimationFrame(move); };
  addEventListener('resize', ask);

  // The header steps aside on the way down and returns on the way up
  let last = 0;
  addEventListener('scroll', () => {
    ask(); const y = scrollY, t = $('#top');
    if (Math.abs(y - last) < 6) return;
    t.classList.toggle('away', y > last && y > 400 && !t.classList.contains('open')); last = y;
  }, { passive: true });

  // Cards lean towards the pointer, buttons follow it a little
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let on; const TILT = '.shot,.mosaic a,.pp,.art,.btn';
    const rest = () => { on && ['--rx', '--ry', '--bx', '--by'].forEach(v => on.style.removeProperty(v)); on = null; };
    document.addEventListener('pointermove', e => {
      const t = e.target.closest && e.target.closest(TILT); if (t !== on) rest(); if (!t) return; on = t;
      const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, set = (k, v) => t.style.setProperty(k, v);
      if (t.classList.contains('btn')) { set('--bx', x * 8 + 'px'); set('--by', y * 6 + 'px'); return; }
      set('--rx', (-y * 7).toFixed(2) + 'deg'); set('--ry', (x * 7).toFixed(2) + 'deg'); set('--mx', (x + .5) * 100 + '%'); set('--my', (y + .5) * 100 + '%');
    }, { passive: true });
    document.addEventListener('pointerleave', rest);
  }
  return { scan, words };
})();
