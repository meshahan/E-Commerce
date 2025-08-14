"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Shield, Truck, Check, ChevronLeft, Lock, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock order data
const orderItems = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    quantity: 1,
    image: "/premium-headphones.png?height=80&width=80&query=premium wireless headphones",
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 249,
    quantity: 2,
    image: "/smart-watch.png?height=80&width=80&query=smart fitness watch",
  },
]

const steps = [
  { id: 1, name: "Shipping", completed: false, current: true },
  { id: 2, name: "Payment", completed: false, current: false },
  { id: 3, name: "Review", completed: false, current: false },
]

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    phone: "",
    saveInfo: false,
    sameAsShipping: true,
    paymentMethod: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: "",
  })

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0 // Free shipping
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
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
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Shield className="h-4 w-4" />
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step.completed
                      ? "bg-[#0d8bf3] border-[#0d8bf3] text-white"
                      : step.current
                        ? "border-[#0d8bf3] text-[#0d8bf3] bg-white"
                        : "border-gray-300 text-gray-300 bg-white"
                  }`}
                >
                  {step.completed ? <Check className="h-5 w-5" /> : step.id}
                </div>
                <span
                  className={`ml-2 font-semibold ${
                    step.completed || step.current ? "text-[#0d8bf3]" : "text-gray-400"
                  }`}
                >
                  {step.name}
                </span>
                {index < steps.length - 1 && <div className="w-16 h-px bg-gray-300 mx-4" />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div className="space-y-6">
            {/* Back to Cart */}
            <Link href="/cart" className="inline-flex items-center text-[#0d8bf3] hover:underline">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to cart
            </Link>

            {/* Step 1: Shipping Information */}
            {currentStep === 1 && (
              <Card className="p-6">
                <h2 className="text-2xl font-serif font-bold mb-6 flex items-center">
                  <Truck className="h-6 w-6 mr-2 text-[#0d8bf3]" />
                  Shipping Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="john@example.com"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => updateFormData("firstName", e.target.value)}
                        placeholder="John"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => updateFormData("lastName", e.target.value)}
                        placeholder="Doe"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => updateFormData("address", e.target.value)}
                      placeholder="123 Main Street"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                    <Input
                      id="apartment"
                      value={formData.apartment}
                      onChange={(e) => updateFormData("apartment", e.target.value)}
                      placeholder="Apt 4B"
                      className="mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => updateFormData("city", e.target.value)}
                        placeholder="New York"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Select value={formData.state} onValueChange={(value) => updateFormData("state", value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NY">New York</SelectItem>
                          <SelectItem value="CA">California</SelectItem>
                          <SelectItem value="TX">Texas</SelectItem>
                          <SelectItem value="FL">Florida</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="zipCode">ZIP Code</Label>
                      <Input
                        id="zipCode"
                        value={formData.zipCode}
                        onChange={(e) => updateFormData("zipCode", e.target.value)}
                        placeholder="10001"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                      className="mt-1"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="saveInfo"
                      checked={formData.saveInfo}
                      onCheckedChange={(checked) => updateFormData("saveInfo", checked as boolean)}
                    />
                    <Label htmlFor="saveInfo" className="text-sm">
                      Save this information for next time
                    </Label>
                  </div>
                </div>

                <Button onClick={nextStep} size="lg" className="w-full mt-6 gradient-coral-purple text-white">
                  Continue to Payment
                </Button>
              </Card>
            )}

            {/* Step 2: Payment Information */}
            {currentStep === 2 && (
              <Card className="p-6">
                <h2 className="text-2xl font-serif font-bold mb-6 flex items-center">
                  <CreditCard className="h-6 w-6 mr-2 text-[#0d8bf3]" />
                  Payment Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <Label>Payment Method</Label>
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <button
                        onClick={() => updateFormData("paymentMethod", "card")}
                        className={`p-4 border-2 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                          formData.paymentMethod === "card"
                            ? "border-[#0d8bf3] bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <CreditCard className="h-5 w-5" />
                        Credit Card
                      </button>
                      <button
                        onClick={() => updateFormData("paymentMethod", "paypal")}
                        className={`p-4 border-2 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                          formData.paymentMethod === "paypal"
                            ? "border-[#0d8bf3] bg-blue-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        PayPal
                      </button>
                    </div>
                  </div>

                  {formData.paymentMethod === "card" && (
                    <>
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          value={formData.cardNumber}
                          onChange={(e) => updateFormData("cardNumber", e.target.value)}
                          placeholder="1234 5678 9012 3456"
                          className="mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiryDate">Expiry Date</Label>
                          <Input
                            id="expiryDate"
                            value={formData.expiryDate}
                            onChange={(e) => updateFormData("expiryDate", e.target.value)}
                            placeholder="MM/YY"
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            value={formData.cvv}
                            onChange={(e) => updateFormData("cvv", e.target.value)}
                            placeholder="123"
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="nameOnCard">Name on Card</Label>
                        <Input
                          id="nameOnCard"
                          value={formData.nameOnCard}
                          onChange={(e) => updateFormData("nameOnCard", e.target.value)}
                          placeholder="John Doe"
                          className="mt-1"
                        />
                      </div>
                    </>
                  )}

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sameAsShipping"
                      checked={formData.sameAsShipping}
                      onCheckedChange={(checked) => updateFormData("sameAsShipping", checked as boolean)}
                    />
                    <Label htmlFor="sameAsShipping" className="text-sm">
                      Billing address same as shipping
                    </Label>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <Button onClick={prevStep} variant="outline" size="lg" className="flex-1 bg-transparent">
                    Back to Shipping
                  </Button>
                  <Button onClick={nextStep} size="lg" className="flex-1 gradient-coral-purple text-white">
                    Review Order
                  </Button>
                </div>
              </Card>
            )}

            {/* Step 3: Order Review */}
            {currentStep === 3 && (
              <Card className="p-6">
                <h2 className="text-2xl font-serif font-bold mb-6 flex items-center">
                  <Check className="h-6 w-6 mr-2 text-[#0d8bf3]" />
                  Review Your Order
                </h2>

                <div className="space-y-6">
                  {/* Shipping Address */}
                  <div>
                    <h3 className="font-serif font-bold mb-2 flex items-center">
                      <MapPin className="h-5 w-5 mr-2" />
                      Shipping Address
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="font-semibold">
                        {formData.firstName} {formData.lastName}
                      </p>
                      <p>{formData.address}</p>
                      {formData.apartment && <p>{formData.apartment}</p>}
                      <p>
                        {formData.city}, {formData.state} {formData.zipCode}
                      </p>
                      <p>{formData.phone}</p>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="font-serif font-bold mb-2 flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      Payment Method
                    </h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      {formData.paymentMethod === "card" ? (
                        <p>Credit Card ending in {formData.cardNumber.slice(-4)}</p>
                      ) : (
                        <p>PayPal</p>
                      )}
                    </div>
                  </div>

                  {/* Security Notice */}
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <div className="flex items-center">
                      <Lock className="h-5 w-5 text-green-600 mr-2" />
                      <p className="text-green-800 font-semibold">Your order is secure</p>
                    </div>
                    <p className="text-green-700 text-sm mt-1">
                      All transactions are encrypted and your payment information is never stored.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <Button onClick={prevStep} variant="outline" size="lg" className="flex-1 bg-transparent">
                    Back to Payment
                  </Button>
                  <Button size="lg" className="flex-1 gradient-coral-purple text-white">
                    Place Order - ${total.toFixed(2)}
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <h2 className="text-2xl font-serif font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="rounded-lg object-cover"
                      />
                      <Badge className="absolute -top-2 -right-2 bg-[#0d8bf3] text-white text-xs">
                        {item.quantity}
                      </Badge>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{item.name}</h3>
                      <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <Separator className="mb-4" />

              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <Separator className="mb-4" />

              <div className="flex justify-between text-xl font-bold">
                <span className="font-serif">Total</span>
                <span className="text-[#0d8bf3]">${total.toFixed(2)}</span>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mt-6 text-center">
                <div className="flex flex-col items-center">
                  <Shield className="h-6 w-6 text-[#0d8bf3] mb-1" />
                  <span className="text-xs text-gray-600">SSL Encrypted</span>
                </div>
                <div className="flex flex-col items-center">
                  <Truck className="h-6 w-6 text-[#0d8bf3] mb-1" />
                  <span className="text-xs text-gray-600">Free Returns</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
