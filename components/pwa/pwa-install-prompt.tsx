"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Download, X, Smartphone, Zap, Wifi } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    // Check if app is already installed
    const checkInstalled = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
      const isInStandaloneMode = (window.navigator as any).standalone === true
      
      return isStandalone || (isIOS && isInStandaloneMode)
    }

    if (checkInstalled()) {
      setIsInstalled(true)
      return
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      console.log('beforeinstallprompt event fired')
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault()
      // Save the event so it can be triggered later
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      
      // Check if user has dismissed the prompt recently
      const dismissed = localStorage.getItem('pwa-install-dismissed')
      if (dismissed) {
        const dismissedTime = new Date(dismissed).getTime()
        const now = new Date().getTime()
        const daysSinceDismissed = (now - dismissedTime) / (1000 * 60 * 60 * 24)
        
        // Show again after 3 days instead of 7
        if (daysSinceDismissed < 3) {
          return
        }
      }
      
      // Show prompt after a delay to not be intrusive
      setTimeout(() => {
        setShowPrompt(true)
      }, 5000) // Show after 5 seconds
    }

    // Listen for the beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
      console.log('PWA was installed')
      setIsInstalled(true)
      setShowPrompt(false)
      setDeferredPrompt(null)
      localStorage.removeItem('pwa-install-dismissed')
    })

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) {
      console.log('No deferred prompt available')
      return
    }

    try {
      // Show the install prompt
      await deferredPrompt.prompt()
      
      // Wait for the user to respond to the prompt
      const { outcome } = await deferredPrompt.userChoice
      console.log(`User response to the install prompt: ${outcome}`)
      
      if (outcome === 'accepted') {
        console.log('User accepted the install prompt')
      } else {
        console.log('User dismissed the install prompt')
      }
      
      // Clear the deferred prompt
      setDeferredPrompt(null)
      setShowPrompt(false)
    } catch (error) {
      console.error('Error during install prompt:', error)
    }
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    setDeferredPrompt(null)
    localStorage.setItem('pwa-install-dismissed', new Date().toISOString())
  }

  // Don't show if already installed or no prompt available
  if (isInstalled || !showPrompt || !deferredPrompt) {
    return null
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={handleDismiss} />
      
      {/* Install Prompt Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center">
              <Smartphone className="h-8 w-8 text-orange-600" />
            </div>
            <CardTitle className="text-xl">Install FoodieExpress App</CardTitle>
            <CardDescription>
              Get the full app experience with offline access and push notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Features */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 p-1 rounded-full">
                  <Zap className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm">Faster loading and better performance</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-1 rounded-full">
                  <Wifi className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-sm">Works offline - browse menus anytime</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-1 rounded-full">
                  <Download className="h-4 w-4 text-purple-600" />
                </div>
                <span className="text-sm">Get notified about order updates</span>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <Button variant="outline" onClick={handleDismiss} className="flex-1">
                Maybe Later
              </Button>
              <Button onClick={handleInstall} className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Install App
              </Button>
            </div>
            
            <p className="text-xs text-gray-500 text-center">
              Free to install • No app store required
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
