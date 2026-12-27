/* The four tabs, the product page, search and the reading pages. */
const pals = () => Store.state.pals, pal = () => pals()[Store.state.active] || { type: 'dog', name: 'Milo' };
const face = t => t === 'cat' ? 'luna' : 'milo', mood = t => t === 'cat' ? 'sage' : 'accent';
const fits = (p, t) => p.pet === t || p.pet === 'both';
const mine = () => PRP.products.filter(p => fits(p, pal().type)).sort((a, b) => (b.pet !== 'both') - (a.pet !== 'both') || a.featured - b.featured);
const fit = n => Math.max(4, n.length > 8 ? n.length * 1.18 : n.length); // long names get smaller so they stay clear of the photo
const nm = () => esc(pal().name);
const tile = (p, plus = true) => `<div class="tile"><button class="open" data-open="${p.id}"><span class="tb">${pk(p.id)}</span><b>${esc(p.name)}</b><span>${price(p)}</span></button>${plus ? `<button class="add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${I('plus')}</button>` : ''}</div>`;
const bundle = b => `<article class="bun ${b.pet === 'cat' ? 'teal' : 'soft'}"><div class="lineup">${b.items.map(i => `<button data-open="${i}" aria-label="${esc(byId(i).name)}">${pk(i)}</button>`).join('')}</div><div class="rw"><div><h3>${b.name}</h3><p>${b.short}</p></div></div><div class="rw"><b class="pr">${price(b)}</b><button class="pill" data-add="${b.id}">Add bundle ${I('plus')}</button></div></article>`;
const read = a => `<button class="rd" data-read="${a.id}"><span class="t ${a.color}">${pk(a.cut)}</span><span><b>${esc(a.title)}</b><i>${a.topic}, ${a.time}</i></span></button>`;
const hello = () => { const h = new Date().getHours(); return h < 5 ? 'Still up,' : h < 12 ? 'Good morning,' : h < 18 ? 'Good afternoon,' : 'Good evening,'; };

const Views = {
  home() {
    const t = pal().type, list = mine(), own = list.filter(p => p.pet === t), top = own[new Date().getDate() % 4], a = PRP_TEXT.articles[t === 'cat' ? 1 : 2];
    return `<div class="hh ${mood(t)}"><img class="ph" src="img/${face(t)}.jpg" alt="" draggable="false"><div class="hi"><p>${hello()}</p><h1 style="--n:${fit(pal().name)}">${nm()}.</h1></div>${pals().length > 1 ? `<button class="swap" data-swap aria-label="Switch to ${esc(pals()[1 - Store.state.active].name)}"><img src="img/${face(pals()[1 - Store.state.active].type)}-s.jpg" alt=""></button>` : ''}</div>
    <div class="pad up"><div class="bigp"><button class="open" data-open="${top.id}">${pk(top.id)}<span><i>Today’s pick</i><b>${esc(top.name)}</b><span>${esc(top.type)}</span></span></button><button class="pill" data-add="${top.id}" aria-label="Add ${esc(top.name)}, ${price(top)}">${price(top)} ${I('plus')}</button></div></div>
    <h2 class="pad">Picked for ${nm()}</h2><div class="row">${list.filter(p => p !== top).slice(0, 7).map(p => tile(p)).join('')}</div>
    <h2 class="pad">All in one go</h2><div class="pad">${bundle(PRP.bundles.find(b => b.pet === t))}</div>
    <h2 class="pad">Two minutes to read</h2><div class="pad">${read(a)}</div>`;
  },
  shop: () => `<div class="shophead"><div class="rw"><h1>Shop</h1><div class="btns"><button class="rnd" id="s-find" aria-label="Search">${I('search')}</button><button class="rnd" id="s-mode" aria-label="Show as a grid">${I('shop')}</button></div></div><div class="chips" id="chips"></div></div><div id="deck" class="deck" tabindex="0" role="group" aria-label="Products, swipe or use the arrow keys"></div><div id="grid" hidden></div>`,
  care: () => `<div class="pad top"><h1>Pet care</h1><p class="lead">Short, practical reads for ordinary days.</p><div class="reads">${PRP_TEXT.articles.map(read).join('')}</div><p class="small">General information, not veterinary advice.</p></div>`,
  pal() {
    const t = pal().type, seen = new Set(), again = Store.state.orders.flatMap(o => o.lines).filter(l => Store.item(l.id) && !seen.has(l.id) && seen.add(l.id)).slice(0, 4);
    return `<div class="hh ${mood(t)} short"><img class="ph" src="img/${face(t)}.jpg" alt="" draggable="false"><div class="hi"><h1 style="--n:${fit(pal().name)}">${nm()}</h1></div>${pals().length > 1 ? `<button class="swap" data-swap aria-label="Switch to ${esc(pals()[1 - Store.state.active].name)}"><img src="img/${face(pals()[1 - Store.state.active].type)}-s.jpg" alt=""></button>` : ''}</div>
    <div class="pad"><h2>Buy again</h2>${again.length ? again.map(l => { const p = Store.item(l.id); return `<div class="ln"><span class="t">${pk(cutOf(p))}</span><div><b>${esc(p.name)}</b><p>${price(p)}</p></div><button class="pill" data-add="${p.id}" aria-label="Buy ${esc(p.name)} again">Buy again</button></div>`; }).join('') : `<p class="none">Nothing here yet. After your first order, everything ${nm()} likes is one tap away.</p>`}
    <div class="list">${[['orders', 'Past orders'], ['details', `${nm()}’s details`], ...(pals().length < 2 ? [['addpal', 'Add another pal']] : []), ['help', 'Help & about']].map(([k, n]) => `<button data-go="${k}"><b>${n}</b>${I(k === 'addpal' ? 'plus' : 'arrow')}</button>`).join('')}</div></div>`;
  }
};

