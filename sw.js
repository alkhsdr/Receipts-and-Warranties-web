// Πρώτα από το δίκτυο (για να έρχονται οι αναβαθμίσεις), αλλιώς από την προσωρινή μνήμη (χωρίς σύνδεση).
const CACHE = 'rw-web-v1';
const FILES = ['./', 'index.html', 'i18n.js', 'vendor/jsQR.js', 'vendor/qrcode.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
