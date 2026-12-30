// node src/tune-match.mjs: ბოტი თითო ლეველს ბევრჯერ თამაშობს და სვლების რაოდენობას არჩევს
import { readFile, writeFile } from 'node:fs/promises';
import { createGame, levelOf, COUNT, N, W } from '../docs/match.js';
const GAMES = 60, need = n => { // სვლები, რომლითაც ბოტმა ლეველი გაიარა
  const L = levelOf(n), out = []; for (let t = 0; t < GAMES; t++) { const G = createGame({ ...L, moves: 999 }); let m = 0; while (!G.done() && m < 150) {
    // ჩვეულებრივი მოთამაშე: რამდენიმე სვლას ხედავს და მიზნისთვის უკეთესს ირჩევს
    const opts = []; for (let i = 0; i < N; i++) for (const j of [i % W < W - 1 ? i + 1 : -1, i + W < N ? i + W : -1]) { if (j < 0) continue; const a = G.g[i], b = G.g[j]; if (a.k === -2 || b.k === -2) continue; let v = a.k === -1 || b.k === -1 || a.s && b.s ? 12 : 0; if (!v) { [G.g[i], G.g[j]] = [b, a]; for (const c of [i, j]) { const k = G.g[c].k; for (const d of [1, W]) { const run = [c]; for (const s of [-d, d]) for (let q = c + s; q >= 0 && q < N && (d === W || (q / W | 0) === (c / W | 0)) && G.g[q].k === k; q += s) run.push(q); if (run.length > 2) v += run.length + run.reduce((x, q) => x + (G.left[k] > 0 ? 1.5 : 0) + (G.soil[q] ? 2 : 0) + ([q - 1, q + 1, q - W, q + W].some(z => G.g[z]?.k === -2) ? 2 : 0) + (G.g[q].s ? 2 : 0), 0); } } [G.g[i], G.g[j]] = [a, b]; } if (v) opts.push([v, i, j]); }
    if (!opts.length) { const h = G.hint(); if (!h) break; opts.push([1, ...h]); }
    const seen = opts.sort(() => Math.random() - .5).slice(0, 6).sort((x, y) => y[0] - x[0])[0]; if (G.swap(seen[1], seen[2])) m++; } out.push(m); }
  return out.sort((a, b) => a - b);
};
const moves = []; for (let n = 0; n < COUNT; n++) { const d = need(n), ease = n < 6 ? .97 : .85 - .4 * n / COUNT; moves.push(Math.min(45, Math.max(10, d[Math.floor(ease * GAMES)] + (n < 6 ? 4 : 1)))); }
console.log(moves.join());
const f = new URL('../docs/match.js', import.meta.url), s = await readFile(f, 'utf8'); await writeFile(f, s.replace(/MOVES = \[.*?\];/, `MOVES = [${moves}];`));
