/* Pages that open on top of the tabs, the cart sheet, and the colour wipe.
   Every layer is driven by one number, p: 0 is closed, 1 is open. Drags set p directly and springs carry on from there. */
const App = $('#app'), Main = $('#main'), Stack = $('#stack'), layers = [];
const size = () => ({ w: App.clientWidth, h: App.clientHeight });
const say = t => { $('#live').textContent = ''; setTimeout(() => $('#live').textContent = t, 60); };


/* Where the picture is really drawn inside its box */
const drawn = im => { const r = im.getBoundingClientRect(), k = Math.min(r.width / (im.naturalWidth || 1), r.height / (im.naturalHeight || 1)); return { x: r.left + r.width / 2, y: r.bottom, h: k * im.naturalHeight }; };

const paint = (l, p) => {
  l.p = p; const { w, h } = size(), u = l.under, q = clamp(p, 0, 1);
  if (l.kind === 'zoom') {
    l.bg.style.opacity = clamp(p * 1.8, 0, 1); l.body.style.transform = `translate3d(0,${Math.max(-12, (1 - p) * h * .62)}px,0)`; l.nav.style.opacity = l.flip.style.opacity = clamp(p * 2 - 1, 0, 1); l.buy.style.transform = `translate3d(0,${Math.max(0, 1 - p) * 220}%,0)`;
    const f = l.flight; l.hero.style.transform = f ? `translate3d(${(1 - p) * f.x}px,${(1 - p) * f.y}px,0) scale(${lerp(f.s, 1, p)})` : `translate3d(0,${(1 - p) * 90}px,0) scale(${lerp(.7, 1, p)})`; l.hero.style.opacity = f ? 1 : q;
    u.style.transform = `scale(${1 - .05 * q})`;
  } else if (l.kind === 'up') { l.el.style.transform = `translate3d(0,${Math.max(0, 1 - p) * 100}%,0)`; u.style.transform = `scale(${1 - .06 * q})`; }
  else if (l.kind === 'sheet') { l.body.style.transform = `translate3d(0,${(1 - p) * 100}%,0)`; l.scrim.style.opacity = q; u.style.transform = `scale(${1 - .04 * q})`; }
  else { l.el.style.transform = `translate3d(${Math.max(0, 1 - p) * w}px,0,0)`; u.style.transform = `translate3d(${-.24 * q * w}px,0,0)`; }
};
const settle = (l, to, v = 0) => {
  l.spring && l.spring.stop(); l.to = to;
  l.spring = spring({ from: l.p, to, v, ...(l.kind === 'zoom' ? { k: 260, c: 27 } : { k: 330, c: 35 }), on: p => paint(l, p), done: () => {
    if (to) { l.under.style.visibility = l.kind === 'sheet' ? '' : 'hidden'; l.opened && l.opened(); return; }
    l.under.style.transform = ''; if (l.src) l.src.style.visibility = ''; l.kind === 'sheet' ? (l.el.hidden = true) : l.el.remove();
  } });
};
const measure = l => { // flight path between the tapped pack and its place on the product page
  l.flight = null; if (!l.src || !l.src.isConnected) return;
  const keep = l.under.style.transform, hk = l.hero.style.transform; l.under.style.transform = ''; l.hero.style.transform = '';
  const a = drawn($('img', l.src)), b = drawn($('img', l.hero)), box = App.getBoundingClientRect(); l.under.style.transform = keep; l.hero.style.transform = hk;
  if (a.h && a.y > box.top && a.y - a.h < box.bottom && a.x > box.left && a.x < box.right) l.flight = { x: a.x - b.x, y: a.y - b.y, s: a.h / b.h };
};
let skip = 0;
const mark = l => { try { history.pushState({ n: layers.length }, ''); l.marked = true; } catch (e) { l.marked = false; } };
function open(l) {
  l.under = layers.length ? layers[layers.length - 1].el : Main;
  l.from = document.activeElement; layers.push(l); l.p = 0; l.under.inert = true; mark(l);
  if (l.kind === 'zoom') { measure(l); if (l.flight) l.src.style.visibility = 'hidden'; }
  paint(l, 0); settle(l, 1, 0);
  const h = $('h1,h2', l.el); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  return l;
}
function close(v = 0, popped) {
  const l = layers.pop(); if (!l) return;
  if (!popped && l.marked) { skip++; try { history.back(); } catch (e) { skip--; } }
  l.under.style.visibility = ''; l.under.inert = false; l.el.inert = true; l.closing && l.closing();
  if (l.kind === 'zoom') { measure(l); if (l.flight) l.src.style.visibility = 'hidden'; else if (l.src) l.src.style.visibility = ''; }
  settle(l, 0, v); l.from && l.from.isConnected && l.from.focus({ preventScroll: true });
}
/* Drop every open layer at once, under cover of a colour wipe */
function closeAll() {
  const n = layers.filter(l => l.marked).length; if (n) { skip++; try { history.go(-n); } catch (e) { skip--; } }
  while (layers.length) { const l = layers.pop(); l.spring && l.spring.stop(); l.under.style.cssText = ''; l.under.inert = false; if (l.src) l.src.style.visibility = ''; l.el.inert = false; l.kind === 'sheet' ? (l.el.hidden = true) : l.el.remove(); }
}
addEventListener('popstate', () => { if (skip) { skip--; return; } if (layers.length) { const l = layers[layers.length - 1]; l.marked = false; if (l.goBack && l.goBack()) { mark(l); return; } close(0, true); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && layers.length) back(); });
const back = () => { const l = layers[layers.length - 1]; if (l && !(l.goBack && l.goBack())) close(); };

/* Swipe from the left edge to go back, on any page */
const edge = l => drag(l.el, { down: e => l.to === 1 && l.kind !== 'sheet' && e.clientX - App.getBoundingClientRect().left < 34,
  start: i => { if (i.axis !== 'x' || i.dx < 0) return false; grab(l); return true; },
  move: i => paint(l, clamp(1 - i.dx / size().w, 0, 1)), end: i => letGo(l, i.dx / size().w, i.v.x / size().w, i.cancel) });
const grab = l => { l.spring && l.spring.stop(); l.under.style.visibility = ''; };
const letGo = (l, far, v, cancel) => !cancel && (far > .36 || v > 1.1) ? close(-v) : settle(l, 1, -v);

function page(html, o = {}) {
  const el = document.createElement('section'); el.className = 'page ' + (o.cls || ''); el.innerHTML = html; Stack.append(el);
  const l = { kind: 'push', ...o, el }; if (l.kind === 'zoom') { l.bg = $('.bgc', el); l.body = $('.body', el); l.nav = $('.nav', el); l.hero = $('.hero3', el); l.buy = $('.buy', el); l.flip = $('.flipb', el); }
  edge(l); return open(l);
}

/* A circle of colour grows from a point, the screen changes behind it, then it fades */
function wipe(x, y, color, change) {
  const { w, h } = size(), b = App.getBoundingClientRect(), d = document.createElement('div'); x -= b.left; y -= b.top;
  const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)); d.className = 'wipe';
  d.style.cssText = `left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;background:var(--${color})`; $('#fx').append(d);
  play(d, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 460, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' }).finished.then(() => { change(); play(d, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'both' }).finished.then(() => d.remove()); });
}
const centre = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
