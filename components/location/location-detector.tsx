"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Navigation, Loader2 } from 'lucide-react'

interface LocationDetectorProps {
  onLocationDetected: (location: string) => void
  className?: string
}

export function LocationDetector({ onLocationDetected, className }: LocationDetectorProps) {
  const [isDetecting, setIsDetecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser')
      return
    }

    setIsDetecting(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          
          // Call our API to get address from coordinates
          const response = await fetch('/api/location', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ latitude, longitude }),
          })
          
          const data = await response.json()
          
          if (data.success) {
            onLocationDetected(data.address)
          } else {
            setError('Failed to get location details')
          }
        } catch (error) {
          setError('Failed to detect location')
        } finally {
          setIsDetecting(false)
        }
      },
      (error) => {
        let errorMessage = 'Failed to detect location'
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable'
            break
          case error.TIMEOUT:
            errorMessage = 'Location request timed out'
            break
        }
        setError(errorMessage)
        setIsDetecting(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    )
  }

  return (
    <div className={className}>
      <Button
        onClick={detectLocation}
        disabled={isDetecting}
        variant="outline"
        size="sm"
        className="flex items-center space-x-2"
      >
        {isDetecting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Navigation className="h-4 w-4" />
        )}
        <span>{isDetecting ? 'Detecting...' : 'Detect Location'}</span>
      </Button>
      
      {error && (
        <Card className="mt-2">
          <CardContent className="p-2">
            <p className="text-sm text-red-600 flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {error}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
