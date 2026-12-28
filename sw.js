const NAMA = 'siaga-48be3e8731', ISI = ['./', 'manifest.webmanifest', 'ikon-192.png', 'ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAMA).then(c => c.addAll(ISI.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('siaga-') && n !== NAMA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Halaman: ambil yang terbaru bila ada internet (maksimal 4 detik), selain itu pakai simpanan.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const batas = new AbortController(); setTimeout(() => batas.abort(), 4000);
    e.respondWith(fetch(e.request.url, { signal: batas.signal, cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; const s = r.clone(); e.waitUntil(caches.open(NAMA).then(c => c.put('./', s))); return r; }).catch(() => caches.match('./')));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
