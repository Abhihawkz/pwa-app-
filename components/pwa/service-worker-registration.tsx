'use client'

import { useEffect } from 'react'

export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      const registerSW = async () => {
        try {
          console.log('Registering service worker...')
          const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/',
          })
          
          console.log('Service Worker registered successfully:', registration)
          
          // Handle updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  console.log('New service worker installed, page refresh recommended')
                }
              })
            }
          })
          
          // Request notification permission
          if ('Notification' in window && 'PushManager' in window) {
            const permission = await Notification.requestPermission()
            console.log('Notification permission:', permission)
          }
          
          // Register for background sync if supported
          if ('sync' in window.ServiceWorkerRegistration.prototype) {
            try {
              await registration.sync.register('background-sync-orders')
              console.log('Background sync registered')
            } catch (error) {
              console.log('Background sync registration failed:', error)
            }
          }
          
        } catch (error) {
          console.error('Service Worker registration failed:', error)
        }
      }
      
      // Register on load
      if (document.readyState === 'loading') {
        window.addEventListener('load', registerSW)
      } else {
        registerSW()
      }
      
      return () => {
        window.removeEventListener('load', registerSW)
      }
    }
  }, [])

  return null
}
