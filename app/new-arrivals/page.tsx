"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"
import { ThemeToggle } from "@/components/theme-toggle"
import Chatbot from "@/components/chatbot"
import { useState } from "react"

const newArrivals = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 124,
    image: "/premium-wireless-headphones.jpeg",
    colors: ["Black", "White", "Blue"],
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 249,
    originalPrice: 329,
    rating: 4.7,
    reviews: 203,
    image: "/smart-fitness-watch.jpeg",
    colors: ["Black", "Silver", "Rose Gold"],
  },
  {
    id: 3,
    name: "Traditional Formal Waistcoat",
    price: 399,
    originalPrice: null,
    rating: 4.9,
    reviews: 67,
    image: "/traditional-menswear.jpeg",
    colors: ["Burgundy", "Navy", "Black"],
  },
  {
    id: 4,
    name: "Premium Black T-Shirt",
    price: 89,
    originalPrice: 119,
    rating: 4.6,
    reviews: 156,
    image: "/premium-black-tshirt.jpeg",
    colors: ["Black", "White", "Gray"],
  },
  {
    id: 5,
    name: "Executive Business Suit",
    price: 599,
    originalPrice: 799,
    rating: 4.9,
    reviews: 145,
    image: "/executive-business-suit.jpeg",
    colors: ["Navy", "Charcoal", "Black"],
  },
  {
    id: 6,
    name: "Casual Shopping Outfit",
    price: 299,
    originalPrice: null,
    rating: 4.7,
    reviews: 98,
    image: "/casual-shopping-outfit.jpeg",
    colors: ["Beige", "Khaki", "Olive"],
  },
  {
    id: 7,
    name: "Premium Casual Shirt",
    price: 129,
    originalPrice: 159,
    rating: 4.8,
    reviews: 203,
    image: "/premium-casual-shirt.jpeg",
    colors: ["Blue", "White", "Light Blue"],
  },
  {
    id: 8,
    name: "Designer Wardrobe Collection",
    price: 449,
    originalPrice: null,
    rating: 4.9,
    reviews: 167,
    image: "/designer-wardrobe.jpeg",
    colors: ["Multi", "Assorted", "Various"],
  },
]

export default function NewArrivalsPage() {
  const { addItem, getTotalItems } = useCartStore()
  const [showChatbot, setShowChatbot] = useState(false)

  const handleAddToCart = (product: (typeof newArrivals)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    toast.success(`${product.name} added to cart!`)
  }

  const handleStartChat = () => {
    setShowChatbot(true)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-serif font-bold text-foreground">
                VibrantShop
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                  Products
                </Link>
                <Link href="/new-arrivals" className="text-primary font-semibold">
                  New Arrivals
                </Link>
                <Link href="/sale" className="text-muted-foreground hover:text-primary transition-colors">
                  Sale
                </Link>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
                <Link href="/careers" className="text-muted-foreground hover:text-primary transition-colors">
                  Careers
                </Link>
                <Link href="/feedback" className="text-muted-foreground hover:text-primary transition-colors">
                  Feedback
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={handleStartChat}
                variant="outline"
                className="hidden md:flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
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

      {/* Hero Section with Background */}
      <section
        className="gradient-hero py-20 relative overflow-hidden"
        style={{
          backgroundImage: "url('/new-arrivals-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d8bf3]/80 to-[#9b59b6]/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30">✨ Fresh Arrivals</Badge>
          <h1 className="text-5xl lg:text-6xl font-serif font-bold text-white mb-6">New Arrivals</h1>
          <p className="text-xl text-white/90 font-sans max-w-2xl mx-auto">
            Discover the latest additions to our premium collection. Be the first to experience cutting-edge design and
            unmatched quality.
          </p>
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {newArrivals.map((product) => (
              <Card
                key={product.id}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-card border-border"
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-[#0d8bf3] text-white animate-pulse">New</Badge>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button className="gradient-coral-purple text-white">Quick View</Button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">({product.reviews})</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg mb-2 text-card-foreground">{product.name}</h3>
                  <p className="text-muted-foreground font-sans mb-4">Latest innovation in premium design</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-[#0d8bf3]">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="gradient-coral-purple text-white hover:opacity-90 transition-opacity"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot Component */}
      {showChatbot && <Chatbot />}
    </div>
  )
}
