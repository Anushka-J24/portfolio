/* One function per page. Each returns { title, html, after? }. */
const F = {}; // remembered filters per collection
const flow = { step: 0, data: {}, last: null }; // checkout state, in memory only

const collectionPage = (key, o) => {
  F[key] = F[key] || { pet: '', cat: '', max: '', sort: 'featured' };
  return { title: o.title, html: `<section class="chead ${o.color}"><div class="ct"><h1>${esc(o.title)}</h1><p>${esc(o.intro)}</p></div><div class="photo"><img src="${o.image}" alt="${esc(o.alt)}" class="${o.fit || ''}"></div></section>
  <section class="wrap shop"><div class="filters" id="filters"></div><p class="n" id="n" role="status"></p><div id="list"></div></section>
  ${o.after || ''}`,
  after() {
    const f = F[key], draw = () => {
      const chip = (g, v, t) => `<button class="chip" data-f="${g}" data-v="${v}" aria-pressed="${f[g] === v}">${esc(t)}</button>`;
      const act = document.activeElement, fk = act && act.dataset ? act.dataset.f + '|' + act.dataset.v : '', fid = act && act.id;
      $('#filters').innerHTML = `${o.pet ? '' : `<div role="group" aria-label="Pet">${chip('pet', '', 'All pets')}${chip('pet', 'dog', 'Dogs')}${chip('pet', 'cat', 'Cats')}</div>`}
      ${o.cat ? '' : `<div role="group" aria-label="Category">${chip('cat', '', 'Everything')}${PRP.categories.map(c => chip('cat', c.id, c.name.split(' & ')[0].replace('Everyday Living', 'Living'))).join('')}</div>`}
      <div class="sel"><label>Price <select id="f-max">${[['', 'Any price'], ['0-15', 'Under $15'], ['15-20', '$15 to $20'], ['20-99', '$20 and over']].map(([v, t]) => `<option value="${v}"${f.max === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      <label>Sort <select id="f-sort">${[['featured', 'Featured'], ['low', 'Price, low to high'], ['high', 'Price, high to low'], ['name', 'Name']].map(([v, t]) => `<option value="${v}"${f.sort === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label></div>`;
      const [lo, hi] = f.max ? f.max.split('-').map(Number) : [0, 1e9], pet = o.pet || f.pet, c = o.cat || f.cat;
      const list = PRP.products.filter(p => (!pet || p.pet === pet || p.pet === 'both') && (!c || p.category === c) && p.price >= lo && p.price < hi)
        .sort((a, b) => f.sort === 'low' ? a.price - b.price : f.sort === 'high' ? b.price - a.price : f.sort === 'name' ? a.name.localeCompare(b.name) : a.featured - b.featured);
      const on = f.pet || f.cat || f.max;
      $('#n').innerHTML = `${list.length} product${list.length === 1 ? '' : 's'}${on ? ' <button class="link" id="clear">Clear filters</button>' : ''}`;
      $('#list').innerHTML = list.length ? grid(list) : `<div class="empty"><h2>Nothing fits that mix.</h2><p>Try a wider price range or another category.</p><button class="btn" id="clear2">Clear filters</button></div>`;
      Motion.scan($('#list'));
      if (fk && fk !== 'undefined|undefined') { const b = $$('.chip').find(b => b.dataset.f + '|' + b.dataset.v === fk); b && b.focus(); } else if (/^f-/.test(fid)) $('#' + fid).focus();
      $$('#clear,#clear2').forEach(b => b.onclick = () => { f.pet = f.cat = f.max = ''; draw(); $('#n').scrollIntoView({ block: 'center' }); });
    };
    $('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { f[b.dataset.f] = b.dataset.v; draw(); } });
    $('#filters').addEventListener('change', e => { f[e.target.id.slice(2)] = e.target.value; draw(); });
    draw();
  } };
};
const picks = (pet, title, text, cls) => `<section class="wrap block"><div class="head"><h2>${title}</h2><p>${text}</p></div>${grid(PRP.products.filter(p => p.pet === pet && p.pick).sort((a, b) => a.featured - b.featured).slice(0, 4))}</section>`;
const plain = (title, intro, body, extra = '') => ({ title, html: `<section class="wrap doc"><h1>${title}</h1><p class="lead">${intro}</p><div class="rows">${body.map(([h, t]) => `<div><h2>${esc(h)}</h2><p>${esc(t)}</p></div>`).join('')}</div>${extra}</section>` });
const bundleCard = b => `<article class="bundle ${b.pet === 'cat' ? 'teal' : 'soft'}"><ul class="lineup">${b.items.map(i => { const p = byId(i); return `<li><a href="#product-${i}"><img src="img/cut/${i}.webp" alt="${esc(alt(p))}"><span>${esc(p.name)}</span></a></li>`; }).join('')}</ul><div class="bt"><div><h3>${b.name}</h3><p>${b.short}</p></div><div class="row"><b class="big">${price(b)}</b><button class="btn ${b.pet === 'cat' ? 'light' : ''}" data-add="${b.id}">Add bundle${icon('plus')}</button></div></div></article>`;
const articleList = () => `<ul class="reads">${PRP_TEXT.articles.map(a => `<li><a href="#care-${a.id}"><span class="rt ${a.color}"><img src="img/cut/${a.cut}.webp" alt=""></span><b>${esc(a.title)}</b><span class="rm">${a.topic}, ${a.time}</span>${icon('arrow')}</a></li>`).join('')}</ul>`;

const Pages = {
  home: () => ({ title: 'Home', cls: 'home', html: `
  <section class="hero"><img src="img/hero.jpg" alt="Milo the golden retriever and Luna the tabby cat resting side by side on a cream blanket" fetchpriority="high"><div class="ht"><h1>A little more joy in every pet’s day.</h1><p>Thoughtfully chosen essentials for the pets who make a house feel like home.</p><div class="acts">${btn('#shop', 'Explore the collection', 'light')}${btn('#story', 'Meet Milo & Luna', 'ghost')}</div></div></section>
  <section class="tops" id="tops"><div class="photo"><img src="img/milo.jpg" alt="Milo, a cheerful golden retriever" loading="lazy" data-pet="milo"><img src="img/luna.jpg" alt="Luna, a curious tabby cat, sitting upright" loading="lazy" data-pet="luna"></div>
  <div class="tb"><div class="sw" role="group" aria-label="Whose picks"><button data-pick="milo"><img src="img/milo-s.jpg" alt="">Milo</button><button data-pick="luna"><img src="img/luna-s.jpg" alt="">Luna</button></div><h2></h2><div class="pps"></div><a class="btn" href="#milo"></a></div></section>
  <section class="cols wrap"><h2>Shop by collection</h2><div class="mosaic">${PRP.categories.map(c => `<a class="${c.color}" href="#${c.id}"><img src="${c.image}" alt="${esc(c.name)} products" loading="lazy"><span class="mt"><b>${esc(c.name)}</b><i>${esc(c.intro)}</i><em>Explore collection${icon('arrow')}</em></span></a>`).join('')}</div></section>
  <section class="wrap block" id="b"><div class="head"><h2>Starter bundles</h2><p>Four favourites in one go. Both bundles ship free, because they are over $50.</p></div><div class="bundles">${PRP.bundles.map(bundleCard).join('')}</div></section>
  <section class="wrap block hub"><div><h2>From the Pet Care Hub</h2><p>Short, practical reads. General information, not veterinary advice.</p>${btn('#care', 'All articles', 'outline')}</div>${articleList()}</section>
  <section class="our"><div class="duo"><img src="img/milo-s.jpg" alt="Milo"><img src="img/luna-s.jpg" alt="Luna"></div><h2>A little world for pets and their people.</h2><div><p>It starts with two housemates. Milo thinks every day is the best one yet. Luna would like to see some evidence.</p>${btn('#story', 'Our story')}</div></section>`,
    after() {
      const el = $('#tops'), show = who => {
        const t = PRP.topPicks[who];
        el.className = 'tops ' + (who === 'milo' ? 'accent' : 'sage');
        $$('[data-pick]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === who));
        $$('.photo img', el).forEach(i => { const on = i.dataset.pet === who; i.classList.toggle('on', on); i.toggleAttribute('aria-hidden', !on); });
        const h = $('h2', el); h.textContent = t.title; h.classList.remove('words', 'in');
        $('.pps', el).innerHTML = t.items.map(byId).map(p => `<article class="pp"><a href="#product-${p.id}"><img src="img/cut/${p.id}.webp" alt="${esc(alt(p))}"><span class="row"><b>${esc(p.name)}</b><b>${price(p)}</b></span><span class="sub">${esc(p.type)}</span></a><button class="quick" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${icon('plus')}</button></article>`).join('');
        const a = $('.tb>.btn', el); a.href = '#' + who; a.innerHTML = t.all + icon('arrow');
      };
      show('milo');
      $$('[data-pick]', el).forEach(b => b.onclick = () => { if (b.getAttribute('aria-pressed') !== 'true') { show(b.dataset.pick); Motion.scan(el); } });
    } }),
  shop: () => collectionPage('shop', { title: 'Shop all', intro: 'Twenty everyday things for dogs, cats and the people who live with them.', color: 'teal', image: 'img/scene-food.jpg', alt: 'Five Pet R Pals food pouches' }),
  dogs: () => collectionPage('dogs', { title: 'Dogs', pet: 'dog', intro: 'Led by Milo, who has never met a walk he did not like.', color: 'accent', image: 'img/milo.jpg', alt: 'Milo, a cheerful golden retriever', fit: 'face' }),
  cats: () => collectionPage('cats', { title: 'Cats', pet: 'cat', intro: 'Curated by Luna, who has read every label and sat on most of the boxes.', color: 'sage', image: 'img/luna.jpg', alt: 'Luna, a curious tabby cat', fit: 'face' }),
  milo: () => ({ title: 'Milo’s Picks', html: `<section class="chead accent"><div class="ct"><h1>Milo’s Picks</h1><p>Everything he would carry to the front door, if his mouth were bigger.</p></div><div class="photo"><img class="face" src="img/milo.jpg" alt="Milo, a cheerful golden retriever"></div></section>${[['Milo’s Mealtime Picks', 'food'], ['Milo’s Grooming Routine', 'grooming'], ['Milo’s Playtime', 'toys'], ['Out with Milo', 'living']].map(([t, c]) => `<section class="wrap block"><h2 class="h3">${t}</h2>${grid(PRP.products.filter(p => p.category === c && p.pet === 'dog'), 'three')}</section>`).join('')}` }),
  luna: () => ({ title: 'Luna’s Favourites', html: `<section class="chead sage"><div class="ct"><h1>Luna’s Favourites</h1><p>A short list. She has standards.</p></div><div class="photo"><img class="face" src="img/luna.jpg" alt="Luna, a curious tabby cat"></div></section>${[['Luna’s Little Cravings', p => p.category === 'food' && p.pet !== 'dog'], ['Luna’s Playtime', p => p.category === 'toys' && p.pet === 'cat'], ['Luna’s Cozy Corner', p => ['fresh-whiskers', 'little-explorer', 'nest-and-nuzzle'].includes(p.id)]].map(([t, f]) => `<section class="wrap block"><h2 class="h3">${t}</h2>${grid(PRP.products.filter(f), 'three')}</section>`).join('')}` }),
  bundles: () => ({ title: 'Starter bundles', html: `<section class="wrap doc wide"><h1>Starter bundles</h1><p class="lead">Two easy ways to begin. Each bundle uses products from the collection and costs a little less than buying them one by one.</p><div class="bundles">${PRP.bundles.map(bundleCard).join('')}</div></section>` }),
  product: id => {
    const p = byId(id); if (!p) return Pages.missing();
    const c = cat(p.category), fg = ['food', 'grooming'].includes(p.category);
    const acc = (t, b, open) => `<details${open ? ' open' : ''}><summary>${t}${icon('plus')}</summary><div>${b}</div></details>`;
    return { title: p.name, html: `<nav class="wrap crumb" aria-label="Breadcrumb"><a href="#shop">Shop</a><a href="#${c.id}">${esc(c.name)}</a><span>${esc(p.name)}</span></nav>
    <section class="wrap pdp"><div class="gal"><div class="gm" id="gal" tabindex="0" role="region" aria-label="Product photos">${img(id, alt(p), { big: 1, eager: 1 })}${img(id + '-back', alt(p, 1), { big: 1 })}</div><div class="th"><button data-g="0" aria-label="Show the front" aria-current="true"><img src="img/p/${id}-s.jpg" alt=""></button><button data-g="1" aria-label="Show the back"><img src="img/p/${id}-back-s.jpg" alt=""></button></div></div>
    <div class="info"><h1>${esc(p.name)}</h1><p class="lead">${esc(p.short)}</p><div class="row"><b class="big">${price(p)}</b><span>${esc(p.size)} · ${PET[p.pet]}</span></div>
    ${p.pick ? `<a class="pick" href="#${p.pet === 'dog' ? 'milo' : 'luna'}"><img src="img/${p.pet === 'dog' ? 'milo' : 'luna'}-s.jpg" alt="">${p.pet === 'dog' ? 'One of Milo’s picks' : 'One of Luna’s favourites'}</a>` : ''}
    <div class="buy"><div class="qty"><button id="q-less" aria-label="One less">${icon('minus')}</button><span id="q" role="status" aria-label="Quantity">1</span><button id="q-more" aria-label="One more">${icon('plus')}</button></div><button class="btn full" id="add">Add to cart</button></div>
    ${acc('Overview', `<p>${esc(p.long)}</p>`, 1)}${acc('Features', `<ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>`)}${acc(fg ? 'Ingredients (concept)' : 'Materials (concept)', `<p>${esc(p.materials)}</p><p class="sub">A concept list for a fictional product.</p>`)}${acc('How to use', `<p>${esc(p.usage)}</p>`)}${acc('Shipping & returns', '<p>Free shipping on orders over $50, otherwise a sample rate of $5.95. This is a portfolio demo, so nothing is really shipped. <a href="#shipping">Read more</a></p>')}</div></section>
    <section class="wrap block"><div class="head"><h2>Goes well with</h2></div>${grid(p.related.map(byId), 'three')}</section>`,
    after() {
      let q = 1; const set = v => { q = Math.max(1, Math.min(20, v)); $('#q').textContent = q; }; $('#q-less').onclick = () => set(q - 1); $('#q-more').onclick = () => set(q + 1);
      $('#add').onclick = e => { const b = e.currentTarget; Store.add(id, q); b.innerHTML = 'Added' + icon('check'); setTimeout(() => { if (b.isConnected) b.textContent = 'Add to cart'; }, 1600); openCart(); };
      const g = $('#gal'), go = i => g.scrollTo({ left: i * g.clientWidth, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
      $$('[data-g]').forEach(b => b.onclick = () => go(+b.dataset.g));
      g.onkeydown = e => { if (/^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : 0); } };
      g.onscroll = () => { const i = Math.round(g.scrollLeft / g.clientWidth); $$('[data-g]').forEach(b => b.toggleAttribute('aria-current', +b.dataset.g === i)); };
    } };
  },
  story: () => ({ title: 'Our Story', html: `<section class="tale first"><div class="photo"><img src="img/home.jpg" alt="Milo lying on a rug in a sunny living room while Luna touches noses with him"></div><div class="wrap"><h1>A little world for pets and their people.</h1><div><p>Pet R Pals began with a simple thought: most of life with a pet happens on ordinary days. So we imagined a brand for the ordinary days.</p></div></div></section>
  <section class="who"><div class="accent"><div class="photo"><img src="img/milo.jpg" alt="Milo, a cheerful golden retriever" loading="lazy"></div><div><h2>Milo</h2><p>Golden retriever. Playful, loyal and adventurous, with a deep belief that every visitor came to see him. He looks after the dog side of things.</p>${btn('#milo', 'Milo’s picks')}</div></div><div class="sage"><div class="photo"><img src="img/luna.jpg" alt="Luna, a curious tabby cat" loading="lazy"></div><div><h2>Luna</h2><p>Tabby cat. Curious, clever and independent, unless there is a warm lap going. She looks after the cat side, and has notes on the dog side too.</p>${btn('#luna', 'Luna’s favourites')}</div></div></section>
  <section class="wrap doc"><div class="rows"><div><h2>Paw and leaves</h2><p>Our mark brings two ideas together. The paw stands for pets, their company and their loyalty. The leaves around it stand for thoughtful care, inspired by nature.</p></div><div><h2>One colour at a time</h2><p>Every pack wears a single colour, a clear name and a small line drawing. A dog means it is for dogs. A cat means it is for cats. No drawing means they can share.</p></div><div><h2>Twenty things</h2><p>We kept the collection small enough to know by heart: dinner, bath day, playtime and everything by the front door.</p></div></div>${note('Pet R Pals is a fictional brand concept created for a portfolio showcase. Milo and Luna are brand characters, and their pictures were made with AI.')}${btn('#shop', 'Explore the collection')}</section>` }),
  care: () => ({ title: 'Pet Care Hub', html: `<section class="wrap doc wide"><h1>Pet Care Hub</h1><p class="lead">Short, practical reads for ordinary days with dogs and cats.</p>${articleList()}${note('General lifestyle information only, not veterinary advice. If something seems wrong, call your vet.')}</section>` }),
  article: id => { const a = PRP_TEXT.articles.find(a => a.id === id); if (!a) return Pages.missing(); return { title: a.title, html: `<section class="chead ${a.color}"><div class="ct"><h1>${esc(a.title)}</h1><p>${esc(a.intro)}</p></div><div class="photo"><img src="${a.image}" alt=""></div></section><article class="wrap doc"><div class="rows">${a.body.map(([h, t]) => `<div><h2>${h}</h2><p>${t}</p></div>`).join('')}</div>${note('General information, not veterinary advice.')}</article><section class="wrap block"><div class="head"><h2>Handy for this</h2></div>${grid(a.products.map(byId), 'three')}</section>` }; },
  support: () => ({ title: 'Support', html: `<section class="wrap doc wide"><h1>How can we help?</h1><div class="arts sup"><a class="art teal" href="#faq"><b>FAQ</b><em>Ordering, products, accounts${icon('arrow')}</em></a><a class="art soft" href="#shipping"><b>Shipping & Returns</b><em>How it works in the demo${icon('arrow')}</em></a><a class="art accent" href="#contact"><b>Contact</b><em>Try the demo form${icon('arrow')}</em></a></div></section>` }),
  faq: () => ({ title: 'FAQ', html: `<section class="wrap doc"><h1>Questions, answered</h1>${PRP_TEXT.faq.map(([g, q]) => `<h2 class="h3">${g}</h2>${q.map(([t, a]) => `<details><summary>${esc(t)}${icon('plus')}</summary><div><p>${esc(a)}</p></div></details>`).join('')}`).join('')}<p class="lead">Still curious? <a href="#contact">Send a demo message</a></p></section>` }),
  shipping: () => plain('Shipping & Returns', 'How delivery and returns would work, if this shop were real.', PRP_TEXT.shipping),
  privacy: () => plain('Privacy (demo)', 'A plain-language example policy.', PRP_TEXT.privacy),
  terms: () => plain('Terms (demo)', 'A plain-language example of store terms.', PRP_TEXT.terms),
  contact: () => ({ title: 'Contact', html: `<section class="wrap doc slim"><h1>Say hello</h1><p class="lead">This is a demo form. It checks what you type, but nothing is sent.</p><form id="contact-form" novalidate>${field('c-name', 'Name', { auto: 'name' })}${field('c-email', 'Email', { type: 'email', auto: 'email' })}${field('c-topic', 'Topic', { options: ['A product', 'An order', 'Shipping & returns', 'Something else'] })}${field('c-msg', 'Message', { area: 1 })}<button class="btn">Send demo message${icon('arrow')}</button></form><div id="c-ok" role="status"></div></section>`,
    after() { $('#contact-form').onsubmit = e => { e.preventDefault(); if (!validate(e.target, { 'c-name': [filled, 'Please add your name.'], 'c-email': [isEmail, 'Please enter an email like name@example.com.'], 'c-msg': [v => v.length > 9, 'Please write at least 10 characters.'] })) return; e.target.hidden = true; ['c-name', 'c-email', 'c-msg'].forEach(i => delete draft[i]); $('#c-ok').innerHTML = `<div class="done"><h2>Looks good.</h2><p>In a real shop this message would now be on its way. In this demo it stays right here, and nothing was sent.</p>${btn('#home', 'Back to home')}</div>`; }; } }),
  cart: () => ({ title: 'Cart', html: `<section class="wrap doc wide"><h1>Your cart</h1><div id="cart-page"></div></section>`, after: drawCartPage }),
  checkout: () => {
    if (!Store.count()) return Pages.cart();
    const u = Store.state.user, d = flow.data, names = ['Contact', 'Delivery', 'Payment', 'Review'], s = flow.step;
    const val = (k, x = '') => d[k] ?? x, t = Store.totals();
    const back = s ? `<button type="button" class="link" id="back">Back to ${names[s - 1].toLowerCase()}</button>` : `<a class="link" href="#cart">Back to cart</a>`;
    const steps = [
      () => `<h2>Who is it for?</h2>${u ? `<p class="sub">Signed in to your demo account as ${esc(u.name)}.</p>` : `<p class="sub">You are checking out as a guest. No account needed. <a href="#account">Use a demo account instead</a></p>`}<p class="sub">Please use made-up details.</p>${field('k-name', 'Full name', { value: val('k-name', u ? u.name : ''), auto: 'name' })}${field('k-email', 'Email', { type: 'email', value: val('k-email', u ? u.email : ''), auto: 'email' })}${field('k-phone', 'Phone', { type: 'tel', value: val('k-phone'), auto: 'tel' })}`,
      () => `<h2>Where should it go?</h2>${field('k-a1', 'Address line 1', { value: val('k-a1'), auto: 'address-line1' })}${field('k-a2', 'Address line 2', { optional: 1, value: val('k-a2'), auto: 'address-line2' })}<div class="two">${field('k-city', 'City', { value: val('k-city'), auto: 'address-level2' })}${field('k-state', 'State', { value: val('k-state'), auto: 'address-level1' })}</div><div class="two">${field('k-zip', 'ZIP code', { value: val('k-zip'), auto: 'postal-code', mode: 'numeric' })}${field('k-country', 'Country', { value: 'United States', options: ['United States'] })}</div>
        <label class="check"><input type="checkbox" id="k-same" ${val('k-same', true) ? 'checked' : ''}> Billing address is the same as shipping</label><div id="bill" ${val('k-same', true) ? 'hidden' : ''}>${field('k-bill', 'Billing address', { value: val('k-bill') })}</div>
        <fieldset><legend>Shipping</legend><label class="opt"><input type="radio" name="ship" checked> <span><b>Standard shipping (demo)</b>${t.free ? 'Free, because your order is over $50' : usd(t.shipping)}</span></label></fieldset>`,
      () => `<h2>Payment</h2><p class="demo">Demo checkout. No real payment will be processed.</p><fieldset><legend>Choose a demo method</legend><label class="opt"><input type="radio" name="pay" value="Demo card" ${val('pay', 'Demo card') === 'Demo card' ? 'checked' : ''}> <span><b>Demo card</b>4242 4242 4242 4242, expires 12/30, code 123</span></label><label class="opt"><input type="radio" name="pay" value="Demo wallet" ${val('pay') === 'Demo wallet' ? 'checked' : ''}> <span><b>Demo wallet</b>A pretend one-tap payment</span></label></fieldset><p class="sub">These card numbers are fake sample values. There is nowhere to type a real card, on purpose.</p>`,
      () => `<h2>One last look</h2><dl class="rev"><div><dt>Contact <button type="button" class="link" data-step="0">Edit</button></dt><dd>${[d['k-name'], d['k-email'], d['k-phone']].map(v => esc(v || '')).join('<br>')}</dd></div><div><dt>Delivery <button type="button" class="link" data-step="1">Edit</button></dt><dd>${[d['k-a1'], d['k-a2'], `${d['k-city']}, ${d['k-state']} ${d['k-zip']}`, 'United States'].filter(Boolean).map(esc).join('<br>')}<br><span class="sub">Billing: ${d['k-same'] === false ? esc(d['k-bill']) : 'same address'}</span></dd></div><div><dt>Payment <button type="button" class="link" data-step="2">Edit</button></dt><dd>${esc(d.pay)}</dd></div></dl>`
    ];
    return { title: 'Checkout', html: `<section class="wrap doc wide"><h1>Checkout</h1><ol class="steps">${names.map((n, i) => `<li class="${i < s ? 'past' : ''}" ${i === s ? 'aria-current="step"' : ''}>${n}</li>`).join('')}</ol><div class="check2"><form id="co" novalidate>${steps[s]()}<div class="row go">${back}<button class="btn">${s === 3 ? 'Place demo order' : 'Continue to ' + names[s + 1].toLowerCase()}${icon('arrow')}</button></div></form>
    <aside><h2 class="h3">Your order</h2><ul class="lines">${Store.state.cart.map(l => lineRow(l, false)).join('')}</ul>${sums(t, true)}</aside></div></section>`,
    after() {
      const f = $('#co'), keep = () => $$('input,select', f).forEach(i => { if (i.type === 'radio') { if (i.checked && i.name === 'pay') d.pay = i.value; } else if (i.id) d[i.id] = i.type === 'checkbox' ? i.checked : i.value; });
      const go = n => { keep(); flow.step = n; render(true); };
      f.oninput = keep;
      const same = $('#k-same'); if (same) same.onchange = () => { $('#bill').hidden = same.checked; keep(); };
      $('#back') && ($('#back').onclick = () => go(s - 1)); $$('[data-step]').forEach(b => b.onclick = () => go(+b.dataset.step));
      f.onsubmit = e => {
        e.preventDefault(); keep();
        const rules = [{ 'k-name': [filled, 'Please add a name.'], 'k-email': [isEmail, 'Please enter an email like name@example.com.'], 'k-phone': [v => v.replace(/\D/g, '').length >= 10, 'Please enter a 10-digit phone number, such as 555 010 0199.'] },
          { 'k-a1': [filled, 'Please add a street address.'], 'k-city': [filled, 'Please add a city.'], 'k-state': [v => v.length > 1, 'Please add a state, such as CA.'], 'k-zip': [v => /^\d{5}(-\d{4})?$/.test(v), 'Please enter a 5-digit ZIP code.'], ...(d['k-same'] === false ? { 'k-bill': [filled, 'Please add a billing address.'] } : {}) }, {}, {}][s];
        if (!validate(f, rules)) return;
        if (s < 3) return go(s + 1);
        flow.last = Store.placeOrder(); flow.last.name = d['k-name']; flow.step = 0; flow.data = {}; location.hash = 'confirmed';
      };
    } };
  },
  confirmed: () => { const o = flow.last || Store.state.orders[0]; if (!o) return Pages.cart(); return { title: 'Order confirmed', html: `<section class="wrap doc"><h1>Thank you${flow.last && flow.last.name ? ', ' + esc(flow.last.name.split(' ')[0]) : ''}.</h1><p class="lead">Demo order <b>${o.no}</b>, placed ${o.date}.</p><p class="demo">This is a portfolio demo. No real order has been placed and no payment has been collected.</p><ul class="lines">${o.lines.map(l => lineRow(l, false)).join('')}</ul>${sums(o, true)}${btn('#shop', 'Continue shopping')}</section>` }; },
  account: () => { const u = Store.state.user, os = Store.state.orders;
    if (!u) return { title: 'Account', html: `<section class="wrap doc wide"><h1>Your account</h1><p class="lead">A demo account lives in this browser only. Your password is checked for length, then forgotten.</p><div class="twocol"><form id="up" novalidate><h2>Create an account</h2>${field('u-name', 'Name', { auto: 'name' })}${field('u-email', 'Email', { type: 'email', auto: 'email' })}${field('u-pass', 'Password', { type: 'password', auto: 'off' })}<button class="btn">Create demo account${icon('arrow')}</button></form>
      <form id="in" novalidate><h2>Sign in</h2>${field('i-email', 'Email', { type: 'email', auto: 'email' })}${field('i-pass', 'Password', { type: 'password', auto: 'off' })}<button class="btn outline">Sign in to demo${icon('arrow')}</button></form></div><p class="lead">In a hurry? ${Store.count() ? '<a href="#checkout">Continue as a guest</a>' : '<a href="#shop">Continue as a guest</a>'}</p></section>`,
      after() { const em = [isEmail, 'Please enter an email like name@example.com.'], pw = [v => v.length >= 8, 'Use at least 8 characters. Please make one up.'];
        $('#up').onsubmit = e => { e.preventDefault(); if (validate(e.target, { 'u-name': [filled, 'Please add your name.'], 'u-email': em, 'u-pass': pw })) { Store.signIn($('#u-name').value.trim(), $('#u-email').value.trim()); render(true); } };
        $('#in').onsubmit = e => { e.preventDefault(); if (validate(e.target, { 'i-email': em, 'i-pass': pw })) { const m = $('#i-email').value.trim(); Store.signIn(m.split('@')[0], m); render(true); } }; } };
    return { title: 'Account', html: `<section class="wrap doc wide"><h1>Hello, ${esc(u.name.split(' ')[0])}.</h1><p class="lead">${esc(u.email)}. This demo account is saved in this browser only.</p>${Store.count() ? btn('#checkout', 'Continue to checkout') : ''}<h2 class="h3">Demo orders</h2>${os.length ? os.map(o => `<details><summary><span>${o.no}<span class="sub"> ${o.date}</span></span><b>${usd(o.total)}</b></summary><div><ul class="lines">${o.lines.map(l => lineRow(l, false)).join('')}</ul></div></details>`).join('') : `<p>No demo orders yet.</p>${btn('#shop', 'Explore the collection')}`}<div class="row left"><button class="btn outline" id="out">Sign out</button><button class="link" id="wipe">Clear all demo data</button></div></section>`,
      after() { $('#out').onclick = () => { Store.signOut(); render(true); }; $('#wipe').onclick = () => { Store.clear(); render(true); }; } }; },
  missing: () => ({ title: 'Page not found', html: `<section class="wrap doc"><h1>Luna hid this page.</h1><p class="lead">It is not where it should be. The collection still is.</p>${btn('#shop', 'Explore the collection')}</section>` })
};
PRP.categories.forEach(c => Pages[c.id] = () => collectionPage(c.id, { title: c.name, cat: c.id, intro: c.intro, color: c.color, image: c.image, alt: c.name + ' products' }));

function drawCartPage() {
  const el = $('#cart-page'); if (!el) return;
  if (!Store.count()) { el.innerHTML = `<div class="empty"><p class="lead">Nothing in here yet. Milo finds this hard to believe.</p>${btn('#shop', 'Explore the collection')}</div>`; return; }
  const t = Store.totals();
  el.innerHTML = `<div class="check2"><ul class="lines">${Store.state.cart.map(l => lineRow(l)).join('')}</ul><aside>${shipBar()}<form id="promo" class="inline" novalidate>${field('p-code', 'Promo code', { value: Store.state.promo })}<button class="btn outline">Apply</button></form><p class="sub" id="p-msg" role="status">${Store.state.promo ? 'MILO10 is on. 10% off this demo order.' : 'Try the demo code MILO10.'}</p>${sums(t)}<a class="btn full" href="#checkout">Continue to checkout${icon('arrow')}</a><p class="sub">Demo checkout. Nothing is charged.</p></aside></div>`;
  $('#promo').onsubmit = e => { e.preventDefault(); if (!Store.promo($('#p-code').value)) { $('#p-msg').textContent = 'That code does not work here. Try MILO10.'; } };
}
