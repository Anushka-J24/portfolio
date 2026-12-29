// Shared 3D kit and the models: game miniatures plus the three brand scenes.
const V3 = THREE.Vector3, PI = Math.PI;
const mat = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .32, clearcoat: .7, clearcoatRoughness: .2, ...o });
const steel = () => mat('#dfe5ea', { metalness: 1, roughness: .16, clearcoat: 0 });
function put(g, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m);
  o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; g.add(o); return o;
}
const cyl = (a, b, h, n = 48) => new THREE.CylinderGeometry(a, b, h, n);
const ball = (r, n = 32) => new THREE.SphereGeometry(r, n, n);
const ring = (r, t) => new THREE.TorusGeometry(r, t, 16, 64);
const pill = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20);
const lathe = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 72);
function box(w, h, d, r = .08) {
  const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r;
  s.absarc(a, b, r, 0, PI / 2); s.absarc(-a, b, r, PI / 2, PI); s.absarc(-a, -b, r, PI, PI * 1.5); s.absarc(a, -b, r, PI * 1.5, PI * 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - r, bevelSize: r / 2, bevelThickness: r / 2, bevelSegments: 4, curveSegments: 6 });
  g.translate(0, 0, -(d - r) / 2); return g;
}
// A flat slab with rounded corners, like a table top.
function box3(w, h, d, r) {
  const s = new THREE.Shape(), a = w / 2 - r, b = d / 2 - r, e = Math.min(.06, h / 4);
  s.absarc(a, b, r - e, 0, PI / 2); s.absarc(-a, b, r - e, PI / 2, PI); s.absarc(-a, -b, r - e, PI, PI * 1.5); s.absarc(a, -b, r - e, PI * 1.5, PI * 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - e * 2, bevelSize: e, bevelThickness: e, bevelSegments: 4, curveSegments: 14 });
  g.translate(0, 0, e - h / 2); g.rotateX(-PI / 2); return g;
}
const G = () => new THREE.Group();

// A round pan, open at the top. r = outer radius, h = height.
function pan(r, h, c, inner = '#fff1d6') {
  const g = G(), t = .07 * r;
  put(g, lathe([[0, 0], [r * .93, 0], [r, .08 * r], [r, h - .03 * r], [r - t / 2, h], [r - t, h - .03 * r], [r - t, .1 * r]]), mat(c, { side: THREE.DoubleSide }));
  put(g, cyl(r - t, r - t, .05 * r, 72), inner, 0, .1 * r, 0);
  return g;
}

