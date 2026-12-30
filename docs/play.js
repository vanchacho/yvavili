// „ყვავილობანა“: ხატვა, ეფექტები, ხმა და შეხება. წესები match.js-შია
import { W, H, N, createGame, levelOf, near } from './match.js';
import { garden, tray, THEMES } from './garden.js';

/* ---------- ყვავილები ---------- */
const ring = (n, d, f = '', off = 0) => Array.from({ length: n }, (_, i) => `<path d="${d}" ${f} transform="rotate(${(i + off) * 360 / n} 32 32)"/>`).join('');
const rad = (id, a, b, c) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="32" cy="32" r="28"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const lin = (id, a, b, x = '') => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1" ${x}><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const svg = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="192" height="192"><defs>${defs}</defs>${body}</svg>`;
const P5 = 'M32 32C20 25 18 9 27 5C30 3.600 34 3.600 37 5C46 9 44 25 32 32Z', P3 = 'M32 32C24 27 23 16 29 13C31 12 33 12 35 13C41 16 40 27 32 32Z';
export const ART = [
  svg(rad('a', '#7d1230', '#c92d50', '#f0718a'), `<g stroke="#8c1937" stroke-width=".9">${ring(6, P5, 'fill="url(#a)"')}${ring(5, 'M32 32C22 27 21 13 29 10C31 9 33 9 35 10C43 13 42 27 32 32Z', 'fill="url(#a)"', .5)}${ring(4, P3, 'fill="#c22a4c"', .2)}</g><path d="M27 33c0-6 9-7 10-1 .6 5-7 6-7.500 1.500-.2-3 4-3.500 4.500-1" fill="none" stroke="#ffb3c0" stroke-opacity=".75" stroke-width="1.500" stroke-linecap="round"/>`),
  svg(rad('a', '#c97d0c', '#f2b32e', '#ffe08a') + rad('b', '#3a2110', '#6b4020', '#2c180b'), `<g stroke="#b77a10" stroke-width=".7">${ring(14, 'M32 32C26.500 22 27.500 8 32 4C36.500 8 37.500 22 32 32Z', 'fill="url(#a)"')}${ring(14, 'M32 32C28 24 28.500 13 32 9.500C35.500 13 36 24 32 32Z', 'fill="url(#a)"', .5)}</g><circle cx="32" cy="32" r="9.500" fill="#5a3418"/><circle cx="32" cy="32" r="9.500" fill="none" stroke="#2f1a0c" stroke-width="2.400" stroke-dasharray="1.500 1.700"/><circle cx="32" cy="32" r="5.500" fill="none" stroke="#d99a3c" stroke-width="2" stroke-dasharray="1.200 1.700"/><circle cx="32" cy="32" r="2" fill="#2f1a0c"/>`),
  svg(lin('a', '#8fd47c', '#1f7a45') + lin('b', '#5fb866', '#14603a'), `<path d="M55 7C28 7 8 20 9 41c.3 8 5 14 13 15C44 58 57 36 55 7Z" fill="url(#a)" stroke="#12512f" stroke-width="1"/><path d="M55 7C48 24 36 40 22 56 44 58 57 36 55 7Z" fill="url(#b)"/><path d="M9 60C20 42 36 24 53 9M22 43 14 31M30 33 25 18M38 24.500 37 12M22 43l17 4M30 33l19 1M38 24.500 53 22" fill="none" stroke="#d9f2c4" stroke-opacity=".75" stroke-width="1.500" stroke-linecap="round"/>`),
  svg(lin('a', '#c9efff', '#1c78b8') + rad('b', '#ffffff', '#ffffff', '#ffffff'), `<path d="M32 4C41 17 52 27 52 40a20 20 0 0 1-40 0C12 27 23 17 32 4Z" fill="url(#a)" stroke="#145a8c" stroke-width="1"/><path d="M32 57c9 0 16-6 17.500-14C45 50 24 52 15 45c2 7 9 12 17 12Z" fill="#8fdcff" opacity=".55"/><path d="M20 39c0-7 4-12 8-17" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="21.500" cy="46" r="2.200" fill="#fff" opacity=".85"/>`),
  svg(rad('a', '#efe3ff', '#8a5bd0', '#5a2fa0'), `<g stroke="#43207f" stroke-width=".9">${ring(5, 'M32 33C19 27 17 14 32 3C47 14 45 27 32 33Z', 'fill="url(#a)"')}</g>${ring(5, 'M32 30V13M32 25l-3.500-6M32 25l3.500-6', 'fill="none" stroke="#e6d6ff" stroke-opacity=".7" stroke-width="1.100" stroke-linecap="round"')}${ring(5, 'M32 32V25', 'stroke="#ffd66b" stroke-width="2.200" stroke-linecap="round"', .5)}<circle cx="32" cy="32" r="3.400" fill="#ffe08a"/>`),
  svg(lin('a', '#ffb45e', '#d9480f') + lin('b', '#ff8a3c', '#b8360a') + lin('c', '#6fbf6a', '#1f6e3d'), `<path d="M32 44C31 52 32 57 32 61" stroke="#2b7a43" stroke-width="4" stroke-linecap="round"/><path d="M32 60C20 59 14 52 12 43c10 1 18 7 20 17ZM32 60c12-1 18-8 20-17-10 1-18 7-20 17Z" fill="url(#c)" stroke="#175230" stroke-width=".8"/><path d="M13 9c-3 18-1 36 19 38C52 45 54 27 51 9 45 12 41 16 39 21 38 14 35 8 32 4 29 8 26 14 25 21 23 16 19 12 13 9Z" fill="url(#b)" stroke="#8f2c08" stroke-width="1"/><path d="M32 4C23 14 19 33 32 47 45 33 41 14 32 4Z" fill="url(#a)" stroke="#a53a0c" stroke-width=".8"/><path d="M28 18c-3 8-2 16 2 22" fill="none" stroke="#ffe3b8" stroke-width="2" stroke-linecap="round" opacity=".7"/>`),
];
const HUES = ['#e8506f', '#f5c04a', '#63c06b', '#5db9ee', '#9a6de0', '#f5803a'];
export const RAIN = svg(rad('w', '#fff', '#f6f1ff', '#fff'), `${ring(12, 'M32 32C25 22 26 8 32 3C38 8 39 22 32 32Z', '', 0).replace(/<path/g, () => `<path stroke="#fff" stroke-width="1" fill="hsl(${(ring.h = ((ring.h || 0) + 30) % 360)} 78% 66%)"`)}${ring(12, 'M32 32C28 25 28.500 17 32 13C35.500 17 36 25 32 32Z', 'fill="#fff" fill-opacity=".85"', .5)}<circle cx="32" cy="32" r="5" fill="#ffd66b"/>`);
export const STONE = [1, 2].map(hp => svg(lin('a', '#b9beb9', '#5f6863'), `<path d="M8 40C6 26 17 13 31 12c15-1 26 10 26 25 0 11-9 17-25 17S10 51 8 40Z" fill="url(#a)" stroke="#444c48" stroke-width="1.200"/><path d="M17 26c4-5 9-8 15-8" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>${hp === 1 ? '<path d="M30 13l4 11-6 7 7 8-3 14M34 24l10 5M28 31l-9 5" fill="none" stroke="#2f3633" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M14 45c8 5 28 5 37-1-3 8-10 10-19 10s-16-3-18-9Z" fill="#6f9a5c"/>'}`));
export const uri = s => 'data:image/svg+xml,' + encodeURIComponent(s);
export const SOIL = svg('', '<rect x="4" y="4" width="56" height="56" rx="8" fill="#a8794c"/><path d="M4 26l16 4 8-12 14 5 18-6M20 30l4 16-10 14M24 46l18 2 6 12M42 23l2 25" fill="none" stroke="#6d4828" stroke-width="3" stroke-linejoin="round"/>');

