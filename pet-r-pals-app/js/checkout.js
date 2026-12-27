/* Cart sheet and the four-step demo checkout. Contact and address details stay in memory only. */
const cartEl = $('.cart');
const cartLine = l => { const p = Store.item(l.id), n = esc(p.name); return `<div class="ln" data-row="${l.id}"><span class="t">${pk(cutOf(p))}</span><div><b>${n}</b><p>${p.items ? 'Bundle of ' + p.items.length : esc(p.size)}</p></div><div class="r"><b>${usd(Math.round(p.price * 100) * l.qty)}</b><div class="q"><button data-q="${l.id}" data-d="-1" aria-label="One less ${n}">${I('minus')}</button><span>${l.qty}</span><button data-q="${l.id}" data-d="1" aria-label="One more ${n}">${I('plus')}</button></div></div></div>`; };
function drawCart(first) {
  const n = Store.count(), t = Store.totals(), was = $('.sbar i', cartEl), from = first || !was ? 0 : +was.dataset.p, now = Math.min(1, t.subtotal / PRP.freeShippingOver / 100);
  cartEl.innerHTML = `<div class="grab"><i></i><div class="rw"><h2>Your cart</h2><button class="rnd" data-back aria-label="Close cart">${I('x')}</button></div></div>` + (n ? `<div class="cb"><p class="ship">${t.free ? 'Your order ships free.' : `Add ${usd(t.toFree || 1)} more for free shipping`}</p><div class="sbar"><i data-p="${now}" style="transform:scaleX(${now})"></i></div>${Store.state.cart.map(cartLine).join('')}
  <form id="promo" novalidate><label class="vh" for="code">Promo code</label><input id="code" placeholder="Promo code, try MILO10" value="${esc(Store.state.promo)}" autocomplete="off"><button class="pill">Apply</button></form><p class="small" id="code-n" role="status">${Store.state.promo ? 'MILO10 is on. 10% off this demo order.' : ''}</p></div>
  <div class="cf">${sums(t)}<button class="btn" id="check">Check out</button></div>` : `<div class="cb none"><p class="lead">Nothing in here yet. ${nm()} finds this hard to believe.</p><button class="btn" data-shop>Start shopping</button></div>`);
  if (n) play($('.sbar i', cartEl), [{ transform: `scaleX(${from})` }, { transform: `scaleX(${now})` }], { duration: 700, delay: first ? 220 : 0 });
}
const cartL = () => layers.find(l => l.kind === 'sheet');
function openCart() {
  if (cartL()) return; const el = $('#sheet'); Stack.append(el); el.hidden = false; el.inert = false; el.style.cssText = ''; drawCart(true);
  open({ kind: 'sheet', el, body: cartEl, scrim: $('.scrim', el) }); rise($$('.ln', cartEl), { delay: 90, y: 40 });
}
$('.scrim').onclick = () => close();
drag(cartEl, { down: e => !e.target.closest('input'), start: i => { const c = $('.cb', cartEl); if (i.axis !== 'y' || i.dy < 0 || (c && c.contains(i.e.target) && c.scrollTop > 0)) return false; grab(cartL()); return true; },
  move: i => { const l = cartL(), h = cartEl.offsetHeight; l && paint(l, i.dy > 0 ? 1 - i.dy / h : 1 + Math.min(.02, -i.dy / h * .15)); },
  end: i => { const l = cartL(), h = cartEl.offsetHeight; l && letGo(l, i.dy / h, i.v.y / h, i.cancel); } });
