// „ყვავილობანას“ წესები, ეკრანის გარეშე. swap() აბრუნებს ნაბიჯებს, რომლებსაც play.js ხატავს
export const W = 7, H = 8, N = W * H, COUNT = 100;
const X = i => i % W, Y = i => i / W | 0, I = (x, y) => y * W + x, inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
export const near = (a, b) => Math.abs(X(a) - X(b)) + Math.abs(Y(a) - Y(b)) === 1;
const rng = s => () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// სვლები თითო ლეველზე: სიმულაციით შერჩეული (src/tune-match.mjs)
export const MOVES = [21,19,23,24,33,38,16,13,15,19,12,20,26,14,15,17,16,20,26,14,17,28,11,15,27,14,17,13,13,19,28,14,17,45,13,17,28,13,18,28,17,27,30,24,18,36,28,35,28,24,29,24,21,45,31,24,32,43,26,45,31,26,31,32,23,45,32,24,32,36,33,45,33,22,32,43,15,45,34,24,33,39,34,34,33,42,34,27,29,44,36,29,34,37,27,35,35,38,33,40];
/* ლეველი: goal.k ყვავილების შეგროვება, soil მშრალი მიწის მორწყვა, stones ქვების დამტვრევა */
export function levelOf(n) {
  const r = rng(n * 7919 + 13), hard = n / COUNT, kinds = n < 12 ? 5 : n < 45 && n % 3 ? 5 : 6, mode = n < 3 ? 0 : [0, 1, 0, 2, 1, 3][n % 6], L = { kinds, collect: {}, soil: Array(N).fill(0), stones: [] };
  const ks = Array.from({ length: kinds }, (_, i) => i).sort(() => r() - .5);
  if (mode === 0 || mode === 2 && n % 4 === 1) for (let i = 0; i < (n < 2 ? 1 : n < 25 ? 2 : 3); i++) L.collect[ks[i]] = Math.round((n < 2 ? 12 : 14 + hard * 16) + r() * 4);
  if (mode === 1 || mode === 3) { // სიმეტრიული ნახატი
    const pat = [(x, y) => y > 4, (x, y) => (x + y) % 2 === 0, (x, y) => Math.abs(x - 3) + Math.abs(y - 3.5) < 3.6, (x, y) => x < 2 || x > 4, (x, y) => y < 2 || y > 5, (x, y) => x === 3 || y === 3 || y === 4, (x, y) => Math.abs(x - 3) === Math.abs(y - 3) || Math.abs(x - 3) === Math.abs(y - 4)][r() * 7 | 0];
    // კუთხეები ყველაზე რთულია, ამიტომ ცენტრთან ახლო უჯრები რჩება
    const far = i => Math.hypot(X(i) - 3, Y(i) - 3.5), list = Array.from({ length: N }, (_, i) => i).filter(i => pat(X(i), Y(i))).sort((a, b) => far(a) - far(b)).slice(0, Math.round(10 + hard * 12));
    for (const i of list) L.soil[i] = n > 40 && r() < hard * .35 ? 2 : 1;
  }
  if (mode === 2 || mode === 3) { const m = Math.round(5 + hard * 7), set = new Set(); while (set.size < m) { const x = r() * 4 | 0, y = 2 + (r() * 6 | 0); set.add(I(x, y)); set.add(I(W - 1 - x, y)); } L.stones = [...set].map(i => [i, n > 30 && r() < hard ? 2 : 1]); }
  L.moves = MOVES[n] || 25; return L;
}

