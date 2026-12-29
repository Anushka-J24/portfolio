// Slow Pond: touch the water to plant a lily. Ripples make every flower they reach sing.
function makePond(sfx) {
  const root = G(), S = { root, id: 'pond', on: false, done: false, time: 0, onWin: null }, WR = 3.55, WY = .78, GROW = 9, HUES = ['#ff8fb8', '#ffffff', '#ffcf4a', '#ff7a5c', '#c9a6ff']; let pads = [], rip = [], fish = [], bloomed = 0, clock = 0;
  const flower = (c, s) => { const g = G(), m = mat(c); for (let k = 0; k < 3; k++) for (let i = 0; i < 9 - k * 2; i++) { const n = 9 - k * 2, a = i * PI * 2 / n + k * .5, r = (.3 - k * .1) * s, p = put(g, ball(.2 * s, 14), m, Math.cos(a) * r, (.08 + k * .09) * s, Math.sin(a) * r); p.scale.set(1.25, .32, .62); p.rotation.set(0, -a, .4 + k * .38, 'YXZ'); } put(g, ball(.09 * s, 14), '#ffb81c', 0, .3 * s, 0); return g; };
  const build = p => { const g = G(); g.position.set(p.x, WY, p.z); g.rotation.y = p.a; put(g, new THREE.CylinderGeometry(p.r, p.r * .94, .07, 48, 1, false, 0, PI * 1.84), p.h % 2 ? '#3f9e3f' : '#6cc04a'); p.f = flower(HUES[p.h % 5], Math.min(1.15, p.r * 1.5)); p.f.position.y = .05; g.add(p.f); p.g = g; p.sing = 0; root.add(g); p.was = age(p) >= 1; };
  const age = p => Math.max(0, Math.min(1, (Date.now() - p.t) / 1000 / GROW));
  const keep = () => { saved.d.pond = pads.map(({ x, z, r, a, h, t }) => ({ x, z, r, a, h, t })); saved.save(); };
  S.count = () => pads.filter(p => p.was).length;
  S.load = () => {
    root.clear(); rip = []; S.done = false; root.add(pan(4.05, 1.3, '#2446d8', '#1f7fa8'));
    const w = put(root, cyl(3.72, 3.72, .04, 80), new THREE.MeshPhysicalMaterial({ color: '#43c3dc', transparent: true, opacity: .62, roughness: .05, clearcoat: 1 }), 0, WY - .05, 0); w.castShadow = false;
    fish = ['#ff6a2b', '#ffffff', '#ffb81c'].map((c, i) => { const f = G(); put(f, ball(.26), c).scale.set(1.9, .5, .75); const t = G(); t.position.x = -.45; put(t, ball(.2), c, -.14, 0, 0).scale.set(1.1, .18, .9); f.add(t); put(f, ball(.13), i === 1 ? '#ff6a2b' : '#fff', .08, .08, 0).scale.set(1.5, .5, 1); f.position.y = .5; root.add(f); return { f, t, x: i - 1, z: i * .8 - 1, a: i * 2, goal: null }; });
    pads = saved.d.pond.filter(p => isFinite(p.x) && isFinite(p.z) && p.r > 0).slice(0, 26).map(p => ({ ...p })); pads.forEach(build); bloomed = S.count();
  };
  S.clear = () => { pads.forEach(p => root.remove(p.g)); pads = []; bloomed = 0; keep(); };
  const ripple = (x, z) => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, .018, 8, 72), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true })); m.rotation.x = PI / 2; m.position.set(x, WY + .01, z); root.add(m); rip.push({ x, z, r: .1, m, hit: new Set(), }); sfx.note(520, .18, .1, 'sine', 0, 260); fish.forEach(f => f.goal = [x + Math.cos(f.a) * .5, z + Math.sin(f.a) * .5]); };
  S.touch = (x, z) => {
    if (!S.on || Math.hypot(x, z) > WR) return; ripple(x, z); if (pads.length >= 26) return; let r = .5 + Math.random() * .42; r = Math.min(r, 3.68 - Math.hypot(x, z)); for (const p of pads) r = Math.min(r, Math.hypot(x - p.x, z - p.z) - p.r - .03); if (r < .3) return;
    const p = { x, z, r, a: Math.random() * 6, h: Math.random() * 10 | 0, t: Date.now() }; pads.push(p); build(p); keep();
  };
  S.pointer = (t, x, z) => { if (t === 'down') S.touch(x, z); };
  S.key = k => { if (k === 'Enter' || k === ' ') { for (let i = 0; i < 30; i++) { const a = Math.random() * 7, d = Math.sqrt(Math.random()) * 3.1, x = Math.cos(a) * d, z = Math.sin(a) * d; if (i === 29 || pads.every(p => Math.hypot(p.x - x, p.z - z) > p.r + .35)) { S.touch(x, z); break; } } return true; } };
  S.tick = dt => {
    clock += dt; if (S.on) S.time += dt;
    for (const p of pads) { const a = age(p), e = 1 - Math.pow(1 - Math.min(1, a * 1.6), 3), b = Math.max(0, (a - .55) / .45); p.g.scale.setScalar(Math.max(.02, e)); p.f.visible = b > 0; p.sing = Math.max(0, p.sing - dt * 1.4); p.f.scale.setScalar(Math.max(.01, b * (1 + Math.sin(p.sing * 9) * p.sing * .3))); p.g.position.y = WY + Math.sin(clock * 1.1 + p.x * 2) * .012 + p.sing * .1; if (a >= 1 && !p.was) { p.was = true; bloomed++; sing(p); } }
    rip = rip.filter(r => { r.r += dt * 1.9; r.m.scale.set(r.r, r.r, 1); r.m.material.opacity = Math.max(0, 1 - r.r / 5); r.m.visible = Math.hypot(r.x, r.z) + r.r < 3.7 || r.r < 3.7 - Math.hypot(r.x, r.z); for (const p of pads) if (p.was && !r.hit.has(p) && Math.hypot(p.x - r.x, p.z - r.z) < r.r) { r.hit.add(p); sing(p); } if (r.r > 5) { root.remove(r.m); r.m.geometry.dispose(); return false; } return true; });
    fish.forEach((f, i) => { let want = f.a + Math.sin(clock * .5 + i * 2) * .5; const d = Math.hypot(f.x, f.z); if (d > 2.7) want = Math.atan2(-f.z, -f.x); else if (f.goal) { want = Math.atan2(f.goal[1] - f.z, f.goal[0] - f.x); if (Math.hypot(f.goal[0] - f.x, f.goal[1] - f.z) < .5) f.goal = null; } const q = Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a)); f.a += q * dt * 1.7; const v = f.goal ? 1.25 : .6; f.x += Math.cos(f.a) * v * dt; f.z += Math.sin(f.a) * v * dt; f.f.position.set(f.x, .52, f.z); f.f.rotation.y = -f.a; f.t.rotation.y = Math.sin(clock * (f.goal ? 12 : 6) + i) * .5; });
    if (S.on && !S.done && bloomed >= 5) { S.done = true; setTimeout(() => S.onWin && S.onWin(), 900); }
  };
  const NOTES = [262, 294, 330, 392, 440, 523, 587, 659, 784]; const sing = p => { p.sing = 1; const f = NOTES[Math.max(0, Math.min(8, Math.round((p.x + 3.5) / 7 * 8)))]; sfx.note(f, 1.6, .13); sfx.note(f * 2, .9, .04); };
  return S;
}