const PEA = '#58b437', CORN = '#ffb81c', BEET = '#d81e6b';
const mini = {
  peas() {
    const g = pan(1.35, .42, '#d92b1c');
    [[-.55, -.3, PEA], [.5, -.45, CORN], [.1, .6, BEET], [-.7, .45, PEA], [.75, .3, CORN]].forEach(([x, z, c], i) => {
      put(g, ring(.2, .035), c, x, .17, z, PI / 2); put(g, cyl(.18, .18, .02), '#7a3b16', x, .165, z);
      if (i < 3) put(g, ball(.19), c, x, .29, z);
    });
    put(g, ball(.19), PEA, -.05, .36, -.05); put(g, ball(.19), CORN, .3, .36, .1);
    return g;
  },
  scooter() {
    const g = G(), b = '#12a08a';
    put(g, cyl(1.35, 1.35, .14, 64), '#3d4a5c'); for (let i = -1; i < 2; i++) put(g, box(.34, .02, .08, .01), '#ffffff', i * .75, .08, .55);
    const s = G(); g.add(s); g.userData.s = s;
    for (const x of [-.55, .6]) { put(s, ring(.2, .085), '#20242c', x, .33, 0); put(s, cyl(.12, .12, .1), steel(), x, .33, 0, PI / 2); }
    put(s, pill(.17, .55), b, -.22, .46, 0, 0, 0, PI / 2); put(s, ball(.29), b, -.5, .53, 0);
    put(s, box(.62, .1, .3), '#20242c', -.42, .84, 0); put(s, pill(.09, .72), b, .5, .8, 0, 0, 0, .28);
    put(s, box(.1, .5, .42), b, .43, .72, 0, 0, 0, .25); put(s, pill(.04, .5), '#20242c', .4, 1.22, 0, PI / 2);
    put(s, ball(.12), '#fff3c4', .53, 1.08, 0); put(s, box(.52, .5, .52), '#ff5a36', -.6, 1.16, 0); put(s, box(.55, .1, .55), '#ffd23e', -.6, 1.42, 0);
    return g;
  },
  tins() {
    const g = G(), P = [], cs = ['#e8452c', '#ffb81c', '#7a3b16', '#58b437', '#ff7f2a', '#d81e6b', '#c9a227', '#fff1d6', '#8c2f1b'];
    put(g, box(2.5, .16, 2.5, .15), '#fff');
    for (let i = 0; i < 9; i++) {
      const x = (i % 3 - 1) * .78, z = ((i / 3 | 0) - 1) * .78; P.push([x, z]);
      put(g, lathe([[0, 0], [.29, 0], [.31, .04], [.31, .26], [.27, .26], [.27, .18]]), new THREE.MeshPhysicalMaterial({ color: '#dfe5ea', metalness: 1, roughness: .16, side: 2 }), x, .1, z);
      put(g, ball(.26), cs[i], x, .24, z).scale.y = .5;
    }
    const c = new THREE.CatmullRomCurve3([0, 1, 4, 3, 6, 7, 8].map(i => new V3(P[i][0], .5, P[i][1])), false, 'catmullrom', .15);
    put(g, new THREE.TubeGeometry(c, 90, .06, 12), '#2446d8'); [0, 8].forEach(i => put(g, ball(.12), '#2446d8', P[i][0], .5, P[i][1]));
    return g;
  },
  buttons() {
    const g = G(); put(g, box(2.7, .16, 1.9, .2), '#1d6f52'); put(g, box(.03, .02, 1.7, .01), '#fff', 0, .09, 0);
    [[-.85, .45, '#ffb81c', 0], [-.5, -.4, '#ffb81c', 0], [.75, .4, '#ff6f9f', 0], [.35, -.35, '#ff6f9f', 0], [1.25, -.75, '#ff6f9f', .5]].forEach(([x, z, c, t]) => {
      const b = G(); b.position.set(x, .2, z); b.rotation.z = -t; g.add(b);
      put(b, cyl(.3, .3, .09), c); put(b, ring(.27, .05), c, 0, .05, 0, PI / 2);
      for (const [a, d] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) put(b, cyl(.04, .04, .02, 16), '#1b2a24', a * .085, .055, d * .085);
    }); return g;
  },
  kettle() {
    const g = G(), k = '#2446d8'; put(g, cyl(1.05, 1.15, .14, 64), '#20242c');
    for (let i = 0; i < 8; i++) put(g, pill(.05, .13), '#ff8a1c', Math.cos(i * PI / 4) * .5, .16, Math.sin(i * PI / 4) * .5);
    put(g, lathe([[0, .24], [.72, .24], [.84, .36], [.8, .72], [.58, 1.02], [.34, 1.12], [0, 1.14]]), k); put(g, ball(.1), '#ffb81c', 0, 1.24, 0);
    put(g, cyl(.07, .15, .62, 24), k, .92, .84, 0, 0, 0, -.8); put(g, new THREE.TorusGeometry(.56, .055, 12, 40, PI), '#20242c', 0, 1.0, 0);
    [[1.28, 1.25, .1], [1.42, 1.5, .15], [1.3, 1.78, .19]].forEach(([x, y, r]) => put(g, ball(r), mat('#fff', { roughness: .8 }), x, y, 0)); return g;
  },
  pond() {
    const g = pan(1.35, .42, '#2b6fd6', '#58c7d8');
    [[-.5, -.35, .42], [.45, .25, .48], [.4, -.65, .27], [-.55, .55, .3]].forEach(([x, z, r], i) => put(g, new THREE.CylinderGeometry(r, r * .9, .05, 40, 1, false, i, PI * 1.82), i % 2 ? '#3f9e3f' : '#6cc04a', x, .22, z));
    const f = (x, z, s, c) => { for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) { const a = i * PI / 4 + k * .4, r = (k ? .08 : .15) * s, p = put(g, ball(.1 * s, 16), c, x + Math.cos(a) * r, .29 + k * .06 * s, z + Math.sin(a) * r); p.scale.set(1.5, .5, .75); p.rotation.set(0, -a, .55 + k * .4, 'YXZ'); } put(g, ball(.07 * s), '#ffb81c', x, .36 + .04 * s, z); };
    f(.45, .25, 1.35, '#ff8fb8'); f(-.5, -.35, 1, '#fff'); return g;
  }
};