/* ---------- ხმა ---------- */
let ac, wire; const quiet = () => localStorage.mute === '1';
function tone(f, len = .16, { type = 'sine', vol = .16, to = f, at = 0 } = {}) {
  if (quiet() || !ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(wire); o.start(t); o.stop(t + len + .02);
}
function noise(len, from, to, vol = .2) {
  if (quiet() || !ac) return; const b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f).connect(g).connect(wire); s.start();
}
const wake = () => { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); wire = ac.createDynamicsCompressor(); wire.connect(ac.destination); } ac.resume(); } catch {} };
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
const SFX = {
  pop: c => { const f = SCALE[Math.min(c - 1, 8)]; tone(f, .22, { vol: .15 }); tone(f * 1.5, .18, { vol: .07, at: .05 }); noise(.09, 1800, 900, .07); },
  line: () => { noise(.35, 500, 5200, .2); tone(320, .3, { to: 1300, vol: .08, type: 'triangle' }); }, bomb: () => { tone(150, .4, { to: 42, vol: .4 }); noise(.4, 1600, 160, .28); }, rain: () => SCALE.forEach((f, i) => tone(f, .28, { at: i * .045, vol: .09 })),
  no: () => tone(210, .16, { to: 150, vol: .12, type: 'triangle' }), born: () => { tone(880, .2, { to: 1320, vol: .1 }); }, crack: () => noise(.14, 2600, 700, .22), wet: () => tone(700, .13, { to: 1100, vol: .06 }),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .5, { at: i * .1, vol: .14, type: 'triangle' })), lose: () => [440, 392, 330].forEach((f, i) => tone(f, .4, { at: i * .17, vol: .11, type: 'triangle' })),
};
const buzz = ms => { if (!quiet()) navigator.vibrate?.(ms); };

