// საუბარი მცენარეებთან. პასუხს სერვერი (worker/chat.js) აბრუნებს, მიმოწერა მხოლოდ ამ ტელეფონში ინახება
const ASK = {
  dry: ['გწყურია?', 'რამდენი წყალი დაგასხა?', 'როგორ ხარ?'],
  ok: ['როგორ ხარ?', 'დღეს მოგრწყო?', 'სად გირჩევნია დგომა?', 'ფოთლები რატომ ყვითლდება?', 'მომიყევი რამე შენზე'],
};
const KEEP = 40, J = s => { try { const a = JSON.parse(s); return Array.isArray(a) ? a.filter(m => m && typeof m.t === 'string') : []; } catch { return []; } };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

// data(): { plants, sel, dry, name(i), pic(kind) }; send(body) -> { t }
export function createChat(d, { data, send }) {
  const $ = s => d.querySelector(s), log = $('.cLog'), box = $('input'), go = $('.cSend');
  let who = 0, busy = false, turn = 0;
  // საუბარი მცენარის სახეობაზეა მიბმული: რიგი რომ შეიცვალოს, ის მაინც თავისთან რჩება
  const key = () => who < 0 ? 'chat:all' : 'chat:' + data().plants[who].kind + (data().name(who).match(/\d+$/)?.[0] || '');
  const load = () => J(localStorage[key()]), save = a => { try { localStorage[key()] = JSON.stringify(a.slice(-KEEP)); } catch {} };
  const kindOf = m => m.k || data().plants[Math.max(0, who)].kind;
  const end = () => { log.scrollTop = log.scrollHeight; };
  function row(m) {
    const r = el('div', m.k ? 'cIn' : 'cOut'), p = el('p', '', m.t);
    if (m.k) { r.innerHTML = data().pic(kindOf(m)); const b = el('div'); if (who < 0) b.append(el('b', '', m.n)); b.append(p); r.append(b); } else r.append(p);
    log.append(r); return r;
  }
  function draw() {
    const { plants, name, pic, dry } = data(), a = load();
    $('.cWho').replaceChildren(...(plants.length > 1 ? [-1, ...plants.keys()] : []).map(i => {
      const b = el('button'); b.type = 'button'; b.setAttribute('aria-pressed', i === who); b.innerHTML = i < 0 ? `<span class="cAll">${plants.slice(0, 2).map(p => pic(p.kind)).join('')}</span>` : pic(plants[i].kind);
      b.append(el('span', '', i < 0 ? 'ყველა' : name(i))); b.onclick = () => { if (busy || i === who) return; who = i; draw(); }; return b;
    }));
    $('.cWho').querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
    log.replaceChildren(); a.forEach(row);
    if (!a.length) { const h = el('div', 'cHi'); h.innerHTML = who < 0 ? plants.slice(0, 3).map(p => pic(p.kind)).join('') : pic(plants[who].kind); log.append(h); }
    $('.cAsk').replaceChildren(...(dry ? ASK.dry : ASK.ok).map(t => { const b = el('button', 'chip', t); b.type = 'button'; b.onclick = () => ask(t); return b; }));
    $('.cAsk').hidden = a.length > 0; box.placeholder = who < 0 ? 'მისწერე ყველას' : 'მისწერე: ' + name(who); end();
  }
  // ყველასთან: ვინც ნახსენებია, ის პასუხობს, თუ არა და შემთხვევითი ორი
  function speakers(t) {
    const { plants, name } = data(); if (who >= 0) return [who];
    const w = t.toLowerCase().split(/[^ა-ჰ]+/), hit = [...plants.keys()].filter(i => { const s = name(i).toLowerCase().split(' ')[0]; return s.length > 3 && w.some(x => x.startsWith(s.slice(0, Math.max(4, s.length - 1)))); });
    const rest = [...plants.keys()].filter(i => !hit.includes(i)).sort(() => Math.random() - .5);
    return hit.length ? hit.slice(0, 2) : rest.slice(0, 2);
  }
  async function ask(t) {
    t = t.trim().slice(0, 300); if (!t || busy) return;
    busy = true; go.disabled = true; $('.cAsk').hidden = true; log.querySelector('.cHi')?.remove();
    const id = ++turn, k = key(), a = load(), { plants, name } = data(), kinds = plants.map(p => p.kind), put = () => { try { localStorage[k] = JSON.stringify(a.slice(-KEEP)); } catch {} };
    a.push({ t }); put(); row({ t }); box.value = ''; end();
    for (const i of speakers(t)) {
      const wait = row({ t: '', k: kinds[i], n: name(i) }); wait.classList.add('cWait'); wait.querySelector('p').innerHTML = '<i></i><i></i><i></i><span class="vh">წერს</span>'; end();
      const idx = m => m.k === undefined ? undefined : who >= 0 ? who : Math.max(0, plants.findIndex((p, j) => p.kind === m.k && name(j) === m.n));
      try {
        const r = await send({ kinds, who: i, msgs: a.slice(-8).map(m => ({ t: m.t.slice(0, 400), w: idx(m) })) });
        const m = { t: r.t, k: kinds[i], n: name(i) }; a.push(m); put(); if (id === turn) wait.replaceWith(row(m)); 
      } catch (e) {
        wait.classList.remove('cWait'); wait.classList.add('cErr'); wait.querySelector('p').textContent = e.status === 429 ? 'დღეს ბევრი ვილაპარაკე, დავიღალე. ხვალ გავაგრძელოთ.' : e.status ? 'ვერ გავიგე. სხვანაირად მკითხე.' : 'ინტერნეტი არ არის. ცოტა ხანში მომწერე.';
        break;
      } finally { end(); }
    }
    busy = false; go.disabled = false;
  }
  $('form').onsubmit = e => { e.preventDefault(); ask(box.value); };
  $('.x').onclick = () => d.close();
  // კლავიატურა რომ ამოვა, საწერი ველი მის ზემოთ უნდა დარჩეს
  const vv = window.visualViewport, fit = () => { if (d.open) { d.style.setProperty('--h', vv.height + 'px'); d.style.setProperty('--b', Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px'); end(); } };
  vv?.addEventListener('resize', fit); vv?.addEventListener('scroll', fit);
  return { open(i) { if (!busy) who = data().plants.length > 1 ? i ?? data().sel : 0; d.showModal(); log.focus({ preventScroll: true }); if (vv) fit(); draw(); } };
}
