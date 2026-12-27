/* Small reusable pieces: icons, product cards, forms, header, footer, cart drawer. */
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = c => '$' + (c / 100).toFixed(2);
const price = p => '$' + p.price.toFixed(2);
const PET = { dog: 'For dogs', cat: 'For cats', both: 'For dogs & cats' };
const cat = id => PRP.categories.find(c => c.id === id);
const byId = id => PRP.products.find(p => p.id === id);
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${{
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.8-7 8-7s7.400 2.400 8 7"/>',
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.500 10V7a3.500 3.500 0 0 1 7 0v3"/>', x: '<path d="m5 5 14 14M19 5 5 19"/>', menu: '<path d="M3 8h18M3 16h18"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', back: '<path d="M20 12H5M11 6l-6 6 6 6"/>', check: '<path d="m4 12.500 5.500 5.500L20 7"/>'
}[n]}</svg>`;
const btn = (href, text, cls = '') => `<a class="btn ${cls}" href="${href}">${text}${icon('arrow')}</a>`;
const img = (id, alt, o = {}) => `<img src="img/p/${id}${o.big ? '' : '-s'}.jpg" ${o.big ? '' : `srcset="img/p/${id}-s.jpg 540w, img/p/${id}.jpg 900w" sizes="${o.sizes || '(max-width:700px) 50vw, 25vw'}"`} width="900" height="1125" alt="${esc(alt)}" ${o.eager ? '' : 'loading="lazy"'}>`;
const alt = (p, back) => back ? `Back of the ${p.name} pack with its description, directions and concept ${['food', 'grooming'].includes(p.category) ? 'ingredients' : 'materials'}` : `${p.name}, ${p.type.toLowerCase()}, in its ${{ teal: 'deep teal', sage: 'sage green', ivory: 'warm ivory', soft: 'soft green', accent: 'warm orange' }[p.color]} packaging`;
const card = (p, sizes) => `<article class="card"><a href="#product-${p.id}"><span class="shot">${img(p.id, alt(p), { sizes })}<span class="flip">${img(p.id + '-back', '', { sizes })}</span></span>
  <span class="row"><b>${esc(p.name)}</b><b>${price(p)}</b></span><span class="sub">${esc(p.type)}<br>${PET[p.pet]}</span></a>
  <button class="quick" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">${icon('plus')}</button></article>`;
