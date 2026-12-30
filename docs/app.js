import { KINDS, CATS, GROUP, TITLE, WET, isNight, linesFor, pick } from './lines.js';
import { SAY, POTS } from './quiz.js';
import { SHOP, TABS, POTBASE, GIFTS } from './shop.js';
import { createMap, present } from './map.js';
import * as music from './music.js';
import { createTour } from './tour.js';
import { CARE, LIGHT, PET } from './care.js';
import { createCalendar, events, span } from './calendar.js';
import { createSync } from './sync.js';
import { createPlay, ART, STONE, SOIL, uri } from './play.js';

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
const sword = (a, d, l, w, c) => `<g class="leaf" style="--a:${a};--d:${d}"><path class="${c}" d="M${-w * .7} 8Q${-w * 1.2} ${-l * .6} 0 ${-l}Q${w * 1.2} ${-l * .6} ${w * .7} 8Z"/><path d="M0 2V${-l * .82}" stroke="#fff" stroke-opacity=".32" stroke-width="4" stroke-linecap="round"/></g>`;
const stemOf = (a, d, l, head, side = '') => `<g class="leaf" style="--a:${a};--d:${d}"><g class="sway"><path class="stem" d="M0 6V${-l}"/>${side}<g transform="translate(0 ${-l})"><g class="tip" style="--t:${d * 1.6}">${head}</g></g></g></g>`;
const roseHead = '<circle r="23" fill="#d92747"/><circle cx="-5" cy="-3" r="15" fill="#f0506c"/><path d="M-9 0a9 9 0 1 1 11 8" fill="none" stroke="#a5122f" stroke-width="4" stroke-linecap="round"/>';
const tulipHead = c => `<path d="M-19-30l9 9 10-15 10 15 9-9V-6q-2 18-19 18T-19-6Z" fill="${c}"/><path d="M0-36l10 15V6Q0 14-10 6V-21Z" fill="#fff" opacity=".22"/>`;
const orchidHead = '<g fill="#f3a3dc"><ellipse cy="-13" rx="8" ry="12"/><ellipse cx="-14" cy="-2" rx="13" ry="10"/><ellipse cx="14" cy="-2" rx="13" ry="10"/><ellipse cx="-8" cy="12" rx="8" ry="10"/><ellipse cx="8" cy="12" rx="8" ry="10"/></g><circle r="6" cy="2" fill="#c22f93"/><circle r="3" cy="4" fill="#ffd24a"/>';
GREEN.snake = sword(-24, -30, 104, 15, 'g1') + sword(24, 30, 110, 15, 'g1') + sword(-9, -24, 150, 16, 'g2') + sword(12, 26, 138, 16, 'g2') + sword(-40, -26, 66, 13, 'g2') + sword(40, 26, 70, 13, 'g2');
GREEN.aloe = sword(-68, -22, 92, 17, 'g1') + sword(68, 22, 92, 17, 'g1') + sword(-42, -30, 112, 18, 'g2') + sword(42, 30, 112, 18, 'g2') + sword(-16, -34, 126, 18, 'g1') + sword(17, 34, 122, 18, 'g1') + sword(0, 30, 92, 18, 'g2');
GREEN.orchid = sword(-72, -14, 82, 20, 'g1') + sword(72, 14, 82, 20, 'g1') + stemOf(-15, -26, 128, orchidHead, `<g transform="translate(-20 -86)">${orchidHead}</g>`) + stemOf(16, 28, 142, orchidHead, `<g transform="translate(20 -102)">${orchidHead}</g><g transform="translate(-6 -64) scale(.85)">${orchidHead}</g>`);
GREEN.rose = stemOf(-30, -36, 98, roseHead, smallLeaf(-58, -40, -34)) + stemOf(30, 36, 92, roseHead, smallLeaf(58, 40, -30)) + stemOf(0, 30, 136, roseHead, smallLeaf(-60, -44, -40) + smallLeaf(60, 44, -62));
GREEN.tulip = sword(-46, -26, 78, 13, 'g1') + sword(46, 26, 78, 13, 'g1') + stemOf(-22, -36, 100, tulipHead('#ffb43a')) + stemOf(22, 36, 98, tulipHead('#ff7a59')) + stemOf(0, 32, 134, tulipHead('#ee3f45'));
const FACE = `<g class="face" transform="translate(160 312)">
<g class="f-ok"><g class="eyes"><circle class="ink" cx="-24" cy="-8" r="7.5"/><circle class="ink" cx="24" cy="-8" r="7.5"/><circle cx="-21.500" cy="-11" r="2.600" fill="#fff"/><circle cx="26.500" cy="-11" r="2.600" fill="#fff"/></g><path class="pen" d="M-10 6Q0 16 10 6"/><ellipse class="cheek" cx="-40" cy="6" rx="9" ry="6"/><ellipse class="cheek" cx="40" cy="6" rx="9" ry="6"/></g>
<g class="f-happy"><path class="pen" d="M-33-5q9-11 18 0M15-5q9-11 18 0"/><path class="ink" d="M-14 3H14Q12 22 0 22T-14 3Z"/><path fill="#ff8a80" d="M-8 17Q0 11 8 17Q4 22 0 22T-8 17Z"/><ellipse class="cheek" cx="-42" cy="6" rx="10" ry="7"/><ellipse class="cheek" cx="42" cy="6" rx="10" ry="7"/></g>
<g class="f-thirsty"><path class="pen" d="M-34-21l15-5M34-21l-15-5"/><g class="eyes"><circle class="ink" cx="-24" cy="-6" r="7"/><circle class="ink" cx="24" cy="-6" r="7"/></g><path class="pen" d="M-12 14Q0 3 12 14"/><path fill="#9edcf7" d="M50-24q9 12 0 17q-9-5 0-17Z"/></g>
<g class="f-wet"><g class="eyes"><circle cx="-24" cy="-8" r="11" fill="#fff"/><circle cx="24" cy="-8" r="11" fill="#fff"/><circle class="ink" cx="-24" cy="-8" r="5"/><circle class="ink" cx="24" cy="-8" r="5"/></g><path class="pen" d="M-14 11q5-7 9.500 0t9.500 0t9.500 0"/></g>
<g class="f-sleep"><path class="pen" d="M-33-8q9 9 18 0M15-8q9 9 18 0"/><ellipse class="ink" cy="9" rx="5" ry="6"/><ellipse class="cheek" cx="-40" cy="6" rx="9" ry="6"/><ellipse class="cheek" cx="40" cy="6" rx="9" ry="6"/></g></g>`;
// ნახატი მხოლოდ რამდენიმე სახეობას აქვს, დანარჩენს ჯგუფის მსგავსი ენაცვლება
const like = k => GREEN[k] ? k : ['leafy', 'flower', 'aloe', 'leafy', 'leafy'][KINDS[k].cat];
const plant = (kind, mood = 'ok', droop = 0) => `<g class="plant k-${like(kind)} m-${mood}" style="--droop:${droop}"><g transform="translate(160 262)">${GREEN[like(kind)]}</g>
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
// სახეობის სურათი: ყველა ერთ ფაილშია, 10 სვეტად
const ORDER = Object.keys(KINDS), pic = k => { const i = ORDER.indexOf(k); return `<i class="pic" style="--x:${i % 10};--y:${Math.floor(i / 10)}"></i>`; };
const label = (list, i) => { const k = list[i].kind, n = list.slice(0, i).filter(p => p.kind === k).length, t = k === 'other' ? 'მცენარე' : KINDS[k].type.replace(/ \(.*/, ''); return n ? `${t} ${n + 1}` : t; };
const ALSO = { chloro: 'ხლოროფიტუმი', spath: 'ქალის ბედნიერება', anth: 'კაცის ბედნიერება', viol: 'ია იისფერი', schl: 'შობის კაქტუსი შლუმბერგერა', poin: 'შობის ვარსკვლავი', orchid: 'ფალენოფსისი', cala: 'მარანტა', jade: 'ფულის ხე ტოლსტიანკა', zamio: 'დოლარის ხე', snake: 'დედამთილის ენა', geran: 'პელარგონია', pothos: 'ეპიპრემნუმი', hibis: 'ჩინური ვარდი', mandar: 'ციტრუსი', lemon: 'ციტრუსი', flower: 'ზიზილა', sene: 'მარგალიტის ძაფი', cyperus: 'პაპირუსი', alocasia: 'კოლოკაზია', leafy: 'კალადიუმი', amar: 'ჰიპეასტრუმი', chili: 'ცხარე', hoya: 'ცვილის სურო' };
document.querySelectorAll('[data-kinds]').forEach(f => {
  f.innerHTML = CATS.map((c, i) => `<div class="cat">${c ? `<h3>${c}</h3>` : ''}${ORDER.filter(k => KINDS[k].cat === i).map(k => `<label data-find="${KINDS[k].type} ${ALSO[k] || ''}"><input type="radio" name="${f.dataset.kinds}" value="${k}" aria-label="${KINDS[k].type}">${pic(k)}<span>${KINDS[k].type}</span></label>`).join('')}</div>`).join('') + '<p class="soft none" hidden>ასეთი ვერ ვიპოვე. აირჩიე „სხვა მცენარე“.</p>';
  f.previousElementSibling.querySelector('input').oninput = e => find(f, e.target.value);
});
function find(f, q) { // „სხვა მცენარე“ ყოველთვის ჩანს
  q = q.trim().toLowerCase(); let any = false;
  for (const c of f.querySelectorAll('.cat')) { let some = false; for (const l of c.querySelectorAll('label')) { const hit = l.dataset.find.toLowerCase().includes(q), other = l.firstElementChild.value === 'other'; l.hidden = !hit && !other; some ||= hit || other; any ||= hit; } c.hidden = !some; }
  f.querySelector('.none').hidden = any;
}
const clearFind = n => { const f = document.querySelector(`[data-kinds=${n}]`); f.previousElementSibling.querySelector('input').value = ''; find(f, ''); };
const kindOf = n => document.querySelector(`[name=${n}]:checked`)?.value || 'leafy';
const setKind = (n, k) => { document.querySelector(`[name=${n}][value=${k}]`).checked = true; };

/* ---------- 3D (თუ ტელეფონს არ შეუძლია, რჩება ნახატი) ---------- */
let three = null, quiz = null, playing = null;
const load3d = import('./scene3d.js').then(m => {
  if (!document.createElement('canvas').getContext('webgl2')) throw new Error('webgl2');
  three = m.createScene($('gl'), { calm: matchMedia('(prefers-reduced-motion:reduce)').matches, onEdge: c => { edge = c; bar(); } });
  $('shopBtn').hidden = false; three.bind($('plantBtn')); if (st) { render(); fit(); } run();
}).catch(e => { console.error(e); $('gl').hidden = true; $('scene').removeAttribute('hidden'); });
// ტელეფონის ზედა ზოლი (საათი, ბატარეა) იმავე ფერშია, რაც აპის ზედა კიდე
let edge = '', barWas = '', barPx;
function bar() {
  let c = !$('match').hidden ? play?.edge || 'rgb(23,61,44)' : !$('map').hidden ? 'rgb(147,178,124)' : document.body.dataset.screen === 'home' ? three && edge || getComputedStyle(document.body).getPropertyValue('--wall').trim() : getComputedStyle(document.body).getPropertyValue('--floor').trim();
  const dim = [...document.querySelectorAll('dialog[open]')].some(d => d.id !== 'shop'); if (c + dim === barWas) return; barWas = c + dim;
  const g = barPx ||= document.createElement('canvas').getContext('2d', { willReadFrequently: true }); g.fillStyle = c; g.fillRect(0, 0, 1, 1); if (dim) { g.fillStyle = 'rgb(10 18 30/.5)'; g.fillRect(0, 0, 1, 1); }
  const v = `rgb(${[...g.getImageData(0, 0, 1, 1).data].slice(0, 3).join()})`; document.body.style.setProperty('--bar', c); document.body.style.backgroundColor = v; document.querySelector('meta[name=theme-color]').content = v;
}
for (const d of document.querySelectorAll('dialog')) new MutationObserver(bar).observe(d, { attributes: true, attributeFilter: ['open'] });
const run = () => { bar(); if (three) document.body.dataset.screen === 'home' && !document.hidden && $('map').hidden && $('match').hidden ? three.start() : three.stop(); };
const fit = () => { const p = $('shop').open ? $('shop') : quiz ? $('quiz') : $('panel'); if (p.id === 'panel' && p.offsetHeight) $('home').style.setProperty('--pb', innerHeight - p.offsetTop + 'px'); if (three && p.offsetHeight) three.inset(document.querySelector('.talk').getBoundingClientRect().bottom + 6, innerHeight - p.offsetTop + 4); };
addEventListener('resize', fit); new ResizeObserver(fit).observe($('panel')); new ResizeObserver(fit).observe($('quiz'));
document.addEventListener('visibilitychange', run);

/* ---------- სერვერი ---------- */
/* dev: სენსორის მდგომარეობა, ყველა მცენარისთვის საერთო. plants: მცენარეები თავისი სახეობით, ქოთნით, ფორმით და სკინით. st: არჩეული */
const MAX = 15, get = (k, d) => JSON.parse(localStorage[k] || d);
let dev = get('dev', 'null'), plants = get('plants', '[]'), sel = Math.min(Number(localStorage.sel || 0), Math.max(0, plants.length - 1)), moved = false;
if (!dev && localStorage.plant) { // ძველ ვერსიაში ერთი მცენარე იყო
  const { name, kind, ...d } = get('plant'); dev = d; plants = [{ kind, pot: localStorage.pot, skin: localStorage.skin }]; moved = true;
}
for (const p of plants) delete p.name; // სახელები აღარ არის
const view = () => dev && plants[sel] ? { ...dev, ...plants[sel] } : null;
let st = view(), skew = 0, forceNight = null, line = '', shown = '', lostNet = false;
// გვერდი GitHub-ზეა, სერვერი Cloudflare-ზე
const API = location.hostname.endsWith('.github.io') ? 'https://yvavili.abavaniko.workers.dev/' : '';
const SERVER = !!API || !location.hostname.endsWith('.github.io');
async function local(u, b) {
  const t = Date.now();
  if (u === '/api/demo') return { code: 'TEST', moisture: 62, seen: t, watered: 0, demo: true, log: [], now: t };
  if (u === '/api/demo/set') {
    const wet = b.moisture - dev.moisture >= 15, m = wet ? 'happy' : b.moisture < limit() ? 'thirsty' : '', g = group();
    if (m && 'Notification' in window && Notification.permission === 'granted')
      navigator.serviceWorker.ready.then(r => r.active.postMessage({ delay: 6000, title: TITLE, body: linesFor(m, g.kind, plants.length > 1)[0] }));
    return { ...dev, moisture: b.moisture, seen: t, watered: wet ? t : dev.watered, log: [...history(), ...events(history(), dev.moisture, b.moisture, t, limit())].slice(-400), now: t };
  }
  return { ...dev, now: t };
}
const post = async (u, b) => {
  if (!SERVER) return local(u, b);
  const r = await fetch(API + u.slice(1), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) });
  if (!r.ok) throw Object.assign(new Error(u), { status: r.status });
  return r.json();
};
// ერთი სენსორია, ამიტომ ზღვარს ყველაზე წყლისმოყვარული მცენარე ადგენს
const thirstiest = () => plants.reduce((a, p) => KINDS[p.kind].dry > KINDS[a.kind].dry ? p : a), limit = () => KINDS[thirstiest().kind].dry;
const group = () => ({ kind: thirstiest().kind, name: plants.length > 1 ? GROUP : '' });
const save = () => { localStorage.dev = JSON.stringify(dev); localStorage.plants = JSON.stringify(plants); localStorage.sel = sel; st = view(); for (const k of ['plant', 'pot', 'skin']) localStorage.removeItem(k); };
const keep = ({ now, name, kind, rev, ...d }) => { if (now) skew = now - Date.now(); dev = d; save(); };
const choose = i => { if (i === sel || !plants[i]) return; sel = i; save(); shown = ''; render(); };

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
// ძველ მონაცემს ისტორია არ აქვს: ბოლო მორწყვა მაინც ჩანს
const history = () => dev.log || (dev.watered ? [[dev.watered, 'w']] : []);
const drySince = () => { const e = history().at(-1); return e?.[1] === 'd' ? e[0] : dev.seen || now(); };
const dry = () => dev.moisture !== null && dev.moisture < limit();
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
const speak = t => { line = t; const b = $('bubble'); b.textContent = t; b.classList.remove('pop', 'gone'); void b.offsetWidth; b.classList.add('pop'); clearTimeout(speak.t); if (!quiz) speak.t = setTimeout(() => { if (!quiz) b.classList.add('gone'); }, 6500); };
function say(m) {
  let l = linesFor(m, st.kind, plants.length > 1);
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
  const g = document.querySelector('#actor .plant'); g.setAttribute('class', `plant k-${st.kind} m-${face}${st.skin ? ' s-' + st.skin : ''}`);
  const droop = dry() ? Math.min(1, .55 + .45 * (1 - st.moisture / limit())) : 0;
  g.style.setProperty('--droop', droop);
  const pot = POTBASE[st.pot] || st.pot || KINDS[st.kind].pot;
  for (const [k, v] of [['--p1', pot], ['--p2', `color-mix(in srgb,${pot},#000 15%)`]]) pot ? g.style.setProperty(k, v) : g.style.removeProperty(k);
  body.toggleAttribute('data-dry', dry()); $('quizBtn').disabled = $('matchBtn').disabled = dry(); $('gWait').hidden = !dry(); purse();
  { const c = localStorage.wallc; if (c && !dry()) body.style.setProperty('--wall', t === 'night' ? `color-mix(in srgb,${c} 38%,#101a40)` : c); else body.style.removeProperty('--wall'); }
  bar();
  if (dry() && !$('map').hidden) closeMap();
  if (playing && (playing.night !== night() || dry())) quiet();
  three?.set({ time: t, festive: festive(), sel, wall: localStorage.wall, wallc: localStorage.wallc, fx: localStorage.fx, win: localStorage.win, frame: localStorage.frame, curtain: localStorage.curtain, pet: localStorage.pet, decor: localStorage.decor, plants: plants.map(p => ({ kind: p.kind, mood: quiz && face === 'sleep' ? 'ok' : face, droop, pot: p.pot, shape: p.shape, skin: p.skin })) });
  $('title').textContent = label(plants, sel);
  const soil = st.moisture === null ? '' : dry() ? 'dry' : st.moisture > WET ? 'wet' : 'ok';
  for (const s of $('soil').children) s.dataset.s === soil ? s.setAttribute('aria-current', 'true') : s.removeAttribute('aria-current');
  $('last').textContent = lostNet ? 'ინტერნეტი არ არის. ბოლო მონაცემს ვაჩვენებ.' : dry() ? 'მოსარწყავია ' + (now() - drySince() < H ? 'ახლა' : span(now() - drySince())) : st.watered ? 'მოირწყა ' + ago(st.watered) : st.seen ? 'გაიზომა: ' + ago(st.seen) : '';
  $('bellBtn').hidden = !('Notification' in window) || Notification.permission !== 'default';
  if (m !== shown && !quiz) { say(m); shown = m; }
}
let rainT;
function rain() { three?.water(); document.body.classList.add('watering'); clearTimeout(rainT); rainT = setTimeout(() => document.body.classList.remove('watering'), 3200); }
function update(s) { const w = dev.watered || 0; keep(s); if (s.watered > w && !night()) rain(); render(); if ($('cal').open) cal.draw(); }
async function refresh() {
  if (!st || document.hidden || document.body.dataset.screen !== 'home') return;
  if (SERVER && dev.code === 'TEST') try { keep(await post('/api/demo', {})); await tell(); } catch { return; } // სატესტო ბაღი სერვერზე გადადის
  try { const s = await post('/api/state', { code: dev.code }); lostNet = false; update(s); if (SERVER) await sync.run(s.rev); }
  catch { lostNet = true; render(); } // უცნობი კოდიც: მცენარეები მხოლოდ მომხმარებლის ხელით იშლება
  if (st?.demo && !localStorage.tried) { localStorage.tried = 1; unlock(); if (dry()) test(74); } // სატესტო ბაღში ყველაფერი თავიდანვე ღიაა
}
const sync = createSync({ post, code: () => dev?.code, changed: () => { // სხვა ტელეფონის ან ძველი ბაღის მონაცემები მოვიდა
  plants = get('plants', '[]'); sel = Math.min(Number(localStorage.sel || 0), Math.max(0, plants.length - 1)); st = view(); purse(); if (st && document.body.dataset.screen === 'home') render();
} });
if (SERVER) { setInterval(() => { if (st && dev.code !== 'TEST' && document.body.dataset.screen === 'home') sync.run(); }, 4000); document.addEventListener('visibilitychange', () => { if (document.hidden && st && dev.code !== 'TEST') sync.run(); }); }
function home() { sun(); show('home'); shown = ''; render(); fit(); refresh(); syncPush(); }
function reset() { plants = []; dev = null; sel = 0; save(); localStorage.removeItem('synced'); shown = ''; forceNight = null; delete document.body.dataset.time; first(); }
setInterval(refresh, 15e3);
setInterval(() => { if (st && document.body.dataset.screen === 'home' && !document.hidden && !quiz && $('match').hidden) say(mood()); }, 25e3);
document.addEventListener('visibilitychange', refresh);

