// Service worker: cache cangkang aplikasi (bukan respons API). Naikkan VERSI setiap rilis agar pengguna mendapat pembaruan.
const VERSI = 'imp-v5.0.0', ASET = ['./', 'index.html', 'style.css', 'app.js', 'logika.js', 'config.js', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASET)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname.endsWith('script.google.com') || u.hostname.endsWith('googleusercontent.com')) return; // API: jangan di-cache
  if (u.pathname.endsWith('/version.json')) return; // selalu dari jaringan
  if (u.origin === location.origin) { // statis: cache dulu, perbarui di latar
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => {
      const net = fetch(r).then(res => { if (res.ok) caches.open(VERSI).then(c => c.put(r, res.clone())); return res; }).catch(() => hit || (r.mode === 'navigate' ? caches.match('index.html') : undefined));
      return hit || net;
    }));
  } else if (u.hostname.endsWith('fonts.googleapis.com') || u.hostname.endsWith('fonts.gstatic.com')) { // font
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { caches.open(VERSI).then(c => c.put(r, res.clone())); return res; }).catch(() => hit)));
  }
});