/* Shop: one pack at a time. pos is a decimal, so the packs can sit anywhere between two products. */
const STEP = .54; // how far apart the packs sit, as a share of the screen
const Shop = { all: false, cat: '', grid: false, pos: 0, list: [], at: -1,
  fill(keep) {
    this.list = (this.all ? [...PRP.products].sort((a, b) => a.featured - b.featured) : mine()).filter(p => !this.cat || p.category === this.cat);
    $('#chips').innerHTML = `<button class="chip mine" data-all aria-pressed="${!this.all}">For ${nm()}</button>` + PRP.categories.map(c => `<button class="chip" data-cat="${c.id}" aria-pressed="${this.cat === c.id}">${esc(c.name.split(' & ')[0].replace('Everyday ', ''))}</button>`).join('');
    const d = $('#deck'); d.innerHTML = this.list.map((p, i) => `<div class="card" data-i="${i}">${pk(p.id)}</div>`).join('') + '<div class="say"></div>';
    this.cards = $$('.card', d); this.at = -1; this.pos = keep ? clamp(this.pos, 0, this.list.length - 1) : 0; this.paint(this.pos);
    $('#grid').innerHTML = `<div class="tiles">${this.list.map(p => tile(p)).join('')}</div>${this.cat ? '' : `<h2>Starter bundles</h2>${PRP.bundles.filter(b => this.all || b.pet === pal().type).map(bundle).join('')}`}`;
  },
  paint(x) {
    this.pos = x; const w = size().w;
    this.cards.forEach((c, i) => { const d = i - x, a = Math.abs(d); if (a > 2.2) { c.style.visibility = 'hidden'; return; } c.style.visibility = ''; c.style.transform = `translate3d(${d * w * STEP}px,${a * 26}px,0) rotate(${d * 7}deg) scale(${Math.max(.4, 1 - a * .42)})`; c.style.zIndex = 9 - Math.round(a * 2); });
    const n = clamp(Math.round(x), 0, this.list.length - 1); if (n !== this.at) this.name(n);
  },
  name(n) {
    const first = this.at < 0, dir = n > this.at ? 1 : -1; this.at = n; const p = this.list[n], v = $('#v-shop'); v.dataset.on = this.grid ? 'ivory' : ON[p.color];
    const s = $('.say'); s.innerHTML = `<div><h2>${esc(p.name)}</h2><p>${esc(p.type)}, ${p.size}</p></div><button class="btn" data-drop="${p.id}">Add to cart, ${price(p)}</button><span class="cnt">${n + 1} of ${this.list.length}</span>`;
    if (!first) play(s.firstChild, [{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 420 });
  },
  to(n, v = 0) { this.sp && this.sp.stop(); this.sp = spring({ from: this.pos, to: clamp(n, 0, this.list.length - 1), v, k: 210, c: 24, on: x => this.paint(x) }); },
  mode(g) {
    this.grid = g; const d = $('#deck'), r = $('#grid'); d.hidden = g; r.hidden = !g; $('#s-mode').innerHTML = I(g ? 'one' : 'shop'); $('#s-mode').setAttribute('aria-label', g ? 'Show one at a time' : 'Show as a grid');
    $('#v-shop').dataset.on = g ? 'ivory' : ON[this.list[this.at].color]; $('#v-shop').scrollTop = 0;
    g ? rise($$('.tile', r)) : (this.paint(this.pos), play(this.cards[this.at].firstChild, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }]));
  },
  start() {
    const d = $('#deck'); let p0;
    drag(d, { start: i => { if (i.axis !== 'x') return false; this.sp && this.sp.stop(); p0 = this.pos; return true; },
      move: i => { let x = p0 - i.dx / (size().w * STEP); const m = this.list.length - 1; if (x < 0) x *= .32; if (x > m) x = m + (x - m) * .32; this.paint(x); },
      end: i => { const v = -i.v.x / (size().w * STEP); this.to(clamp(Math.round(this.pos + v * .16), Math.round(p0) - 1, Math.round(p0) + 1 + (Math.abs(v) > 14 ? 1 : 0)), v); } });
    d.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; const i = +c.dataset.i; i === this.at ? product(this.list[i].id, $('.pk', c)) : this.to(i); });
    d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') this.to(this.at + 1); else if (e.key === 'ArrowLeft') this.to(this.at - 1); else if (e.key === 'Enter' && e.target === d) product(this.list[this.at].id, $('.pk', this.cards[this.at])); });
    $('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; if ('all' in b.dataset) this.all = !this.all; else this.cat = this.cat === b.dataset.cat ? '' : b.dataset.cat; const s = $('#chips').scrollLeft; this.fill(); $('#chips').scrollLeft = s; this.grid ? ($('#v-shop').dataset.on = 'ivory', rise($$('.tile', $('#grid')))) : this.cards.slice(0, 2).forEach((c, i) => play(c.firstChild, [{ transform: 'translateY(60px) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { delay: i * 70 })); say(`${this.list.length} products`); });
    $('#s-mode').onclick = () => this.mode(!this.grid); $('#s-find').onclick = search;
  }
};