/* ---------- შეტყობინებები ---------- */
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function subscribe() {
  if (!SERVER) return;
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error('sw')), 10e3))]);
  let sub = await reg.pushManager.getSubscription();
  if (!sub) { const { key } = await (await fetch(API + 'api/key')).json(); sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) }); }
  await post('/api/subscribe', { code: dev.code, sub });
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
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; $('doInstall').hidden = false; });
$('doInstall').onclick = async () => { prompt.prompt(); await prompt.userChoice; $('doInstall').hidden = true; };
const tour = createTour($('tour'), { ios: iOS });
const begin = () => { tour.stop(); return moved && !SERVER ? many() : st ? home() : first(); };
$('skip').onclick = begin;
$('toCode').onclick = () => { show('pair'); $('code').focus(); };
$('back').onclick = () => show('wifi');
const meet = () => { clearFind('k1'); document.querySelectorAll('[name=k1]').forEach(r => { r.checked = false; }); $('saveMeet').disabled = true; show('meet'); };
document.querySelector('[data-kinds=k1]').onchange = () => { $('saveMeet').disabled = false; };
const first = () => SERVER ? show('wifi') : many();
$('demo').onclick = () => many();

/* რამდენი მცენარე გაქვს და რომლები */
let slots = [], at = 0;
function many() { slots = plants.length ? plants.map(p => ({ ...p })) : [{}]; at = 0; clearFind('k3'); show('many'); drawSlots(); }
function drawSlots() {
  $('cnt').textContent = slots.length; $('less').disabled = slots.length < 2; $('more').disabled = slots.length >= MAX;
  $('slots').replaceChildren(...slots.map((p, i) => { const b = document.createElement('button'); b.className = 'slot'; b.setAttribute('aria-pressed', i === at); b.setAttribute('aria-label', `მცენარე ${i + 1}: ${p.kind ? KINDS[p.kind].type : 'აურჩეველი'}`); b.innerHTML = p.kind ? pic(p.kind) : `<b>${i + 1}</b>`; b.onclick = () => { at = i; drawSlots(); }; return b; }));
  const p = slots[at]; $('which').textContent = slots.length > 1 ? `მცენარე ${at + 1}: რომელია?` : 'რომელია?';
  document.querySelectorAll('[name=k3]').forEach(r => { r.checked = r.value === p.kind; });
  $('saveMany').disabled = slots.some(x => !x.kind);
}
$('less').onclick = () => { const k = slots.findLastIndex(p => !p.kind); slots.splice(k < 0 ? slots.length - 1 : k, 1); at = Math.min(at, slots.length - 1); drawSlots(); };
$('more').onclick = () => { slots.push({}); const e = slots.findIndex(p => !p.kind); at = e; drawSlots(); };
document.querySelector('[data-kinds=k3]').onchange = e => { slots[at].kind = e.target.value; const n = slots.findIndex(p => !p.kind); if (n >= 0) at = n; drawSlots(); if ($('find3').value) { clearFind('k3'); scrollTo(0, 0); } };
// სერვერმა უნდა იცოდეს, რამდენია და როდის არის მშრალი
const tell = async () => { const g = group(); keep({ ...dev, ...await post('/api/setup', { code: dev.code, ...g, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }) }); };
$('saveMany').onclick = e => busy(e.target, 'many', async () => {
  if (!dev) keep(await post('/api/demo', {}));
  plants = slots.map(p => ({ ...p }));
  sel = 0; save(); await tell(); moved = false; next();
});

