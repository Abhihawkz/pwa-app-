"use client"

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, Clock, MapPin, Plus, Minus } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { useCart } from '@/components/cart/cart-provider'
import { useToast } from '@/hooks/use-toast'

const restaurantData = {
  1: {
    name: "Mario's Italian Kitchen",
    image: "/italian-restaurant-interior.png",
    rating: 4.8,
    deliveryTime: "25-35 min",
    cuisine: "Italian",
    deliveryFee: 2.99,
    minOrder: 15,
    distance: "1.2 km",
    description: "Authentic Italian cuisine with fresh ingredients and traditional recipes.",
    menu: [
      {
        category: "Appetizers",
        items: [
          { id: "1-1", name: "Bruschetta", description: "Toasted bread with tomatoes, basil, and garlic", price: 89.99, image: "/classic-bruschetta.png" },
          { id: "1-2", name: "Antipasto Platter", description: "Selection of cured meats, cheeses, and olives", price: 149.99, image: "/antipasto-platter.png" }
        ]
      },
      {
        category: "Pasta",
        items: [
          { id: "1-3", name: "Spaghetti Carbonara", description: "Classic pasta with eggs, cheese, and pancetta", price: 169.99, image: "/classic-carbonara.png" },
          { id: "1-4", name: "Fettuccine Alfredo", description: "Creamy pasta with parmesan cheese", price: 159.99, image: "/creamy-alfredo.png" },
          { id: "1-5", name: "Lasagna", description: "Layered pasta with meat sauce and cheese", price: 189.99, image: "/classic-lasagna.png" }
        ]
      },
      {
        category: "Pizza",
        items: [
          { id: "1-6", name: "Margherita Pizza", description: "Tomato sauce, mozzarella, and fresh basil", price: 149.99, image: "/margherita-pizza.png" },
          { id: "1-7", name: "Pepperoni Pizza", description: "Classic pepperoni with mozzarella cheese", price: 169.99, image: "/pepperoni-pizza.png" }
        ]
      }
    ]
  },
  2: {
    name: "Dragon Palace",
    image: "/bustling-chinese-restaurant.png",
    rating: 4.6,
    deliveryTime: "30-40 min",
    cuisine: "Chinese",
    deliveryFee: 39.99,
    minOrder: 200,
    distance: "2.1 km",
    description: "Traditional Chinese food served in a modern setting.",
    menu: [
      {
        category: "Starters",
        items: [
          { id: "2-1", name: "Spring Rolls", description: "Crispy rolls with veggie filling", price: 89.99, image: "/spring-rolls.png" },
          { id: "2-2", name: "Hot & Sour Soup", description: "Spicy and tangy soup", price: 79.99, image: "/hot-sour-soup.png" }
        ]
      },
      {
        category: "Main Course",
        items: [
          { id: "2-3", name: "Kung Pao Chicken", description: "Spicy stir-fried chicken", price: 209.99, image: "/kung-pao-chicken.png" }
        ]
      }
    ]
  },
  3: {
    name: "Burger Junction",
    image: "/burger-restaurant.png",
    rating: 4.7,
    deliveryTime: "20-30 min",
    cuisine: "American",
    deliveryFee: 24.99,
    minOrder: 120,
    distance: "0.8 km",
    description: "Juicy burgers, crispy fries, and more fast food favorites.",
    menu: [
      {
        category: "Burgers",
        items: [
          { id: "3-1", name: "Classic Cheeseburger", description: "Beef patty with cheese and veggies", price: 149.99, image: "/cheeseburger.png" },
          { id: "3-2", name: "Veggie Burger", description: "Grilled vegetable patty", price: 129.99, image: "/veggie-burger.png" }
        ]
      },
      {
        category: "Sides",
        items: [
          { id: "3-3", name: "French Fries", description: "Golden crispy fries", price: 69.99, image: "/fries.png" }
        ]
      }
    ]
  },
  4: {
    name: "Sushi Zen",
    image: "/bustling-sushi-restaurant.png",
    rating: 4.9,
    deliveryTime: "35-45 min",
    cuisine: "Japanese",
    deliveryFee: 49.99,
    minOrder: 250,
    distance: "3.2 km",
    description: "Fresh sushi and Japanese delicacies made by top chefs.",
    menu: [
      {
        category: "Sushi Rolls",
        items: [
          { id: "4-1", name: "California Roll", description: "Crab, avocado, and cucumber", price: 219.99, image: "/california-roll.png" },
          { id: "4-2", name: "Spicy Tuna Roll", description: "Tuna with spicy mayo", price: 239.99, image: "/spicy-tuna-roll.png" }
        ]
      },
      {
        category: "Sides",
        items: [
          { id: "4-3", name: "Miso Soup", description: "Traditional Japanese soup", price: 59.99, image: "/miso-soup.png" }
        ]
      }
    ]
  },
  5: {
    name: "Taco Fiesta",
    image: "/vibrant-mexican-restaurant.png",
    rating: 4.5,
    deliveryTime: "20-30 min",
    cuisine: "Mexican",
    deliveryFee: 29.99,
    minOrder: 150,
    distance: "1.5 km",
    description: "Bold and flavorful tacos, burritos, and more.",
    menu: [
      {
        category: "Tacos",
        items: [
          { id: "5-1", name: "Chicken Tacos", description: "Grilled chicken in soft taco shells", price: 139.99, image: "/chicken-tacos.png" },
          { id: "5-2", name: "Beef Tacos", description: "Spiced beef with salsa", price: 149.99, image: "/beef-tacos.png" }
        ]
      },
      {
        category: "Mains",
        items: [
          { id: "5-3", name: "Burrito Bowl", description: "Bowl with rice, beans, meat, and toppings", price: 159.99, image: "/burrito-bowl.png" }
        ]
      }
    ]
  },
  6: {
    name: "Curry House",
    image: "/indian-restaurant-exterior.png",
    rating: 4.6,
    deliveryTime: "30-40 min",
    cuisine: "Indian",
    deliveryFee: 34.99,
    minOrder: 180,
    distance: "2.8 km",
    description: "Aromatic Indian curries and breads made with love.",
    menu: [
      {
        category: "Curries",
        items: [
          { id: "6-1", name: "Butter Chicken", description: "Creamy tomato gravy with chicken", price: 189.99, image: "/butter-chicken.png" },
          { id: "6-2", name: "Paneer Tikka Masala", description: "Paneer in rich spicy gravy", price: 169.99, image: "/paneer-tikka.png" }
        ]
      },
      {
        category: "Breads",
        items: [
          { id: "6-3", name: "Garlic Naan", description: "Soft naan with garlic butter", price: 49.99, image: "/garlic-naan.png" }
        ]
      }
    ]
  }
}