/* ---------- თამაში ---------- */
const out = t => 1 - (1 - t) ** 3, back = t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2, bounce = t => t < .72 ? (t / .72) ** 2 : 1 - .055 * Math.sin((t - .72) / .28 * Math.PI), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), R = (a, b) => a + Math.random() * (b - a);
const WORDS = ['', '', 'კარგია', 'შესანიშნავია', 'ბრწყინვალეა', 'დაუჯერებელია'];
/* el: canvas; on: goals(left, moves, score), end(შედეგი) */
const pic = u => { const i = new Image(); i.src = u; return i.decode().then(() => i); };
const ROWS = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, r: 6, s2: 7, s1: 8, soil: 9, h: 10, b: 11 }, FR = 12;
export const FLORA = ['lav', 'hydra', 'rosem', 'lemon', 'rose', 'fern', 'mandar', 'azal', 'geran', 'hibis', 'lily', 'tulip', 'narc', 'viol', 'chrys', 'petu', 'monstera', 'carn'];
/* gems.webp და flora.webp: src/art.mjs-ით წინასწარ დახატული 3D ნაწილები და მცენარეები. თუ ვერ ჩაიტვირთა, SVG რჩება */
export function createPlay(cv, { calm, on, bg }) {
  const c = cv.getContext('2d'); let G = null, L, busy = false, over = true, raf = 0, last = 0, T = 0, S = 40, ox = 0, oy = 0, w = 0, h = 0, D = 1, tw = [], bits = [], fx = [], texts = [], view = new Map(), sel = -1, down = null, shake = 0, idle = 0, tip = null, run = 0, wetT = [];
  let big = null, sheet = null, cell = 0, board = null, flora = null, theme = 0, bgKey = '', yard = null, motes = [], glint = 1;
  const img = {}, spr = {}; const ready = Promise.all([...ART.map((s, i) => [i, s]), ['r', RAIN], ['s1', STONE[0]], ['s2', STONE[1]], ['soil', SOIL]].map(([k, s]) => { const i = img[k] = new Image(); i.src = uri(s); return i.decode(); }).concat(pic('gems.webp').then(i => { big = i; }), pic('flora.webp').then(i => { const q = i.width / 6; flora = Object.fromEntries(FLORA.map((k, n) => { const e = document.createElement('canvas'); e.width = e.height = q; e.getContext('2d').drawImage(i, n % 6 * q, (n / 6 | 0) * q, q, q, 0, 0, q, q); return [k, e]; })); })));
  const px = i => [ox + (i % W + .5) * S, oy + ((i / W | 0) + .5) * S];
  function size() {
    const r = cv.getBoundingClientRect(); if (!r.width) return; w = r.width; h = r.height; D = Math.min(devicePixelRatio || 1, 2); cv.width = w * D; cv.height = h * D;
    S = Math.floor(Math.min((w - 20) / W, (h - 16) / H, 74)); ox = (w - S * W) / 2; oy = Math.max(6, (h - S * H) / 2);
    const px = Math.min(180, Math.round(S * D * 1.14)); if (big && px !== cell) { sheet = document.createElement('canvas'); cell = px; sheet.width = px * FR; sheet.height = px * 12; const g = sheet.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, sheet.width, sheet.height); }
    board = tray(w, h, D, ox, oy, S, W, H); paintBack();
    for (const k in img) { const q = spr[k] = document.createElement('canvas'), m = Math.round(S * D * (k === 'soil' ? 1 : .86)); q.width = q.height = m; const g = q.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img[k], 0, 0, m, m); }
  }
  function paintBack() {
    const r = bg.getBoundingClientRect(), key = [!!flora, theme, r.width, r.height, D].join(); if (key === bgKey || !r.width) return; bgKey = key; 
    const q = Math.min(D, 1.75); yard = garden(r.width, r.height, theme, flora, q); bg.width = yard.width; bg.height = yard.height; bg.getContext('2d').drawImage(yard, 0, 0); on.edge?.(yard.edge);
    motes = Array.from({ length: calm ? 0 : 26 }, () => ({ x: Math.random(), y: Math.random(), p: R(0, 9), v: R(.004, .014), s: R(1, 2.6) }));
  }
  const gem = (k, f, x, y, s) => c.drawImage(sheet, f * cell, ROWS[k] * cell, cell, cell, x - s / 2, y - s / 2, s, s);
  const blobS = document.createElement('canvas'); blobS.width = blobS.height = 64; { const g = blobS.getContext('2d'), l = g.createRadialGradient(32, 32, 0, 32, 32, 32); l.addColorStop(0, 'rgba(0,14,8,.75)'); l.addColorStop(.5, 'rgba(0,14,8,.42)'); l.addColorStop(1, 'rgba(0,14,8,0)'); g.fillStyle = l; g.fillRect(0, 0, 64, 64); }
  // აფეთქების ფურცელი: ჩრდილიანი და მოღუნული
  const petS = {}, petOf = col => petS[col] ||= (() => { const q = document.createElement('canvas'); q.width = 48; q.height = 30; const g = q.getContext('2d'), l = g.createLinearGradient(0, 2, 0, 28); l.addColorStop(0, '#fff'); l.addColorStop(.28, col); l.addColorStop(1, col); g.fillStyle = l; const s = new Path2D('M2 16C8 2 34 -1 46 13C38 30 12 32 2 16Z'); g.fill(s); g.clip(s); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(24, 32, 26, 12, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(5, 16); g.quadraticCurveTo(24, 9, 42, 13); g.stroke(); return q; })();
  // tween: ობიექტის თვისება დროთა განმავლობაში იცვლება
  const to = (o, p, ms, ease = out, wait = 0) => new Promise(done => { tw.push({ o, p, from: null, t: -wait, ms, ease, done }); });
  const rest = ms => to({}, {}, ms), V = (p, i) => { let v = view.get(p.id); if (!v) { const [x, y] = [i % W, i / W | 0]; view.set(p.id, v = { x, y, s: 1, a: 1, r: 0, dx: 0, q: 0, sp: 0 }); } v.p = p; return v; };
  const petals = (x, y, col, n, pow = 1) => { if (calm) n = Math.min(n, 2); for (let i = 0; i < n && bits.length < 420; i++) { const a = R(0, 6.3), v = R(50, 210) * pow; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, r: R(0, 6), vr: R(-7, 7), s: R(.1, .2) * S, f: R(4, 11), t: 0, life: R(.45, .95), c: col }); } };
  const glow = (x, y, col, r, ms = .4) => fx.push({ k: 'ring', x, y, c: col, r, t: 0, life: ms });
  const word = (t, x, y, big) => { const o = { t, x, y, s: .4, a: 1, big }; texts.push(o); to(o, { s: 1 }, 260, back); to(o, { y: y - (big ? 26 : 34), a: 0 }, 520, out, big ? 620 : 300).then(() => { texts = texts.filter(q => q !== o); }); };

  async function clearStep(q) {
    // აფეთქებების ეფექტები
    for (const f of q.fx) {
      const [x, y] = px(f.i), col = HUES[f.k] || '#fff';
      if (f.t === 'h' || f.t === 'v') { fx.push({ k: 'beam', dir: f.t, x, y, c: col, t: 0, life: .42 }); for (const i of f.cells) petals(...px(i), col, 2, .7); SFX.line(); shake = Math.max(shake, 4); }
      else if (f.t === 'b' || f.t === 'b2' || f.t === 'all') { const r = f.t === 'b' ? 1.9 : f.t === 'b2' ? 3.2 : 6.5; glow(x, y, '#fff1c9', S * r, .5); glow(x, y, col, S * r * .7, .38); petals(x, y, '#ffd98a', 26, 1.7); SFX.bomb(); buzz(40); shake = Math.max(shake, f.t === 'b' ? 8 : 14); }
      else if (f.t === 'r') { SFX.rain(); fx.push({ k: 'rays', x, y, to: f.cells.map(px), c: col, t: 0, life: .55 }); buzz(30); shake = Math.max(shake, 5); }
    }
    if (q.fx.some(f => f.t === 'r')) await rest(300); else if (q.fx.length) await rest(70);
    const all = []; let sx = 0, sy = 0;
    for (const { i, p } of q.gone) { const v = V(p, i), [x, y] = px(i), col = HUES[p.k] || '#fff'; sx += x; sy += y; petals(x, y, col, q.gone.length > 14 ? 4 : 8); glow(x, y, col, S * .62, .3); all.push(to(v, { s: 1.22 }, 60).then(() => to(v, { s: 0, a: 0, r: .8 }, 150)).then(() => view.delete(p.id))); }
    for (const { i, id, hp } of q.broke) { const [x, y] = px(i); petals(x, y, '#aab2ac', 9, .9); SFX.crack(); if (!hp) { const v = view.get(id); if (v) all.push(to(v, { s: 0, a: 0 }, 150).then(() => view.delete(id))); } else { const v = view.get(id); if (v) v.p = G.g[i]?.id === id ? G.g[i] : { ...v.p, hp }; } }
    for (const i of q.wet) { wetT[i] = 1; soilView[i]--; petals(...px(i), '#7fd0f5', 5, .7); } if (q.wet.length) SFX.wet();
    for (const { i, p } of q.born) { const v = V(p, i); v.s = 0; all.push(to(v, { s: 1 }, 300, back, 90)); glow(...px(i), '#fff3c4', S * .95, .5); SFX.born(); }
    SFX.pop(q.combo); on.goals(q.left, G.moves, soilView, count());
    if (q.gone.length) { const x = sx / q.gone.length, y = sy / q.gone.length; word('+' + q.pts, x, y); if (q.combo > 1) word(WORDS[Math.min(q.combo, 5)], w / 2, oy + S * 3.4, true); }
    await Promise.all(all);
  }
  let soilView = [], stones = 0; const count = () => [...view.values()].filter(v => v.p.k === -2 && v.s > .5).length;
  async function play(steps) {
    const me = run;
    for (const q of steps) {
      if (me !== run) return;
      if (q.type === 'swap') { const A = G0[q.a], B = G0[q.b]; const a = view.get(A), b = view.get(B); a.sp = b.sp = .5; tone(420, .09, { to: 560, vol: .06 }); await Promise.all([to(a, { x: q.b % W, y: q.b / W | 0 }, 150), to(b, { x: q.a % W, y: q.a / W | 0 }, 150)]); }
      else if (q.type === 'clear') await clearStep(q);
      else if (q.type === 'fall') await Promise.all(q.moves.map(({ p, from, to: i, fresh }) => { let v = view.get(p.id); if (!v) { v = V(p, i); v.x = i % W; v.y = from; } v.p = p; const y = i / W | 0; return to(v, { y }, 150 + 52 * Math.min(6, y - from), bounce, (i % W) * 7).then(() => land(v)); }));
      else if (q.type === 'turn') { for (const { i, p } of q.turn) { const v = view.get(p.id) || V(p, i); v.p = p; to(v, { s: 1.3 }, 90).then(() => to(v, { s: 1 }, 160)); glow(...px(i), HUES[p.k], S * .8, .4); if (q.end) { SFX.born(); await rest(90); } } SFX.born(); await rest(280); }
      else if (q.type === 'shuffle') { word('არეულია', w / 2, h / 2, true); await Promise.all([...view.values()].map(v => to(v, { s: 0 }, 200))); view.clear(); q.g.forEach((p, i) => { V(p, i).s = 0; }); await Promise.all([...view.values()].map((v, i) => to(v, { s: 1 }, 260, back, i * 5))); }
    }
  }
  // დაცემისას ნაწილი წამით იბრტყელება
  const land = v => { v.q = .13; to(v, { q: 0 }, 260, back); };
  let G0 = [];
  async function swap(a, b) {
    if (busy || over || a < 0 || b < 0 || !near(a, b)) return; sel = -1; tip = null; idle = 0; busy = true; const me = run; G0 = G.g.map(p => p.id);
    const va = view.get(G0[a]), vb = view.get(G0[b]), steps = G.swap(a, b);
    if (!steps) { SFX.no(); const pa = { x: va.x, y: va.y }, pb = { x: vb.x, y: vb.y }; if (va.p.k !== -2 && vb.p.k !== -2) { await Promise.all([to(va, pb, 110), to(vb, pa, 110)]); await Promise.all([to(va, pa, 130), to(vb, pb, 130)]); } if (me === run) busy = false; return; }
    on.goals(null, G.moves, soilView, count()); await play(steps); if (me !== run) return;
    if (G.done()) {
      over = true; const spare = G.moves; word('ყველაფერი აყვავდა', w / 2, h / 2, true); SFX.win(); buzz([30, 60, 30]); await rest(900); if (me !== run) return; await play(G.finale()); if (me !== run) return; for (let i = 0; i < 5; i++) { petals(R(ox, ox + S * W), R(oy, oy + S * 4), HUES[i], 22, 1.6); await rest(130); }
      await rest(350); if (me === run) on.end({ won: true, stars: spare >= L.moves * .3 ? 3 : spare >= L.moves * .12 ? 2 : 1, score: G.score });
    } else if (G.moves <= 0) { over = true; SFX.lose(); await rest(450); if (me === run) on.end({ won: false, score: G.score }); }
    if (me === run) busy = false;
  }

  /* ---------- კადრი ---------- */
  const arrow = (x, y, a, q) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(q, 0); c.lineTo(-q * .5, -q * .85); c.lineTo(-q * .5, q * .85); c.closePath(); c.fillStyle = '#fff'; c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1.2; c.fill(); c.stroke(); c.restore(); };
  function flower(v) {
    const { p } = v, x = ox + (v.x + .5 + v.dx) * S, y = oy + (v.y + .5) * S; if (v.a <= 0 || v.s <= 0) return; const m = S * .86 * v.s; c.globalAlpha = v.a * clamp(v.y + 1, 0, 1);
    if (sheet) {
      const id = p.k === -1 ? 'r' : p.k === -2 ? 's' + p.hp : p.k, up = sel >= 0 && G?.g[sel]?.id === p.id ? 1 : 0, z = S * 1.14 * v.s * (1 + up * .1), beat = Math.sin(T * 4) * .5 + .5, yy = y - up * S * .06;
      const f = up || v.dx ? Math.floor(T * 13) % FR : v.r ? Math.floor(v.r * 14) % FR : v.sp > 0 ? Math.floor((1 - v.sp) * FR * .999) % FR : 0;
      c.drawImage(blobS, x - z * .44, y + z * .2, z * .88, z * (.34 + up * .06));
      if (p.s === 'b') { const q = z * (1.16 + beat * .05); c.globalCompositeOperation = 'lighter'; c.globalAlpha = v.a * (.35 + beat * .25); const l = c.createRadialGradient(x, y, z * .1, x, y, z * .62); l.addColorStop(0, '#ffcf6b'); l.addColorStop(1, 'rgba(255,170,40,0)'); c.fillStyle = l; c.fillRect(x - z, y - z, z * 2, z * 2); c.globalCompositeOperation = 'source-over'; c.globalAlpha = v.a; c.save(); c.translate(x, yy); c.rotate(T * .8); gem('b', 0, 0, 0, q * .86); c.restore(); }
      if (p.s === 'h' || p.s === 'v') { c.save(); c.translate(x, y); if (p.s === 'v') c.rotate(Math.PI / 2); c.globalCompositeOperation = 'lighter'; const l = c.createLinearGradient(-S / 2, 0, S / 2, 0); l.addColorStop(0, 'rgba(255,214,120,0)'); l.addColorStop(.5, `rgba(255,224,150,${.5 + beat * .35})`); l.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = l; c.fillRect(-S / 2, -S * .2, S, S * .4); c.restore(); }
      c.save(); c.translate(x, yy + z * v.q * .4); c.scale(1 + v.q, 1 - v.q); c.rotate(v.r * .6 + (p.s === 'r' ? T * .6 : 0)); gem(id, f, 0, 0, z * (p.s === 'b' ? .86 : p.s === 'h' || p.s === 'v' ? .84 : 1)); c.restore();
      if (p.s === 'h' || p.s === 'v') { c.save(); c.translate(x, yy); if (p.s === 'v') c.rotate(Math.PI / 2); gem('h', 0, 0, 0, z * (.94 + beat * .06)); c.restore(); }
      c.globalAlpha = 1; return;
    }
    const im = spr[p.k === -1 ? 'r' : p.k === -2 ? 's' + p.hp : p.k], beat = Math.sin(T * 4) * .5 + .5;
    if (p.s === 'b') { const g = c.createRadialGradient(x, y, m * .2, x, y, m * .72); g.addColorStop(0, '#fff6d0'); g.addColorStop(1, 'rgba(255,214,107,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, m * (.62 + beat * .1), 0, 7); c.fill(); }
    if (p.s === 'h' || p.s === 'v') { c.save(); c.translate(x, y); if (p.s === 'v') c.rotate(Math.PI / 2); const g = c.createLinearGradient(-S / 2, 0, S / 2, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-S / 2, -S * .16, S, S * .32); c.restore(); }
    c.save(); c.translate(x, y); c.rotate(v.r + (p.s === 'r' ? T * .7 : 0)); if (!v.r && p.k !== -2 && !p.s) { c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0, m * .43, m * .3, m * .07, 0, 0, 7); c.fill(); } c.drawImage(im, -m / 2, -m / 2, m, m); c.restore();
    if (p.s === 'h' || p.s === 'v') { const q = S * (.4 + beat * .05), z = S * .1; if (p.s === 'h') { arrow(x - q, y, Math.PI, z); arrow(x + q, y, 0, z); } else { arrow(x, y - q, -Math.PI / 2, z); arrow(x, y + q, Math.PI / 2, z); } }
    if (p.s === 'b') { c.strokeStyle = '#fff'; c.lineWidth = 2.2; c.setLineDash([S * .13, S * .1]); c.lineDashOffset = -T * 16; c.beginPath(); c.arc(x, y, m * .5, 0, 7); c.stroke(); c.setLineDash([]); }
    c.globalAlpha = 1;
  }
  function draw() {
    if (!spr.soil) { size(); if (!spr.soil) return; }
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, w, h); c.save(); if (shake > .3 && !calm) c.translate(R(-shake, shake), R(-shake, shake) * .7);
    if (yard) { const b = bg.getBoundingClientRect(), r = cv.getBoundingClientRect(), [sx, sy] = yard.sun, Y = sy - (r.top - b.top), th = THEMES[theme]; // მზის სხივები ნელა ირხევა
      c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const a = Math.PI * (.22 + i * .14) + Math.sin(T * .13 + i * 2) * .05, q = .035 + .02 * Math.sin(T * .3 + i), l = Math.max(w, h) * 1.3, z = c.createRadialGradient(sx, Y, 0, sx, Y, l * .75); z.addColorStop(0, th.sun); z.addColorStop(1, 'rgba(255,255,255,0)'); c.globalAlpha = th.moon ? .06 : .13; c.fillStyle = z; c.beginPath(); c.moveTo(sx, Y); c.lineTo(sx + Math.cos(a - q) * l, Y + Math.sin(a - q) * l); c.lineTo(sx + Math.cos(a + q) * l, Y + Math.sin(a + q) * l); c.fill(); }
      c.fillStyle = th.mote; for (const m of motes) { const y = (1 - (m.y + T * m.v) % 1) * h, x = (m.x + Math.sin(T * .4 + m.p) * .03) * w; c.globalAlpha = (.35 + .35 * Math.sin(T * 1.7 + m.p)) * (th.moon ? 1.3 : 1); c.beginPath(); c.arc(x, y, m.s, 0, 7); c.fill(); c.globalAlpha *= .25; c.beginPath(); c.arc(x, y, m.s * 3, 0, 7); c.fill(); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
    c.drawImage(board, 0, 0, w, h);
    for (let i = 0; i < N; i++) { const [x, y] = px(i), q = S / 2 - 1.5; c.beginPath(); c.roundRect(x - q, y - q, q * 2, q * 2, 6); if (soilView[i] > 0 && sheet) { gem('soil', 0, x, y, S * 1.13); if (soilView[i] > 1) { c.fillStyle = 'rgba(45,16,0,.5)'; c.fill(); } } else if (soilView[i] > 0) { c.globalAlpha = soilView[i] > 1 ? 1 : .62; c.drawImage(spr.soil, x - S / 2, y - S / 2, S, S); c.globalAlpha = 1; if (soilView[i] > 1) { c.strokeStyle = 'rgba(40,20,8,.75)'; c.lineWidth = 3; c.beginPath(); c.roundRect(x - q + 2, y - q + 2, q * 2 - 4, q * 2 - 4, 6); c.stroke(); } } if (wetT[i] > 0) { c.fillStyle = `rgba(110,200,240,${wetT[i] * .5})`; c.fill(); } }
    if (sel >= 0) { const [x, y] = px(sel), q = S / 2 - 2; c.strokeStyle = '#f3dca0'; c.lineWidth = 2.5; c.beginPath(); c.roundRect(x - q, y - q, q * 2, q * 2, 7); c.stroke(); }
    c.save(); c.beginPath(); c.rect(ox - 6, oy - 5, S * W + 12, S * H + 12); c.clip(); for (const v of view.values()) if (v.p.k === -2) flower(v); for (const v of view.values()) if (v.p.k !== -2) flower(v); c.restore();
    c.globalCompositeOperation = 'lighter';
    for (const f of fx) { const u = f.t / f.life, a = 1 - u; if (f.k === 'ring') { c.globalAlpha = a * .8; c.strokeStyle = f.c; c.lineWidth = Math.max(1, S * .2 * a); c.beginPath(); c.arc(f.x, f.y, f.r * out(u), 0, 7); c.stroke(); }
      else if (f.k === 'beam') { const len = Math.max(w, h) * out(Math.min(1, u * 2)), t = S * .42 * a; c.globalAlpha = a; c.save(); c.translate(f.x, f.y); if (f.dir === 'v') c.rotate(Math.PI / 2); c.fillStyle = f.c; c.fillRect(-len, -t, len * 2, t * 2); c.fillStyle = '#fff'; c.fillRect(-len, -t * .4, len * 2, t * .8); c.restore(); }
      else { c.globalAlpha = a; c.lineWidth = 3 * a + 1; for (const [x, y] of f.to) { const e = out(Math.min(1, u * 2.2)); c.strokeStyle = f.c; c.beginPath(); c.moveTo(f.x, f.y); c.quadraticCurveTo((f.x + x) / 2 + (y - f.y) * .2, (f.y + y) / 2 - (x - f.x) * .2, f.x + (x - f.x) * e, f.y + (y - f.y) * e); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, S * .3 * a * e, 0, 7); c.fill(); } } }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    for (const b of bits) { const a = 1 - b.t / b.life; c.globalAlpha = Math.min(1, a * 1.6); c.save(); c.translate(b.x, b.y); c.rotate(b.r); c.scale(1, Math.cos(b.t * b.f + b.r)); c.drawImage(petOf(b.c), -b.s, -b.s * .62, b.s * 2, b.s * 1.24); c.restore(); } c.globalAlpha = 1;
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; for (const t of texts) { c.globalAlpha = Math.max(0, t.a); let f = t.big ? S * .66 : S * .36; c.font = `700 ${f}px Geo,sans-serif`; const m = c.measureText(t.t).width; if (m > w - 40) { f *= (w - 40) / m; c.font = `700 ${f}px Geo,sans-serif`; } c.save(); c.translate(clamp(t.x, 30, w - 30), t.y); c.scale(t.s, t.s); c.strokeStyle = 'rgba(8,28,19,.85)'; c.lineWidth = f * .22; c.strokeText(t.t, 0, 0); c.fillStyle = t.big ? '#f6dfa4' : '#fff'; c.fillText(t.t, 0, 0); c.restore(); } c.globalAlpha = 1; c.restore();
  }
  function step(dt) {
    T += dt; shake *= Math.exp(-dt * 9);
    const live = tw; tw = []; for (const q of live) { q.t += dt * 1000; if (q.t < 0) { tw.push(q); continue; } q.from ||= Object.fromEntries(Object.keys(q.p).map(k => [k, q.o[k]])); const u = Math.min(1, q.t / q.ms), e = u >= 1 ? 1 : q.ease(u); for (const k in q.p) q.o[k] = q.from[k] + (q.p[k] - q.from[k]) * e; if (u < 1) tw.push(q); else q.done(); }
    bits = bits.filter(b => { b.t += dt; b.vy += 420 * dt; b.vx *= Math.exp(-dt * 1.6); b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; return b.t < b.life; }); fx = fx.filter(f => (f.t += dt) < f.life); wetT = wetT.map(v => Math.max(0, v - dt * 1.7));
    for (const v of view.values()) if (v.sp > 0) v.sp = Math.max(0, v.sp - dt * 1.4); if (!calm && (glint -= dt) < 0) { glint = R(.25, .8); const a = [...view.values()], v = a[Math.random() * a.length | 0]; if (v && v.sp <= 0) v.sp = 1; } // ხან ერთი ირხევა, ხან მეორე
    if (!busy && !over && !down) { idle += dt; if (idle > 6 && !tip) tip = G.hint(); } if (tip && !busy) { const s = Math.sin(T * 7) * .06; for (const i of tip) { const v = view.get(G.g[i]?.id); if (v) v.dx = Math.floor(idle / 2) % 2 ? 0 : s; } } else for (const v of view.values()) v.dx = 0;
  }
  const loop = ms => { raf = requestAnimationFrame(loop); const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; step(dt); draw(); };
  const go = () => { if (!raf && G) { last = performance.now(); raf = requestAnimationFrame(loop); } }, halt = () => { cancelAnimationFrame(raf); raf = 0; };
  document.addEventListener('visibilitychange', () => document.hidden ? halt() : go());
  new ResizeObserver(() => { if (G) { size(); draw(); } }).observe(cv);

  /* ---------- შეხება: გადასმა ან ორი დაჭერა ---------- */
  const under = e => { const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left - ox) / S), y = Math.floor((e.clientY - r.top - oy) / S); return x >= 0 && y >= 0 && x < W && y < H ? y * W + x : -1; };
  cv.addEventListener('pointerdown', e => { wake(); if (busy || over) return; const i = under(e); if (i < 0) { sel = -1; return; } idle = 0; tip = null; if (sel >= 0 && near(sel, i)) { swap(sel, i); down = null; return; } down = { i, x: e.clientX, y: e.clientY }; sel = G.g[i].k === -2 ? -1 : i; try { cv.setPointerCapture(e.pointerId); } catch {} });
  cv.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < S * .36) return; const { i } = down, x = i % W, y = i / W | 0; down = null; const j = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? (x < W - 1 ? i + 1 : -1) : x ? i - 1 : -1) : dy > 0 ? (y < H - 1 ? i + W : -1) : y ? i - W : -1; if (j >= 0) swap(i, j); });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { down = null; });

  return {
    async start(n) {
      const me = ++run; wake(); theme = Math.floor(n / 10) % 4; L = levelOf(n); G = createGame(L); soilView = [...G.soil]; tw = []; bits = []; fx = []; texts = []; wetT = Array(N).fill(0); view = new Map(); sel = -1; tip = null; idle = 0; busy = true; over = false; await ready.catch(console.error); if (me !== run) return; size();
      G.g.forEach((p, i) => { const v = V(p, i); v.y -= H + 1; to(v, { y: i / W | 0 }, 520, bounce, (H - (i / W | 0)) * 34 + i % W * 16); }); on.goals(G.left, G.moves, soilView, G.g.filter(p => p.k === -2).length); go(); await rest(860); if (me === run) busy = false;
    },
    more(n) { G.moves += n; over = false; busy = false; on.goals(null, G.moves, soilView, count()); },
    icon(k) { if (!sheet) return ''; const q = document.createElement('canvas'); q.width = q.height = 96; const g = q.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(sheet, 0, ROWS[k] * cell, cell, cell, 0, 0, 96, 96); return q.toDataURL(); },
    get edge() { return yard?.edge; },
    stop() { run++; halt(); G = null; over = true; tw = []; },
    get touched() { return !!G && !over && G.moves < L.moves; }, get active() { return !!G; }, dev: { get G() { return G; }, swap, get busy() { return busy; } },
  };
}
