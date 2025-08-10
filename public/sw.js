const CACHE_NAME = 'foodie-express-v3'
const urlsToCache = [
  '/',
  '/restaurants',
  '/orders',
  '/cart',
  '/profile',
  '/login',
  '/register',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png'
]

// Install event - cache resources
self.addEventListener('install', (event) => {
  console.log('[SW] Installing...')
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Caching app shell')
        return cache.addAll(urlsToCache)
      })
      .then(() => {
        console.log('[SW] Skip waiting')
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error('[SW] Install failed:', error)
      })
  )
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating...')
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME) {
              console.log('[SW] Deleting old cache:', cacheName)
              return caches.delete(cacheName)
            }
          })
        )
      })
      .then(() => {
        console.log('[SW] Claiming clients')
        return self.clients.claim()
      })
      .catch((error) => {
        console.error('[SW] Activation failed:', error)
      })
  )
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return
  }
  
  // Skip chrome-extension and other non-http requests
  if (!event.request.url.startsWith('http')) {
    return
  }

  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          console.log('[SW] Serving from cache:', event.request.url)
          return cachedResponse
        }

        console.log('[SW] Fetching from network:', event.request.url)
        return fetch(event.request)
          .then((response) => {
            // Don't cache non-successful responses
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response
            }

            // Clone the response
            const responseToCache = response.clone()

            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache)
              })

            return response
          })
          .catch((error) => {
            console.error('[SW] Fetch failed:', error)
            
            // Return offline page for navigation requests
            if (event.request.mode === 'navigate') {
              return caches.match('/') || new Response('Offline', {
                status: 200,
                headers: { 'Content-Type': 'text/html' }
              })
            }
            
            throw error
          })
      })
  )
})

// Background sync for offline orders
self.addEventListener('sync', (event) => {
  console.log('[SW] Background sync:', event.tag)
  if (event.tag === 'background-sync-orders') {
    event.waitUntil(syncOfflineOrders())
  }
})

async function syncOfflineOrders() {
  try {
    console.log('[SW] Syncing offline orders...')
    const offlineOrders = JSON.parse(localStorage.getItem('offline_orders') || '[]')
    
    if (offlineOrders.length === 0) {
      console.log('[SW] No offline orders to sync')
      return
    }
    
    for (const order of offlineOrders) {
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(order)
        })
        
        if (response.ok) {
          // Remove synced order from offline storage
          const remainingOrders = offlineOrders.filter(o => o.id !== order.id)
          localStorage.setItem('offline_orders', JSON.stringify(remainingOrders))
          
          // Show success notification
          await self.registration.showNotification('Order Synced! 🎉', {
            body: `Order #${order.id} synced successfully. Total: ₹${order.total}`,
            icon: '/icon-192x192.png',
            badge: '/icon-192x192.png',
            tag: 'order-sync',
            data: { orderId: order.id }
          })
        }
      } catch (error) {
        console.error('[SW] Failed to sync order:', error)
      }
    }
  } catch (error) {
    console.error('[SW] Background sync failed:', error)
  }
}

// Push notification handler
self.addEventListener('push', (event) => {
  console.log('[SW] Push notification received')
  
  let notificationData = {
    title: 'FoodieExpress',
    body: 'You have a new notification',
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png',
    tag: 'general'
  }
  
  if (event.data) {
    try {
      const data = event.data.json()
      notificationData = { ...notificationData, ...data }
    } catch (error) {
      console.error('[SW] Error parsing push data:', error)
      notificationData.body = event.data.text()
    }
  }

  event.waitUntil(
    self.registration.showNotification(notificationData.title, notificationData)
  )
})

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] Notification clicked:', event.action)
  event.notification.close()

  let url = '/'
  
  if (event.notification.data && event.notification.data.orderId) {
    url = `/orders/${event.notification.data.orderId}`
  } else if (event.notification.tag === 'order-update') {
    url = '/orders'
  }

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Focus existing window if available
        for (const client of clientList) {
          if (client.url.includes(url) && 'focus' in client) {
            return client.focus()
          }
        }
        
        // Open new window
        if (clients.openWindow) {
          return clients.openWindow(url)
        }
      })
  )
})

// Handle app installation
self.addEventListener('appinstalled', (event) => {
  console.log('[SW] App installed successfully')
  
  self.registration.showNotification('Welcome to FoodieExpress! 🍕', {
    body: 'App installed successfully. Start ordering delicious food now!',
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png',
    tag: 'app-installed'
  })
})

// Message handler for communication with main thread
self.addEventListener('message', (event) => {
  console.log('[SW] Message received:', event.data)
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})
