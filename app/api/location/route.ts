import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { latitude, longitude } = await request.json()
    
    // In a real application, you would use a geocoding service like Google Maps API
    // For demo purposes, we'll return mock location data
    const mockLocations = [
      { lat: 28.6139, lng: 77.2090, address: "Connaught Place, New Delhi, Delhi, India" },
      { lat: 19.0760, lng: 72.8777, address: "Mumbai, Maharashtra, India" },
      { lat: 12.9716, lng: 77.5946, address: "Bangalore, Karnataka, India" },
      { lat: 22.5726, lng: 88.3639, address: "Kolkata, West Bengal, India" },
    ]
    
    // Find closest location (simplified)
    const closest = mockLocations.reduce((prev, curr) => {
      const prevDistance = Math.abs(prev.lat - latitude) + Math.abs(prev.lng - longitude)
      const currDistance = Math.abs(curr.lat - latitude) + Math.abs(curr.lng - longitude)
      return currDistance < prevDistance ? curr : prev
    })
    
    return NextResponse.json({
      success: true,
      address: closest.address,
      coordinates: { latitude, longitude }
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to get location' },
      { status: 500 }
    )
  }
}
