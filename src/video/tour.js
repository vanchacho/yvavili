// დაყენების ვიდეოს სცენები. render.mjs აქედან წერს docs/video/*.mp4-ს
const svg = (d, w = 20, sw = 2) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  share: svg('<path d="M8 9H5v12h14V9h-3M12 15V2M8 6l4-4 4 4"/>'), back: svg('<path d="M15 5l-7 7 7 7"/>'), fwd: svg('<path d="M9 5l7 7-7 7"/>'), book: svg('<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2ZM12 6v14"/>'),
  tabs: svg('<rect x="3" y="7" width="14" height="14" rx="3"/><path d="M8 3h10a3 3 0 0 1 3 3v10"/>'), dots: svg('<path d="M5 12h.01M12 12h.01M19 12h.01"/>', 20, 4), vdots: svg('<path d="M12 5h.01M12 12h.01M12 19h.01"/>', 20, 4), plus: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>'),
  copy: svg('<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 4H6a3 3 0 0 0-3 3v9"/>'), star: svg('<path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7Z"/>'), find: svg('<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>'), down: svg('<path d="M6 9l6 6 6-6"/>'), phone: svg('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 7v7M9 11l3 3 3-3"/>'), gear: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'), menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'), house: svg('<path d="M4 11l8-7 8 7v9H4Z"/>'),
};
const icon = '<img src="/docs/icon-192.png" alt="">', url = 'Your Garden';
const site = '<div class="t-site"><i class="pic" style="--x:0;--y:0"></i><b>Your Garden</b><u></u><u></u></div>';
const row = (i, t, hit) => `<div class="t-row"${hit ? ' data-hit' : ''}>${i}<span>${t}</span></div>`;
const HOME = (droid, neu = true) => `<div class="t-home${droid ? ' droid' : ''}">${['#5aa9f2', '#57c785', '#ffb63d', '#ee6a5f', '#9a7be0', '#42b8b0', '#f28cb1'].map(c => `<div><i style="background:${c}"></i><s></s></div>`).join('')}${neu ? `<div class="new" data-hit>${icon}<em>Your Garden</em></div>` : ''}</div>`;
const APP = '<div class="t-app"><i class="pic" style="--x:0;--y:0"></i><i class="pic" style="--x:1;--y:0"></i><p>გამარჯობა!</p></div>';
const END = d => [{ say: 'მთავარ ეკრანზე იპოვე „Your Garden“ და გახსენი', html: HOME(d) }, { say: 'მზადაა! ახლა ყოველთვის ამ აიკონიდან შემოდი', html: APP, end: true }];
const iAdd = web => ({ say: 'ზემოთ, მარჯვნივ დააჭირე „Add“-ს', html: `${site}<div class="t-sheet tall"><div class="t-top"><span>Cancel</span><b>Add to Home Screen</b><strong data-hit>Add</strong></div><div class="t-card"><div class="t-name">${icon}<span>Your Garden</span></div></div>${web ? '<div class="t-card"><div class="t-row"><span>Open as Web App</span><i class="t-on"></i></div></div>' : ''}</div>` });
const iShare = () => [{ say: 'ჩასწიე ქვემოთ და აირჩიე „Add to Home Screen“', html: `${site}<div class="t-sheet"><div class="t-name">${icon}<span>Your Garden</span></div><div class="t-apps"><i></i><i></i><i></i><i></i></div><div class="t-card t-roll"><div>${row(I.copy, 'Copy')}${row(I.book, 'Add to Reading List')}${row(I.star, 'Add Bookmark')}${row(I.find, 'Find on Page')}${row(I.plus, 'Add to Home Screen', true)}</div></div></div>`, wait: 1500 }];
// iOS 26: გაზიარების ფანჯარაში სია „View More“-ის უკან დგას
const head = `<div class="t-name">${icon}<span>Your Garden</span></div>`, round = (i, t, hit) => `<div${hit ? ' data-hit' : ''}><b>${i}</b><small>${t}</small></div>`;
const MARK = svg('<path d="M7 3h10v18l-5-5-5 5Z"/>'), READ = svg('<circle cx="6" cy="13" r="4"/><circle cx="18" cy="13" r="4"/><path d="M10 12q2-1.500 4 0"/>'), HEART = svg('<path d="M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20Z"/>');
const iMore = () => [
  { say: 'ქვემოთ, მარჯვნივ დააჭირე „View More“-ს', html: `${site}<div class="t-sheet ios">${head}<div class="t-apps ppl"><i></i><i></i><i></i><i></i></div><div class="t-apps"><i></i><i></i><i></i><i></i></div><div class="t-rnd">${round(I.copy, 'Copy')}${round(MARK, 'Add to Bookmarks')}${round(READ, 'Add to Reading List')}${round(I.down, 'View More', true)}</div></div>`, wait: 1200 },
  { say: 'აირჩიე „Add to Home Screen“. თუ არ ჩანს, ჩასწიე ქვემოთ', html: `${site}<div class="t-sheet ios more">${head}<div class="t-apps"><i></i><i></i><i></i><i></i></div><div class="t-card">${row(HEART, 'Add to Favorites')}${row(I.find, 'Find on Page')}${row(I.plus, 'Add to Home Screen', true)}</div></div>`, wait: 1000 }];
