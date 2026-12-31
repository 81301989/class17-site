/* 17班站点：离线缓存 / 可安装应用已停用。
   这个脚本不再缓存任何东西，只负责把老访客浏览器里残留的注册和缓存清掉。 */
self.addEventListener('install', function (e) { self.skipWaiting(); });

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (err) { /* 清不掉就算了 */ }
    try { await self.clients.claim(); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      var list = await self.clients.matchAll({ type: 'window' });
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url.indexOf('swretired=1') >= 0) continue;
        var u = c.url.split('#')[0];
        u += (u.indexOf('?') >= 0 ? '&' : '?') + 'swretired=1';
        try { c.navigate(u); } catch (err) {}
      }
    } catch (err) {}
  })());
});

/* 不拦截任何请求，一律走网络拿最新页面 */
self.addEventListener('fetch', function () {});
