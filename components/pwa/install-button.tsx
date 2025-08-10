"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Download, Check } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [isInstalling, setIsInstalling] = useState(false)

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
      return
    }

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    setIsInstalling(true)
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    
    if (outcome === 'accepted') {
      setIsInstalled(true)
      setDeferredPrompt(null)
    }
    setIsInstalling(false)
  }

  if (isInstalled) {
    return (
      <Button variant="outline" disabled className="text-green-600">
        <Check className="h-4 w-4 mr-2" />
        App Installed
      </Button>
    )
  }

  if (!deferredPrompt) {
    return null
  }

  return (
    <Button onClick={handleInstall} disabled={isInstalling} className="bg-orange-500 hover:bg-orange-600">
      <Download className="h-4 w-4 mr-2" />
      {isInstalling ? 'Installing...' : 'Install App'}
    </Button>
  )
}
