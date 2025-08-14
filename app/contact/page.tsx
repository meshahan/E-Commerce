"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Headphones,
  Package,
  CreditCard,
  HelpCircle,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/lib/cart-store"
import Image from "next/image"
import Link from "next/link"

const contactMethods = [
  {
    icon: Mail,
    title: "Email Support",
    description: "Get help via email within 24 hours",
    contact: "support@vibrantshop.com",
    action: "Send Email",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak with our team directly",
    contact: "+1 (555) 123-4567",
    action: "Call Now",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with us in real-time",
    contact: "Available 24/7",
    action: "Start Chat",
  },
]

const supportCategories = [
  {
    icon: Package,
    title: "Order & Shipping",
    description: "Track orders, shipping info, delivery questions",
  },
  {
    icon: CreditCard,
    title: "Billing & Returns",
    description: "Payment issues, refunds, return process",
  },
  {
    icon: Headphones,
    title: "Product Support",
    description: "Product questions, technical support, warranties",
  },
  {
    icon: HelpCircle,
    title: "General Inquiries",
    description: "Account help, partnerships, press inquiries",
  },
]

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for all items in original condition. Returns are free and easy through our online portal.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 5-7 business days. Express shipping (2-3 days) and next-day delivery are also available.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes! We ship to over 50 countries worldwide. International shipping times vary by location (7-14 business days).",
  },
  {
    question: "How can I track my order?",
    answer:
      "You'll receive a tracking number via email once your order ships. You can also track orders in your account dashboard.",
  },
]

export default function ContactPage() {
  const { getTotalItems } = useCartStore()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  })
  const [showChatbot, setShowChatbot] = useState(false)

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Contact form submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-serif font-bold text-foreground">
                VibrantShop
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/products" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Products
                </Link>
                <Link href="/new-arrivals" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  New Arrivals
                </Link>
                <Link href="/sale" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Sale
                </Link>
                <Link href="/contact" className="text-[#0d8bf3] font-semibold">
                  Contact
                </Link>
                <Link href="/careers" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Careers
                </Link>
                <Link href="/feedback" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Feedback
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-[#ff6f61]">
                      {getTotalItems()}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Link href="/login">
                <Button className="gradient-coral-purple text-white hover:opacity-90 transition-opacity">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-[#0d8bf3] via-[#ff6f61] to-[#8b5cf6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6">Get in Touch</h1>
          <p className="text-xl lg:text-2xl text-white/90 font-sans mb-8 max-w-3xl mx-auto">
            We're here to help! Whether you have questions about products, need support, or want to share feedback, our
            team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-[#0d8bf3] rounded-full flex items-center justify-center mx-auto mb-4">
                  <method.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 text-foreground">{method.title}</h3>
                <p className="text-muted-foreground font-sans mb-3">{method.description}</p>
                <p className="font-semibold text-[#0d8bf3] mb-4">{method.contact}</p>
                <Button className="gradient-coral-purple text-white hover:opacity-90">{method.action}</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-foreground">Send us a Message</h2>
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                      placeholder="John Doe"
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="john@example.com"
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={formData.category} onValueChange={(value) => updateFormData("category", value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="order">Order & Shipping</SelectItem>
                      <SelectItem value="billing">Billing & Returns</SelectItem>
                      <SelectItem value="product">Product Support</SelectItem>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="press">Press Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => updateFormData("subject", e.target.value)}
                    placeholder="How can we help you?"
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => updateFormData("message", e.target.value)}
                    placeholder="Please describe your question or concern in detail..."
                    rows={6}
                    className="mt-1"
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gradient-coral-purple text-white hover:opacity-90">
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Office Info */}
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 text-foreground">Visit Our Office</h2>
              <Card className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-[#0d8bf3] mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1 text-foreground">Address</h3>
                      <p className="text-muted-foreground font-sans">
                        123 Innovation Drive
                        <br />
                        San Francisco, CA 94105
                        <br />
                        United States
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-[#0d8bf3] mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1 text-foreground">Business Hours</h3>
                      <p className="text-muted-foreground font-sans">
                        Monday - Friday: 9:00 AM - 6:00 PM PST
                        <br />
                        Saturday: 10:00 AM - 4:00 PM PST
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Map Placeholder */}
            <Card className="p-6">
              <h3 className="font-serif font-bold mb-4 text-foreground">Find Us</h3>
              <div className="relative h-64 bg-muted rounded-lg overflow-hidden">
                <Image
                  src="/map-placeholder.png"
                  alt="Office location map"
                  fill
                  className="object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = "none"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0d8bf3]/20 to-[#8b5cf6]/20 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-[#0d8bf3] mx-auto mb-2" />
                    <p className="text-foreground font-semibold mb-2">123 Innovation Drive</p>
                    <p className="text-muted-foreground text-sm mb-4">San Francisco, CA 94105</p>
                    <Button className="bg-white text-[#0d8bf3] hover:bg-white/90">
                      <MapPin className="h-4 w-4 mr-2" />
                      Open in Maps
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Support Categories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">How Can We Help?</h2>
            <p className="text-xl text-muted-foreground font-sans">
              Choose the category that best matches your question
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportCategories.map((category, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-shadow duration-300 cursor-pointer">
                <div className="w-12 h-12 bg-[#0d8bf3] rounded-lg flex items-center justify-center mb-4">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-serif font-bold mb-2 text-foreground">{category.title}</h3>
                <p className="text-muted-foreground font-sans text-sm">{category.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground font-sans">Quick answers to common questions</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="font-serif font-bold text-lg mb-3 text-foreground">{faq.question}</h3>
                <p className="text-muted-foreground font-sans">{faq.answer}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground font-sans mb-4">Can't find what you're looking for?</p>
            <Button className="gradient-coral-purple text-white hover:opacity-90">View All FAQs</Button>
          </div>
        </div>
      </section>

      {/* Chatbot Widget */}
      {showChatbot && (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-background rounded-lg shadow-2xl border border-border z-50">
          <div className="gradient-coral-purple text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <span className="font-semibold">VibrantShop Support</span>
            </div>
            <button onClick={() => setShowChatbot(false)} className="text-white hover:text-gray-200">
              ×
            </button>
          </div>
          <div className="p-4 h-64 overflow-y-auto">
            <div className="space-y-4">
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm text-foreground">Hi! I'm here to help. What can I assist you with today?</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button size="sm" variant="outline" className="text-xs bg-transparent">
                  Track Order
                </Button>
                <Button size="sm" variant="outline" className="text-xs bg-transparent">
                  Return Item
                </Button>
                <Button size="sm" variant="outline" className="text-xs bg-transparent">
                  Product Info
                </Button>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input placeholder="Type your message..." className="flex-1" />
              <Button size="sm" className="gradient-coral-purple text-white">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Chat Button */}
      {!showChatbot && (
        <button
          onClick={() => setShowChatbot(true)}
          className="fixed bottom-6 right-6 w-14 h-14 gradient-coral-purple rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow animate-pulse z-40"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}
    </div>
  )
}
