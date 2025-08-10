"use client"

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, MapPin, Clock, Star, ShoppingCart, Download, Navigation } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/components/auth/auth-provider'
import { useCart } from '@/components/cart/cart-provider'
import { PWAInstallPrompt } from '@/components/pwa/pwa-install-prompt'
import { Header } from '@/components/layout/header'
import { LocationBanner } from '@/components/location/location-banner'

const featuredRestaurants = [
  {
    id: 1,
    name: "Mario's Italian Kitchen",
    image: "/italian-restaurant-exterior.png",
    rating: 4.8,
    deliveryTime: "25-35 min",
    cuisine: "Italian",
    featured: true
  },
  {
    id: 2,
    name: "Dragon Palace",
    image: "/bustling-chinese-restaurant.png",
    rating: 4.6,
    deliveryTime: "30-40 min",
    cuisine: "Chinese",
    featured: true
  },
  {
    id: 3,
    name: "Burger Junction",
    image: "/burger-restaurant.png",
    rating: 4.7,
    deliveryTime: "20-30 min",
    cuisine: "American",
    featured: true
  }
]

export default function HomePage() {
  const { user } = useAuth()
  const { items } = useCart()
  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState<string>('')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <PWAInstallPrompt />
      
      {/* Location Banner */}
      <LocationBanner onLocationChange={(location) => setLocation(location)} />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Delicious Food, Delivered Fast
            </h1>
            <p className="text-xl mb-8">
              Order from your favorite restaurants and get it delivered in minutes
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search restaurants or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-gray-900"
              />
            </div>
            
            <div className="mt-8">
              <Link href="/restaurants">
                <Button size="lg" variant="secondary" className="text-orange-600">
                  Browse Restaurants
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Restaurants</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-48 object-cover"
                  />
                  {restaurant.featured && (
                    <Badge className="absolute top-2 left-2 bg-orange-500">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {restaurant.name}
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 text-sm">{restaurant.rating}</span>
                    </div>
                  </CardTitle>
                  <CardDescription className="flex items-center justify-between">
                    <span>{restaurant.cuisine}</span>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {restaurant.deliveryTime}
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/restaurants/${restaurant.id}`}>
                    <Button className="w-full">View Menu</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose FoodieExpress?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Get your food delivered in 30 minutes or less</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Tracking</h3>
              <p className="text-gray-600">Track your order from kitchen to your doorstep</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Food</h3>
              <p className="text-gray-600">Only the best restaurants and highest quality ingredients</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
