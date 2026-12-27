/* Start-up, tabs, welcome screens and shared taps. */
const TABS = [['home', 'Home', 'home'], ['shop', 'Shop', 'shop'], ['cart', 'Cart', 'bag'], ['care', 'Care', 'care'], ['pal', 'My Pal', '']];
let here = '';
const cleanName = v => v.trim().slice(0, 14);
$('#views').innerHTML = ['home', 'shop', 'care', 'pal'].map(k => `<section class="view" id="v-${k}" hidden></section>`).join('');
$('#tabs').innerHTML = '<i class="dot"></i>' + TABS.map(([k, n, i]) => `<button data-tab="${k}"><span class="ti">${i ? I(i) : '<img alt="">'}${k === 'cart' ? '<i class="count"></i>' : ''}</span>${n}</button>`).join('');

const counts = () => $$('.count').forEach(c => { const n = Store.count(); c.textContent = n || ''; c.classList.toggle('on', !!n); });
function refresh() { // after the pet or the orders change
  App.dataset.mood = pal().type; $('#tabs img').src = `img/${face(pal().type)}-s.jpg`;
  ['home', 'pal'].forEach(k => { $('#v-' + k).innerHTML = Views[k](); }); $$('#v-home .row').forEach(mouseRow); Shop.all = false; Shop.cat = ''; Shop.fill(); if (Shop.grid) Shop.mode(true); counts();
}
let dotX = null, dotS;
function tab(k, quiet) {
  const i = TABS.findIndex(t => t[0] === k), old = here && $('#v-' + here), v = $('#v-' + k), was = TABS.findIndex(t => t[0] === here);
  if (here === k && !quiet) { v.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  $$('#tabs button').forEach(b => b.dataset.tab === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  const x = i * $('#tabs button').offsetWidth; dotS && dotS.stop(); const set = n => { dotX = n; $('.dot').style.transform = `translate3d(${n}px,0,0)`; }; quiet || dotX == null ? set(x) : dotS = spring({ from: dotX, to: x, k: 380, c: 28, eps: .1, on: set });
  if (old && old !== v) old.hidden = true; v.hidden = false; v.scrollTop = 0; here = k; if (k === 'home' || k === 'pal') drift(v);
  if (k === 'shop') Shop.paint(Shop.pos);
  if (!quiet) { play(v, [{ opacity: 0, transform: `translateX(${i > was ? 34 : -34}px)` }, { opacity: 1, offset: .4 }, { opacity: 1, transform: 'none' }], { duration: 520 }); bump($(`[data-tab=${k}] .ti`)); if (k === 'care') rise($$('.rd', v), { delay: 40 }); }
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) b.dataset.tab === 'cart' ? openCart() : tab(b.dataset.tab); });

/* The photo at the top moves slower than the page */
const drift = v => { const y = v.scrollTop, p = $('.ph', v), h = $('.hi', v); if (p && y < 420) { p.style.transform = `translate3d(0,${y * .38}px,0)`; h.style.transform = `translate3d(0,${y * .2}px,0)`; } };
['home', 'pal'].forEach(k => $('#v-' + k).addEventListener('scroll', e => drift(e.target), { passive: true }));

/* The pack jumps into the bag */
function toss(im, target, sheet) {
  const a = drawn(im), b = im.getBoundingClientRect(), box = App.getBoundingClientRect(), [tx, ty] = centre(target), o = document.createElement('div'), c = im.cloneNode(); o.className = 'toss'; o.append(c);
  o.style.cssText = `left:${b.left - box.left}px;top:${b.top - box.top}px;width:${b.width}px;height:${b.height}px`; $('#fx').append(o);
  const dx = tx - a.x, dy = ty - (a.y - a.h / 2), up = Math.min(-50, dy * .12), s = Math.max(.08, 30 / a.h); im.style.visibility = 'hidden'; if (navigator.vibrate) try { navigator.vibrate(8); } catch (e) {}
  play(o, [{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }], { duration: 560, easing: 'cubic-bezier(.45,0,.7,1)', fill: 'both' });
  play(c, [{ transform: 'translateY(0) scale(1)', easing: 'cubic-bezier(.2,.7,.4,1)' }, { transform: `translateY(${up}px) scale(.8) rotate(8deg)`, offset: .34, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: `translateY(${dy}px) scale(${s}) rotate(24deg)` }], { duration: 560, fill: 'both' }).finished.then(() => {
    o.remove(); im.style.visibility = ''; play(im, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: 520 }); counts(); bump(target); say('Added to cart'); if (sheet) setTimeout(openCart, 130);
  });
}
App.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-back]')) return back();
  if (q('[data-cart]')) return openCart();
  if (b = q('[data-add]')) { const id = b.dataset.add, root = b.closest('.tile,.bigp,.bun,.ln'), im = root && $('.pk img', root), top = layers[layers.length - 1], bag = top && $('.bagb', top.el); Store.add(id); im ? toss(im, bag || $('[data-tab=cart] .ti'), false) : counts(); return; }
  if (b = q('[data-drop]')) { Store.add(b.dataset.drop); return toss($('img', Shop.cards[Shop.at]), $('[data-tab=cart] .ti'), true); }
  if (b = q('[data-open]')) return product(b.dataset.open, $('.pk', b));
  if (b = q('[data-read]')) return article(b.dataset.read);
  if (b = q('[data-go]')) return Go[b.dataset.go]();
  if (b = q('[data-swap]')) wipe(...centre(b), mood(pals()[1 - Store.state.active].type), () => { Store.setPals(pals(), 1 - Store.state.active); refresh(); tab(here, true); rise($$('.pad,.row', $('#v-' + here))); });
});