const TOURS = {
  safari26: [
    { say: 'ქვემოთ, მარჯვნივ დააჭირე •••-ს', html: `${site}<div class="t-bar pill"><b>${I.back}</b><span>${url}</span><b data-hit>${I.dots}</b></div>` },
    { say: 'აირჩიე „Share“', html: `${site}<div class="t-pop up">${row(I.share, 'Share', true)}${row(I.star, 'Add Bookmark')}${row(I.tabs, 'New Tab')}</div><div class="t-bar pill"><b>${I.back}</b><span>${url}</span><b>${I.dots}</b></div>` },
    ...iMore(), iAdd(true), ...END()],
  safari: [
    { say: 'ქვემოთ, შუაში დააჭირე გაზიარებას', html: `${site}<div class="t-addr low">${url}</div><div class="t-bar"><b>${I.back}</b><b>${I.fwd}</b><b data-hit>${I.share}</b><b>${I.book}</b><b>${I.tabs}</b></div>` },
    ...iShare(), iAdd(false), ...END()],
  chromeios: [
    { say: 'ზემოთ, მისამართის გვერდით დააჭირე გაზიარებას', html: `<div class="t-addr">${url}<b data-hit>${I.share}</b></div>${site}<div class="t-bar"><b>${I.back}</b><b>${I.fwd}</b><b>${I.plus}</b><b>${I.tabs}</b><b>${I.dots}</b></div>` },
    ...iMore(), iAdd(false), ...END()],
  android: [
    { say: 'ზემოთ, მარჯვნივ დააჭირე ⋮-ს', html: `<div class="t-addr droid">${I.house}<span>${url}</span><b data-hit>${I.vdots}</b></div>${site}` },
    { say: 'აირჩიე „Add to Home screen“ (მთავარ ეკრანზე დამატება)', html: `<div class="t-addr droid">${I.house}<span>${url}</span><b>${I.vdots}</b></div>${site}<div class="t-pop down">${row(I.plus, 'New tab')}${row(I.star, 'Bookmarks')}${row(I.find, 'Find in page')}${row(I.phone, 'Add to Home screen', true)}${row(I.gear, 'Settings')}</div>` },
    { say: 'აირჩიე „Install“', html: `${site}<div class="t-sheet"><b>Add to Home screen</b><div class="t-card">${row(I.phone, 'Install', true)}${row(I.plus, 'Create shortcut')}</div></div>` },
    { say: 'თუ კიდევ გკითხავს, ისევ „Install“', html: `${site}<div class="t-dim"></div><div class="t-ask"><b>Install app</b><div class="t-name">${icon}<span>Your Garden</span></div><p><span>Cancel</span><strong data-hit>Install</strong></p></div>` },
    ...END(true)],
  samsung: [
    { say: 'ქვემოთ, მარჯვნივ დააჭირე ☰-ს', html: `<div class="t-addr">${url}</div>${site}<div class="t-bar"><b>${I.back}</b><b>${I.fwd}</b><b>${I.house}</b><b>${I.tabs}</b><b data-hit>${I.menu}</b></div>` },
    { say: 'აირჩიე „Add page to“', html: `${site}<div class="t-sheet"><div class="t-acts"><div data-hit>${I.plus}<small>Add page to</small></div><div>${I.down}<small>Downloads</small></div><div>${I.star}<small>Bookmarks</small></div><div>${I.gear}<small>Settings</small></div></div></div>` },
    { say: 'აირჩიე „Home screen“', html: `${site}<div class="t-sheet"><div class="t-card">${row(I.star, 'Bookmarks')}${row(I.tabs, 'Quick access')}${row(I.house, 'Home screen', true)}</div></div>` },
    { say: 'დააჭირე „Add“-ს', html: `${site}<div class="t-dim"></div><div class="t-ask"><b>Add to Home screen</b><div class="t-name">${icon}<span>Your Garden</span></div><p><span>Cancel</span><strong data-hit>Add</strong></p></div>` },
    ...END(true)],
};

