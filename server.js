// ESP32-ის გაზომვა:  POST /api/reading  {"code":"7K29QM","secret":"<მინ. 16 სიმბოლო>","moisture":42}
// კოდსა და secret-ს ESP32 თვითონ ქმნის და ინახავს. პირველი გაზომვა მოწყობილობას არეგისტრირებს.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { randomInt, createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as webpush from 'web-push';
import { KINDS, isNight, linesFor, pick } from './docs/lines.js';

const dir = path.dirname(fileURLToPath(import.meta.url));
const dbFile = process.env.DB || path.join(dir, 'data.json');
const PORT = Number(process.env.PORT || 8787);
const H = 3600e3, OFFLINE = 26 * H, DEMO_DELAY = 6000;
const ABC = 'ACDEFGHJKLMNPQRTUVWXY34679';
const CODE = /^[A-Z0-9]{6}$/;

const old = fs.existsSync(dbFile) ? JSON.parse(fs.readFileSync(dbFile, 'utf8')) : {};
const db = old.v === 2 ? old : { v: 2, vapid: old.vapid || webpush.generateVAPIDKeys(), devices: {} };
const save = () => { fs.writeFileSync(dbFile + '.tmp', JSON.stringify(db)); fs.renameSync(dbFile + '.tmp', dbFile); };
save();
webpush.setVapidDetails('https://example.com', db.vapid.publicKey, db.vapid.privateKey);

const timers = new Map();
const get = c => Object.hasOwn(db.devices, c) ? db.devices[c] : null;
let made = 0; setInterval(() => { made = 0; }, 60e3).unref();
function create(code, extra) {
  if (++made > 30 || Object.keys(db.devices).length > 20000) return null;
  return db.devices[code] = { name: '', kind: 'leafy', tz: 'Asia/Tbilisi', moisture: null, seen: 0, watered: 0, dryPush: 0, offPush: false, thanks: 0, subs: [], ...extra };
}
const hour = tz => Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: tz }).format());
const okTz = tz => { try { hour(tz); return typeof tz === 'string'; } catch { return false; } };

const pushHost = h => h === 'fcm.googleapis.com' || h === 'updates.push.services.mozilla.com' ||
  h.endsWith('.push.apple.com') || h.endsWith('.notify.windows.com');
const okSub = s => { try { const u = new URL(s.endpoint); return u.protocol === 'https:' && pushHost(u.hostname) && typeof s.keys.p256dh === 'string' && typeof s.keys.auth === 'string'; } catch { return false; } };

async function push(d, mood) {
  const msg = JSON.stringify({ title: d.name || KINDS[d.kind].name, body: pick(linesFor(mood, d.kind)) });
  for (const s of [...d.subs]) {
    try { await webpush.sendNotification(s, msg, { urgency: 'high', TTL: 6 * 3600 }); console.log('push ok', mood); }
    catch (e) {
      console.log('push error', mood, e.statusCode, e.body || e.message);
      if (e.statusCode === 404 || e.statusCode === 410) d.subs = d.subs.filter(x => x !== s);
    }
  }
  save();
}

function reading(d, m) {
  const now = Date.now(), dry = KINDS[d.kind].dry;
  if (d.moisture !== null && m - d.moisture >= 15) { d.watered = d.thanks = now; d.dryPush = 0; }
  if (m >= dry + 10) d.dryPush = 0;
  d.moisture = m; d.seen = now; d.offPush = false;
  save();
}

// რა უნდა ითქვას ახლა: ღამით ჩუმადაა, გამოშრობას დღეში ერთხელ ახსენებს
function check(d) {
  const now = Date.now();
  if (!d.subs.length || !d.seen) return;
  if (!d.demo && isNight(hour(d.tz))) { d.thanks = 0; return; }
  if (!d.demo && now - d.seen > OFFLINE) { if (!d.offPush) { d.offPush = true; push(d, 'offline'); } return; }
  if (d.thanks) { d.thanks = 0; return void push(d, 'happy'); }
  if (d.moisture < KINDS[d.kind].dry && now - d.dryPush > 24 * H) { d.dryPush = now; push(d, 'thirsty'); }
}
setInterval(() => Object.values(db.devices).forEach(check), 60e3);

