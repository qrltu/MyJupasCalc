/* Service Worker — 离线缓存 */
const CACHE = 'myjupascalc-v1.5.4-20261201';
const ASSETS = [
  './', './index.html', './styles.css', './i18n.js', './data.js', './data_i18n.js', './data_programs.js', './calendar.js', './hku_engine.js', './engine.js', './app.js', './manifest.json',
  './icon-64.png', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './jupas-calendar.ics',
  './pdf/hku.pdf', './pdf/cuhk.pdf', './pdf/cuhk_interview.pdf', './pdf/hkust.pdf', './pdf/polyu.pdf', './pdf/cityu.pdf'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
