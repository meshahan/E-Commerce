"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Star, ShoppingCart, Filter, Grid, List, Search, MessageCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"
import Chatbot from "@/components/chatbot"
import { ThemeToggle } from "@/components/theme-toggle"

const allProducts = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    category: "Electronics",
    rating: 4.8,
    reviews: 124,
    image: "/premium-wireless-headphones.jpeg",
    isNew: true,
    onSale: true,
    colors: ["Black", "White", "Blue"],
  },
  {
    id: 2,
    name: "Luxury Leather Handbag",
    price: 189,
    originalPrice: null,
    category: "Fashion",
    rating: 4.9,
    reviews: 89,
    image: "/luxury-leather-handbag.jpeg",
    isNew: false,
    onSale: false,
    colors: ["Brown", "Black", "Tan"],
  },
  {
    id: 3,
    name: "Smart Fitness Watch",
    price: 249,
    originalPrice: 329,
    category: "Electronics",
    rating: 4.7,
    reviews: 203,
    image: "/smart-fitness-watch.jpeg",
    isNew: true,
    onSale: true,
    colors: ["Black", "Silver", "Rose Gold"],
  },
  {
    id: 4,
    name: "Executive Business Suit",
    price: 599,
    originalPrice: 799,
    category: "Fashion",
    rating: 4.9,
    reviews: 145,
    image: "/executive-business-suit.jpeg",
    isNew: true,
    onSale: true,
    colors: ["Navy", "Charcoal", "Black"],
  },
  {
    id: 5,
    name: "Casual Shopping Outfit",
    price: 299,
    originalPrice: null,
    category: "Fashion",
    rating: 4.7,
    reviews: 98,
    image: "/casual-shopping-outfit.jpeg",
    isNew: true,
    onSale: false,
    colors: ["Beige", "Khaki", "Olive"],
  },
  {
    id: 6,
    name: "Premium Casual Shirt",
    price: 129,
    originalPrice: 159,
    category: "Fashion",
    rating: 4.8,
    reviews: 203,
    image: "/premium-casual-shirt.jpeg",
    isNew: true,
    onSale: true,
    colors: ["Blue", "White", "Light Blue"],
  },
  {
    id: 7,
    name: "Designer Wardrobe Collection",
    price: 449,
    originalPrice: null,
    category: "Fashion",
    rating: 4.9,
    reviews: 167,
    image: "/designer-wardrobe.jpeg",
    isNew: true,
    onSale: false,
    colors: ["Multi", "Assorted", "Various"],
  },
  {
    id: 8,
    name: "Traditional Formal Waistcoat",
    price: 399,
    originalPrice: null,
    category: "Fashion",
    rating: 4.9,
    reviews: 67,
    image: "/traditional-menswear.jpeg",
    isNew: true,
    onSale: false,
    colors: ["Burgundy", "Navy", "Black"],
  },
  {
    id: 9,
    name: "Wireless Gaming Mouse",
    price: 89,
    originalPrice: 119,
    category: "Electronics",
    rating: 4.6,
    reviews: 156,
    image: "/wireless-gaming-mouse.png",
    isNew: false,
    onSale: true,
    colors: ["Black", "White", "RGB"],
  },
  {
    id: 10,
    name: "Luxury Silk Scarf",
    price: 149,
    originalPrice: null,
    category: "Fashion",
    rating: 4.8,
    reviews: 78,
    image: "/luxury-silk-scarf.png",
    isNew: true,
    onSale: false,
    colors: ["Blue", "Red", "Gold"],
  },
  {
    id: 11,
    name: "Smart Home Speaker",
    price: 199,
    originalPrice: 249,
    category: "Electronics",
    rating: 4.7,
    reviews: 234,
    image: "/smart-home-speaker.png",
    isNew: false,
    onSale: true,
    colors: ["Black", "White", "Gray"],
  },
  {
    id: 12,
    name: "Designer Sunglasses",
    price: 299,
    originalPrice: null,
    category: "Fashion",
    rating: 4.9,
    reviews: 112,
    image: "/designer-sunglasses.png",
    isNew: true,
    onSale: false,
    colors: ["Black", "Brown", "Gold"],
  },
  {
    id: 13,
    name: "Ceramic Coffee Mug Set",
    price: 59,
    originalPrice: 79,
    category: "Home",
    rating: 4.5,
    reviews: 89,
    image: "/ceramic-coffee-mug-set.png",
    isNew: false,
    onSale: true,
    colors: ["White", "Blue", "Green"],
  },
  {
    id: 14,
    name: "Organic Face Cream",
    price: 79,
    originalPrice: null,
    category: "Beauty",
    rating: 4.8,
    reviews: 145,
    image: "/organic-face-cream.png",
    isNew: true,
    onSale: false,
    colors: ["Natural", "Tinted", "Clear"],
  },
  {
    id: 15,
    name: "Bluetooth Earbuds",
    price: 159,
    originalPrice: 199,
    category: "Electronics",
    rating: 4.6,
    reviews: 298,
    image: "/placeholder-fi38g.png",
    isNew: false,
    onSale: true,
    colors: ["Black", "White", "Pink"],
  },
  {
    id: 16,
    name: "Leather Wallet",
    price: 89,
    originalPrice: null,
    category: "Fashion",
    rating: 4.7,
    reviews: 167,
    image: "/leather-wallet.jpeg",
    isNew: true,
    onSale: false,
    colors: ["Brown", "Black", "Tan"],
  },
]

