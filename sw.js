const scope = self.registration.scope;
const prefix = 'squirrel-rush:' + scope + ':';
const version = prefix + 'v1';
const assets = ['SquirrelRush.html', 'index.html', 'manifest.webmanifest',
  'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache =>
    cache.addAll(assets.map(path => new Request(new URL(path, scope), {cache: 'reload'})))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(scope)) return;
  url.search = '';
  const path = url.href.slice(scope.length) || 'index.html';
  if (!assets.includes(path)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    return await cache.match(new URL(path, scope)) || fetch(event.request);
  })());
});
