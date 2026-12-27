/* Pets, cart and demo orders. Saved in this browser only. No payment data or passwords are ever kept. */
const Store = (() => {
  const KEY = 'prp-app-v1';
  const fresh = () => ({ cart: [], promo: '', orders: [], pals: [], active: 0 });
  let s = fresh();
  try { s = { ...s, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
  const listeners = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} listeners.forEach(f => f()); };
  const item = id => PRP.products.find(p => p.id === id) || PRP.bundles.find(b => b.id === id);
  s.cart = s.cart.filter(l => item(l.id));
  const totals = () => {
    const subtotal = s.cart.reduce((t, l) => t + Math.round(item(l.id).price * 100) * l.qty, 0);
    const discount = s.promo === 'MILO10' ? Math.round(subtotal * .1) : 0;
    const free = subtotal > PRP.freeShippingOver * 100;
    const shipping = !subtotal || free ? 0 : Math.round(PRP.standardShipping * 100);
    return { subtotal, discount, shipping, free, total: subtotal - discount + shipping, toFree: Math.max(0, PRP.freeShippingOver * 100 - subtotal) };
  };
  return {
    get state() { return s; }, item, totals,
    count: () => s.cart.reduce((n, l) => n + l.qty, 0),
    onChange: f => listeners.push(f),
    add(id, qty = 1) { const l = s.cart.find(l => l.id === id); l ? l.qty = Math.min(20, l.qty + qty) : s.cart.push({ id, qty }); save(); },
    setQty(id, qty) { const l = s.cart.find(l => l.id === id); if (l) { l.qty = Math.min(20, qty); if (l.qty < 1) s.cart = s.cart.filter(x => x !== l); save(); } },
    promo(code) { const ok = code.trim().toUpperCase() === 'MILO10'; s.promo = ok ? 'MILO10' : ''; save(); return ok; },
    setPals(pals, active = 0) { s.pals = pals; s.active = Math.max(0, Math.min(active, pals.length - 1)); save(); },
    clear() { s = fresh(); save(); },
    placeOrder() {
      const o = { no: 'PRP-' + String(Math.floor(100000 + Math.random() * 900000)), date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), lines: s.cart.map(l => ({ ...l })), ...totals() };
      s.orders.unshift(o); s.cart = []; s.promo = ''; save(); return o;
    }
  };
})();
