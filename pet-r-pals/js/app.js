/* Page switching, header, search, cart drawer and remembered form drafts. */
const draft = {}; // unsent form text, so a refresh or a page change does not lose it. Never passwords.
const main = $('#main');
$('#head').outerHTML = header(); $('#foot').outerHTML = footer();

function route() {
  const h = location.hash.slice(1) || 'home';
  if (h.startsWith('product-')) return Pages.product(h.slice(8));
  if (h.startsWith('care-')) return Pages.article(h.slice(5));
  return (['product', 'article'].includes(h) || !Object.hasOwn(Pages, h) ? Pages.missing : Pages[h])();
}
function render(soft) {
  const p = route();
  main.innerHTML = p.html; document.body.className = p.cls || ''; document.title = p.title === 'Home' ? 'Pet R Pals' : p.title + ' | Pet R Pals';
  p.after && p.after();
  for (const [id, v] of Object.entries(draft)) { const e = document.getElementById(id); if (e && !e.value) e.value = v; }
  closeAll(); scrollTo({ top: 0, behavior: 'instant' }); onScroll(); top_.classList.remove('away');
  if (soft !== true) Motion.scan();
  if (soft !== 'first') { const h = $('h1', main); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
}
addEventListener('hashchange', () => render());
const top_ = $('#top'), onScroll = () => top_.classList.toggle('solid', scrollY > 40 || !document.body.classList.contains('home'));
addEventListener('scroll', onScroll, { passive: true });

/* Shop menu */
const mega = $('#mega'), mb = $('#mega-btn');
const setMega = o => { mega.hidden = !o; mb.setAttribute('aria-expanded', o); top_.classList.toggle('open', o); };
mb.onclick = () => setMega(mega.hidden);
addEventListener('keydown', e => { if (e.key === 'Escape' && !mega.hidden) { setMega(false); mb.focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('#mega,#mega-btn')) setMega(false); });
top_.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('#mega,#mega-btn')) setMega(false); });

/* Dialogs: cart, search, phone menu */
const dc = $('#d-cart'), ds = $('#d-search'), dm = $('#d-menu');
const closeAll = () => { [dc, ds, dm].forEach(d => d.open && d.close()); setMega(false); };
[dc, ds, dm].forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); else if (e.target.closest('a')) d.close(); }));
const shut = `<button class="x" data-close aria-label="Close">${icon('x')}</button>`;
function drawCart() {
  const n = Store.count(), t = Store.totals();
  dc.innerHTML = `<div class="panel"><div class="row ph"><h2>Your cart${n ? ` (${n})` : ''}</h2>${shut}</div>${n ? `${shipBar()}<ul class="lines">${Store.state.cart.map(l => lineRow(l)).join('')}</ul><div class="pf"><div class="row"><b>Subtotal</b><b>${usd(t.subtotal)}</b></div><a class="btn full" href="#cart">View cart${icon('arrow')}</a><button class="link" data-close>Continue shopping</button></div>` : `<div class="empty"><p class="lead">Nothing in here yet.</p><a class="btn" href="#shop">Explore the collection${icon('arrow')}</a></div>`}</div>`;
}
function openCart() { drawCart(); if (!dc.open) dc.showModal(); }
$('#cart-btn').onclick = openCart;
const count = () => { const n = Store.count(), c = $('#count'); if (c.textContent !== String(n)) c.animate && c.animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], 300); c.textContent = n; c.hidden = !n; $('#cart-btn').setAttribute('aria-label', `Cart, ${n} item${n === 1 ? '' : 's'}`); };
Store.onChange(() => {
  count(); const a = document.activeElement, key = a && (a.dataset.q ? `[data-q="${a.dataset.q}"][data-d="${a.dataset.d}"]` : a.dataset.rm ? '[data-rm],a' : null), inDrawer = a && dc.contains(a);
  if (dc.open) drawCart(); drawCartPage();
  if (key) { const f = $(key, inDrawer ? dc : main); f && f.focus(); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add],[data-q],[data-rm]'); if (!b) return;
  if (b.dataset.add) { Store.add(b.dataset.add); openCart(); }
  else if (b.dataset.q) Store.setQty(b.dataset.q, Store.state.cart.find(l => l.id === b.dataset.q).qty + +b.dataset.d);
  else Store.setQty(b.dataset.rm, 0);
});

