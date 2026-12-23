const C = 'yvavili-13', SHELL = ['./', 'style.css', 'app.js', 'lines.js', 'quiz.js', 'questions.js', 'shop.js', 'map.js', 'music.js', 'tour.js', 'scene3d.js', 'font.woff2', 'icon-192.png', 'plants.webp', 'manifest.webmanifest'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yvavili-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith((async () => {
    const c = await caches.open(C), key = u.origin + u.pathname, hit = await c.match(key);
    // სწრაფად იხსნება შენახული ვერსია, ახალი კი ფონზე იტვირთება
    const net = fetch(e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })());
});
const notify = d => self.registration.showNotification(d.title, { body: d.body, icon: 'icon-192.png', tag: 'garden', renotify: true });
self.addEventListener('push', e => {
  let d = { title: 'Your Garden', body: '' }; try { d = e.data.json(); } catch {}
  e.waitUntil(notify(d));
});
// სატესტო რეჟიმი სერვერის გარეშე
self.addEventListener('message', e => e.waitUntil(new Promise(r => setTimeout(r, e.data.delay)).then(() => notify(e.data))));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(w => w[0] ? w[0].focus() : self.clients.openWindow('./')));
});
