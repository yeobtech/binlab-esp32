// Cache only the local app and model. Camera images and experiment records never enter this cache.
const cacheName = 'binlab-static-v3'
const assets = [
  '/', '/index.html', '/style.css', '/logo.svg', '/app.js', '/scene.js', '/firmware.js',
  '/learn.css', '/learn.js', '/sensors.js', '/sensors.css',
  '/vendor/Pretendard.woff2', '/vendor/three.min.js', '/vendor/hand_landmarker.task',
  '/vendor/vision_bundle.mjs', '/vendor/vision_wasm_internal.js',
  '/vendor/vision_wasm_internal.wasm', '/vendor/vision_wasm_nosimd_internal.js',
  '/vendor/vision_wasm_nosimd_internal.wasm'
]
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
      if (name.startsWith('binlab-static-') && name !== cacheName) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || !assets.includes(url.pathname)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const key = url.pathname === '/index.html' ? '/' : url.pathname
    if (key.startsWith('/vendor/')) {
      const local = await cache.match(key)
      if (local) return local
    }
    let response
    try {
      response = await fetch(request, {signal: AbortSignal.timeout(2500)})
    } catch {}
    if (response?.ok) {
      try { await cache.put(key, response.clone()) } catch {}
      return response
    }
    return await cache.match(key) || response || Response.error()
  })())
})