/* Search */
ds.innerHTML = `<div class="spanel"><div class="row"><label for="s-in" class="vh">Search products</label><input id="s-in" type="search" placeholder="Search products" autocomplete="off">${shut}</div><p id="s-n" role="status" class="sub"></p><ul id="s-out"></ul></div>`;
const find = () => {
  const q = $('#s-in').value.trim().toLowerCase(), words = q.split(/\s+/);
  const list = q ? PRP.products.filter(p => { const t = [p.name, p.type, p.short, p.long, p.materials, cat(p.category).name, PET[p.pet]].join(' ').toLowerCase(); return words.every(w => t.includes(w)); }).sort((a, b) => b.name.toLowerCase().includes(q) - a.name.toLowerCase().includes(q)) : ['harvest-bowl', 'cloud-wash', 'wild-whisk', 'earth-bowl'].map(byId);
  $('#s-n').textContent = !q ? 'A few places to start' : list.length ? `${list.length} result${list.length === 1 ? '' : 's'}` : `Nothing found for “${$('#s-in').value.trim()}”. Try “bowl”, “cat” or “wash”.`;
  $('#s-out').innerHTML = list.map(p => `<li><a href="#product-${p.id}"><img src="img/p/${p.id}-s.jpg" alt=""><span><b>${esc(p.name)}</b><span class="sub">${esc(p.type)}, ${PET[p.pet].toLowerCase()}</span></span><b>${price(p)}</b></a></li>`).join('');
};
$('#s-in').oninput = find;
$('#s-in').onkeydown = e => { const a = $('#s-out a'); if (e.key === 'Enter' && a && $('#s-in').value.trim()) a.click(); if (e.key === 'ArrowDown' && a) { e.preventDefault(); a.focus(); } };
$('#s-out').onkeydown = e => { const as = $$('#s-out a'), i = as.indexOf(document.activeElement); if (e.key === 'ArrowDown' && as[i + 1]) { e.preventDefault(); as[i + 1].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (as[i - 1] || $('#s-in')).focus(); } };
$('#search-btn').onclick = () => { find(); ds.showModal(); $('#s-in').select(); };

/* Phone menu */
dm.innerHTML = `<div class="mpanel teal"><div class="row"><img src="img/logo-dark.svg" alt="Pet R Pals" class="ml1">${shut}</div><nav aria-label="Mobile">${SHOP.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}<a href="#story">Our Story</a><a href="#care">Pet Care Hub</a><a href="#support">Support</a><a href="#account">Account</a></nav><div class="msub">${PRP.categories.map(c => `<a href="#${c.id}">${esc(c.name)}</a>`).join('')}<a href="#bundles">Starter bundles</a></div></div>`;
$('#menu-btn').onclick = () => dm.showModal();

/* Newsletter */
$('#news').onsubmit = e => { e.preventDefault(); if (!validate(e.target, { 'news-email': [isEmail, 'Please enter an email like name@example.com.'] })) return; delete draft['news-email']; $('.inline', e.target).hidden = true; $('.ok', e.target).textContent = 'You are in, in spirit. This is a demo, so no email was saved or sent.'; };

/* Remember unsent text (never passwords) */
const hot = window.claude && window.claude.hot;
addEventListener('input', e => {
  const t = e.target; if (t.id && t.type !== 'password' && /INPUT|TEXTAREA/.test(t.tagName) && !/^k-|^s-in|^p-code/.test(t.id)) draft[t.id] = t.value;
  hot && hot.snapshot && hot.snapshot(() => ({ draft, step: flow.step, data: flow.data }));
}, true);
const start = d => { if (d && d.draft) { Object.assign(draft, d.draft); flow.step = d.step || 0; flow.data = d.data || {}; } count(); render('first'); const n = $('#news-email'); if (draft['news-email']) n.value = draft['news-email']; };
hot && hot.ready ? hot.ready(start) : start(hot && hot.data);
