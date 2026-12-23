// მორწყვის ისტორია და კალენდარი. ჩანაწერი: [დრო, 'w' მოირწყა | 'd' გაშრა | 'o' აღარ არის მშრალი]
const DAY = 864e5, MON = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'];
const GEN = MON.map(m => m.replace(/ი$/, '') + 'ს');
// ახალი გაზომვა რას ამატებს ისტორიას. იყენებს სერვერიც
export function events(log, prev, m, t, limit) {
  const out = [], lastW = log.findLast(e => e[1] === 'w'), state = log.at(-1);
  const wet = prev !== null && m - prev >= 15, isDry = m < limit, wasDry = !!state && state[1] === 'd';
  if (wet && !(lastW && t - lastW[0] < 3 * 36e5)) out.push([t, 'w']);
  if (isDry && (!wasDry || out.length)) out.push([t + (out.length ? 1 : 0), 'd']); else if (!isDry && wasDry && !out.length) out.push([t, 'o']);
  return out;
}
export const span = ms => { const h = Math.max(0, ms / 36e5); return h < 1 ? 'ცოტა ხანია' : h < 24 ? `${Math.floor(h)} საათია` : `${Math.floor(h / 24)} დღეა`; };
const key = t => { const d = new Date(t); return d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate(); };
const clock = t => new Date(t).toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit', hour12: false });
const DROP = '<svg viewBox="0 0 12 14" aria-hidden="true"><path fill="currentColor" d="M6 .6C8.200 3.800 10.600 6 10.600 8.800a4.600 4.600 0 0 1-9.200 0C1.400 6 3.800 3.800 6 .6Z"/></svg>';

// data() → { log, dry, since, now }
export function createCalendar(el, data) {
  let off = 0, day = null;
  function days({ log, dry, since, now }) {
    const map = new Map(), at = t => { const k = key(t); if (!map.has(k)) map.set(k, { w: [], dry: false }); return map.get(k); };
    let from = null; const close = to => { if (from === null) return; const d = new Date(from); d.setHours(12, 0, 0, 0); for (at(from).dry = true; key(d) < key(to);) { d.setDate(d.getDate() + 1); at(+d).dry = true; } from = null; };
    for (const [t, e] of log) { if (e === 'd') { from ??= t; } else { close(t); if (e === 'w') at(t).w.push(t); } }
    if (dry) { from ??= since; close(now); }
    return map;
  }
  function draw() {
    const o = data(), map = days(o), today = new Date(o.now), first = new Date(today.getFullYear(), today.getMonth() + off, 1), y = first.getFullYear(), m = first.getMonth(), n = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
    const w = o.log.filter(e => e[1] === 'w').map(e => e[0]), last = w.at(-1), gap = w.length > 2 ? Math.max(1, Math.round((last - w[0]) / DAY / (w.length - 1))) : 0;
    const date = t => { const d = new Date(t); return `${d.getDate()} ${GEN[d.getMonth()]}`; };
    const lastTxt = last ? (key(last) === key(o.now) ? `დღეს მოირწყა, ${clock(last)}-ზე` : `ბოლოს მოირწყა ${date(last)}, ${clock(last)}-ზე`) : 'მორწყვა ჯერ არ ჩაწერილა';
    const k = day ?? key(o.now), x = map.get(k), kd = new Date(Math.floor(k / 10000), Math.floor(k / 100) % 100, k % 100), future = k > key(o.now);
    const info = [x?.w.length ? `მოირწყა ${x.w.map(clock).join(', ')}-ზე` : '', x?.dry ? 'მიწა მშრალი იყო' : ''].filter(Boolean).join('. ') || (future ? 'ეს დღე ჯერ არ დამდგარა' : 'არ მორწყულა');
    let c = ['ორშ', 'სამ', 'ოთხ', 'ხუთ', 'პარ', 'შაბ', 'კვი'].map(d => `<b>${d}</b>`).join('') + '<i></i>'.repeat(lead);
    for (let d = 1; d <= n; d++) { const q = y * 10000 + m * 100 + d, e = map.get(q); c += `<button type="button" data-k="${q}" class="${e?.w.length ? 'w ' : ''}${e?.dry ? 'd ' : ''}${q === key(o.now) ? 'now' : ''}" aria-pressed="${q === k}" aria-label="${d} ${GEN[m]}${e?.w.length ? ', მოირწყა' : ''}${e?.dry ? ', მშრალი' : ''}">${d}${e?.w.length ? DROP : ''}</button>`; }
    el.innerHTML = `<div class="calS ${o.dry ? 'calBad' : ''}">${DROP}<div><strong>${o.dry ? (o.now - o.since < 36e5 ? 'ახლახან გახდა მოსარწყავი' : `მოსარწყავია უკვე ${span(o.now - o.since)}`) : 'მორწყვა არ სჭირდება'}</strong><span>${lastTxt}</span></div></div>
<div class="calH"><button type="button" data-go="-1" aria-label="წინა თვე">‹</button><strong>${MON[m]} ${y}</strong><button type="button" data-go="1" aria-label="შემდეგი თვე" ${off >= 0 ? 'disabled' : ''}>›</button></div>
<div class="calG">${c}</div><div class="calL"><span><i class="w"></i>მოირწყა</span><span><i class="d"></i>მოსარწყავი იყო</span></div>
<p class="calD" aria-live="polite"><b>${date(+kd)}:</b> ${info}</p>${gap ? `<p class="soft">საშუალოდ ${gap === 1 ? 'ყოველდღე' : `${gap} დღეში ერთხელ`} ირწყვება.</p>` : ''}`;
  }
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) { off += Number(b.dataset.go); day = null; draw(); el.querySelector(`[data-go="${b.dataset.go}"]`).focus(); } else { day = Number(b.dataset.k); draw(); el.querySelector(`[data-k="${day}"]`).focus(); } };
  return { open() { off = 0; day = null; draw(); }, draw };
}