const NAMES = { safari26: 'iPhone', safari: 'iPhone', chromeios: 'iPhone, Chrome', android: 'Android', samsung: 'Samsung' };
export function film(id) {
  const $ = s => document.querySelector(s), list = TOURS[id], droid = id === 'android' || id === 'samsung', wait = ms => new Promise(r => setTimeout(r, ms));
  document.body.innerHTML = `<div class="cam"><div class="t-phone${droid ? ' droid' : ''}" style="translate:0 460px;opacity:0"><div class="t-screen"><div class="t-stat"><span>9:41</span><i></i><svg width="34" height="11" viewBox="0 0 34 11" fill="currentColor"><path d="M0 7h2v4H0zM3.500 5h2v6h-2zM7 2.500h2V11H7zM10.500 0h2v11h-2z"/><rect x="17.500" y="1" width="14" height="9" rx="2.500" fill="none" stroke="currentColor"/><rect x="19" y="2.500" width="9" height="6" rx="1.300"/><path d="M32.500 4H34v3h-1.500z"/></svg></div></div><div class="t-hand"><svg width="46" height="56" viewBox="0 0 46 56"><path d="M15 5a5 5 0 0 1 10 0v18l11 3c5 1.400 7 4 6.300 9L40 47c-.8 4.500-4 7-8.500 7H22c-3.500 0-6-1.500-8-4.500L4 36c-3-4.500 2-8.500 6-5l5 4.500Z" fill="#fff" stroke="#23343a" stroke-width="2.500" stroke-linejoin="round"/></svg></div></div></div>
<div class="cap" style="translate:0 -110px"></div><div class="prog"></div><div class="intro"><img src="/docs/icon-192.png" alt=""><h1>როგორ დავაყენო<br>Your Garden</h1><p>${NAMES[id]}</p></div>`;
  const phone = $('.t-phone'), screen = $('.t-screen'), hand = $('.t-hand'), cap = $('.cap');
  const put = s => { const old = screen.querySelector('.t-view:last-of-type'), d = document.createElement('div'); d.className = 't-view'; d.innerHTML = s.html; screen.append(d); setTimeout(() => old?.remove(), 350); return d; };
  return (async () => {
    put(list[0]); await wait(1900);
    $('.intro').style.cssText = 'opacity:0;scale:.9'; phone.style.cssText = ''; cap.style.translate = ''; document.body.dataset.go = 1;
    for (let i = 0; i < list.length; i++) {
      const s = list[i]; cap.innerHTML = s.end ? `<b>✓</b><span>${s.say}</span>` : `<b>${i + 1}</b><span>${s.say}</span>`;
      const d = i ? put(s) : screen.querySelector('.t-view'), hit = d.querySelector('[data-hit]');
      $('.prog').style.cssText = `transition:transform .5s;transform:scaleX(${(i + 1) / list.length})`;
      hand.classList.remove('tap'); hand.classList.toggle('off', !hit);
      if (!hit) { await wait(3400); continue; }
      let x = hit.offsetWidth * (hit.classList.contains('t-row') ? .82 : .5), y = hit.offsetHeight / 2;
      for (let e = hit; e && e !== screen; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
      if (hit.closest('.t-roll')) y -= 82; const ask = hit.closest('.t-ask'); if (ask) y -= ask.offsetHeight / 2;
      await wait(i ? s.wait || 850 : 1300);
      hand.style.transform = `translate(${x}px,${y}px)`; hit.classList.add('hot');
      await wait(1750); hand.classList.add('tap'); hit.classList.add('press'); await wait(650);
    }
    document.body.dataset.done = 1;
  })();
}
