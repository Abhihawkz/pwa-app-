"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MapPin, Navigation, Search, X } from 'lucide-react'
import { LocationDetector } from './location-detector'

interface LocationBannerProps {
  onLocationChange?: (location: string) => void
}

export function LocationBanner({ onLocationChange }: LocationBannerProps) {
  const [currentLocation, setCurrentLocation] = useState('Delhi, India')
  const [isLocationDialogOpen, setIsLocationDialogOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDetecting, setIsDetecting] = useState(false)

  const popularLocations = [
    'Connaught Place, Delhi',
    'Bandra West, Mumbai',
    'Koramangala, Bangalore',
    'Park Street, Kolkata',
    'Anna Nagar, Chennai',
    'Banjara Hills, Hyderabad'
  ]

  const handleLocationSelect = (location: string) => {
    setCurrentLocation(location)
    setIsLocationDialogOpen(false)
    onLocationChange?.(location)
  }

  const handleLocationDetected = (location: string) => {
    setCurrentLocation(location)
    setIsLocationDialogOpen(false)
    onLocationChange?.(location)
  }

  const filteredLocations = popularLocations.filter(location =>
    location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <div className="bg-orange-100 border-b border-orange-200 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="h-4 w-4 text-orange-600" />
              <span className="text-orange-700 font-medium">Delivering to:</span>
              <span className="text-orange-800 font-semibold">{currentLocation}</span>
            </div>
            
            <Dialog open={isLocationDialogOpen} onOpenChange={setIsLocationDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700 hover:bg-orange-200">
                  Change Location
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5" />
                    <span>Select Delivery Location</span>
                  </DialogTitle>
                  <DialogDescription>
                    Choose your location to see restaurants and delivery options near you
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  {/* Location Detector */}
                  <div className="flex justify-center">
                    <LocationDetector 
                      onLocationDetected={handleLocationDetected}
                      className="w-full"
                    />
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-white px-2 text-gray-500">Or choose from popular locations</span>
                    </div>
                  </div>
                  
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search for area, street name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  {/* Popular Locations */}
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {filteredLocations.map((location, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        className="w-full justify-start text-left h-auto p-3 hover:bg-orange-50"
                        onClick={() => handleLocationSelect(location)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="bg-orange-100 p-1 rounded-full">
                            <MapPin className="h-3 w-3 text-orange-600" />
                          </div>
                          <span className="text-sm">{location}</span>
                        </div>
                      </Button>
                    ))}
                  </div>
                  
                  {filteredLocations.length === 0 && searchQuery && (
                    <div className="text-center py-4 text-gray-500">
                      <p>No locations found for "{searchQuery}"</p>
                      <p className="text-xs mt-1">Try searching for a different area</p>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </>
  )
}
