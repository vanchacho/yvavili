// ESP32-ის გაზომვა:  POST /api/reading  {"code":"7K29QM","secret":"<მინ. 16 სიმბოლო>","moisture":42}
// კოდსა და secret-ს ESP32 თვითონ ქმნის და ინახავს. პირველი გაზომვა მოწყობილობას არეგისტრირებს.
import { KINDS, GROUP, TITLE, isNight, linesFor, pick } from '../docs/lines.js';
import { events } from '../docs/calendar.js';
import { answer, prompt, valid } from './chat.js';
import { newKeys, send } from './push.js';

const SITE = 'https://vanchacho.github.io';
const PER = 80, ALL = 650; // პასუხი დღეში
const HOUR = 3600e3, DAY = 24 * HOUR, OFFLINE = 26 * HOUR;
const ABC = 'ACDEFGHJKLMNPQRTUVWXY34679';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hour = tz => Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: tz }).format());
const okTz = tz => { try { hour(tz); return typeof tz === 'string' && tz.length < 60; } catch { return false; } };
const pushHost = h => h === 'fcm.googleapis.com' || h === 'updates.push.services.mozilla.com' || h.endsWith('.push.apple.com') || h.endsWith('.notify.windows.com');
const b64 = (s, n) => typeof s === 'string' && /^[\w-]+={0,2}$/.test(s) && Math.floor(s.replace(/=/g, '').length * 3 / 4) === n;
const okSub = s => { try { const u = new URL(s.endpoint); return u.protocol === 'https:' && !u.port && pushHost(u.hostname) && s.endpoint.length < 1500 && b64(s.keys.p256dh, 65) && b64(s.keys.auth, 16); } catch { return false; } };
const okMoist = m => typeof m === 'number' && m >= 0 && m <= 100;

const get = (db, code) => db.prepare('SELECT * FROM devices WHERE code = ?').bind(code).first();
const view = d => ({ code: d.code, name: d.name, kind: d.kind, moisture: d.moisture, seen: d.seen, watered: d.watered, demo: !!d.demo, now: Date.now() });

const history = async (db, code, n = 400) => (await db.prepare('SELECT t, e FROM log WHERE code = ? ORDER BY t DESC LIMIT ?').bind(code, n).all()).results.reverse().map(r => [r.t, r.e]);
const saved = (db, code) => db.prepare('SELECT rev, data FROM saves WHERE code = ?').bind(code).first();
// last: ბოლო ჩანაწერი, რაც ტელეფონს უკვე აქვს. თუ ახალი არაფერია, ისტორია აღარ იგზავნება
const fresh = async (db, code, last) => Number.isSafeInteger(last) && await db.prepare('SELECT t FROM log WHERE code = ? ORDER BY t DESC LIMIT 1').bind(code).first('t') === last ? undefined : history(db, code);
const full = async (db, d, last) => ({ ...view(d), rev: await db.prepare('SELECT rev FROM saves WHERE code = ?').bind(d.code).first('rev') || 0, log: await fresh(db, d.code, last) });
async function keys(db) {
  const q = () => db.prepare("SELECT v FROM meta WHERE k = 'vapid'").first('v');
  let v = await q();
  if (!v) { await db.prepare("INSERT OR IGNORE INTO meta VALUES ('vapid', ?)").bind(JSON.stringify(await newKeys())).run(); v = await q(); }
  return JSON.parse(v);
}
async function create(db, code, secret, demo) {
  const now = Date.now(), n = await db.prepare('SELECT COUNT(*) n FROM devices WHERE created > ?').bind(now - 60e3).first('n');
  if (n >= 30) return null;
  await db.prepare('INSERT OR IGNORE INTO devices (code, secret, demo, moisture, seen, created) VALUES (?, ?, ?, ?, ?, ?)').bind(code, secret, demo ? 1 : 0, demo ? 62 : null, demo ? now : 0, now).run();
  return get(db, code);
}
async function reading(db, d, m) {
  const now = Date.now(), wet = d.moisture !== null && m - d.moisture >= 15, reset = wet || m >= KINDS[d.kind].dry + 10 || (d.demo && m < KINDS[d.kind].dry);
  await db.prepare('UPDATE devices SET moisture = ?, seen = ?, off_push = 0, watered = ?, thanks = ?, dry_push = ? WHERE code = ?').bind(m, now, wet ? now : d.watered, wet ? now : 0, reset ? 0 : d.dry_push, d.code).run();
  for (const [t, e] of events(await history(db, d.code, 20), d.moisture, m, now, KINDS[d.kind].dry)) await db.prepare('INSERT OR IGNORE INTO log VALUES (?, ?, ?)').bind(d.code, t, e).run();
}