const grid = (list, cls = '') => `<div class="grid ${cls}">${list.map(p => card(p)).join('')}</div>`;
const note = t => `<p class="note">${t}</p>`;
const field = (id, label, o = {}) => `<div class="field ${o.cls || ''}"><label for="${id}">${label}${o.optional ? ' <i>(optional)</i>' : ''}</label>${
  o.options ? `<select id="${id}" name="${id}">${o.options.map(v => `<option${v === o.value ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>`
  : o.area ? `<textarea id="${id}" name="${id}" rows="5"></textarea>`
  : `<input id="${id}" name="${id}" type="${o.type || 'text'}" value="${esc(o.value || '')}" ${o.auto ? `autocomplete="${o.auto}"` : ''} ${o.mode ? `inputmode="${o.mode}"` : ''}>`}<p class="err" id="${id}-err" hidden></p></div>`;
/* rules: { fieldId: [test, message] } */
const validate = (form, rules) => {
  let first;
  for (const [id, [test, msg]] of Object.entries(rules)) {
    const el = $('#' + id, form), e = $('#' + id + '-err', form), bad = !test(el.value.trim());
    e.hidden = !bad; e.textContent = bad ? msg : ''; el.toggleAttribute('aria-invalid', bad); bad ? el.setAttribute('aria-describedby', e.id) : el.removeAttribute('aria-describedby');
    if (bad && !first) first = el;
  }
  first && first.focus(); return !first;
};
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), filled = v => v.length > 0;

const SHOP = [['shop', 'Shop all'], ['dogs', 'Dogs'], ['cats', 'Cats']];
const header = () => `<div class="strip">Free shipping on orders over $50</div>
<header class="top" id="top"><a class="logo" href="#home" aria-label="Pet R Pals home"><img class="l1" src="img/logo.svg" alt="Pet R Pals"><img class="l2" src="img/logo-dark.svg" alt=""></a>
 <nav aria-label="Main"><button id="mega-btn" aria-expanded="false" aria-controls="mega">Shop ${icon('down')}</button><a href="#story">Our Story</a><a href="#care">Pet Care Hub</a><a href="#support">Support</a></nav>
 <div class="tools"><button id="search-btn" aria-label="Search">${icon('search')}</button><a href="#account" class="acc" aria-label="Account">${icon('user')}</a><button id="cart-btn" aria-label="Cart">${icon('bag')}<span id="count" hidden></span></button><button id="menu-btn" class="burger" aria-label="Menu">${icon('menu')}</button></div>
 <div id="mega" hidden><div class="mega"><div class="ml"><p>By pet</p>${SHOP.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}<a href="#bundles">Starter bundles</a></div>
 <div class="mc">${PRP.categories.map(c => `<a href="#${c.id}"><img src="${c.image}" alt="" loading="lazy"><span>${esc(c.name)}</span></a>`).join('')}</div></div></div></header>`;
const footer = () => `<section class="news teal"><div class="wrap"><h2>Join the Pet R Pals pack.</h2><form id="news" novalidate><p>Small stories, new arrivals and the occasional very good dog.</p><div class="inline">${field('news-email', 'Email address', { type: 'email', auto: 'email' })}<button class="btn light">Join${icon('arrow')}</button></div><p class="ok" role="status"></p></form></div></section>
<footer class="teal"><div class="wrap foot"><img src="img/symbol-dark.svg" alt="" class="fs"><div><p>Shop</p>${SHOP.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}${PRP.categories.map(c => `<a href="#${c.id}">${esc(c.name)}</a>`).join('')}</div>
<div><p>Pet R Pals</p><a href="#story">Our Story</a><a href="#care">Pet Care Hub</a><a href="#bundles">Starter bundles</a><a href="#account">Account</a></div><div><p>Help</p><a href="#support">Support</a><a href="#faq">FAQ</a><a href="#shipping">Shipping & Returns</a><a href="#contact">Contact</a><a href="#privacy">Privacy (demo)</a><a href="#terms">Terms (demo)</a></div></div>
<div class="wrap legal"><p>Pet R Pals is a fictional brand concept created for a portfolio showcase. Nothing here is for sale.</p></div></footer>`;

const lineRow = (l, edit = true) => { const p = Store.item(l.id), b = !!p.items; return `<li class="line"><a href="${b ? '#bundles' : '#product-' + p.id}"><img src="${b ? p.image : `img/p/${p.id}-s.jpg`}" alt="" width="96" height="120"></a><div><div class="row"><a href="${b ? '#bundles' : '#product-' + p.id}"><b>${esc(p.name)}</b></a><b>${usd(Math.round(p.price * 100) * l.qty)}</b></div><p class="sub">${b ? 'Bundle of ' + p.items.length : esc(p.size)}${edit ? '' : ' · Quantity ' + l.qty}</p>${edit ? `<div class="row"><div class="qty"><button data-q="${p.id}" data-d="-1" aria-label="One less ${esc(p.name)}">${icon('minus')}</button><span aria-label="Quantity">${l.qty}</span><button data-q="${p.id}" data-d="1" aria-label="One more ${esc(p.name)}">${icon('plus')}</button></div><button class="link" data-rm="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button></div>` : ''}</div></li>`; };
const shipBar = () => { const t = Store.totals(), pc = Math.min(100, t.subtotal / PRP.freeShippingOver); return `<div class="ship"><p>${t.free ? 'Your order ships free.' : `Add ${usd(t.toFree || 1)} more for free shipping.`}</p><span><i style="width:${pc}%"></i></span></div>`; };
const sums = (t, full) => `<dl class="sums"><div><dt>Subtotal</dt><dd>${usd(t.subtotal)}</dd></div>${t.discount ? `<div><dt>MILO10 (10% off)</dt><dd>−${usd(t.discount)}</dd></div>` : ''}<div><dt>Shipping${full ? '' : ' estimate'}</dt><dd>${t.shipping ? usd(t.shipping) : 'Free'}</dd></div><div class="tot"><dt>${full ? 'Total' : 'Estimated total'}</dt><dd>${usd(t.total)}</dd></div></dl>`;
