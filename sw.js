const assets = ["index.html","skate.svg","assets/index-CIABdcwe.js"], revision = "f514074f6dccd1d3433cb7916421e2cb6f58072413cdbe05573f8482fa45322d"
// release.mjs injects the hashed assets and revision for this browser shell.
// Actual game code, assets and version.json are managed separately by boot.ts.
const prefix = 'traffic-skater.shell.' + self.registration.scope
const name = prefix + revision
self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll(assets.map(path => new Request(path, { cache: 'reload' })))))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== name) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url)
  if (event.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return
  url.search = ''
  const path = url.href.slice(self.registration.scope.length) || 'index.html'
  if (!assets.includes(path)) return
  event.respondWith(caches.open(name).then(async cache => (await cache.match(path)) ?? fetch(event.request)))
})