$('checkCode').onclick = e => {
  const code = $('code').value.trim().toUpperCase();
  if (code.length !== 6) return fail('pair', 'კოდი 6 სიმბოლოა.');
  busy(e.target, 'pair', async () => { const d = await post('/api/state', { code }), old = await sync.restore(code); keep(d); old ? next() : many(); });
};
$('code').onkeydown = e => { if (e.key === 'Enter') $('checkCode').click(); };
const next = () => {
  if (!('PushManager' in window) || !('Notification' in window) || Notification.permission !== 'default') return home();
  $('bellHero').innerHTML = pic(st.kind); show('bell');
};
$('saveMeet').onclick = e => busy(e.target, 'meet', async () => {
  plants.push({ kind: kindOf('k1') }); sel = plants.length - 1; save(); home(); await tell();
});
$('noMeet').onclick = home;
$('allow').onclick = e => busy(e.target, 'bell', async () => { await askBell(); home(); });
$('later').onclick = home;
$('bellBtn').onclick = async e => { e.target.disabled = true; try { await askBell(); } catch (x) { console.error(x); $('last').textContent = NET; } e.target.disabled = false; if (Notification.permission !== 'default') render(); };
$('plantBtn').onclick = e => { const a = $('actor'); a.classList.remove('poke'); void a.getBoundingClientRect(); a.classList.add('poke'); const pal = e.detail && three?.touch(e); if (pal) { a.classList.remove('poke'); if (pal.word && !quiz) speak(pal.word); return; } if (quiz) return three?.poke(); if (plants.length > 1) { const i = three && e.detail ? three.near(e) : (sel + 1) % plants.length; if (i !== sel) return choose(i); } three?.poke(); say(mood()); };

