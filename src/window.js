// ფანჯრის ფორმები: კონტური წერტილებით, ქვედა შუა წერტილიდან წრიულად
import * as THREE from 'three';
const { sin, cos, PI, abs, hypot, floor } = Math;
const W = 2.3, B = .3; // ნახევარსიგანე და ქვედა კიდე
const path = f => { const p = new THREE.Path(); f(p); return p.getSpacedPoints(180).slice(0, -1); };
const rr = (p, w, b, t, r) => { p.moveTo(0, b); p.lineTo(w - r, b); p.quadraticCurveTo(w, b, w, b + r); p.lineTo(w, t - r); p.quadraticCurveTo(w, t, w - r, t); p.lineTo(-w + r, t); p.quadraticCurveTo(-w, t, -w, t - r); p.lineTo(-w, b + r); p.quadraticCurveTo(-w, b, -w + r, b); p.lineTo(0, b); };
export const OUTLINE = {
  arch: { sill: W, pts: () => path(p => { p.moveTo(0, B); p.lineTo(W, B); p.lineTo(W, 2.75); p.absarc(0, 2.75, W, 0, PI, false); p.lineTo(-W, B); p.lineTo(0, B); }) },
  rect: { sill: W, bars: 'cross', pts: () => path(p => rr(p, W, B, 4.85, .16)) },
  circle: { pts: () => path(p => p.absarc(0, 2.75, 2.35, -PI / 2, PI * 1.5, false)) },
  gothic: { sill: W, bars: 'mid', pts: () => path(p => { p.moveTo(0, B); p.lineTo(W, B); p.lineTo(W, 2.5); p.quadraticCurveTo(W, 4.3, 0, 5.35); p.quadraticCurveTo(-W, 4.3, -W, 2.5); p.lineTo(-W, B); p.lineTo(0, B); }) },
  hexwin: { pts: () => path(p => { const r = 2.55, q = i => [cos(i * PI / 3 - PI / 3) * r, 2.7 + sin(i * PI / 3 - PI / 3) * r]; p.moveTo(0, q(0)[1]); for (let i = 0; i < 6; i++) p.lineTo(...q(i)); p.lineTo(0, q(0)[1]); }) },
  cloud: { pts: () => path(p => { p.moveTo(0, .55); p.lineTo(1.5, .55); p.absarc(1.5, 1.6, 1.05, -PI / 2, PI * .32, false); p.absarc(1.25, 3.2, .98, -PI * .12, PI * .62, false); p.absarc(-.15, 3.85, 1.12, PI * .1, PI * .95, false); p.absarc(-1.4, 2.95, .95, PI * .42, PI * 1.12, false); p.absarc(-1.5, 1.6, 1.05, PI * .68, PI * 1.5, false); p.lineTo(0, .55); }) },
  heart: { pts: () => path(p => { p.moveTo(0, .3); p.bezierCurveTo(.9, 1.15, 2.6, 2.1, 2.6, 3.55); p.bezierCurveTo(2.6, 5.35, .55, 5.5, 0, 4.2); p.bezierCurveTo(-.55, 5.5, -2.6, 5.35, -2.6, 3.55); p.bezierCurveTo(-2.6, 2.1, -.9, 1.15, 0, .3); }) },
};
// კონტურის გაფართოება d-ით
export function grow(P, d) {
  const n = P.length; return P.map((p, i) => { const a = P[(i + n - 2) % n], b = P[(i + 2) % n], x = b.x - a.x, y = b.y - a.y, l = hypot(x, y) || 1; return new THREE.Vector2(p.x + y / l * d, p.y - x / l * d); });
}
// ნათურების ძაფი: ქვედა ნაწილის გარეშე, თანაბარი ბიჯით
export function string(P, count) {
  const q = grow(P, .13).filter(p => p.y > 1.05), L = [0]; for (let i = 1; i < q.length; i++) L[i] = L[i - 1] + q[i].distanceTo(q[i - 1]);
  return Array.from({ length: count }, (_, k) => { const t = k / (count - 1) * L.at(-1); let i = L.findIndex(l => l >= t); return q[i < 0 ? q.length - 1 : i]; });
}
export const FRAMES3 = {
  '': { color: '#ffffff' }, fwood: { color: '#b0743f', rough: .6 }, fmint: { color: '#8fdcc0' }, fpink: { color: '#ffa9bf' }, fblack: { color: '#39404a', rough: .35 }, fcandy: { candy: true, color: '#ffffff' }, fgold: { color: '#ffc94f', rough: .24, metal: .8 },
};
export const CURTAIN = { cwhite: ['#ffffff'], cred: ['#d8434a'], cgreen: ['#4f9c74'], cdots: ['#ffd1dc', 'dots'], csky: ['#5b6fd0', 'stars'] };
// ფარდის ნაოჭები: ზევით განიერი, შუაში შეკრული
export function curtainGeo(side) {
  const g = new THREE.PlaneGeometry(1, 1, 40, 36), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) + .5, v = p.getY(i) + .5, tie = Math.exp(-((v - .36) ** 2) / .022), w = 1.15 * (1 - .5 * tie) * (.86 + .14 * v), x = u * w; p.setXYZ(i, side * (2.95 - x), -.1 + v * 5.6, sin(u * PI * 9) * .075 * (1 - .4 * tie) + tie * .06); }
  if (side > 0) { const a = g.index.array; for (let i = 0; i < a.length; i += 3) [a[i], a[i + 1]] = [a[i + 1], a[i]]; }
  g.computeVertexNormals(); return g;
}