// ღამით ჩუმადაა, გამოშრობას დღეში ერთხელ ახსენებს
function due(d) {
  const now = Date.now();
  if (!d.seen) return null;
  if (!d.demo && isNight(hour(d.tz))) return null;
  if (!d.demo && now - d.seen > OFFLINE) return d.off_push ? null : ['offline', 'off_push'];
  if (d.thanks) return ['happy', 'thanks'];
  if (d.moisture < KINDS[d.kind].dry && now - d.dry_push > DAY) return ['thirsty', 'dry_push'];
  return null;
}
async function check(db, code) {
  const d = await get(db, code), what = d && due(d);
  if (!what) return;
  const { results } = await db.prepare('SELECT * FROM subs WHERE code = ? LIMIT 10').bind(code).all();
  if (!results.length) return;
  // ველს ვიკავებთ, რომ პარალელურმა შემოწმებამ იგივე ორჯერ არ გაგზავნოს
  const [mood, col] = what, val = col === 'thanks' ? 0 : Date.now();
  if (!(await db.prepare(`UPDATE devices SET ${col} = ? WHERE code = ? AND ${col} = ?`).bind(val, code, d[col]).run()).meta.changes) return;
  const k = await keys(db), text = JSON.stringify({ title: TITLE, body: pick(linesFor(mood, d.kind, d.name === GROUP)) });
  await Promise.all(results.map(async s => {
    try {
      const r = await send(s, text, k, SITE + '/yvavili/');
      console.log('push', mood, r.status);
      if (r.status === 404 || r.status === 410) await db.prepare('DELETE FROM subs WHERE endpoint = ?').bind(s.endpoint).run();
    } catch (e) { console.log('push error', e.message); }
  }));
}

async function api(req, env, ctx, path) {
  const db = env.DB, json = (n, o = {}) => Response.json(o, { status: n, headers: { 'cache-control': 'no-store' } });
  if (path === '/api/key' && req.method === 'GET') return json(200, { key: (await keys(db)).pub });
  if (req.method !== 'POST') return json(405);
  const raw = await req.text(); if (raw.length > (path === '/api/save' || path === '/api/chat' ? 16000 : 5000)) return json(413);
  let b; try { b = JSON.parse(raw); } catch { return json(400); }
  if (!b || typeof b !== 'object') return json(400);

  if (path === '/api/demo') {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), x => ABC[x % ABC.length]).join('');
    if (await get(db, code)) return json(503);
    const d = await create(db, code, null, true); return d ? json(200, await full(db, d)) : json(429);
  }
  const code = String(b.code || '').toUpperCase(); if (!/^[A-Z0-9]{6}$/.test(code)) return json(404);
  let d = await get(db, code);

  if (path === '/api/reading') {
    const s = String(b.secret || ''); if (!okMoist(b.moisture) || s.length < 16) return json(400);
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))), x => x.toString(16).padStart(2, '0')).join('');
    if (!d && !(d = await create(db, code, hash, false))) return json(429);
    if (d.secret !== hash) return json(403);
    await reading(db, d, Math.round(b.moisture)); ctx.waitUntil(check(db, code)); return json(200);
  }
  if (!d) return json(404);
  if (path === '/api/state') return json(200, await full(db, d, b.last));
  if (path === '/api/load') { const s = await saved(db, code); return json(200, s ? { rev: s.rev, data: JSON.parse(s.data) } : {}); }
  // თამაშის შედეგი და ბაღი. rev იცავს, რომ ერთმა ტელეფონმა მეორისას არ გადააწეროს
  if (path === '/api/save') {
    const v = b.data; if (!v || typeof v !== 'object' || Array.isArray(v) || !Object.values(v).every(x => typeof x === 'string') || !Number.isSafeInteger(b.rev)) return json(400);
    const t = JSON.stringify(v), q = b.rev ? db.prepare('UPDATE saves SET rev = rev + 1, data = ? WHERE code = ? AND rev = ?').bind(t, code, b.rev) : db.prepare('INSERT OR IGNORE INTO saves VALUES (?2, 1, ?1)').bind(t, code);
    if ((await q.run()).meta.changes) return json(200, { rev: b.rev + 1 });
    const s = await saved(db, code); return s ? json(200, { rev: s.rev, data: JSON.parse(s.data) }) : json(200, { rev: 0, data: {} });
  }
  if (path === '/api/setup') {
    if (!Object.hasOwn(KINDS, b.kind)) return json(400);
    await db.prepare('UPDATE devices SET kind = ?, name = ?, tz = ? WHERE code = ?').bind(b.kind, String(b.name || '').trim().slice(0, 20), okTz(b.tz) ? b.tz : d.tz, code).run();
    return json(200, await full(db, await get(db, code)));
  }
  // საუბარი: თითო მოწყობილობაზე დღეში PER, სულ ALL, რომ უფასო ლიმიტში დავრჩეთ
  if (path === '/api/chat') {
    if (!valid(b)) return json(400);
    const day = new Date().toISOString().slice(0, 10), bump = (k, max) => db.prepare('INSERT INTO chat VALUES (?1, ?2, 1) ON CONFLICT (code, day) DO UPDATE SET n = n + 1 WHERE n < ?3').bind(k, day, max).run().then(r => r.meta.changes > 0);
    if (!await bump(code, PER) || !await bump('*', ALL)) return json(429);
    const tz = okTz(d.tz) ? d.tz : 'Asia/Tbilisi';
    try { const t = await answer(env.AI, prompt(d, b, hour(tz), new Date().getMonth() + 1)); return t ? json(200, { t }) : json(502); }
    catch (e) { console.log('ai', e.message); return json(/neuron|allocation|limit|4006|3036/i.test(e.message) ? 429 : 502); }
  }
  if (path === '/api/subscribe') {
    if (!okSub(b.sub)) return json(400);
    await db.prepare('INSERT OR REPLACE INTO subs VALUES (?, ?, ?, ?)').bind(b.sub.endpoint, code, b.sub.keys.p256dh, b.sub.keys.auth).run(); return json(200);
  }
  if (path === '/api/leave') { await db.prepare('DELETE FROM subs WHERE endpoint = ? AND code = ?').bind(String(b.endpoint), code).run(); return json(200); }
  if (path === '/api/demo/set' && d.demo) {
    if (!okMoist(b.moisture)) return json(400);
    await reading(db, d, Math.round(b.moisture)); ctx.waitUntil(sleep(8000).then(() => check(db, code))); return json(200, await full(db, await get(db, code)));
  }
  return json(404);
}

