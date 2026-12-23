import { KINDS, WET, isNight, linesFor, pick } from './lines.js';
import { SAY, POTS } from './quiz.js';
import { SHOP, POTBASE } from './shop.js';
import { createMap } from './map.js';
import * as music from './music.js';

const $ = id => document.getElementById(id);
const NET = 'კავშირი ვერ დამყარდა. სცადე თავიდან.';
const H = 3600e3;

/* ---------- ნახატი ---------- */
const bigLeaf = (a, d, len, c, w) => `<g class="leaf" style="--a:${a};--d:${d}"><g class="sway" style="--w:${w}s"><path class="stem" d="M0 6V${-len}"/><g transform="translate(0 ${-len})"><g class="tip" style="--t:${d * .7}"><path class="${c}" d="M0 14C-44 4-46-44 0-78C46-44 44 4 0 14Z"/><path class="vein" d="M0 4V-56M0-14L-18-28M0-14L18-28M0-32L-13-44M0-32L13-44"/></g></g></g></g>`;
const smallLeaf = (a, d, y) => `<g transform="translate(0 ${y})"><g class="leaf" style="--a:${a};--d:${d}"><path class="g1" d="M0 0C-20-14-20-42 0-62C20-42 20-14 0 0Z"/><path class="vein" d="M0-8V-44"/></g></g>`;
const petals = Array.from({ length: 10 }, (_, i) => `<ellipse cy="-33" rx="12" ry="22" fill="${i % 2 ? '#ffd9e2' : '#ffc2d1'}" transform="rotate(${i * 36})"/>`).join('');
const needles = [[-20, -30], [0, -44], [20, -30], [-20, -78], [0, -92], [20, -78], [-10, -118], [12, -118]].map(([x, y]) => `<path class="needle" d="M${x - 4} ${y - 4}l4 5 4-5"/>`).join('');
const GREEN = {
  leafy: bigLeaf(-62, -38, 46, 'g1', -1) + bigLeaf(62, 38, 46, 'g1', -2.4) + bigLeaf(-31, -56, 78, 'g2', -3) + bigLeaf(31, 56, 78, 'g2', -.4) + bigLeaf(0, 40, 98, 'g1', -1.8),
  flower: `<g class="leaf" style="--a:0;--d:16"><g class="sway"><path class="stem" d="M0 6V-124"/>${smallLeaf(-58, -52, -26)}${smallLeaf(58, 52, -50)}<g transform="translate(0 -126)"><g class="tip" style="--t:88">${petals}<circle r="19" fill="#f6b93b"/><circle r="11" fill="#e79a22"/></g></g></g></g>`,
  cactus: `<g class="cact"><path class="g1" d="M-30-62h-20a12 12 0 0 1-12-12v-20a11 11 0 0 0-22 0v24a30 30 0 0 0 30 30h24ZM30-44h20a30 30 0 0 0 30-30v-22a11 11 0 0 0-22 0v18a12 12 0 0 1-12 12h-16Z"/><path class="g2" d="M-38 12V-112a38 38 0 0 1 76 0V12Z"/>${needles}<g transform="translate(8 -150)"><circle cx="-9" r="9" fill="#ff8fab"/><circle cx="9" r="9" fill="#ff8fab"/><circle cy="-9" r="9" fill="#ff8fab"/><circle cy="8" r="9" fill="#ff8fab"/><circle r="6" fill="#ffe08a"/></g></g>`,
};
const FACE = `<g class="face" transform="translate(160 312)">
<g class="f-ok"><g class="eyes"><circle class="ink" cx="-24" cy="-8" r="7.5"/><circle class="ink" cx="24" cy="-8" r="7.5"/><circle cx="-21.500" cy="-11" r="2.600" fill="#fff"/><circle cx="26.500" cy="-11" r="2.600" fill="#fff"/></g><path class="pen" d="M-10 6Q0 16 10 6"/><ellipse class="cheek" cx="-40" cy="6" rx="9" ry="6"/><ellipse class="cheek" cx="40" cy="6" rx="9" ry="6"/></g>
<g class="f-happy"><path class="pen" d="M-33-5q9-11 18 0M15-5q9-11 18 0"/><path class="ink" d="M-14 3H14Q12 22 0 22T-14 3Z"/><path fill="#ff8a80" d="M-8 17Q0 11 8 17Q4 22 0 22T-8 17Z"/><ellipse class="cheek" cx="-42" cy="6" rx="10" ry="7"/><ellipse class="cheek" cx="42" cy="6" rx="10" ry="7"/></g>
<g class="f-thirsty"><path class="pen" d="M-34-21l15-5M34-21l-15-5"/><g class="eyes"><circle class="ink" cx="-24" cy="-6" r="7"/><circle class="ink" cx="24" cy="-6" r="7"/></g><path class="pen" d="M-12 14Q0 3 12 14"/><path fill="#9edcf7" d="M50-24q9 12 0 17q-9-5 0-17Z"/></g>
<g class="f-wet"><g class="eyes"><circle cx="-24" cy="-8" r="11" fill="#fff"/><circle cx="24" cy="-8" r="11" fill="#fff"/><circle class="ink" cx="-24" cy="-8" r="5"/><circle class="ink" cx="24" cy="-8" r="5"/></g><path class="pen" d="M-14 11q5-7 9.500 0t9.500 0t9.500 0"/></g>
<g class="f-sleep"><path class="pen" d="M-33-8q9 9 18 0M15-8q9 9 18 0"/><ellipse class="ink" cy="9" rx="5" ry="6"/><ellipse class="cheek" cx="-40" cy="6" rx="9" ry="6"/><ellipse class="cheek" cx="40" cy="6" rx="9" ry="6"/></g></g>`;
const plant = (kind, mood = 'ok', droop = 0) => `<g class="plant k-${kind} m-${mood}" style="--droop:${droop}"><g transform="translate(160 262)">${GREEN[kind]}</g>
<ellipse class="soil" cx="160" cy="262" rx="66" ry="11"/><path class="pot1" d="M92 278H228L212 352Q210 362 200 362H120Q110 362 108 352Z"/><path class="pot2" d="M92 278H228L226 288H94Z"/><path class="pot1" d="M84 262H236V272Q236 282 226 282H94Q84 282 84 272Z"/>${FACE}</g>`;
const bulbs = [[62, 200], [62, 160], [66, 122], [82, 88], [106, 62], [140, 46], [180, 46], [214, 62], [238, 88], [254, 122], [258, 160], [258, 200]];
const scene = kind => `<defs><linearGradient id="sky" x2="0" y2="1"><stop class="sky1"/><stop class="sky2" offset="1"/></linearGradient><clipPath id="win"><path d="M62 362V142a98 98 0 0 1 196 0V362Z"/></clipPath></defs>
<g clip-path="url(#win)"><rect x="60" y="40" width="200" height="324" fill="url(#sky)"/>
<circle class="sun" cx="208" cy="100" r="24" fill="#ffd45e"/>
<g class="moon"><circle cx="212" cy="98" r="23" fill="#fbe9ae"/><circle cx="222" cy="91" r="20" fill="#111c3d"/></g>
<g class="stars" fill="#fff"><circle cx="92" cy="122" r="2.500"/><circle cx="122" cy="82" r="2"/><circle cx="160" cy="66" r="2.500"/><circle cx="176" cy="116" r="2"/><circle cx="238" cy="146" r="2.500"/><circle cx="82" cy="172" r="2"/><circle cx="142" cy="140" r="1.800"/></g>
<g class="cloud" fill="#fff" opacity=".85"><circle cx="92" cy="120" r="13"/><circle cx="109" cy="112" r="17"/><circle cx="127" cy="120" r="12"/><rect x="80" y="119" width="58" height="14" rx="7"/></g></g>
<path class="frame" stroke-width="9" d="M62 366V142a98 98 0 0 1 196 0V366"/>
<g class="lights"><path fill="none" stroke="#2d5a43" stroke-width="3" d="M62 210V142a98 98 0 0 1 196 0V210"/>${bulbs.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="${['#ff5c5c', '#ffd23f', '#57c785', '#5aa9f2'][i % 4]}"/>`).join('')}</g>
<rect class="shelf" x="-500" y="360" width="1320" height="22"/><rect class="shelf2" x="-500" y="380" width="1320" height="12"/>
<g id="actor">${plant(kind)}</g>
<g class="rain">${[104, 132, 160, 188, 216].map((x, i) => `<path style="--w:${-i * .31}s" d="M${x} 80q10 14 0 20q-10-6 0-20Z"/>`).join('')}</g>
<g class="fly"><path fill="#ff9d5c" d="M0 0C-16-16-20 4 0 4C20 4 16-16 0 0Z"/><rect x="-1.500" y="-4" width="3" height="11" rx="1.500" fill="#4a332a"/></g>
<g class="zz"><text x="218" y="286">z</text><text x="218" y="286">z</text><text x="218" y="286">z</text></g>`;

document.querySelectorAll('[data-hero]').forEach(s => s.innerHTML = plant(s.dataset.hero, 'happy'));
document.querySelectorAll('[data-kinds]').forEach(f => f.innerHTML = Object.entries(KINDS).map(([k, v]) =>
  `<label><input type="radio" name="${f.dataset.kinds}" value="${k}" aria-label="${v.name}"><svg viewBox="40 60 240 310" aria-hidden="true">${plant(k)}</svg></label>`).join(''));
const kindOf = n => document.querySelector(`[name=${n}]:checked`)?.value || 'leafy';
const setKind = (n, k) => { document.querySelector(`[name=${n}][value=${k}]`).checked = true; };

/* ---------- 3D (თუ ტელეფონს არ შეუძლია, რჩება ნახატი) ---------- */
let three = null, quiz = null, playing = null;
const load3d = import('./scene3d.js').then(m => {
  if (!document.createElement('canvas').getContext('webgl2')) throw new Error('webgl2');
  three = m.createScene($('gl'), { calm: matchMedia('(prefers-reduced-motion:reduce)').matches });
  $('shopBtn').hidden = false; three.bind($('plantBtn')); if (st) { render(); fit(); } run();
}).catch(e => { console.error(e); $('gl').hidden = true; $('scene').removeAttribute('hidden'); });
const run = () => { if (three) document.body.dataset.screen === 'home' && !document.hidden && $('map').hidden ? three.start() : three.stop(); };
const fit = () => { const p = quiz ? $('quiz') : $('panel'); if (!quiz && p.offsetHeight) $('home').style.setProperty('--pb', innerHeight - p.offsetTop + 'px'); if (three && p.offsetHeight) three.inset(document.querySelector('.talk').getBoundingClientRect().bottom + 6, innerHeight - p.offsetTop + 4); };
addEventListener('resize', fit); new ResizeObserver(fit).observe($('panel')); new ResizeObserver(fit).observe($('quiz'));
document.addEventListener('visibilitychange', run);

/* ---------- სერვერი ---------- */
const store = JSON.parse(localStorage.plant || 'null');
let st = store, skew = 0, forceNight = null, line = '', shown = '', lostNet = false;
// GitHub Pages-ზე სერვერი არ არის: აპი მხოლოდ სატესტო მცენარით მუშაობს
const API = ''; // სერვერის მისამართი, მაგ. https://yvavili.NAME.workers.dev/
const SERVER = !!API || !location.hostname.endsWith('.github.io');
async function local(u, b) {
  const t = Date.now();
  if (u === '/api/demo') return { code: 'TEST', name: '', kind: 'leafy', moisture: 62, seen: t, watered: 0, demo: true, now: t };
  if (u === '/api/setup') return { ...st, kind: b.kind, name: b.name.slice(0, 20), now: t };
  if (u === '/api/demo/set') {
    const wet = b.moisture - st.moisture >= 15, m = wet ? 'happy' : b.moisture < KINDS[st.kind].dry ? 'thirsty' : '';
    if (m && 'Notification' in window && Notification.permission === 'granted')
      navigator.serviceWorker.ready.then(r => r.active.postMessage({ delay: 6000, title: st.name, body: linesFor(m, st.kind)[0] }));
    return { ...st, moisture: b.moisture, seen: t, watered: wet ? t : st.watered, now: t };
  }
  return { ...st, now: t };
}
const post = async (u, b) => {
  if (!SERVER) return local(u, b);
  const r = await fetch(API + u.slice(1), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
  if (!r.ok) throw Object.assign(new Error(u), { status: r.status });
  return r.json();
};
const keep = s => { if (s.now) skew = s.now - Date.now(); st = s; localStorage.plant = JSON.stringify(s); };

const show = id => {
  document.querySelectorAll('main').forEach(m => m.hidden = m.id !== id);
  document.querySelectorAll('.err').forEach(e => e.textContent = '');
  document.body.dataset.screen = id; scrollTo(0, 0); run();
};
const fail = (id, t) => { $(id).querySelector('.err').textContent = t; };
const busy = async (b, id, fn) => {
  b.disabled = true; fail(id, '');
  try { await fn(); } catch (e) { console.error(e); fail(id, e.status === 404 ? 'ასეთი კოდი ვერ ვიპოვე. გადაამოწმე, დაკავშირებულია თუ არა მოწყობილობა Wi-Fi-ზე.' : NET); }
  b.disabled = false;
};

/* ---------- განწყობა ---------- */
const now = () => Date.now() + skew;
const night = () => forceNight ?? isNight(new Date().getHours());
const time = () => { if (night()) return 'night'; const h = new Date().getHours(); return h < 11 && h >= 8 ? 'morning' : h >= 18 && h < 22 ? 'evening' : 'day'; };
const dry = () => st.moisture !== null && st.moisture < KINDS[st.kind].dry;
function mood() {
  if (night()) return dry() ? 'sleepThirsty' : 'sleep';
  if (!st.seen) return 'waiting';
  if (!st.demo && now() - st.seen > 26 * H) return 'offline';
  if (dry()) return 'thirsty';
  if (st.moisture > WET) return 'wet';
  if (st.watered && now() - st.watered < 3 * H) return 'happy';
  return 'ok';
}
const FACES = { sleepThirsty: 'sleep', waiting: 'ok', offline: 'thirsty' };
const festive = () => { const d = new Date(), m = d.getMonth(), n = d.getDate(); return (m === 11 && n >= 15) || (m === 0 && n <= 14); };
const speak = t => { line = t; const b = $('bubble'); b.textContent = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); };
function say(m) {
  let l = linesFor(m, st.kind);
  if (m === 'ok') {
    const t = time(), d = new Date();
    if (t === 'morning' || t === 'evening') l = [...l, ...linesFor(t, st.kind)];
    if ((d.getMonth() === 11 && d.getDate() === 31) || (d.getMonth() === 0 && d.getDate() <= 2)) l = [...l, ...linesFor('newyear', st.kind)];
  }
  speak(m === shown || !['happy', 'thirsty'].includes(m) ? pick(l, line) : l[0]); // მდგომარეობის შეცვლისას ჯერ მთავარი სათქმელი
}
const ago = t => {
  const m = Math.floor((now() - t) / 60e3);
  if (m < 2) return 'ახლახან';
  if (m < 60) return m + ' წუთის წინ';
  if (m < 1440) return Math.floor(m / 60) + ' საათის წინ';
  return Math.floor(m / 1440) + ' დღის წინ';
};

let drawn = '';
function render() {
  const m = mood(), face = FACES[m] || m, t = time(), body = document.body;
  if (drawn !== st.kind) { $('scene').innerHTML = scene(st.kind); drawn = st.kind; }
  body.dataset.time = t; body.dataset.mood = face; body.classList.toggle('festive', festive());
  const g = document.querySelector('#actor .plant'); g.setAttribute('class', `plant k-${st.kind} m-${face}`);
  const droop = dry() ? Math.min(1, .55 + .45 * (1 - st.moisture / KINDS[st.kind].dry)) : 0;
  g.style.setProperty('--droop', droop);
  const pot = POTBASE[localStorage.pot] || localStorage.pot;
  for (const [k, v] of [['--p1', pot], ['--p2', `color-mix(in srgb,${pot},#000 15%)`]]) pot ? g.style.setProperty(k, v) : g.style.removeProperty(k);
  body.toggleAttribute('data-dry', dry()); $('quizBtn').classList.toggle('locked', dry()); $('lock').toggleAttribute('hidden', !dry()); purse();
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(body).getPropertyValue('--wall').trim();
  if (dry() && !$('map').hidden) closeMap();
  if (playing && (playing.night !== night() || dry())) quiet();
  three?.set({ kind: st.kind, mood: quiz && face === 'sleep' ? 'ok' : face, time: t, droop, festive: festive(), pot: localStorage.pot, wall: localStorage.wall });
  $('title').textContent = st.name || KINDS[st.kind].name;
  $('pct').textContent = st.moisture === null ? '–' : st.moisture + '%';
  $('fill').style.width = (st.moisture || 0) + '%';
  $('last').textContent = lostNet ? 'ინტერნეტი არ არის. ბოლო მონაცემს ვაჩვენებ.' : st.watered ? 'ბოლოს მომრწყე: ' + ago(st.watered) : st.seen ? 'გაიზომა: ' + ago(st.seen) : '';
  $('bellBtn').hidden = !('Notification' in window) || Notification.permission !== 'default';
  if (m !== shown && !quiz) { say(m); shown = m; }
}
let rainT;
function rain() { three?.water(); document.body.classList.add('watering'); clearTimeout(rainT); rainT = setTimeout(() => document.body.classList.remove('watering'), 3200); }
function update(s) { const w = st?.watered || 0; keep(s); if (s.watered > w && !night()) rain(); render(); }
async function refresh() {
  if (!st || document.hidden || document.body.dataset.screen !== 'home') return;
  try { const s = await post('/api/state', { code: st.code }); lostNet = false; update(s); }
  catch (e) { if (e.status === 404) return reset(); lostNet = true; render(); }
}
function home() { show('home'); shown = ''; render(); fit(); refresh(); syncPush(); }
function reset() { localStorage.removeItem('plant'); st = null; shown = ''; forceNight = null; delete document.body.dataset.time; first(); }
setInterval(refresh, 15e3);
setInterval(() => { if (st && document.body.dataset.screen === 'home' && !document.hidden && !quiz) say(mood()); }, 25e3);
document.addEventListener('visibilitychange', refresh);

