// „ყვავილობანას“ ფონი: ბაღი რამდენიმე ფენად. ერთხელ იხატება, მერე მხოლოდ მსუბუქი ნაწილაკები მოძრაობს
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const rng = s => () => { s = s * 16807 % 2147483647; return s / 2147483647; };
export const THEMES = [
  { top: '#5fa3bf', mid: '#bfe0d4', low: '#fbeec6', sun: '#fff3c4', at: [.76, .17], far: '#9fc3b4', near: '#4f8d63', g1: '#6fa653', g2: '#1f5230', tint: null, mote: '#fff6cf' },
  { top: '#54407c', mid: '#d9788a', low: '#ffcf8f', sun: '#ffe2a0', at: [.3, .2], far: '#b0758b', near: '#5b5a68', g1: '#8a8a48', g2: '#2f4a2c', tint: 'rgba(255,140,90,.2)', mote: '#ffd9a0' },
  { top: '#0b1738', mid: '#24497a', low: '#6d9bb0', sun: '#eaf3ff', at: [.74, .16], moon: 1, far: '#3a5f80', near: '#1c3d4e', g1: '#3a7a5e', g2: '#123a30', tint: 'rgba(30,60,130,.36)', mote: '#d9ff9a' },
  { top: '#7fa7a0', mid: '#e6d9b0', low: '#f8e6bd', sun: '#fff0c0', at: [.5, .16], far: '#c2b98a', near: '#8a7a3f', g1: '#a39a45', g2: '#3a4a20', tint: 'rgba(255,190,80,.16)', mote: '#ffe39a' },
];
const soften = (src, k) => { const a = canvas(src.width / k, src.height / k), g = a.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, a.width, a.height); const b = canvas(a.width, a.height), q = b.getContext('2d'); for (const [x, y] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) { q.globalAlpha = 1 / (q.n = (q.n || 0) + 1); q.drawImage(a, x, y); } return b; };
/* sprite: {kind: canvas} ქოთნის გარეშე მცენარეები. ძირი სურათის ქვედა კიდეზეა */
export function garden(w, h, theme, flora, D) {
  const T = THEMES[theme], out = canvas(w * D, h * D), r = rng(theme * 97 + 11), R = (a, b) => a + r() * (b - a);
  const layer = (k, f) => { const c = canvas(w * D, h * D), g = c.getContext('2d'); g.scale(D, D); f(g); const s = k > 1 ? soften(c, k) : c; o.drawImage(s, 0, 0, w, h); };
  const o = out.getContext('2d'); o.scale(D, D); o.imageSmoothingQuality = 'high'; const S = Math.max(w, h * .52), hor = h * .33;
  let l = o.createLinearGradient(0, 0, 0, hor * 1.1); l.addColorStop(0, T.top); l.addColorStop(.62, T.mid); l.addColorStop(1, T.low); o.fillStyle = l; o.fillRect(0, 0, w, h);
  if (T.moon) for (let i = 0; i < 70; i++) { o.fillStyle = `rgba(255,255,255,${R(.25, .9)})`; const q = R(.4, 1.2); o.beginPath(); o.arc(R(0, w), R(0, hor * .8), q, 0, 7); o.fill(); }
  const [sx, sy] = [T.at[0] * w, T.at[1] * h], glow = (g, x, y, q, c, a) => { const z = g.createRadialGradient(x, y, 0, x, y, q); z.addColorStop(0, c); z.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = a; g.fillStyle = z; g.fillRect(x - q, y - q, q * 2, q * 2); g.globalAlpha = 1; };
  glow(o, sx, sy, S * .55, T.sun, .75); o.fillStyle = T.sun; o.beginPath(); o.arc(sx, sy, S * .042, 0, 7); o.fill();
  // ღრუბლები
  layer(4, g => { for (let i = 0; i < 5; i++) { const x = R(-.05, 1.05) * w, y = R(.09, .22) * h, q = R(.05, .1) * S; g.fillStyle = T.moon ? 'rgba(130,160,200,.35)' : 'rgba(255,255,255,.75)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + (k - 2.5) * q * .55, y - Math.sin(k / 5 * Math.PI) * q * .32, q * .5, q * .3, 0, 0, 7); g.fill(); } } });
  // შორეული გორები და ხეები
  const mix = (a, b, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t))})`; };
  for (let k = 0; k < 4; k++) layer(k < 2 ? 3 : 2, g => { const y0 = hor - S * (.12 - k * .035), c = mix(T.far, T.near, k / 3), ph = R(0, 9), Y = x => y0 + Math.sin(x / w * 4.2 + ph) * S * .022 + Math.sin(x / w * 11 + ph * 2) * S * .008; l = g.createLinearGradient(0, y0 - S * .05, 0, y0 + S * .22); l.addColorStop(0, c); l.addColorStop(1, mix(T.low, T.near, .35 + k * .2)); g.fillStyle = l; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) g.lineTo(x, Y(x)); g.lineTo(w, h); g.fill();
    for (let i = 0; i < 9 + k * 5; i++) { const x = R(0, w), y = Y(x) + 3, q = S * R(.018, .032) * (1 + k * .35); if (r() < .4) { g.fillStyle = mix(T.far, T.near, Math.min(1, k / 3 + .18)); for (let j = 0; j < 3; j++) { g.beginPath(); g.moveTo(x, y - q * (3 - j * .75)); g.lineTo(x - q * (.5 + j * .18), y - q * (1.6 - j * .75)); g.lineTo(x + q * (.5 + j * .18), y - q * (1.6 - j * .75)); g.fill(); } } else { const z = g.createRadialGradient(x - q * .4, y - q * 1.6, 0, x, y - q * 1.1, q * 1.3); z.addColorStop(0, mix(T.far, T.near, k / 3 * .7)); z.addColorStop(1, mix(T.far, T.near, Math.min(1, k / 3 + .25))); g.fillStyle = z; for (const [a, b, m] of [[0, 1.35, .85], [-.6, .95, .62], [.6, .95, .62]]) { g.beginPath(); g.arc(x + a * q, y - b * q, q * m, 0, 7); g.fill(); } } } });
  // მდელო და ბილიკი
  layer(1, g => { l = g.createLinearGradient(0, hor, 0, h); l.addColorStop(0, T.g1); l.addColorStop(1, T.g2); g.fillStyle = l; g.beginPath(); g.moveTo(0, hor + 5); for (let x = 0; x <= w; x += 8) g.lineTo(x, hor + 5 + Math.sin(x / w * 5) * 4); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    for (let i = 0; i < 1500; i++) { const u = r() ** .7, y = hor + 8 + u * (h - hor), x = R(0, w), q = 2 + u * 13; g.strokeStyle = r() < .5 ? `rgba(225,245,150,${R(.05, .2)})` : `rgba(8,40,20,${R(.08, .25)})`; g.lineWidth = .5 + u * 1.3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R(-1, 1) * q * .3, y - q * .6, x + R(-1, 1) * q * .7, y - q); g.stroke(); } });
  const put = (g, k, x, y, s, flip) => { const c = flora?.[k]; if (!c) return; g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); g.drawImage(c, -s / 2, -s * .93, s, s); g.restore(); };
  const rows = [[['lav', 'hydra', 'rosem', 'lemon', 'rose', 'fern', 'mandar', 'azal', 'geran', 'hibis'], .36, .2, 13, 2], [['rose', 'hydra', 'fern', 'lily', 'azal', 'tulip', 'lav', 'hibis'], .47, .3, 9, 1.6]];
  for (const [K, y, s, n, blur] of rows) layer(blur, g => { for (let i = 0; i < n; i++) put(g, K[(i * 7 + theme * 3) % K.length], (i + R(.2, .8)) / n * w, h * (y + R(-.008, .012)), S * s * R(.8, 1.15), i % 2); });
  // წინა ყვავილნარი: დაფის გვერდებზე და ქვემოთ
  layer(1, g => { const F = ['hydra', 'tulip', 'fern', 'rose', 'narc', 'hosta', 'lily', 'viol', 'azal', 'chrys', 'lav', 'petu', 'monstera', 'carn'].filter(k => flora?.[k]); if (!F.length) return; const n = Math.max(6, Math.round(w / 48)); for (const side of [0, 1]) for (let i = 0; i < 4; i++) put(g, F[(i * 5 + side * 3 + theme) % F.length], side ? w - S * .01 : S * .01, h * (.56 + i * .13), S * .46, side);
    for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(0,20,10,.18)'; const x = (i + (j ? .5 : 0) + R(-.2, .2)) / (n - 1) * w, y = h * (j ? 1.035 : .985); g.beginPath(); g.ellipse(x, y, S * .09, S * .02, 0, 0, 7); g.fill(); put(g, F[(i * 3 + j * 5 + theme * 2) % F.length], x, y, S * R(.4, .52), (i + j) % 2); } });
  // ზედა კუთხეებში ახლო ფოთლები, ოდნავ გადღაბნილი
  layer(2.5, g => { for (const s of [0, 1]) for (const [x, y, a, z, k] of [[-.02, -.015, 2.5, .5, 'monstera'], [.2, -.05, 3.0, .34, 'fern'], [-.05, .13, 2.0, .3, 'fern']]) { const c = flora?.[k]; if (!c) continue; g.save(); g.translate(s ? w - x * S : x * S, y * h); g.scale(s ? -1 : 1, 1); g.rotate(a); g.drawImage(c, -z * S / 2, -z * S * .93, z * S, z * S); g.restore(); } });
  if (T.tint) { l = o.createLinearGradient(0, hor * .8, 0, hor * 1.5); l.addColorStop(0, T.moon ? '#fff' : 'rgba(255,255,255,0)'); l.addColorStop(1, T.moon ? '#8fa6d6' : T.tint); o.globalCompositeOperation = T.moon ? 'multiply' : 'soft-light'; o.fillStyle = l; o.fillRect(0, 0, w, h); o.globalCompositeOperation = 'source-over'; }
  glow(o, sx, sy, S * .4, T.sun, .4);
  // ტექსტი რომ იკითხებოდეს
  l = o.createLinearGradient(0, 0, 0, h * .17); l.addColorStop(0, 'rgba(8,28,24,.5)'); l.addColorStop(1, 'rgba(8,28,24,0)'); o.fillStyle = l; o.fillRect(0, 0, w, h * .17);
  l = o.createRadialGradient(w / 2, h * .5, S * .3, w / 2, h * .5, h * .72); l.addColorStop(0, 'rgba(4,20,14,0)'); l.addColorStop(1, 'rgba(4,20,14,.26)'); o.fillStyle = l; o.fillRect(0, 0, w, h);
  const p = o.getImageData(Math.round(w * D / 2), 1, 1, 1).data; out.edge = `rgb(${p[0]},${p[1]},${p[2]})`; out.sun = [sx, sy]; return out;
}

/* ხის ჩარჩო და ჩაღრმავებული უჯრები */
export function tray(w, h, D, ox, oy, S, W, H) {
  const c = canvas(w * D, h * D), g = c.getContext('2d'), r = rng(7), R = (a, b) => a + r() * (b - a), B = Math.min(9, ox - 1), x = ox - B, y = oy - 9, X = S * W + B * 2, Y = S * H + 18; g.scale(D, D);
  const box = (a, b, p, q, z) => { g.beginPath(); g.roundRect(a, b, p, q, z); };
  g.save(); g.shadowColor = 'rgba(0,14,8,.65)'; g.shadowBlur = 26 * D; g.shadowOffsetY = 12 * D; g.fillStyle = '#4e2f1a'; box(x, y, X, Y, 13); g.fill(); g.restore();
  g.fillStyle = '#3b2110'; box(x, y + 4, X, Y, 13); g.fill(); let l = g.createLinearGradient(0, y, 0, y + Y); l.addColorStop(0, '#c48a55'); l.addColorStop(.5, '#9a6538'); l.addColorStop(1, '#7a4b27'); g.fillStyle = l; box(x, y, X, Y, 13); g.fill();
  g.save(); g.clip(); for (let i = 0; i < 90; i++) { const v = r() < .5; g.strokeStyle = r() < .5 ? `rgba(60,28,8,${R(.08, .28)})` : `rgba(255,214,160,${R(.05, .2)})`; g.lineWidth = R(.4, 1.3); g.beginPath(); if (v) { const a = r() < .5 ? x + R(0, B) : x + X - R(0, B); g.moveTo(a, y); g.lineTo(a + R(-1, 1), y + Y); } else { const a = r() < .5 ? y + R(0, 9) : y + Y - R(0, 9); g.moveTo(x, a); g.lineTo(x + X, a + R(-1, 1)); } g.stroke(); } g.restore();
  g.strokeStyle = 'rgba(255,232,190,.65)'; g.lineWidth = 1.2; box(x + 1, y + 1, X - 2, Y - 2, 12); g.stroke();
  l = g.createLinearGradient(0, oy, 0, oy + S * H); l.addColorStop(0, '#12382a'); l.addColorStop(1, '#0b261d'); g.fillStyle = l; box(ox - 2, oy - 2, S * W + 4, S * H + 4, 8); g.fill(); g.save(); g.clip(); g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 12 * D; g.shadowOffsetY = 5 * D; g.strokeStyle = '#2b1709'; g.lineWidth = 4; box(ox - 4, oy - 4, S * W + 8, S * H + 8, 9); g.stroke(); g.restore();
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const a = ox + i * S + 1.5, b = oy + j * S + 1.5, q = S - 3; l = g.createLinearGradient(0, b, 0, b + q); const e = (i + j) % 2; l.addColorStop(0, e ? '#17402f' : '#1c4a37'); l.addColorStop(1, e ? '#2b6349' : '#327054'); g.fillStyle = l; box(a, b, q, q, 8); g.fill(); g.save(); g.clip(); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 6 * D; g.shadowOffsetY = 3 * D; g.strokeStyle = 'rgba(4,20,13,.9)'; g.lineWidth = 2; box(a - 1.5, b - 1.5, q + 3, q + 3, 9); g.stroke(); g.restore(); g.strokeStyle = 'rgba(190,240,205,.2)'; g.lineWidth = 1; g.beginPath(); g.moveTo(a + 7, b + q - .4); g.lineTo(a + q - 7, b + q - .4); g.stroke(); }
  return c;
}