/* ---------- ქვიზი ---------- */
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const quiet = () => { playing = null; music.stop(); three?.dance(null); $('music').setAttribute('aria-pressed', false); };
$('music').onclick = async () => {
  if (playing) return quiet();
  if (dry() && !night()) { $('sheet').close(); three?.nope(); return speak(SAY.noDance[0]); }
  const me = playing = { night: night() }; $('sheet').close(); $('music').setAttribute('aria-pressed', true);
  try { const beat = await music.play(me.night); if (playing !== me) return; three?.dance(beat); speak(pick(me.night ? SAY.lull : SAY.dance, line)); } catch (e) { console.error(e); quiet(); }
};
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) quiet(); });
$('photo').onclick = async () => {
  if (!three) return; $('sheet').close();
  const blob = await three.photo(), h = $('home'); h.classList.remove('flash'); void h.offsetWidth; h.classList.add('flash'); setTimeout(() => h.classList.remove('flash'), 500);
  if (!night()) speak(pick(SAY.photo, line));
  const f = new File([blob], 'mcenare.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [f] }) && (iOS || /Android/.test(navigator.userAgent))) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
/* ლეველები და ფოთლები. got: რომელ კითხვებზე გაქვს უკვე ნაპასუხები (ფოთოლი ერთხელ იძლევა), best: საუკეთესო შედეგი */
// რამდენი სწორი პასუხია საჭირო: ბოლო 20 ლეველში ხუთივე
const PASS = i => i >= 80 ? 5 : 3, load = (k, d) => JSON.parse(localStorage[k] || d), loadQ = () => import('./questions.js').then(m => m.LEVELS);
const purse = () => { $('leaves').textContent = $('leaves3').textContent = localStorage.leaves || 0; };
const earn = n => { localStorage.leaves = Number(localStorage.leaves || 0) + n; purse(); if (n > 0) { const c = $('coins'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); } };
/* მზეები: მაქსიმუმ 20, საათში ერთი ემატება, თითო პასუხი ერთს ხარჯავს */
const MAXSUN = 20;
function sun(spend = 0) {
  const t = Date.now(), s = load('suns', 'null') || { n: MAXSUN, t }; if (s.t > t) s.t = t;
  const k = Math.floor((t - s.t) / H); s.n = Math.min(MAXSUN, s.n + k); s.t += k * H; if (s.n >= MAXSUN) s.t = t;
  s.n = localStorage.trial ? MAXSUN : Math.max(0, s.n - spend); localStorage.suns = JSON.stringify(s); $('sunN2').textContent = s.n;
  return { n: s.n, wait: s.t + H - t };
}
const clock = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
let tipT; const tip = t => { $('tip').textContent = t; $('tip').hidden = false; clearTimeout(tipT); tipT = setTimeout(() => { $('tip').hidden = true; }, 3500); };
$('suns2').onclick = () => { const s = sun(); tip(s.n >= MAXSUN ? 'მზეები სავსეა. თითო პასუხი 1 მზეს ხარჯავს.' : `შემდეგი მზე ${clock(s.wait)}-ში მოვა`); };
setInterval(() => { const s = sun(); if (!quiz?.empty) return; if (s.n) { quiz.empty = false; ask(); } else $('wait').textContent = clock(s.wait); }, 1000);

/* ქოთანი, ფორმა და სკინი არჩეული მცენარისაა, კედელი და პეპლები საერთოა */
const MINE = ['pot', 'shape', 'skin'], worn = slot => MINE.includes(slot) ? st[slot] : localStorage[slot];
const wear = (slot, id) => { if (MINE.includes(slot)) { plants[sel][slot] = id || undefined; save(); } else if (id) localStorage[slot] = id; else localStorage.removeItem(slot); };

/* საჩუქრები */
const won = g => (load('best', '[]')[g[0] - 1] || 0) >= PASS(g[0] - 1);
function giveGift(g, then) {
  const [lv, slot, id, name] = g, t = GIFTS.indexOf(g) + 1;
  $('giftT').textContent = `მე\u2011${lv} ლეველის საჩუქარი!`; $('box').innerHTML = present; $('box').className = ''; $('box').hidden = false; $('prize').hidden = $('giftB').hidden = true; $('prize').className = 't' + t;
  const done = use => { localStorage.gifts = JSON.stringify([...load('gifts', '[]'), lv]); if (use) { wear(slot, id); render(); } $('gift').close(); then(use); };
  $('box').onclick = () => { $('box').onclick = null; $('box').classList.add('open'); const pic = three && thumbOf(slot, id); setTimeout(() => { $('box').hidden = true; $('prize').hidden = $('giftB').hidden = false; $('giftT').textContent = name; const c = document.createElement('canvas'); c.width = c.height = 220; if (pic) c.getContext('2d').drawImage(pic, 0, 0); $('pic').replaceChildren(c); three?.cheer(true); $('giftOk').focus(); }, 430); };
  $('giftOk').onclick = () => done(true); $('giftNo').onclick = () => done(false); $('gift').oncancel = e => e.preventDefault();
  $('gift').showModal();
}
const nextLevel = () => { const best = load('best', '[]'); for (const need of [PASS, () => 5]) for (let i = 0; i < 100; i++) if ((best[i] || 0) < need(i)) return i; return Math.floor(Math.random() * 100); };
const map = createMap($('land'), { calm: matchMedia('(prefers-reduced-motion:reduce)').matches, onPick: l => road === 'match' ? startMatch(l) : startQuiz(l) });
let road = 'quiz'; // რომელი თამაშის გზაა გახსნილი
const thirsty = () => { if (!dry()) return false; if (quiz) closeQuiz(); if (!$('map').hidden) closeMap(); three?.nope(); shown = mood(); speak(pick(SAY.locked, line)); return true; };
function openMap(from) {
  if (thirsty()) return; road = 'quiz'; $('suns2').hidden = false;
  const g = three && GIFTS.find(g => won(g) && !load('gifts', '[]').includes(g[0]));
  if (g) { if (quiz) closeQuiz(); if (!$('map').hidden) closeMap(); return giveGift(g, use => { if (use) { speak(pick(SAY.gift, line)); three.cheer(true); setTimeout(() => openMap(from), 2600); } else openMap(from); }); }
  if (quiz) closeQuiz(); if (playing) quiet();
  const hero = heroArt();
  $('map').hidden = false; run(); purse(); map.show({ best: load('best', '[]'), cur: nextLevel(), from, hero, pass: PASS, night: night(), gifts: three ? GIFTS.map(g => g[0]) : [] });
}
const heroArt = () => three ? `<image x="-9" y="48" width="338" height="338" href="${three.thumb('kind', st.kind, { pot: st.pot, shape: st.shape, skin: st.skin }).toDataURL()}"/>` : plant(st.kind, 'happy');
function closeMap() { map.stop(); $('map').hidden = true; $('land').replaceChildren(); run(); $('playBtn').focus({ preventScroll: true }); }
$('mapX').onclick = closeMap;
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('map').hidden && !$('shop').open) closeMap(); });
async function startQuiz(level) {
  if (thirsty()) return;
  let L; try { L = await loadQ(); } catch (e) { console.error(e); if (!$('map').hidden) closeMap(); return speak(NET); }
  if (!$('map').hidden) closeMap();
  const mid = load('mid', 'null'), old = mid?.level === level && mid.res.length < 5 ? mid : null; // დაწყებული ლეველი გრძელდება იქიდან, სადაც შეჩერდი
  quiz = { level, qs: (old?.order || shuffle([0, 1, 2, 3, 4])).map(i => ({ q: L[level][i], i })), n: old?.res.length || 0, res: old?.res || [], won: old?.won || 0, till: old?.till || 0 }; $('panel').hidden = true; $('quiz').hidden = false;
  render(); speak(PASS(level) === 5 ? 'აქ ხუთივე სწორად უნდა უპასუხო!' : pick(night() ? SAY.night : SAY.start)); ask();
}
function dots() { $('dots').innerHTML = quiz.qs.map((_, i) => `<i class="${quiz.res[i] ?? (i === quiz.n ? 'now' : '')}"></i>`).join(''); $('dots').setAttribute('aria-label', `კითხვა ${Math.min(quiz.n + 1, 5)} / 5`); }
function ask() {
  if (!sun().n) {
    quiz.empty = true; quiz.till = 0; $('time').hidden = true; dots(); $('lvl').textContent = 'ლეველი ' + (quiz.level + 1); $('opts').hidden = $('qAgain').hidden = $('won').hidden = true;
    $('q').textContent = 'მზე გამოგელია'; $('why').innerHTML = 'ყოველ საათში 1 მზე ემატება. შემდეგი: <b id="wait"></b>'; $('wait').textContent = clock(sun().wait); $('why').hidden = false; $('qNext').textContent = 'გზაზე დაბრუნება'; $('qNext').hidden = false;
    return speak(pick(SAY.noSun, line));
  }
  const { q: [q, ok, a, b, why], i } = quiz.qs[quiz.n]; dots(); $('lvl').textContent = 'ლეველი ' + (quiz.level + 1);
  $('q').textContent = q; $('why').hidden = $('qNext').hidden = $('qAgain').hidden = $('won').hidden = true; $('opts').hidden = false; $('opts').replaceChildren(...shuffle([ok, a, b]).map(t => {
    const o = document.createElement('button'); o.className = 'opt'; o.textContent = t;
    o.onclick = () => answer(o);
    return o;
  }));
  if (!quiz.till) { quiz.till = Date.now() + SEC * 1000; keepMid(); }
  $('time').hidden = false; tick(); $('q').focus({ preventScroll: true });
}
/* 10 წამი თითო კითხვაზე. დრო მაშინაც გადის, როცა აპი დახურულია */
const SEC = 10, keepMid = () => { localStorage.mid = JSON.stringify({ level: quiz.level, order: quiz.qs.map(x => x.i), res: quiz.res, won: quiz.won, till: quiz.till }); };
function tick() {
  if (!quiz?.till) return; const left = Math.min(SEC, Math.max(0, (quiz.till - Date.now()) / 1000));
  $('sec').textContent = Math.ceil(left); $('left').style.transform = `scaleX(${left / SEC})`; $('time').classList.toggle('hurry', left <= 3);
  if (!left) answer(null);
}
setInterval(tick, 100);
function answer(o) { // o: დაჭერილი პასუხი, null: დრო გავიდა
  const { q: [, ok, , , why], i } = quiz.qs[quiz.n], right = o?.textContent === ok; if (!quiz.till) return;
  quiz.till = 0; $('time').hidden = true; quiz.res[quiz.n] = right ? 'yes' : 'no'; dots(); sun(1);
  for (const x of $('opts').children) { x.disabled = true; x.classList.add(x.textContent === ok ? 'yes' : x === o ? 'no' : 'dim'); }
  if (right) {
    three?.cheer(); const got = load('got', '{}'), m = got[quiz.level] || 0;
    if (!(m & 1 << i)) { got[quiz.level] = m | 1 << i; localStorage.got = JSON.stringify(got); quiz.won += 2; earn(2); }
  } else three?.nope();
  keepMid(); speak(pick(right ? SAY.yes : o ? SAY.no : SAY.late, line)); $('why').textContent = why; $('why').hidden = false;
  $('qNext').textContent = quiz.n < 4 ? 'შემდეგი' : 'შედეგი'; $('qNext').hidden = false;
}
function endQuiz() {
  const good = quiz.res.filter(r => r === 'yes').length, best = load('best', '[]'), was = best[quiz.level] || 0, min = PASS(quiz.level), pass = Math.max(good, was) >= min;
  if (good > was) { best[quiz.level] = good; localStorage.best = JSON.stringify(best); if (good === 5) { quiz.won += 5; earn(5); } }
  localStorage.removeItem('mid'); quiz.n = 5; quiz.pass = pass; dots(); $('opts').hidden = $('why').hidden = true;
  $('q').textContent = good >= min ? `${good} სწორია 5-დან. ლეველი გავლილია!` : `${good} სწორია 5-დან. გასავლელად ${min === 5 ? 'ხუთივე' : min} გჭირდება.`;
  $('won').hidden = !quiz.won; $('wonN').textContent = '+' + quiz.won;
  $('qNext').textContent = pass ? 'გზის გაგრძელება' : 'თავიდან ვცადო'; $('qAgain').hidden = !pass || Math.max(good, was) === 5;
  speak(SAY.end[good === 5 ? 2 : good >= min ? 1 : 0]); render(); if (good >= min) three?.cheer(true);
}
$('playBtn').onclick = () => { if (quiz) return; $('mSub').textContent = 'ლეველი ' + (matchNext() + 1); $('evSub').textContent = 'ლეველი ' + (nextLevel() + 1); $('games').showModal(); };
$('games').onclick = e => { if (e.target === $('games')) $('games').close(); };
$('quizBtn').onclick = () => { $('games').close(); openMap(); };

