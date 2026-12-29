{
const $ = i => document.getElementById(i), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let BOX = todayBox(); const at = g => GAMES.indexOf(g);
$('shelf').innerHTML = GAMES.map((g, i) => `<article><canvas width="720" height="540" role="img" aria-label="${g.name} model"></canvas><hr><div><h3><img src="${g.icon}" alt="">${g.name}</h3><p>${g.about}</p><button class="go" data-g="${i}">Play</button></div></article>`).join('');
const paint = () => { const t = saved.today(), n = BOX.filter(g => t[g.id] != null).length;
  $('menu').innerHTML = BOX.map(g => `<button data-g="${at(g)}" style="--c:${g.c}"><img src="${g.icon}" alt=""><b>${g.name}</b><span>${g.kind}: ${g.line.toLowerCase()}</span><i>${t[g.id] != null ? 'Done' : 'Play'}</i></button>`).join('');
  $('stamps').innerHTML = BOX.map(g => `<div class="${t[g.id] != null ? 'ok' : ''}" style="--c:${g.c}"><b>${g.name}</b><span>${t[g.id] != null ? g.res(t[g.id]) : 'Still in the box'}</span></div>`).join('');
  $('th').textContent = n === 3 ? 'Box finished' : 'Today’s box'; $('tp').textContent = n === 3 ? 'See you tomorrow.' : n ? `${n} of 3 eaten. One more bite?` : 'Lunch is ready. Play all three to finish the box.'; $('streak').textContent = saved.streak(); $('copy').hidden = !n; $('copy').textContent = 'Copy my result'; };
paint();
let newDay = null, shown = dayKey(); const clock = () => { const d = new Date(), e = new Date(d); e.setHours(24, 0, 0, 0); const s = Math.max(0, Math.round((e - d) / 1000)), p = v => String(v | 0).padStart(2, '0'); $('left').textContent = `${p(s / 3600)}:${p(s / 60 % 60)}:${p(s % 60)}`; if (dayKey() !== shown) { shown = dayKey(); BOX = todayBox(); newDay && newDay(); paint(); } }; clock(); setInterval(clock, 1000);
$('copy').onclick = async () => { const t = saved.today(), txt = 'Tiffin, ' + new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long' }) + '\n' + BOX.map(g => `${g.name}: ${t[g.id] != null ? g.res(t[g.id]) : 'not yet'}`).join('\n'); try { await navigator.clipboard.writeText(txt); $('copy').textContent = 'Copied'; } catch (e) { $('copy').textContent = 'Copying is blocked here'; } };

const cv = $('gl'); let R = null; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { $('line').textContent = 'Tiffin needs a browser with 3D graphics (WebGL) turned on.'; }
if (R) {
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.setClearColor(0, 0);
  const es = new THREE.Scene(); es.background = new THREE.Color('#77736e');
  [[0, 6, 0, 7, .1, 7, 3.6], [-6, 2, 3, .1, 5, 4, 3], [6, 1, -2, .1, 4, 6, 1.6], [0, 1, 7, 6, 2, .1, 1.3]].forEach(([x, y, z, w, h, d, k]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k) })); m.position.set(x, y, z); es.add(m); });
  es.add(new THREE.Mesh(new THREE.BoxGeometry(18, .1, 18).translate(0, -5, 0), new THREE.MeshBasicMaterial({ color: '#4a4038' })));
  const env = new THREE.PMREMGenerator(R).fromScene(es, .03).texture;
  const world = size => { const s = new THREE.Scene(); s.environment = env; const l = new THREE.DirectionalLight('#fff', 1.15); l.position.set(-4, 8, 5); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); Object.assign(l.shadow.camera, { left: -size, right: size, top: size, bottom: -size, far: 30 }); l.shadow.radius = 5; l.shadow.normalBias = .03; s.add(l); return s; };
  const floor = (s, y, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: o })); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = true; s.add(m); };
  const cam = new THREE.PerspectiveCamera(24, 4 / 3, .1, 60); cam.position.set(2.6, 2.7, 7.4); cam.lookAt(0, .72, 0); R.setPixelRatio(1); R.setSize(720, 540, false);
  document.querySelectorAll('#shelf canvas').forEach((c, i) => { const s = world(3); s.add(mini[GAMES[i].model]()); R.render(s, cam); c.getContext('2d').drawImage(cv, 0, 0); });

  const hs = world(5), T = tiffinScene(); T.quick(BOX[0].model); newDay = () => T.quick(BOX[0].model); hs.add(T.g); floor(hs, -2.7, .2);
  const gs = world(7); floor(gs, -.25, .2); const C = new THREE.PerspectiveCamera(30, 1, .1, 80), gc = new THREE.PerspectiveCamera(36, 1, .1, 80);
  const sfx = makeSfx(), play = GAMES.map(m => m.make(sfx));
  let on = -1, g = null, round = 0, sum = 0, W = 1, H = 1, t0 = performance.now(), last = t0, px = 0, py = 0, tx = 0, ty = 0, seen = true, back = null;
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(W, H, false); const m = W < 761, f = Math.tan(PI / 12);
    C.aspect = W / H; const dist = Math.max(10.3 / 2 / f, 5.4 / 2 / f * H / (m ? W : W * .5)); C.position.set(0, dist * .3, dist * .954); C.lookAt(0, m ? .85 : 1.05, 0); if (m) C.clearViewOffset(); else C.setViewOffset(W, H, -W * .22, 0, W, H); C.updateProjectionMatrix();
    gc.aspect = W / H; if (on > 0 && g.cam) { g.cam(W, H, gc); gc.updateProjectionMatrix(); return; } gc.fov = 36; const k = 10.6 / 2 / Math.tan(PI / 10) * Math.max(1, .92 * H / W); gc.position.set(0, k * .9, k * .42); gc.lookAt(0, .2, on === 1 ? -.35 : 0); gc.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(cv); size(); new IntersectionObserver(e => seen = e[0].isIntersecting).observe(cv);
  const card = (h, p, b, f, stay) => { $('stay').hidden = !stay; if (stay) { $('stay').textContent = stay[0]; $('stay').onclick = stay[1]; } $('ct').textContent = h; $('cp').textContent = p; $('next').textContent = b; $('card').hidden = false; $('next').onclick = f; $('next').focus({ preventScroll: true }); };
  const iris = f => { const s = $('stage'); s.classList.add('shut'); setTimeout(() => { f(); setTimeout(() => s.classList.remove('shut'), 60); }, still ? 0 : 470); };
  const recipe = () => { const s = play[1]; $('recipe').innerHTML = s.recipe.map((k, i) => `<li style="--c:${SPICE[k][1]}" class="${i < s.path.length ? 'ok' : i === s.path.length ? 'now' : ''}" title="${SPICE[k][0]}"><span>${SPICE[k][0][0]}</span></li>`).join(''); };
  play[1].onPath = recipe;
  const start = n => { round = n; g.load(n); g.on = true; $('card').hidden = true; document.activeElement && document.activeElement.blur(); $('tip').textContent = GAMES[on].tip(n); };
  const enter = i => { sfx.wake(); $('stage').style.setProperty('--gc', GAMES[i].c); iris(() => { if (on < 0) back = scrollY; on = i; g && (g.on = false); g = play[i]; gs.children.filter(o => o.userData.game).forEach(o => gs.remove(o)); g.root.userData.game = 1; gs.add(g.root); sum = 0; g.two = false; g.load(0); const fog = g.root.userData.fog; gs.fog = fog ? new THREE.Fog(...fog) : null; g.on = false; document.body.classList.add('playing'); $('stage').style.setProperty('--gb', GAMES[i].bg); $('hud').hidden = false; $('gname').textContent = GAMES[i].name; $('recipe').hidden = i !== 1; $('again').textContent = GAMES[i].again; $('tip').textContent = ''; size(); const two = GAMES[i].two; card(GAMES[i].name, GAMES[i].how(), two ? 'Play the computer' : 'Start', () => start(0), two && ['Play a friend', () => { g.two = true; start(0); }]); }); };
  const leave = go => iris(() => { g.on = false; on = -1; document.body.classList.remove('playing'); $('hud').hidden = true; paint(); T.reset(); t0 = performance.now(); size(); scrollTo({ top: go ? $('today').offsetTop - 60 : back || 0, behavior: 'instant' }); });
  const won = () => { const me = GAMES[on], v = me.got(g), stay = me.id === 'pond' && ['Stay at the pond', () => { $('card').hidden = true; }]; sum += v;
    if (round < me.rounds - 1) return card((me.one || me.res)(v), `${me.unit} ${round + 1} of ${me.rounds} done.`, 'Next ' + me.unit.toLowerCase(), () => start(round + 1));
    saved.finish(me.id, sum, me.high); const t = saved.today(), nx = BOX.find(q => t[q.id] == null), txt = me.sum(sum, g), mine = BOX.includes(me), again = ['Play again', () => enter(on)];
    if (nx) card(mine ? 'Tier finished' : 'Nicely done', txt, 'Next: ' + nx.name, () => enter(at(nx)), stay || again); else if (mine) card('Box finished', txt + ' See you tomorrow.', 'See today’s box', () => leave(true), stay || again); else card('Nicely done', txt, 'Back to the pantry', () => leave(), again); };
  const lost = () => { const [h, p] = GAMES[on].lose(g); card(h, p, 'Try again', () => start(round)); };
  play.forEach((p, i) => p.onWin = () => { if (on === i && !$('hud').hidden && g.on) won(); }); play.forEach((p, i) => { p.say = s => { if (on === i) $('tip').textContent = s; }; }); play.forEach((p, i) => p.onLose = () => { if (on === i && g.on) lost(); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) enter(+b.dataset.g); });
  $('quit').onclick = () => leave(); $('again').onclick = () => { if (!$('card').hidden) return; const k = GAMES[on].id; if (k === 'tins') g.undo(); else if (k === 'pond') g.clear(); else start(round); };
  for (const b of [$('snd'), $('snd2')]) b.onclick = () => { sfx.on = !sfx.on; for (const q of [$('snd'), $('snd2')]) { q.textContent = sfx.on ? 'Sound on' : 'Sound off'; q.setAttribute('aria-pressed', sfx.on); } };

  const ray = new THREE.Raycaster(), nd = new THREE.Vector2(), hitAt = new V3(), plane = new THREE.Plane(new V3(0, 1, 0), -.8), cast = (e, c) => { const r = cv.getBoundingClientRect(); nd.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(nd, c); return r; };
  const keys = {}, cl = v => Math.max(-.3, Math.min(.3, v)), aim = () => { const p = play[0]; p.want.x = ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * .24; p.want.z = ((keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0)) * .24; };
  addEventListener('keydown', e => { if (on < 0) return; if (e.key === 'Escape') return leave(); if (e.target.closest && e.target.closest('button') && (e.key === 'Enter' || e.key === ' ')) return; if (!$('card').hidden) return; if (on === 0) { if (/^Arrow/.test(e.key)) { e.preventDefault(); keys[e.key] = 1; aim(); } } else if (e.repeat && GAMES[on].id === 'whistle' ? /^Arrow/.test(e.key) : g.key(e.key)) e.preventDefault(); });
  addEventListener('keyup', e => { if (keys[e.key]) { keys[e.key] = 0; aim(); } if (on > 0 && g.cam) g.key(e.key, true); });
  let from = null; const spot = (t, e) => { cast(e, gc); plane.constant = -(g.py || .8); if (ray.ray.intersectPlane(plane, hitAt) || g.sky) g.pointer(t, hitAt.x, hitAt.z, nd.x); };
  const over = e => { cast(e, C); const h = ray.intersectObjects(T.tiers, true)[0]; let o = h && h.object; while (o && o.userData.i == null) o = o.parent; return o ? 2 - o.userData.i : -1; };
  const warm = i => { T.hot = i < 0 ? -1 : 2 - i; cv.classList.toggle('hot', i >= 0); document.querySelectorAll('#menu button').forEach((b, k) => b.classList.toggle('hot', k === i)); };
  cv.addEventListener('pointerdown', e => { if (on < 0 || !g.on) return; $('hud').contains(document.activeElement) && document.activeElement.blur(); if (e.pointerType !== 'mouse' || on) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} } if (on) spot('down', e); else if (e.pointerType !== 'mouse') from = [e.clientX, e.clientY]; });
  cv.addEventListener('pointermove', e => { if (on < 0) { if (e.pointerType === 'mouse') warm(over(e)); return; } if (!g.on || g.done) return; if (on) return spot('move', e); if (e.pointerType === 'mouse') { const r = cv.getBoundingClientRect(), k = Math.min(r.width, r.height) * .5; g.want.x = cl((e.clientX - r.left - r.width / 2) / k * .32); g.want.z = cl((e.clientY - r.top - r.height / 2) / k * .32); } else if (from) { g.want.x = cl((e.clientX - from[0]) / 90 * .3); g.want.z = cl((e.clientY - from[1]) / 90 * .3); } });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { if (on > 0) g.pointer('up'); if (from) { from = null; play[0].want.x = play[0].want.z = 0; } });
  cv.addEventListener('click', e => { if (on < 0) { const i = over(e); if (i >= 0) enter(at(BOX[i])); } }); cv.addEventListener('pointerleave', () => on < 0 && warm(-1));
  $('menu').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) warm([...$('menu').children].indexOf(b)); }); $('menu').addEventListener('pointerleave', () => warm(-1));
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });
  const h1 = document.querySelector('h1'); let ready = false; tiffinReady.then(() => { ready = true; T.reset(); t0 = performance.now(); setTimeout(() => h1.classList.add('o'), still ? 0 : 750); });
  document.fonts && document.fonts.load('800 40px "Baloo 2"').catch(() => {});
  const loop = now => { requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; if (document.hidden) return;
    if (on >= 0) { g.tick(dt); $('info').textContent = GAMES[on].info(g, round); R.render(gs, gc); return; }
    if (!seen) return; px += (tx - px) * Math.min(1, dt * 4); T.tick(ready ? (now - t0) / 1000 : 0, dt, still); T.g.rotation.y = still ? 0 : px * .25; R.render(hs, C); };
  requestAnimationFrame(loop); window.tiffin = { play, enter };
}
}
