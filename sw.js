const CACHE = 'teman-1000-hari-v8';
const ASSETS = ['./', './index.html', './promo.html', './config.js', './manifest.json', './icon.svg', './hero.jpg', './Printable_Pack_Stimulasi_1000_Hari.pdf', './Buku_Kerja_Worksheet_dan_Bahan_Ajar_0_33_Bulan.pdf'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url;
  if (url.includes('/rest/v1/')) return;
  if (url.endsWith('.html') || url.endsWith('config.js') || url.endsWith('/')) {
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(e.request)));
    return;
  }
  if (url.includes('/audio/') && url.endsWith('.mp3')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    })));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
