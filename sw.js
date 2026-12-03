/* Service Worker — 离线优先缓存（v1.5.35：列表页补 compulsory 标记）
 * 策略：缓存优先 + 后台静默更新（stale-while-revalidate）
 *  - 命中缓存立即返回：桌面 App 启动不再等待网络，离线完全可用。
 *  - 同时后台拉取最新并入缓存：在线时缓存保持新鲜，无需手动清缓存。
 *  - 版本更新仍由「CACHE 版本号变化 → install 预缓存 → skipWaiting →
 *    controllerchange → 页面 reload」链路保证，不依赖网络优先。 */
const CACHE = 'myjupascalc-v1.5.35-20261203l';
const ASSETS = [
  './', './index.html', './styles.css', './i18n.js', './data.js', './data_i18n.js', './data_programs.js', './interview_timing.js', './cuhk_intro.js', './calendar.js', './hku_engine.js', './cityu_rules.js', './engine.js', './app.js', './manifest.json',
  './icon-64.png', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './jupas-calendar.ics',
  './pdf/hku.pdf', './pdf/cuhk.pdf', './pdf/cuhk_interview.pdf', './pdf/hkust.pdf', './pdf/hkust_brochure_2027.pdf', './pdf/polyu.pdf', './pdf/cityu.pdf'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ASSETS.map(u => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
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

/* 缓存优先 + 后台静默更新：
 * 同源 GET 请求先回缓存（秒开、离线可用），再在后台 fetch 更新缓存；
 * 跨域资源（官网链接 / GitHub PDF 备份）不拦截，交给浏览器默认处理。 */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    caches.match(req).then(cached => {
      const update = fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      });
      if (cached) {
        // 后台更新，不阻塞响应；保活到更新完成
        e.waitUntil(update.catch(() => null));
        return cached;
      }
      // 缓存未命中：等网络；离线导航回退到已缓存的首页
      return update.catch(() =>
        req.mode === 'navigate'
          ? caches.match('./index.html').then(r => r || Response.error())
          : Response.error()
      );
    })
  );
});
