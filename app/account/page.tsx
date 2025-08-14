"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Package,
  Heart,
  Settings,
  ShoppingCart,
  Star,
  Truck,
  CreditCard,
  MapPin,
  Bell,
  Shield,
  LogOut,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock user data
const userData = {
  name: "John Doe",
  email: "john@example.com",
  avatar: "/user-avatar.png?height=100&width=100&query=professional user avatar",
  memberSince: "January 2023",
  totalOrders: 24,
  totalSpent: 2847,
  loyaltyPoints: 1250,
}

// Mock order history
const orderHistory = [
  {
    id: "ORD-001",
    date: "2024-01-15",
    status: "Delivered",
    total: 299,
    items: [
      {
        name: "Premium Wireless Headphones",
        image: "/premium-headphones.png?height=60&width=60&query=premium wireless headphones",
        quantity: 1,
        price: 299,
      },
    ],
  },
  {
    id: "ORD-002",
    date: "2024-01-10",
    status: "In Transit",
    total: 498,
    items: [
      {
        name: "Smart Fitness Watch",
        image: "/smart-watch.png?height=60&width=60&query=smart fitness watch",
        quantity: 2,
        price: 249,
      },
    ],
  },
  {
    id: "ORD-003",
    date: "2024-01-05",
    status: "Processing",
    total: 129,
    items: [
      {
        name: "Designer Sunglasses",
        image: "/designer-sunglasses.png?height=60&width=60&query=designer sunglasses",
        quantity: 1,
        price: 129,
      },
    ],
  },
]

