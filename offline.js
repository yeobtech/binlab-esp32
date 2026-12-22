// Cache only the local app and model. Camera images and experiment records never enter this cache.
const base = new URL(self.registration.scope)
const prefix = 'binlab-static-' + (base.pathname === '/' ? '' : base.pathname + '-')
const cacheName = prefix + 'v5'
const assets = [
  '/', '/index.html', '/style.css', '/logo.svg', '/app.js', '/scene.js', '/firmware.js',
  '/learn.css', '/learn.js', '/sensors.js', '/sensors.css',
  '/vendor/Pretendard.woff2', '/vendor/three.min.js', '/vendor/hand_landmarker.task',
  '/vendor/vision_bundle.mjs', '/vendor/vision_wasm_internal.js',
  '/vendor/vision_wasm_internal.wasm', '/vendor/vision_wasm_nosimd_internal.js',
  '/vendor/vision_wasm_nosimd_internal.wasm'
].map(path => new URL(path.slice(1), base).href)
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll(assets)
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && /^v\d+$/.test(name.slice(prefix.length)) && name !== cacheName) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  const asset = url.origin + url.pathname
  if (request.method !== 'GET' || !assets.includes(asset)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const key = asset === base.href + 'index.html' ? base.href : asset
    if (key.startsWith(base.href + 'vendor/')) {
      const local = await cache.match(key)
      if (local) return local
    }
    let response
    try {
      response = await fetch(request)
    } catch {}
    if (response?.ok) {
      try { await cache.put(key, response.clone()) } catch {}
      return response
    }
    return await cache.match(key) || response || Response.error()
  })())
})
