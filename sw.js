/* Service Worker của Math Magic Lab.
   - Chỉ quản lý cache có tiền tố PREFIX; không xóa cache của ứng dụng khác trên cùng origin.
   - Tệp của ứng dụng: lấy từ mạng trước (luôn nhận bản mới khi online), mất mạng thì dùng bản đã lưu.
   - Không bao giờ trả HTML thay cho JavaScript hay CSS. Chỉ điều hướng trang mới được trả về index.html.
   - Dữ liệu tiến trình nằm trong localStorage, không nằm trong cache, nên không bị lưu ở đây.
   - Khi phiên bản mới được kích hoạt, báo cho trang để hiện thông báo tải lại. */
/* Quy tắc đặt tên cache: mml-shell-<giai đoạn>-r<số lần sửa>. Mỗi lần đổi bất kỳ tệp nào trong SHELL,
   tăng số r để trình duyệt tải lại đúng bản mới. Tests/sw.test.js kiểm tra tên này và danh sách SHELL. */
const PREFIX = 'mml-shell-';
const CACHE = 'mml-shell-11.6-r16';
const SHELL = [
  './',
  './index.html',
  './css/style.css',
  './js/math.js',
  './js/ui.js',
  './js/cycle.js',
  './js/adaptive.js',
  './js/assistant.js',
  './js/charts.js',
  './js/games.js',
  './js/data.js',
  './js/content.js',
  './js/gamesview.js',
  './js/app.js',
  './sw.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const stale = keys.filter((k) => k.indexOf(PREFIX) === 0 && k !== CACHE);
    await Promise.all(stale.map((k) => caches.delete(k)));
    await self.clients.claim();
    if (stale.length) {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => c.postMessage({ type: 'sw-updated' }));
    }
  })());
});

function isPageLoad(req) {
  return req.mode === 'navigate';
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const dest = req.destination; // 'script', 'style', 'document', ...
    try {
      const res = await fetch(req);
      const type = res.headers.get('content-type') || '';
      const wantsCode = dest === 'script' || dest === 'style';
      // HTML trả nhầm cho JavaScript hoặc CSS (ví dụ trang 404) bị coi như lỗi: không trả, không lưu.
      const wrongHtml = wantsCode && type.indexOf('text/html') === 0;
      if (res && res.ok && !wrongHtml) {
        // waitUntil giữ Service Worker sống đến khi ghi cache xong, không bị bỏ dở khi nó kết thúc sớm.
        event.waitUntil(cache.put(req, res.clone()).catch(() => {}));
        return res;
      }
      if (res && res.ok && wrongHtml) throw new Error('Máy chủ trả HTML thay cho ' + dest);
      if (res) return res;
      throw new Error('Không có phản hồi');
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (isPageLoad(req)) {
        const home = await cache.match('./index.html');
        if (home) return home;
      }
      return new Response('Không có kết nối và chưa có bản lưu cho tệp này.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
