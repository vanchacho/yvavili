// სანტა მარხილით და სამი ირემი: ჭენების კადრები ერთ ტექსტურაში (მოძრაობა მარჯვნივ)
import * as THREE from 'three';
export const FRAMES = 8;
const W = 512, H = 160, { sin, cos, PI } = Math;
function draw(g, ph) {
  const line = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const oval = (c, x, y, a, b, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
  const path = (c, d) => { g.fillStyle = c; g.fill(new Path2D(d)); };
  g.lineCap = g.lineJoin = 'round';
  // ნაპერწკლების კვალი
  for (let i = 0; i < 9; i++) { const x = 58 - i * 6.500, y = 112 + sin(i * 2.3 + ph) * 12, r = (3.6 - i * .28) * (.7 + .3 * sin(ph + i * 1.7)); g.globalAlpha = 1 - i * .095; path('#ffe58f', `M${x} ${y - r * 1.8}L${x + r * .5} ${y - r * .5}L${x + r * 1.8} ${y}L${x + r * .5} ${y + r * .5}L${x} ${y + r * 1.8}L${x - r * .5} ${y + r * .5}L${x - r * 1.8} ${y}L${x - r * .5} ${y - r * .5}Z`); } g.globalAlpha = 1;
  line('#7b4a2a', 2.5, 172, 84, 262, 74 + sin(ph) * 2, 348, 74 + sin(ph + 2) * 2, 436, 74 + sin(ph + 4) * 2); // აღვირი
  const deer = (x, o, red) => {
    const y = 80 + sin(o) * 3, leg = (lx, a, c) => { const s = sin(o + a) * .75, kx = lx + sin(s) * 17, ky = y + 10 + cos(s) * 17, b = s - .5 - .5 * cos(o + a); line(c, 6, lx, y + 8, kx, ky, kx + sin(b) * 17, ky + cos(b) * 17); oval('#3b2417', kx + sin(b) * 18, ky + cos(b) * 18, 3.6, 3); };
    leg(x - 19, .5, '#7f4e2b'); leg(x + 17, 3.4, '#7f4e2b');
    line('#5a3a22', 3.2, x + 38, y - 40, x + 32, y - 56, x + 36, y - 68); line('#5a3a22', 3.2, x + 33, y - 54, x + 24, y - 62); line('#5a3a22', 3.2, x + 42, y - 40, x + 45, y - 55, x + 53, y - 65); line('#5a3a22', 3.2, x + 45, y - 54, x + 41, y - 66); // რქები
    line('#a4683a', 16, x + 18, y - 4, x + 36, y - 26); oval('#a4683a', x, y, 31, 15.5, -.08); oval('#e9cfae', x - 30, y - 7, 6.5, 5, -.5); oval('#c98d5a', x - 2, y + 8, 20, 6);
    oval('#7f4e2b', x + 31, y - 38, 7.5, 3.8, -.5); oval('#a4683a', x + 43, y - 31, 14.5, 9.5, .28); oval('#23180f', x + 43, y - 34, 2.2, 2.6);
    if (red) { g.globalAlpha = .35; oval('#ff5a4d', x + 57, y - 27, 10, 10); g.globalAlpha = 1; } oval(red ? '#ff3b30' : '#3b2417', x + 57, y - 27, red ? 5.5 : 3.6, red ? 5.5 : 3.6);
    line('#d6382f', 6, x + 22, y - 16, x + 34, y - 7); oval('#ffd45e', x + 31, y - 5, 3.4, 3.4); line('#d6382f', 5, x - 4, y - 15, x - 3, y + 14);
    leg(x - 13, 0, '#a4683a'); leg(x + 22, 2.9, '#a4683a');
  };
  deer(258, ph); deer(344, ph + 2); deer(430, ph + 4, true);
  // მარხილი
  oval('#8a5a34', 88, 62, 25, 27, -.2); oval('#a87243', 84, 58, 17, 20, -.2); line('#ffd45e', 4, 76, 38, 94, 36);
  path('#d6382f', 'M112 86C108 52 118 40 132 40C148 40 156 58 154 88Z'); line('#fff', 6, 131, 58, 133, 86); line('#d6382f', 12, 140, 62, 158, 74, 170, 76); oval('#2c3a2f', 173, 80, 6.500, 6);
  oval('#ffd9bd', 135, 34, 14, 14); path('#fff', 'M121 36C120 58 140 62 149 48C152 42 149 38 146 38C140 42 130 42 124 32Z'); oval('#f2a184', 149, 35, 4, 3.5); oval('#23180f', 142, 30, 1.900, 2.4);
  path('#d6382f', 'M120 27C120 10 132 4 141 10C147 14 149 20 149 26Z'); line('#d6382f', 8, 128, 12, 112, 16 + sin(ph) * 2); oval('#fff', 107, 18 + sin(ph) * 3, 6, 6); line('#fff', 7.5, 121, 28, 149, 26);
  path('#b3261e', 'M52 52C60 50 64 58 67 68C72 78 84 78 100 78L166 78C176 78 178 64 188 62C196 61 198 72 190 74C186 92 176 110 156 112L84 112C62 112 54 84 52 52Z'); line('#ffd45e', 4.5, 53, 53, 62, 60, 68, 74, 84, 80, 164, 80, 174, 74, 184, 65);
  path('#ffd45e', 'M120 88l3 6 6.500.8-4.800 4.500 1.200 6.500-5.900-3.200-5.900 3.200 1.200-6.500-4.800-4.500 6.500-.8Z');
  line('#8a5a1c', 4, 86, 112, 82, 126); line('#8a5a1c', 4, 152, 112, 156, 126); g.strokeStyle = '#e0a52f'; g.lineWidth = 5; g.stroke(new Path2D('M60 122C64 128 72 127 80 127L180 127C196 127 202 114 194 106'));
}
export function santaTex() {
  const c = document.createElement('canvas'); c.width = W * 2; c.height = H * FRAMES / 2; const g = c.getContext('2d');
  for (let i = 0; i < FRAMES; i++) { g.save(); g.beginPath(); g.rect(i % 2 * W, (i >> 1) * H, W, H); g.clip(); g.translate(i % 2 * W, (i >> 1) * H); draw(g, i / FRAMES * PI * 2); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(.5, 2 / FRAMES); t.anisotropy = 4; return t;
}