/* ---------- შეტყობინებები ---------- */
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function subscribe() {
  if (!SERVER) return;
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('sw')), 10e3))]);
  let sub = await reg.pushManager.getSubscription();
  if (!sub) { const { key } = await (await fetch(API + 'api/key')).json(); sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) }); }
  await post('/api/subscribe', { code: st.code, sub });
}
const syncPush = () => { if ('PushManager' in window && Notification.permission === 'granted') subscribe().catch(console.error); };
async function askBell() {
  if (await Notification.requestPermission() !== 'granted') return false;
  await subscribe(); return true;
}

/* ---------- ღილაკები ---------- */
const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
let prompt;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; $('doInstall').hidden = false; $('android').hidden = true; });
$('doInstall').onclick = async () => { prompt.prompt(); await prompt.userChoice; $('doInstall').hidden = true; $('android').hidden = false; };
const begin = () => st ? home() : first();
$('skip').onclick = begin;
$('toCode').onclick = () => { show('pair'); $('code').focus(); };
$('back').onclick = () => show('wifi');
const meet = () => { setKind('k1', st.kind); $('name').value = ''; $('name').placeholder = KINDS[st.kind].name; show('meet'); };
document.querySelector('[data-kinds=k1]').onchange = () => { $('name').placeholder = KINDS[kindOf('k1')].name; };
async function first() { if (SERVER) return show('wifi'); keep(await post('/api/demo', {})); meet(); }
$('demo').onclick = e => busy(e.target, 'wifi', async () => { keep(await post('/api/demo', {})); meet(); });
$('checkCode').onclick = e => {
  const code = $('code').value.trim().toUpperCase();
  if (code.length !== 6) return fail('pair', 'კოდი 6 სიმბოლოა.');
  busy(e.target, 'pair', async () => { keep(await post('/api/state', { code })); if (st.name) next(); else meet(); });
};
$('code').onkeydown = e => { if (e.key === 'Enter') $('checkCode').click(); };
const setup = (kind, name) => post('/api/setup', { code: st.code, kind, name: name.trim() || KINDS[kind].name, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
const next = () => {
  if (!('PushManager' in window) || !('Notification' in window) || Notification.permission !== 'default') return home();
  $('bellHero').innerHTML = plant(st.kind); show('bell');
};
$('saveMeet').onclick = e => busy(e.target, 'meet', async () => { keep(await setup(kindOf('k1'), $('name').value)); next(); });
$('allow').onclick = e => busy(e.target, 'bell', async () => { await askBell(); home(); });
$('later').onclick = home;
$('bellBtn').onclick = async e => { e.target.disabled = true; try { await askBell(); } catch (x) { console.error(x); $('last').textContent = NET; } e.target.disabled = false; if (Notification.permission !== 'default') render(); };
$('plantBtn').onclick = () => { const a = $('actor'); a.classList.remove('poke'); void a.getBoundingClientRect(); a.classList.add('poke'); three?.poke(); if (!quiz) say(mood()); };

/* ---------- ქვიზი ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const quiet = () => { playing = null; music.stop(); three?.dance(null); $('music').setAttribute('aria-pressed', false); };
$('music').onclick = async () => {
  if (playing) return quiet();
  if (dry() && !night()) { three?.nope(); return speak(SAY.noDance[0]); }
  const me = playing = { night: night() }; $('music').setAttribute('aria-pressed', true);
  try { const beat = await music.play(me.night); if (playing !== me) return; three?.dance(beat); speak(pick(me.night ? SAY.lull : SAY.dance, line)); } catch (e) { console.error(e); quiet(); }
};
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) quiet(); });
$('photo').onclick = async () => {
  if (!three) return;
  const blob = await three.photo(), h = $('home'); h.classList.remove('flash'); void h.offsetWidth; h.classList.add('flash'); setTimeout(() => h.classList.remove('flash'), 500);
  if (!night()) speak(pick(SAY.photo, line));
  const f = new File([blob], 'mcenare.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [f] }) && (iOS || /Android/.test(navigator.userAgent))) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
/* ლეველები და ფოთლები. got: რომელ კითხვებზე გაქვს უკვე ნაპასუხები (ფოთოლი ერთხელ იძლევა), best: საუკეთესო შედეგი */
const PASS = 3, load = (k, d) => JSON.parse(localStorage[k] || d), loadQ = () => import('./questions.js').then(m => m.LEVELS);
const purse = () => { $('leaves').textContent = $('leaves2').textContent = $('leaves3').textContent = localStorage.leaves || 0; };
const earn = n => { localStorage.leaves = Number(localStorage.leaves || 0) + n; purse(); if (n > 0) { const c = $('coins'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); } };
const nextLevel = () => { const best = load('best', '[]'); for (const need of [PASS, 5]) for (let i = 0; i < 100; i++) if ((best[i] || 0) < need) return i; return Math.floor(Math.random() * 100); };
const map = createMap($('land'), { calm: matchMedia('(prefers-reduced-motion:reduce)').matches, onPick: l => startQuiz(l) });
const thirsty = () => { if (!dry()) return false; if (quiz) closeQuiz(); if (!$('map').hidden) closeMap(); three?.nope(); shown = mood(); speak(pick(SAY.locked, line)); return true; };
function openMap(from) {
  if (thirsty()) return;
  if (quiz) closeQuiz(); if (playing) quiet();
  const g = document.querySelector('#actor .plant').cloneNode(true); g.setAttribute('class', `plant k-${st.kind} m-happy`); g.style.setProperty('--droop', 0);
  $('map').hidden = false; run(); purse(); map.show({ best: load('best', '[]'), cur: nextLevel(), from, hero: g.outerHTML, pass: PASS });
}
function closeMap() { map.stop(); $('map').hidden = true; $('land').replaceChildren(); run(); $('quizBtn').focus({ preventScroll: true }); }
$('mapX').onclick = closeMap;
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('map').hidden && !$('shop').open) closeMap(); });
async function startQuiz(level) {
  if (thirsty()) return;
  let L; try { L = await loadQ(); } catch (e) { console.error(e); if (!$('map').hidden) closeMap(); return speak(NET); }
  if (!$('map').hidden) closeMap();
  quiz = { level, qs: shuffle(L[level].map((q, i) => ({ q, i }))), n: 0, res: [], won: 0 }; $('panel').hidden = true; $('quiz').hidden = false;
  render(); speak(pick(night() ? SAY.night : SAY.start)); ask();
}
function dots() { $('dots').innerHTML = quiz.qs.map((_, i) => `<i class="${quiz.res[i] ?? (i === quiz.n ? 'now' : '')}"></i>`).join(''); $('dots').setAttribute('aria-label', `კითხვა ${Math.min(quiz.n + 1, 5)} / 5`); }
function ask() {
  const { q: [q, ok, a, b, why], i } = quiz.qs[quiz.n]; dots(); $('lvl').textContent = 'ლეველი ' + (quiz.level + 1);
  $('q').textContent = q; $('why').hidden = $('qNext').hidden = $('qAgain').hidden = $('won').hidden = true; $('opts').hidden = false; $('opts').replaceChildren(...shuffle([ok, a, b]).map(t => {
    const o = document.createElement('button'); o.className = 'opt'; o.textContent = t;
    o.onclick = () => {
      const right = t === ok; quiz.res[quiz.n] = right ? 'yes' : 'no'; dots();
      for (const x of $('opts').children) { x.disabled = true; x.classList.add(x.textContent === ok ? 'yes' : x === o ? 'no' : 'dim'); }
      if (right) {
        three?.cheer(); const got = load('got', '{}'), m = got[quiz.level] || 0;
        if (!(m & 1 << i)) { got[quiz.level] = m | 1 << i; localStorage.got = JSON.stringify(got); quiz.won += 2; earn(2); }
      } else three?.nope();
      speak(pick(right ? SAY.yes : SAY.no, line)); $('why').textContent = why; $('why').hidden = false;
      $('qNext').textContent = quiz.n < 4 ? 'შემდეგი' : 'შედეგი'; $('qNext').hidden = false;
    };
    return o;
  }));
  $('q').focus({ preventScroll: true });
}
function endQuiz() {
  const good = quiz.res.filter(r => r === 'yes').length, best = load('best', '[]'), was = best[quiz.level] || 0, pass = Math.max(good, was) >= PASS;
  if (good > was) { best[quiz.level] = good; localStorage.best = JSON.stringify(best); if (good === 5) { quiz.won += 5; earn(5); } }
  quiz.n = 5; quiz.pass = pass; dots(); $('opts').hidden = $('why').hidden = true;
  $('q').textContent = good >= PASS ? `${good} სწორია 5-დან. ლეველი გავლილია!` : `${good} სწორია 5-დან. გასავლელად 3 გჭირდება.`;
  $('won').hidden = !quiz.won; $('wonN').textContent = '+' + quiz.won;
  $('qNext').textContent = pass ? 'გზის გაგრძელება' : 'თავიდან ვცადო'; $('qAgain').hidden = !pass || Math.max(good, was) === 5;
  speak(SAY.end[good === 5 ? 2 : good >= PASS ? 1 : 0]); render(); if (good >= PASS) three?.cheer(true);
}
$('quizBtn').onclick = () => openMap();
$('qNext').onclick = () => { if (quiz.n >= 5) return quiz.pass ? openMap(quiz.level) : startQuiz(quiz.level); quiz.n++; if (quiz.n < 5) ask(); else endQuiz(); };
$('qAgain').onclick = () => startQuiz(quiz.level);
function closeQuiz() { quiz = null; $('quiz').hidden = true; $('panel').hidden = false; shown = ''; render(); $('quizBtn').focus({ preventScroll: true }); }
$('quizX').onclick = () => openMap();

