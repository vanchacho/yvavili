// შედეგი, მცენარეები და ნაყიდი ნივთები სერვერზე ინახება მოწყობილობის კოდით. კოდის ჩაწერა ყველაფერს აბრუნებს
import { KINDS } from './lines.js';

const KEYS = ['plants', 'sel', 'leaves', 'best', 'got', 'gifts', 'own', 'suns', 'wall', 'wallc', 'fx', 'win', 'frame', 'curtain', 'pet', 'decor', 'm3'];
const J = (s, d) => { try { return JSON.parse(s) ?? d; } catch { return d; } };
const id = v => typeof v === 'string' && /^[\w-]{1,24}$/.test(v), num = v => Number.isSafeInteger(v) && v >= 0;
const OK = {
  plants: v => { const p = J(v, 0); return Array.isArray(p) && p.length > 0 && p.length <= 15 && p.every(x => x && Object.hasOwn(KINDS, x.kind) && Object.values(x).every(v => typeof v === 'string' && /^[#\w-]{1,24}$/.test(v))); },
  sel: v => num(J(v)), leaves: v => num(J(v)),
  best: v => { const a = J(v, 0); return Array.isArray(a) && a.length <= 100 && a.every(x => x === null || num(x)); },
  m3: v => { const a = J(v, 0); return Array.isArray(a) && a.length <= 100 && a.every(x => x === null || num(x) && x <= 3); },
  got: v => { const o = J(v, 0); return !!o && typeof o === 'object' && Object.values(o).every(num); },
  gifts: v => { const a = J(v, 0); return Array.isArray(a) && a.every(num); }, own: v => { const a = J(v, 0); return Array.isArray(a) && a.every(id); },
  suns: v => { const s = J(v, 0); return !!s && num(s.n) && num(s.t); }, wallc: v => /^#[0-9a-f]{3,8}$/i.test(v),
};
export const clean = o => Object.fromEntries(KEYS.filter(k => typeof o?.[k] === 'string' && (OK[k] || id)(o[k])).map(k => [k, o[k]]));

const MIX = {
  leaves: (b, m, t) => String(b === undefined ? Math.max(m, t) : Math.max(0, Number(t) + Number(m) - Number(b))),
  best: (b, m, t) => { const x = J(m, []), y = J(t, []); return JSON.stringify(Array.from({ length: Math.max(x.length, y.length) }, (_, i) => Math.max(x[i] || 0, y[i] || 0))); },
  got: (b, m, t) => { const x = J(m, {}), y = J(t, {}); for (const k in x) y[k] = (y[k] || 0) | x[k]; return JSON.stringify(y); },
  gifts: (b, m, t) => JSON.stringify([...new Set([...J(t, []), ...J(m, [])])]),
};
MIX.own = MIX.gifts; MIX.m3 = MIX.best;
// b: ბოლოს შენახული, m: ამ ტელეფონის, t: სერვერის. ვისაც შეუცვლია, ის რჩება; ორივეს თუ, ერთდება
export function merge(b, m, t) {
  const r = {};
  for (const k of KEYS) {
    const v = m[k] === b[k] || m[k] === undefined && b[k] === undefined ? t[k] : t[k] === b[k] ? m[k] : m[k] !== undefined && t[k] !== undefined && MIX[k] ? MIX[k](b[k], m[k], t[k]) : b[k] === undefined && t[k] !== undefined ? t[k] : m[k];
    if (v !== undefined) r[k] = v;
  }
  return r;
}

export function createSync({ post, code, changed }) {
  let busy = false, rest = 0;
  const snap = () => Object.fromEntries(KEYS.filter(k => localStorage[k] !== undefined).map(k => [k, localStorage[k]]));
  const last = c => { const s = J(localStorage.synced, null); return s?.code === c ? s : { code: c, rev: 0, data: {} }; };
  const same = (a, b) => KEYS.every(k => a[k] === b[k]);
  const take = (c, r) => {
    const t = clean(r.data), now = snap(); for (const k of KEYS) if (r.data[k] !== undefined && t[k] === undefined && now[k] !== undefined) t[k] = now[k]; // გაუგებარი ჩანაწერი ტელეფონისას ვერ წაშლის
    const x = merge(last(c).data, now, t);
    for (const k of KEYS) x[k] === undefined ? localStorage.removeItem(k) : localStorage[k] = x[k];
    localStorage.synced = JSON.stringify({ code: c, rev: r.rev, data: t }); if (!same(now, x)) changed();
  };
  // rev: სერვერის ვერსია, თუ სხვა ტელეფონმა შეცვალა
  async function run(rev) {
    const c = code(); if (!c || busy || localStorage.trial || Date.now() < rest) return;
    const s = last(c), cur = snap(); if (same(cur, s.data) && (rev === undefined || rev === s.rev)) return;
    busy = true;
    try {
      const r = await post('/api/save', { code: c, rev: s.rev, data: cur });
      if (code() !== c || localStorage.trial) return;
      if (!r.rev) localStorage.removeItem('synced'); // სერვერზე არაფერია: ტელეფონისა თავიდან აიტვირთება
      else if (r.data) take(c, r); else localStorage.synced = JSON.stringify({ code: c, rev: r.rev, data: cur });
    } catch (e) { console.error(e); rest = Date.now() + 30e3; } finally { busy = false; }
  }
  // კოდის ჩაწერისას: true, თუ ძველი ბაღი დაბრუნდა
  async function restore(c) {
    const r = await post('/api/load', { code: c }); if (!r.data || !clean(r.data).plants) return false;
    localStorage.removeItem('synced'); take(c, r); return true;
  }
  return { run, restore };
}