const DAILY = '17 1 * * *'; // იგივე წერია wrangler.jsonc-ში
async function clean(db, now) {
  await db.prepare('DELETE FROM devices WHERE demo = 1 AND seen < ?').bind(now - 30 * DAY).run();
  await db.prepare('DELETE FROM log WHERE t < ? OR code NOT IN (SELECT code FROM devices)').bind(now - 400 * DAY).run();
  await db.prepare('DELETE FROM chat WHERE day < ?').bind(new Date(now - 2 * DAY).toISOString().slice(0, 10)).run();
  await db.prepare('DELETE FROM saves WHERE code NOT IN (SELECT code FROM devices)').run();
  await db.prepare('DELETE FROM subs WHERE code NOT IN (SELECT code FROM devices)').run();
}

export default {
  async fetch(req, env, ctx) {
    const path = new URL(req.url).pathname;
    const cors = { 'access-control-allow-origin': SITE, 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    let r; try { r = await api(req, env, ctx, path); } catch (e) { console.log(e.stack); r = Response.json({}, { status: 500 }); }
    for (const [k, v] of Object.entries(cors)) r.headers.set(k, v);
    return r;
  },
  // ყოველ 5 წუთში: დილით გადადებული შეტყობინებები, ყოველდღიური შეხსენება და გაჩუმებული მოწყობილობები. დღეში ერთხელ: ძველი ჩანაწერების წაშლა
  async scheduled(e, env) {
    const now = Date.now(), db = env.DB;
    if (e.cron === DAILY) return clean(db, now);
    const { results } = await db.prepare(`SELECT DISTINCT d.* FROM devices d JOIN subs s ON s.code = d.code WHERE d.thanks > 0 OR (d.demo = 0 AND d.off_push = 0 AND d.seen < ?) OR (d.dry_push < ? AND d.moisture < 40) ORDER BY RANDOM() LIMIT 500`).bind(now - OFFLINE, now - DAY).all();
    for (const d of results.filter(due).slice(0, 8)) await check(db, d.code);
    await db.prepare('UPDATE devices SET thanks = 0 WHERE thanks > 0 AND thanks < ?').bind(now - HOUR).run();
  },
};
