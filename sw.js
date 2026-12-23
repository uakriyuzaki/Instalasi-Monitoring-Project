// Service worker V7: cangkang aplikasi di-cache agar peluncuran dari layar utama instan dan tahan jaringan lemah.
// - Navigasi (index.html): jaringan dulu (maks 2,5 detik), lalu cache. Memulihkan diri bila cache lama rusak.
// - Aset statis: cache dulu + perbarui di latar. API Apps Script tidak pernah di-cache.
// Naikkan VERSI setiap rilis agar pengguna mendapat pembaruan.
const VERSI = 'imp-v7.0.0', TUNGGU = 2500, ASET = ['./', 'index.html', 'style.css', 'app.js', 'logika.js', 'bq-parser.js', 'config.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
// Safari/iOS menolak respons navigasi yang berstatus "redirected": salin menjadi respons biasa.
const bersih = async res => { if (!res || !res.redirected) return res; const b = await res.blob(); return new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }); };
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => Promise.all(ASET.map(a => fetch(a, { cache: 'reload' }).then(async r => { if (r && r.ok) await c.put(a, await bersih(r)); }).catch(() => { })))).then(() => self.skipWaiting())); // satu berkas gagal tidak menggagalkan pemasangan
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
async function navigasi(e) {
  const r = e.request, cache = await caches.open(VERSI);
  const jaringan = fetch(r).then(async res => { if (res && res.ok) { const b = await bersih(res); await cache.put('index.html', b.clone()); return b; } return res; }).catch(() => null);
  e.waitUntil(jaringan);
  const cepat = await Promise.race([jaringan, new Promise(ok => setTimeout(() => ok(undefined), TUNGGU))]);
  if (cepat && cepat.ok) return cepat;
  const hit = await cache.match('index.html', { ignoreSearch: true }) || await cache.match('./', { ignoreSearch: true });
  if (hit) return hit;
  const akhir = cepat === undefined ? await jaringan : cepat; // belum ada cache: tunggu jaringan sampai selesai
  return akhir || new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:16px system-ui;padding:24px"><h3>Tidak ada koneksi</h3><p>Sambungkan internet lalu muat ulang aplikasi.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
async function statis(e) {
  const r = e.request, cache = await caches.open(VERSI), hit = await cache.match(r, { ignoreSearch: true });
  const net = fetch(r).then(async res => { if (res && res.ok && res.status === 200 && res.type === 'basic') await cache.put(r, res.clone()); return res; }).catch(() => null);
  if (hit) { e.waitUntil(net); return hit; }
  return (await net) || new Response('', { status: 504, statusText: 'Offline' });
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname.endsWith('script.google.com') || u.hostname.endsWith('googleusercontent.com')) return; // API: jangan di-cache
  if (u.pathname.endsWith('/version.json')) return; // selalu dari jaringan
  if (u.origin === location.origin) { e.respondWith(r.mode === 'navigate' ? navigasi(e) : statis(e)); }
  else if (u.hostname.endsWith('fonts.googleapis.com') || u.hostname.endsWith('fonts.gstatic.com')) { // font
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { const c = res.clone(); caches.open(VERSI).then(ca => ca.put(r, c)); return res; }).catch(() => hit)));
  }
});
