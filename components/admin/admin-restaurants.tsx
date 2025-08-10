"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Plus, Edit, Trash2, Star } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

const initialRestaurants = [
  {
    id: 1,
    name: "Mario's Italian Kitchen",
    image: "/italian-restaurant-exterior.png",
    rating: 4.8,
    deliveryTime: "25-35 min",
    cuisine: "Italian",
    deliveryFee: 29.99,
    minOrder: 150,
    distance: "1.2 km",
    status: "active"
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
    distance: "2.1 km",
    status: "active"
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
    distance: "0.8 km",
    status: "active"
  }
]

export function AdminRestaurants() {
  const [restaurants, setRestaurants] = useState(initialRestaurants)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRestaurant, setEditingRestaurant] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    cuisine: '',
    deliveryTime: '',
    deliveryFee: '',
    minOrder: '',
    distance: ''
  })
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (editingRestaurant) {
      // Update existing restaurant
      setRestaurants(prev => prev.map(restaurant =>
        restaurant.id === editingRestaurant.id
          ? { ...restaurant, ...formData, deliveryFee: parseFloat(formData.deliveryFee), minOrder: parseFloat(formData.minOrder) }
          : restaurant
      ))
      toast({
        title: "Restaurant updated",
        description: "Restaurant information has been updated successfully.",
      })
    } else {
      // Add new restaurant
      const newRestaurant = {
        id: Date.now(),
        ...formData,
        image: "/cozy-italian-restaurant.png",
        rating: 4.5,
        deliveryFee: parseFloat(formData.deliveryFee),
        minOrder: parseFloat(formData.minOrder),
        status: "active"
      }
      setRestaurants(prev => [...prev, newRestaurant])
      toast({
        title: "Restaurant added",
        description: "New restaurant has been added successfully.",
      })
    }
    
    setIsDialogOpen(false)
    setEditingRestaurant(null)
    setFormData({
      name: '',
      cuisine: '',
      deliveryTime: '',
      deliveryFee: '',
      minOrder: '',
      distance: ''
    })
  }

  const handleEdit = (restaurant: any) => {
    setEditingRestaurant(restaurant)
    setFormData({
      name: restaurant.name,
      cuisine: restaurant.cuisine,
      deliveryTime: restaurant.deliveryTime,
      deliveryFee: restaurant.deliveryFee.toString(),
      minOrder: restaurant.minOrder.toString(),
      distance: restaurant.distance
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: number) => {
    setRestaurants(prev => prev.filter(restaurant => restaurant.id !== id))
    toast({
      title: "Restaurant deleted",
      description: "Restaurant has been removed successfully.",
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Restaurant Management</CardTitle>
              <CardDescription>Add, edit, and manage restaurants</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Restaurant
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editingRestaurant ? 'Edit Restaurant' : 'Add New Restaurant'}
                  </DialogTitle>
                  <DialogDescription>
                    {editingRestaurant ? 'Update restaurant information' : 'Enter restaurant details to add it to the platform'}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Restaurant Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cuisine">Cuisine Type</Label>
                    <Input
                      id="cuisine"
                      value={formData.cuisine}
                      onChange={(e) => setFormData(prev => ({ ...prev, cuisine: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="deliveryTime">Delivery Time</Label>
                      <Input
                        id="deliveryTime"
                        placeholder="e.g., 25-35 min"
                        value={formData.deliveryTime}
                        onChange={(e) => setFormData(prev => ({ ...prev, deliveryTime: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="distance">Distance</Label>
                      <Input
                        id="distance"
                        placeholder="e.g., 1.2 km"
                        value={formData.distance}
                        onChange={(e) => setFormData(prev => ({ ...prev, distance: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="deliveryFee">Delivery Fee (₹)</Label>
                      <Input
                        id="deliveryFee"
                        type="number"
                        step="0.01"
                        value={formData.deliveryFee}
                        onChange={(e) => setFormData(prev => ({ ...prev, deliveryFee: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="minOrder">Minimum Order (₹)</Label>
                      <Input
                        id="minOrder"
                        type="number"
                        step="0.01"
                        value={formData.minOrder}
                        onChange={(e) => setFormData(prev => ({ ...prev, minOrder: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">
                      {editingRestaurant ? 'Update' : 'Add'} Restaurant
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant) => (
              <Card key={restaurant.id} className="overflow-hidden">
                <div className="relative">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-2 left-2 bg-white text-gray-900">
                    {restaurant.cuisine}
                  </Badge>
                  <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                    {restaurant.status}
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
                    <div className="space-y-1 text-sm">
                      <p>Delivery: {restaurant.deliveryTime}</p>
                      <p>Fee: ₹{restaurant.deliveryFee} | Min: ₹{restaurant.minOrder}</p>
                      <p>Distance: {restaurant.distance}</p>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(restaurant)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(restaurant.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
