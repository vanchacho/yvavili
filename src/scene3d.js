import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const { sin, cos, PI, min, max, random, sqrt, asin, exp } = Math;
const C = h => new THREE.Color(h);
const rnd = (a, b) => a + random() * (b - a);
const ease = x => x * x * (3 - 2 * x);
const clamp = (x, a = 0, b = 1) => min(b, max(a, x));

const TIMES = {
  morning: { wall: '#f0bd9c', top: '#f7a884', bot: '#fff0cf', hill: '#a9c98a', wood: '#c98552', hemi: '#fff1e2', gnd: '#d9a98a', key: '#ffd9a8', ki: 2.5, hi: 1.25, env: .4 },
  day: { wall: '#86bfcb', top: '#49b2ea', bot: '#dff5fb', hill: '#8ccf7e', wood: '#c07c4b', hemi: '#ffffff', gnd: '#b7c9b8', key: '#fff3da', ki: 2.5, hi: 1.15, env: .42 },
  evening: { wall: '#e79a8d', top: '#5b3f86', bot: '#ff9f6b', hill: '#7c6a78', wood: '#a05f40', hemi: '#ffd0c0', gnd: '#8a5a62', key: '#ffa877', ki: 2.3, hi: 1.0, env: .3 },
  night: { wall: '#34447c', top: '#0b1433', bot: '#3a4f92', hill: '#24365f', wood: '#5c4560', hemi: '#8fa4ea', gnd: '#2b2d55', key: '#b9c8ff', ki: 1.25, hi: .85, env: .14 },
};