/* ---------- მაღაზია ---------- */
const thumbs = {}, waiting = [];
function thumbOf(slot, id) { // სურათები თითო-თითოდ იხატება, რომ მაღაზია მაშინვე გაიხსნას
  if (!thumbs[id]) { const c = thumbs[id] = document.createElement('canvas'); c.width = c.height = 220; waiting.push(() => c.getContext('2d').drawImage(three.thumb(slot, id), 0, 0)); if (waiting.length === 1) setTimeout(drawThumb, 60); }
  return thumbs[id];
}
function drawThumb() { waiting[0](); waiting.shift(); if (waiting.length) setTimeout(drawThumb, 0); }
const leafIcon = document.querySelector('.lf').outerHTML;
function goods() {
  const own = load('own', '[]'), cash = Number(localStorage.leaves || 0);
  $('goods').replaceChildren(...SHOP.map(({ slot, title, items }) => {
    const s = document.createElement('section'), g = document.createElement('div'); s.innerHTML = `<h3>${title}</h3>`; g.className = 'goods'; s.append(g);
    g.append(...items.map(([id, name, price]) => {
      const has = own.includes(id), on = localStorage[slot] === id, c = document.createElement('div'), n = document.createElement('span'), b = document.createElement('button');
      c.className = 'good' + (on ? ' on' : ''); n.textContent = name; b.dataset.id = id;
      if (has) { b.className = 'alt'; b.textContent = on ? 'მოხსნა' : 'დადგმა'; b.setAttribute('aria-label', `${name}: ${b.textContent}`); }
      else { b.innerHTML = leafIcon + price; b.disabled = cash < price; b.setAttribute('aria-label', `${name}: ყიდვა, ${price} ფოთოლი`); }
      b.onclick = () => {
        if (!has) { const now = load('own', '[]'); if (now.includes(id) || Number(localStorage.leaves || 0) < price) return; localStorage.own = JSON.stringify([...now, id]); earn(-price); speak(pick(SAY.buy, line)); }
        if (on) localStorage.removeItem(slot); else localStorage[slot] = id;
        render(); goods(); $('goods').querySelector(`[data-id=${id}]`).focus({ preventScroll: true });
      };
      c.append(thumbOf(slot, id), n, b); return c;
    }));
    return s;
  }));
}
$('shopBtn').onclick = $('coins').onclick = $('coins2').onclick = () => { if (!three) return; goods(); $('shop').showModal(); };
$('shopX').onclick = () => $('shop').close();
$('shop').onclick = e => { if (e.target === $('shop')) $('shop').close(); };
function pots() {
  const pot = localStorage.pot || { leafy: '#ee7b48', flower: '#5a93e6', cactus: '#f6b52e' }[st.kind];
  $('pots').replaceChildren(...POTS.map(([c, name]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pot'; b.style.background = c; b.setAttribute('aria-label', name); b.setAttribute('aria-pressed', c === pot); b.onclick = () => { localStorage.pot = c; pots(); render(); }; return b; }));
}

$('gear').onclick = () => { pots(); setKind('k2', st.kind); $('name2').value = st.name; $('tests').hidden = !st.demo; $('tNight').textContent = night() ? 'გამაღვიძე' : 'დამაძინე'; $('sheet').showModal(); };
$('sheet').onclick = e => { if (e.target === $('sheet')) $('sheet').close(); };
$('saveSheet').onclick = async () => { try { update(await setup(kindOf('k2'), $('name2').value)); } catch { $('last').textContent = NET; } };
const test = async m => { $('sheet').close(); try { update(await post('/api/demo/set', { code: st.code, moisture: m })); } catch { $('last').textContent = NET; } };
$('tDry').onclick = () => { forceNight = false; test(4); };
$('tWater').onclick = () => { forceNight = false; test(st.moisture > 60 ? 100 : 74); };
$('tNight').onclick = () => { forceNight = !night(); $('sheet').close(); render(); };
if (!SERVER) { $('leave').hidden = true; $('testNote').textContent = 'ტესტი. შეტყობინება დაახლოებით 6 წამში მოვა. აპი ღია დატოვე.'; }
$('leave').onclick = async () => {
  if (!confirm('მოვხსნა ეს მოწყობილობა ამ ტელეფონიდან?')) return;
  const code = st.code; $('sheet').close(); reset();
  try { const r = await navigator.serviceWorker.getRegistration(), s = await r?.pushManager.getSubscription(); if (s) { await post('/api/leave', { code, endpoint: s.endpoint }); await s.unsubscribe(); } } catch (x) { console.error(x); }
};

{ // თაროს ნივთები აღარ არის: ნაყიდის ფოთლები ბრუნდება
  const gone = { books: 30, lamp: 60, cat: 100, cup: 25, hedgehog: 75, globe: 90 }, own = load('own', '[]'), back = own.reduce((a, k) => a + (gone[k] || 0), 0);
  if (back) { localStorage.own = JSON.stringify(own.filter(k => !gone[k])); localStorage.leaves = Number(localStorage.leaves || 0) + back; }
}
for (const k of ['seen', 'score', 'wear', 'left', 'right']) localStorage.removeItem(k);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(console.error);
if (standalone) begin(); else { $(iOS ? 'ios' : 'android').hidden = false; $('skip').hidden = iOS; show('install'); }
