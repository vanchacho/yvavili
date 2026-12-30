import * as THREE from 'three';
import { OUTLINE, grow, string, FRAMES3, CURTAIN, curtainGeo } from './window.js';
import { pals } from './pals.js';
import { atlas } from './gems.js';
import { santaTex, FRAMES } from './santa.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { KINDS } from '../docs/lines.js';
import { LOOK, paints, tools } from './plants.js';

const { sin, cos, PI, min, max, random, sqrt, asin, exp } = Math;
const C = h => new THREE.Color(h);
const rnd = (a, b) => a + random() * (b - a);
const ease = x => x * x * (3 - 2 * x);
const clamp = (x, a = 0, b = 1) => min(b, max(a, x));

const TIMES = {
  morning: { wall: '#e0c4aa', top: '#e8b698', bot: '#faeedb', hill: '#acbd97', wood: '#ab7f5a', hemi: '#fff1e2', gnd: '#d9a98a', key: '#ffd9a8', ki: 2.5, hi: 1.25, env: .4 },
  day: { wall: '#a9bcae', top: '#8dbcd6', bot: '#edf3ee', hill: '#9dbb92', wood: '#a67c58', hemi: '#ffffff', gnd: '#b7c9b8', key: '#fff3da', ki: 2.5, hi: 1.15, env: .42 },
  evening: { wall: '#c79a86', top: '#5b3f86', bot: '#ff9f6b', hill: '#7c6a78', wood: '#8d6248', hemi: '#ffd0c0', gnd: '#8a5a62', key: '#ffa877', ki: 2.3, hi: 1.0, env: .3 },
  night: { wall: '#2f3d5e', top: '#0b1433', bot: '#3a4f92', hill: '#24365f', wood: '#4c4250', hemi: '#8fa4ea', gnd: '#2b2d55', key: '#b9c8ff', ki: 1.25, hi: .85, env: .14 },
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
const heart2 = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y + r); g.bezierCurveTo(x - r * 1.9, y - r * .1, x - r * .9, y - r * 1.35, x, y - r * .4); g.bezierCurveTo(x + r * .9, y - r * 1.35, x + r * 1.9, y - r * .1, x, y + r); g.fill(); };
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
  bee: { tex: potPaint('#ffd254', '#3a2a22', (g, w) => { g.strokeStyle = '#f2a51f'; g.lineWidth = 6; const r = 26, dx = w / 24, dy = 39; for (let j = 0; j < 7; j++) for (let i = 0; i <= 24; i++) { const x = (i + j % 2 / 2) * dx, y = 78 + j * dy; g.beginPath(); for (let k = 0; k < 6; k++) { const a = PI / 6 + k * PI / 3; g[k ? 'lineTo' : 'moveTo'](x + cos(a) * r * .95, y + sin(a) * r); } g.closePath(); g.stroke(); if ((i * 5 + j * 3) % 11 === 0) { g.fillStyle = '#f2a51f'; g.fill(); } }
    for (const [x, y] of [[190, 130], [330, 220], [500, 140], [690, 210], [840, 130]]) { g.fillStyle = 'rgba(255,255,255,.95)'; for (const q of [-7, 8]) { g.beginPath(); g.ellipse(x + q, y - 15, 8, 13, q * .04, 0, 7); g.fill(); } g.save(); g.beginPath(); g.ellipse(x, y, 21, 14, 0, 0, 7); g.clip(); g.fillStyle = '#ffb91f'; g.fillRect(x - 22, y - 15, 44, 30); g.fillStyle = '#33241d'; for (const q of [-21, -7, 6]) g.fillRect(x + q, y - 15, 7, 30); g.restore(); } }) },
  crystal: { rough: .07, glow: .32, tex: potPaint('#8fe4ff', null, (g, w, h) => { const P = ['#c9f6ff', '#8fe6ff', '#6fc6ff', '#a9b6ff', '#d3bcff', '#e9fbff', '#7fd8f5'], n = 16, a = w / n, b = h / 4; let q = 0; for (let j = 0; j < 4; j++) for (let i = -1; i <= n; i++) for (const up of [0, 1]) { const x = (i + (j % 2) / 2) * a, y = j * b; g.fillStyle = P[(((i + n) % n) * 3 + j * 5 + up * 2 + (q++ % 1)) % P.length]; g.beginPath(); if (up) { g.moveTo(x, y + b); g.lineTo(x + a, y + b); g.lineTo(x + a / 2, y); } else { g.moveTo(x + a / 2, y); g.lineTo(x + a * 1.5, y); g.lineTo(x + a, y + b); } g.fill(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.5; g.stroke(); } }) },
  gold: { rough: .24, metal: .8, color: '#ffc94f' }, silver: { rough: .2, metal: .85, color: '#dfe6ee' }, rgold: { rough: .24, metal: .75, color: '#f5a898' },
  hearts: { tex: potPaint('#fff0f2', '#f2607f', (g, w) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 14; i++) { g.fillStyle = (i + r) % 3 ? '#f2607f' : '#ffb1c2'; heart2(g, (i + (r % 2) / 2) * w / 14 + 18, 98 + r * 54, 15); } }) },
  check: { tex: potPaint('#fff6e6', '#3b4a5a', (g, w) => { g.fillStyle = '#3b4a5a'; const q = w / 32; for (let j = 0; j < 8; j++) for (let i = 0; i < 32; i++) if ((i + j) % 2) g.fillRect(i * q, 72 + j * q, q, q); }) },
  waves: { tex: potPaint('#dff4ff', '#2f8fd1', (g, w, h) => { ['#8fd0f5', '#4fb0ea', '#2f8fd1', '#1f6fb5'].forEach((c, j) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, 112 + j * 52 + sin(x / w * PI * 2 * 12 + j * 1.6) * 13); g.lineTo(w, h); g.fill(); }); }) },
  straw: { tex: potPaint('#f0465a', '#4fae57', (g, w) => { g.fillStyle = '#ffe08a'; for (let r = 0; r < 5; r++) for (let i = 0; i < 18; i++) { g.beginPath(); g.ellipse((i + (r % 2) / 2) * w / 18 + 6, 98 + r * 44, 5, 9, 0, 0, 7); g.fill(); } }) },
  cow: { tex: potPaint('#ffffff', '#f7a8b8', (g, w) => { g.fillStyle = '#33302f'; for (const [x, y, a, b, r] of [[70, 130, 52, 36, .4], [210, 220, 60, 34, -.3], [330, 120, 40, 44, .2], [460, 200, 62, 38, .5], [610, 130, 46, 34, -.5], [720, 236, 58, 32, .2], [850, 140, 56, 40, -.2], [960, 230, 40, 30, .6]]) { g.beginPath(); g.ellipse(x / 1024 * w, y, a, b, r, 0, 7); g.fill(); g.beginPath(); g.ellipse(x / 1024 * w + a * .6, y + b * .5, a * .5, b * .55, r, 0, 7); g.fill(); } }) },
  daisy: { tex: potPaint('#7cc3e8', '#fff6dc', (g, w) => { for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) { const x = (i + (r % 2) / 2) * w / 11 + 24, y = 108 + r * 70; g.fillStyle = '#fff'; for (let k = 0; k < 8; k++) { g.beginPath(); g.ellipse(x + cos(k * PI / 4) * 16, y + sin(k * PI / 4) * 16, 12, 6.5, k * PI / 4, 0, 7); g.fill(); } g.fillStyle = '#ffc93a'; dot(g, x, y, 9); } }) },
  terra: { tex: potPaint('#f7efe4', '#e8dccb', (g, w) => { const P = ['#e0785a', '#3f7f77', '#f0b84f', '#8a6fb0', '#2f4858', '#f09aa8']; for (let i = 0; i < 120; i++) { g.fillStyle = P[i % 6]; const x = rnd(20, w - 20), y = rnd(84, 300), a = rnd(0, 6), r = rnd(6, 16); g.beginPath(); for (let k = 0; k < 4; k++) g.lineTo(x + cos(a + k * 1.6) * r * rnd(.7, 1.1), y + sin(a + k * 1.6) * r * rnd(.6, 1)); g.fill(); } }) },
  sky: { tex: potPaint('#8fd0f7', '#ffffff', (g, w) => { g.fillStyle = '#fff'; for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x = (i + (r % 2) / 2) * w / 7 + 40, y = 116 + r * 68; for (const [a, b, q] of [[-24, 4, 13], [-6, -5, 19], [16, 0, 15], [30, 6, 9]]) dot(g, x + a, y + b, q); g.fillRect(x - 26, y + 4, 58, 12); } }) },
  leo: { tex: potPaint('#eebc72', '#3a2a22', (g, w) => { for (let r = 0; r < 5; r++) for (let i = 0; i < 17; i++) { const x = (i + (r % 2) / 2) * w / 17 + 14 + rnd(-6, 6), y = 98 + r * 45 + rnd(-6, 6); g.fillStyle = '#c9843e'; dot(g, x, y, 10); g.strokeStyle = '#3a2a22'; g.lineWidth = 7; g.lineCap = 'round'; const a = rnd(0, 6); g.beginPath(); g.arc(x, y, 13, a, a + 2); g.stroke(); g.beginPath(); g.arc(x, y, 13, a + 2.9, a + 5); g.stroke(); } }) },
  frost: { tex: potPaint('#4a7fc4', '#eaf4ff', (g, w) => { g.strokeStyle = '#fff'; g.lineCap = 'round'; for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const x = (i + (r % 2) / 2) * w / 12 + 20, y = 110 + r * 70, R = 17 + (i + r) % 2 * 7; g.lineWidth = 4; for (let k = 0; k < 6; k++) { const a = k * PI / 3, X = x + cos(a) * R, Y = y + sin(a) * R; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); for (const q of [-.6, .6]) { g.moveTo(x + cos(a) * R * .6, y + sin(a) * R * .6); g.lineTo(x + cos(a) * R * .6 + cos(a + q) * 8, y + sin(a) * R * .6 + sin(a + q) * 8); } g.stroke(); } } }) },
  dusk: { tex: potPaint('#ff9a62', '#5b3f86', (g, w, h) => { const l = g.createLinearGradient(0, 70, 0, h); l.addColorStop(0, '#6a4a9c'); l.addColorStop(.5, '#f0708a'); l.addColorStop(1, '#ffc46b'); g.fillStyle = l; g.fillRect(0, 70, w, h); g.fillStyle = '#ffe9a8'; for (let i = 0; i < 5; i++) dot(g, (i + .5) * w / 5, 236, 26); g.fillStyle = '#4a2f66'; for (let i = 0; i < 20; i++) { g.beginPath(); g.moveTo((i - .3) * w / 20, h); g.lineTo((i + .5) * w / 20, 262 - i % 3 * 12); g.lineTo((i + 1.3) * w / 20, h); g.fill(); } }) },
};
const wallPaint = draw => () => { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e9e9e9'; g.fillRect(0, 0, w, h); draw(g, w, h); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.1, 1.1); return t; };
const WALLTEX = {
  wflowers: wallPaint(g => { for (const [x, y, c] of [[64, 64, '#ffd3dc'], [192, 192, '#fff']]) { g.fillStyle = c; for (let i = 0; i < 6; i++) dot(g, x + cos(i * PI / 3) * 22, y + sin(i * PI / 3) * 22, 14); g.fillStyle = '#ffcf5a'; dot(g, x, y, 12); } }),
  wstripes: wallPaint((g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, h); g.fillRect(128, 0, 64, h); }),
  wleaves: wallPaint(g => { g.fillStyle = '#9fcfa2'; leafDraw(g, 64, 70, 40, .6); leafDraw(g, 192, 198, 40, -.6); g.fillStyle = '#fff'; leafDraw(g, 192, 66, 24, -.5); leafDraw(g, 64, 194, 24, .5); }),
  wdots: wallPaint(g => { g.fillStyle = '#fff'; for (const [x, y] of [[32, 32], [160, 32], [96, 96], [224, 96], [32, 160], [160, 160], [96, 224], [224, 224]]) dot(g, x, y, 14); }),
  whearts: wallPaint(g => { g.fillStyle = '#ffb9c8'; heart2(g, 64, 64, 26); heart2(g, 192, 192, 26); g.fillStyle = '#fff'; heart2(g, 192, 64, 15); heart2(g, 64, 192, 15); }),
  wcheck: wallPaint((g, w, h) => { g.fillStyle = 'rgba(255,255,255,.6)'; for (const q of [0, 128]) { g.fillRect(q, 0, 64, h); g.fillRect(0, q, w, 64); } }),
  wbrick: wallPaint((g, w) => { g.fillStyle = '#f7f3ee'; g.fillRect(0, 0, w, w); for (let j = 0; j < 4; j++) for (let i = -1; i < 2; i++) { g.fillStyle = ['#e3b9a4', '#d9a992', '#e8c4b1'][(i + j + 3) % 3]; const x = i * 128 + j % 2 * 64; g.beginPath(); g.roundRect(x + 4, j * 64 + 4, 120, 56, 6); g.fill(); if (x + 124 > w) { g.beginPath(); g.roundRect(x + 4 - w, j * 64 + 4, 120, 56, 6); g.fill(); } } }),
  wplank: wallPaint((g, w, h) => { for (let i = 0; i < 4; i++) { g.fillStyle = ['#f4efe7', '#e9e2d6', '#f0eadf', '#e5ddd0'][i]; g.fillRect(i * 64, 0, 64, h); g.fillStyle = 'rgba(90,60,40,.28)'; g.fillRect(i * 64, 0, 4, h); g.strokeStyle = 'rgba(120,85,55,.13)'; g.lineWidth = 3; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(i * 64 + 16 + k * 16, 0); g.lineTo(i * 64 + 16 + k * 16, h); g.stroke(); } } }),
  wcloud: wallPaint(g => { g.fillStyle = '#fff'; for (const [x, y, s] of [[70, 72, 1], [190, 196, 1.15]]) { for (const [a, b, r] of [[-30, 6, 15], [-8, -5, 22], [18, 0, 18], [36, 8, 11]]) dot(g, x + a * s, y + b * s, r * s); g.fillRect(x - 30 * s, y + 6 * s, 66 * s, 15 * s); } }),
  wwave: wallPaint((g, w) => { g.lineWidth = 13; g.strokeStyle = '#fff'; for (let j = 0; j < 4; j++) { g.beginPath(); for (let x = -8; x <= w + 8; x += 4) g.lineTo(x, 32 + j * 64 + sin(x / w * PI * 4) * 14); g.stroke(); } }),
  wpaw: wallPaint(g => { for (const [x, y, c] of [[64, 70, '#fff'], [192, 198, '#f7c9a8']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + 10, 21, 17, 0, 0, 7); g.fill(); for (const [a, b] of [[-26, -8], [-10, -23], [10, -23], [26, -8]]) dot(g, x + a, y + b, 9); } }),
  wrain: wallPaint((g, w) => ['#ffb3b3', '#ffd9a3', '#fff1a6', '#b9e8bd', '#b3d9fb', '#d6c4f7'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w / 6, 0, w / 6 + 1, w); })),
  wlemon: wallPaint(g => { for (const [x, y, r] of [[68, 68, .5], [190, 194, -.6]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#ffd83f'; g.beginPath(); g.ellipse(0, 0, 36, 25, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(36, 0, 9, 7, 0, 0, 7); g.fill(); g.fillStyle = '#6fbf73'; g.beginPath(); g.ellipse(-40, -14, 18, 8, .6, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#fff'; dot(g, 192, 64, 9); dot(g, 64, 192, 9); }),
  whex: wallPaint((g, w) => { g.strokeStyle = '#fff'; g.lineWidth = 9; const a = w / 4; for (let j = -1; j < 4; j++) for (let i = -1; i < 3; i++) { const x = i * 128 + (j & 1) * 64 + 64, y = j * 85.333 + 42.667; g.beginPath(); for (let k = 0; k <= 6; k++) g.lineTo(x + sin(k * PI / 3) * 64, y + cos(k * PI / 3) * 56.9); g.stroke(); } }),
  wmoon: wallPaint(g => { g.fillStyle = '#fff3b8'; for (const [x, y] of [[64, 64], [192, 192]]) { g.beginPath(); g.arc(x, y, 30, .9, 5.4); g.quadraticCurveTo(x - 14, y, x + cos(.9) * 30, y + sin(.9) * 30); g.fill(); } g.fillStyle = '#fff'; star5(g, 192, 64, 14); star5(g, 64, 192, 14); star5(g, 128, 128, 8); star5(g, 250, 120, 6); }),
  wstars: wallPaint(g => { g.fillStyle = '#ffe58f'; star5(g, 64, 64, 30); star5(g, 192, 192, 30); g.fillStyle = '#fff'; star5(g, 192, 64, 15); star5(g, 64, 192, 15); }),
};
const zTex = (ch = 'z') => canvasTex(128, 128, g => { g.fillStyle = '#fff'; g.font = '900 104px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 58); });

/* ---------- გეომეტრია ---------- */
function leafGeo(len, wid, bend, cup, pointy = .8, sx = 8, sy = 14) {
  const g = new THREE.PlaneGeometry(1, 1, sx, sy), p = g.attributes.position;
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

export function createScene(canvas, { onEdge, calm = false } = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  R.setPixelRatio(min(devicePixelRatio || 1, 2));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  R.toneMapping = THREE.NeutralToneMapping;
  const amp = calm ? 0 : 1;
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

  const room = new THREE.Group(); S.add(room);
  /* ოთახი */
  const wallM = std('#fff', { roughness: .95 }), woodM = std('#fff', { map: woodTex(), roughness: .55 }), frameM = std('#ffffff', { roughness: .45 });
  /* ფანჯარა: ფორმა, ჩარჩო და ფარდა იცვლება */
  const win = new THREE.Group(), drape = new THREE.Group(); room.add(win, drape); let hangLights = null; const candy = () => { const t = canvasTex(128, 128, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.strokeStyle = '#ee4058'; g.lineWidth = 23; for (let i = -2; i < 4; i++) { g.beginPath(); g.moveTo(i * 64 - 20, w + 20); g.lineTo(i * 64 + w + 20, -20); g.stroke(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.5, 1.5); return t; }; let candyT;
  let winW = 2.55, winT = 5.3;
  function useWin(id) {
    win.traverse(o => o.geometry?.dispose()); win.clear(); const q = OUTLINE[id] || OUTLINE.arch, P = q.pts();
    const w = new THREE.Shape([[-30, -25], [30, -25], [30, 30], [-30, 30]].map(p => new THREE.Vector2(...p))); w.holes.push(new THREE.Path(P)); mesh(new THREE.ShapeGeometry(w), wallM, win, 0, 0, -2).castShadow = false;
    const r = new THREE.Shape(grow(P, .19)); r.holes.push(new THREE.Path(grow(P, -.02))); const rg = new THREE.ExtrudeGeometry(r, { depth: .32, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }); mesh(rg, frameM, win, 0, 0, -2.12);
    if (q.sill) mesh(new THREE.BoxGeometry(q.sill * 2 + .8, .16, .7), frameM, win, 0, .24, -1.8);
    if (q.bars) { const top = Math.max(...P.map(p => p.y)); mesh(new THREE.BoxGeometry(.1, top - .3, .1), frameM, win, 0, (top + .3) / 2, -2); if (q.bars === 'cross') mesh(new THREE.BoxGeometry(4.6, .1, .1), frameM, win, 0, 3.05, -2); }
    winW = Math.max(...P.map(p => Math.abs(p.x))) + .25; winT = Math.max(...P.map(p => p.y)) + .25; hangLights?.(P);
  }
  function useFrame(id) { const f = FRAMES3[id] || FRAMES3['']; frameM.map = f.candy ? candyT ||= candy() : null; frameM.roughness = f.rough ?? .45; frameM.metalness = f.metal || 0; frameM.needsUpdate = true; frameC.set(f.color); }
  const frameC = C('#ffffff');
  const cgeo = [], ctex = {}; function useCurtain(id, into = drape) {
    into.clear(); const c = CURTAIN[id]; if (!c) return; const m = std(c[0], { roughness: .9, side: THREE.DoubleSide });
    if (c[1]) { m.color.set('#fff'); m.map = ctex[id] ||= (() => { const t = canvasTex(128, 128, g => { g.fillStyle = c[0]; g.fillRect(0, 0, 128, 128); g.fillStyle = c[1] === 'dots' ? '#fff' : '#ffe27a'; for (const [x, y] of [[32, 32], [96, 96]]) c[1] === 'dots' ? dot(g, x, y, 13) : star5(g, x, y, 17); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.5, 9); return t; })(); }
    for (const [i, s] of [[0, -1], [1, 1]]) { mesh(cgeo[i] ||= curtainGeo(s), m, into, 0, 0, -1.42); const b = mesh(sph, std('#ffc94f', { roughness: .3, metalness: .5 }), into, s * 2.66, 1.92, -1.3); b.scale.set(.36, .06, .13); }
    const rod = mesh(new THREE.CylinderGeometry(.055, .055, 6.4, 12), std('#8c5a36', { roughness: .5 }), into, 0, 5.52, -1.42); rod.rotation.z = PI / 2; for (const s of [-1, 1]) mesh(sph, rod.material, into, s * 3.2, 5.52, -1.42).scale.setScalar(.12);
  }
  woodM.map.wrapS = woodM.map.wrapT = THREE.RepeatWrapping; woodM.map.repeat.set(5, 1);
  const desk = new THREE.Group(); S.add(desk); mesh(new THREE.BoxGeometry(50, .3, 5), woodM, desk, 0, -.15, .3);
  const frontM = std('#fff', { roughness: .8 }); mesh(new THREE.BoxGeometry(49.6, 24, 4.6), frontM, desk, 0, -12.3, .2);

  /* ფანჯრის გარეთ */
  const out = new THREE.Group(); room.add(out);
  const skyU = { a: { value: C('#fff') }, b: { value: C('#fff') } };
  mesh(new THREE.PlaneGeometry(40, 22), new THREE.ShaderMaterial({ uniforms: skyU, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b;varying vec2 v;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.36,.66,v.y)),1.);\n#include <colorspace_fragment>\n}' }), out, 0, 3, -14, false);
  const hillM = std('#fff', { roughness: 1 }), hillM2 = std('#fff', { roughness: 1 });
  mesh(sph, hillM2, out, -3.4, -3.6, -11.5, false).scale.set(6, 4.6, 1.5); mesh(sph, hillM, out, 3.2, -4.2, -10, false).scale.set(6, 4.7, 1.5);
  const shelfG = new THREE.Group(); S.add(shelfG); { mesh(new THREE.BoxGeometry(12, .2, 2.5), woodM, shelfG, 0, -.1, 0); const rp = std('#e9d5ad', { roughness: .9 }); for (const x of [-1, 1]) for (const z of [-.9, .9]) { const r = mesh(new THREE.CylinderGeometry(.035, .035, 12, 8), rp, shelfG, x, 5.8, z); r.name = 'rope'; r.userData.x = x; } } shelfG.visible = false;
  const treeM = std('#fff', { roughness: 1 });
  for (const [x, y, z, s] of [[1.2, .1, -9, .55], [2.1, .35, -9.2, .75], [-2.3, .55, -10.5, .6]]) for (let i = 0; i < 3; i++) mesh(new THREE.ConeGeometry((.62 - i * .14) * s, .8 * s, 12), treeM, out, x, y + i * .42 * s, z, false);
  const sun = new THREE.Group(); out.add(sun); mesh(sph, new THREE.MeshBasicMaterial({ color: '#ffd45e', toneMapped: false }), sun, 0, 0, 0, false).scale.setScalar(.62); const sunGlow = sprite(glow, '#ffcf70', 4.2, sun); sunGlow.material.opacity = .65;
  const moon = new THREE.Group(); out.add(moon); const moonM = new THREE.MeshBasicMaterial({ color: '#fff0c2', toneMapped: false }); mesh(sph, moonM, moon, 0, 0, 0, false).scale.setScalar(.52);
  for (const [x, y, r] of [[-.16, .12, .12], [.14, -.1, .16], [.16, .24, .08]]) mesh(sph, new THREE.MeshBasicMaterial({ color: '#e6d39c', toneMapped: false }), moon, x, y, .45, false).scale.set(r, r, .04); sprite(glow, '#aebfff', 3.4, moon).material.opacity = .5;
  const cloudM = std('#fff', { roughness: 1, transparent: true }), clouds = [];
  for (const [x, y, z, s] of [[-1.4, 4.6, -8, .8], [2.2, 3.7, -9, 1], [-3.6, 3.2, -10, 1.1]]) { const g = new THREE.Group(); for (const [a, b, r] of [[-.7, 0, .42], [-.2, .2, .58], [.42, .1, .48], [.85, -.04, .32]]) mesh(sph, cloudM, g, a, b, 0, false).scale.set(r, r * .85, r * .7); g.position.set(x, y, z); g.scale.setScalar(s); g.userData.x = x; clouds.push(g); out.add(g); }
  const pts = (n, spread, size, op) => { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(spread(), i * 3); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: glow, color: '#fff', size, transparent: true, opacity: op, depthWrite: false })); p.frustumCulled = false; out.add(p); return p; };
  const stars = [pts(45, () => [rnd(-5, 5), rnd(1.6, 8), -13], .26, 1), pts(45, () => [rnd(-5, 5), rnd(1.6, 8), -13], .2, 1)];
  // სანტა ხანდახან შორს გადაფრინდება
  const santa = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.0625), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); santa.visible = false; out.add(santa);
  const ride = { wait: 7, t: -1, dir: 1, y: 3 };
  function fly2(dt, n) {
    if (!st.festive || !amp || gloomy) { santa.visible = false; ride.t = -1; ride.wait = max(ride.wait, 5); return; }
    if (ride.t < 0) { if ((ride.wait -= dt) > 0) return; if (!santa.material.map) { santa.material.map = santaTex(); santa.material.needsUpdate = true; } ride.t = 0; ride.dir *= -1; ride.y = rnd(2.7, 3.3); santa.visible = true; }
    ride.t += dt; const q = ride.t / 13, d = ride.dir, X = 5.6; if (q >= 1) { santa.visible = false; ride.t = -1; ride.wait = rnd(30, 60); return; }
    santa.position.set(d * X * (q * 2 - 1), ride.y + sin(q * PI) * .75 + sin(ride.t * 2.2) * .05, -10.6); santa.scale.x = d; santa.rotation.z = d * (cos(q * PI) * .16 + sin(ride.t * 2.2) * .02);
    const f = Math.floor(ride.t * 13) % FRAMES, m = santa.material; m.map.offset.set(f % 2 / 2, 1 - (Math.floor(f / 2) + 1) / (FRAMES / 2)); m.color.set(n ? '#b9c4ee' : '#ffffff');
  }
  const snow = pts(190, () => [rnd(-4.6, 4.6), rnd(0, 6), rnd(-7, -3)], .15, .95);

  /* ახალი წლის ნათურები */
  const lights = new THREE.Group(); room.add(lights); const bulbM = ['#ff4d4d', '#ffc928', '#3fd07f', '#4aa3ff'].map(c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1, roughness: .3 }));
  // შუქი ნათურების ირგვლივ: ფერადი რკალი და თეთრი გული
  const haloG = new THREE.PlaneGeometry(1, 1), haloM = ['#ff3b3b', '#ffb81c', '#2fe07a', '#3d9bff'].map(c => new THREE.MeshBasicMaterial({ map: glow, color: c, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })), coreM = haloM.map(() => new THREE.MeshBasicMaterial({ map: glow, color: '#fff3d8', transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })), spots = [[], [], [], []];
  const wireM = std('#2b5a40'); hangLights = pts => {
    lights.traverse(o => { if (o.geometry && o.geometry !== smallSph && o.geometry !== haloG) o.geometry.dispose(); o.dispose?.(); }); lights.clear(); spots.forEach(l => { l.length = 0; });
    const P = string(pts, 21).map(p => new THREE.Vector3(p.x, p.y, -1.68)); P.forEach(({ x, y }, i) => { const b = mesh(smallSph, bulbM[i % 4], lights, x, y - .1, -1.62, false); b.scale.set(.085, .118, .085); spots[i % 4].push([x, y - .1]); });
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 110, .014, 6), wireM, lights, 0, 0, 0, false);
    const o = new THREE.Object3D(); spots.forEach((l, c) => [[haloM[c], 1.15, -1.5], [coreM[c], .2, -1.46]].forEach(([m, s, z]) => { const I = new THREE.InstancedMesh(haloG, m, l.length); l.forEach(([x, y], i) => { o.position.set(x, y, z); o.scale.setScalar(s); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); I.renderOrder = 1; lights.add(I); }));
  }; useWin('arch');

  const PT = paints({ canvasTex, leafTex, dot }), geos = {};
  const prof = [[0, 0], [.58, 0], [.66, .04], [.7, .12], [.92, 1.12], [1.02, 1.14], [1.07, 1.2], [1.08, 1.42], [1.04, 1.5], [.96, 1.5], [.92, 1.44], [.9, 1.3]].map(p => new THREE.Vector2(...p));
  const potG = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(70), 56);
  { const p = potG.attributes.position, uv = potG.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, clamp(p.getY(i) / 1.5)); }
  /* ქოთნის ფორმები: გეომეტრია, სახის ადგილი [y, z, დახრა, სიმრუდე], მიწის გეომეტრია */
  const turn = (pts, map) => { const g = new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p => new THREE.Vector2(...p))).getPoints(70), 72); if (map) warp(g, map); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, clamp(p.getY(i) / 1.5)); g.computeVertexNormals(); if (!map || true) { const n = g.attributes.normal, m = 71; for (let j = 0; j < m; j++) { const e = 72 * m + j, x = n.getX(j) + n.getX(e), y = n.getY(j) + n.getY(e), z = n.getZ(j) + n.getZ(e), l = Math.hypot(x, y, z) || 1; n.setXYZ(j, x / l, y / l, z / l); n.setXYZ(e, x / l, y / l, z / l); } } return g; };
  const warp = (g, map) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), k = map(Math.atan2(x, z)); p.setX(i, x * k); p.setZ(i, z * k); } return g; };
  const sq = a => 1 / Math.pow(Math.pow(Math.abs(cos(a)), 7) + Math.pow(Math.abs(sin(a)), 7), 1 / 7), hx = a => { const u = ((a + PI / 6) % (PI / 3) + PI / 3) % (PI / 3) - PI / 6; return .93 / cos(u); };
  const lip = (r, w = .06) => [[r + w * .6, 1.2], [r + w, 1.42], [r + w * .5, 1.5], [r - .06, 1.5], [r - .1, 1.44], [r - .12, 1.3]];
  const SHAPES = {
    classic: () => ({ g: potG, face: [.64, .835, .2, .82] }),
    round: () => ({ g: turn([[0, 0], [.45, 0], [.62, .03], [.98, .32], [1.13, .72], [1.04, 1.1], [.95, 1.25], [1.0, 1.4], [1.0, 1.5], [.92, 1.5], [.88, 1.42], [.86, 1.3]]), face: [.7, 1.13, 0, 1.12], soil: .9 }),
    square: () => ({ g: turn([[0, 0], [.7, 0], [.78, .03], [.8, .12], [.9, 1.08], [.92, 1.16], [.98, 1.2], [1.0, 1.42], [.97, 1.5], [.88, 1.5], [.85, 1.42], [.84, 1.3]], sq), face: [.62, .86, .1, 30], soil: .86, map: sq }),
    cup: () => ({ g: turn([[0, 0], [.72, 0], [.84, .04], [.9, .16], [.94, .6], [.96, 1.1], [.97, 1.4], [.96, 1.5], [.9, 1.5], [.88, 1.42], [.87, 1.3]]), face: [.72, .945, .03, .94], soil: .89, add: (m, g) => { const h = mesh(new THREE.TorusGeometry(.33, .09, 14, 36), m, g, 1.12, .78, 0); h.scale.y = 1.12; } }),
    tall: () => ({ g: turn([[0, 0], [.56, 0], [.64, .03], [.67, .12], [.75, 1.1], [.76, 1.18], [.81, 1.22], [.83, 1.42], [.81, 1.5], [.74, 1.5], [.71, 1.42], [.7, 1.3]]), face: [.68, .7, .08, .7], soil: .72 }),
    hex: () => ({ g: turn([[0, 0], [.62, 0], [.72, .03], [.76, .12], [.98, 1.06], [1.02, 1.14], [1.08, 1.2], [1.1, 1.42], [1.06, 1.5], [.97, 1.5], [.94, 1.42], [.92, 1.3]], hx), face: [.62, .84, .22, 6], soil: .93, map: hx }),
    qvevri: () => ({ g: turn([[0, 0], [.28, 0], [.42, .05], [.8, .42], [1.07, .85], [1.08, 1.05], [.95, 1.24], [.94, 1.32], [1.04, 1.4], [1.03, 1.5], [.92, 1.5], [.88, 1.42], [.86, 1.3]]), face: [.83, 1.075, .12, 1.06], soil: .9 }),
    legs: () => ({ g: turn([[0, .4], [.4, .4], [.68, .44], [.93, .66], [1.0, .95], [1.0, 1.2], [1.01, 1.42], [.98, 1.5], [.91, 1.5], [.88, 1.42], [.87, 1.3]]), face: [.93, 1.01, .03, 1.0], soil: .9, add: (m, g) => { const w = std('#c08a55', { roughness: .6 }); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, l = mesh(new THREE.CylinderGeometry(.085, .05, .62, 14), w, g, sin(a) * .68, .29, cos(a) * .68); l.rotation.set(cos(a) * -.16, 0, sin(a) * .16); } } }),
  }, shp = {}, shapeOf = k => shp[k] ||= SHAPES[SHAPES[k] ? k : 'classic'](), soils = {};
  const soilGeo = k => { const s = shapeOf(k); return s.map ? soils[k] ||= warp(sph.clone(), s.map) : sph; };
  const texs = {}, tex = (T, id) => texs[id] ||= T[id].tex ? T[id].tex() : T[id]();
  function paintPot(m, id) { // ფერი (#…) ან მაღაზიის ქოთანი
    const d = POTTEX[id]; m.map = d?.tex ? tex(POTTEX, id) : null; m.roughness = d?.rough ?? .38; m.metalness = d?.metal ?? 0; m.emissiveMap = d?.glow ? m.map : null; m.emissive.set(d?.glow ? '#ffffff' : '#000000'); m.emissiveIntensity = d?.glow || 0; m.needsUpdate = true;
    return d ? d.color || '#ffffff' : id;
  }
  let FR = .82; const drop = x => FR - sqrt(max(.01, FR * FR - x * x));
  const inkM = std('#2a1c1a', { roughness: .22 }), whiteM = new THREE.MeshBasicMaterial({ color: '#fff' }), blushM = new THREE.MeshBasicMaterial({ color: '#ff8f8f', transparent: true, opacity: .55, depthWrite: false }), tongueM = std('#ff7d7d', { roughness: .5 });
  const at = (o, x, y, z = 0) => { o.position.set(x, y, -drop(x) + z); o.rotation.y = asin(x / FR); return o; };
  const curve = (pts, r = .03) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, -drop(x) + .02))), 20, r, 8), inkM, null, 0, 0, 0, false);
  const arc = (cx, cy, w, h) => curve([[cx - w, cy], [cx - w * .55, cy + h * .75], [cx, cy + h], [cx + w * .55, cy + h * .75], [cx + w, cy]]);
  
  /* ფოთლის ტექსტურები სახეობების მიხედვით: [ფოთოლი, მეორე ფოთოლი, ყვავილი] */
  const petTex = (a, b, c) => canvasTex(64, 64, (g, w, h) => { const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, a); l.addColorStop(.5, b); l.addColorStop(1, c); g.fillStyle = l; g.fillRect(0, 0, w, h); });
  const swordTex = (a, b, edge) => canvasTex(128, 512, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 26) { g.strokeStyle = b; g.lineWidth = rnd(5, 13); g.beginPath(); g.moveTo(0, y + rnd(-6, 6)); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + rnd(-9, 9)); g.stroke(); } g.fillStyle = edge; g.fillRect(0, 0, 17, h); g.fillRect(w - 17, 0, 17, h); });
  const aloeTex = (a, b) => canvasTex(128, 256, (g, w, h) => { const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, b); l.addColorStop(1, a); g.fillStyle = l; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(rnd(8, w - 8), rnd(0, h), 2.5, 6, 0, 0, 7); g.fill(); } });
  const KT = {
    leafy: () => [leafTex('#1f7f48', '#3fb767', '#8fdc95'), leafTex('#2f9a55', '#6fd07a', '#c4f2b4'), petTex('#ff7fa6', '#ffc2d3', '#fff0f4')],
    snake: () => [swordTex('#2f8f57', '#1c5f3c', '#e8dc7a'), swordTex('#3da867', '#237247', '#f2e78c'), KTEX('leafy')[2]],
    aloe: () => [aloeTex('#4fb58d', '#a5e0bd'), aloeTex('#6cc9a0', '#c1edd0'), KTEX('leafy')[2]],
    orchid: () => [leafTex('#1f7a48', '#3da863', '#6fc98a'), leafTex('#2a8d53', '#55bb74', '#8fdc9f'), petTex('#c02f93', '#ee8fd2', '#fff2fb')],
    rose: () => [leafTex('#1c6b40', '#2f9455', '#74c58b'), leafTex('#247a49', '#3fa964', '#8bd49d'), petTex('#a80f2f', '#e02a4b', '#ff6f84')],
    tulip: () => [leafTex('#2c8f5c', '#5dbb7c', '#9adbb0'), leafTex('#3a9d68', '#74c98e', '#b0e6c0'), petTex('#ffc93f', '#ff6a3d', '#f0353f')],
  }, ktex = {}, KTEX = k => ktex[k] ||= LOOK[k] ? LOOK[k][0](PT) : KT[KT[k] ? k : 'leafy']();
  /* სკინები: ფოთლების, ღეროსა და კაქტუსის ფერი */
  const starLeaf = (a, b, c) => canvasTex(256, 256, (g, w, h) => { const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, a); l.addColorStop(.5, b); l.addColorStop(1, c); g.fillStyle = l; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, 14); g.stroke(); g.lineWidth = 2.5; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const y = h * (.9 - i * .14); g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 + s * 50, y - 18, w / 2 + s * 112, y - 62); g.stroke(); } g.fillStyle = '#fff'; for (let i = 0; i < 46; i++) i % 5 ? dot(g, rnd(0, w), rnd(0, h), rnd(1, 3)) : star5(g, rnd(20, w - 20), rnd(10, h - 10), rnd(6, 11)); });
  const SKIN = {
    sakura: { a: () => leafTex('#dc4f86', '#ff9dc0', '#ffd9e6'), b: () => leafTex('#f27fa9', '#ffc4d8', '#ffffff'), petal: '#ffc0da', cact: '#f58bb2', stem: '#a8607a', glow: .16 },
    golden: { a: () => leafTex('#d18c0c', '#ffd75a', '#fff6c8'), b: () => leafTex('#e8a823', '#ffe88f', '#ffffff'), petal: '#ffdb70', cact: '#f5b930', stem: '#c98f1d', metal: .35, rough: .26, glow: .3 },
    galaxy: { a: () => starLeaf('#3a1b9c', '#5b45f0', '#2fc8f5'), b: () => starLeaf('#7a1fb0', '#d048e8', '#ff8fd0'), petal: '#c9a6ff', cact: '#7657f0', stem: '#6a4fe0', rough: .3, glow: .55, hue: 1 },
  };
  const skinTex = {};
  const blobG = new THREE.PlaneGeometry(3.6, 3), ringG = new THREE.RingGeometry(.86, 1.02, 48), markM = new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: .9, depthWrite: false });
  const globalSel = () => st.sel;

  const inv = new THREE.Matrix4(), mj = new THREE.Matrix4(), ml = new THREE.Matrix4(), stemG = new THREE.CylinderGeometry(.92, 1, 1.05, 9); stemG.translate(0, .5, 0);
  const bq = new THREE.Group(), bo = new THREE.Object3D(); bq.add(bo);
  /* ერთი მცენარე თავისი ქოთნით, სახით და მოძრაობით */
  function makePot() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const potM = new THREE.MeshPhysicalMaterial({ color: "#ee7b48", roughness: .38, clearcoat: .5, clearcoatRoughness: .3 });
  const shell = new THREE.Group(); body.add(shell);
  const soilM = std('#4a2c1d', { roughness: 1 }); const soil = mesh(sph, soilM, body, 0, 1.3, 0); soil.scale.set(.93, .14, .93);
  for (let i = 0; i < 16; i++) { const a = rnd(0, 7), r = rnd(.35, .82), s = rnd(.03, .07); mesh(smallSph, soilM, body, cos(a) * r, 1.41 - r * r * .06, sin(a) * r, false).scale.set(s, s * .7, s); }
  let face, FACES = {}, eyes = [], blinkers = [], shapeId = '';
  function shape(id) { // ფორმის შეცვლისას სახეც თავიდან ეწყობა, რომ ზედაპირს მოერგოს
    shapeId = id; const q = shapeOf(id), [y, z, rx, fr] = q.face; shell.clear(); mesh(q.g, potM, shell); q.add?.(potM, shell);
    soil.geometry = soilGeo(id); const w = q.soil || .93; soil.scale.set(w, .14, w);
    if (face) body.remove(face); face = new THREE.Group(); face.position.set(0, y, z); face.rotation.x = rx; body.add(face); eyes = []; blinkers = []; FR = fr;
  const eye = (g, x, y, r, white) => { const e = new THREE.Group(); at(e, x, y); if (white) mesh(sph, std('#fff', { roughness: .25 }), e, 0, 0, 0, false).scale.set(r * 1.55, r * 1.55, .05); const p = new THREE.Group(); e.add(p); mesh(sph, inkM, p, 0, 0, white ? .04 : 0, false).scale.set(r, r * 1.12, .06); mesh(sph, whiteM, p, r * .32, r * .42, .055 + (white ? .04 : 0), false).scale.set(r * .3, r * .3, .02); mesh(sph, whiteM, p, -r * .3, -r * .35, .055 + (white ? .04 : 0), false).scale.set(r * .14, r * .14, .015); eyes.push(p); blinkers.push(e); g.add(e); };
  const mk = f => { const g = new THREE.Group(); f(g); g.visible = false; face.add(g); return g; };
  FACES = {
    ok: mk(g => { eye(g, -.29, .06, .088); eye(g, .29, .06, .088); g.add(arc(0, -.09, .12, -.09)); }),
    happy: mk(g => { g.add(arc(-.29, .02, .1, .11), arc(.29, .02, .1, .11)); g.add(arc(0, -.08, .17, -.13)); }),
    thirsty: mk(g => { eye(g, -.29, .03, .08); eye(g, .29, .03, .08); g.add(arc(0, -.22, .13, .09), curve([[-.4, .16], [-.3, .22], [-.2, .25]], .024), curve([[.4, .16], [.3, .22], [.2, .25]], .024)); }),
    wet: mk(g => { eye(g, -.29, .06, .07, 1); eye(g, .29, .06, .07, 1); g.add(curve([[-.17, -.17], [-.1, -.12], [-.03, -.18], [.04, -.12], [.11, -.18], [.17, -.13]])); }),
    sleep: mk(g => { g.add(arc(-.29, .06, .1, -.07), arc(.29, .06, .1, -.07)); mesh(sph, inkM, g, 0, -.13, .02, false).scale.set(.045, .055, .03); }),
  };
  }
  const sweat = mesh(sph, std('#8fdcff', { roughness: .1, transparent: true, opacity: .9 }), body, .72, .98, .72, false); sweat.scale.set(.05, .075, .05);
  const stemM = std('#3c8f4e'), dryStem = C('#a78b45'), stemC = C('#3c8f4e');
  const lm = () => { const m = std('#fff', { map: KTEX('leafy')[0], side: THREE.DoubleSide, roughness: .48 }); m.userData.base = C('#ffffff'); return m; };
  const leafA = lm(), leafB = lm(), petalM = lm(), blades = [];
  const cactM = std('#49b06a', { roughness: .65 }); cactM.userData.base = C('#49b06a');
  const chains = [], solids = [];
  /* ფოთლები და ღეროები ერთ ნახაზში იკრიბება: batch: [სახსარი, გეომეტრია, მასალა, მატრიცები] */
  let batch = [];
  const bake = g => { const by = new Map(), list = g.userData.batch = []; for (const [par, geo, m, mats] of batch) { const key = geo.uuid + m.uuid; if (!by.has(key)) by.set(key, { geo, m, n: 0, parts: [] }); const b = by.get(key); b.parts.push([par, mats]); b.n += mats.length; }
    for (const { geo, m, n, parts } of by.values()) { const I = new THREE.InstancedMesh(geo, m, n); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; g.add(I); list.push([I, parts]); } batch = []; };
  const settle = g => { g.updateWorldMatrix(true, true); inv.copy(g.matrixWorld).invert(); for (const [I, parts] of g.userData.batch) { let i = 0; const a = I.instanceMatrix.array; for (const [par, mats] of parts) { mj.multiplyMatrices(inv, par.matrixWorld); for (const m of mats) ml.multiplyMatrices(mj, m).toArray(a, 16 * i++); } I.instanceMatrix.needsUpdate = true; } };
  function chain(parent, { n = 6, len = 1.2, r = .045, yaw = 0, tilt = .1, bend = .06, droop = .2, phase = 0, mat = null }) {
    const base = new THREE.Group(); base.rotation.y = yaw; parent.add(base); let cur = base; const J = [], seg = len / n;
    for (let i = 0; i < n; i++) { const j = new THREE.Group(); if (i) j.position.y = seg; cur.add(j); const rr = r * (1 - i / n * .45); batch.push([j, stemG, mat || stemM, [new THREE.Matrix4().makeScale(rr, seg, rr)]]); J.push(j); cur = j; }
    const tip = new THREE.Group(); tip.position.y = seg; cur.add(tip); const c = { J, tip, tilt, bend, droop, phase }; chains.push(c); return c;
  }
  const BUILD = {}, PLANTS = {};
  BUILD.leafy = g => { const big = leafGeo(1.25, 1.12, .55, .16), mid = leafGeo(1.1, .98, .6, .16);
    const spec = [[0, .02, 1.55, 1], [2.2, .1, 1.4, 0], [4.1, .1, 1.42, 1], [1.15, .32, 1.12, 0], [5.15, .32, 1.1, 0], [3.2, .3, 1.2, 1], [.25, .55, .78, 1], [2.9, .55, .8, 0], [1.75, .6, .72, 1], [4.6, .58, .74, 0]];
    spec.forEach(([yaw, tilt, len, b], i) => { const c = chain(g, { len, yaw, tilt, bend: .035, droop: cos(yaw) > .8 ? .07 : .2, phase: i * 1.7 }); c.J[0].position.set(0, 0, .12); const l = mesh(len > 1.2 ? big : mid, b ? leafA : leafB, c.tip); l.rotation.x = .25; l.scale.setScalar(len < .85 ? .82 : 1); c.leaf = l; c.leafDroop = .75; const f = Math.atan2(sin(yaw), cos(yaw)); l.rotation.y = -(f > PI / 2 ? f - PI : f < -PI / 2 ? f + PI : f) * .8; }); }
  BUILD.flower = g => { const pet = leafGeo(.56, .3, -.5, .12, .62), lf = leafGeo(.8, .4, .7, .18), discM = std('#f7b52c', { roughness: .8 }), disc2 = std('#d98a17', { roughness: .9 });
    const bloom = (yaw, len, size, tilt, ph, lv) => { const c = chain(g, { n: 8, len, r: .05, yaw, tilt, bend: .015, droop: .13, phase: ph }); const h = new THREE.Group(); h.scale.setScalar(size); c.tip.add(h); c.head = h; c.headYaw = -yaw;
      for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) { const a = new THREE.Group(); a.rotation.z = (i + k * .5) / 12 * PI * 2; const p = mesh(pet, petalM, a, 0, .17, k * -.05); p.rotation.x = .12 + k * -.12; h.add(a); }
      mesh(sph, discM, h, 0, 0, .05).scale.set(.25, .25, .13); for (let i = 0; i < 26; i++) { const r = .21 * sqrt(i / 26), a = i * 2.4; mesh(smallSph, disc2, h, cos(a) * r, sin(a) * r, .05 + .13 * sqrt(max(0, 1 - r * r / .0625)), false).scale.setScalar(.02); }
      lv.forEach(([j, y]) => { const w = new THREE.Group(); w.rotation.y = y; c.J[j].add(w); const l = mesh(lf, leafB, w); l.rotation.x = .85; (c.side ||= []).push(l); }); };
    bloom(0, 2.05, 1.15, .02, 0, [[1, 1.6], [2, -1.6], [4, 1.2]]); bloom(2.0, 1.35, .72, .3, 2, [[1, 0]]); bloom(-2.0, 1.1, .62, .36, 4, [[1, 0]]); }
  BUILD.cactus = g => { const H = 1.95, RR = .56;
    const cap = (rad, h, ribs) => { const geo = new THREE.CapsuleGeometry(rad, h, 14, 72, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + .075 * cos(a * ribs); p.setX(i, x * k); p.setZ(i, z * k); } geo.computeVertexNormals(); return geo; };
    const b = mesh(cap(RR, H - RR * 1.4, 10), cactM, g, 0, H / 2 + .02, 0); b.name = 'b';
    const spineM = std('#fff6da', { roughness: .5 }), spines = new THREE.InstancedMesh(new THREE.ConeGeometry(.016, .19, 5), spineM, 210), d = new THREE.Object3D(); let n = 0;
    for (let r = 0; r < 10; r++) for (let k = 0; k < 7; k++) for (const w of [-.35, 0, .35]) { const a = r / 10 * PI * 2, y = .2 + k * .25, top = H - RR * .7 + .02, rr = (y > top ? sqrt(max(.02, RR * RR - (y - top) ** 2)) : RR) * 1.07; d.position.set(cos(a) * rr, y, sin(a) * rr); d.lookAt(cos(a + w) * 9, y + (y > top ? 6 : .8), sin(a + w) * 9); d.rotateX(PI / 2); d.updateMatrix(); spines.setMatrixAt(n++, d.matrix); }
    g.add(spines);
    for (const [s, y, up] of [[-1, .72, .62], [1, 1.02, .5]]) { const cr = new THREE.CatmullRomCurve3([[s * .35, y, 0], [s * .8, y, .02], [s * .98, y + .2, .03], [s * .99, y + up, .03]].map(v => new THREE.Vector3(...v))); mesh(new THREE.TubeGeometry(cr, 24, .19, 16), cactM, g); mesh(sph, cactM, g, s * .99, y + up, .03).scale.setScalar(.19); }
    const pet = leafGeo(.34, .2, .7, .1, .7); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { const a = new THREE.Group(); a.position.set(.1, H + .16, .1); a.rotation.set(.12, (i + k / 2) / 9 * PI * 2, 0); const p = mesh(pet, petalM, a); p.rotation.x = k ? .35 : .85; g.add(a); } mesh(sph, std('#ffd34d'), g, .1, H + .2, .1).scale.setScalar(.075); }
  // ფოთოლი-ხმალი: ძირიდან ირხევა და ჭკნობისას იხრება
  const blade = (g, geo, m, yaw, tilt, r, sc, dr) => { const a = new THREE.Group(); a.rotation.y = yaw; a.position.set(sin(yaw) * r, 0, cos(yaw) * r); g.add(a); const l = mesh(geo, m, a); l.scale.set(sc, sc, sc); blades.push({ l, tilt, dr, ph: yaw * 3 }); };
  BUILD.snake = g => { const geo = leafGeo(2.15, .46, .1, .42, .42); [[0, .02, .06, 1], [1.9, .1, .22, .86], [4.2, .1, .22, .9], [.7, .16, .34, .7], [5.5, .16, .34, .74], [3.1, .12, .26, .95], [2.6, .24, .44, .52], [.1, .2, .46, .55], [4.8, .22, .44, .6]].forEach(([y, t, r, s], i) => blade(g, geo, i % 3 ? leafA : leafB, y, t, r, s, .42)); };
  BUILD.aloe = g => { const geo = leafGeo(1.55, .42, -.35, .75, .34); for (let k = 0; k < 3; k++) for (let i = 0; i < [8, 6, 4][k]; i++) blade(g, geo, (i + k) % 2 ? leafA : leafB, i / [8, 6, 4][k] * PI * 2 + k * .5 + .2, [.95, .58, .22][k], [.2, .12, .05][k], [.9, 1, .95][k], [.35, .4, .4][k]); };
  BUILD.orchid = g => { const lf = leafGeo(1.15, .5, .9, .2, .6), pe = leafGeo(.36, .34, .25, .12, .8), lipM = std('#ffcf4a', { roughness: .5 });
    [.5, 1.9, 4.4, 5.8, 3.1].forEach((y, i) => blade(g, lf, i % 2 ? leafA : leafB, y, .75, .12, .95, .5));
    const bloom = (j, yaw, a, sc) => { const h = new THREE.Group(); h.rotation.set(-a, -yaw, 0, 'YXZ'); h.position.set(0, .1, .12); h.scale.setScalar(sc); j.add(h); for (let i = 0; i < 5; i++) { const q = new THREE.Group(); q.rotation.z = i / 5 * PI * 2; const p = mesh(pe, petalM, q, 0, .03, i % 2 ? .03 : 0); p.scale.setScalar(i === 1 || i === 4 ? 1.15 : .95); h.add(q); } mesh(sph, lipM, h, 0, -.05, .08).scale.set(.07, .09, .07); (g.userData.heads ||= []).push(h); };
    for (const [yaw, len, tilt, ph] of [[.9, 2.35, .06, 0], [-1.1, 1.95, .1, 2]]) { const c = chain(g, { n: 9, len, r: .035, yaw, tilt, bend: .085, droop: .09, phase: ph }); for (const k of [4, 5, 6, 7, 8]) bloom(c.J[k], yaw, tilt + .085 * k, .8 - k * .035); } };
  BUILD.rose = g => { const pe = leafGeo(.4, .44, -1.1, .34, .85), lf = leafGeo(.52, .36, .6, .16, .8); const H = [[0, 1.75, .02, 1.1], [1.9, 1.35, .3, .9], [-1.9, 1.25, .32, .9], [.5, .95, .42, .72], [3.3, 1.5, .24, .85]];
    H.forEach(([yaw, len, tilt, sc], i) => { const c = chain(g, { n: 6, len, r: .042, yaw, tilt, bend: .02, droop: .17, phase: i * 1.3 }), h = new THREE.Group(); h.scale.setScalar(sc); h.rotation.x = .3; c.tip.add(h); for (const [n, rx, r, s, o] of [[5, 1.0, .08, 1, 0], [5, .68, .07, .95, .6], [4, .36, .05, .85, .2], [3, .08, .03, .72, .8]]) for (let k = 0; k < n; k++) { const a = new THREE.Group(); a.rotation.y = k / n * PI * 2 + o; const p = mesh(pe, petalM, a, 0, 0, r); p.rotation.x = rx; p.scale.setScalar(s); h.add(a); }
      for (const [j, y] of [[1, 1.4], [2, -1.5], [3, 1.1], [4, -1]]) { const w = new THREE.Group(); w.rotation.y = y; c.J[j].add(w); const l = mesh(lf, j % 2 ? leafA : leafB, w); l.rotation.x = 1; (c.side ||= []).push(l); } }); };
  BUILD.tulip = g => { const pe = leafGeo(.62, .46, -.95, .34, .72), lf = leafGeo(1.35, .36, .5, .4, .5);
    [[0, 1.85, .02, 1.1], [1.6, 1.5, .22, .95], [-1.6, 1.55, .22, .95], [2.7, 1.7, .16, .95], [.5, 1.15, .3, .85]].forEach(([yaw, len, tilt, sc], i) => { const c = chain(g, { n: 6, len, r: .045, yaw, tilt, bend: .02, droop: .2, phase: i * 1.6 }), h = new THREE.Group(); h.scale.setScalar(sc); c.tip.add(h); for (let k = 0; k < 6; k++) { const a = new THREE.Group(); a.rotation.y = k * PI / 3; const p = mesh(pe, petalM, a, 0, 0, k % 2 ? .05 : .03); p.rotation.x = k % 2 ? .52 : .44; h.add(a); } });
    [.7, 2.3, 3.9, 5.3].forEach((y, i) => blade(g, lf, i % 2 ? leafA : leafB, y, .3, .2, .95, .5)); };
  let kit; const plantOf = k => { if (!PLANTS[k]) { const g = PLANTS[k] = new THREE.Group(); if (LOOK[k]) LOOK[k][1](g, kit ||= tools({ mesh, std, leafGeo, chain, blades, solids, A: leafA, B: leafB, P: petalM, stemM, cactM, sph, smallSph, geos, push: (...a) => batch.push(a) })); else BUILD[k](g); bake(g); g.position.y = 1.36; g.visible = false; body.add(g); } return PLANTS[k]; };

  /* ამ მცენარის მდგომარეობა */
  const st = { kind: 'leafy', mood: 'ok', droop: 0 }, cur = { droop: 0, yaw: 0, yawV: 0, yawG: 0, vel: 0, lag: 0, lagV: 0, sq: 0, sqV: 0, hop: 0 }, pos = new THREE.Vector3(), goalP = new THREE.Vector3(), t0 = rnd(0, 9);
  let potGoal = '', potId = '', noteT = 0, act = null, holdDroop = 0, zT = 0, nextIdle = 4 + rnd(0, 4), facePop = 0, fresh = true, fx = null;
  let skin = null, skinId = '';
  function dress(id) {
    [leafA, leafB, petalM].forEach((m, i) => { m.userData.map = KTEX(st.kind)[i]; });
    skinId = id; skin = SKIN[id] || null; const T = skin && (skinTex[id] ||= [skin.a(), skin.b()]);
    [leafA, leafB, petalM, cactM].forEach((m, i) => { if (i < 3) m.map = T && i < 2 ? T[i] : m.userData.map; m.userData.base.set(i === 3 ? skin?.cact || '#49b06a' : i === 2 && skin ? skin.petal : '#ffffff'); m.metalness = skin?.metal || 0; m.roughness = skin?.rough ?? (i === 3 ? .65 : .48); m.emissiveMap = skin?.glow && m.map ? m.map : null; m.emissive.set(skin?.glow ? (i === 3 ? skin.cact : '#ffffff') : '#000000'); m.emissiveIntensity = skin?.glow || 0; m.color.copy(m.userData.base); m.needsUpdate = true; });
    stemC.set(skin?.stem || '#3c8f4e'); stemM.color.copy(stemC);
  }
  const blobM = new THREE.MeshBasicMaterial({ map: glow, color: '#000', transparent: true, opacity: .38, depthWrite: false }), blob = mesh(blobG, blobM, root, 0, .006, .1, false); blob.rotation.x = -PI / 2;
  const mark = mesh(ringG, markM, root, 0, .012, 0, false); mark.rotation.x = -PI / 2;
  const setFace = m => { for (const k in FACES) FACES[k].visible = k === m; facePop = 1; };
  const go = (name, dur) => { if (amp) act = { name, dur, t: 0 }; };
  const self = {
    bare() { for (const c of body.children) if (!Object.values(PLANTS).includes(c)) c.visible = false; for (const c of root.children) if (c !== body) c.visible = false; },
    empty() { for (const k in PLANTS) PLANTS[k].visible = false; mark.visible = blob.visible = false; },
    root, go, at: pos, droop: () => cur.droop, hold() { holdDroop = 1.5; }, pick() { cur.sqV = -5 * (amp || .3); go('hop', .7); }, goal(x, y) { goalP.set(x, y, 0); },
    grab() { cur.yawG = cur.yaw; }, turn(dx) { cur.yawG += dx * .012; }, drop() { if (cur.yaw > PI || cur.yaw < -PI) cur.yaw = Math.atan2(sin(cur.yaw), cos(cur.yaw)); },
    poke() { cur.sqV = -7 * (amp || .3); if (st.mood === 'sleep') return; if (st.mood !== 'thirsty') { emit('heart', 5, pos); go(random() < .5 ? 'hop' : 'wiggle', .8); } },
    set(n, wet) {
      const nk = n.kind !== st.kind || fresh; if (nk) { st.kind = n.kind; plantOf(n.kind); for (const k in PLANTS) PLANTS[k].visible = k === n.kind; if (!fresh) { cur.sqV = 5; emit('star', 6, pos); } }
      const sp = n.shape || 'classic', ns = sp !== shapeId; if (ns) { shape(sp); if (!fresh) { cur.sqV = 6; emit('star', 6, pos); } }
      const pc = n.pot || KINDS[n.kind].pot; if (pc !== potId) { const flat = !POTTEX[pc] && !POTTEX[potId]; potId = pc; potGoal = paintPot(potM, pc); if (fresh || !flat) potM.color.set(potGoal); if (!fresh) cur.sqV = 4; }
      const sk = n.skin || ''; if (sk !== skinId || nk) { const ch = sk !== skinId; dress(sk); if (ch) { if (fx) root.remove(fx); fx = FX[sk] ? FX[sk]() : null; if (fx) root.add(fx); if (!fresh) { cur.sqV = 5; emit('conf', 26, pos); } } }
      if (n.mood !== st.mood || fresh || ns) setFace(n.mood);
      if (n.droop < st.droop && wet) holdDroop = 1.5;
      if (fresh) cur.droop = n.droop; st.mood = n.mood; st.droop = n.droop;
    },
    frame(dt, tt, n, i) {
    const t = tt + t0;
    /* მცენარე */
    if (holdDroop > 0) holdDroop -= dt; else cur.droop += (st.droop - cur.droop) * (first ? 1 : 1 - exp(-dt * 1.7));
    const dr = cur.droop; stemM.color.copy(stemC).lerp(dryStem, dr * .8); for (const m of [leafA, leafB, petalM, cactM]) m.color.copy(m.userData.base).lerp(dry, dr * .85); if (skin?.hue) for (const m of [leafA, leafB, petalM]) m.userData.base.setHSL(t * .05 * (amp || 0) % 1, .75, .84); if (skin?.glow) for (const m of [leafA, leafB, petalM, cactM]) m.emissiveIntensity = skin.glow * (n ? 1.25 : 1) * (1 - dr * .85); if (potM.emissiveMap) potM.emissiveIntensity = POTTEX[potId].glow * (n ? 1.6 : 1) * (1 - gloom * .7); soilM.color.set('#4a2c1d').lerp(C('#b98f66'), dr * .85);
    const pep = beat && st.mood !== 'sleep' ? 2.4 : st.mood === 'happy' ? 1.7 : st.mood === 'sleep' ? .5 : 1;
    for (const c of chains) { c.J.forEach((j, i) => { j.rotation.x = (i ? (i > c.stop ? .03 : c.bend) : c.tilt) + dr * c.droop * (i ? 1 : .6) + sin(t * 1.3 * pep + c.phase + i * .45) * .012 * pep * amp; j.rotation.z = cos(t * 1.05 * pep + c.phase + i * .4) * .014 * pep * amp + cur.lag; });
      if (c.leaf) c.leaf.rotation.x = (c.lt ?? .1) + dr * c.leafDroop + sin(t * 1.6 + c.phase) * .05 * amp;
      if (c.head) { c.head.rotation.set((c.hx ?? -.1) + dr * 1.25 + sin(t * 1.1 + c.phase) * .05 * amp, c.headYaw, sin(t * .9 + c.phase) * .06 * amp, 'YXZ'); c.side?.forEach((l, i) => { l.rotation.x = .85 + dr * 1.05 + sin(t * 1.5 + i) * .05 * amp; }); } }
    for (const b of blades) { const a = b.tilt + dr * b.dr + sin(t * 1.4 * pep + b.ph) * .03 * amp + cur.lag * .3;
      if (b.l) b.l.rotation.x = a; else if (b.sway) b.sway.rotation.z = sin(t * 1.2 * pep + b.ph) * .03 * amp + dr * .12 + cur.lag; else if (Math.abs(a - (b.was ?? 9)) > .002) { b.was = a; b.list.forEach(([, yaw, r, up, , s], i) => { bq.rotation.y = yaw; bo.position.set(0, up, r); bo.rotation.x = a; bo.scale.setScalar(s); bq.updateMatrixWorld(true); b.I.setMatrixAt(i, bo.matrixWorld); }); b.I.instanceMatrix.needsUpdate = true; } }
    for (const cg of [PLANTS.cactus, ...solids]) if (cg) { cg.scale.set(1 - dr * .16 + sin(t * 1.7) * .008 * amp, 1 - dr * .1, 1 - dr * .16); cg.rotation.z = dr * .16 + sin(t * 1.1) * .018 * amp; }

    settle(PLANTS[st.kind]);
    /* ქოთნის მოძრაობა */
    potM.color.lerp(G(potGoal), 1 - exp(-dt * 5));
    if (!act && !beat && amp && st.mood !== 'sleep' && t > nextIdle) { nextIdle = t + rnd(5, 10); go(st.mood === 'thirsty' ? 'sigh' : ['wiggle', 'hop', 'peek', 'peek'][random() * 4 | 0], st.mood === 'thirsty' ? 1.6 : 1.1); }
    let hop = 0, rz = 0, ry = 0;
    if (act) { act.t += dt; const u = act.t / act.dur; if (u >= 1) act = null; else { const e = sin(u * PI); if (act.name === 'hop') { hop = Math.abs(sin(u * PI * 2)) * .28 * (1 - u * .4); } if (act.name === 'wiggle') rz = sin(u * PI * 4) * .09 * e; if (act.name === 'spin') { ry = ease(u) * PI * 2; hop = e * .5; } if (act.name === 'no') ry = sin(u * PI * 5) * .3 * e; if (act.name === 'peek') { ry = sin(u * PI * 2) * .35; rz = sin(u * PI * 2) * .04; } if (act.name === 'sigh') cur.sqV -= dt * 3 * e; } }
    if (beat && !act) { const b = beat() * PI, z = st.mood === 'sleep' ? .3 : 1; hop = Math.abs(sin(b)) * .17 * z * z * amp; rz = sin(b) * .1 * z * amp; ry = sin(b / 4) * .45 * z * amp; if ((noteT -= dt) < 0) { noteT = .55 / z * pots.length; emit('note', 1, pos); } }
    if (cur.hop > .03 && hop <= .03) cur.sqV -= 2.4; cur.hop = hop;
    cur.sqV += (-cur.sq * 190 - cur.sqV * 11) * dt; cur.sq = clamp(cur.sq + cur.sqV * dt, -.25, .25);
    const br = sin(t * (st.mood === 'sleep' ? 1.3 : 2)) * (st.mood === 'sleep' ? .018 : .009) * amp, sy = 1 + cur.sq + br; body.scale.set(1 - (cur.sq + br) * .55, sy, 1 - (cur.sq + br) * .55);
    const y0 = cur.yaw;
    if (drag?.p === self) { cur.yaw += (cur.yawG - cur.yaw) * (1 - exp(-dt * 16)); cur.yawV = cur.vel; } else { cur.yawV += -cur.yaw * 14 * dt; cur.yawV *= exp(-dt * 4.5); cur.yaw += cur.yawV * dt; }
    // ფოთლები ბრუნვას რბილად ჩამორჩება (ზამბარა), თითის ნახტომებს პირდაპირ არ იმეორებს
    if (dt) cur.vel += ((cur.yaw - y0) / dt - cur.vel) * (1 - exp(-dt * 9));
    cur.lagV += ((clamp(cur.vel * -.011, -.07, .07) - cur.lag) * 60 - cur.lagV * 13) * dt; cur.lag += cur.lagV * dt;
    pos.lerp(goalP, first || fresh ? 1 : 1 - exp(-dt * 5)); fresh = false; root.position.set(pos.x, pos.y + hop, 0); root.rotation.set(0, cur.yaw + ry, rz); blob.position.y = .006 - hop; blobM.opacity = (n ? .5 : .36) * (1 - hop); blob.scale.setScalar(1 + hop * .3);

    /* თვალები */
    const b = t % 4.2, bl = b < .16 ? max(.08, Math.abs(b - .08) / .08) : 1; blinkers.forEach(e => { e.scale.y = bl; }); eyes.forEach(e => { e.position.set(clamp(look.x) * .03 - clamp(-look.x) * .03, look.y * .03, 0); });
    facePop *= exp(-dt * 9); face.scale.setScalar(.88 + facePop * .1);
    sweat.visible = st.mood === 'thirsty'; if (sweat.visible) { const u = t * .55 % 1; sweat.position.y = 1.02 - u * .55; sweat.position.z = .72 - u * .1; sweat.scale.set(.05 * min(1, u * 5), .075 * min(1, u * 5), .05); sweat.material.opacity = .9 * (1 - u * u); }

    if (fx) { fx.visible = st.mood !== 'thirsty'; fx.userData.tick(t); }
    const many = pots.length > 1; mark.visible = many && i === globalSel(); mark.scale.setScalar(1 + sin(tt * 2.4) * .03 * amp);
    if (st.mood === 'sleep' && (zT -= dt) < 0) { zT = 1.25 * pots.length; emit('z', 1, pos); }
    },
  };
  return self;
  }

  /* სტუმრები */
  const air = new THREE.Group(); S.add(air); const fly = new THREE.Group(); air.add(fly); const wingM = std('#ff9a3d', { side: THREE.DoubleSide, roughness: .6 }), wingG = leafGeo(.3, .26, .2, 0, .6), wings = [-1, 1].map(s => { const w = new THREE.Group(); fly.add(w); for (const [r, k] of [[.7, 1], [1.9, .72]]) { const m = mesh(wingG, wingM, w); m.rotation.z = -s * r; m.scale.setScalar(k); } w.userData.s = s; return w; }); mesh(sph, inkM, fly).scale.set(.022, .1, .022);
  const newFly = c => { const g = new THREE.Group(), m = std(c, { side: THREE.DoubleSide, roughness: .5, emissive: c, emissiveIntensity: .35 }); g.userData.w = [-1, 1].map(s => { const w = new THREE.Group(); g.add(w); for (const [r, k] of [[.7, 1], [1.9, .72]]) { const q = mesh(wingG, m, w); q.rotation.z = -s * r; q.scale.setScalar(k); } w.userData.s = s; return w; }); mesh(sph, inkM, g).scale.set(.022, .1, .022); return g; };
  /* საჩუქრის ეფექტები: ერთხელ იქმნება, როცა საჭიროა */
  const FX = {
    flies: () => { const g = new THREE.Group(), L = ['#ff5f8f', '#5aa9ff', '#ffd23f', '#a77bff', '#4fd6a0', '#ff8a4c'].map(c => { const f = newFly(c); g.add(f); return f; }); g.userData.tick = t => { g.visible = !gloomy; L.forEach((f, i) => { const a = t * (.34 + i * .035) * amp + i * 1.05; f.position.set(cos(a) * (1.25 + i % 2 * .25), 2.1 + i * .3 + sin(a * 2.1 + i) * .35, .55 + sin(a) * .95); f.rotation.set(.5, -a, sin(a * 2) * .2); f.scale.setScalar(.85 + i % 3 * .12); f.userData.w.forEach(w => { w.rotation.y = w.userData.s * (.15 + Math.abs(sin(t * 12 * amp + i)) * 1.05); }); }); }; return g; },
    sakura: () => { const g = new THREE.Group(), pg = leafGeo(.17, .13, .5, .1, .7), pm = std('#ffb3cf', { side: THREE.DoubleSide, roughness: .6, emissive: '#ff8fb8', emissiveIntensity: .2 }), L = Array.from({ length: 26 }, () => { const o = mesh(pg, pm, g, 0, 0, 0, false); o.userData = { x: rnd(-1.7, 1.7), z: rnd(-1, 1.5), p: random(), v: rnd(.06, .11), s: rnd(1, 3) }; return o; }); g.userData.tick = t => L.forEach(o => { const u = o.userData, k = (t * u.v * (amp || 0) + u.p) % 1; o.position.set(u.x + sin(t * .8 + u.p * 9) * .3, 4.7 * (1 - k) + .03, u.z); o.rotation.set(t * u.s * amp, t * u.s * .7 * amp + u.p * 6, u.p * 5); o.scale.setScalar(min(1, k * 8, (1 - k) * 8)); }); return g; },
    golden: () => { const g = new THREE.Group(), tx = canvasTex(64, 64, q => { q.fillStyle = '#fff'; q.beginPath(); for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 5 : 31; q[i ? 'lineTo' : 'moveTo'](32 + cos(a) * r, 32 + sin(a) * r); } q.fill(); }), L = Array.from({ length: 18 }, (_, i) => { const o = sprite(tx, i % 3 ? '#ffe9a0' : '#ffffff', .2, g); o.userData = { a: rnd(0, 7), r: rnd(.5, 1.35), y: rnd(1.5, 4), p: random() * 6, s: rnd(.16, .34) }; return o; }), h = sprite(glow, '#ffc94a', 4.6, g); h.position.set(0, 2.6, -1); h.material.opacity = .3; g.userData.tick = t => L.forEach(o => { const u = o.userData, k = max(0, sin(t * 1.5 + u.p)); o.position.set(cos(u.a + t * .12) * u.r, u.y, sin(u.a + t * .12) * u.r * .5 + .75); o.scale.setScalar(.001 + u.s * k); o.material.rotation = t * .5 + u.p; }); return g; },
    galaxy: () => { const g = new THREE.Group(), R2 = new THREE.Group(); g.add(R2); R2.position.set(0, 2.7, 0); R2.rotation.set(.32, 0, .22); const L = Array.from({ length: 34 }, (_, i) => { const big = i % 5 === 0, o = big ? mesh(starG, starM, R2, 0, 0, 0, false) : sprite(glow, ['#8fd8ff', '#ff9be8', '#fff3b0', '#b9a0ff'][i % 4], rnd(.1, .24), R2); o.userData = { a: i / 34 * PI * 2, r: rnd(1.32, 1.62), y: rnd(-.09, .09), big }; if (big) o.scale.setScalar(.15); return o; }), h = sprite(glow, '#7a5cff', 5.6, g), h2 = sprite(glow, '#ff5fc8', 3.6, g); h.position.set(-.2, 2.9, -1.2); h2.position.set(.5, 2.2, -1.1); g.userData.tick = t => { L.forEach(o => { const u = o.userData, a = u.a + t * .42 * (amp || .05); o.position.set(cos(a) * u.r, u.y + sin(a * 3) * .05, sin(a) * u.r); if (u.big) o.rotation.set(0, t * 1.6 + u.a, 0); }); h.material.opacity = .42 + sin(t * 1.1) * .1; h2.material.opacity = .3 + sin(t * 1.4 + 2) * .1; }; return g; },
  };
  const live = { id: '', g: null }; const useFx = id => { if (live.g) air.remove(live.g); live.id = id; live.g = FX[id] ? FX[id]() : null; if (live.g) air.add(live.g); };
  const bug = new THREE.Group(); air.add(bug); { mesh(sph, std('#e8352e', { roughness: .25 }), bug, 0, .05, 0).scale.set(.13, .1, .105); mesh(sph, inkM, bug, .12, .045, 0).scale.set(.055, .05, .06); for (const [x, z] of [[.02, .06], [-.06, .045], [.02, -.06], [-.06, -.045]]) mesh(smallSph, inkM, bug, x, .125, z, false).scale.set(.022, .014, .02); }
  const fire = Array.from({ length: 9 }, () => { const s = sprite(glow, '#ffe58a', .22, air); s.userData = { x: rnd(-1.9, 1.9), y: rnd(.6, 4), z: rnd(-1, 1.6), p: rnd(0, 9) }; return s; });

  /* სარწყავი */
  const can = new THREE.Group(); can.visible = false; const rig = new THREE.Group(); S.add(rig); rig.add(can);
  { const m = new THREE.MeshPhysicalMaterial({ color: '#ff6b5e', roughness: .3, clearcoat: .7 }), y = std('#ffd35a', { roughness: .4 }); mesh(new THREE.LatheGeometry([[0, 0], [.46, 0], [.5, .05], [.44, .72], [.4, .78], [.34, .78]].map(p => new THREE.Vector2(...p)), 36), m, can, 0, -.4, 0);
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.38, -.22, 0], [-.7, 0, 0], [-.98, .42, 0]].map(v => new THREE.Vector3(...v))), 16, .075, 12), m, can); const rose = mesh(new THREE.CylinderGeometry(.17, .08, .14, 20), y, can, -1.03, .48, 0); rose.rotation.z = .75; const h = mesh(new THREE.TorusGeometry(.36, .05, 10, 30, PI * 1.05), y, can, .36, .02, 0); h.rotation.z = -PI / 2; }
  const DN = 70, drops = new THREE.InstancedMesh(smallSph, std('#7fd4ff', { roughness: .08, transparent: true, opacity: .85 }), DN), dd = Array.from({ length: DN }, () => ({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), s: 0 })); drops.frustumCulled = false; rig.add(drops); let di = 0;
  const rigs = []; // დანარჩენ მცენარეებს იგივე სარწყავის ასლები რწყავს
  function copies(n) { while (rigs.length < n) { const g = new THREE.Group(), c = can.clone(), d = new THREE.InstancedMesh(smallSph, drops.material, DN); d.instanceMatrix = drops.instanceMatrix; d.frustumCulled = false; g.add(c, d); g.userData.c = c; S.add(g); rigs.push(g); } rigs.forEach((g, i) => { g.visible = i < n; }); }

  /* ნაწილაკები */
  const ex = { depth: .14, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3 }; const heartG = new THREE.ExtrudeGeometry(heartShape(), ex), starG = new THREE.ExtrudeGeometry(starShape(), ex), confG = new THREE.PlaneGeometry(.5, .8), zt = zTex(), nt = [zTex('♪'), zTex('♫')], flat2 = q => q === 'z' || q === 'note';
  const heartM = std('#ff4f74', { roughness: .3 }), starM = std('#ffcf3a', { roughness: .3, emissive: '#7a4d00', emissiveIntensity: .5 }), confM = ['#ff5c7a', '#ffc93a', '#45cf8a', '#52a8ff', '#b98bff'].map(c => std(c, { side: THREE.DoubleSide })); let parts = [];
  function emit(type, n, o0) {
    if (calm) n = min(n, 3);
    for (let i = 0; i < n; i++) {
      const o = flat2(type) ? sprite(type === 'z' ? zt : nt[random() * 2 | 0], type === 'z' ? '#fff' : ['#ff5c8a', '#7a5cff', '#1f9d6b', '#ff8a1f'][random() * 4 | 0], .3, S, false) : mesh(type === 'heart' ? heartG : type === 'star' ? starG : confG, type === 'heart' ? heartM : type === 'star' ? starM : confM[i % 5], S, 0, 0, 0, false);
      const q = { o, type, t: 0, life: flat2(type) ? 3.2 : type === 'conf' ? 2.6 : rnd(1.3, 2), size: type === 'note' ? .5 : type === 'z' ? .36 : type === 'conf' ? .17 : rnd(.18, .3), spin: rnd(-4, 4), v: new THREE.Vector3(rnd(-1.2, 1.2), rnd(1, 2.2), rnd(.2, .9)) };
      if (type === 'note') { const s = random() < .5 ? -1 : 1; o.position.set(s * rnd(.9, 1.3), rnd(1, 1.8), 1); q.v.set(s * .12, .75, 0); } else if (type === 'z') { o.position.set(.75, 1.25, 1); q.v.set(.28, .62, 0); } else if (type === 'conf') { o.position.set(rnd(-.4, .4), 2.4, 1); q.v.set(rnd(-2.6, 2.6), rnd(2.5, 5), rnd(0, 1.6)); } else o.position.set(rnd(-.9, .9), rnd(1.4, 2.6), rnd(.8, 1.2));
      if (o0) o.position.add(o0); o.scale.setScalar(.001); parts.push(q);
    }
  }

  /* მეგობრები და ნივთები მაგიდაზე */
  const PALS = pals({ std, mesh, sph, canvasTex, glow, sprite, calm }), here = { pet: { id: '', p: null }, decor: { id: '', p: null } };
  function usePal(slot, id) { const h = here[slot]; if (h.p) { S.remove(h.p.g); h.p.g.traverse(o => { o.dispose?.(); if (o.geometry && o.geometry !== sph) o.geometry.dispose(); }); } h.id = id; h.p = PALS[id]?.() || null; if (h.p) S.add(h.p.g); }
  function palFrame(dt, t, n) {
    const m = pots.length, k = m <= 3 ? m : Math.ceil(m / 2), X = k === 1 ? { pet: 1.02, decor: -1.16 } : k === 2 ? { pet: .1, decor: -2.05 } : { pet: 1.25, decor: -1.25 }, sc = k === 1 ? .92 : k === 2 ? 1.1 : 1.35;
    for (const q in here) { const p = here[q].p; if (!p) continue; p.g.position.set(X[q], 0, k === 1 ? 1.5 : 1.75); p.g.scale.setScalar(sc); if (p.tick(t, dt, n) === 'z') { emit('z', 1, null); const o = parts.at(-1); o.o.position.copy(p.z).multiplyScalar(sc).add(p.g.position); o.size = .24 * sc; o.v.set(.12, .4, 0); } }
  }
  const ray = new THREE.Raycaster(), ball3 = new THREE.Sphere();
  function hit(e) { const r = canvas.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam); for (const q in here) { const p = here[q].p; if (!p) continue; const sc = p.g.scale.x; ball3.center.copy(p.g.position).y += p.y * sc; ball3.radius = p.r * sc * .92; if (ray.ray.intersectsSphere(ball3)) return p; } return null; }
  function touch(e) { const p = hit(e); if (!p) return null; const w = p.tap(), at = p.g.position; if (p.z) emit('heart', 4, tmpP.copy(at).add(shift)); return { word: w === 'splash' ? p.word : w }; }
  const tmpP = new THREE.Vector3(), shift = new THREE.Vector3(0, -1, 0);

  /* ---------- მდგომარეობა ---------- */
  const st = { time: 'day', festive: false, sel: 0, wall: undefined, fx: undefined, win: undefined, frame: undefined, curtain: undefined, pet: undefined, decor: undefined }, cur = { bot: 220, top: 170, w: 3.45, h: 4.75, rs: 1 };
  let gloom = 0, gloomy = false, beat = null, wt = -1, first = true, W = 1, Hh = 1, botGoal = 220, topGoal = 170, look = { x: 0, y: 0 }, lookG = { x: 0, y: 0 }, drag = null;
  let wallC = null; const wallT = C('#fff'), WALLK = { morning: [.9, 1, 1.12], day: [.85, .85, .85], evening: [.8, 1.25, 1.35], night: [.07, .1, .28] }; for (const q in WALLK) WALLK[q] = new THREE.Color(...WALLK[q]); // განათების ელფერს აბალანსებს, რომ არჩეული ფერი დარჩეს
  const col = { wall: C('#fff'), wood: C('#fff'), hill: C('#fff') };
  const SHELF = 4.5, pots = []; let count = 0, shownSel = -1, shownCols = 0;
  // რამდენი მცენარეც არის: 3-მდე ერთ რიგში, მეტი ორ თაროზე
  function spot(i, n) { const low = n <= 3 ? n : Math.ceil(n / 2), up = i >= low, k = up ? n - low : low, c = up ? i - low : i; return [(c - (k - 1) / 2) * 2.5, up ? SHELF : 0]; }
  const need = n => n === 1 ? [3.45, 4.75] : [(n === 2 || n === 4 ? 2 : 3) * 2.5 + (n > 6 ? .75 : .25), n > 3 ? 9.3 : 4.9];
  // 6-ზე მეტი მცენარე: კამერა თითის გადასმით გვერდზე მიდის
  let pan = 0, panG = 0, panV = 0, unit = .02; const panMax = () => pots.length > 6 ? (Math.ceil(pots.length / 2) - 3) * 1.25 + .1 : 0, aim = x => { panG = clamp(x, -panMax(), panMax()); panV = 0; };

  function set(n) {
    while (pots.length > n.plants.length) S.remove(pots.pop().root);
    while (pots.length < n.plants.length) { const p = makePot(); S.add(p.root); pots.push(p); }
    if (n.fx !== st.fx) useFx(n.fx);
    for (const [q, f] of [['win', useWin], ['frame', useFrame], ['curtain', useCurtain]]) if (n[q] !== st[q]) { f(n[q]); st[q] = n[q]; }
    for (const q of ['pet', 'decor']) if (n[q] !== st[q]) { usePal(q, n[q]); st[q] = n[q]; }
    if (n.wallc !== st.wallc) { st.wallc = n.wallc; wallC = n.wallc ? C(n.wallc) : null; }
    if (n.wall !== st.wall) { wallM.map = WALLTEX[n.wall] ? tex(WALLTEX, n.wall) : null; wallM.needsUpdate = true; }
    if (n.sel !== st.sel && !first) pots[n.sel]?.pick();
    n.plants.forEach((p, i) => { pots[i].set(p, wt >= 0); const [x, y] = spot(i, pots.length); pots[i].goal(x, y); });
    st.time = n.time; st.festive = n.festive; st.sel = n.sel; st.wall = n.wall; st.fx = n.fx; gloomy = n.plants.some(p => p.droop > 0);
    if (count !== pots.length) { count = pots.length; layout(); } shelfG.visible = pots.length > 3; shelfG.position.y = SHELF; const cols = Math.max(pots.length === 4 ? 2 : 3, Math.ceil(pots.length / 2)), half = cols * 1.25 - .02; shelfG.children[0].scale.x = Math.max(1, (cols * 2.5 + 8) / 12); if (n.sel !== shownSel || cols !== shownCols) { shownSel = n.sel; shownCols = cols; aim(spot(n.sel, pots.length)[0]); if (first) pan = panG; } shelfG.children.forEach(o => { if (o.name === 'rope') o.position.x = o.userData.x * half; });
  }
  const me = () => pots[st.sel] || pots[0];
  const poke = () => me()?.poke();
  const water = () => { rig.position.copy(me().at); wt = 0; const rest = pots.filter(p => p !== me()); copies(rest.length); rest.forEach((p, i) => rigs[i].position.copy(p.at)); pots.forEach(p => p.hold()); can.visible = true; };
  const cheer = big => { me().go('spin', 1.1); emit(big ? 'conf' : 'star', big ? 40 : 9, me().at); };
  const nope = () => me().go('no', .7);

  function layout() {
    R.setPixelRatio(min(devicePixelRatio || 1, pots.length > 3 ? 1.6 : 2));
    W = canvas.clientWidth || 1; Hh = canvas.clientHeight || 1; R.setSize(W, Hh, false);
  }
  const up3 = new THREE.Vector3();
  function camera() {
    const free = max(120, Hh - cur.top - cur.bot), f = 2 * Math.tan(cam.fov * PI / 360), dist = (w, h) => max(h * Hh / free, w * Hh / W) / f;
    const D = dist(cur.w, cur.h), rs = cur.rs = D / dist(3.45, 4.75);
    room.scale.setScalar(rs); desk.scale.setScalar(rs); air.scale.setScalar(rs); room.position.x = pan * .87; air.position.x = pan; unit = f * D / Hh; cam.far = 120 * rs;
    key.position.set(-4, 8, 7).multiplyScalar(rs); key.position.x += pan; key.target.position.set(pan, 1.5 * rs, 0); const sc = key.shadow.camera; if (Math.abs(sc.right - 4 * rs) > .01) { Object.assign(sc, { left: -4 * rs, right: 4 * rs, top: 5 * rs, bottom: -3 * rs, near: 1, far: 22 * rs }); sc.updateProjectionMatrix(); }
    lamp.position.set(2.2, 3.2, 2.6).multiplyScalar(rs); lamp.position.x += pan; lamp.distance = 9 * rs;
    cam.aspect = W / Hh; const turn = clamp((panG - pan) * .9, -1.6, 1.6); cam.position.set(pan + look.x * .7 * rs - turn, (2.45 + look.y * .35) * rs + D * .045, D); cam.lookAt(pan + turn * .5, 1.95 * rs, 0);
    cam.setViewOffset(W, Hh, 0, Hh / 2 - (cur.top + free / 2), W, Hh); cam.updateProjectionMatrix();
    // ფანჯარა ეკრანის თითქმის მთელ სიგანეს იკავებს, რამდენი მცენარეც არ უნდა იდგეს
    cam.updateMatrixWorld(); const at = y => { up3.set(0, y, .5).unproject(cam).sub(cam.position); return cam.position.y + up3.y * (-2 * rs - cam.position.z) / up3.z; };
    const half = f / 2 * (D + 2 * rs) * cam.aspect / rs, k = max(1, min(half * .97 / winW, (at(1 - 2 * min(64, Hh * .09) / Hh) / rs) / winT));
    for (const g of [win, drape, lights, out]) g.scale.set(k, k, 1);
  }

  const fc = C('#fff'), nightC = C('#8c9ad6'), dayC = C('#ffffff');
  const hsl = {}, G = c => { const q = C(c); if (gloom > .001) { q.getHSL(hsl); q.setHSL(hsl.h, hsl.s * (1 - .82 * gloom), hsl.l * (1 - .3 * gloom)); } return q; }; // მწყურვალი მცენარის მოღუშული ფერები
  const tmp = new THREE.Vector3(), m4 = new THREE.Matrix4(), dry = C('#e8bd62'), snowC = C('#f4f8ff');
  let odd = 0, tick = 0;
  function frame(dt, t) {
    const heavy = pots.length > 2; R.shadowMap.autoUpdate = !heavy; if (heavy && !(odd++ % 3)) R.shadowMap.needsUpdate = true; // ბევრ მცენარეზე ჩრდილი იშვიათად ახლდება
    const k = first ? 1 : 1 - exp(-dt * 2.2), P = TIMES[st.time], n = st.time === 'night'; gloom = clamp(max(0, ...pots.map(p => p.droop())) * 1.8);
    col.wall.lerp(G(wallC ? wallT.copy(wallC).multiply(WALLK[st.time]) : P.wall), wallC ? min(1, k * 2.5) : k); wallM.color.copy(col.wall); col.wood.lerp(G(P.wood), k); woodM.color.copy(col.wood); frontM.color.copy(col.wood).multiplyScalar(.72);
    skyU.a.value.lerp(G(P.top), k); skyU.b.value.lerp(G(P.bot), k);
    const hc = G(P.hill); if (st.festive) hc.lerp(snowC, n ? .3 : .85); hillM.color.lerp(hc, k); hillM2.color.copy(hillM.color).multiplyScalar(.9); treeM.color.copy(C('#3f8f62')).lerp(hillM.color, n ? .75 : .25);
    hemi.color.lerp(G(P.hemi), k); hemi.groundColor.lerp(G(P.gnd), k); hemi.intensity += (P.hi * (1 - .15 * gloom) - hemi.intensity) * k; key.color.lerp(G(P.key), k); key.intensity += (P.ki * (1 - .55 * gloom) - key.intensity) * k; S.environmentIntensity += (P.env - S.environmentIntensity) * k; lamp.intensity += ((n ? 11 * cur.rs ** 1.6 : 0) - lamp.intensity) * k; frameM.color.lerp(fc.copy(frameC).multiply(n ? nightC : dayC), k);
    const sg = { morning: [-1.5, 2.2], day: [1.5, 4.7], evening: [1.6, 1.4], night: [2, -4] }[st.time]; sun.position.x += (sg[0] - sun.position.x) * k; sun.position.y += (sg[1] - sun.position.y) * k; sun.position.z = -12.4; sunGlow.scale.setScalar(4.2 + sin(t * 1.4) * .25 * amp); sun.scale.setScalar(max(.001, 1 - gloom));
    moon.position.set(1.35, moon.position.y + ((n ? 4.9 : 11) - moon.position.y) * k, -12.4);
    clouds.forEach((c, i) => { c.position.x = c.userData.x + sin(t * .07 + i * 2) * 1.3 * amp; }); cloudM.opacity += ((n ? .22 + .4 * gloom : .95) - cloudM.opacity) * k; cloudM.color.set('#ffffff').lerp(C('#6d7780'), gloom); clouds.forEach((c, i) => c.scale.setScalar([.8, 1, 1.1][i] * (1 + .55 * gloom)));
    stars.forEach((s, i) => { s.visible = n; s.material.opacity = .7 + .3 * sin(t * 1.6 + i * PI); });
    fly2(dt, n); snow.visible = st.festive; if (st.festive && amp) { const a = snow.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - dt * (.45 + i % 5 * .09); if (y < 0) y = 6; a.setY(i, y); a.setX(i, a.getX(i) + sin(t + i) * dt * .12); } a.needsUpdate = true; }
    lights.visible = st.festive; bulbM.forEach((m, i) => { const on = (.5 + .5 * sin(t * 1.5 + i * PI / 2) ** 2) * (1 - .35 * gloom); m.emissiveIntensity = (n ? 2.6 : 1.7) * on; haloM[i].opacity = (n ? .55 : .2) * on; coreM[i].opacity = on; });

    const [gw, gh] = need(pots.length), kz = first ? 1 : 1 - exp(-dt * 4); cur.w += (gw - cur.w) * kz; cur.h += (gh - cur.h) * kz;
    look.x += (lookG.x - look.x) * min(1, dt * 5); look.y += (lookG.y - look.y) * min(1, dt * 5); if (!drag) { lookG.x *= exp(-dt * .5); lookG.y *= exp(-dt * .5); }
    if (!drag) { panG = clamp(panG + panV * dt, -panMax(), panMax()); panV *= exp(-dt * 3.2); } pan += (panG - pan) * (first ? 1 : 1 - exp(-dt * 9));
    const edge = cur.w / 2 + 2; tick++; pots.forEach((p, i) => { const on = Math.abs(p.at.x - pan) < edge || pots.length < 7; p.root.visible = on; if (on || first || tick % 12 === i % 12) p.frame(on ? dt : dt * 12, t, n, i); });
    live.g?.userData.tick(t); palFrame(dt, t, n); bug.visible = false;


    /* სტუმრები */
    fly.visible = !n && !gloomy; if (fly.visible) { const a = t * .42 * (amp || 0) + 1; fly.position.set(sin(a) * 1.45, 3.3 + sin(a * 2.3) * .75, .9 + cos(a) * .9); fly.rotation.set(.5, cos(a) * 1.1, 0); wings.forEach(w => { w.rotation.y = w.userData.s * (.15 + Math.abs(sin(t * 13 * amp + .6)) * 1.05); }); }
    { const L = 5.2, u = t * .16 * (amp || 1) % (L * 2), x = u < L ? u : L * 2 - u; bug.position.set(x - L / 2, 0, 1.9); bug.rotation.y = u < L ? 0 : PI; bug.position.y = Math.abs(sin(t * 9)) * .008; }
    fire.forEach(s => { s.visible = n; const u = s.userData; s.position.set(u.x + sin(t * .5 + u.p) * .5 * amp, u.y + cos(t * .4 + u.p * 2) * .4 * amp, u.z); s.material.opacity = clamp(.55 + .6 * sin(t * 1.8 + u.p * 3)); });

    /* მორწყვა */
    if (wt >= 0) { wt += dt; const i = ease(clamp(wt / .7)), o = ease(clamp((wt - 2.9) / .7)), q = i - o, tl = ease(clamp((wt - .5) / .45)) - ease(clamp((wt - 2.5) / .4)); can.position.set(1.62 + (1 - q) * 3, 4.45 + (1 - q) * 1.6 + sin(t * 5) * .03, .75); can.rotation.z = tl * .78; can.rotation.y = -.15;
      if (wt > .95 && wt < 2.55) for (let z = 0; z < 2; z++) { const d = dd[di++ % DN]; can.updateMatrix(); d.p.set(-1.1, .55, 0).applyMatrix4(can.matrix); d.p.x += rnd(-.12, .12); d.p.z += rnd(-.14, .14); d.v.set(rnd(-.9, -.1), rnd(-1.2, -.4), rnd(-.25, .1)); d.life = 1.4; d.s = rnd(.03, .055); d.b = 0; }
      if (wt > 2 && !water.h) { water.h = 1; pots.forEach(p => { emit('heart', pots.length > 1 ? 4 : 9, p.at); p.go('hop', 1.2); }); } if (wt > 3.8) { wt = -1; can.visible = false; water.h = 0; }
      for (const { userData: { c } } of rigs) { c.position.copy(can.position); c.rotation.copy(can.rotation); c.visible = can.visible; } }
    dd.forEach((d, i) => { if (d.life > 0) { d.life -= dt; d.v.y -= 9 * dt; d.p.addScaledVector(d.v, dt); const floor = tmp.set(d.p.x, 0, d.p.z).length() < .95 ? 1.45 : .03; if (d.p.y < floor && d.v.y < 0) { if (d.b++) d.life = 0; d.p.y = floor; d.v.set(rnd(-1, 1), rnd(1, 2), rnd(-.6, 1)); d.s *= .6; } } const s = d.life > 0 ? d.s : 0; m4.makeScale(s, s * 1.4, s).setPosition(d.p); drops.setMatrixAt(i, m4); }); drops.instanceMatrix.needsUpdate = true;

    /* ნაწილაკები */
    parts = parts.filter(q => { q.t += dt; const u = q.t / q.life; if (u >= 1) { S.remove(q.o); if (flat2(q.type)) q.o.material.dispose(); return false; } if (q.type === 'conf') { q.v.y -= 5.5 * dt; q.v.x *= exp(-dt); q.o.rotation.set(q.t * q.spin * 2, q.t * 3, q.t * q.spin); } else if (!flat2(q.type)) { q.v.multiplyScalar(exp(-dt * .9)); q.o.rotation.set(0, sin(q.t * 3) * .5, sin(q.t * q.spin) * .3); } else { q.o.material.opacity = sin(u * PI); q.o.position.x += sin(q.t * 3) * dt * .15; } q.o.position.addScaledVector(q.v, dt); q.o.scale.setScalar(max(.001, q.size * min(1, u * 7, (1 - u) * 4))); return true; });

    const ck = first ? 1 : 1 - exp(-dt * 6); cur.bot += (botGoal - cur.bot) * ck; cur.top += (topGoal - cur.top) * ck; camera(); R.render(S, cam); first = false; if (onEdge && !(edgeN++ % 24)) readEdge();
  }

  // კედლის ნამდვილი ფერი ეკრანის ზედა კიდეზე: ტელეფონის ზედა ზოლი იმავე ფერში იღებება
  let edgeN = 0, edgeWas = ''; const readEdge = () => { const g = R.getContext(), w = g.drawingBufferWidth, b = new Uint8Array(w * 4); g.readPixels(0, g.drawingBufferHeight - 1, w, 1, g.RGBA, g.UNSIGNED_BYTE, b); const s = [0, 0, 0]; for (let i = 0; i < b.length; i += 4) for (let k = 0; k < 3; k++) s[k] += b[i + k]; const c = `rgb(${s.map(v => Math.round(v / w))})`; if (c !== edgeWas) onEdge(edgeWas = c); };
  /* ---------- შეხება ---------- */
  const point = e => { const r = canvas.getBoundingClientRect(); lookG.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); lookG.y = clamp(1 - (e.clientY - r.top) / r.height * 2, -1, 1); };
  function near(e) { // რომელ მცენარესთან არის თითი
    const r = canvas.getBoundingClientRect(); let b = 0, bd = 1e9;
    pots.forEach((p, i) => { const v = tmp.set(p.at.x, p.at.y + 1.7, 0).project(cam), d = Math.hypot(((v.x + 1) / 2 * r.width + r.left - e.clientX) * 1.5, (1 - v.y) / 2 * r.height + r.top - e.clientY); if (d < bd) { bd = d; b = i; } }); return b;
  }
  // თითი ზუსტად ქოთანზეა: მაშინ ქოთანი ტრიალებს, სხვაგან კი კამერა მიდის გვერდზე
  function onPot(e, p) { const r = canvas.getBoundingClientRect(), px = (x, y) => { const v = tmp.set(x, y, .6).project(cam); return [(v.x + 1) / 2 * r.width + r.left, (1 - v.y) / 2 * r.height + r.top]; }, [a, t] = px(p.at.x - 1.08, p.at.y + 1.6), [b, l] = px(p.at.x + 1.08, p.at.y - .1); return e.clientX > a && e.clientX < b && e.clientY > t && e.clientY < l; }
  function bind(el) {
    let moved = 0;
    el.addEventListener('pointerdown', e => { if (hit(e)) { moved = 0; return; } const p = pots[near(e)]; if (!p) return; drag = { x: e.clientX, p: panMax() && !onPot(e, p) ? null : p, t: e.timeStamp }; panV = 0; moved = 0; drag.p?.grab(); point(e); try { el.setPointerCapture(e.pointerId); } catch {} });
    el.addEventListener('pointermove', e => { point(e); if (!drag) return; const dx = e.clientX - drag.x; drag.x = e.clientX; moved += Math.abs(dx); if (moved > 8) { if (drag.p) drag.p.turn(dx); else { const m = panMax(), s = Math.max(1, e.timeStamp - drag.t) / 1000; panG = clamp(panG - dx * unit, -m - .5, m + .5); panV += (clamp(-dx * unit / s, -26, 26) - panV) * .4; } } drag.t = e.timeStamp; });
    const up = e => { if (drag) { drag.p?.drop(); if (!drag.p && e.timeStamp - drag.t > 90) panV = 0; } drag = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('click', e => { if (moved > 8) { e.stopImmediatePropagation(); moved = 0; } }, true);
  }
  let raf = 0, last = 0, T = 0, TS = null;
  function thumb(slot, id, kind, N = 220) { // მაღაზიის სურათი იმავე რენდერერით
    if (!TS) { const s = new THREE.Scene(); s.environment = S.environment; s.environmentIntensity = .5; s.add(new THREE.HemisphereLight('#fff', '#d8c8b8', 1.3)); const d = new THREE.DirectionalLight('#fff3da', 2.4); d.position.set(-3, 5, 6); s.add(d); TS = { s, cam: new THREE.PerspectiveCamera(26, 1, .1, 50) }; }
    const { s, cam: c } = TS; let o;
    if (slot === 'pot') { const m = new THREE.MeshPhysicalMaterial({ roughness: .38, clearcoat: .5, clearcoatRoughness: .3 }); m.color.set(paintPot(m, id)); o = new THREE.Mesh(potG, m); c.position.set(0, 2.2, 5.4); c.lookAt(0, .74, 0); }
    else if (slot === 'shape') { const p = makePot(); p.set({ kind: 'leafy', mood: 'ok', droop: 0, pot: '#ee7b48', shape: id }); p.empty(); o = p.root; const sx = id === 'cup' ? .2 : 0; c.position.set(sx, 2.1, id === 'cup' ? 6.6 : 5.7); c.lookAt(sx, .74, 0); }
    else if (slot === 'kind') { const p = makePot(); p.set({ kind: id, mood: 'happy', droop: 0, ...kind }); p.frame(0, 2, false, -1); o = p.root; c.position.set(0, 3.1, 10.6); c.lookAt(0, 1.98, 0); }
    else if (slot === 'skin') { const p = makePot(); p.set({ kind: kind || 'leafy', mood: 'happy', droop: 0, pot: '#fff1de', skin: id }); p.frame(0, 2, false, -1); o = p.root; c.position.set(0, 3.1, 10.6); c.lookAt(0, 2.15, 0); }
    else if (slot === 'fx') { o = FX[id](); o.userData.tick(1); o.visible = true; c.position.set(0, 2.9, 7.6); c.lookAt(0, 2.85, 0); }
    else if (slot === 'pet' || slot === 'decor') { const p = PALS[id](); if (slot === 'pet') { p.tap(); for (let i = 0; i < 20; i++) p.tick(i * .1, .1, false); } else { if (id === 'mush') p.tap(); for (let i = 0; i < 24; i++) p.tick(4 + i * .1, .1, false); } o = p.g; const d = slot === 'pet' ? 4.3 : 3.3; c.position.set(.25, 1.2, d); c.lookAt(0, slot === 'pet' ? .42 : .5, 0); }
    else if (slot === 'win' || slot === 'frame') { o = new THREE.Group(); const P = (OUTLINE[slot === 'win' ? id : 'arch']).pts(), f = FRAMES3[slot === 'frame' ? id : ''], r = new THREE.Shape(grow(P, .3)); r.holes.push(new THREE.Path(P)); const m = std(f.color, { roughness: f.rough ?? .45, metalness: f.metal || 0, map: f.candy ? candyT ||= candy() : null }); mesh(new THREE.ExtrudeGeometry(r, { depth: .3, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }), m, o); const sky = mesh(new THREE.ShapeGeometry(new THREE.Shape(P)), new THREE.MeshBasicMaterial({ color: '#8fd3f5' }), o); const h = mesh(sph, new THREE.MeshBasicMaterial({ color: '#8ccf7e' }), o, 0, 0, 0); h.visible = false; const q = OUTLINE[slot === 'win' ? id : 'arch']; if (q.bars) { mesh(new THREE.BoxGeometry(.12, 4.6, .1), m, o, 0, 2.7, .1); if (q.bars === 'cross') mesh(new THREE.BoxGeometry(4.6, .12, .1), m, o, 0, 3, .1); } c.position.set(0, 2.75, 13.5); c.lookAt(0, 2.75, 0); }
    else if (slot === 'curtain') { o = new THREE.Group(); useCurtain(id, o); c.position.set(0, 2.75, 14.5); c.lookAt(0, 2.75, 0); }
    else { const g = new THREE.PlaneGeometry(3, 3); g.attributes.uv.array.forEach((v, i, a) => { a[i] = v * 1.7; }); o = new THREE.Mesh(g, std('#e2c3a6', { map: tex(WALLTEX, id), roughness: .95 })); c.position.set(0, 0, 4); c.lookAt(0, 0, 0); }
    s.add(o); const pr = R.getPixelRatio(), bg = R.getClearAlpha(); R.setPixelRatio(1); R.setSize(N, N, false); R.setClearAlpha(0); R.render(s, c);
    const cv = document.createElement('canvas'); cv.width = cv.height = N; cv.getContext('2d').drawImage(canvas, 0, 0);
    s.remove(o);
    R.shadowMap.needsUpdate = true;
    R.setClearAlpha(bg); R.setPixelRatio(pr); layout(); frame(0, T); return cv;
  }
  const restore = () => { R.shadowMap.needsUpdate = true; layout(); frame(0, T); };
  function gems(px) { const c = atlas(R, S.environment, px); restore(); return c; }
  /* ბაღის ფონისთვის: მცენარეები ქოთნის გარეშე */
  function flora(kinds, N) {
    if (!TS) thumb('kind', 'leafy', {}); const { s, cam: c } = TS, out = {}, pr = R.getPixelRatio(), al = R.getClearAlpha(); R.setPixelRatio(1); R.setSize(N, N, false); R.setClearAlpha(0); c.position.set(0, 3.3, 9.6); c.lookAt(0, 3.05, 0);
    for (const k of kinds) { const p = makePot(); p.set({ kind: k, mood: 'happy', droop: 0 }); p.frame(0, 2, false, -1); p.bare(); s.add(p.root); R.render(s, c); s.remove(p.root); const cv = document.createElement('canvas'); cv.width = cv.height = N; cv.getContext('2d').drawImage(canvas, 0, 0); out[k] = cv; }
    R.setClearAlpha(al); R.setPixelRatio(pr); restore(); return out;
  }
  const loop = ms => { raf = requestAnimationFrame(loop); const dt = min(.05, (ms - last) / 1000 || .016); last = ms; T += dt; frame(dt, T); };
  layout(); new ResizeObserver(layout).observe(canvas);
  return { dance(f) { beat = f; }, photo: () => new Promise(r => { frame(0, T); canvas.toBlob(r, 'image/png'); }), set, thumb, gems, flora, near, touch, poke, water, cheer, nope, bind, info: R.info,
    inset(top, bottom) { topGoal = top; botGoal = bottom; },
    start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }, stop() { cancelAnimationFrame(raf); raf = 0; },
    step(s) { for (let i = 0; i < s * 30; i++) { T += 1 / 30; frame(1 / 30, T); } } };
}
