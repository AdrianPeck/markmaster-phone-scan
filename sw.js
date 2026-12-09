const CACHE = 'markmaster-scan-v4';
const ROOT_URL = new URL('./', self.location).href;
const INDEX_URL = new URL('./index.html?release=0.6.2', self.location).href;
const ASSETS = ['./manifest.webmanifest', './icon.svg'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const page = await fetch(new Request(INDEX_URL, { cache: 'reload' }));
    if (!page.ok) throw new Error('Could not download the current MarkMaster Scan page.');
    await cache.put(ROOT_URL, page.clone());
    await cache.put(new URL('./index.html', self.location).href, page);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys
      .filter(key => key.startsWith('markmaster-scan-') && key !== CACHE)
      .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const page = await fetch(new Request(INDEX_URL, { cache: 'reload' }));
        if (page.ok) {
          await cache.put(ROOT_URL, page.clone());
          await cache.put(new URL('./index.html', self.location).href, page.clone());
          return page;
        }
      } catch { /* Use the current app page when the phone is offline. */ }
      return await cache.match(ROOT_URL) || await cache.match(new URL('./index.html', self.location).href) || Response.error();
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  })());
});