cartEl.addEventListener('click', e => {
  const q = e.target.closest('[data-q]');
  if (q) {
    const id = q.dataset.q, d = +q.dataset.d, l = Store.state.cart.find(l => l.id === id), gone = l.qty + d < 1, row = q.closest('.ln');
    const go = () => { const st = $('.cb', cartEl).scrollTop; glide(cartEl, () => { Store.setQty(id, l.qty + d); drawCart(); }); $('.cb', cartEl).scrollTop = st; counts(); const b = $(`[data-q="${id}"][data-d="${d}"]`, cartEl); if (b) { b.focus({ preventScroll: true }); bump(b.parentNode.children[1]); } else $('h2', cartEl).focus(); };
    if (gone) { row.style.pointerEvents = 'none'; play(row, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-60px)' }], { duration: 170, easing: 'ease-in', fill: 'both' }).finished.then(go); } else go();
  }
  if (e.target.closest('#check')) checkout();
  if (e.target.closest('[data-shop]')) { while (layers.length > 1) { layers.splice(0, 1); break; } close(); if (!layers.length) tab('shop'); }
});
cartEl.addEventListener('submit', e => { e.preventDefault(); const v = $('#code').value, ok = Store.promo(v); drawCart(); if (!ok) { $('#code').value = v; $('#code-n').textContent = v.trim() ? 'That code is not part of this demo. Try MILO10.' : 'Promo code removed.'; } });

function checkout() {
  const names = ['Contact', 'Delivery', 'Payment', 'Review'], t = Store.totals(); let s = 0, pay = 'Demo card';
  const panes = [
    `<h1>Who is it for?</h1><p class="lead">You are checking out as a guest. Please use made-up details.</p>${field('k-name', 'Full name', { auto: 'name' })}${field('k-email', 'Email', { type: 'email', auto: 'email' })}${field('k-phone', 'Phone', { type: 'tel', auto: 'tel' })}`,
    `<h1>Where should it go?</h1>${field('k-a1', 'Address line 1', { auto: 'address-line1' })}${field('k-a2', 'Address line 2', { optional: 1, auto: 'address-line2' })}<div class="two">${field('k-city', 'City', { auto: 'address-level2' })}${field('k-state', 'State', { auto: 'address-level1' })}</div><div class="two">${field('k-zip', 'ZIP code', { auto: 'postal-code', mode: 'numeric' })}<div class="field"><label>Country</label><p class="fix">United States</p></div></div><label class="ck1"><input type="checkbox" id="k-same" checked> Billing address is the same</label><div id="bill" hidden>${field('k-bill', 'Billing address')}</div><p class="small">Standard shipping (demo): ${t.shipping ? usd(t.shipping) : 'free, because your order is over $50'}.</p>`,
    `<h1>Payment</h1><p class="demo">Demo checkout. No real payment will be processed.</p><div role="group" aria-label="Choose a demo method">${[['Demo card', '4242 4242 4242 4242, expires 12/30'], ['Demo wallet', 'A pretend one-tap payment']].map(([n, d], i) => `<button type="button" class="opt" data-pay="${n}" aria-pressed="${!i}"><i></i><span><b>${n}</b>${d}</span></button>`).join('')}</div><p class="small">These numbers are fake samples. There is nowhere to type a real card, on purpose.</p>${sums(t)}`,
    '<h1>One last look</h1><div id="rev"></div>'];
  const l = page(`<div class="ckh"><div class="nav"><button class="rnd" data-back aria-label="Back">${I('back')}</button><b id="k-t"></b><span></span></div><div class="segs">${names.map(() => '<i><b></b></i>').join('')}</div></div><form id="co" novalidate><div class="track">${panes.map(p => `<div class="pane">${p}</div>`).join('')}</div><div class="cf"><button class="btn"></button></div></form>`, { kind: 'up', cls: 'ck', goBack: () => { if (!s) return false; go(s - 1); return true; } });
  const el = l.el, track = $('.track', el), ps = $$('.pane', el), v = id => $('#' + id, el).value.trim(); let pos = 0, sp;
  const put = x => { pos = x; track.style.transform = `translate3d(${-x * 100}%,0,0)`; $$('.segs b', el).forEach((b, i) => { b.style.transform = `scaleX(${clamp(x + 1 - i, 0, 1)})`; }); };
  const go = n => {
    s = n; ps.forEach((p, i) => { p.inert = i !== n; }); if (n === 3) review(); $('#k-t', el).textContent = `Step ${n + 1} of 4`; $('.cf .btn', el).textContent = n === 3 ? 'Place demo order' : 'Continue to ' + names[n + 1].toLowerCase();
    sp && sp.stop(); sp = spring({ from: pos, to: n, k: 300, c: 34, on: put }); ps[n].scrollTop = 0; const h = $('h1', ps[n]); h.tabIndex = -1; h.focus({ preventScroll: true });
  };
  const review = () => { $('#rev', el).innerHTML = [['Contact', 0, [v('k-name'), v('k-email'), v('k-phone')]], ['Delivery', 1, [v('k-a1'), v('k-a2'), `${v('k-city')}, ${v('k-state')} ${v('k-zip')}`, $('#k-same', el).checked ? '' : 'Billing: ' + v('k-bill')]], ['Payment', 2, [pay]]].map(([n, i, a]) => `<div class="rv"><div class="rw"><b>${n}</b><button type="button" class="lnk" data-step="${i}" aria-label="Edit ${n.toLowerCase()}">Edit</button></div><p>${a.filter(Boolean).map(esc).join('<br>')}</p></div>`).join('') + sums(Store.totals()); };
  const rules = () => [{ 'k-name': [filled, 'Please add a name.'], 'k-email': [isEmail, 'Please enter an email like name@example.com.'], 'k-phone': [x => x.replace(/\D/g, '').length >= 10, 'Please enter a 10-digit phone number.'] },
    { 'k-a1': [filled, 'Please add a street address.'], 'k-city': [filled, 'Please add a city.'], 'k-state': [x => x.length > 1, 'Add a state, such as CA.'], 'k-zip': [x => /^\d{5}(-\d{4})?$/.test(x), 'Enter a 5-digit ZIP.'], ...($('#k-same', el).checked ? {} : { 'k-bill': [filled, 'Please add a billing address.'] }) }, {}, {}][s];
  $('#k-same', el).onchange = e => { $('#bill', el).hidden = e.target.checked; };
  el.addEventListener('click', e => { const o = e.target.closest('[data-pay]'), st = e.target.closest('[data-step]'); if (o) { e.preventDefault(); pay = o.dataset.pay; $$('[data-pay]', el).forEach(b => b.setAttribute('aria-pressed', b === o)); bump($('i', o)); } if (st) go(+st.dataset.step); });
  $('#co', el).onsubmit = e => { e.preventDefault(); if (el.inert || !validate(el, rules())) return; if (s < 3) return go(s + 1); const b = $('.cf .btn', el); b.disabled = true; wipe(...centre(b), mood(pal().type), () => thanks(Store.placeOrder())); };
  go(0); put(0);
}

function thanks(o) {
  closeAll(); refresh(); tab('home', true); const t = pal().type, d = $('#onb'); Main.inert = true;
  const ids = [...new Set(o.lines.flatMap(l => { const p = Store.item(l.id); return p.items || [p.id]; }))].slice(0, 4);
  d.innerHTML = `<section class="ob ${mood(t)} done"><img class="big" src="img/${face(t)}.jpg" alt=""><div class="lineup">${ids.map(i => pk(i)).join('')}</div><h1>Thank you. ${nm()} is already at the door.</h1><p>Demo order ${o.no}, ${usd(o.total)}. This is a demo, so no real order was placed.</p><button class="btn">Back to home</button></section>`;
  play($('.big', d), [{ transform: 'translateY(50px) scale(1.06)' }, { transform: 'none' }], { duration: 900 });
  $$('.lineup .pk', d).forEach((p, i) => play(p, [{ opacity: 0, transform: 'translateY(-240px) rotate(-14deg)' }, { opacity: 1, offset: .15 }, { opacity: 1, transform: 'none' }], { delay: 380 + i * 110, duration: 800 }));
  rise([$('h1', d), $('p', d), $('.btn', d)], { delay: 260 }); const h = $('h1', d); h.tabIndex = -1; h.focus();
  $('.btn', d).onclick = e => wipe(...centre(e.target), 'ivory', () => { d.innerHTML = ''; Main.inert = false; tab('home', true); rise($('#v-home').children); });
}
