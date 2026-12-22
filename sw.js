/* ahmedgaballah.net — app service worker: fast repeat visits, offline fallback, notifications */
const V = 'ag-v2';
const OFFLINE = '/offline.html';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll([OFFLINE, '/icon-192.png'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const trim = async (name, max) => { const c = await caches.open(name); const k = await c.keys(); for (let i = 0; i < k.length - max; i++) await c.delete(k[i]); };
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // live data and anything from other hosts (except fonts) always goes to the network
  if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  if (u.pathname === '/sw.js') return;
  if (r.mode === 'navigate') {
    // pages: always try the network first so content is never stale; fall back to the saved copy, then offline page
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); if (res.ok) caches.open(V + '-pages').then(c => { c.put(r, cp); trim(V + '-pages', 40); }); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match(OFFLINE))));
    return;
  }
  if (/\.(css|js|png|jpg|jpeg|webp|svg|woff2?)$/.test(u.pathname) || u.hostname.startsWith('fonts.')) {
    // files: show the saved copy at once, refresh it in the background
    e.respondWith(caches.open(V + '-files').then(c => c.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') { c.put(r, res.clone()); trim(V + '-files', 250); } return res; }).catch(() => m);
      return m || net;
    })));
  }
});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'AG بيت الوطن', {
    body: d.body || '', icon: '/icon-192.png', badge: '/badge-96.png', dir: 'rtl', lang: 'ar',
    data: { url: d.url || '/' }, tag: d.tag || undefined
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/', location.origin).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (w.url === url && 'focus' in w) return w.focus();
    return clients.openWindow(url);
  }));
});