/* ---------- ყვავილობანა ---------- */
$('gPic').innerHTML = [0, 1, 4, 3].map(i => `<i style="--r:${i}"></i>`).join('');
const m3 = () => load('m3', '[]'), matchNext = () => { const b = m3(); for (let i = 0; i < 100; i++) if (!b[i]) return i; return 99; };
let play = null, mLevel = 0, moreUsed = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function openRoad(from) {
  if (thirsty()) return; road = 'match'; $('suns2').hidden = true; purse();
  $('map').hidden = false; run(); map.show({ best: m3().map(s => s ? s + 2 : 0), cur: matchNext(), from, hero: heroArt(), pass: () => 3, night: night() });
}
const icons = {}, pic3 = k => play && (icons[k] ||= play.icon(k));
function aims(left, moves, soil, stones) {
  $('mMoves').textContent = moves; $('mMoves').classList.toggle('few', moves <= 5);
  if (left) aims.left = left; const L = Object.entries(aims.left).map(([k, n]) => [pic3(k) || uri(ART[k]), n]), dirt = soil.reduce((a, b) => a + b, 0);
  if (dirt || aims.soil) { aims.soil = 1; L.push([pic3('soil') || uri(SOIL), dirt]); } if (stones || aims.stone) { aims.stone = 1; L.push([pic3('s2') || uri(STONE[1]), stones]); }
  while ($('aim').children.length < L.length) { const d = document.createElement('span'); d.innerHTML = '<img alt=""><b></b>'; $('aim').append(d); }
  L.forEach(([src, n], i) => { const d = $('aim').children[i], [im, b] = d.children, t = n > 0 ? String(n) : '✓'; if (im.src !== src) im.src = src; if (b.textContent !== t) { b.textContent = t; d.classList.toggle('ok', n <= 0); d.classList.remove('hit'); void d.offsetWidth; d.classList.add('hit'); } });
}
async function startMatch(level) {
  if (thirsty()) return; if (!$('map').hidden) closeMap(); if (playing) quiet();
  mLevel = level; moreUsed = 0; aims.soil = aims.stone = 0; $('aim').replaceChildren(); $('mEnd').hidden = true; $('match').hidden = false; run(); $('mLvl').textContent = 'ლეველი ' + (level + 1); $('mute').setAttribute('aria-pressed', localStorage.mute !== '1');
  play ||= createPlay($('board'), { calm, bg: $('bg'), on: { goals: aims, end: matchEnd, edge: bar } }); await play.start(level); bar();
}
function matchEnd({ won, stars }) {
  const b = m3(), was = b[mLevel] || 0; let gain = 0;
  if (won) { gain = (was ? 0 : 5) + Math.max(0, stars - was) * 2; if (stars > was) { for (let i = 0; i < mLevel; i++) b[i] ??= 0; b[mLevel] = stars; localStorage.m3 = JSON.stringify(b); } if (gain) earn(gain); }
  $('mStars').innerHTML = won ? [1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= stars ? 'on' : ''}" style="--i:${i}"><path d="M12 2l3 6.700 7.300.8-5.400 4.900 1.500 7.200L12 18l-6.400 3.600 1.500-7.200L1.700 9.500 9 8.700Z"/></svg>`).join('') : '';
  $('mT').textContent = won ? 'ლეველი გავლილია' : 'სვლები დამთავრდა'; $('mWon').innerHTML = gain ? leafIcon + '<b>+' + gain + '</b>' : ''; $('mWon').hidden = !gain;
  $('mGo').textContent = won ? 'შემდეგი' : 'თავიდან'; $('mGo').onclick = () => won && mLevel < 99 ? (closeMatch(), openRoad(mLevel)) : startMatch(mLevel);
  const can = !won && !moreUsed; $('mAlt').hidden = won ? stars === 3 : !can; $('mAlt').innerHTML = won ? 'თავიდან' : `+5 სვლა ${leafIcon}15`; $('mAlt').disabled = can && Number(localStorage.leaves || 0) < 15;
  $('mAlt').onclick = won ? () => startMatch(mLevel) : () => { if (Number(localStorage.leaves || 0) < 15) return; earn(-15); moreUsed = 1; $('mEnd').hidden = true; play.more(5); };
  $('mEnd').hidden = false; $('mT').focus({ preventScroll: true });
}
function closeMatch() { play?.stop(); $('match').hidden = true; $('mEnd').hidden = true; run(); }
const leaveMatch = () => { if (play?.touched && !confirm('გახვიდე? ლეველი თავიდან დაიწყება.')) return; const l = mLevel; closeMatch(); openRoad(Math.min(l, matchNext())); };
$('matchX').onclick = $('mBack').onclick = leaveMatch;
$('mute').onclick = () => { localStorage.mute = localStorage.mute === '1' ? '0' : '1'; $('mute').setAttribute('aria-pressed', localStorage.mute !== '1'); };
$('matchBtn').onclick = () => { $('games').close(); openRoad(); };
$('qNext').onclick = () => { if (quiz.empty) return openMap(); if (quiz.n >= 5) return quiz.pass ? openMap(quiz.level) : startQuiz(quiz.level); quiz.n++; if (quiz.n < 5) ask(); else endQuiz(); };
$('qAgain').onclick = () => startQuiz(quiz.level);
function closeQuiz() { quiz = null; $('quiz').hidden = true; $('panel').hidden = false; shown = ''; render(); $('playBtn').focus({ preventScroll: true }); }
$('quizX').onclick = () => openMap();