// Mock saved items
const savedItems = [
  {
    id: 1,
    name: "Luxury Leather Handbag",
    price: 189,
    originalPrice: 249,
    image: "/luxury-handbag.png?height=150&width=150&query=luxury leather handbag",
    inStock: true,
  },
  {
    id: 2,
    name: "Artisan Coffee Maker",
    price: 159,
    originalPrice: null,
    image: "/coffee-maker.png?height=150&width=150&query=artisan coffee maker",
    inStock: true,
  },
  {
    id: 3,
    name: "Organic Skincare Set",
    price: 89,
    originalPrice: null,
    image: "/skincare-set.png?height=150&width=150&query=organic skincare set",
    inStock: false,
  },
]

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "(555) 123-4567",
    address: "123 Main Street",
    apartment: "Apt 4B",
    city: "New York",
    state: "NY",
    zipCode: "10001",
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800"
      case "In Transit":
        return "bg-blue-100 text-blue-800"
      case "Processing":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
              VibrantShop
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Avatar>
                <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="text-center mb-6">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                  <AvatarFallback className="text-2xl">JD</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-serif font-bold">{userData.name}</h2>
                <p className="text-gray-600 font-sans">{userData.email}</p>
                <Badge className="mt-2 bg-[#0d8bf3] text-white">Member since {userData.memberSince}</Badge>
              </div>

              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === "overview" ? "bg-[#0d8bf3] text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <User className="h-5 w-5" />
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === "orders" ? "bg-[#0d8bf3] text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Package className="h-5 w-5" />
                  Order History
                </button>
                <button
                  onClick={() => setActiveTab("saved")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === "saved" ? "bg-[#0d8bf3] text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Heart className="h-5 w-5" />
                  Saved Items
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === "settings" ? "bg-[#0d8bf3] text-white" : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Settings className="h-5 w-5" />
                  Account Settings
                </button>
              </nav>

              <Separator className="my-6" />

              <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50">
                <LogOut className="h-5 w-5 mr-3" />
                Sign Out
              </Button>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-serif font-bold mb-2">Welcome back, {userData.name}!</h1>
                  <p className="text-gray-600 font-sans">Here's what's happening with your account</p>
                </div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="p-6 text-center">
                    <Package className="h-8 w-8 text-[#0d8bf3] mx-auto mb-3" />
                    <div className="text-2xl font-bold text-[#0d8bf3] mb-1">{userData.totalOrders}</div>
                    <p className="text-gray-600 font-sans">Total Orders</p>
                  </Card>
                  <Card className="p-6 text-center">
                    <CreditCard className="h-8 w-8 text-[#ff6f61] mx-auto mb-3" />
                    <div className="text-2xl font-bold text-[#ff6f61] mb-1">${userData.totalSpent}</div>
                    <p className="text-gray-600 font-sans">Total Spent</p>
                  </Card>
                  <Card className="p-6 text-center">
                    <Star className="h-8 w-8 text-[#9b59b6] mx-auto mb-3" />
                    <div className="text-2xl font-bold text-[#9b59b6] mb-1">{userData.loyaltyPoints}</div>
                    <p className="text-gray-600 font-sans">Loyalty Points</p>
                  </Card>
                </div>

                {/* Recent Orders */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-serif font-bold">Recent Orders</h2>
                    <Button variant="outline" onClick={() => setActiveTab("orders")} className="bg-transparent">
                      View All
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {orderHistory.slice(0, 2).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <Image
                            src={order.items[0].image || "/placeholder.svg"}
                            alt={order.items[0].name}
                            width={50}
                            height={50}
                            className="rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-semibold">{order.id}</p>
                            <p className="text-sm text-gray-600">{order.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                          <p className="text-lg font-bold mt-1">${order.total}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recommendations */}
                <Card className="p-6">
                  <h2 className="text-2xl font-serif font-bold mb-6">Recommended for You</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {savedItems.slice(0, 3).map((item) => (
                      <div key={item.id} className="group cursor-pointer">
                        <div className="relative overflow-hidden rounded-lg mb-3">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            width={150}
                            height={150}
                            className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h3 className="font-semibold mb-1">{item.name}</h3>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-[#0d8bf3]">${item.price}</span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">${item.originalPrice}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-serif font-bold mb-2">Order History</h1>
                  <p className="text-gray-600 font-sans">Track and manage your orders</p>
                </div>

                <div className="space-y-4">
                  {orderHistory.map((order) => (
                    <Card key={order.id} className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-serif font-bold">{order.id}</h3>
                          <p className="text-gray-600 font-sans">Placed on {order.date}</p>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                          <p className="text-xl font-bold mt-1">${order.total}</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center gap-4">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              width={60}
                              height={60}
                              className="rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold">{item.name}</h4>
                              <p className="text-gray-600">Quantity: {item.quantity}</p>
                            </div>
                            <span className="font-bold">${item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-4 mt-6">
                        <Button variant="outline" className="bg-transparent">
                          <Truck className="h-4 w-4 mr-2" />
                          Track Order
                        </Button>
                        <Button variant="outline" className="bg-transparent">
                          View Details
                        </Button>
                        {order.status === "Delivered" && (
                          <Button variant="outline" className="bg-transparent">
                            <Star className="h-4 w-4 mr-2" />
                            Write Review
                          </Button>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Saved Items Tab */}
            {activeTab === "saved" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-serif font-bold mb-2">Saved Items</h1>
                  <p className="text-gray-600 font-sans">Items you've saved for later</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedItems.map((item) => (
                    <Card key={item.id} className="group cursor-pointer hover:shadow-lg transition-shadow">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={200}
                          height={200}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-semibold">Out of Stock</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-serif font-bold mb-2">{item.name}</h3>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-xl font-bold text-[#0d8bf3]">${item.price}</span>
                          {item.originalPrice && (
                            <span className="text-lg text-gray-400 line-through">${item.originalPrice}</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="flex-1 gradient-coral-purple text-white hover:opacity-90"
                            disabled={!item.inStock}
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Add to Cart
                          </Button>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-serif font-bold mb-2">Account Settings</h1>
                  <p className="text-gray-600 font-sans">Manage your account information and preferences</p>
                </div>

                <Tabs defaultValue="profile" className="space-y-6">
                  <TabsList>
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="address">Address</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                  </TabsList>

                  <TabsContent value="profile">
                    <Card className="p-6">
                      <h2 className="text-2xl font-serif font-bold mb-6">Profile Information</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={profileData.firstName}
                            onChange={(e) => setProfileData((prev) => ({ ...prev, firstName: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={profileData.lastName}
                            onChange={(e) => setProfileData((prev) => ({ ...prev, lastName: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            value={profileData.phone}
                            onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                      </div>
                      <Button className="mt-6 gradient-coral-purple text-white hover:opacity-90">Save Changes</Button>
                    </Card>
                  </TabsContent>

                  <TabsContent value="address">
                    <Card className="p-6">
                      <h2 className="text-2xl font-serif font-bold mb-6 flex items-center">
                        <MapPin className="h-6 w-6 mr-2" />
                        Shipping Address
                      </h2>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="address">Street Address</Label>
                          <Input
                            id="address"
                            value={profileData.address}
                            onChange={(e) => setProfileData((prev) => ({ ...prev, address: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="apartment">Apartment, suite, etc.</Label>
                          <Input
                            id="apartment"
                            value={profileData.apartment}
                            onChange={(e) => setProfileData((prev) => ({ ...prev, apartment: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div className="grid md:grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                              id="city"
                              value={profileData.city}
                              onChange={(e) => setProfileData((prev) => ({ ...prev, city: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="state">State</Label>
                            <Input
                              id="state"
                              value={profileData.state}
                              onChange={(e) => setProfileData((prev) => ({ ...prev, state: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label htmlFor="zipCode">ZIP Code</Label>
                            <Input
                              id="zipCode"
                              value={profileData.zipCode}
                              onChange={(e) => setProfileData((prev) => ({ ...prev, zipCode: e.target.value }))}
                              className="mt-1"
                            />
                          </div>
                        </div>
                      </div>
                      <Button className="mt-6 gradient-coral-purple text-white hover:opacity-90">Save Address</Button>
                    </Card>
                  </TabsContent>

                  <TabsContent value="security">
                    <Card className="p-6">
                      <h2 className="text-2xl font-serif font-bold mb-6 flex items-center">
                        <Shield className="h-6 w-6 mr-2" />
                        Security Settings
                      </h2>
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-serif font-bold mb-3">Change Password</h3>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="currentPassword">Current Password</Label>
                              <Input id="currentPassword" type="password" className="mt-1" />
                            </div>
                            <div>
                              <Label htmlFor="newPassword">New Password</Label>
                              <Input id="newPassword" type="password" className="mt-1" />
                            </div>
                            <div>
                              <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                              <Input id="confirmNewPassword" type="password" className="mt-1" />
                            </div>
                          </div>
                          <Button className="mt-4 gradient-coral-purple text-white hover:opacity-90">
                            Update Password
                          </Button>
                        </div>
                        <Separator />
                        <div>
                          <h3 className="font-serif font-bold mb-3">Two-Factor Authentication</h3>
                          <p className="text-gray-600 font-sans mb-4">Add an extra layer of security to your account</p>
                          <Button variant="outline" className="bg-transparent">
                            Enable 2FA
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </TabsContent>

                  <TabsContent value="notifications">
                    <Card className="p-6">
                      <h2 className="text-2xl font-serif font-bold mb-6 flex items-center">
                        <Bell className="h-6 w-6 mr-2" />
                        Notification Preferences
                      </h2>
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">Order Updates</h3>
                            <p className="text-sm text-gray-600">Get notified about your order status</p>
                          </div>
                          <input type="checkbox" defaultChecked className="toggle" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">Promotional Emails</h3>
                            <p className="text-sm text-gray-600">Receive exclusive offers and deals</p>
                          </div>
                          <input type="checkbox" defaultChecked className="toggle" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">New Product Alerts</h3>
                            <p className="text-sm text-gray-600">Be the first to know about new arrivals</p>
                          </div>
                          <input type="checkbox" className="toggle" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">Price Drop Notifications</h3>
                            <p className="text-sm text-gray-600">Get alerted when saved items go on sale</p>
                          </div>
                          <input type="checkbox" defaultChecked className="toggle" />
                        </div>
                      </div>
                      <Button className="mt-6 gradient-coral-purple text-white hover:opacity-90">
                        Save Preferences
                      </Button>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
