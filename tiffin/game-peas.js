// Pea Roll: tilt the tray, roll each ball into the hollow of its own colour.
const RAD = 4, BR = .36, HR = .42;
const TRAYS = [
  { tip: 'Tilt the tray to roll every ball into the ring of its own colour.', holes: [[-1.9, -1.4, PEA], [1.9, -1.4, CORN], [0, 2.1, BEET]], balls: [[1.4, 1.2, PEA], [-1.6, 1.1, CORN], [0, -2.4, BEET]], walls: [[-.9, 0, .9, 0]] },
  { tip: 'Mind the spoon. It never stops turning.', holes: [[-2.4, -1.2, PEA], [2.4, -1.2, CORN], [-1.6, 2.2, BEET], [1.6, 2.2, PEA]], balls: [[0, 2.8, PEA], [-2.7, .6, CORN], [2.7, .6, BEET], [0, -2.9, PEA]], walls: [], spoon: 1.7 },
  { tip: 'The red chilli knocks finished balls back out. Keep it away.', holes: [[0, -2.6, PEA], [-2.5, .4, CORN], [2.5, .4, BEET], [-1.3, 2.6, PEA], [1.3, 2.6, CORN]], balls: [[-1.5, -1.8, PEA], [1.5, -1.8, CORN], [0, 3, BEET], [-3, -1, PEA], [3, -1, CORN]], walls: [[-1.1, -.9, -.3, .5], [1.1, -.9, .3, .5]], chilli: [0, -.9] }
];
// Same three trays, turned and recoloured by the date, so every day plays differently.
function dayTray(n) {
  const r = rng(dayKey() + 'peas' + n), a = r() * PI * 2, c = Math.cos(a), s = Math.sin(a), cs = shuffle([PEA, CORN, BEET], r), t = TRAYS[n];
  const p = (x, z) => [x * c - z * s, x * s + z * c], co = k => cs[[PEA, CORN, BEET].indexOf(k)];
  return { ...t, holes: t.holes.map(h => [...p(h[0], h[1]), co(h[2])]), balls: t.balls.map(h => [...p(h[0], h[1]), co(h[2])]), walls: t.walls.map(w => [...p(w[0], w[1]), ...p(w[2], w[3])]), chilli: t.chilli && p(...t.chilli) };
}
function makePeas(sfx) {
  const root = G(), tray = G(); root.add(tray);
  const S = { root, tilt: { x: 0, z: 0 }, want: { x: 0, z: 0 }, n: 0, time: 0, on: false, done: false, balls: [], onWin: null };
  let W = [], spoon = null, bits = [];
  S.load = n => {
    S.n = n; S.time = 0; S.done = false; S.want.x = S.want.z = S.tilt.x = S.tilt.z = 0; tray.clear(); bits = [];
    const L = dayTray(n); tray.add(pan(RAD / .93, 1.25, ['#d92b1c', '#12a08a', '#2446d8'][n]));
    S.floor = .1 * RAD / .93 + .11; const y = S.floor;
    S.holes = L.holes.map(([x, z, c]) => { put(tray, cyl(HR, HR, .02), '#a5673a', x, y + .01, z); put(tray, ring(HR + .05, .075), c, x, y + .03, z, PI / 2); return { x, z, c, full: null }; });
    const B = (x, z, c, hot) => { const m = put(tray, ball(BR), c, x, y + BR, z); if (hot) put(m, pill(.055, .22), '#3f9e3f', 0, BR + .08, 0, 0, 0, .3); return { x, z, vx: 0, vz: 0, c, m, hot, hole: null, rest: 0 }; };
    S.balls = L.balls.map(b => B(...b)); if (L.chilli) S.balls.push(B(...L.chilli, '#ff2a12', true));
    W = L.walls.map(([a, b, c, d]) => { const l = Math.hypot(c - a, d - b), m = put(tray, pill(.17, l), '#ff8a1c', (a + c) / 2, y + .2, (b + d) / 2, 0, -Math.atan2(d - b, c - a), PI / 2, ); m.rotation.order = 'YXZ'; return [a, b, c, d]; });
    spoon = null; if (L.spoon) { spoon = G(); spoon.position.y = y + .25; tray.add(spoon); put(spoon, pill(.13, L.spoon * 2), steel(), 0, 0, 0, 0, 0, PI / 2); put(spoon, ball(.42), steel(), L.spoon, 0, 0).scale.set(1.15, .35, .85); put(spoon, cyl(.24, .28, .3), '#ffb81c'); spoon.userData.r = L.spoon; }
  };
  const seg = (b, a, c, r, dt, spin) => {
    const dx = c[0] - a[0], dz = c[1] - a[1], u = Math.max(0, Math.min(1, ((b.x - a[0]) * dx + (b.z - a[1]) * dz) / (dx * dx + dz * dz)));
    const px = a[0] + dx * u, pz = a[1] + dz * u; let nx = b.x - px, nz = b.z - pz; const d = Math.hypot(nx, nz) || .001; if (d > r + BR) return;
    nx /= d; nz /= d; b.x = px + nx * (r + BR); b.z = pz + nz * (r + BR); const wx = -pz * spin, wz = px * spin, vn = (b.vx - wx) * nx + (b.vz - wz) * nz; if (vn < 0) { b.vx -= 1.4 * vn * nx; b.vz -= 1.4 * vn * nz; sfx.tick(-vn); }
  };
  const step = dt => {
    const spin = .9; if (spoon) spoon.rotation.y -= spin * dt;
    for (const b of S.balls) {
      if (b.hole) { b.x += (b.hole.x - b.x) * .2; b.z += (b.hole.z - b.z) * .2; continue; }
      b.vx += S.tilt.x * 34 * dt; b.vz += S.tilt.z * 34 * dt; const f = Math.exp(-.75 * dt); b.vx *= f; b.vz *= f; b.rest = Math.max(0, b.rest - dt);
      const ox = b.x, oz = b.z; b.x += b.vx * dt; b.z += b.vz * dt;
      const r = Math.hypot(b.x, b.z), m = RAD - BR - .06; if (r > m) { const nx = b.x / r, nz = b.z / r, vn = b.vx * nx + b.vz * nz; b.x = nx * m; b.z = nz * m; if (vn > 0) { b.vx -= 1.4 * vn * nx; b.vz -= 1.4 * vn * nz; sfx.tick(vn); } }
      for (const w of W) seg(b, [w[0], w[1]], [w[2], w[3]], .17, dt, 0);
      if (spoon) { const a = -spoon.rotation.y, q = spoon.userData.r; seg(b, [Math.cos(a) * -q, Math.sin(a) * -q], [Math.cos(a) * (q + .3), Math.sin(a) * (q + .3)], .15, dt, spin); }
      if (!b.hot && !b.rest) for (const h of S.holes) if (!h.full && h.c === b.c && Math.hypot(b.x - h.x, b.z - h.z) < .36 && Math.hypot(b.vx, b.vz) < 7) { h.full = b; b.hole = h; b.vx = b.vz = 0; sfx.pop(S.holes.filter(q => q.full).length); burst(h); break; }
      const qx = b.x - ox, qz = b.z - oz, l = Math.hypot(qx, qz); if (l > 1e-5) b.m.rotateOnWorldAxis(new V3(qz / l, 0, -qx / l), l / BR);
    }
    for (let i = 0; i < S.balls.length; i++) for (let j = i + 1; j < S.balls.length; j++) {
      const a = S.balls[i], b = S.balls[j]; let nx = b.x - a.x, nz = b.z - a.z; const d = Math.hypot(nx, nz) || .001; if (d >= BR * 2) continue; nx /= d; nz /= d;
      if (a.hole && b.hole) continue;
      if ((a.hot && b.hole) || (b.hot && a.hole)) { const s = a.hole ? a : b, k = a.hole ? -1 : 1; s.hole.full = null; s.hole = null; s.rest = .8; s.vx = nx * k * 3.5; s.vz = nz * k * 3.5; sfx.out(); }
      const o = BR * 2 - d, A = a.hole ? 0 : b.hole ? 1 : .5; a.x -= nx * o * A; a.z -= nz * o * A; b.x += nx * o * (1 - A); b.z += nz * o * (1 - A);
      const v = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz; if (v < 0) { const J = 1.75 * v; a.vx += J * A * nx; a.vz += J * A * nz; b.vx -= J * (1 - A) * nx; b.vz -= J * (1 - A) * nz; sfx.tick(-v); }
    }
    if (!S.done && S.holes.every(h => h.full)) { S.done = true; S.want.x = S.want.z = 0; sfx.win(); setTimeout(() => S.onWin && S.onWin(), 700); }
  };
  const burst = h => { for (let i = 0; i < 10; i++) { const a = i * PI / 5, m = put(tray, ball(.08, 10), h.c, h.x, S.floor + .4, h.z); bits.push({ m, vx: Math.cos(a) * 2.4, vz: Math.sin(a) * 2.4, vy: 3.6, t: .7 }); } };
  let acc = 0; S.tick = dt => {
    if (!S.on) return; if (!S.done) S.time += dt; const e = Math.min(1, dt * 11); S.tilt.x += (S.want.x - S.tilt.x) * e; S.tilt.z += (S.want.z - S.tilt.z) * e;
    acc = Math.min(acc + dt, .05); while (acc >= 1 / 240) { step(1 / 240); acc -= 1 / 240; }
    for (const b of S.balls) b.m.position.set(b.x, S.floor + BR - (b.hole ? .1 : 0), b.z);
    bits = bits.filter(b => { b.t -= dt; b.vy -= 12 * dt; b.m.position.x += b.vx * dt; b.m.position.y += b.vy * dt; b.m.position.z += b.vz * dt; b.m.scale.setScalar(Math.max(.01, b.t)); if (b.t <= 0) tray.remove(b.m); return b.t > 0; });
    tray.rotation.set(S.tilt.z * .9, 0, -S.tilt.x * .9);
  };
  return S;
}
