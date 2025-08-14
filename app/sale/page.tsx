"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, MessageCircle } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"
import { useState } from "react"
import Chatbot from "@/components/chatbot"

const saleProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 124,
    image: "/premium-wireless-headphones.jpeg",
    hoverImage: "/premium-wireless-headphones.jpeg", // Added hover image for different view
    discount: 25,
    colors: ["Black", "White", "Blue"],
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    price: 249,
    originalPrice: 329,
    rating: 4.7,
    reviews: 203,
    image: "/smart-fitness-watch.jpeg",
    hoverImage: "/smart-fitness-watch.jpeg", // Added hover image for different view
    discount: 24,
    colors: ["Black", "Silver", "Rose Gold"],
  },
  {
    id: 5,
    name: "Traditional Premium Vest",
    price: 179,
    originalPrice: 199,
    rating: 4.8,
    reviews: 124,
    image: "/traditional-menswear.jpeg", // Updated to use traditional menswear image
    hoverImage: "/formal-vest-light.jpeg", // Added hover image for different view
    discount: 10,
    colors: ["Burgundy", "Navy", "Black"],
  },
]

export default function SalePage() {
  const { addItem, getTotalItems } = useCartStore()
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [showChatbot, setShowChatbot] = useState(false)

  const handleStartChat = () => {
    setShowChatbot(true)
  }

  const handleAddToCart = (product: (typeof saleProducts)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    toast.success(`${product.name} added to cart!`)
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
                <Link href="/sale" className="text-[#0d8bf3] font-semibold">
                  Sale
                </Link>
                <Link href="/contact" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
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
              <Button
                onClick={handleStartChat}
                variant="outline"
                className="hidden md:flex items-center gap-2 hover:bg-[#0d8bf3] hover:text-white transition-colors border-border text-foreground bg-transparent"
              >
                <MessageCircle className="h-4 w-4" />
                Start Chat
              </Button>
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

      {/* Hero Section with Background Image */}
      <section
        className="relative py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('/smart-fitness-watch.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d8bf3]/80 via-[#ff6f61]/70 to-[#8b5cf6]/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-[#ff6f61] text-white animate-pulse shadow-lg">🔥 Limited Time</Badge>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl animate-fade-in">
            MEGA SALE
          </h1>
          <p className="text-xl text-white/95 font-sans max-w-2xl mx-auto drop-shadow-lg">
            Don't miss out on incredible savings! Premium products at unbeatable prices for a limited time only.
          </p>
        </div>
      </section>

      {/* Sale Products Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {saleProducts.map((product) => (
              <Card
                key={product.id}
                className="group cursor-pointer hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 hover:rotate-1 bg-card border-border"
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <div className="relative w-full h-80">
                    <Image
                      src={hoveredProduct === product.id ? product.hoverImage : product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:brightness-110"
                    />
                  </div>
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <Badge className="bg-[#ff6f61] text-white animate-bounce shadow-lg">Sale</Badge>
                    <Badge className="bg-red-600 text-white font-bold shadow-lg animate-pulse">
                      -{product.discount}%
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <Button className="gradient-coral-purple text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">
                      Quick View
                    </Button>
                  </div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#ff6f61] rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
                </div>
                <div className="p-6 bg-card">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 transition-colors duration-300 ${
                          i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">({product.reviews})</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2 text-foreground group-hover:text-[#0d8bf3] transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground font-sans mb-4">Premium quality at an incredible price</p>

                  <div className="flex gap-2 mb-4">
                    {product.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-4 h-4 rounded-full border-2 border-border hover:scale-125 transition-transform duration-200 cursor-pointer"
                        style={{
                          backgroundColor:
                            color.toLowerCase() === "black"
                              ? "#000"
                              : color.toLowerCase() === "white"
                                ? "#fff"
                                : color.toLowerCase() === "blue"
                                  ? "#0d8bf3"
                                  : color.toLowerCase() === "burgundy"
                                    ? "#800020"
                                    : color.toLowerCase() === "navy"
                                      ? "#000080"
                                      : color.toLowerCase() === "silver"
                                        ? "#c0c0c0"
                                        : color.toLowerCase() === "rose gold"
                                          ? "#e8b4a0"
                                          : "#ccc",
                        }}
                        title={color}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-[#ff6f61] group-hover:scale-110 transition-transform duration-300">
                        ${product.price}
                      </span>
                      <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                    </div>
                    <Button
                      size="sm"
                      className="gradient-coral-purple text-white hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-green-600 dark:text-green-400 animate-pulse">
                      You save ${product.originalPrice - product.price}!
                    </p>
                  </div>
                  <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-foreground">Customer Reviews</span>
                      <Button variant="ghost" size="sm" className="text-xs text-[#0d8bf3] hover:text-[#0d8bf3]/80">
                        View All
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground italic">
                      "Amazing quality and fast shipping!" - Sarah M.
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Sale Ends Soon!</h2>
          <p className="text-xl text-muted-foreground font-sans mb-8">
            These incredible deals won't last forever. Shop now and save big on premium products.
          </p>
          <Link href="/products">
            <Button
              size="lg"
              className="gradient-coral-purple text-white hover:opacity-90 px-8 py-4 hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Shop All Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Chatbot Component */}
      {showChatbot && <Chatbot />}
    </div>
  )
}
