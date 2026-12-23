// მეგობრები და ნივთები მაგიდაზე. თითოეული: { g, tick(t, dt, night), tap(), r, y }
import * as THREE from 'three';
const { sin, cos, PI, min, max, exp, abs, random } = Math;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function pals({ std, mesh, sph, canvasTex, glow, sprite, calm }) {
  const ink = std('#2a1c1a', { roughness: .25 }), white = new THREE.MeshBasicMaterial({ color: '#fff' }), pink = std('#f58ea0', { roughness: .5 });
  const ball = (m, g, x, y, z, a, b = a, c = a) => { const o = mesh(sph, m, g, x, y, z); o.scale.set(a, b, c); return o; };
  const tube = (pts, r, m, g, n = 24) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p))), n, r, 10), m, g);
  const taper = (pts, r0, r1, m, g) => { const o = tube(pts, 1, m, g, 40), p = o.geometry.attributes.position, c = new THREE.CatmullRomCurve3(pts.map(q => V(...q))), v = V(); for (let i = 0; i <= 40; i++) { const u = i / 40, o0 = c.getPointAt(u), r = r0 + (r1 - r0) * u; for (let j = 0; j <= 10; j++) { const k = i * 11 + j; v.fromBufferAttribute(p, k).sub(o0).setLength(r).add(o0); p.setXYZ(k, v.x, v.y, v.z); } } o.geometry.computeVertexNormals(); ball(m, g, ...pts.at(-1), r1); return o; };
  const furTex = (base, mark, kind) => canvasTex(512, 256, (q, w, h) => {
    q.fillStyle = base; q.fillRect(0, 0, w, h); q.fillStyle = mark; q.strokeStyle = mark; q.lineCap = 'round';
    if (kind === 'stripe') for (let i = 0; i < 14; i++) { q.lineWidth = 11; q.beginPath(); const x = (i + .5) * w / 14; q.moveTo(x, 6); q.quadraticCurveTo(x + 13, 70, x - 3, 118 + i % 3 * 16); q.stroke(); }
    if (kind === 'patch') for (const [x, y, r, c] of [[90, 50, 62, '#ee9a4a'], [250, 74, 56, '#3f3531'], [400, 40, 66, '#ee9a4a'], [330, 130, 34, '#3f3531']]) { q.fillStyle = c; q.beginPath(); q.ellipse(x, y, r, r * .72, x, 0, 7); q.fill(); }
    for (let i = 0; i < 500; i++) { q.strokeStyle = i % 2 ? 'rgba(255,255,255,.09)' : 'rgba(60,25,5,.07)'; q.lineWidth = 2; const x = random() * w, y = random() * h; q.beginPath(); q.moveTo(x, y); q.lineTo(x + 3, y + 10); q.stroke(); }
  });
  /* თვალები: ძილში რკალი, გაღვიძებულზე გახელილი */
  function eyes(head, dx, y, z, r, iris) {
    const shut = [], open = [];
    for (const s of [-1, 1]) {
      const c = mesh(new THREE.TorusGeometry(r * .85, .013, 8, 18, PI), ink, head, s * dx, y, z, false); c.rotation.set(0, s * .35, PI); shut.push(c);
      const e = new THREE.Group(); e.position.set(s * dx, y, z - .02); e.rotation.y = s * .35; head.add(e); open.push(e);
      if (iris) ball(std(iris, { roughness: .15 }), e, 0, 0, 0, r, r * 1.08, .03); ball(ink, e, 0, 0, iris ? .018 : 0, iris ? r * .55 : r, iris ? r * .9 : r * 1.05, .028); mesh(sph, white, e, r * .3, r * .38, .045, false).scale.setScalar(r * .24);
    }
    return (a, blink) => { shut.forEach(o => { o.visible = a < .5; }); open.forEach(o => { o.visible = a >= .5; o.scale.y = blink ? .12 : 1; }); };
  }
  /* კატა ან ლეკვი: მოხვეული წევს, შეხებაზე თავს წევს */
  function sleeper({ fur, belly, kind, mark, iris, dog, ear }) {
    const g = new THREE.Group(), map = furTex(fur, mark || fur, kind), M = std('#fff', { map, roughness: .95 }), F = std(fur, { roughness: .95 }), P = std(belly, { roughness: .95 }), E = std(ear || fur, { roughness: .95 });
    const cush = mesh(new THREE.CylinderGeometry(.8, .84, .11, 40), std(dog ? '#6fa8d6' : '#e9788b', { roughness: 1 }), g, 0, .055, 0); cush.scale.z = .72; const rim = mesh(new THREE.TorusGeometry(.78, .085, 12, 48), std(dog ? '#8fc1e8' : '#f79aa8', { roughness: 1 }), g, 0, .12, 0); rim.rotation.x = PI / 2; rim.scale.y = .72;
    const body = new THREE.Group(); body.position.y = .13; g.add(body);
    const tor = ball(M, body, -.06, .25, -.06, .56, .33, .4); tor.rotation.y = .1; ball(M, body, -.36, .2, .08, .31, .27, .32);
    const chest = ball(F, body, .3, .2, .08, .25, .23, .25);
    for (const [x, z] of [[.24, .4], [.5, .36]]) { const q = ball(P, body, x, .055, z, .125, .07, .1); q.rotation.y = -.3; } ball(P, body, -.24, .06, .37, .15, .07, .095);
    const tail = new THREE.Group(); body.add(tail); if (dog) taper([[-.6, .2, -.05], [-.74, .27, .08], [-.7, .36, .2]], .075, .045, F, tail); else taper([[-.6, .12, -.08], [-.76, .09, .16], [-.55, .08, .42], [-.2, .09, .5], [.04, .09, .47]], .075, .055, F, tail);
    const head = new THREE.Group(); body.add(head); ball(F, head, 0, 0, 0, .29, .245, .245);
    if (kind === 'stripe') for (const x of [-.07, 0, .07]) tube([[x, .225, .1], [x * 1.1, .17, .185]], .013, std(mark), head, 6);
    let ears = [];
    if (dog) { for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * .2, .15, 0); head.add(e); const q = ball(E, e, s * .07, -.12, .03, .075, .17, .11); q.rotation.z = s * .3; ears.push(e); } ball(P, head, 0, -.075, .2, .13, .095, .12); ball(ink, head, 0, -.025, .315, .045, .034, .03); }
    else { for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * .165, .16, -.01); e.rotation.z = -s * .3; head.add(e); const c = mesh(new THREE.ConeGeometry(.105, .2, 20), F, e, 0, .07, 0); c.scale.z = .55; const i = mesh(new THREE.ConeGeometry(.062, .13, 16), pink, e, 0, .055, .035, false); i.scale.z = .45; ears.push(e); } for (const s of [-1, 1]) ball(P, head, s * .048, -.075, .212, .062, .05, .05); mesh(sph, pink, head, 0, -.03, .252, false).scale.set(.026, .019, .017);
      for (const s of [-1, 1]) for (const a of [-.1, .08]) { const w = tube([[s * .08, -.07, .24], [s * .22, -.06 + a * .5, .25], [s * .34, -.07 + a, .2]], .0045, white, head, 8); w.castShadow = false; } }
    const look = eyes(head, dog ? .105 : .112, dog ? .035 : .03, dog ? .222 : .222, dog ? .036 : .05, iris);
    const smile = mesh(sph, pink, head, 0, dog ? -.17 : -.115, dog ? .26 : .235, false); smile.scale.set(dog ? .045 : .026, dog ? .06 : .024, .02);
    let up = 0, goal = 0, left = 0, zt = 1, since = 9;
    return { g, r: .75, y: .35, word: dog ? 'ჰავ!' : 'მიაუ!',
      tap() { goal = 1; left = 6; since = 0; return this.word; },
      tick(t, dt) {
        if (left > 0 && (left -= dt) <= 0) goal = 0; up += (goal - up) * min(1, dt * (goal ? 6 : 2.2)); since += dt;
        const a = calm ? 0 : 1, br = sin(t * 1.7) * .018 * a; tor.scale.y = .33 + br; chest.scale.y = .23 + up * .09 + br * .5; chest.position.y = .2 + up * .08;
        const hop = up > .5 ? max(0, sin(min(PI, since * 7))) * .05 * a : 0;
        head.position.set(.4 - up * .05, .2 + up * .36 + br * .6 + hop, .3 - up * .07); head.rotation.set(.2 * (1 - up), -.1 + sin(t * .9) * .22 * up * a, -.3 * (1 - up) + sin(t * 1.3) * .1 * up * a);
        look(up, up > .8 && sin(t * 1.1) > .985); smile.visible = up > .5;
        ears.forEach((e, i) => { const s = i ? 1 : -1; if (dog) e.rotation.z = s * (.05 + up * .2 + sin(t * 9) * .12 * up * a); else e.rotation.x = -.25 * (1 - up) + (sin(t * 2.3 + i) > .97 ? .25 : 0) * a; });
        if (dog) tail.rotation.y = sin(t * 13) * .32 * up * a; else tail.rotation.y = sin(t * 1.8) * .05 * (.4 + up) * a;
        return !up || up < .1 ? ((zt -= dt) <= 0 && !calm ? (zt = 2.6, 'z') : '') : '';
      }, z: V(.5, .75, .4) };
  }
  function hedgehog() {
    const g = new THREE.Group(), b = new THREE.Group(); g.add(b); const F = std('#8a6248', { roughness: 1 }), P = std('#f2d6b3', { roughness: .9 });
    ball(F, b, -.06, .33, 0, .43, .34, .36); const cone = new THREE.ConeGeometry(.036, .19, 7); cone.translate(0, .08, 0);
    const N = 190, I = new THREE.InstancedMesh(cone, std('#5f4030', { roughness: .8 }), N), o = new THREE.Object3D(), up = V(0, 1, 0); let k = 0; I.castShadow = true;
    for (let i = 0; k < N && i < 900; i++) { const y = 1 - (i + .5) / 260 * 2; if (y < -.45) break; const a = i * 2.39996, r = Math.sqrt(1 - y * y), n = V(cos(a) * r, y, sin(a) * r); if (n.x > .62) continue; o.position.set(-.06 + n.x * .42, .33 + n.y * .33, n.z * .35); n.x -= .35; n.y += .15; o.quaternion.setFromUnitVectors(up, n.normalize()); o.updateMatrix(); I.setMatrixAt(k++, o.matrix); } I.count = k; b.add(I);
    const head = new THREE.Group(); b.add(head); ball(P, head, 0, 0, 0, .23, .21, .22); const sn = mesh(new THREE.ConeGeometry(.115, .24, 20), P, head, 0, -.03, .24); sn.rotation.x = PI / 2; ball(ink, head, 0, -.03, .365, .042); for (const s of [-1, 1]) { ball(F, head, s * .17, .16, 0, .065, .07, .03); const c = ball(pink, head, s * .13, -.06, .17, .04, .026, .02); c.castShadow = false; }
    const look = eyes(head, .09, .045, .192, .034); const feet = [[.2, .2], [.2, -.16], [-.26, .2], [-.26, -.16]].map(([x, z]) => ball(P, b, x, .04, z, .09, .05, .07));
    let up2 = 0, goal = 0, left = 0, since = 9, zt = 2;
    return { g, r: .6, y: .35, word: 'ფშუტ!', z: V(.4, .75, .3), tap() { goal = 1; left = 6; since = 0; return this.word; },
      tick(t, dt) { if (left > 0 && (left -= dt) <= 0) goal = 0; up2 += (goal - up2) * min(1, dt * (goal ? 6 : 2.2)); since += dt; const a = calm ? 0 : 1;
        head.position.set(.2 + up2 * .16, .2 + up2 * .1, .1); head.rotation.set(.35 * (1 - up2), .75 + sin(t * 1.2) * .15 * up2 * a, 0); head.scale.setScalar(.82 + .18 * up2); look(up2, sin(t * 1.3) > .985); b.position.y = max(0, sin(min(PI * 2, since * 9))) * .16 * a; b.scale.y = 1 + sin(t * 1.8) * .02 * a; b.rotation.y = -.3; feet.forEach((f, i) => { f.position.x = [.2, .2, -.26, -.26][i] + sin(t * 9 + i * PI / 2) * .02 * up2 * a; });
        return up2 < .1 && (zt -= dt) <= 0 && !calm ? (zt = 2.8, 'z') : ''; } };
  }
  const glassM = () => new THREE.MeshPhysicalMaterial({ color: '#dff4ff', transparent: true, opacity: .22, roughness: .04, depthWrite: false, side: THREE.DoubleSide });
  function aquarium() {
    const g = new THREE.Group(), R = .52, cut = 2.45; const bowl = mesh(new THREE.SphereGeometry(R, 40, 28, 0, PI * 2, .6, PI - .6), glassM(), g, 0, .5, 0, false); bowl.renderOrder = 4; const rim = mesh(new THREE.TorusGeometry(R * sin(.6), .024, 10, 40), std('#e8f8ff', { roughness: .1 }), g, 0, .5 + R * cos(.6), 0); rim.rotation.x = PI / 2;
    const wat = mesh(new THREE.SphereGeometry(R * .96, 36, 20, 0, PI * 2, 1.05, PI - 1.05), new THREE.MeshPhysicalMaterial({ color: '#58bdf0', transparent: true, opacity: .42, roughness: .1, depthWrite: false }), g, 0, .5, 0, false); wat.renderOrder = 2; const top = mesh(new THREE.CircleGeometry(R * .96 * sin(1.05), 36), new THREE.MeshStandardMaterial({ color: '#9fe0ff', transparent: true, opacity: .6, roughness: .1, depthWrite: false }), g, 0, .5 + R * .96 * cos(1.05), 0, false); top.rotation.x = -PI / 2; top.renderOrder = 3;
    ball(std('#f0d59a', { roughness: 1 }), g, 0, .1, 0, .33, .09, .33); const wd = std('#35a865', { side: THREE.DoubleSide }); const weeds = [[-.2, -.1, .42], [-.12, -.2, .3], [.24, -.12, .34]].map(([x, z, h]) => { const w = new THREE.Group(); w.position.set(x, .12, z); g.add(w); taper([[0, 0, 0], [.03, h * .35, 0], [-.03, h * .7, 0], [.02, h, 0]], .03, .01, wd, w); return w; });
    const fish = new THREE.Group(), fm = std('#ff8126', { roughness: .4 }); g.add(fish); ball(fm, fish, 0, 0, 0, .125, .085, .055); const tl = new THREE.Group(); tl.position.x = -.11; fish.add(tl); const tc = mesh(new THREE.ConeGeometry(.08, .13, 4), fm, tl, -.05, 0, 0); tc.rotation.z = -PI / 2; tc.scale.z = .25; ball(white, fish, .02, 0, 0, .022, .083, .054); const fin = mesh(new THREE.ConeGeometry(.045, .09, 4), fm, fish, -.01, .09, 0); fin.scale.z = .3; for (const s of [-1, 1]) { ball(white, fish, .075, .022, s * .04, .022); ball(ink, fish, .082, .024, s * .055, .013); }
    let j = 9; const bub = Array.from({ length: 5 }, (_, i) => mesh(sph, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .7 }), g, .1, .2, 0, false));
    return { g, r: .6, y: .5, word: 'ჭყუმპ!', tap() { j = 0; return 'splash'; },
      tick(t, dt) { j += dt; const a = calm ? .3 : 1, w = t * .8 * a; tl.rotation.y = sin(t * 9) * .5; weeds.forEach((q, i) => { q.rotation.z = sin(t * 1.3 + i) * .1; });
        if (j < 1.1) { const u = j / 1.1; fish.position.set(-.3 + u * .6, .55 + sin(u * PI) * .85, .05); fish.rotation.set(0, 0, cos(u * PI) * 1.15); } else { fish.position.set(cos(w) * .25, .46 + sin(t * 1.1) * .07, sin(w) * .2); fish.rotation.set(0, -w - PI / 2, 0); if (sin(w) !== 9) fish.rotation.y = Math.atan2(-cos(w) * .2, -sin(w) * .25); }
        bub.forEach((b, i) => { const u = (t * .35 + i * .2) % 1; b.position.set(.24 + sin(t * 3 + i * 2) * .02, .16 + u * .56, -.08); b.scale.setScalar(.014 + i % 3 * .006); }); return ''; } };
  }
  function globe() {
    const g = new THREE.Group(), b = new THREE.Group(); g.add(b); mesh(new THREE.CylinderGeometry(.4, .47, .2, 40), std('#9b5b34', { roughness: .5 }), b, 0, .1, 0); const r = mesh(new THREE.TorusGeometry(.405, .03, 10, 40), std('#ffc94f', { roughness: .25, metalness: .7 }), b, 0, .2, 0); r.rotation.x = PI / 2;
    const gl = mesh(new THREE.SphereGeometry(.47, 40, 28), glassM(), b, 0, .58, 0, false); gl.renderOrder = 4; mesh(new THREE.SphereGeometry(.44, 30, 14, 0, PI * 2, PI * .68, PI * .32), std('#fff', { roughness: 1 }), b, 0, .58, 0, false); const fl = mesh(new THREE.CylinderGeometry(.37, .37, .02, 30), std('#fff', { roughness: 1 }), b, 0, .345, 0, false);
    const h = mesh(new THREE.BoxGeometry(.2, .16, .16), std('#e0574f'), b, .08, .43, .04, false); const rf = mesh(new THREE.ConeGeometry(.17, .13, 4), std('#fff', { roughness: 1 }), b, .08, .575, .04, false); rf.rotation.y = PI / 4; const wn = mesh(new THREE.PlaneGeometry(.06, .07), new THREE.MeshBasicMaterial({ color: '#ffd45e' }), b, .08, .43, .122, false);
    for (const [x, z, s] of [[-.16, 0, 1], [-.05, -.17, .8]]) for (let i = 0; i < 3; i++) mesh(new THREE.ConeGeometry((.1 - i * .023) * s, .13 * s, 12), std(i === 2 ? '#dff3ea' : '#2f8f5b'), b, x, .4 + i * .075 * s, z, false);
    const n = 70, pos = new Float32Array(n * 3), sp = Array.from({ length: n }, () => ({ a: random() * 7, r: random() * .33, y: random(), v: .3 + random() * .7 })), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pt = new THREE.Points(pg, new THREE.PointsMaterial({ map: glow, color: '#fff', size: .055, transparent: true, depthWrite: false })); pt.frustumCulled = false; b.add(pt); let j = 9, pw = .25;
    return { g, r: .55, y: .5, word: '', tap() { j = 0; pw = 1.6; return ''; },
      tick(t, dt) { j += dt; pw += (.22 - pw) * min(1, dt * .35); const q = j < 1 ? sin(j * 26) * (1 - j) : 0; b.rotation.z = q * .22; b.position.x = q * .05; sp.forEach((s, i) => { s.y -= dt * s.v * .22 * (.6 + pw); s.a += dt * pw * 2.4 * (calm ? .3 : 1); if (s.y < 0) s.y = 1; const y = -.2 + s.y * .58, m = Math.sqrt(max(.01, .42 * .42 - y * y)), rr = min(s.r, m * .95); pos[i * 3] = cos(s.a) * rr; pos[i * 3 + 1] = .58 + y; pos[i * 3 + 2] = sin(s.a) * rr; }); pg.attributes.position.needsUpdate = true; return ''; } };
  }
  function mushroom() {
    const g = new THREE.Group(), cap = new THREE.MeshStandardMaterial({ color: '#f0504a', emissive: '#ff5a3c', emissiveIntensity: 0, roughness: .4 }), dots = new THREE.MeshStandardMaterial({ color: '#fff7e6', emissive: '#ffe2a0', emissiveIntensity: 0 }), stem = new THREE.MeshStandardMaterial({ color: '#fff1d8', emissive: '#ffc873', emissiveIntensity: 0, roughness: .8 });
    mesh(new THREE.LatheGeometry([[0, 0], [.3, 0], [.27, .1], [.17, .28], [.15, .46], [.2, .56], [0, .56]].map(p => new THREE.Vector2(...p)), 36), stem, g); const c = new THREE.Group(); c.position.y = .5; g.add(c); mesh(new THREE.SphereGeometry(.5, 40, 20, 0, PI * 2, 0, PI / 2), cap, c).scale.y = .82; const un = mesh(new THREE.CircleGeometry(.5, 40), stem, c, 0, 0, 0, false); un.rotation.x = PI / 2;
    for (const [a, b, r] of [[0, .25, .1], [.9, .9, .075], [-.85, .85, .085], [.15, 1.15, .065], [2.4, .8, .09], [-2.3, .9, .08], [1.8, 1.2, .06], [-1.6, 1.25, .06]]) { const n = V(sin(b) * sin(a), cos(b), sin(b) * cos(a)), o = mesh(sph, dots, c, n.x * .495, n.y * .41, n.z * .495, false); o.scale.set(r, r, .022); o.lookAt(n.x * 2, .5 + n.y * 2, n.z * 2); }
    for (const s of [-1, 1]) mesh(sph, ink, g, s * .06, .32, .158, false).scale.set(.018, .024, .012); const sm = mesh(new THREE.TorusGeometry(.03, .008, 6, 14, PI), ink, g, 0, .285, .168, false); sm.rotation.z = PI;
    const gw = sprite(glow, '#ffb45e', 2.6, g); gw.position.set(0, .55, .1); const L = new THREE.PointLight('#ffb765', 0, 6, 1.7); L.position.set(0, .75, .75); g.add(L); let on = null, v = 0, j = 9;
    return { g, r: .6, y: .45, word: '', tap() { on = !(v > .5); j = 0; return ''; }, tick(t, dt, night, rs = 1) { j += dt; const goal = (on ?? night) ? 1 : 0; v += (goal - v) * min(1, dt * 7); cap.emissiveIntensity = v * .75; dots.emissiveIntensity = v * 1.2; stem.emissiveIntensity = v * .55; gw.material.opacity = v * (night ? .6 : .3); gw.visible = v > .01; L.intensity = v * (night ? 5 : 1.6); c.scale.y = 1 - (j < .5 ? sin(j / .5 * PI) * .18 : 0); c.scale.x = c.scale.z = 1 + (j < .5 ? sin(j / .5 * PI) * .07 : 0); return ''; } };
  }
  return {
    catR: () => sleeper({ fur: '#f0a050', belly: '#fff0dc', kind: 'stripe', mark: '#d0752a', iris: '#8fcf5a' }),
    catB: () => sleeper({ fur: '#3d3a42', belly: '#55525c', iris: '#ffd23f' }),
    catM: () => sleeper({ fur: '#fff6ea', belly: '#ffffff', kind: 'patch', iris: '#63bdf0' }),
    dog: () => sleeper({ fur: '#d9a066', belly: '#fff2df', ear: '#8d5a34', dog: true }),
    hedge: hedgehog, aqua: aquarium, globe, mush: mushroom,
  };
}
