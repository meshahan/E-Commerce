"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Zap, Shield, Truck } from "lucide-react"
import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"
import Chatbot from "@/components/chatbot"
import { useState } from "react"

export default function HomePage() {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border home-navbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-serif font-bold text-foreground">VibrantShop</h1>
              <nav className="hidden md:flex space-x-6">
                <a href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Categories
                </a>
                <a href="/new-arrivals" className="text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
                  New Arrivals
                </a>
                <a href="/sale" className="text-muted-foreground hover:text-primary transition-colors">
                  Sale
                </a>
                <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
                <a href="/careers" className="text-muted-foreground hover:text-primary transition-colors">
                  Careers
                </a>
                <a href="/feedback" className="text-muted-foreground hover:text-primary transition-colors">
                  Feedback
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <input
                  type="search"
                  placeholder="Search products..."
                  className="w-64 px-4 py-2 border border-border rounded-full bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground hover:text-primary"
                onClick={() => setIsChatbotOpen(true)}
              >
                Start Chat
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  8
                </span>
              </Button>
              <ThemeToggle />
              <Button className="gradient-coral-purple text-white hover:opacity-90 transition-opacity">
                <a href="/login">Sign In</a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
                ✨ Premium Formal Collection
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
                Elevate Your Professional Style
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-white/90 font-sans">
                Discover premium formal vests and menswear crafted for the modern gentleman.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white px-8 py-4 text-lg animate-pulse-glow"
                >
                  <a href="/products">Shop Formal Collection</a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#0d8bf3] px-8 py-4 text-lg bg-transparent"
                >
                  View Lookbook
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="animate-float">
                <Image
                  src="/formal-vest-light.jpeg"
                  alt="Premium Formal Vest Collection"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-2xl object-cover w-full h-auto"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-[#ff6f61] text-white px-4 py-2 rounded-full font-semibold animate-bounce">
                New Arrival
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div
          className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 right-20 w-16 h-16 bg-[#ff6f61]/20 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2 text-foreground">Lightning Fast</h3>
              <p className="text-muted-foreground font-sans">Experience blazing fast checkout and delivery</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#ff6f61] rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2 text-foreground">Secure & Trusted</h3>
              <p className="text-muted-foreground font-sans">Your data and payments are always protected</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#9b59b6] rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-2 text-foreground">Free Shipping</h3>
              <p className="text-muted-foreground font-sans">Free delivery on orders over $50</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-4 text-foreground">
              Premium Formal Collection
            </h2>
            <p className="text-xl text-muted-foreground font-sans">Handcrafted vests for the discerning gentleman</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <Image
                  src="/formal-vest-dark.jpeg"
                  alt="Classic Dark Formal Vest"
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-[#ff6f61] text-white">Bestseller</Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500 ml-2">(89)</span>
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Classic Dark Formal Vest</h3>
                <p className="text-gray-600 font-sans mb-4">Timeless elegance with modern tailoring</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#0d8bf3]">$149</span>
                  <Button size="sm" className="gradient-coral-purple text-white hover:opacity-90">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <Image
                  src="/formal-vest-light.jpeg"
                  alt="Light Gray Premium Vest"
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-[#0d8bf3] text-white">New</Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500 ml-2">(124)</span>
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Light Gray Premium Vest</h3>
                <p className="text-gray-600 font-sans mb-4">Contemporary style for modern professionals</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#0d8bf3]">$179</span>
                  <Button size="sm" className="gradient-coral-purple text-white hover:opacity-90">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative overflow-hidden rounded-t-lg">
                <Image
                  src="/formal-vest-chain.jpeg"
                  alt="Executive Vest with Chain Detail"
                  width={400}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-[#9b59b6] text-white">Premium</Badge>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm text-gray-500 ml-2">(67)</span>
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Executive Vest with Chain Detail</h3>
                <p className="text-gray-600 font-sans mb-4">Luxury craftsmanship with distinctive details</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#0d8bf3]">$229</span>
                  <Button size="sm" className="gradient-coral-purple text-white hover:opacity-90">
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="gradient-coral-purple text-white hover:opacity-90 px-8 py-4">
              <a href="/products">View Full Collection</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Stay in the Loop</h2>
          <p className="text-xl text-white/90 font-sans mb-8">
            Get exclusive deals and early access to new collections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border-0 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-[#ff6f61] hover:bg-[#ff6f61]/90 text-white px-8 py-4 rounded-full">Subscribe</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#333333] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">VibrantShop</h3>
              <p className="text-gray-300 font-sans">
                Experience the future of shopping with premium products and vibrant style.
              </p>
            </div>
            <div>
              <h4 className="font-serif font-bold mb-4">Shop</h4>
              <ul className="space-y-2 font-sans">
                <li>
                  <a href="/products" className="text-gray-300 hover:text-white transition-colors">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="/products" className="text-gray-300 hover:text-white transition-colors">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="/products" className="text-gray-300 hover:text-white transition-colors">
                    Sale
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold mb-4">Support</h4>
              <ul className="space-y-2 font-sans">
                <li>
                  <a href="/contact" className="text-gray-300 hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Returns
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold mb-4">Connect</h4>
              <ul className="space-y-2 font-sans">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-600 mt-12 pt-8 text-center">
            <p className="text-gray-300 font-sans">&copy; 2024 VibrantShop. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Chatbot Component */}
      <Chatbot 
        isOpen={isChatbotOpen} 
        onClose={() => setIsChatbotOpen(false)}
      />
    </div>
  )
}
