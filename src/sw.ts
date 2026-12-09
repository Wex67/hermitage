import { clientsClaim } from 'workbox-core'
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'
import { createPartialResponse } from 'workbox-range-requests'
import { mediaCache } from './services/cacheName'

declare const self: ServiceWorkerGlobalScope

clientsClaim()
cleanupOutdatedCaches()
precacheAndRoute(self.__WB_MANIFEST)
registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html')))

const mediaPrefix = new URL('assets/collection/', self.registration.scope)
registerRoute(({ url }) => url.origin === mediaPrefix.origin && url.pathname.startsWith(mediaPrefix.pathname),
  async ({ request }) => {
    const cache = await caches.open(mediaCache)
    const saved = await cache.match(request, { ignoreVary: true })
    if (!saved) return fetch(request)
    return request.headers.has('range') ? createPartialResponse(request, saved) : saved
  })

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting())
})
