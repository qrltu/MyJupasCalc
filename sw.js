/* Service Worker — 离线缓存（v1.5.23：城大计分引擎对齐官方 Score Calculator） */
const CACHE = 'myjupascalc-v1.5.25-20261203b';
const ASSETS = [
  './', './index.html', './styles.css', './i18n.js', './data.js', './data_i18n.js', './data_programs.js', './cuhk_intro.js', './calendar.js', './hku_engine.js', './cityu_rules.js', './engine.js', './app.js', './manifest.json',
  './icon-64.png', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './jupas-calendar.ics',
  './pdf/hku.pdf', './pdf/cuhk.pdf', './pdf/cuhk_interview.pdf', './pdf/hkust.pdf', './pdf/hkust_brochure_2027.pdf', './pdf/polyu.pdf', './pdf/cityu.pdf'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
// 收到页面请求，跳过 waiting 立即激活
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

/* 缓存策略：
 * - HTML/JS/CSS/JSON 等「代码类」资源：network-first，保证每次打开拿到最新版本；离线时回退缓存。
 * - PDF/图片/ICS 等「大文件」资源：cache-first，命中即返回，省流量。
 * 之前的 cache-first 全量策略会让桌面 App 一直读旧 index.html，版本号卡在旧版。 */
function isCodeAsset(url){
  return /\.html?$|\.js$|\.css$|\.json$|^\/?$/.test(url.pathname) || url.pathname.endsWith('/');
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (e.request.mode === 'navigate' || isCodeAsset(url)) {
    // 代码类：网络优先
    e.respondWith(
      fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => caches.match(e.request).then(c => c || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
    );
  } else {
    // 大文件：缓存优先
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }))
    );
  }
});
