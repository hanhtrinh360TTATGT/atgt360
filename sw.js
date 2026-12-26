// Lưu toàn bộ nền tảng vào máy để dùng khi không có mạng
const CACHE = 'atgt360-v26';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
// Các trang mở từ menu, mỗi trang một tệp. Thiếu tệp nào thì bỏ qua, không làm hỏng việc lưu trang chính
const EXTRA = ['./diem-nguy-hiem.js', './tro-ly.js', './bien-bao.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))).then(() => Promise.all(EXTRA.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== VCACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Video: tải trọn file một lần rồi lưu, phát lại từ bộ nhớ (hỗ trợ tua bằng Range) để xem được khi không có mạng
// Đổi tên này thì đổi cả DL_CACHE trong index.html
const VCACHE = 'atgt360-video-v3';
async function videoResponse(req) {
  const url = new URL(req.url); url.search = '';
  const c = await caches.open(VCACHE);
  let res = await c.match(url.href);
  if (!res) {
    try { const full = await fetch(url.href); if (full.ok && full.status === 200) { await c.put(url.href, full.clone()); res = full; } else return full; }
    catch (err) { return fetch(req); }
  }
  const range = req.headers.get('range');
  const blob = await res.blob();
  if (!range) return new Response(blob, {status: 200, headers: {'Content-Type': 'video/mp4', 'Content-Length': blob.size, 'Accept-Ranges': 'bytes'}});
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const start = m && m[1] ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], blob.size - 1) : blob.size - 1;
  return new Response(blob.slice(start, end + 1), {status: 206, headers: {'Content-Type': 'video/mp4', 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${blob.size}`, 'Accept-Ranges': 'bytes'}});
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Nút "Tải bài về máy" tự tải và tự lưu để hiện được tiến độ
  if (e.request.headers.has('X-Tai-Bai')) return;
  if (/\/video\/T\d\d\.mp4$/.test(new URL(e.request.url).pathname)) { e.respondWith(videoResponse(e.request)); return; }
  // Trang chính: lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu
  if (e.request.mode === 'navigate') {
    // no-cache: luôn hỏi lại máy chủ để bản mới có hiệu lực ngay
    e.respondWith(fetch(e.request.url, {cache: 'no-cache'}).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return res;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  // Trang trong menu: có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu
  const path = new URL(e.request.url).pathname;
  if (EXTRA.some(f => path.endsWith(f.slice(1)))) {
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(hit => hit || Response.error())));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return res;
  }).catch(() => caches.match('./index.html'))));
});