const T = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', webmanifest: 'application/manifest+json', png: 'image/png', woff2: 'font/woff2' };
const files = new Set(['index.html', 'app.js', 'style.css', 'lines.js', 'quiz.js', 'music.js', 'scene3d.js', 'sw.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'font.woff2']);

async function body(req) {
  let b = '';
  for await (const c of req) { b += c; if (b.length > 5000) throw new Error('big'); }
  return JSON.parse(b);
}
const view = (code, d) => ({ code, name: d.name, kind: d.kind, moisture: d.moisture, seen: d.seen, watered: d.watered, demo: !!d.demo, now: Date.now() });

http.createServer(async (req, res) => {
  const json = (n, o = {}) => { res.writeHead(n, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)); };
  const p = req.url.split('?')[0];
  try {
    if (req.method === 'GET') {
      if (p === '/api/key') return json(200, { key: db.vapid.publicKey });
      const f = p === '/' ? 'index.html' : p.slice(1);
      if (!files.has(f)) return json(404);
      const buf = fs.readFileSync(path.join(dir, 'docs', f));
      const etag = '"' + createHash('sha1').update(buf).digest('hex').slice(0, 16) + '"';
      const h = { 'content-type': T[f.split('.').pop()], 'cache-control': f === 'font.woff2' ? 'public, max-age=31536000' : 'no-cache', etag };
      if (req.headers['if-none-match'] === etag) { res.writeHead(304, h); return res.end(); }
      res.writeHead(200, h); return res.end(buf);
    }
    if (req.method !== 'POST') return json(405);
    const b = await body(req);

    if (p === '/api/demo') {
      let code; do code = Array.from({ length: 6 }, () => ABC[randomInt(ABC.length)]).join(''); while (get(code));
      const d = create(code, { demo: true, moisture: 62, seen: Date.now() });
      if (!d) return json(429); save(); return json(200, view(code, d));
    }
    const code = String(b.code || '').toUpperCase();
    if (!CODE.test(code)) return json(404);
    let d = get(code);

    if (p === '/api/reading') {
      const m = Number(b.moisture), s = String(b.secret || '');
      if (typeof b.moisture !== 'number' || !(m >= 0 && m <= 100) || s.length < 16) return json(400);
      const hash = createHash('sha256').update(s).digest('hex');
      if (d ? d.secret !== hash : !(d = create(code, { secret: hash }))) return json(d ? 403 : 429);
      reading(d, Math.round(m)); check(d); return json(200);
    }
    if (!d) return json(404);
    if (p === '/api/state') return json(200, view(code, d));
    if (p === '/api/setup') {
      if (!Object.hasOwn(KINDS, b.kind)) return json(400);
      d.kind = b.kind; d.name = String(b.name || '').trim().slice(0, 20); if (okTz(b.tz)) d.tz = b.tz;
      save(); return json(200, view(code, d));
    }
    if (p === '/api/subscribe') {
      if (!okSub(b.sub)) return json(400);
      d.subs = d.subs.filter(s => s.endpoint !== b.sub.endpoint).concat({ endpoint: b.sub.endpoint, keys: { p256dh: b.sub.keys.p256dh, auth: b.sub.keys.auth } }).slice(-10);
      save(); return json(200);
    }
    if (p === '/api/leave') { d.subs = d.subs.filter(s => s.endpoint !== b.endpoint); save(); return json(200); }
    if (p === '/api/demo/set' && d.demo) {
      const m = Number(b.moisture); if (!(m >= 0 && m <= 100)) return json(400);
      reading(d, Math.round(m)); if (m < 30) d.dryPush = 0;
      clearTimeout(timers.get(code)); timers.set(code, setTimeout(() => { timers.delete(code); check(d); }, DEMO_DELAY));
      return json(200, view(code, d));
    }
    json(404);
  } catch { if (!res.headersSent) json(400); }
}).listen(PORT, '127.0.0.1', () => console.log('http://localhost:' + PORT));
