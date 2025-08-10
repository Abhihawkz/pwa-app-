"use client"

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Clock, MapPin, Phone, Package, Truck, CheckCircle } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { useToast } from '@/hooks/use-toast'

interface Order {
  id: string
  items: any[]
  total: number
  status: string
  deliveryAddress: string
  phoneNumber: string
  createdAt: string
}

const orderStatuses = [
  { key: 'Order Placed', label: 'Order Placed', icon: Package },
  { key: 'Order Confirmed', label: 'Order Confirmed', icon: CheckCircle },
  { key: 'Being Prepared', label: 'Being Prepared', icon: Clock },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: Truck },
  { key: 'Delivered', label: 'Delivered', icon: CheckCircle }
]

const statusColors = {
  'Order Placed': 'bg-blue-500',
  'Order Confirmed': 'bg-yellow-500',
  'Being Prepared': 'bg-orange-500',
  'Out for Delivery': 'bg-purple-500',
  'Delivered': 'bg-green-500'
}

export default function OrderTrackingPage() {
  const params = useParams()
  const orderId = params.id as string
  const [order, setOrder] = useState<Order | null>(null)
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0)
  const { toast } = useToast()

  useEffect(() => {
    // Load order from localStorage
    const userOrders = JSON.parse(localStorage.getItem('user_orders') || '[]')
    const foundOrder = userOrders.find((o: Order) => o.id === orderId)
    
    if (foundOrder) {
      setOrder(foundOrder)
      const statusIndex = orderStatuses.findIndex(s => s.key === foundOrder.status)
      setCurrentStatusIndex(statusIndex >= 0 ? statusIndex : 0)
    }
  }, [orderId])

  useEffect(() => {
    // Simulate order status updates
    if (!order) return

    const interval = setInterval(() => {
      if (currentStatusIndex < orderStatuses.length - 1) {
        const nextStatusIndex = currentStatusIndex + 1
        const nextStatus = orderStatuses[nextStatusIndex]
        
        setCurrentStatusIndex(nextStatusIndex)
        
        // Update order in localStorage
        const userOrders = JSON.parse(localStorage.getItem('user_orders') || '[]')
        const updatedOrders = userOrders.map((o: Order) => 
          o.id === orderId ? { ...o, status: nextStatus.key } : o
        )
        localStorage.setItem('user_orders', JSON.stringify(updatedOrders))
        setOrder(prev => prev ? { ...prev, status: nextStatus.key } : null)

        // Show notification
        toast({
          title: "Order Status Updated",
          description: `Your order is now ${nextStatus.label}`,
        })

        // Send push notification if supported
        if ('serviceWorker' in navigator && 'PushManager' in window) {
          navigator.serviceWorker.ready.then(registration => {
            registration.showNotification('Order Update', {
              body: `Your order is now ${nextStatus.label}`,
              icon: '/icon-192x192.png',
              badge: '/icon-192x192.png',
              tag: 'order-update'
            })
          })
        }
      }
    }, 30000) // Update every 30 seconds for demo

    return () => clearInterval(interval)
  }, [order, currentStatusIndex, orderId, toast])

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-500">Order not found.</p>
        </div>
      </div>
    )
  }

  const progress = ((currentStatusIndex + 1) / orderStatuses.length) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Order #{order.id}</span>
                <Badge className={`${statusColors[order.status as keyof typeof statusColors]} text-white`}>
                  {order.status}
                </Badge>
              </CardTitle>
              <CardDescription>
                Placed on {new Date(order.createdAt).toLocaleDateString()} at{' '}
                {new Date(order.createdAt).toLocaleTimeString()}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{order.deliveryAddress}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{order.phoneNumber}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Progress */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Order Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <Progress value={progress} className="w-full" />
                
                <div className="space-y-4">
                  {orderStatuses.map((status, index) => {
                    const Icon = status.icon
                    const isCompleted = index <= currentStatusIndex
                    const isCurrent = index === currentStatusIndex
                    
                    return (
                      <div
                        key={status.key}
                        className={`flex items-center space-x-3 p-3 rounded-lg ${
                          isCurrent ? 'bg-orange-50 border border-orange-200' : 
                          isCompleted ? 'bg-green-50' : 'bg-gray-50'
                        }`}
                      >
                        <div className={`p-2 rounded-full ${
                          isCurrent ? 'bg-orange-500 text-white' :
                          isCompleted ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${
                            isCurrent ? 'text-orange-700' :
                            isCompleted ? 'text-green-700' : 'text-gray-500'
                          }`}>
                            {status.label}
                          </p>
                          {isCurrent && (
                            <p className="text-sm text-orange-600">In progress...</p>
                          )}
                          {isCompleted && index < currentStatusIndex && (
                            <p className="text-sm text-green-600">Completed</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      {item.image && (
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      )}
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.restaurantName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{item.quantity}x ₹{item.price.toFixed(2)}</p>
                      <p className="text-sm text-gray-600">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
                
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₹{order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