/* Product page. The pack flies here from wherever it was tapped, turns with a sideways drag and closes with a pull down. */
function product(id, src) {
  const p = byId(id), fg = ['food', 'grooming'].includes(p.category), acc = (t, b) => `<details><summary>${t}${I('plus')}</summary><div>${b}</div></details>`;
  const l = page(`<div class="bgc" data-on="${ON[p.color]}"></div><div class="stage" data-on="${ON[p.color]}"><div class="hero3"><div class="turn"><div class="f">${pk(id)}</div><div class="f b">${pk(id, '-back')}</div></div></div></div>
  <div class="body"><div class="rw"><h1>${esc(p.name)}</h1><b class="pr">${price(p)}</b></div><p class="lead">${esc(p.short)}</p><p class="small">${esc(p.type)}, ${p.size}. ${FOR[p.pet]}.</p>
  ${acc('Overview', `<p>${esc(p.long)}</p><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`)}${acc(fg ? 'Ingredients (concept)' : 'Materials (concept)', `<p>${esc(p.materials)}</p>`)}${acc('How to use', `<p>${esc(p.usage)}</p>`)}${acc('Shipping & returns', '<p>Free shipping on orders over $50, otherwise a sample rate of $5.95. This is a demo, so nothing is really shipped.</p>')}
  <h2>Goes well with</h2><div class="row">${p.related.map(byId).map(q => tile(q)).join('')}</div></div>
  <div class="buy"><div class="qty"><button data-n="-1" aria-label="One less">${I('minus')}</button><span role="status" aria-label="Quantity">1</span><button data-n="1" aria-label="One more">${I('plus')}</button></div><button class="btn" id="p-add">Add to cart</button></div>
  <div class="nav"><button class="rnd" data-back aria-label="Back">${I('back')}</button><button class="rnd bagb" data-cart aria-label="Open cart">${I('bag')}<i class="count"></i></button></div>
  <button class="rnd flipb" aria-label="Turn the pack around">${I('flip')}</button>`, { kind: 'zoom', cls: 'prod', src, closing: () => face2(Math.round(ang / 360) * 360) });
  const el = l.el, turn = $('.turn', el), stage = $('.stage', el); let ang = 0, sp, a0, how, n = 1; counts(); $$('.row', el).forEach(mouseRow);
  const show = a => { ang = a; turn.style.transform = `rotateY(${a}deg)`; }, face2 = (to, v = 0) => { sp && sp.stop(); sp = spring({ from: ang, to, v, k: 130, c: 17, eps: .05, on: show }); };
  const flip = () => { face2(Math.round(ang / 180) * 180 + 180); say(Math.abs(Math.round(ang / 180)) % 2 ? 'Front of the pack' : 'Back of the pack'); };
  drag(stage, { down: e => e.clientX - App.getBoundingClientRect().left >= 34, start: i => { how = i.axis; if (how === 'y' && i.dy < 0) return false; if (how === 'x') { sp && sp.stop(); a0 = ang; } else grab(l); return true; },
    move: i => how === 'x' ? show(a0 + i.dx * .75) : paint(l, clamp(1 - i.dy / (size().h * .8), 0, 1)),
    end: i => how === 'x' ? face2(clamp(Math.round((ang + i.v.x * .12) / 180), Math.round(a0 / 180) - 1, Math.round(a0 / 180) + 1) * 180, i.v.x * .75) : letGo(l, i.dy / (size().h * .5), i.v.y / size().h, i.cancel) });
  stage.addEventListener('click', flip); $('.flipb', el).onclick = flip;
  $('.buy', el).addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { n = clamp(n + +b.dataset.n, 1, 20); const s = $('.qty span', el); s.textContent = n; bump(s); } });
  $('#p-add', el).onclick = () => { Store.add(id, n); toss($('.f .pk img', el), $('.bagb', el), true); };
  play($('.flipb', el), [{ transform: 'scale(0)' }, { transform: 'none' }], { delay: 380 });
}