/* Welcome */
const LOGO = `<svg class="mark" viewBox="0 0 580 577.400" role="img" aria-label="Pet R Pals"><g transform="scale(1.108092) translate(-238.28899 -147.43676)"><path class="m0" fill="#F2F0E3" d="M500,325.125c57.10026,0 83.88609,37.1098 118.125,79.25c22.19496,27.31687 41.39332,50.17874 50.375,84.925c-54.74447,12.2276 -112.18723,28.32461 -145.875,77.325c-10.00213,14.54856 -16.09427,29.31154 -22.625,45.875c-6.53073,-16.56346 -12.62287,-31.32644 -22.625,-45.875c-33.68777,-49.00039 -91.13053,-65.0974 -145.875,-77.325c8.98168,-34.74626 28.18004,-57.60813 50.375,-84.925c34.23891,-42.1402 61.02474,-79.25 118.125,-79.25z"/><path class="m1" fill="#F2F0E3" d="M277.70143,265.32186c-35.2561,14.95398 -49.58061,60.68266 -31.7173,102.79791c17.89701,42.1947 60.98346,64.27631 96.23956,49.32233c35.2561,-14.95398 49.32755,-61.27928 31.43054,-103.47399c-17.86331,-42.11526 -60.6967,-63.60024 -95.9528,-48.64626z"/><path class="m2" fill="#F2F0E3" d="M406.01328,148.8123c-35.53093,8.03474 -56.54985,48.9647 -46.48418,93.47674c10.17749,45.00655 47.22921,74.97628 82.76014,66.94154c35.53093,-8.03474 56.08269,-51.03054 45.9052,-96.03709c-10.06567,-44.51204 -46.65022,-72.41592 -82.18116,-64.38119z"/><path class="m3" fill="#F2F0E3" d="M593.98672,148.8123c35.53093,8.03474 56.54985,48.9647 46.48418,93.47674c-10.17749,45.00655 -47.22921,74.97628 -82.76014,66.94154c-35.53093,-8.03474 -56.08269,-51.03054 -45.9052,-96.03709c10.06567,-44.51204 46.65022,-72.41592 82.18116,-64.38119z"/><path class="m4" fill="#F2F0E3" d="M722.29857,265.32186c35.2561,14.95398 49.58061,60.68266 31.7173,102.79791c-17.89701,42.1947 -60.98346,64.27631 -96.23956,49.32233c-35.2561,-14.95398 -49.32755,-61.27928 -31.43054,-103.47399c17.86331,-42.11526 60.6967,-63.60024 95.9528,-48.64626z"/><path class="m5" fill="#A9B99B" d="M491.2,668.5c-19.222,-33.2778 -42.34827,-62.01455 -75.325,-82.625c-31.75845,-19.84903 -69.15215,-30.11396 -102.375,-47.375c8.37549,7.41525 17.86579,16.91554 27.625,23.625c27.54398,18.93649 60.34226,28.4853 88,47.5c18.94598,13.02536 32.00786,28.461 45.375,47.175c-36.14596,-12.48679 -73.0007,-1.95643 -109.875,-11.175c-91.04564,-22.76141 -115.08212,-109.15055 -115.625,-191.125c15.81858,14.47232 29.99325,27.03611 49.625,35.625c32.16871,14.07381 67.7816,17.90445 100,32c40.09336,17.54084 71.27222,50.86008 85.5,92.25c6.31901,18.38257 7.23006,34.52086 7.075,54.125z"/><path class="m6" fill="#A9B99B" d="M508.8,668.5c19.222,-33.2778 42.34827,-62.01455 75.325,-82.625c31.75845,-19.84903 69.15215,-30.11396 102.375,-47.375c-8.37549,7.41525 -17.86579,16.91554 -27.625,23.625c-27.54398,18.93649 -60.34226,28.4853 -88,47.5c-18.94598,13.02536 -32.00786,28.461 -45.375,47.175c36.14596,-12.48679 73.0007,-1.95643 109.875,-11.175c91.04564,-22.76141 115.08212,-109.15055 115.625,-191.125c-15.81858,14.47232 -29.99325,27.03611 -49.625,35.625c-32.16871,14.07381 -67.7816,17.90445 -100,32c-40.09336,17.54084 -71.27222,50.86008 -85.5,92.25c-6.31901,18.38257 -7.23006,34.52086 -7.075,54.125z"/></g></svg>`;
function onboard(step, types = ['dog'], adding) {
  const o = $('#onb'); Main.inert = true;
  const show = (html, from) => { o.innerHTML = html; from !== false && rise($$('.in', o), { delay: 60 }); const h = $('h1', o); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
  if (step === 'hello') { show(`<section class="ob teal hello">${LOGO}<h1 aria-label="Pet R Pals">${['Pet', 'R', 'Pals'].map((w, i) => `<span><i style="animation-delay:${900 + i * 90}ms">${w}</i></span>`).join(' ')}</h1><p class="late">A little more joy in every pet’s day.</p><button class="btn iv late">Get started</button></section>`, false); $('.btn', o).onclick = e => wipe(...centre(e.target), 'ivory', () => onboard('who')); }
  if (step === 'who') { show(`<section class="ob ivory who"><h1 class="in">Who’s your pal?</h1><button class="pick accent in" data-t="dog"><img src="img/milo.jpg" alt="" draggable="false"><b>A dog</b></button><button class="pick sage in" data-t="cat"><img src="img/luna.jpg" alt="" draggable="false"><b>A cat</b></button><button class="btn ol in" data-t="both">I have both</button></section>`); $$('[data-t]', o).forEach(b => b.onclick = e => { const t = b.dataset.t; wipe(e.clientX || centre(b)[0], e.clientY || centre(b)[1], t === 'both' ? 'soft' : mood(t), () => onboard('name', t === 'both' ? ['dog', 'cat'] : [t])); }); }
  if (step === 'name') {
    const two = types.length > 1, t = types[0];
    show(`<section class="ob ${two ? 'soft' : mood(t)} name"><button class="rnd ob-b" aria-label="Back">${I('back')}</button><div class="duo">${types.map(x => `<img src="img/${face(x)}.jpg" alt="" draggable="false" class="${mood(x)}">`).join('')}</div><form novalidate><h1 class="in">${two ? 'What are their names?' : 'What’s their name?'}</h1>${types.map((x, i) => `<div class="field in"><label ${two ? '' : 'class="vh"'} for="n${i}">${two ? (x === 'dog' ? 'Your dog' : 'Your cat') : 'Name'}</label><input id="n${i}" maxlength="14" autocomplete="off" autocapitalize="words" placeholder="${x === 'dog' ? 'Milo' : 'Luna'}"><p class="err" id="n${i}-err" hidden></p></div>`).join('')}<p class="in">We’ll set up the shop around ${two ? 'both of them' : 'them'}.</p><button class="btn in">${two ? 'Those are my pals' : 'That’s my pal'}</button></form></section>`);
    $$('.duo img', o).forEach((m, i) => play(m, [{ opacity: 0, transform: 'translateY(60px) scale(1.080)' }, { opacity: 1, offset: .4 }, { opacity: 1, transform: 'none' }], { duration: 800, delay: i * 90 }));
    if (matchMedia('(pointer:fine)').matches) $('#n0').focus();
    $('.ob-b', o).onclick = e => wipe(...centre(e.target), 'ivory', () => adding ? leave() : onboard('who'));
    $('form', o).onsubmit = e => { e.preventDefault(); if (!validate(o, Object.fromEntries(types.map((_, i) => ['n' + i, [filled, 'Please type a name. Any name will do.']])))) return; const ps = types.map((x, i) => ({ type: x, name: cleanName($('#n' + i).value) })); $('.name .btn', o).disabled = true;
      wipe(...centre($('.name .btn', o)), mood(t), () => { Store.setPals(adding ? [...pals(), ...ps] : ps, adding ? pals().length : 0); refresh(); leave(true); }); };
  }
  const leave = go => { o.innerHTML = ''; Main.inert = false; if (go) { tab('home', true); play($('#v-home .ph'), [{ transform: 'translateX(60px) scale(1.060)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 760 }); play($('#v-home .hi'), [{ transform: 'translateX(-40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: 80, duration: 640 }); rise([...$('#v-home').children].slice(1), { delay: 140, y: 50 }); play($('#tabs'), [{ transform: 'translateY(100%)' }, { transform: 'none' }], { delay: 200 }); } };
}
function restart() { closeAll(); Store.clear(); Shop.grid = false; $('#v-shop').innerHTML = Views.shop(); Shop.start(); refresh(); tab('home', true); onboard('hello'); }
$('#again').onclick = () => { $('#fx').innerHTML = ''; restart(); };

$('#v-shop').innerHTML = Views.shop(); $('#v-care').innerHTML = Views.care(); Shop.start(); refresh(); tab('home', true);
new ResizeObserver(() => { if (here === 'shop') Shop.paint(Shop.pos); const c = $('#tabs [aria-current]'); c && ($('.dot').style.transform = `translate3d(${c.offsetLeft}px,0,0)`, dotX = c.offsetLeft); }).observe(App);
if (!pals().length) onboard('hello');
else rise([...$('#v-home').children].slice(1), { y: 40 });
/* Fetch the rest of the packs once the first screen is up, so nothing pops in late */
addEventListener('load', () => setTimeout(() => PRP.products.forEach(p => ['', '-back'].forEach(s => { new Image().src = `img/cut/${p.id}${s}.webp`; })), 600));
