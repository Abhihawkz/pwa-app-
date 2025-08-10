"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { User, MapPin, Phone, Mail, Plus, Edit, Trash2, Home, Building, Navigation } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { useAuth } from '@/components/auth/auth-provider'
import { useToast } from '@/hooks/use-toast'

interface Address {
  id: string
  type: 'home' | 'work' | 'other'
  name: string
  address: string
  landmark?: string
  phone: string
  isDefault: boolean
}

export default function ProfilePage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    dateOfBirth: '',
    gender: ''
  })
  const [addressForm, setAddressForm] = useState({
    type: 'home' as 'home' | 'work' | 'other',
    name: '',
    address: '',
    landmark: '',
    phone: '',
    isDefault: false
  })
  const [currentLocation, setCurrentLocation] = useState<string>('')

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }

    // Load saved addresses
    const savedAddresses = JSON.parse(localStorage.getItem(`addresses_${user.id}`) || '[]')
    setAddresses(savedAddresses)

    // Load saved profile data
    const savedProfile = JSON.parse(localStorage.getItem(`profile_${user.id}`) || '{}')
    setProfileData(prev => ({ ...prev, ...savedProfile }))
  }, [user, router])

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    localStorage.setItem(`profile_${user.id}`, JSON.stringify(profileData))
    toast({
      title: "Profile updated",
      description: "Your profile information has been saved successfully.",
    })
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    const newAddress: Address = {
      id: editingAddress?.id || Date.now().toString(),
      ...addressForm
    }

    let updatedAddresses
    if (editingAddress) {
      updatedAddresses = addresses.map(addr => 
        addr.id === editingAddress.id ? newAddress : addr
      )
    } else {
      updatedAddresses = [...addresses, newAddress]
    }

    // If this is set as default, remove default from others
    if (newAddress.isDefault) {
      updatedAddresses = updatedAddresses.map(addr => 
        addr.id === newAddress.id ? addr : { ...addr, isDefault: false }
      )
    }

    setAddresses(updatedAddresses)
    localStorage.setItem(`addresses_${user.id}`, JSON.stringify(updatedAddresses))

    toast({
      title: editingAddress ? "Address updated" : "Address added",
      description: "Your delivery address has been saved successfully.",
    })

    setIsAddressDialogOpen(false)
    setEditingAddress(null)
    setAddressForm({
      type: 'home',
      name: '',
      address: '',
      landmark: '',
      phone: '',
      isDefault: false
    })
  }

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address)
    setAddressForm({
      type: address.type,
      name: address.name,
      address: address.address,
      landmark: address.landmark || '',
      phone: address.phone,
      isDefault: address.isDefault
    })
    setIsAddressDialogOpen(true)
  }

  const handleDeleteAddress = (id: string) => {
    const updatedAddresses = addresses.filter(addr => addr.id !== id)
    setAddresses(updatedAddresses)
    localStorage.setItem(`addresses_${user?.id}`, JSON.stringify(updatedAddresses))
    
    toast({
      title: "Address deleted",
      description: "The delivery address has been removed.",
    })
  }

  const handleSetDefault = (id: string) => {
    const updatedAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }))
    setAddresses(updatedAddresses)
    localStorage.setItem(`addresses_${user?.id}`, JSON.stringify(updatedAddresses))
    
    toast({
      title: "Default address updated",
      description: "This address is now your default delivery location.",
    })
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          // Simulate reverse geocoding
          const locationString = `Current Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`
          setCurrentLocation(locationString)
          setAddressForm(prev => ({ ...prev, address: locationString }))
          
          toast({
            title: "Location detected",
            description: "Your current location has been added to the address field.",
          })
        },
        (error) => {
          toast({
            title: "Location error",
            description: "Unable to detect your current location. Please enter manually.",
            variant: "destructive",
          })
        }
      )
    }
  }

  const getAddressIcon = (type: string) => {
    switch (type) {
      case 'home': return <Home className="h-4 w-4" />
      case 'work': return <Building className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">My Profile</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Personal Information</span>
                  </CardTitle>
                  <CardDescription>
                    Update your personal details and contact information
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={profileData.name}
                          onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={profileData.dateOfBirth}
                          onChange={(e) => setProfileData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <select
                        id="gender"
                        value={profileData.gender}
                        onChange={(e) => setProfileData(prev => ({ ...prev, gender: e.target.value }))}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">Prefer not to say</option>
                      </select>
                    </div>
                    
                    <Button type="submit" className="w-full">
                      Update Profile
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Delivery Addresses */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5" />
                        <span>Delivery Addresses</span>
                      </CardTitle>
                      <CardDescription>
                        Manage your delivery addresses for faster checkout
                      </CardDescription>
                    </div>
                    <Dialog open={isAddressDialogOpen} onOpenChange={setIsAddressDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Address
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>
                            {editingAddress ? 'Edit Address' : 'Add New Address'}
                          </DialogTitle>
                          <DialogDescription>
                            {editingAddress ? 'Update your delivery address' : 'Add a new delivery address for faster checkout'}
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleAddressSubmit} className="space-y-4">
                          <div>
                            <Label htmlFor="addressType">Address Type</Label>
                            <select
                              id="addressType"
                              value={addressForm.type}
                              onChange={(e) => setAddressForm(prev => ({ ...prev, type: e.target.value as 'home' | 'work' | 'other' }))}
                              className="w-full p-2 border border-gray-300 rounded-md"
                            >
                              <option value="home">Home</option>
                              <option value="work">Work</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                          
                          <div>
                            <Label htmlFor="addressName">Address Name</Label>
                            <Input
                              id="addressName"
                              value={addressForm.name}
                              onChange={(e) => setAddressForm(prev => ({ ...prev, name: e.target.value }))}
                              placeholder="e.g., Home, Office, etc."
                              required
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="fullAddress">Full Address</Label>
                            <div className="flex space-x-2">
                              <Textarea
                                id="fullAddress"
                                value={addressForm.address}
                                onChange={(e) => setAddressForm(prev => ({ ...prev, address: e.target.value }))}
                                placeholder="Enter complete address"
                                required
                                className="flex-1"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                onClick={getCurrentLocation}
                                className="px-3"
                              >
                                <Navigation className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <div>
                            <Label htmlFor="landmark">Landmark (Optional)</Label>
                            <Input
                              id="landmark"
                              value={addressForm.landmark}
                              onChange={(e) => setAddressForm(prev => ({ ...prev, landmark: e.target.value }))}
                              placeholder="e.g., Near Metro Station"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor="addressPhone">Phone Number</Label>
                            <Input
                              id="addressPhone"
                              type="tel"
                              value={addressForm.phone}
                              onChange={(e) => setAddressForm(prev => ({ ...prev, phone: e.target.value }))}
                              placeholder="+91 XXXXX XXXXX"
                              required
                            />
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="isDefault"
                              checked={addressForm.isDefault}
                              onChange={(e) => setAddressForm(prev => ({ ...prev, isDefault: e.target.checked }))}
                              className="rounded"
                            />
                            <Label htmlFor="isDefault">Set as default address</Label>
                          </div>
                          
                          <div className="flex justify-end space-x-2">
                            <Button type="button" variant="outline" onClick={() => setIsAddressDialogOpen(false)}>
                              Cancel
                            </Button>
                            <Button type="submit">
                              {editingAddress ? 'Update' : 'Add'} Address
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  {addresses.length === 0 ? (
                    <div className="text-center py-8">
                      <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 mb-4">No delivery addresses added yet</p>
                      <Button onClick={() => setIsAddressDialogOpen(true)}>
                        Add Your First Address
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {addresses.map((address) => (
                        <Card key={address.id} className={`border-l-4 ${address.isDefault ? 'border-l-orange-500' : 'border-l-gray-300'}`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  {getAddressIcon(address.type)}
                                  <h3 className="font-semibold">{address.name}</h3>
                                  {address.isDefault && (
                                    <Badge className="bg-orange-500 text-white">Default</Badge>
                                  )}
                                </div>
                                <p className="text-gray-600 mb-1">{address.address}</p>
                                {address.landmark && (
                                  <p className="text-sm text-gray-500 mb-1">Near {address.landmark}</p>
                                )}
                                <div className="flex items-center space-x-2 text-sm text-gray-500">
                                  <Phone className="h-3 w-3" />
                                  <span>{address.phone}</span>
                                </div>
                              </div>
                              <div className="flex flex-col space-y-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleEditAddress(address)}
                                >
                                  <Edit className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                {!address.isDefault && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleSetDefault(address.id)}
                                  >
                                    Set Default
                                  </Button>
                                )}
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDeleteAddress(address.id)}
                                >
                                  <Trash2 className="h-3 w-3 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Profile Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <User className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.role}</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Orders</span>
                      <span className="font-medium">0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Spent</span>
                      <span className="font-medium">₹0.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Saved Addresses</span>
                      <span className="font-medium">{addresses.length}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Quick Actions</p>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Mail className="h-4 w-4 mr-2" />
                        Contact Support
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <MapPin className="h-4 w-4 mr-2" />
                        Track Order
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
