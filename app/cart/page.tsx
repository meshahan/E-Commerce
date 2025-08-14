"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Plus, Minus, X, ShoppingCart, Truck, Shield, ArrowRight, Tag } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock cart data
const cartItems = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    quantity: 1,
    image: "/premium-headphones.png?height=150&width=150&query=premium wireless headphones",
    color: "Midnight Black",
    inStock: true,
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 249,
    originalPrice: 329,
    quantity: 2,
    image: "/smart-watch.png?height=150&width=150&query=smart fitness watch",
    color: "Rose Gold",
    inStock: true,
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: 129,
    originalPrice: 179,
    quantity: 1,
    image: "/designer-sunglasses.png?height=150&width=150&query=designer sunglasses",
    color: "Tortoise",
    inStock: false,
  },
]

export default function CartPage() {
  const [items, setItems] = useState(cartItems)
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setItems(items.filter((item) => item.id !== id))
    } else {
      setItems(items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "save10") {
      setAppliedPromo("SAVE10")
      setPromoCode("")
    }
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const savings = items.reduce((sum, item) => {
    const itemSavings = item.originalPrice ? (item.originalPrice - item.price) * item.quantity : 0
    return sum + itemSavings
  }, 0)
  const promoDiscount = appliedPromo ? subtotal * 0.1 : 0
  const shipping = subtotal > 50 ? 0 : 15
  const tax = (subtotal - promoDiscount) * 0.08
  const total = subtotal - promoDiscount + shipping + tax

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-8">
                <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
                  VibrantShop
                </Link>
                <nav className="hidden md:flex space-x-6">
                  <Link href="/products" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                    Products
                  </Link>
                  <a href="#" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                    New Arrivals
                  </a>
                  <a href="#" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                    Sale
                  </a>
                </nav>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="icon">
                  <ShoppingCart className="h-5 w-5" />
                </Button>
                <Button className="gradient-coral-purple text-white hover:opacity-90 transition-opacity">
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <ShoppingCart className="h-24 w-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h1>
          <p className="text-xl text-gray-600 font-sans mb-8">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/products">
            <Button size="lg" className="gradient-coral-purple text-white hover:opacity-90">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
                VibrantShop
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/products" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                  Products
                </Link>
                <a href="#" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                  New Arrivals
                </a>
                <a href="#" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                  Sale
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <Badge className="absolute -top-2 -right-2 bg-[#ff6f61] text-white text-xs">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </Badge>
              </Button>
              <Button className="gradient-coral-purple text-white hover:opacity-90 transition-opacity">Sign In</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#0d8bf3]">
            Home
          </Link>
          <span>/</span>
          <span className="text-gray-900">Shopping Cart</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-serif font-bold">Shopping Cart</h1>
              <span className="text-gray-600 font-sans">
                {items.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>

            <div className="space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="p-6">
                  <div className="flex gap-6">
                    <div className="relative">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={120}
                        height={120}
                        className="rounded-lg object-cover"
                      />
                      {!item.inStock && (
                        <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-semibold">Out of Stock</span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-serif font-bold text-lg">{item.name}</h3>
                          <p className="text-gray-600 font-sans">Color: {item.color}</p>
                          {item.originalPrice && (
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className="bg-[#ff6f61] text-white text-xs">
                                {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF
                              </Badge>
                            </div>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X className="h-5 w-5" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-[#0d8bf3]">${item.price}</span>
                          {item.originalPrice && (
                            <span className="text-lg text-gray-400 line-through">${item.originalPrice}</span>
                          )}
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="flex items-center border border-gray-200 rounded-lg">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={!item.inStock}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-4 py-2 font-semibold">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={!item.inStock}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <span className="text-lg font-bold w-20 text-right">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {!item.inStock && (
                        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-red-600 text-sm font-semibold">
                            This item is currently out of stock. Remove it to continue checkout.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-8">
              <Link href="/products">
                <Button variant="outline" size="lg" className="bg-transparent">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-2xl font-serif font-bold mb-6">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={applyPromoCode} variant="outline" className="bg-transparent">
                    <Tag className="h-4 w-4" />
                  </Button>
                </div>
                {appliedPromo && (
                  <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-600 text-sm font-semibold">Promo code "{appliedPromo}" applied!</p>
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="font-sans">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span className="font-sans">You saved</span>
                    <span className="font-semibold">-${savings.toFixed(2)}</span>
                  </div>
                )}
                {appliedPromo && (
                  <div className="flex justify-between text-green-600">
                    <span className="font-sans">Promo discount (10%)</span>
                    <span className="font-semibold">-${promoDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-sans">Shipping</span>
                  <span className="font-semibold">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-sans">Tax</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="mb-6" />

              <div className="flex justify-between text-xl font-bold mb-6">
                <span className="font-serif">Total</span>
                <span className="text-[#0d8bf3]">${total.toFixed(2)}</span>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                <div className="flex flex-col items-center">
                  <Shield className="h-6 w-6 text-[#0d8bf3] mb-1" />
                  <span className="text-xs text-gray-600">Secure Checkout</span>
                </div>
                <div className="flex flex-col items-center">
                  <Truck className="h-6 w-6 text-[#0d8bf3] mb-1" />
                  <span className="text-xs text-gray-600">Free Shipping</span>
                </div>
              </div>

              <Link href="/checkout">
                <Button
                  size="lg"
                  className="w-full gradient-coral-purple text-white hover:opacity-90 text-lg py-6"
                  disabled={items.some((item) => !item.inStock)}
                >
                  Proceed to Checkout
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>

              {shipping > 0 && (
                <p className="text-sm text-gray-600 text-center mt-3">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