/* ---------- მაღაზია ---------- */
const thumbs = {}, waiting = [];
function thumbOf(slot, id) { // სურათები თითო-თითოდ იხატება, რომ მაღაზია მაშინვე გაიხსნას
  const kind = st.kind, key = slot === 'skin' ? id + kind : slot + id;
  if (!thumbs[key]) { const c = thumbs[key] = document.createElement('canvas'); c.width = c.height = 220; waiting.push(() => c.getContext('2d').drawImage(three.thumb(slot, id, kind), 0, 0)); if (waiting.length === 1) setTimeout(drawThumb, 60); }
  return thumbs[key];
}
function drawThumb() { waiting[0](); waiting.shift(); if (waiting.length) setTimeout(drawThumb, 0); }
const leafIcon = document.querySelector('#coins .lf').outerHTML;
// რომელ მცენარეს ეხება: ჩანს, როცა ერთზე მეტია
const chips = (id, then) => $(id).replaceChildren(...(plants.length > 1 ? plants : []).map((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = label(plants, i); b.setAttribute('aria-pressed', i === sel); b.onclick = () => { choose(i); then(); }; return b; }));
let tab = 'live';
function goods() {
  $('tabs').replaceChildren(...TABS.map(([id, name]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = name; b.setAttribute('aria-pressed', id === tab); b.onclick = () => { tab = id; goods(); $('shopIn').scrollTo(0, 0); $('tabs').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); }; return b; }));
  { const T = $('tabs'), b = T.querySelector('[aria-pressed=true]'); T.scrollLeft = b.offsetLeft - (T.clientWidth - b.offsetWidth) / 2; }
  const mine = tab === 'pot' || tab === 'gift'; if (mine) chips('chips2', goods); else $('chips2').replaceChildren();
  const own = load('own', '[]'), cash = Number(localStorage.leaves || 0);
  const group = (title, cards) => { const s = document.createElement('section'), g = document.createElement('div'); s.innerHTML = title && `<h3>${title}</h3>`; g.className = 'goods'; g.append(...cards); s.append(g); return s; };
  const card = (slot, id, name, price, has) => {
    const on = worn(slot) === id, c = document.createElement('div'), n = document.createElement('span'), b = document.createElement('button');
    c.className = 'good' + (on ? ' on' : ''); n.textContent = name; b.dataset.id = id;
    if (has) { b.className = 'alt'; b.textContent = on ? 'მოხსნა' : 'დადგმა'; b.setAttribute('aria-label', `${name}: ${b.textContent}`); }
    else { b.innerHTML = leafIcon + price; b.disabled = cash < price; b.setAttribute('aria-label', `${name}: ყიდვა, ${price} ფოთოლი`); }
    b.onclick = () => {
      if (!has) { const now = load('own', '[]'); if (now.includes(id) || Number(localStorage.leaves || 0) < price) return; localStorage.own = JSON.stringify([...now, id]); earn(-price); speak(pick(slot === 'pet' ? SAY.pal : MINE.includes(slot) ? SAY.buy : SAY.room, line)); }
      wear(slot, on ? '' : id);
      render(); goods(); $('goods').querySelector(`[data-id=${id}]`).focus({ preventScroll: true });
    };
    // მთელი ბარათი იჭირება, არა მარტო ღილაკი
    c.onclick = e => { if (e.target.closest('button') || on) return; if (b.disabled) return tip('ფოთლები არ გყოფნის. ითამაშე და დააგროვე.'); b.click(); };
    c.append(thumbOf(slot, id), n, b); return c;
  };
  const got = GIFTS.filter(g => load('gifts', '[]').includes(g[0])).map(([, slot, id, name]) => card(slot, id, name, 0, true)), next = GIFTS[got.length];
  if (next) { const c = document.createElement('div'); c.className = 'good'; c.innerHTML = `<div class="q">${present}</div><span>საჩუქარი</span><span class="soft">ლეველი ${next[0]}</span>`; got.push(c); }
  const list = SHOP.filter(q => q.tab === tab); // ერთ ჯგუფს სათაური არ სჭირდება, განყოფილება ზემოთ წერია
  $('goods').replaceChildren(...(tab === 'gift' ? [group('', got)] : list.map(({ slot, title, items }) => group(list.length > 1 ? title : '', items.map(([id, name, price]) => card(slot, id, name, price, own.includes(id)))))));
}
/* ---------- მოვლის ბარათი და კალენდარი ---------- */
const DROPS = '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M12 1.500C16.500 8 22 12 22 17.500a10 10 0 0 1-20 0C2 12 7.500 8 12 1.500Z"/></svg>';
const sunArt = n => `<svg class="sunA" viewBox="0 0 64 64" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<path d="M32 5v8" stroke="#f3a712" stroke-width="5" stroke-linecap="round" transform="rotate(${i * 45} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="14.500" fill="#ffc83d"/><path d="M27 31v.1M37 31v.1" stroke="#6b3d00" stroke-width="3.600" stroke-linecap="round"/><path d="M28.500 35.500q3.500 3.500 7 0" fill="none" stroke="#6b3d00" stroke-width="2.200" stroke-linecap="round"/>${n < 3 ? `<path d="M${n === 2 ? 34 : 18} 58a9 9 0 0 1 0-18 13 13 0 0 1 24-2 10 10 0 0 1 3 20Z" fill="#fff" stroke="#c9d6dd" stroke-width="2"/>` : ''}</svg>`;
function care() {
  chips('chips3', care);
  const c = CARE[st.kind] || CARE.other, sun = LIGHT[c.light], [cls, pet] = PET[c.pet], lvl = { S: 3, H: 2, B: 1, L: 0 }[c.light], [t0, t1] = c.temp.split('-').map(Number);
  // რამდენ დღეში ერთხელ: დიდი ციფრი, რომ ერთი შეხედვით ჩანდეს
  const every = (d, name, k) => `<div class="wt ${k}"><span>${name}</span>${d === '0' ? '<strong>0</strong><em>არ მორწყო</em>' : `<strong>${d}</strong><em>დღეში ერთხელ</em>`}</div>`;
  $('careIn').innerHTML = `<div class="cHero">${pic(st.kind)}<div><h2 id="careT">${KINDS[st.kind].type}</h2><p>${c.tip}</p></div></div>
<section class="cSun l${lvl}">${sunArt(lvl)}<strong>${sun}</strong></section>
<section aria-label="მორწყვა"><div class="wts">${every(c.summer, 'ზაფხულში', 'su')}${every(c.winter, 'ზამთარში', 'wi')}<div class="wt ml">${DROPS}<strong>${c.ml}</strong><em>მლ</em></div></div></section>
<section aria-label="სითბო"><div class="th"><i style="left:${t0 / 40 * 100}%;right:${100 - t1 / 40 * 100}%"></i><b style="left:${t0 / 40 * 100}%">${t0}°</b><b style="left:${t1 / 40 * 100}%">${t1}°</b></div></section>
<section class="cPro" aria-label="დადებითი მხარეები"><ul>${c.pros.map(p => `<li>${p}</li>`).join('')}</ul></section>
<p class="cPet ${cls}">${pet}</p>`;
}
$('careBtn').onclick = () => { if (quiz) return; care(); $('care').showModal(); $('care').scrollTo(0, 0); };
const cal = createCalendar($('calIn'), () => ({ log: history(), dry: dry(), since: drySince(), now: now() }));
$('calBtn').onclick = () => { cal.open(); $('cal').showModal(); $('cal').scrollTo(0, 0); };
for (const [d, x] of [['care', 'careX'], ['cal', 'calX']]) { $(x).onclick = () => $(d).close(); $(d).onclick = e => { if (e.target === $(d)) $(d).close(); }; }
$('shopBtn').onclick = $('coins').onclick = $('coins2').onclick = () => { if (!three) return; if (!$('map').hidden) closeMap(); $('shop').showModal(); goods(); $('shopIn').scrollTo(0, 0); fit(); };
$('shopX').onclick = () => $('shop').close(); $('shop').onclose = fit;
$('shop').onclick = e => { if (e.target === $('shop')) $('shop').close(); };
function pots() {
  const pot = st.pot || KINDS[st.kind].pot;
  $('pots').replaceChildren(...POTS.map(([c, name]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pot'; b.style.background = c; b.setAttribute('aria-label', name); b.setAttribute('aria-pressed', c === pot); b.onclick = () => { wear('pot', c); pots(); render(); }; return b; }));
}
// კედლის ფერი საერთოა ყველა მცენარისთვის. პირველი: დღის დროის მიხედვით იცვლება
const WALLS = [['', 'დღის მიხედვით'], ['#f3e7d3', 'კრემისფერი'], ['#ffd98a', 'ყვითელი'], ['#ffb38a', 'ატმისფერი'], ['#f7a8b8', 'ვარდისფერი'], ['#c9b2ee', 'იისფერი'], ['#8fc1f0', 'ცისფერი'], ['#86d6c6', 'პიტნისფერი'], ['#a9cf8b', 'მწვანე'], ['#d98d73', 'აგურისფერი'], ['#b9c0c4', 'ნაცრისფერი']];
function walls() {
  $('walls').replaceChildren(...WALLS.map(([c, name]) => { const b = document.createElement('button'); b.type = 'button'; b.className = c ? 'pot' : 'pot auto'; if (c) b.style.background = c; b.setAttribute('aria-label', name); b.setAttribute('aria-pressed', c === (localStorage.wallc || '')); b.onclick = () => { wear('wallc', c); walls(); render(); }; return b; }));
}
function sheet() {
  chips('chips1', sheet); pots(); walls(); setKind('k2', st.kind); clearFind('k2'); $('swap').open = false; $('nowKind').innerHTML = pic(st.kind) + `<span>${KINDS[st.kind].type}</span>`; $('tests').hidden = !st.demo; $('ver').textContent = 'ვერსია ' + VER; $('myCode').hidden = !SERVER; $('myCode').querySelector('b').textContent = dev.code; $('tAll').textContent = localStorage.trial ? 'ჩემს თამაშზე დაბრუნება' : 'ყველაფრის გახსნა'; $('tNight').textContent = night() ? 'გაღვიძება' : 'დაძინება';
  $('add').hidden = plants.length >= MAX; $('del').hidden = plants.length < 2; $('leave').hidden = !SERVER;
}
$('gear').onclick = () => { sheet(); $('sheet').showModal(); $('sheet').scrollTo(0, 0); };
document.querySelector('[data-kinds=k2]').onchange = () => { const k = kindOf('k2'); $('nowKind').innerHTML = pic(k) + `<span>${KINDS[k].type}</span>`; $('swap').open = false; $('sheet').scrollTo(0, 0); };
$('add').onclick = () => { $('sheet').close(); meet(); };
$('del').onclick = () => {
  if (!confirm(`წავშალო „${label(plants, sel)}“?`)) return;
  plants.splice(sel, 1); sel = Math.min(sel, plants.length - 1); save(); $('sheet').close(); shown = ''; render(); tell().catch(console.error);
};
$('sheet').onclick = e => { if (e.target === $('sheet')) $('sheet').close(); };
$('saveSheet').onclick = async () => {
  const p = plants[sel], k = kindOf('k2');
  if (k !== p.kind) { p.kind = k; save(); shown = ''; } render();
  try { await tell(); } catch { $('last').textContent = NET; }
};
const test = async m => { $('sheet').close(); try { update(await post('/api/demo/set', { code: dev.code, moisture: m })); } catch { $('last').textContent = NET; } };
$('tDry').onclick = () => { forceNight = false; test(4); };
$('tWater').onclick = () => { forceNight = false; test(st.moisture > 60 ? 100 : 74); };
// სატესტო რეჟიმი: ყველაფერი გახსნილია, ნამდვილი შედეგი კი შენახული რჩება
const KEPT = ['best', 'gifts', 'own', 'leaves', 'suns', 'got', 'mid', 'm3'];
function unlock() {
  localStorage.trial ||= JSON.stringify(Object.fromEntries(KEPT.map(k => [k, localStorage[k]])));
  localStorage.best = JSON.stringify([...Array(99).fill(5), 0]); localStorage.gifts = JSON.stringify(GIFTS.map(g => g[0])); localStorage.own = JSON.stringify(SHOP.flatMap(q => q.items.map(x => x[0]))); localStorage.leaves = 9999; localStorage.m3 = JSON.stringify([...Array(99).fill(1), 0]); localStorage.removeItem('mid');
  sun(); purse(); render();
}
$('tAll').onclick = () => {
  const K = KEPT, was = localStorage.trial;
  if (was) {
    const b = JSON.parse(was); for (const k of K) b[k] === undefined ? localStorage.removeItem(k) : localStorage[k] = b[k]; localStorage.removeItem('trial');
    const mine = [...load('own', '[]'), ...GIFTS.filter(g => load('gifts', '[]').includes(g[0])).map(g => g[2])], all = [...SHOP.flatMap(q => q.items.map(x => [q.slot, x[0]])), ...GIFTS.map(g => [g[1], g[2]])].filter(x => !mine.includes(x[1]));
    for (const [slot, id] of all) if (MINE.includes(slot)) plants.forEach(p => { if (p[slot] === id) delete p[slot]; }); else if (localStorage[slot] === id) localStorage.removeItem(slot);
    save();
  } else unlock();
  $('sheet').close(); sun(); purse(); render(); speak(was ? 'შენი თამაში დაბრუნდა!' : 'ყველაფერი ღიაა, ითამაშე!');
};
$('tNight').onclick = () => { forceNight = !night(); $('sheet').close(); render(); };
$('leave').onclick = async () => {
  if (!confirm('მოვხსნა ეს მოწყობილობა ამ ტელეფონიდან?')) return;
  const code = dev.code; $('sheet').close(); reset();
  try { const r = await navigator.serviceWorker.getRegistration(), s = await r?.pushManager.getSubscription(); if (s) { await post('/api/leave', { code, endpoint: s.endpoint }); await s.unsubscribe(); } } catch (x) { console.error(x); }
};

if (localStorage.trial && !localStorage.m3) localStorage.m3 = JSON.stringify([...Array(99).fill(1), 0]); // საცდელი რეჟიმი ახალ თამაშსაც ხსნის
for (const k of ['seen', 'score', 'wear', 'left', 'right']) localStorage.removeItem(k);
// ახალი ვერსია თავისით ყენდება: გახსნისას და ფონიდან დაბრუნებისას საიტს ვეკითხებით. მონაცემები რჩება
const VER = new URL(import.meta.url).searchParams.get('v'); let next_ = null, away = 0;
const setup = () => ['many', 'meet', 'pair'].includes(document.body.dataset.screen);
const swap = force => {
  if (!next_ || quiz && !quiz.empty && quiz.n < 5 || play?.active || setup()) return;
  if (!force && (playing || !$('map').hidden || document.querySelector('dialog[open]'))) return;
  const k = 'up' + next_, n = Number(sessionStorage[k] || 0); if (n >= 3) return; sessionStorage[k] = n + 1; location.reload();
};
async function newer(force, tries = 4) {
  try {
    const r = await fetch('./?' + Date.now(), { cache: 'no-store' }), v = r.ok && /app\.js\?v=(\d+)/.exec(await r.text())?.[1];
    if (v && Number(v) > Number(VER)) { next_ = v; swap(force); }
  } catch { if (tries && !document.hidden) setTimeout(newer, 2500, force, tries - 1); } // გაღვიძებისას ინტერნეტი ცოტა აგვიანებს
}
const back = () => { if (document.hidden) away = Date.now(); else newer(away && Date.now() - away > 20e3); };
document.addEventListener('visibilitychange', back); addEventListener('pageshow', e => { if (e.persisted) newer(true); });
newer(); setInterval(() => swap(), 3000); setInterval(() => { if (!document.hidden) newer(); }, 10 * 60e3);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(console.error);
navigator.storage?.persist?.().catch(() => {}); // ტელეფონმა მონაცემები თავისით არ წაშალოს
if (standalone) begin(); else { $('skip').hidden = iOS; show('install'); tour.start(); }
