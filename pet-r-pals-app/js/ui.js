/* Small building blocks used by every screen. */
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const usd = c => '$' + (c / 100).toFixed(2), price = p => '$' + p.price.toFixed(2);
const byId = id => PRP.products.find(p => p.id === id);
const FOR = { dog: 'For dogs', cat: 'For cats', both: 'For dogs & cats' };
const I = n => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true">${{
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', shop: '<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>',
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M8.500 10V7a3.500 3.500 0 0 1 7 0v3"/>', care: '<path d="M12 7c-2-2-5-2.500-8-2v13c3-.5 6 0 8 2 2-2 5-2.500 8-2V5c-3-.5-6 0-8 2zM12 7v13"/>', one: '<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M3 8v8M21 8v8"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>', back: '<path d="M20 12H5M11 6l-6 6 6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',
  flip: '<path d="M4 10a8 8 0 0 1 14-4l2 2M20 4v4h-4M20 14a8 8 0 0 1-14 4l-2-2M4 20v-4h4"/>', check: '<path d="m4 12.500 5.500 5.500L20 7"/>' }[n]}</svg>`;
/* A pack: the picture plus a soft painted shadow (cheaper to move than a live one) */
const pk = (id, side = '') => `<span class="pk"><img src="img/cut/${id}${side}.webp" alt="" draggable="false" decoding="async"></span>`;
const cutOf = i => i.items ? i.items[0] : i.id;
/* Which background each pack colour looks best on */
const ON = { teal: 'accent', sage: 'teal', accent: 'soft', ivory: 'sage', soft: 'teal' };
const field = (id, label, o = {}) => `<div class="field"><label for="${id}">${label}${o.optional ? ' <i>(optional)</i>' : ''}</label><input id="${id}" type="${o.type || 'text'}" value="${esc(o.value || '')}" ${o.auto ? `autocomplete="${o.auto}"` : ''} ${o.mode ? `inputmode="${o.mode}"` : ''}><p class="err" id="${id}-err" hidden></p></div>`;
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), filled = v => v.length > 0;
const validate = (root, rules) => {
  let first;
  for (const [id, [test, msg]] of Object.entries(rules)) {
    const el = $('#' + id, root), e = $(`#${id}-err`, root), bad = !test(el.value.trim());
    e.hidden = !bad; e.textContent = bad ? msg : ''; el.toggleAttribute('aria-invalid', bad); bad ? el.setAttribute('aria-describedby', e.id) : el.removeAttribute('aria-describedby');
    if (bad) { first = first || el; play(el, [0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: 'ease-out' }); }
  }
  first && first.focus(); return !first;
};
const sums = t => `<dl class="sums"><div><dt>Subtotal</dt><dd>${usd(t.subtotal)}</dd></div>${t.discount ? `<div><dt>MILO10 (10% off)</dt><dd>−${usd(t.discount)}</dd></div>` : ''}<div><dt>Shipping</dt><dd>${t.shipping ? usd(t.shipping) : 'Free'}</dd></div><div class="tot"><dt>Total</dt><dd>${usd(t.total)}</dd></div></dl>`;
