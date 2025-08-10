"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Search, Star, Clock, MapPin } from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'

const restaurants = [
  {
    id: 1,
    name: "Mario's Italian Kitchen",
    image: "/italian-restaurant-exterior.png",
    rating: 4.8,
    deliveryTime: "25-35 min",
    cuisine: "Italian",
    deliveryFee: 29.99,
    minOrder: 150,
    distance: "1.2 km"
  },
  {
    id: 2,
    name: "Dragon Palace",
    image: "/bustling-chinese-restaurant.png",
    rating: 4.6,
    deliveryTime: "30-40 min",
    cuisine: "Chinese",
    deliveryFee: 39.99,
    minOrder: 200,
    distance: "2.1 km"
  },
  {
    id: 3,
    name: "Burger Junction",
    image: "/burger-restaurant.png",
    rating: 4.7,
    deliveryTime: "20-30 min",
    cuisine: "American",
    deliveryFee: 24.99,
    minOrder: 120,
    distance: "0.8 km"
  },
  {
    id: 4,
    name: "Sushi Zen",
    image: "/bustling-sushi-restaurant.png",
    rating: 4.9,
    deliveryTime: "35-45 min",
    cuisine: "Japanese",
    deliveryFee: 49.99,
    minOrder: 250,
    distance: "3.2 km"
  },
  {
    id: 5,
    name: "Taco Fiesta",
    image: "/vibrant-mexican-restaurant.png",
    rating: 4.5,
    deliveryTime: "20-30 min",
    cuisine: "Mexican",
    deliveryFee: 29.99,
    minOrder: 150,
    distance: "1.5 km"
  },
  {
    id: 6,
    name: "Curry House",
    image: "/indian-restaurant-exterior.png",
    rating: 4.6,
    deliveryTime: "30-40 min",
    cuisine: "Indian",
    deliveryFee: 34.99,
    minOrder: 180,
    distance: "2.8 km"
  }
]

const cuisineFilters = ["All", "Italian", "Chinese", "American", "Japanese", "Mexican", "Indian"]

export default function RestaurantsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('All')

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine
    return matchesSearch && matchesCuisine
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Restaurants Near You</h1>
          
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search restaurants or cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Cuisine Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {cuisineFilters.map((cuisine) => (
              <Button
                key={cuisine}
                variant={selectedCuisine === cuisine ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCuisine(cuisine)}
              >
                {cuisine}
              </Button>
            ))}
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <Card key={restaurant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={restaurant.image || "/placeholder.svg"}
                  alt={restaurant.name}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-2 left-2 bg-white text-gray-900">
                  {restaurant.cuisine}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {restaurant.name}
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-sm">{restaurant.rating}</span>
                  </div>
                </CardTitle>
                <CardDescription>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {restaurant.deliveryTime}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {restaurant.distance}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span>Delivery: ₹{restaurant.deliveryFee}</span>
                    <span>Min: ₹{restaurant.minOrder}</span>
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

        {filteredRestaurants.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No restaurants found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