export default function RestaurantPage() {
  const params = useParams()
  const restaurantId = params.id as string
  const restaurant = restaurantData[restaurantId as keyof typeof restaurantData]
  const { addItem } = useCart()
  const { toast } = useToast()
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-500">Restaurant not found.</p>
        </div>
      </div>
    )
  }

  const updateQuantity = (itemId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change)
    }))
  }

  const handleAddToCart = (item: any) => {
    const quantity = quantities[item.id] || 1
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: item.id,
        name: item.name,
        price: item.price,
        restaurantId: restaurantId,
        restaurantName: restaurant.name,
        image: item.image
      })
    }
    
    toast({
      title: "Added to cart",
      description: `${quantity}x ${item.name} added to your cart`,
    })
    
    setQuantities(prev => ({ ...prev, [item.id]: 0 }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Restaurant Header */}
        <div className="mb-8">
          <div className="relative h-64 rounded-lg overflow-hidden mb-6">
            <img
              src={restaurant.image || "/placeholder.svg"}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
              <div className="p-6 text-white">
                <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    {restaurant.rating}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {restaurant.deliveryTime}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {restaurant.distance}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600">Delivery Fee</p>
                <p className="text-lg font-semibold">₹{restaurant.deliveryFee}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600">Minimum Order</p>
                <p className="text-lg font-semibold">₹{restaurant.minOrder}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-sm text-gray-600">Cuisine</p>
                <p className="text-lg font-semibold">{restaurant.cuisine}</p>
              </CardContent>
            </Card>
          </div>

          <p className="text-gray-600">{restaurant.description}</p>
        </div>

        {/* Menu */}
        <div className="space-y-8">
          {restaurant.menu.map((category) => (
            <div key={category.category}>
              <h2 className="text-2xl font-bold mb-4">{category.category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <div className="flex">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-32 h-32 object-cover"
                      />
                      <div className="flex-1 p-4">
                        <CardHeader className="p-0 mb-2">
                          <CardTitle className="text-lg">{item.name}</CardTitle>
                          <CardDescription className="text-sm">
                            {item.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold text-orange-600">
                              ₹{item.price}
                            </span>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, -1)}
                                disabled={(quantities[item.id] || 0) === 0}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-8 text-center">
                                {quantities[item.id] || 0}
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateQuantity(item.id, 1)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                              <Button
                                onClick={() => handleAddToCart(item)}
                                disabled={(quantities[item.id] || 0) === 0}
                              >
                                Add to Cart
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
