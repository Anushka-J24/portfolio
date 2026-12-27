/* The feel of the app: springs, drags and small one-off animations.
   Only transform and opacity are animated, so the screen never has to be laid out again mid-motion. */
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;

/* A spring that can be caught and redirected at any moment, keeping its speed. */
function spring({ from, to, v = 0, k = 300, c = 30, eps = .001, on, done }) {
  let x = from, id, last, live = true;
  const h = { get x() { return x; }, get v() { return v; }, stop() { live = false; cancelAnimationFrame(id); } };
  if (calm.matches) { x = to; on(to); live = false; queueMicrotask(() => done && done()); return h; }
  const tick = t => {
    if (!live) return;
    let dt = Math.min(.034, last ? (t - last) / 1000 : 1 / 60); last = t;
    for (; dt > 0; dt -= 1 / 240) { const s = Math.min(dt, 1 / 240); v += (-k * (x - to) - c * v) * s; x += v * s; }
    if (Math.abs(x - to) < eps && Math.abs(v) < eps * 20) { live = false; x = to; on(to); done && done(); return; }
    on(x); id = requestAnimationFrame(tick);
  };
  id = requestAnimationFrame(tick); return h;
}

/* Finger or mouse drags. start(info) may return false to leave the gesture to scrolling. */
function drag(el, o) {
  let p = null;
  const vel = () => { const a = p.t[0], b = p.t[p.t.length - 1], d = (b.t - a.t) / 1000; return d > .001 && performance.now() - b.t < 90 ? { x: (b.x - a.x) / d, y: (b.y - a.y) / d } : { x: 0, y: 0 }; };
  el.addEventListener('pointerdown', e => { if (e.button || p) return; if (o.down && o.down(e) === false) return; p = { id: e.pointerId, x: e.clientX, y: e.clientY, t: [{ x: e.clientX, y: e.clientY, t: performance.now() }], on: false }; });
  const move = e => {
    if (!p || e.pointerId !== p.id) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.t.push({ x: e.clientX, y: e.clientY, t: performance.now() }); while (p.t.length > 2 && performance.now() - p.t[0].t > 80) p.t.shift();
    if (!p.on) {
      if (Math.hypot(dx, dy) < 7) return;
      const axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (o.start({ axis, dx, dy, e }) === false) { p = null; return; }
      p.on = true; p.axis = axis; p.x = e.clientX; p.y = e.clientY; try { el.setPointerCapture(p.id); } catch (_) {} return;
    }
    o.move({ dx, dy, axis: p.axis });
  };
  const up = e => {
    if (!p || e.pointerId !== p.id) return;
    if (p.on) {
      const v = e.type === 'pointercancel' ? { x: 0, y: 0 } : vel(); o.end({ dx: e.clientX - p.x, dy: e.clientY - p.y, v, axis: p.axis, cancel: e.type === 'pointercancel' });
      const eat = c => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', eat, { capture: true, once: true }); setTimeout(() => removeEventListener('click', eat, true), 60);
    }
    p = null;
  };
  el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('dragstart', e => e.preventDefault());
}

/* Sideways rows: touch already scrolls them, this lets a mouse drag them too. */
function mouseRow(el) {
  let s0; drag(el, { down: e => e.pointerType === 'mouse', start: i => i.axis === 'x' ? (s0 = el.scrollLeft, el.style.scrollSnapType = 'none', true) : false, move: i => { el.scrollLeft = s0 - i.dx; },
    end: i => spring({ from: el.scrollLeft, to: clamp(el.scrollLeft - i.v.x * .2, 0, el.scrollWidth - el.clientWidth), v: -i.v.x, k: 120, c: 24, eps: .5, on: x => { el.scrollLeft = x; }, done: () => { el.style.scrollSnapType = ''; } }) });
}

/* Spring-shaped easing for animations that the browser can run on its own */
const POP = CSS.supports('animation-timing-function', 'linear(0,1)') ? 'linear(0,.013,.05 3%,.19 6.4%,.54 13.2%,.79 19%,.93 24.4%,1.012 30.5%,1.045 37%,1.045 43%,1.018 57%,1.002 70%,.998 82%,1)' : 'cubic-bezier(.3,1.3,.5,1)';
const play = (el, frames, o = {}) => el.animate(frames, { duration: calm.matches ? 1 : 520, easing: POP, fill: 'backwards', ...o, ...(calm.matches ? { duration: 1, delay: 0 } : {}) });
const rise = (els, o = {}) => [...els].forEach((e, i) => play(e, [{ opacity: 0, transform: `translateY(${o.y ?? 26}px) scale(.97)` }, { opacity: 1, offset: .35 }, { opacity: 1, transform: 'none' }], { delay: (o.delay || 0) + Math.min(i, 8) * 48, duration: 640 }));
const bump = el => play(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.32)', offset: .25 }, { transform: 'scale(1)' }], { duration: 560 });

/* Keep list rows gliding to their new places after a change */
function glide(root, change) {
  const was = new Map([...root.querySelectorAll('[data-row]')].map(e => [e.dataset.row, e.getBoundingClientRect().top])); change();
  root.querySelectorAll('[data-row]').forEach(e => { const a = was.get(e.dataset.row); if (a == null) return play(e, [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }]); const d = a - e.getBoundingClientRect().top; if (Math.abs(d) > 1) play(e, [{ transform: `translateY(${d}px)` }, { transform: 'none' }]); });
}
