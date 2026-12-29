// Nine Tins: follow the recipe with one line through all nine tins.
const SPICE = [['Chilli', '#e8321f'], ['Turmeric', '#ffb81c'], ['Mint', '#4fae3a'], ['Beet', '#d81e6b'], ['Lavender', '#4a5cf0']];
const near = (a, b) => a !== b && Math.abs(a % 3 - b % 3) < 2 && Math.abs((a / 3 | 0) - (b / 3 | 0)) < 2;
function countWays(tins, recipe, cap = 99) { let n = 0; const go = (p, used) => { if (n >= cap) return; if (p.length === 9) { n++; return; } for (let i = 0; i < 9; i++) if (!(used >> i & 1) && tins[i] === recipe[p.length] && (!p.length || near(p[p.length - 1], i))) go([...p, i], used | 1 << i); }; go([], 0); return n; }
function dayRecipe(round, key = dayKey()) {
  const r = rng(key + 'tins' + round), kinds = 5 - round; let best = null;
  for (let k = 0; k < 160; k++) {
    let path; do { path = [r() * 9 | 0]; for (let s = 1; s < 9; s++) { const o = shuffle([...Array(9).keys()], r).filter(i => !path.includes(i) && near(path[s - 1], i)); if (!o.length) break; path.push(o[0]); } } while (path.length < 9);
    const recipe = shuffle(Array.from({ length: 9 }, (_, i) => i % kinds), r), tins = []; path.forEach((t, i) => tins[t] = recipe[i]);
    const ways = countWays(tins, recipe, 20); if (!best || ways < best.ways) best = { tins, recipe, path, ways }; if (ways === 1) break;
  }
  return best;
}
function makeTins(sfx) {
  const root = G(), S = { root, id: 'tins', time: 0, on: false, done: false, path: [], onWin: null, onPath: null }, X = i => (i % 3 - 1) * 2.15, Z = i => ((i / 3 | 0) - 1) * 2.15; let tins = [], line = null, dots = [], drag = false, cur = 4, mark = null, down = -1;
  const label = c => { const v = document.createElement('canvas'); v.width = v.height = 128; const g = v.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#2a1206'; g.font = '800 84px "Baloo 2",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(c, 64, 72); const t = new THREE.CanvasTexture(v); t.colorSpace = THREE.SRGBColorSpace; return t; };
  S.load = n => {
    S.n = n; S.time = 0; S.done = false; S.path = []; root.clear(); line = null; dots = []; const q = dayRecipe(n); S.recipe = q.recipe; S.kinds = q.tins; S.answer = q.path;
    put(root, box3(7.1, .4, 7.1, .7), '#fff', 0, 0, 0, 0);
    tins = q.tins.map((k, i) => { const t = G(); t.position.set(X(i), .2, Z(i)); root.add(t); put(t, lathe([[0, 0], [.82, 0], [.88, .1], [.88, .62], [.78, .62], [.76, .4]]), new THREE.MeshPhysicalMaterial({ color: '#dfe5ea', metalness: 1, roughness: .16, side: 2 })); put(t, ball(.77), SPICE[k][1], 0, .42, 0).scale.y = .42; const l = new THREE.Mesh(new THREE.CircleGeometry(.29, 40), new THREE.MeshBasicMaterial({ map: label(SPICE[k][0][0]), transparent: true })); l.rotation.x = -PI / 2; l.position.y = .775; t.add(l); return t; });
    mark = put(root, ring(1.0, .05), '#2a1206', 0, .24, 0, PI / 2); mark.visible = false; cur = 4; draw();
  };
  const draw = () => {
    if (line) { root.remove(line); line.geometry.dispose(); line = null; } dots.forEach(d => root.remove(d)); dots = []; const P = S.path.map(i => new V3(X(i), 1.12, Z(i))), m = mat('#2a1206');
    if (P.length > 1) { const c = new THREE.CurvePath(); for (let i = 1; i < P.length; i++) c.add(new THREE.LineCurve3(P[i - 1], P[i])); line = put(root, new THREE.TubeGeometry(c, (P.length - 1) * 8, .11, 12), m); }
    P.forEach((p, i) => dots.push(put(root, ball(i ? .11 : .24), m, p.x, p.y, p.z))); if (P.length) dots.push(put(root, ball(.27), '#d92b1c', P.at(-1).x, 1.12, P.at(-1).z)); S.onPath && S.onPath();
  };
  S.undo = () => { if (S.done || !S.path.length) return; S.path.pop(); sfx.tick(2); draw(); };
  S.add = i => {
    if (S.done || !S.on) return; const p = S.path, at = p.indexOf(i); if (at >= 0) { if (at === p.length - 2) S.undo(); return; }
    if (p.length && !near(p.at(-1), i)) return; if (S.kinds[i] !== S.recipe[p.length]) { if (tins[i].userData.shake) return; tins[i].userData.shake = .35; sfx.no(); return; }
    p.push(i); sfx.note(300 * Math.pow(1.122, p.length), .16, .2, 'sine'); tins[i].userData.hop = .3; draw(); if (p.length === 9) { S.done = true; sfx.win(); setTimeout(() => S.onWin && S.onWin(), 800); }
  };
  const hit = (x, z, r) => { for (let i = 0; i < 9; i++) if (Math.hypot(x - X(i), z - Z(i)) < r) return i; return -1; };
  S.pointer = (type, x, z) => { if (type === 'down') { mark.visible = false; const i = hit(x, z, 1); drag = true; down = i; if (i >= 0) { if (S.path.length === 1 && S.path[0] !== i && !(near(S.path[0], i) && S.kinds[i] === S.recipe[1]) && S.kinds[i] === S.recipe[0]) S.path = []; if (i === S.path.at(-1)) return; S.add(i); } } else if (type === 'move' && drag) { const i = hit(x, z, .8); if (i >= 0 && i !== down) { down = i; S.add(i); } } else if (type === 'up') drag = false; };
  S.key = k => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[k]; if (d) { if (!(d === -1 && cur % 3 === 0) && !(d === 1 && cur % 3 === 2) && cur + d >= 0 && cur + d < 9) cur += d; mark.visible = true; mark.position.x = X(cur); mark.position.z = Z(cur); return true; } if (k === 'Enter' || k === ' ') { if (mark.visible) S.add(cur); return true; } if (k === 'Backspace') { S.undo(); return true; } };
  S.tick = dt => { if (S.on && !S.done) S.time += dt; tins.forEach((t, i) => { const u = t.userData; if (u.shake) { u.shake = Math.max(0, u.shake - dt); t.position.x = X(i) + Math.sin(u.shake * 50) * .09; } if (u.hop) { u.hop = Math.max(0, u.hop - dt); t.position.y = .2 + Math.sin(u.hop / .3 * PI) * .16; } }); };
  return S;
}
function box3(w, h, d, r) { const s = new THREE.Shape(), a = w / 2 - r, b = d / 2 - r; s.absarc(a, b, r, 0, PI / 2); s.absarc(-a, b, r, PI / 2, PI); s.absarc(-a, -b, r, PI, PI * 1.5); s.absarc(a, -b, r, PI * 1.5, PI * 2); const g = new THREE.ExtrudeGeometry(s, { depth: h - .16, bevelSize: .08, bevelThickness: .08, bevelSegments: 5, curveSegments: 16 }); g.rotateX(-PI / 2); g.translate(0, -h / 2 + .08, 0); return g; }