/* ---------- ტექსტურები ---------- */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const leafTex = (a, b, vein) => canvasTex(256, 256, (g, w, h) => {
  const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, a); l.addColorStop(1, b); g.fillStyle = l; g.fillRect(0, 0, w, h);
  g.strokeStyle = vein; g.lineCap = 'round'; g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, 14); g.stroke(); g.lineWidth = 4;
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const y = h * (.9 - i * .14); g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 + s * 50, y - 18, w / 2 + s * 112, y - 62); g.stroke(); }
});
const woodTex = () => canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const y = random() * h; g.strokeStyle = `rgba(90,45,20,${rnd(.04, .16)})`; g.lineWidth = rnd(1, 4); g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd(-9, 9), w * .6, y + rnd(-9, 9), w, y); g.stroke(); }
});
const glowTex = () => canvasTex(128, 128, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); });
/* ---------- მაღაზია: ქოთნები და შპალერი ---------- */
const star5 = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .45 : r, a = -PI / 2 + i * PI / 5; g[i ? 'lineTo' : 'moveTo'](x + cos(a) * q, y + sin(a) * q); } g.fill(); };
const leafDraw = (g, x, y, r, a) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, r); g.quadraticCurveTo(-r, 0, 0, -r); g.quadraticCurveTo(r, 0, 0, r); g.fill(); g.restore(); };
const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
// ტექსტურა ქოთნის გარშემო ეხვევა; ზედა მეოთხედი კიდეა
const potPaint = (base, rim, draw) => () => canvasTex(1024, 288, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); draw(g, w, h); if (rim) { g.fillStyle = rim; g.fillRect(0, 0, w, 72); } });
const POTTEX = {
  dots: { tex: potPaint('#f07f98', '#fff3e2', (g, w) => { g.fillStyle = '#fff3e2'; for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) dot(g, (i + (r % 2) / 2) * w / 16 + 1, 100 + r * 52, 12); }) },
  stripes: { tex: potPaint('#fff3e2', '#2f9c8d', (g, w, h) => { g.fillStyle = '#5fc2b3'; for (let i = 0; i < 16; i++) g.fillRect((i + .25) * w / 16, 0, w / 32, h); }) },
  melon: { tex: potPaint('#8fd468', '#ff6168', (g, w, h) => { g.strokeStyle = '#4c9f43'; g.lineWidth = 15; g.lineJoin = 'round'; for (let i = 0; i < 12; i++) { g.beginPath(); for (let y = 60, k = 0; y <= h; y += 22, k++) g.lineTo((i + .5) * w / 12 + (k % 2 ? 9 : -9), y); g.stroke(); } g.fillStyle = '#fff6e0'; g.fillRect(0, 70, w, 14); }) },
  rainbow: { tex: potPaint('#fff', null, (g, w, h) => ['#ff6f6f', '#ff9d4d', '#ffd84f', '#6fd08a', '#5fb4f5', '#a78bf0'].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / 6, w, h / 6 + 1); })) },
  orn: { tex: potPaint('#cf6c42', '#8f3b26', (g, w, h) => { g.fillStyle = '#f6dcae'; g.fillRect(0, 76, w, 6); g.fillRect(0, 226, w, 6); for (let i = 0; i < 24; i++) { const x = (i + .5) * w / 24; for (const [y, r] of [[36, 17], [256, 17]]) { g.fillStyle = '#f6dcae'; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.fill(); g.fillStyle = '#8f3b26'; g.fillRect(x - 2, y - 9, 4, 18); g.fillRect(x - 9, y - 2, 18, 4); } } }) },
  marble: { rough: .18, tex: potPaint('#f5f2ee', '#e6bd62', (g, w, h) => { for (let i = 0; i < 22; i++) { g.strokeStyle = `rgba(120,122,140,${rnd(.18, .42)})`; g.lineWidth = rnd(1.5, 7); let x = rnd(10, w - 210), y = rnd(40, h - 60); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += rnd(16, 40); y += rnd(4, 26); g.lineTo(x, y); } g.stroke(); } }) },
  stars: { tex: potPaint('#8f7be0', '#5f4bb8', (g, w) => { g.fillStyle = '#ffe27a'; for (let i = 0; i < 34; i++) star5(g, 16 + i * (w - 32) / 33, 100 + [0, 95, 45, 150, 20, 120, 70][i % 7], 8 + i % 3 * 5); }) },
  gold: { rough: .24, metal: .8, color: '#ffc94f' },
};
const wallPaint = draw => () => { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e9e9e9'; g.fillRect(0, 0, w, h); draw(g, w, h); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.1, 1.1); return t; };
const WALLTEX = {
  wflowers: wallPaint(g => { for (const [x, y, c] of [[64, 64, '#ffd3dc'], [192, 192, '#fff']]) { g.fillStyle = c; for (let i = 0; i < 6; i++) dot(g, x + cos(i * PI / 3) * 22, y + sin(i * PI / 3) * 22, 14); g.fillStyle = '#ffcf5a'; dot(g, x, y, 12); } }),
  wstripes: wallPaint((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, h); g.fillRect(128, 0, 64, h); }),
  wleaves: wallPaint(g => { g.fillStyle = '#9fcfa2'; leafDraw(g, 64, 70, 40, .6); leafDraw(g, 192, 198, 40, -.6); g.fillStyle = '#fff'; leafDraw(g, 192, 66, 24, -.5); leafDraw(g, 64, 194, 24, .5); }),
  wstars: wallPaint(g => { g.fillStyle = '#ffe58f'; star5(g, 64, 64, 30); star5(g, 192, 192, 30); g.fillStyle = '#fff'; star5(g, 192, 64, 15); star5(g, 64, 192, 15); }),
};
const zTex = (ch = 'z') => canvasTex(128, 128, g => { g.fillStyle = '#fff'; g.font = '900 104px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 58); });

/* ---------- გეომეტრია ---------- */
function leafGeo(len, wid, bend, cup, pointy = .8) {
  const g = new THREE.PlaneGeometry(1, 1, 8, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, t = p.getY(i) + .5;
    const w = wid * .5 * Math.pow(sin(PI * Math.pow(t, pointy)), .8) + .004;
    const a = bend * t, y = bend ? len * sin(a) / bend : len * t, z = bend ? len * (1 - cos(a)) / bend : 0;
    p.setXYZ(i, u * w, y, z + cup * u * u * w - .03 * (1 - Math.abs(u)));
  }
  g.computeVertexNormals(); return g;
}
function heartShape() { const s = new THREE.Shape(); s.moveTo(0, -.5); s.bezierCurveTo(-.9, .05, -.5, .65, 0, .25); s.bezierCurveTo(.5, .65, .9, .05, 0, -.5); return s; }
function starShape() { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .24 : .52, a = PI / 2 + i * PI / 5; s[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } return s; }
const archPath = (P, w, b, h) => { P.moveTo(-w, b); P.lineTo(-w, h); P.absarc(0, h, w, PI, 0, true); P.lineTo(w, b); P.lineTo(-w, b); return P; };

export function createScene(canvas, { calm = false } = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  R.setPixelRatio(min(devicePixelRatio || 1, 2));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  R.toneMapping = THREE.NeutralToneMapping;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 120);
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();

  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, ...o });
  const mesh = (g, m, parent, x = 0, y = 0, z = 0, shadow = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = shadow; parent?.add(o); return o; };
  const sph = new THREE.SphereGeometry(1, 24, 18), smallSph = new THREE.SphereGeometry(1, 10, 8);
  const glow = glowTex();
  const sprite = (tex, color, size, parent, add = true) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.scale.setScalar(size); parent?.add(s); return s; };

  /* სინათლე */
  const hemi = new THREE.HemisphereLight('#fff', '#ccc', 1); S.add(hemi);
  const key = new THREE.DirectionalLight('#fff', 2); key.position.set(-4, 8, 7); key.target.position.set(0, 1.5, 0); S.add(key, key.target);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -.0006; key.shadow.normalBias = .03;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3, near: 1, far: 22 });
  const lamp = new THREE.PointLight('#ffc27a', 0, 9, 1.6); lamp.position.set(2.2, 3.2, 2.6); S.add(lamp);

  /* ოთახი */
  const wallM = std('#fff', { roughness: .95 }), woodM = std('#fff', { map: woodTex(), roughness: .55 }), frameM = std('#ffffff', { roughness: .45 });
  const wall = new THREE.Shape(); wall.moveTo(-30, -25); wall.lineTo(30, -25); wall.lineTo(30, 30); wall.lineTo(-30, 30); wall.lineTo(-30, -25);
  const AW = 1.72, AB = .3, AH = 3.15; wall.holes.push(archPath(new THREE.Path(), AW, AB, AH));
  mesh(new THREE.ShapeGeometry(wall, 40), wallM, S, 0, 0, -2).castShadow = false;
  const ring = archPath(new THREE.Shape(), AW + .17, AB - .02, AH); ring.holes.push(archPath(new THREE.Path(), AW, AB + .02, AH));
  mesh(new THREE.ExtrudeGeometry(ring, { depth: .32, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2, curveSegments: 40 }), frameM, S, 0, 0, -2.12);
  mesh(new THREE.BoxGeometry(AW * 2 + .8, .16, .7), frameM, S, 0, AB - .06, -1.8);
  woodM.map.wrapS = woodM.map.wrapT = THREE.RepeatWrapping; woodM.map.repeat.set(5, 1);
  mesh(new THREE.BoxGeometry(50, .3, 5), woodM, S, 0, -.15, .3);
  const frontM = std('#fff', { roughness: .8 }); mesh(new THREE.BoxGeometry(49.6, 24, 4.6), frontM, S, 0, -12.3, .2);
  const blob = mesh(new THREE.PlaneGeometry(3.6, 3), new THREE.MeshBasicMaterial({ map: glow, color: '#000', transparent: true, opacity: .38, depthWrite: false }), S, 0, .006, .1, false); blob.rotation.x = -PI / 2;

  /* ფანჯრის გარეთ */
  const out = new THREE.Group(); S.add(out);
  const skyU = { a: { value: C('#fff') }, b: { value: C('#fff') } };
  mesh(new THREE.PlaneGeometry(40, 22), new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;varying vec2 v;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.36,.66,v.y)),1.);\n#include <colorspace_fragment>\n}' }), out, 0, 3, -14, false);
  const hillM = std('#fff', { roughness: 1 }), hillM2 = std('#fff', { roughness: 1 });
  mesh(sph, hillM2, out, -3.4, -3.6, -11.5, false).scale.set(6, 4.6, 1.5); mesh(sph, hillM, out, 3.2, -4.2, -10, false).scale.set(6, 4.7, 1.5);
  const treeM = std('#fff', { roughness: 1 });
  for (const [x, y, z, s] of [[1.2, .1, -9, .55], [2.1, .35, -9.2, .75], [-2.3, .55, -10.5, .6]]) for (let i = 0; i < 3; i++) mesh(new THREE.ConeGeometry((.62 - i * .14) * s, .8 * s, 12), treeM, out, x, y + i * .42 * s, z, false);
  const sun = new THREE.Group(); out.add(sun); mesh(sph, new THREE.MeshBasicMaterial({ color: '#ffd45e', toneMapped: false }), sun, 0, 0, 0, false).scale.setScalar(.62); const sunGlow = sprite(glow, '#ffcf70', 4.2, sun); sunGlow.material.opacity = .65;
  const moon = new THREE.Group(); out.add(moon); const moonM = new THREE.MeshBasicMaterial({ color: '#fff0c2', toneMapped: false }); mesh(sph, moonM, moon, 0, 0, 0, false).scale.setScalar(.52);
  for (const [x, y, r] of [[-.16, .12, .12], [.14, -.1, .16], [.16, .24, .08]]) mesh(sph, new THREE.MeshBasicMaterial({ color: '#e6d39c', toneMapped: false }), moon, x, y, .45, false).scale.set(r, r, .04); sprite(glow, '#aebfff', 3.4, moon).material.opacity = .5;
  const cloudM = std('#fff', { roughness: 1, transparent: true }), clouds = [];
  for (const [x, y, z, s] of [[-1.4, 4.6, -8, .8], [2.2, 3.7, -9, 1], [-3.6, 3.2, -10, 1.1]]) { const g = new THREE.Group(); for (const [a, b, r] of [[-.7, 0, .42], [-.2, .2, .58], [.42, .1, .48], [.85, -.04, .32]]) mesh(sph, cloudM, g, a, b, 0, false).scale.set(r, r * .85, r * .7); g.position.set(x, y, z); g.scale.setScalar(s); g.userData.x = x; clouds.push(g); out.add(g); }
  const pts = (n, spread, size, op) => { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(spread(), i * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: glow, color: '#fff', size, transparent: true, opacity: op, depthWrite: false })); p.frustumCulled = false; out.add(p); return p; };
  const stars = [pts(45, () => [rnd(-5, 5), rnd(1.6, 8), -13], .26, 1), pts(45, () => [rnd(-5, 5), rnd(1.6, 8), -13], .2, 1)];
  const snow = pts(150, () => [rnd(-3.5, 3.5), rnd(0, 6), rnd(-7, -3)], .15, .95);

  /* ახალი წლის ნათურები */
  const lights = new THREE.Group(); S.add(lights); const bulbM = ['#ff4d4d', '#ffc928', '#3fd07f', '#4aa3ff'].map(c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1, roughness: .3 }));
  { const P = []; const n = 17; for (let i = 0; i < n; i++) { const t = i / (n - 1), L = AH - 1.1, arc = PI * AW, tot = 2 * L + arc, d = t * tot, r = AW + .13; let x, y; if (d < L) { x = -r; y = 1.1 + d; } else if (d < L + arc) { const a = PI - (d - L) / arc * PI; x = cos(a) * r; y = AH + sin(a) * r; } else { x = r; y = AH - (d - L - arc); } P.push(new THREE.Vector3(x, y, -1.68)); const b = mesh(smallSph, bulbM[i % 4], lights, x, y - .1, -1.62, false); b.scale.set(.075, .105, .075); }
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 90, .014, 6), std('#2b5a40'), lights, 0, 0, 0, false); }

  /* ქოთანი */
  const root = new THREE.Group(), body = new THREE.Group(); S.add(root); root.add(body);
  const POTS = { leafy: '#ee7b48', flower: '#5a93e6', cactus: '#f6b52e' };
  const potM = new THREE.MeshPhysicalMaterial({ color: POTS.leafy, roughness: .38, clearcoat: .5, clearcoatRoughness: .3 });
  const prof = [[0, 0], [.58, 0], [.66, .04], [.7, .12], [.92, 1.12], [1.02, 1.14], [1.07, 1.2], [1.08, 1.42], [1.04, 1.5], [.96, 1.5], [.92, 1.44], [.9, 1.3]].map(p => new THREE.Vector2(...p));
  const potG = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(70), 56);
  { const p = potG.attributes.position, uv = potG.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, clamp(p.getY(i) / 1.5)); }
  mesh(potG, potM, body);
  const texs = {}, tex = (T, id) => texs[id] ||= T[id].tex ? T[id].tex() : T[id]();
  function paintPot(m, id) { // ფერი (#…) ან მაღაზიის ქოთანი
    const d = POTTEX[id]; m.map = d?.tex ? tex(POTTEX, id) : null; m.roughness = d?.rough ?? .38; m.metalness = d?.metal ?? 0; m.needsUpdate = true;
    return d ? d.color || '#ffffff' : id;
  }
  const soilM = std('#4a2c1d', { roughness: 1 }); mesh(sph, soilM, body, 0, 1.3, 0).scale.set(.93, .14, .93);
  for (let i = 0; i < 16; i++) { const a = rnd(0, 7), r = rnd(.35, .82), s = rnd(.03, .07); mesh(smallSph, soilM, body, cos(a) * r, 1.41 - r * r * .06, sin(a) * r, false).scale.set(s, s * .7, s); }

  /* სახე: ნაწილები ქოთნის მრუდზე ზის */
  const face = new THREE.Group(); face.position.set(0, .64, .835); face.rotation.x = .2; body.add(face);
  const FR = .82, drop = x => FR - sqrt(max(.01, FR * FR - x * x));
  const inkM = std('#2a1c1a', { roughness: .22 }), whiteM = new THREE.MeshBasicMaterial({ color: '#fff' }), blushM = new THREE.MeshBasicMaterial({ color: '#ff8f8f', transparent: true, opacity: .55, depthWrite: false }), tongueM = std('#ff7d7d', { roughness: .5 });
  const at = (o, x, y, z = 0) => { o.position.set(x, y, -drop(x) + z); o.rotation.y = asin(x / FR); return o; };
  const curve = (pts, r = .03) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, -drop(x) + .02))), 20, r, 8), inkM, null, 0, 0, 0, false);
  const arc = (cx, cy, w, h) => curve([[cx - w, cy], [cx - w * .55, cy + h * .75], [cx, cy + h], [cx + w * .55, cy + h * .75], [cx + w, cy]]);
  const eyes = [], blinkers = [];
  const eye = (g, x, y, r, white) => { const e = new THREE.Group(); at(e, x, y); if (white) mesh(sph, std('#fff', { roughness: .25 }), e, 0, 0, 0, false).scale.set(r * 1.55, r * 1.55, .05); const p = new THREE.Group(); e.add(p); mesh(sph, inkM, p, 0, 0, white ? .04 : 0, false).scale.set(r, r * 1.12, .06); mesh(sph, whiteM, p, r * .32, r * .42, .055 + (white ? .04 : 0), false).scale.set(r * .3, r * .3, .02); mesh(sph, whiteM, p, -r * .3, -r * .35, .055 + (white ? .04 : 0), false).scale.set(r * .14, r * .14, .015); eyes.push(p); blinkers.push(e); g.add(e); };
  const blush = g => { for (const s of [-1, 1]) { const m = mesh(new THREE.CircleGeometry(.1, 24), blushM, null, 0, 0, 0, false); m.scale.set(1.25, .8, 1); g.add(at(m, s * .5, -.13, .02)); } };
  const mk = f => { const g = new THREE.Group(); f(g); g.visible = false; face.add(g); return g; };
  const bigMouth = g => { const s = new THREE.Shape(); s.moveTo(-.17, 0); s.quadraticCurveTo(0, .035, .17, 0); s.bezierCurveTo(.16, -.25, -.16, -.25, -.17, 0); mesh(new THREE.ShapeGeometry(s, 20), inkM, g, 0, -.07, .035, false); const t = new THREE.Shape(); t.absellipse(0, -.145, .085, .045, 0, PI * 2); mesh(new THREE.ShapeGeometry(t, 20), tongueM, g, 0, -.07, .04, false); };
  const FACES = {
    ok: mk(g => { eye(g, -.29, .06, .088); eye(g, .29, .06, .088); g.add(arc(0, -.09, .12, -.09)); blush(g); }),
    happy: mk(g => { g.add(arc(-.29, .02, .1, .11), arc(.29, .02, .1, .11)); bigMouth(g); blush(g); }),
    thirsty: mk(g => { eye(g, -.29, .03, .08); eye(g, .29, .03, .08); g.add(arc(0, -.22, .13, .09), curve([[-.4, .16], [-.3, .22], [-.2, .25]], .024), curve([[.4, .16], [.3, .22], [.2, .25]], .024)); }),
    wet: mk(g => { eye(g, -.29, .06, .07, 1); eye(g, .29, .06, .07, 1); g.add(curve([[-.17, -.17], [-.1, -.12], [-.03, -.18], [.04, -.12], [.11, -.18], [.17, -.13]])); }),
    sleep: mk(g => { g.add(arc(-.29, .06, .1, -.07), arc(.29, .06, .1, -.07)); mesh(sph, inkM, g, 0, -.13, .02, false).scale.set(.045, .055, .03); blush(g); }),
  };
  const sweat = mesh(sph, std('#8fdcff', { roughness: .1, transparent: true, opacity: .9 }), body, .72, .98, .72, false); sweat.scale.set(.05, .075, .05);

  /* მცენარეები */
  const stemM = std('#3c8f4e'), dryStem = C('#a78b45'), stemC = C('#3c8f4e');
  const lm = tex => { const m = std('#fff', { map: tex, side: THREE.DoubleSide, roughness: .48 }); m.userData.base = C('#ffffff'); return m; };
  const leafA = lm(leafTex('#1f7f48', '#3fb767', '#8fdc95')), leafB = lm(leafTex('#2f9a55', '#6fd07a', '#c4f2b4')), petalM = lm(canvasTex(64, 64, (g, w, h) => { const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, '#ff7fa6'); l.addColorStop(.5, '#ffc2d3'); l.addColorStop(1, '#fff0f4'); g.fillStyle = l; g.fillRect(0, 0, w, h); }));
  const cactM = std('#49b06a', { roughness: .65 }); cactM.userData.base = C('#49b06a');
  const chains = [];
  function chain(parent, { n = 6, len = 1.2, r = .045, yaw = 0, tilt = .1, bend = .06, droop = .2, phase = 0 }) {
    const base = new THREE.Group(); base.rotation.y = yaw; parent.add(base); let cur = base; const J = [], seg = len / n;
    for (let i = 0; i < n; i++) { const j = new THREE.Group(); if (i) j.position.y = seg; cur.add(j); const rr = r * (1 - i / n * .45); mesh(new THREE.CapsuleGeometry(rr, seg, 4, 10), stemM, j, 0, seg / 2); J.push(j); cur = j; }
    const tip = new THREE.Group(); tip.position.y = seg; cur.add(tip); const c = { J, tip, tilt, bend, droop, phase }; chains.push(c); return c;
  }
  const PLANTS = {};
  { const g = PLANTS.leafy = new THREE.Group(), big = leafGeo(1.25, 1.12, .55, .16), mid = leafGeo(1.1, .98, .6, .16);
    const spec = [[0, .02, 1.55, 1], [2.2, .1, 1.4, 0], [4.1, .1, 1.42, 1], [1.15, .32, 1.12, 0], [5.15, .32, 1.1, 0], [3.2, .3, 1.2, 1], [.25, .55, .78, 1], [2.9, .55, .8, 0], [1.75, .6, .72, 1], [4.6, .58, .74, 0]];
    spec.forEach(([yaw, tilt, len, b], i) => { const c = chain(g, { len, yaw, tilt, bend: .035, droop: cos(yaw) > .8 ? .07 : .2, phase: i * 1.7 }); c.J[0].position.set(0, 0, .12); const l = mesh(len > 1.2 ? big : mid, b ? leafA : leafB, c.tip); l.rotation.x = .25; l.scale.setScalar(len < .85 ? .82 : 1); c.leaf = l; c.leafDroop = .75; const f = Math.atan2(sin(yaw), cos(yaw)); l.rotation.y = -(f > PI / 2 ? f - PI : f < -PI / 2 ? f + PI : f) * .8; }); }
  { const g = PLANTS.flower = new THREE.Group(), pet = leafGeo(.56, .3, -.5, .12, .62), lf = leafGeo(.8, .4, .7, .18), discM = std('#f7b52c', { roughness: .8 }), disc2 = std('#d98a17', { roughness: .9 });
    const bloom = (yaw, len, size, tilt, ph, lv) => { const c = chain(g, { n: 8, len, r: .05, yaw, tilt, bend: .015, droop: .13, phase: ph }); const h = new THREE.Group(); h.scale.setScalar(size); c.tip.add(h); c.head = h; c.headYaw = -yaw;
      for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) { const a = new THREE.Group(); a.rotation.z = (i + k * .5) / 12 * PI * 2; const p = mesh(pet, petalM, a, 0, .17, k * -.05); p.rotation.x = .12 + k * -.12; h.add(a); }
      mesh(sph, discM, h, 0, 0, .05).scale.set(.25, .25, .13); for (let i = 0; i < 26; i++) { const r = .21 * sqrt(i / 26), a = i * 2.4; mesh(smallSph, disc2, h, cos(a) * r, sin(a) * r, .05 + .13 * sqrt(max(0, 1 - r * r / .0625)), false).scale.setScalar(.02); }
      lv.forEach(([j, y]) => { const w = new THREE.Group(); w.rotation.y = y; c.J[j].add(w); const l = mesh(lf, leafB, w); l.rotation.x = .85; (c.side ||= []).push(l); }); };
    bloom(0, 2.05, 1.15, .02, 0, [[1, 1.6], [2, -1.6], [4, 1.2]]); bloom(2.0, 1.35, .72, .3, 2, [[1, 0]]); bloom(-2.0, 1.1, .62, .36, 4, [[1, 0]]); }
  { const g = PLANTS.cactus = new THREE.Group(), H = 1.95, RR = .56; g.userData.squash = true;
    const cap = (rad, h, ribs) => { const geo = new THREE.CapsuleGeometry(rad, h, 14, 72, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + .075 * cos(a * ribs); p.setX(i, x * k); p.setZ(i, z * k); } geo.computeVertexNormals(); return geo; };
    const b = mesh(cap(RR, H - RR * 1.4, 10), cactM, g, 0, H / 2 + .02, 0); b.name = 'b';
    const spineM = std('#fff6da', { roughness: .5 }), spines = new THREE.InstancedMesh(new THREE.ConeGeometry(.016, .19, 5), spineM, 210), d = new THREE.Object3D(); let n = 0;
    for (let r = 0; r < 10; r++) for (let k = 0; k < 7; k++) for (const w of [-.35, 0, .35]) { const a = r / 10 * PI * 2, y = .2 + k * .25, top = H - RR * .7 + .02, rr = (y > top ? sqrt(max(.02, RR * RR - (y - top) ** 2)) : RR) * 1.07; d.position.set(cos(a) * rr, y, sin(a) * rr); d.lookAt(cos(a + w) * 9, y + (y > top ? 6 : .8), sin(a + w) * 9); d.rotateX(PI / 2); d.updateMatrix(); spines.setMatrixAt(n++, d.matrix); }
    g.add(spines);
    for (const [s, y, up] of [[-1, .72, .62], [1, 1.02, .5]]) { const cr = new THREE.CatmullRomCurve3([[s * .35, y, 0], [s * .8, y, .02], [s * .98, y + .2, .03], [s * .99, y + up, .03]].map(v => new THREE.Vector3(...v))); mesh(new THREE.TubeGeometry(cr, 24, .19, 16), cactM, g); mesh(sph, cactM, g, s * .99, y + up, .03).scale.setScalar(.19); }
    const pet = leafGeo(.34, .2, .7, .1, .7); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const a = new THREE.Group(); a.position.set(.1, H + .16, .1); a.rotation.set(.12, (i + k / 2) / 9 * PI * 2, 0); const p = mesh(pet, petalM, a); p.rotation.x = k ? .35 : .85; g.add(a); } mesh(sph, std('#ffd34d'), g, .1, H + .2, .1).scale.setScalar(.075); }
  Object.values(PLANTS).forEach(g => { g.position.y = 1.36; g.visible = false; body.add(g); });

  /* თაროს ნივთები */
  const lampM = std('#ff5a4f', { roughness: .35, emissive: '#ff6a3a', emissiveIntensity: 0 }), glassM = new THREE.MeshPhysicalMaterial({ color: '#dff3ff', roughness: .05, transparent: true, opacity: .28, depthWrite: false }), moving = {};
  const cone = (r, h) => new THREE.ConeGeometry(r, h, 14), ell = (m, g, x, y, z, a, b, c) => { const o = mesh(sph, m, g, x, y, z); o.scale.set(a, b, c); return o; };
  const BUILD = {
    books: g => [['#3f7fc4', .07, .56, .1], ['#f0b23c', .2, .5, -.16], ['#d9534a', .33, .44, .12]].forEach(([c, y, w, r]) => { const b = new THREE.Group(); b.position.y = y; b.rotation.y = r; g.add(b); mesh(new THREE.BoxGeometry(w, .12, .38), std(c), b); mesh(new THREE.BoxGeometry(w - .03, .085, .37), std('#fff6e4', { roughness: .9 }), b, .025, 0, .015); }),
    lamp: g => { mesh(new THREE.CylinderGeometry(.1, .15, .36, 20), std('#fff3e0'), g, 0, .18); const cap = mesh(new THREE.SphereGeometry(.31, 28, 14, 0, PI * 2, 0, PI / 2), lampM, g, 0, .33); cap.scale.y = .95; mesh(new THREE.CircleGeometry(.31, 28), std('#ffe3c4', { side: THREE.DoubleSide }), g, 0, .332).rotation.x = PI / 2; for (const [a, e, r] of [[0, .5, .055], [1.1, .8, .045], [-1, .85, .05], [.5, 1.15, .035], [2.6, .6, .05], [-2.2, .7, .05]]) ell(std('#fff'), g, sin(a) * cos(e) * .3, .33 + sin(e) * .29, cos(a) * cos(e) * .3, r, r, r * .6); },
    cat: g => { const o = std('#f0a04b', { roughness: .8 }), w = std('#fff3e2', { roughness: .8 }), pk = std('#f58a8a'); ell(o, g, 0, .24, 0, .2, .25, .19); ell(w, g, 0, .2, .1, .12, .17, .1); ell(o, g, 0, .55, .05, .2, .17, .17); for (const k of [-1, 1]) { const e = mesh(cone(.07, .15), o, g, k * .12, .71, .04); e.rotation.z = k * -.25; ell(inkM, g, k * .075, .57, .205, .022, .03, .014); ell(w, g, k * .035, .5, .205, .045, .035, .03); ell(w, g, k * .09, .04, .17, .06, .04, .08); } ell(pk, g, 0, .528, .232, .018, .013, .01); const t = new THREE.Group(); t.position.set(.13, .06, -.08); g.add(t); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [.13, .02, 0], [.19, .14, .02], [.15, .28, .02]].map(v => new THREE.Vector3(...v))), 18, .042, 10), o, t); moving.cat = t; },
    cup: g => { const m = std('#5aa9d6', { roughness: .3, side: THREE.DoubleSide }); mesh(new THREE.LatheGeometry([[0, .03], [.12, .03], [.19, .12], [.21, .34], [.19, .34], [.17, .13], [0, .1]].map(p => new THREE.Vector2(...p)), 32), m, g); mesh(new THREE.TorusGeometry(.09, .026, 10, 24), m, g, .23, .2); mesh(new THREE.CylinderGeometry(.3, .24, .035, 32), std('#fff3e2', { roughness: .35 }), g, 0, .018); mesh(new THREE.CircleGeometry(.186, 28), std('#b5642a', { roughness: .2 }), g, 0, .29).rotation.x = -PI / 2; moving.cup = [0, 1].map(() => sprite(glow, '#ffffff', .2, g, false)); },
    hedgehog: g => { const b = std('#7a5236', { roughness: .9 }), f = std('#f3d2a6', { roughness: .8 }); ell(b, g, .04, .22, -.03, .25, .21, .23); ell(f, g, -.02, .2, .13, .17, .15, .13); ell(f, g, -.03, .17, .26, .06, .05, .06); ell(inkM, g, -.03, .19, .32, .026, .022, .02); for (const k of [-1, 1]) { ell(inkM, g, -.02 + k * .075, .25, .238, .02, .025, .014); ell(f, g, k * .09, .03, .15, .05, .03, .07); }
      const sp = new THREE.InstancedMesh(cone(.022, .13), std('#5b3a24', { roughness: 1 }), 90), d = new THREE.Object3D(); sp.castShadow = true; let n = 0; for (let i = 0; i < 260 && n < 90; i++) { const y = 1 - i / 260 * 1.3, r = sqrt(1 - y * y), a = i * 2.4, z = sin(a) * r; if (z > .35 && y < .75) continue; d.position.set(.04 + cos(a) * r * .26, .22 + y * .22, -.03 + z * .24); if (d.position.y < .06) continue; d.lookAt(.04 + cos(a) * r * 3, .22 + y * 3, -.03 + z * 3); d.rotateX(PI / 2); d.updateMatrix(); sp.setMatrixAt(n++, d.matrix); } sp.count = n; g.add(sp); },
    globe: g => { mesh(new THREE.CylinderGeometry(.21, .26, .13, 32), std('#b5493f', { roughness: .4 }), g, 0, .065); ell(std('#f6faff'), g, 0, .19, 0, .21, .07, .21); for (let i = 0; i < 3; i++) mesh(cone(.12 - i * .028, .15), std('#2f8f57'), g, 0, .29 + i * .085); ell(std('#ffd34d', { emissive: '#c98a00' }), g, 0, .56, 0, .025, .025, .025); mesh(sph, glassM, g, 0, .4, 0, false).scale.setScalar(.29); moving.globe = Array.from({ length: 16 }, () => { const o = mesh(smallSph, whiteM, g, 0, 0, 0, false); o.scale.setScalar(.013); o.userData = { a: rnd(0, 7), r: rnd(.05, .22), p: random() }; return o; }); },
  };
  const SPOT = { left: [-1.36, .72, .3], right: [1.36, .72, -.3] }, things = {}, thing = id => { if (!things[id]) { const g = new THREE.Group(); BUILD[id](g); things[id] = g; } return things[id]; };
  function place(slot, id) { for (const o of S.children.filter(o => o.userData.slot === slot)) S.remove(o); if (!id || !BUILD[id]) return; const g = thing(id), [x, z, r] = SPOT[slot]; g.userData.slot = slot; g.userData.pop = first ? 1 : 0; g.position.set(x, 0, z); g.rotation.y = r; g.scale.setScalar(first ? 1 : .01); S.add(g); if (!first) emit('star', 8); }

  /* სტუმრები */
  const fly = new THREE.Group(); S.add(fly); const wingM = std('#ff9a3d', { side: THREE.DoubleSide, roughness: .6 }), wingG = leafGeo(.3, .26, .2, 0, .6), wings = [-1, 1].map(s => { const w = new THREE.Group(); fly.add(w); for (const [r, k] of [[.7, 1], [1.9, .72]]) { const m = mesh(wingG, wingM, w); m.rotation.z = -s * r; m.scale.setScalar(k); } w.userData.s = s; return w; }); mesh(sph, inkM, fly).scale.set(.022, .1, .022);
  const bug = new THREE.Group(); S.add(bug); { mesh(sph, std('#e8352e', { roughness: .25 }), bug, 0, .05, 0).scale.set(.13, .1, .105); mesh(sph, inkM, bug, .12, .045, 0).scale.set(.055, .05, .06); for (const [x, z] of [[.02, .06], [-.06, .045], [.02, -.06], [-.06, -.045]]) mesh(smallSph, inkM, bug, x, .125, z, false).scale.set(.022, .014, .02); }
  const fire = Array.from({ length: 9 }, () => { const s = sprite(glow, '#ffe58a', .22, S); s.userData = { x: rnd(-1.9, 1.9), y: rnd(.6, 4), z: rnd(-1, 1.6), p: rnd(0, 9) }; return s; });

  /* სარწყავი */
  const can = new THREE.Group(); can.visible = false; S.add(can);
  { const m = new THREE.MeshPhysicalMaterial({ color: '#ff6b5e', roughness: .3, clearcoat: .7 }), y = std('#ffd35a', { roughness: .4 }); mesh(new THREE.LatheGeometry([[0, 0], [.46, 0], [.5, .05], [.44, .72], [.4, .78], [.34, .78]].map(p => new THREE.Vector2(...p)), 36), m, can, 0, -.4, 0);
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.38, -.22, 0], [-.7, 0, 0], [-.98, .42, 0]].map(v => new THREE.Vector3(...v))), 16, .075, 12), m, can); const rose = mesh(new THREE.CylinderGeometry(.17, .08, .14, 20), y, can, -1.03, .48, 0); rose.rotation.z = .75; const h = mesh(new THREE.TorusGeometry(.36, .05, 10, 30, PI * 1.05), y, can, .36, .02, 0); h.rotation.z = -PI / 2; }
  const DN = 70, drops = new THREE.InstancedMesh(smallSph, std('#7fd4ff', { roughness: .08, transparent: true, opacity: .85 }), DN), dd = Array.from({ length: DN }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 0 })); drops.frustumCulled = false; S.add(drops); let di = 0;

  /* ნაწილაკები */
  const ex = { depth: .14, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3 }; const heartG = new THREE.ExtrudeGeometry(heartShape(), ex), starG = new THREE.ExtrudeGeometry(starShape(), ex), confG = new THREE.PlaneGeometry(.5, .8), zt = zTex(), nt = [zTex('♪'), zTex('♫')], air = q => q === 'z' || q === 'note';
  const heartM = std('#ff4f74', { roughness: .3 }), starM = std('#ffcf3a', { roughness: .3, emissive: '#7a4d00', emissiveIntensity: .5 }), confM = ['#ff5c7a', '#ffc93a', '#45cf8a', '#52a8ff', '#b98bff'].map(c => std(c, { side: THREE.DoubleSide })); let parts = [];
  function emit(type, n) {
    if (calm) n = min(n, 3);
    for (let i = 0; i < n; i++) {
      const o = air(type) ? sprite(type === 'z' ? zt : nt[random() * 2 | 0], type === 'z' ? '#fff' : ['#ff5c8a', '#7a5cff', '#1f9d6b', '#ff8a1f'][random() * 4 | 0], .3, S, false) : mesh(type === 'heart' ? heartG : type === 'star' ? starG : confG, type === 'heart' ? heartM : type === 'star' ? starM : confM[i % 5], S, 0, 0, 0, false);
      const q = { o, type, t: 0, life: air(type) ? 3.2 : type === 'conf' ? 2.6 : rnd(1.3, 2), size: type === 'note' ? .5 : type === 'z' ? .36 : type === 'conf' ? .17 : rnd(.18, .3), spin: rnd(-4, 4), v: new THREE.Vector3(rnd(-1.2, 1.2), rnd(1, 2.2), rnd(.2, .9)) };
      if (type === 'note') { const s = random() < .5 ? -1 : 1; o.position.set(s * rnd(.9, 1.3), rnd(1, 1.8), 1); q.v.set(s * .12, .75, 0); } else if (type === 'z') { o.position.set(.75, 1.25, 1); q.v.set(.28, .62, 0); } else if (type === 'conf') { o.position.set(rnd(-.4, .4), 2.4, 1); q.v.set(rnd(-2.6, 2.6), rnd(2.5, 5), rnd(0, 1.6)); } else o.position.set(rnd(-.9, .9), rnd(1.4, 2.6), rnd(.8, 1.2));
      o.scale.setScalar(.001); parts.push(q);
    }
  }

  /* ---------- მდგომარეობა ---------- */
  const st = { kind: '', mood: 'ok', time: 'day', droop: 0, festive: false }, cur = { droop: 0, yaw: 0, yawV: 0, sq: 0, sqV: 0, hop: 0, bot: 220, top: 170, lean: 0 };
  let potGoal = '', potId = '', gloom = 0, beat = null, noteT = 0, act = null, wt = -1, holdDroop = 0, zT = 0, nextIdle = 4, first = true, W = 1, Hh = 1, botGoal = 220, topGoal = 170, look = { x: 0, y: 0 }, lookG = { x: 0, y: 0 }, facePop = 0;
  const col = { wall: C('#fff'), wood: C('#fff'), hill: C('#fff') };
  const setFace = m => { for (const k in FACES) FACES[k].visible = k === m; facePop = 1; };
  const go = (name, dur) => { act = { name, dur, t: 0 }; };
  const amp = calm ? 0 : 1;

  function set(n) {
    if (n.kind !== st.kind) { for (const k in PLANTS) PLANTS[k].visible = k === n.kind; if (!first) { cur.sqV = 5; emit('star', 6); } }
    const pc = n.pot || POTS[n.kind]; if (pc !== potId) { const flat = !POTTEX[pc] && !POTTEX[potId]; potId = pc; potGoal = paintPot(potM, pc); if (first || !flat) potM.color.set(potGoal); if (!first) cur.sqV = 4; }
    if (n.wall !== st.wall) { wallM.map = WALLTEX[n.wall] ? tex(WALLTEX, n.wall) : null; wallM.needsUpdate = true; }
    for (const s of ['left', 'right']) if (n[s] !== st[s]) place(s, n[s]);
    if (n.mood !== st.mood || first) setFace(n.mood);
    if (n.droop < st.droop && wt >= 0) holdDroop = 1.5;
    Object.assign(st, n);
    if (first) { cur.droop = st.droop; }
  }
  const poke = () => { cur.sqV = -7 * (amp || .3); if (st.mood === 'sleep') return; emit(st.mood === 'thirsty' ? 'star' : 'heart', st.mood === 'thirsty' ? 0 : 5); if (st.mood !== 'thirsty' && amp) go(random() < .5 ? 'hop' : 'wiggle', .8); };
  const water = () => { wt = 0; holdDroop = 1.5; can.visible = true; };
  const cheer = big => { if (amp) go('spin', 1.1); emit(big ? 'conf' : 'star', big ? 40 : 9); };
  const nope = () => { if (amp) go('no', .7); };

  function layout() {
    W = canvas.clientWidth || 1; Hh = canvas.clientHeight || 1; R.setSize(W, Hh, false);
  }
  function camera() {
    const free = max(120, Hh - cur.top - cur.bot), f = 2 * Math.tan(cam.fov * PI / 360);
    const D = max(4.75 * Hh / free, 3.45 * Hh / W) / f;
    cam.aspect = W / Hh; cam.position.set(look.x * .7, 2.45 + look.y * .35 + D * .045, D); cam.lookAt(0, 1.95, 0);
    cam.setViewOffset(W, Hh, 0, Hh / 2 - (cur.top + free / 2), W, Hh); cam.updateProjectionMatrix();
  }

  const hsl = {}, G = c => { const q = C(c); if (gloom > .001) { q.getHSL(hsl); q.setHSL(hsl.h, hsl.s * (1 - .82 * gloom), hsl.l * (1 - .3 * gloom)); } return q; }; // მწყურვალი მცენარის მოღუშული ფერები
  const tmp = new THREE.Vector3(), m4 = new THREE.Matrix4(), dry = C('#e8bd62'), snowC = C('#f4f8ff');
  function frame(dt, t) {
    const k = first ? 1 : 1 - exp(-dt * 2.2), P = TIMES[st.time], n = st.time === 'night'; gloom = clamp(cur.droop * 1.8);
    col.wall.lerp(G(P.wall), k); wallM.color.copy(col.wall); col.wood.lerp(G(P.wood), k); woodM.color.copy(col.wood); frontM.color.copy(col.wood).multiplyScalar(.72);
    skyU.a.value.lerp(G(P.top), k); skyU.b.value.lerp(G(P.bot), k);
    const hc = G(P.hill); if (st.festive) hc.lerp(snowC, n ? .3 : .85); hillM.color.lerp(hc, k); hillM2.color.copy(hillM.color).multiplyScalar(.9); treeM.color.copy(C('#3f8f62')).lerp(hillM.color, n ? .75 : .25);
    hemi.color.lerp(G(P.hemi), k); hemi.groundColor.lerp(G(P.gnd), k); hemi.intensity += (P.hi * (1 - .15 * gloom) - hemi.intensity) * k; key.color.lerp(G(P.key), k); key.intensity += (P.ki * (1 - .55 * gloom) - key.intensity) * k; S.environmentIntensity += (P.env - S.environmentIntensity) * k; lamp.intensity += ((n ? 11 : 0) - lamp.intensity) * k; frameM.color.lerp(C(n ? '#8c9ad6' : '#ffffff'), k);
    const sg = { morning: [-1.5, 2.2], day: [1.5, 4.7], evening: [1.6, 1.4], night: [2, -4] }[st.time]; sun.position.x += (sg[0] - sun.position.x) * k; sun.position.y += (sg[1] - sun.position.y) * k; sun.position.z = -12.4; sunGlow.scale.setScalar(4.2 + sin(t * 1.4) * .25 * amp); sun.scale.setScalar(max(.001, 1 - gloom));
    moon.position.set(1.35, moon.position.y + ((n ? 4.9 : 11) - moon.position.y) * k, -12.4);
    clouds.forEach((c, i) => { c.position.x = c.userData.x + sin(t * .07 + i * 2) * 1.3 * amp; }); cloudM.opacity += ((n ? .22 + .4 * gloom : .95) - cloudM.opacity) * k; cloudM.color.set('#ffffff').lerp(C('#6d7780'), gloom); clouds.forEach((c, i) => c.scale.setScalar([.8, 1, 1.1][i] * (1 + .55 * gloom)));
    stars.forEach((s, i) => { s.visible = n; s.material.opacity = .7 + .3 * sin(t * 1.6 + i * PI); });
    snow.visible = st.festive; if (st.festive && amp) { const a = snow.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - dt * (.45 + i % 5 * .09); if (y < 0) y = 6; a.setY(i, y); a.setX(i, a.getX(i) + sin(t + i) * dt * .12); } a.needsUpdate = true; }
    lights.visible = st.festive; bulbM.forEach((m, i) => { m.emissiveIntensity = (n ? 1.6 : .8) * (.45 + .55 * sin(t * 2.6 + i * PI / 2) ** 2) * (1 - .92 * gloom); });

    /* მცენარე */
    if (holdDroop > 0) holdDroop -= dt; else cur.droop += (st.droop - cur.droop) * (first ? 1 : 1 - exp(-dt * 1.7));
    const dr = cur.droop; stemM.color.copy(stemC).lerp(dryStem, dr * .8); for (const m of [leafA, leafB, petalM, cactM]) m.color.copy(m.userData.base).lerp(dry, dr * .85); soilM.color.set('#4a2c1d').lerp(C('#b98f66'), dr * .85);
    const pep = beat && st.mood !== 'sleep' ? 2.4 : st.mood === 'happy' ? 1.7 : st.mood === 'sleep' ? .5 : 1;
    for (const c of chains) { c.J.forEach((j, i) => { j.rotation.x = (i ? c.bend : c.tilt) + dr * c.droop * (i ? 1 : .6) + sin(t * 1.3 * pep + c.phase + i * .45) * .012 * pep * amp; j.rotation.z = cos(t * 1.05 * pep + c.phase + i * .4) * .014 * pep * amp + cur.yawV * -.012; });
      if (c.leaf) c.leaf.rotation.x = .1 + dr * c.leafDroop + sin(t * 1.6 + c.phase) * .05 * amp;
      if (c.head) { c.head.rotation.set(.0 - .1 + dr * 1.25 + sin(t * 1.1 + c.phase) * .05 * amp, c.headYaw, sin(t * .9 + c.phase) * .06 * amp, 'YXZ'); c.side?.forEach((l, i) => { l.rotation.x = .85 + dr * 1.05 + sin(t * 1.5 + i) * .05 * amp; }); } }
    const cg = PLANTS.cactus; cg.scale.set(1 - dr * .16 + sin(t * 1.7) * .008 * amp, 1 - dr * .1, 1 - dr * .16); cg.rotation.z = dr * .16 + sin(t * 1.1) * .018 * amp;

    /* ქოთნის მოძრაობა */
    potM.color.lerp(G(potGoal), 1 - exp(-dt * 5));
    if (!act && !beat && amp && st.mood !== 'sleep' && t > nextIdle) { nextIdle = t + rnd(5, 10); go(st.mood === 'thirsty' ? 'sigh' : ['wiggle', 'hop', 'peek', 'peek'][random() * 4 | 0], st.mood === 'thirsty' ? 1.6 : 1.1); }
    let hop = 0, rz = 0, ry = 0;
    if (act) { act.t += dt; const u = act.t / act.dur; if (u >= 1) act = null; else { const e = sin(u * PI); if (act.name === 'hop') { hop = Math.abs(sin(u * PI * 2)) * .28 * (1 - u * .4); } if (act.name === 'wiggle') rz = sin(u * PI * 4) * .09 * e; if (act.name === 'spin') { ry = ease(u) * PI * 2; hop = e * .5; } if (act.name === 'no') ry = sin(u * PI * 5) * .3 * e; if (act.name === 'peek') { ry = sin(u * PI * 2) * .35; rz = sin(u * PI * 2) * .04; } if (act.name === 'sigh') cur.sqV -= dt * 3 * e; } }
    if (beat && !act) { const b = beat() * PI, z = st.mood === 'sleep' ? .3 : 1; hop = Math.abs(sin(b)) * .17 * z * z * amp; rz = sin(b) * .1 * z * amp; ry = sin(b / 4) * .45 * z * amp; if ((noteT -= dt) < 0) { noteT = .55 / z; emit('note', 1); } }
    if (cur.hop > .03 && hop <= .03) cur.sqV -= 2.4; cur.hop = hop;
    cur.sqV += (-cur.sq * 190 - cur.sqV * 11) * dt; cur.sq = clamp(cur.sq + cur.sqV * dt, -.25, .25);
    const br = sin(t * (st.mood === 'sleep' ? 1.3 : 2)) * (st.mood === 'sleep' ? .018 : .009) * amp, sy = 1 + cur.sq + br; body.scale.set(1 - (cur.sq + br) * .55, sy, 1 - (cur.sq + br) * .55);
    if (!drag) { cur.yawV += -cur.yaw * 14 * dt; cur.yawV *= exp(-dt * 3); cur.yaw += cur.yawV * dt; }
    root.position.y = hop; root.rotation.set(0, cur.yaw + ry, rz); blob.material.opacity = (n ? .5 : .36) * (1 - hop); blob.scale.setScalar(1 + hop * .3);

    /* თვალები */
    look.x += (lookG.x - look.x) * min(1, dt * 5); look.y += (lookG.y - look.y) * min(1, dt * 5); if (!drag) { lookG.x *= exp(-dt * .5); lookG.y *= exp(-dt * .5); }
    const b = t % 4.2, bl = b < .16 ? max(.08, Math.abs(b - .08) / .08) : 1; blinkers.forEach(e => { e.scale.y = bl; }); eyes.forEach(e => { e.position.set(clamp(look.x) * .03 - clamp(-look.x) * .03, look.y * .03, 0); });
    facePop *= exp(-dt * 9); face.scale.setScalar(1 + facePop * .18);
    sweat.visible = st.mood === 'thirsty'; if (sweat.visible) { const u = t * .55 % 1; sweat.position.y = 1.02 - u * .55; sweat.position.z = .72 - u * .1; sweat.scale.set(.05 * min(1, u * 5), .075 * min(1, u * 5), .05); sweat.material.opacity = .9 * (1 - u * u); }

    /* ნივთები */
    for (const id in things) { const o = things[id], u = o.userData; if (u.pop < 1) { u.pop = min(1, u.pop + dt * 2); o.scale.setScalar(u.pop + sin(u.pop * PI) * .25); } }
    lampM.emissiveIntensity += ((n ? 1.1 : .12) - lampM.emissiveIntensity) * k;
    if (moving.cat) moving.cat.rotation.set(0, sin(t * 1.4) * .35 * amp, sin(t * 2.1) * .12 * amp);
    moving.cup?.forEach((s, i) => { const u = (t * .35 + i / 2) % 1; s.position.set(sin(t + i * 2) * .04, .36 + u * .4, 0); s.scale.setScalar(.12 + u * .16); s.material.opacity = sin(u * PI) * .45; });
    moving.globe?.forEach(o => { const u = o.userData, y = 1 - (t * .13 * (amp || .01) + u.p) % 1, r = min(u.r, sqrt(max(0, .0676 - (y * .4 - .14) ** 2))); o.position.set(cos(u.a + t * .3) * r, .26 + y * .4, sin(u.a + t * .3) * r); });

    /* სტუმრები */
    fly.visible = !n && st.mood !== 'thirsty'; if (fly.visible) { const a = t * .42 * (amp || 0) + 1; fly.position.set(sin(a) * 1.45, 3.3 + sin(a * 2.3) * .75, .9 + cos(a) * .9); fly.rotation.set(.5, cos(a) * 1.1, 0); wings.forEach(w => { w.rotation.y = w.userData.s * (.15 + Math.abs(sin(t * 13 * amp + .6)) * 1.05); }); }
    { const L = 5.2, u = t * .16 * (amp || 1) % (L * 2), x = u < L ? u : L * 2 - u; bug.position.set(x - L / 2, 0, 1.9); bug.rotation.y = u < L ? 0 : PI; bug.position.y = Math.abs(sin(t * 9)) * .008; }
    fire.forEach(s => { s.visible = n; const u = s.userData; s.position.set(u.x + sin(t * .5 + u.p) * .5 * amp, u.y + cos(t * .4 + u.p * 2) * .4 * amp, u.z); s.material.opacity = clamp(.55 + .6 * sin(t * 1.8 + u.p * 3)); });

    /* მორწყვა */
    if (wt >= 0) { wt += dt; const i = ease(clamp(wt / .7)), o = ease(clamp((wt - 2.9) / .7)), q = i - o, tl = ease(clamp((wt - .5) / .45)) - ease(clamp((wt - 2.5) / .4)); can.position.set(1.62 + (1 - q) * 3, 4.45 + (1 - q) * 1.6 + sin(t * 5) * .03, .75); can.rotation.z = tl * .78; can.rotation.y = -.15;
      if (wt > .95 && wt < 2.55) for (let z = 0; z < 2; z++) { const d = dd[di++ % DN]; can.updateMatrixWorld(); d.p.set(-1.1, .55, 0).applyMatrix4(can.matrixWorld); d.p.x += rnd(-.12, .12); d.p.z += rnd(-.14, .14); d.v.set(rnd(-.9, -.1), rnd(-1.2, -.4), rnd(-.25, .1)); d.life = 1.4; d.s = rnd(.03, .055); d.b = 0; }
      if (wt > 2 && !water.h) { water.h = 1; emit('heart', 9); if (amp) go('hop', 1.2); } if (wt > 3.8) { wt = -1; can.visible = false; water.h = 0; } }
    dd.forEach((d, i) => { if (d.life > 0) { d.life -= dt; d.v.y -= 9 * dt; d.p.addScaledVector(d.v, dt); const floor = tmp.set(d.p.x, 0, d.p.z).length() < .95 ? 1.45 : .03; if (d.p.y < floor && d.v.y < 0) { if (d.b++) d.life = 0; d.p.y = floor; d.v.set(rnd(-1, 1), rnd(1, 2), rnd(-.6, 1)); d.s *= .6; } } const s = d.life > 0 ? d.s : 0; m4.makeScale(s, s * 1.4, s).setPosition(d.p); drops.setMatrixAt(i, m4); }); drops.instanceMatrix.needsUpdate = true;

    /* ნაწილაკები */
    if (st.mood === 'sleep' && (zT -= dt) < 0) { zT = 1.25; emit('z', 1); }
    parts = parts.filter(q => { q.t += dt; const u = q.t / q.life; if (u >= 1) { S.remove(q.o); if (air(q.type)) q.o.material.dispose(); return false; } if (q.type === 'conf') { q.v.y -= 5.5 * dt; q.v.x *= exp(-dt); q.o.rotation.set(q.t * q.spin * 2, q.t * 3, q.t * q.spin); } else if (!air(q.type)) { q.v.multiplyScalar(exp(-dt * .9)); q.o.rotation.set(0, sin(q.t * 3) * .5, sin(q.t * q.spin) * .3); } else { q.o.material.opacity = sin(u * PI); q.o.position.x += sin(q.t * 3) * dt * .15; } q.o.position.addScaledVector(q.v, dt); q.o.scale.setScalar(max(.001, q.size * min(1, u * 7, (1 - u) * 4))); return true; });

    const ck = first ? 1 : 1 - exp(-dt * 6); cur.bot += (botGoal - cur.bot) * ck; cur.top += (topGoal - cur.top) * ck; camera(); R.render(S, cam); first = false;
  }

  /* ---------- შეხება ---------- */
  let drag = null;
  const point = e => { const r = canvas.getBoundingClientRect(); lookG.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); lookG.y = clamp(1 - (e.clientY - r.top) / r.height * 2, -1, 1); };
  function bind(el) {
    let moved = 0;
    el.addEventListener('pointerdown', e => { drag = { x: e.clientX }; moved = 0; point(e); try { el.setPointerCapture(e.pointerId); } catch {} });
    el.addEventListener('pointermove', e => { point(e); if (!drag) return; const dx = e.clientX - drag.x; drag.x = e.clientX; moved += Math.abs(dx); if (moved > 8) { cur.yaw += dx * .012; cur.yawV = dx * .5; } });
    const up = () => { drag = null; if (cur.yaw > PI || cur.yaw < -PI) cur.yaw = Math.atan2(sin(cur.yaw), cos(cur.yaw)); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('click', e => { if (moved > 8) { e.stopImmediatePropagation(); moved = 0; } }, true);
  }
  let raf = 0, last = 0, T = 0, TS = null;
  function thumb(slot, id) { // მაღაზიის სურათი იმავე რენდერერით
    if (!TS) { const s = new THREE.Scene(); s.environment = S.environment; s.environmentIntensity = .5; s.add(new THREE.HemisphereLight('#fff', '#d8c8b8', 1.3)); const d = new THREE.DirectionalLight('#fff3da', 2.4); d.position.set(-3, 5, 6); s.add(d); TS = { s, cam: new THREE.PerspectiveCamera(26, 1, .1, 50) }; }
    const N = 220, { s, cam: c } = TS; let o, back;
    if (slot === 'pot') { const m = potM.clone(); m.color.set(paintPot(m, id)); o = new THREE.Mesh(potG, m); c.position.set(0, 2.2, 5.4); c.lookAt(0, .74, 0); }
    else if (slot === 'wall') { const g = new THREE.PlaneGeometry(3, 3); g.attributes.uv.array.forEach((v, i, a) => { a[i] = v * 1.7; }); o = new THREE.Mesh(g, std('#9ccbd4', { map: tex(WALLTEX, id), roughness: .95 })); c.position.set(0, 0, 4); c.lookAt(0, 0, 0); }
    else { o = thing(id); back = { p: o.parent, pos: o.position.clone(), sc: o.scale.x }; o.position.set(0, 0, 0); o.scale.setScalar(1); c.position.set(0, .8, 2.1); c.lookAt(0, .33, 0); }
    s.add(o); const pr = R.getPixelRatio(), bg = R.getClearAlpha(); R.setPixelRatio(1); R.setSize(N, N, false); R.setClearAlpha(0); R.render(s, c);
    const cv = document.createElement('canvas'); cv.width = cv.height = N; cv.getContext('2d').drawImage(canvas, 0, 0);
    s.remove(o); if (back) { o.position.copy(back.pos); o.scale.setScalar(back.sc); back.p?.add(o); }
    R.setClearAlpha(bg); R.setPixelRatio(pr); layout(); frame(0, T); return cv;
  }
  const loop = ms => { raf = requestAnimationFrame(loop); const dt = min(.05, (ms - last) / 1000 || .016); last = ms; T += dt; frame(dt, T); };
  layout(); new ResizeObserver(layout).observe(canvas);
  return { dance(f) { beat = f; noteT = 0; }, photo: () => new Promise(r => { frame(0, T); canvas.toBlob(r, 'image/png'); }), set, thumb, poke, water, cheer, nope, bind, info: R.info,
    inset(top, bottom) { topGoal = top; botGoal = bottom; },
    start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, stop() { cancelAnimationFrame(raf); raf = 0; },
    step(s) { for (let i = 0; i < s * 30; i++) { T += 1 / 30; frame(1 / 30, T); } } };
}
