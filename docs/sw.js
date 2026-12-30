// გვერდი ყოველთვის ქსელიდან მოდის, ამიტომ აპი გახსნისთანავე ახალია. ფაილები ვერსიით (?v=N) ინახება და უინტერნეტოდაც მუშაობს
const C = 'yvavili-app', V = ['style.css', 'app.js', 'lines.js', 'quiz.js', 'questions.js', 'shop.js', 'map.js', 'music.js', 'tour.js', 'care.js', 'chat.js', 'calendar.js', 'sync.js', 'match.js', 'garden.js', 'play.js', 'scene3d.js'], REST = ['font.woff2', 'icon-192.png', 'plants.webp', 'gems.webp', 'flora.webp', 'manifest.webmanifest'];
const HOME = new URL('./', location).href, abs = u => new URL(u, HOME).href, fresh = u => fetch(u, { cache: 'reload' }).then(r => { if (!r.ok) throw Error(u); return r; });
// ახალი ვერსია სრულად ჩაიწერება და მხოლოდ მერე ცვლის ძველს
let job; const store = (html, v) => job ||= (async () => {
  const c = await caches.open(C), want = [...V.map(u => abs(`${u}?v=${v}`)), ...REST.map(abs)], old = await c.match(HOME), was = old && ver(await old.text());
  await Promise.all(want.map(async u => { if (was === v && await c.match(u) || u.includes('?v=') && await c.match(u)) return; await c.put(u, await fresh(u)); }));
  await c.put(HOME, new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  for (const r of await c.keys()) if (r.url !== HOME && !want.includes(r.url)) await c.delete(r);
})().finally(() => { job = null; });
const ver = t => /app\.js\?v=(\d+)/.exec(t)?.[1];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(fresh(HOME).then(r => r.text()).then(t => store(t, ver(t)))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yvavili-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function page(e) {
  const c = await caches.open(C), net = fetch(HOME, { cache: 'no-store' }).then(async r => { if (!r.ok) throw Error(r.status); const t = await r.clone().text(), v = ver(t); if (!v) throw Error('page'); return { r, t, v }; });
  e.waitUntil(net.then(({ t, v }) => store(t, v)).catch(() => {}));
  const hit = await c.match(HOME); if (!hit) return (await net).r;
  return Promise.race([net.then(x => x.r), new Promise(ok => setTimeout(ok, 3000, hit))]).catch(() => hit); // ნელი ინტერნეტი აპს არ აჩერებს
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/api/') || u.pathname.endsWith('.mp4') || u.pathname.endsWith('/sw.js')) return;
  if (e.request.mode === 'navigate') { if (u.origin + u.pathname === HOME || u.pathname.endsWith('/index.html')) e.respondWith(page(e)); return; }
  if (e.request.cache === 'no-store' || e.request.cache === 'reload') return;
  e.respondWith(caches.open(C).then(c => c.match(e.request.url)).then(hit => hit || fetch(e.request)));
});
const notify = d => self.registration.showNotification(d.title, { body: d.body, icon: 'icon-192.png', tag: 'garden', renotify: true });
self.addEventListener('push', e => {
  let d = { title: 'გნო', body: '' }; try { d = e.data.json(); } catch {}
  e.waitUntil(notify(d));
});
// სატესტო რეჟიმი სერვერის გარეშე
self.addEventListener('message', e => e.waitUntil(new Promise(r => setTimeout(r, e.data.delay)).then(() => notify(e.data))));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(w => w[0] ? w[0].focus() : self.clients.openWindow('./')));
});