export function createGame(L, rand = Math.random) {
  let uid = 0; const piece = (k = rand() * L.kinds | 0, s = '') => ({ id: ++uid, k, s });
  const g = Array(N).fill(null), soil = [...L.soil], left = { ...L.collect }, G = { g, soil, left, moves: L.moves, score: 0 };
  const color = i => g[i] && g[i].k >= 0 ? g[i].k : -1;
  for (const [i, hp] of L.stones) g[i] = { id: ++uid, k: -2, s: '', hp };
  function fillBoard() { for (let i = 0; i < N; i++) if (!g[i] || g[i].k >= 0 && !g[i].s) { let p, t = 0; do p = piece(); while (t++ < 30 && (X(i) > 1 && color(i - 1) === p.k && color(i - 2) === p.k || Y(i) > 1 && color(i - W) === p.k && color(i - 2 * W) === p.k)); g[i] = p; } }
  const swapRaw = (a, b) => { [g[a], g[b]] = [g[b], g[a]]; };
  function runs() {
    const out = []; for (const [n, m, at, dir] of [[H, W, (r, c) => I(c, r), 'h'], [W, H, (c, r) => I(c, r), 'v']]) for (let r = 0; r < n; r++) for (let c = 0; c < m;) { const k = color(at(r, c)); let e = c + 1; while (e < m && k >= 0 && color(at(r, e)) === k) e++; if (k >= 0 && e - c > 2) out.push({ k, dir, cells: Array.from({ length: e - c }, (_, q) => at(r, c + q)) }); c = e; }
    return out;
  }
  // სვლა შესაძლებელია: აბრუნებს წყვილს მინიშნებისთვის
  function hint() {
    let best = null, top = 0;
    for (let i = 0; i < N; i++) for (const j of [X(i) < W - 1 ? i + 1 : -1, i + W < N ? i + W : -1]) { if (j < 0 || g[i].k === -2 || g[j].k === -2) continue; let v = 0; if (g[i].k === -1 || g[j].k === -1 || g[i].s && g[j].s) v = 9; else { swapRaw(i, j); v = runs().reduce((s, r) => s + r.cells.length, 0); swapRaw(i, j); } if (v > top) { top = v; best = [i, j]; } }
    return best;
  }
  function settle() { let t = 0; while (!hint() && t++ < 60) { for (let i = 0; i < N; i++) if (g[i].k >= 0 && !g[i].s) g[i] = null; fillBoard(); } }
  fillBoard(); settle();

  const row = y => Array.from({ length: W }, (_, x) => I(x, y)), col = x => Array.from({ length: H }, (_, y) => I(x, y)), box = (i, r) => { const o = []; for (let y = Y(i) - r; y <= Y(i) + r; y++) for (let x = X(i) - r; x <= X(i) + r; x++) if (inside(x, y)) o.push(I(x, y)); return o; };
  const all = k => g.flatMap((p, i) => p?.k === k ? [i] : []);
  /* start: გასატეხი უჯრები, blasts: უკვე აფეთქებული, made: ახალი განსაკუთრებული ყვავილები */
  function clear(start, made, combo, blasts = [], spent = new Set()) {
    const hit = new Set(), q = [...start], fx = [...blasts], hot = new Set(); for (const b of blasts) for (const i of b.cells) { q.push(i); hot.add(i); }
    while (q.length) {
      const i = q.pop(); if (hit.has(i) || !g[i]) continue; hit.add(i); const p = g[i]; if (p.k === -2 || !p.s || spent.has(i)) continue;
      const cells = p.s === 'h' ? row(Y(i)) : p.s === 'v' ? col(X(i)) : p.s === 'b' ? box(i, 1) : all(rand() * L.kinds | 0);
      fx.push({ t: p.s, i, cells, k: p.k }); for (const c of cells) { q.push(c); hot.add(c); }
    }
    const stones = new Map(); for (const i of hit) { if (g[i].k === -2) { if (hot.has(i)) stones.set(i, 1); continue; } if (!hot.has(i)) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = X(i) + dx, y = Y(i) + dy; if (inside(x, y) && g[I(x, y)]?.k === -2) stones.set(I(x, y), 1); } }
    const gone = [], wet = []; let pts = 0;
    for (const i of hit) { const p = g[i]; if (p.k === -2) continue; if (soil[i]) { soil[i]--; wet.push(i); } gone.push({ i, p }); if (left[p.k] > 0) left[p.k]--; pts += 20 * combo; g[i] = null; }
    const broke = []; for (const i of stones.keys()) { const p = g[i], hp = p.hp - 1; broke.push({ i, id: p.id, hp }); if (hp) g[i] = { ...p, hp }; else g[i] = null; pts += 40; }
    const born = []; for (const { i, k, s } of made) if (!g[i]) { g[i] = piece(k, s); born.push({ i, p: g[i] }); }
    G.score += pts; return { type: 'clear', gone, broke, born, wet, fx, combo, pts, left: { ...left } };
  }
  function fall() {
    const moves = []; for (let x = 0; x < W; x++) { let to = H - 1; for (let y = H - 1; y >= 0; y--) { const p = g[I(x, y)]; if (!p) continue; if (y !== to) { g[I(x, to)] = p; g[I(x, y)] = null; moves.push({ p, from: y, to: I(x, to) }); } to--; } const n = to + 1; for (let y = to; y >= 0; y--) { g[I(x, y)] = piece(); moves.push({ p: g[I(x, y)], from: y - n, to: I(x, y), fresh: 1 }); } }
    return { type: 'fall', moves };
  }
  function matched(focus) { // საერთო უჯრიანი რიგები ერთ ჯგუფად
    const R = runs(), groups = []; for (const r of R) { const hits = groups.filter(q => r.cells.some(c => q.set.has(c))), q = { runs: [r], set: new Set(r.cells), k: r.k }; for (const h of hits) { q.runs.push(...h.runs); h.set.forEach(c => q.set.add(c)); groups.splice(groups.indexOf(h), 1); } groups.push(q); }
    const cells = [], made = []; for (const q of groups) { cells.push(...q.set); const long = q.runs.reduce((a, b) => b.cells.length > a.cells.length ? b : a), h = q.runs.some(r => r.dir === 'h'), v = q.runs.some(r => r.dir === 'v'), cross = q.runs.flatMap(r => r.cells).find((c, i, a) => a.indexOf(c) !== i);
      const at = focus.find(c => q.set.has(c)) ?? cross ?? long.cells[long.cells.length >> 1]; if (long.cells.length > 4) made.push({ i: at, k: -1, s: 'r' }); else if (h && v) made.push({ i: at, k: q.k, s: 'b' }); else if (long.cells.length === 4) made.push({ i: at, k: q.k, s: long.dir === 'h' ? 'v' : 'h' }); }
    return { cells, made };
  }
  function cascade(steps, focus = [], combo = 1) {
    for (; combo < 40; combo++) { const { cells, made } = matched(focus); if (!cells.length) break; steps.push(clear(cells, made, combo), fall()); focus = []; }
    if (!hint()) { settle(); steps.push({ type: 'shuffle', g: [...g] }); }
    return steps;
  }
  Object.assign(G, {
    hint, done: () => Object.values(left).every(v => v <= 0) && !soil.some(Boolean) && !g.some(p => p?.k === -2),
    swap(a, b) {
      const A = g[a], B = g[b]; if (!near(a, b) || A.k === -2 || B.k === -2) return null;
      const steps = [{ type: 'swap', a, b }], two = A.s && B.s, rain = A.s === 'r' || B.s === 'r'; swapRaw(a, b);
      if (!two && !rain && !runs().length) { swapRaw(a, b); return null; }
      G.moves--; if (!two && !rain) return cascade(steps, [b, a]);
      // განსაკუთრებულების შერწყმა ხდება იქ, სადაც გადაიტანე (b)
      const S = [A.s, B.s].sort().join(''), spent = new Set([a, b]), blast = []; let turn = null;
      if (S === 'rr') blast.push({ t: 'all', i: b, cells: g.map((_, i) => i), k: -1 });
      else if (rain) { const o = A.s === 'r' ? B : A, cells = all(o.k); if (o.s) { turn = cells.map(i => { if (!g[i].s) g[i] = { ...g[i], s: o.s === 'b' ? 'b' : rand() < .5 ? 'h' : 'v' }; return { i, p: g[i] }; }); spent.clear(); spent.add(A.s === 'r' ? b : a); } blast.push({ t: 'r', i: A.s === 'r' ? b : a, cells: [...cells, a, b], k: o.k }); }
      else if (S === 'bb') blast.push({ t: 'b2', i: b, cells: box(b, 2), k: A.k });
      else if (S.includes('b')) for (let d = -1; d < 2; d++) { if (inside(X(b), Y(b) + d)) blast.push({ t: 'h', i: b + d * W, cells: row(Y(b) + d), k: A.k }); if (inside(X(b) + d, Y(b))) blast.push({ t: 'v', i: b + d, cells: col(X(b) + d), k: A.k }); }
      else blast.push({ t: 'h', i: b, cells: row(Y(b)), k: A.k }, { t: 'v', i: b, cells: col(X(b)), k: A.k });
      if (turn) steps.push({ type: 'turn', turn, i: A.s === 'r' ? b : a, k: A.s === 'r' ? B.k : A.k });
      steps.push(clear([], [], 1, blast, spent), fall()); return cascade(steps, [], 2);
    },
    // მოგების მერე დარჩენილი სვლები ფეიერვერკად იქცევა
    finale() {
      const steps = []; let n = Math.min(G.moves, 9); if (n) { const free = g.flatMap((p, i) => p.k >= 0 && !p.s ? [i] : []).sort(() => rand() - .5).slice(0, n), turn = free.map(i => ({ i, p: g[i] = { ...g[i], s: rand() < .5 ? 'h' : 'v' } })); steps.push({ type: 'turn', turn, end: 1 }); }
      for (let t = 0; t < 6; t++) { const s = g.flatMap((p, i) => p.s ? [i] : []); if (!s.length) break; steps.push(clear(s, [], 2), fall()); cascade(steps, [], 2); }
      return steps;
    },
    shuffle() { for (let i = 0; i < N; i++) if (g[i].k >= 0 && !g[i].s) g[i] = null; fillBoard(); settle(); return [{ type: 'shuffle', g: [...g] }]; },
  });
  return G;
}