function tiffinScene() {
  const g = G(), tiers = [], H = .82;
  [['#2446d8', mini.pond], ['#12a08a', mini.tins], ['#d92b1c', null]].forEach(([c, m], i) => {
    const t = pan(1.5, H, c); if (m) { const w = m(); w.scale.setScalar(i === 1 ? .7 : .96); w.position.y = i === 1 ? .22 : .3; t.add(w); t.userData.food = w; }
    put(t, ring(1.5, .035), steel(), 0, H - .06, 0, PI / 2); t.userData.i = i; t.userData.up = 0; g.add(t); tiers.push(t);
  });
  // The top tier holds the quick game of the day.
  let top = null; const quick = m => { if (top) tiers[2].remove(top); top = mini[m](); const s = { peas: .96, scooter: .82, buttons: .84, kettle: .86 }[m]; top.scale.setScalar(s); top.position.y = .3; tiers[2].add(top); tiers[2].userData.food = top; };
  const crumbs = tiers.map(t => { const c = G(); for (let i = 0; i < 9; i++) put(c, ball(.03 + i % 3 * .014, 12), ['#a5673a', '#ffb81c', '#fff'][i % 3], Math.cos(i * 2.4) * (.3 + i * .09), .2, Math.sin(i * 2.4) * (.3 + i * .09)); c.visible = false; t.add(c); return c; });
  const lid = G(); g.add(lid);
  put(lid, lathe([[1.55, -.08], [1.56, .04], [1.44, .16], [.9, .27], [0, .3]]), new THREE.MeshPhysicalMaterial({ color: '#dfe5ea', metalness: 1, roughness: .14, side: 2 }));
  put(lid, pill(.05, .34), steel(), 0, .33, 0, 0, 0, PI / 2);
  for (const s of [-1, 1]) { put(lid, box(.13, 2.75, .3, .05), steel(), s * 1.66, -1.05, 0); put(lid, ball(.1), '#d92b1c', s * 1.75, .1, 0); }
  put(lid, new THREE.TorusGeometry(1.66, .07, 14, 60, PI), steel(), 0, .32, 0).scale.y = .5;
  let k = 0;
  return { g, tiers, quick, eaten(i, y) { tiers[i].userData.food.visible = !y; crumbs[i].visible = y; }, hot: -1, reset() { k = 0; }, tick(t, dt, still) {
    const go = this.shut ? false : still || t > .7; k += ((go ? 1 : 0) - k) * Math.min(1, dt * 3.2); if (still) k = this.shut ? 0 : 1; this.k = k;
    tiers.forEach((o, i) => {
      o.userData.up += ((this.hot === i ? 1 : 0) - o.userData.up) * Math.min(1, dt * 9); o.scale.setScalar(1 + o.userData.up * .07);
      const b = still ? 0 : Math.sin(t * 1.3 + i) * .04 * k;
      o.position.set([.25, -.35, .3][i] * k, i * H + i * .98 * k + b - 1.75 - k * .5, 0); o.rotation.set(.1 * k, t * .12 * (i % 2 ? -1 : 1) * (still ? 0 : 1), [.05, -.06, .05][i] * k);
    });
    lid.position.set(-1.05 * k, 3 * H - 1.75 + 2.7 * k + 7.5 * k * k * k, -1.9 * k); lid.rotation.set(-.15 * k, 0, .42 * k);
  } };
}

