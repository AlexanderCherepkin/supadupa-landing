const CACHE_NAME = 'supadupa-v2'
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.svg',
  '/icon-192.png',
  '/icon-512.png',
]

// Precache shell on install.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('SW precache failed:', err)
      }),
  )
})

// Clean up old caches on activate.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

// Network-first for navigation and same-origin static assets so updates show immediately.
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Only handle GET requests.
  if (request.method !== 'GET') return

  // Skip cross-origin requests (e.g. fonts, analytics, API).
  if (url.origin !== self.location.origin) return

  // Skip API calls so they always go to the network.
  if (url.pathname.startsWith('/api/')) return

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        const networkResponse = await fetch(request)
        if (networkResponse && networkResponse.status === 200) {
          cache.put(request, networkResponse.clone())
        }
        return networkResponse
      } catch {
        const cached = await cache.match(request)
        return cached || new Response('Offline', { status: 503, statusText: 'Service Unavailable' })
      }
    }),
  )
})