const bar = t => `<div class="nav"><button class="rnd" data-back aria-label="Back">${I('back')}</button><b>${t}</b><span></span></div>`;
function article(id) {
  const a = PRP_TEXT.articles.find(a => a.id === id);
  const l = page(`<div class="sc"><div class="ahead ${a.color}">${pk(a.cut)}<h1>${esc(a.title)}</h1></div><div class="pad"><p class="lead">${esc(a.intro)}</p>${a.body.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`).join('')}<h2>Handy for this</h2></div><div class="row">${a.products.map(byId).map(p => tile(p)).join('')}</div><p class="small pad">General information, not veterinary advice.</p></div>${bar('')}`, { cls: 'art' }); $$('.row', l.el).forEach(mouseRow);
}
function search() {
  const l = page(`<div class="sc top2"><h1 class="vh">Search</h1><div class="pad"><label class="vh" for="q">Search products</label><input id="q" type="search" placeholder="Search products" autocomplete="off"><p class="small" id="q-n" role="status"></p><div id="q-out"></div></div></div>${bar('Search')}`), q = $('#q', l.el);
  const go = () => {
    const w = q.value.trim().toLowerCase(), ws = w.split(/\s+/), list = w ? PRP.products.filter(p => { const t = [p.name, p.type, p.short, p.long, p.materials, p.category, FOR[p.pet]].join(' ').toLowerCase(); return ws.every(x => t.includes(x)); }) : mine().slice(0, 4);
    $('#q-n', l.el).textContent = !w ? 'A few places to start' : list.length ? `${list.length} result${list.length > 1 ? 's' : ''}` : 'Nothing found. Try “bowl”, “cat” or “wash”.';
    glide(l.el, () => { $('#q-out', l.el).innerHTML = list.map(p => `<button class="ln" data-row="${p.id}" data-open="${p.id}"><span class="t">${pk(p.id)}</span><span><b>${esc(p.name)}</b><i>${esc(p.type)}</i></span><b>${price(p)}</b></button>`).join(''); });
  };
  q.oninput = go; go(); l.opened = () => { l.opened = null; q.focus(); };
}
const orderCard = o => `<details class="ord"><summary><span><b>${o.no}</b><i>${o.date}</i></span><b>${usd(o.total)}</b></summary><div>${o.lines.map(x => { const p = Store.item(x.id); return `<div class="ln"><span class="t">${pk(cutOf(p))}</span><div><b>${esc(p.name)}</b><p>Quantity ${x.qty}</p></div><b>${usd(Math.round(p.price * 100) * x.qty)}</b></div>`; }).join('')}${sums(o)}</div></details>`;
const text = (t, body) => page(`<div class="sc top2"><div class="pad"><h1>${t}</h1>${body}</div></div>${bar('')}`);
const Go = {
  orders: () => text('Past orders', Store.state.orders.length ? `<p class="small">Demo orders, saved on this device only.</p>${Store.state.orders.map(orderCard).join('')}` : `<p class="lead">No orders yet. ${nm()} is waiting patiently.</p>`),
  details() {
    const l = text(`${nm()}’s details`, `<form id="pd" novalidate>${field('pd-name', 'Name', { value: pal().name })}<div class="seg" role="group" aria-label="Type"><button type="button" data-t="dog" aria-pressed="${pal().type === 'dog'}">Dog</button><button type="button" data-t="cat" aria-pressed="${pal().type === 'cat'}">Cat</button></div><button class="btn">Save</button></form>${pals().length > 1 ? `<button class="lnk" id="pd-rm">Remove ${nm()}</button>` : ''}<button class="lnk" id="pd-clear">Clear demo data</button>`);
    let t = pal().type; const both = pals().length > 1;
    $$('.seg button', l.el).forEach(b => { b.disabled = both; b.onclick = () => { t = b.dataset.t; $$('.seg button', l.el).forEach(x => x.setAttribute('aria-pressed', x === b)); }; });
    $('#pd', l.el).onsubmit = e => { e.preventDefault(); if (!validate(l.el, { 'pd-name': [filled, 'Please add a name.'] })) return; const ps = pals().map((p, i) => i === Store.state.active ? { type: t, name: cleanName($('#pd-name', l.el).value) } : p); wipe(...centre($('.btn', l.el)), mood(t), () => { Store.setPals(ps, Store.state.active); closeAll(); refresh(); tab('pal', true); }); };
    if (both) $('#pd-rm', l.el).onclick = e => { const ps = pals().filter((_, i) => i !== Store.state.active); wipe(...centre(e.target), mood(ps[0].type), () => { Store.setPals(ps, 0); closeAll(); refresh(); tab('pal', true); }); };
    $('#pd-clear', l.el).onclick = e => wipe(...centre(e.target), 'teal', restart);
  },
  addpal: () => onboard('name', pal().type === 'dog' ? ['cat'] : ['dog'], true),
  help: () => text('Help & about', `<p class="lead">Pet R Pals is a fictional brand, made as a portfolio concept. Nothing here is for sale.</p>${PRP_TEXT.faq.map(([g, q]) => `<h2>${g}</h2>${q.map(([t, a]) => `<details><summary>${esc(t)}${I('plus')}</summary><div><p>${esc(a)}</p></div></details>`).join('')}`).join('')}${[['Shipping & returns', PRP_TEXT.shipping], ['Privacy (demo)', PRP_TEXT.privacy], ['Terms (demo)', PRP_TEXT.terms]].map(([t, b]) => `<h2>${t}</h2>${b.map(([h, x]) => `<details><summary>${esc(h)}${I('plus')}</summary><div><p>${esc(x)}</p></div></details>`).join('')}`).join('')}<p class="small">Milo and Luna are brand characters, and their pictures were made with AI.</p>`)
};
