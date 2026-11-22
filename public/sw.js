// Kabisado service worker: precache the whole built site, then serve from
// cache first (pages with query strings, e.g. the quiz, match their folder).
const VERSION = '__VERSION__';
const CACHE = `kabisado-console-${VERSION}`;
const PRECACHE = [/*__PRECACHE__*/];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('kabisado-console-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Pages: network first (fresh content, and never masks another build served
// at the same address), falling back to the cache when offline or slow.
// Assets: cache first (file names are content-hashed).
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith('/kabisado/')) return;
  event.respondWith(req.mode === 'navigate' ? page(req, url) : asset(req));
});

async function page(req, url) {
  const cache = await caches.open(CACHE);
  const net = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') cache.put(url.pathname, res.clone());
    return res;
  });
  const slow = new Promise((resolve) => setTimeout(resolve, 3000, null));
  try {
    const res = await Promise.race([net, slow]);
    if (res) return res;
  } catch { /* offline */ }
  const hit = (await cache.match(url.pathname)) ?? (await cache.match(req, { ignoreSearch: true }));
  if (hit) return hit;
  try { return await net; } catch { /* still offline */ }
  return (await cache.match('/kabisado/')) ?? new Response('Offline', { status: 503, statusText: 'Offline' });
}

async function asset(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') cache.put(req, res.clone());
    return res;
  } catch {
    return new Response('Offline', { status: 503, statusText: 'Offline' });
  }
}