const categories = ["All", "Electronics", "Fashion", "Home", "Beauty"]
const priceRanges = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $300", min: 200, max: 300 },
  { label: "Over $300", min: 300, max: Number.POSITIVE_INFINITY },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("")
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  const [showChatbot, setShowChatbot] = useState(false)
  const [displayCount, setDisplayCount] = useState(8)
  const [isLoading, setIsLoading] = useState(false)

  const { addItem, getTotalItems } = useCartStore()

  const handleAddToCart = (product: (typeof allProducts)[0]) => {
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

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory

    let matchesPrice = true
    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange)
      if (range) {
        matchesPrice = product.price >= range.min && product.price <= range.max
      }
    }

    return matchesSearch && matchesCategory && matchesPrice
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.isNew ? 1 : -1
      default:
        return 0
    }
  })

  const displayedProducts = sortedProducts.slice(0, displayCount)
  const hasMoreProducts = displayCount < sortedProducts.length

  const handleLoadMore = () => {
    setIsLoading(true)
    setTimeout(() => {
      setDisplayCount((prev) => Math.min(prev + 8, sortedProducts.length))
      setIsLoading(false)
    }, 500)
  }

  const resetDisplayCount = () => {
    setDisplayCount(8)
  }

  useState(() => {
    resetDisplayCount()
  }, [selectedCategory, searchQuery, selectedPriceRange, sortBy])

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-serif font-bold text-foreground">
                VibrantShop
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/products" className="text-[#0d8bf3] font-semibold">
                  Products
                </Link>
                <Link href="/new-arrivals" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  New Arrivals
                </Link>
                <Link href="/sale" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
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
                <Button variant="ghost" size="icon" className="relative text-foreground hover:bg-accent">
                  <ShoppingCart className="h-5 w-5" />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-[#ff6f61] text-white">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold mb-4 text-foreground">Our Products</h1>
          <p className="text-xl text-muted-foreground font-sans">
            Discover premium products that elevate your everyday
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 focus:ring-2 focus:ring-[#0d8bf3] focus:border-transparent bg-background text-foreground border-border"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 border-border text-foreground"
            >
              <Filter className="h-4 w-4" />
              Filters
            </Button>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40 bg-background text-foreground border-border">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent className="bg-background border-border">
                {categories.map((category) => (
                  <SelectItem key={category} value={category} className="text-foreground hover:bg-accent">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 bg-background text-foreground border-border">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent className="bg-background border-border">
                <SelectItem value="featured" className="text-foreground hover:bg-accent">
                  Featured
                </SelectItem>
                <SelectItem value="newest" className="text-foreground hover:bg-accent">
                  Newest First
                </SelectItem>
                <SelectItem value="price-low" className="text-foreground hover:bg-accent">
                  Price: Low to High
                </SelectItem>
                <SelectItem value="price-high" className="text-foreground hover:bg-accent">
                  Price: High to Low
                </SelectItem>
                <SelectItem value="rating" className="text-foreground hover:bg-accent">
                  Highest Rated
                </SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("grid")}
                className={viewMode === "grid" ? "" : "border-border text-foreground"}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="icon"
                onClick={() => setViewMode("list")}
                className={viewMode === "list" ? "" : "border-border text-foreground"}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {showFilters && (
            <Card className="p-6 bg-card border-border">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-serif font-bold mb-3 text-card-foreground">Price Range</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <div key={range.label} className="flex items-center space-x-2">
                        <Checkbox
                          id={range.label}
                          checked={selectedPriceRange === range.label}
                          onCheckedChange={(checked) => {
                            setSelectedPriceRange(checked ? range.label : "")
                          }}
                        />
                        <label htmlFor={range.label} className="text-sm font-sans text-card-foreground">
                          {range.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold mb-3 text-card-foreground">Features</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="new" />
                      <label htmlFor="new" className="text-sm font-sans text-card-foreground">
                        New Arrivals
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="sale" />
                      <label htmlFor="sale" className="text-sm font-sans text-card-foreground">
                        On Sale
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="free-shipping" />
                      <label htmlFor="free-shipping" className="text-sm font-sans text-card-foreground">
                        Free Shipping
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold mb-3 text-card-foreground">Rating</h3>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center space-x-2">
                        <Checkbox id={`rating-${rating}`} />
                        <label
                          htmlFor={`rating-${rating}`}
                          className="text-sm font-sans flex items-center text-card-foreground"
                        >
                          {rating}+ <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 ml-1" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        <div className="mb-6">
          <p className="text-muted-foreground font-sans">
            Showing {displayedProducts.length} of {sortedProducts.length} products
            {sortedProducts.length !== allProducts.length && ` (${allProducts.length} total)`}
          </p>
        </div>

        <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
          {displayedProducts.map((product) => (
            <Card
              key={product.id}
              className={`group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border ${
                viewMode === "list" ? "flex flex-row" : ""
              }`}
            >
              <Link href={`/products/${product.id}`} className="contents">
                <div
                  className={`relative overflow-hidden ${viewMode === "list" ? "w-48 flex-shrink-0" : "rounded-t-lg"}`}
                >
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={300}
                    className={`object-cover group-hover:scale-110 transition-transform duration-300 ${
                      viewMode === "list" ? "w-full h-full" : "w-full h-64"
                    }`}
                  />
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {product.isNew && <Badge className="bg-[#0d8bf3] text-white">New</Badge>}
                    {product.onSale && <Badge className="bg-[#ff6f61] text-white">Sale</Badge>}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button className="gradient-coral-purple text-white">Quick View</Button>
                  </div>
                </div>

                <div className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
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
                  <p className="text-muted-foreground font-sans mb-4">Premium quality for everyday luxury</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-[#0d8bf3]">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      className="gradient-coral-purple text-white hover:opacity-90 transition-opacity"
                      onClick={(e) => {
                        e.preventDefault()
                        handleAddToCart(product)
                      }}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>

                  {viewMode === "list" && (
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground font-sans mb-2">Available Colors:</p>
                      <div className="flex gap-2">
                        {product.colors.map((color) => (
                          <Badge key={color} variant="outline" className="text-xs border-border text-card-foreground">
                            {color}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            </Card>
          ))}
        </div>

        {hasMoreProducts && (
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="px-8 border-border text-foreground hover:bg-accent bg-transparent"
              onClick={handleLoadMore}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-foreground mr-2"></div>
                  Loading...
                </>
              ) : (
                `Load More Products (${sortedProducts.length - displayCount} remaining)`
              )}
            </Button>
          </div>
        )}

        {!hasMoreProducts && sortedProducts.length > 8 && (
          <div className="text-center mt-12">
            <p className="text-muted-foreground font-sans">
              You've viewed all {sortedProducts.length} products in this category
            </p>
          </div>
        )}
      </div>

      {showChatbot && <Chatbot />}
    </div>
  )
}
