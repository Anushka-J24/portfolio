// The date decides what is in the box. Everything here is per visitor, saved in their browser.
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function rng(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(a, r) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
// A puzzle and the pond every day. The quick game changes daily.
const QUICK = ['peas', 'drop', 'whistle', 'derby'], boxOf = k => { const [y, m, d] = k.split('-').map(Number), n = Math.round(Date.UTC(y, m - 1, d) / 864e5); return [QUICK[((n - 20816) % 4 + 4) % 4], 'tins', 'pond']; };
const saved = { d: { days: {}, pond: [] }, load() { try { const v = JSON.parse(localStorage.getItem('tiffin') || 'null'); if (v && v.days && Array.isArray(v.pond)) this.d = v; } catch (e) {} },
  save() { try { localStorage.setItem('tiffin', JSON.stringify(this.d)); } catch (e) {} }, today() { return this.d.days[dayKey()] || {}; },
  finish(id, v, high) { const t = this.d.days[dayKey()] = this.today(), first = t[id] == null; if (first || (high ? v > t[id] : v < t[id])) t[id] = v; this.save(); return first; },
  full(k) { const t = this.d.days[k]; return !!t && boxOf(k).every(g => t[g] != null); },
  streak() { let n = 0; const d = new Date(), full = k => this.full(k); if (!full(dayKey(d))) d.setDate(d.getDate() - 1); while (full(dayKey(d))) { n++; d.setDate(d.getDate() - 1); } return n; } };
saved.load();
function makeSfx() {
  let ac = null, last = 0; const A = { on: true, wake() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} } };
  const note = (f, d, v, type = 'sine', at = 0, to) => { if (!ac || !A.on) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); };
  A.tick = v => { if (v < .8 || !ac || ac.currentTime - last < .04) return; last = ac.currentTime; note(900 + v * 60, .05, Math.min(.12, v * .02), 'triangle'); };
  A.pop = n => { note(330 * Math.pow(1.122, n * 2), .22, .25, 'sine', 0, 660 * Math.pow(1.122, n * 2)); }; A.out = () => note(420, .3, .2, 'triangle', 0, 140);
  A.note = note; A.no = () => note(190, .16, .16, 'triangle', 0, 150);
  A.win = () => [523, 659, 784, 1047].forEach((f, i) => note(f, .35, .18, 'triangle', i * .09)); return A;
}
