"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"

const productsData = {
  1: {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 124,
    description:
      "Experience crystal-clear audio with our premium wireless headphones. Featuring advanced noise cancellation, 30-hour battery life, and premium materials for ultimate comfort.",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Premium leather ear cups",
      "Bluetooth 5.0 connectivity",
      "Quick charge: 5 min = 3 hours playback",
      "Voice assistant compatible",
    ],
    images: [
      "/premium-wireless-headphones.jpeg",
      "/product-detail-2.png",
      "/product-detail-3.png",
      "/product-detail-4.png",
    ],
    colors: [
      { name: "Midnight Black", value: "#000000", available: true },
      { name: "Pearl White", value: "#ffffff", available: true },
      { name: "Ocean Blue", value: "#0d8bf3", available: true },
      { name: "Rose Gold", value: "#ff6f61", available: false },
    ],
    category: "Electronics",
    brand: "VibrantAudio",
    sku: "VA-WH-001",
    inStock: true,
    stockCount: 15,
  },
  2: {
    id: 2,
    name: "Luxury Leather Handbag",
    price: 189,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 89,
    description:
      "Crafted from premium Italian leather, this luxury handbag combines timeless elegance with modern functionality. Perfect for both professional and casual occasions.",
    features: [
      "Genuine Italian leather construction",
      "Multiple interior compartments",
      "Adjustable shoulder strap",
      "Gold-plated hardware",
      "Dust bag included",
      "Lifetime craftsmanship warranty",
    ],
    images: [
      "/luxury-leather-handbag.jpeg",
      "/handbag-detail-2.jpeg",
      "/handbag-detail-3.jpeg",
      "/handbag-detail-4.jpeg",
    ],
    colors: [
      { name: "Classic Black", value: "#000000", available: true },
      { name: "Rich Brown", value: "#8B4513", available: true },
      { name: "Cognac Tan", value: "#D2691E", available: true },
      { name: "Deep Burgundy", value: "#800020", available: true },
    ],
    category: "Fashion",
    brand: "VibrantLuxe",
    sku: "VL-HB-002",
    inStock: true,
    stockCount: 8,
  },
}

const reviewsData = {
  1: [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      date: "2024-01-15",
      title: "Absolutely amazing sound quality!",
      content:
        "These headphones exceeded my expectations. The noise cancellation is incredible and the battery life is exactly as advertised. Worth every penny!",
      verified: true,
      helpful: 23,
    },
    {
      id: 2,
      name: "Mike Chen",
      rating: 4,
      date: "2024-01-10",
      title: "Great headphones, minor comfort issue",
      content:
        "Sound quality is fantastic and the build quality feels premium. Only issue is they can get a bit warm during long listening sessions.",
      verified: true,
      helpful: 18,
    },
    {
      id: 3,
      name: "Emma Davis",
      rating: 5,
      date: "2024-01-08",
      title: "Perfect for travel",
      content:
        "The noise cancellation makes flights so much better. Compact case and long battery life are perfect for business travel.",
      verified: true,
      helpful: 31,
    },
  ],
  2: [
    {
      id: 1,
      name: "Emma Rodriguez",
      rating: 5,
      date: "2024-01-20",
      title: "Perfect everyday luxury bag!",
      content:
        "The leather quality is exceptional and the craftsmanship is flawless. I get compliments every time I carry it. Worth the investment!",
      verified: true,
      helpful: 34,
    },
    {
      id: 2,
      name: "Jessica Chen",
      rating: 5,
      date: "2024-01-18",
      title: "Elegant and functional",
      content:
        "Love the multiple compartments and the leather feels so premium. The color is exactly as shown in the photos.",
      verified: true,
      helpful: 28,
    },
    {
      id: 3,
      name: "Maria Santos",
      rating: 4,
      date: "2024-01-15",
      title: "Beautiful bag, slightly smaller than expected",
      content:
        "Gorgeous handbag with amazing quality leather. Just wish it was a bit larger for all my daily essentials.",
      verified: true,
      helpful: 19,
    },
  ],
}

const relatedProductsData = {
  1: [
    {
      id: 2,
      name: "Wireless Charging Pad",
      price: 49,
      image: "/related-1.png",
      rating: 4.6,
    },
    {
      id: 3,
      name: "Premium Audio Cable",
      price: 29,
      image: "/related-2.png",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Headphone Stand",
      price: 39,
      image: "/related-3.png",
      rating: 4.5,
    },
    {
      id: 5,
      name: "Travel Case",
      price: 59,
      image: "/related-4.png",
      rating: 4.8,
    },
  ],
  2: [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: 299,
      image: "/premium-wireless-headphones.jpeg",
      rating: 4.8,
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      price: 249,
      image: "/smart-fitness-watch.jpeg",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Designer Sunglasses",
      price: 159,
      image: "/designer-sunglasses.png",
      rating: 4.6,
    },
    {
      id: 5,
      name: "Leather Wallet",
      price: 89,
      image: "/leather-wallet.jpeg",
      rating: 4.8,
    },
  ],
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const productId = Number.parseInt(params.id)
  const productData = productsData[productId as keyof typeof productsData]
  const reviews = reviewsData[productId as keyof typeof reviewsData] || []
  const relatedProducts = relatedProductsData[productId as keyof typeof relatedProductsData] || []

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(productData?.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const { addItem } = useCartStore()

  if (!productData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <Button className="gradient-coral-purple text-white">Back to Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: productData.id,
      name: productData.name,
      price: productData.price,
      image: productData.images[0],
      quantity: quantity,
    })
    toast.success(`${productData.name} added to cart!`)
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % productData.images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + productData.images.length) % productData.images.length)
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
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <ShoppingCart className="h-5 w-5" />
              </Button>
              <Button className="gradient-coral-purple text-white hover:opacity-90 transition-opacity">Sign In</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-[#0d8bf3]">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#0d8bf3]">
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground">{productData.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-muted rounded-2xl overflow-hidden group">
              <Image
                src={productData.images[selectedImage] || "/placeholder.svg"}
                alt={productData.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                onClick={prevImage}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 hover:bg-background"
                onClick={nextImage}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
              {productData.originalPrice && (
                <Badge className="absolute top-4 left-4 bg-[#ff6f61] text-white">
                  {Math.round(((productData.originalPrice - productData.price) / productData.originalPrice) * 100)}% OFF
                </Badge>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? "border-[#0d8bf3]" : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${productData.name} view ${index + 1}`}
                    width={150}
                    height={150}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{productData.category}</Badge>
                <Badge variant="outline">{productData.brand}</Badge>
              </div>
              <h1 className="text-4xl font-serif font-bold mb-4 text-foreground">{productData.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(productData.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-lg font-semibold text-foreground">{productData.rating}</span>
                </div>
                <span className="text-muted-foreground">({productData.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-[#0d8bf3]">${productData.price}</span>
                {productData.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">${productData.originalPrice}</span>
                )}
              </div>

              <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-6">{productData.description}</p>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-serif font-bold text-lg mb-3 text-foreground">Color: {selectedColor?.name}</h3>
              <div className="flex gap-3">
                {productData.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => color.available && setSelectedColor(color)}
                    disabled={!color.available}
                    className={`w-12 h-12 rounded-full border-4 transition-all ${
                      selectedColor?.name === color.name
                        ? "border-[#0d8bf3] scale-110"
                        : "border-border hover:border-muted-foreground"
                    } ${!color.available ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-serif font-bold text-lg mb-3 text-foreground">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-semibold text-foreground">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.min(productData.stockCount, quantity + 1))}
                    disabled={quantity >= productData.stockCount}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">{productData.stockCount} items available</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 gradient-coral-purple text-white hover:opacity-90 text-lg py-6"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart - ${productData.price * quantity}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`py-6 ${isWishlisted ? "text-red-500 border-red-500" : ""}`}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
                </Button>
                <Button variant="outline" size="lg" className="py-6 bg-transparent">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
              <Button variant="outline" size="lg" className="w-full py-6 text-lg bg-transparent">
                Buy Now
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-border">
              <div className="text-center">
                <Truck className="h-8 w-8 text-[#0d8bf3] mx-auto mb-2" />
                <p className="text-sm font-semibold text-foreground">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders over $50</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 text-[#0d8bf3] mx-auto mb-2" />
                <p className="text-sm font-semibold text-foreground">2 Year Warranty</p>
                <p className="text-xs text-muted-foreground">Full coverage</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-8 w-8 text-[#0d8bf3] mx-auto mb-2" />
                <p className="text-sm font-semibold text-foreground">30-Day Returns</p>
                <p className="text-xs text-muted-foreground">No questions asked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="features" className="mb-16">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({productData.reviewCount})</TabsTrigger>
            <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
          </TabsList>

          <TabsContent value="features" className="mt-8">
            <Card className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-6 text-foreground">Product Features</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {productData.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-[#0d8bf3] flex-shrink-0" />
                    <span className="font-sans text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-6" />
              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-serif font-bold mb-2 text-foreground">Specifications</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>Brand: {productData.brand}</li>
                    <li>SKU: {productData.sku}</li>
                    <li>Category: {productData.category}</li>
                    <li>In Stock: {productData.inStock ? "Yes" : "No"}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-serif font-bold mb-2 text-foreground">What's Included</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>{productData.name}</li>
                    <li>Care Instructions</li>
                    <li>Authenticity Certificate</li>
                    <li>Premium Gift Box</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <Card className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-serif font-bold text-foreground">Customer Reviews</h3>
                <Button className="gradient-coral-purple text-white">Write a Review</Button>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[#0d8bf3] mb-2">{productData.rating}</div>
                  <div className="flex justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(productData.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground">Based on {productData.reviewCount} reviews</p>
                </div>

                <div className="col-span-2">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <div key={stars} className="flex items-center gap-4 mb-2">
                      <span className="text-sm w-8">{stars}★</span>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-yellow-400 h-2 rounded-full"
                          style={{
                            width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 5 : stars === 2 ? 3 : 2}%`,
                          }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">
                        {stars === 5 ? 87 : stars === 4 ? 25 : stars === 3 ? 6 : stars === 2 ? 4 : 2}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarFallback>
                          {review.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <h4 className="font-semibold text-foreground">{review.name}</h4>
                          {review.verified && (
                            <Badge variant="outline" className="text-xs">
                              Verified Purchase
                            </Badge>
                          )}
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <h5 className="font-semibold mb-2 text-foreground">{review.title}</h5>
                        <p className="text-muted-foreground mb-3">{review.content}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <button className="hover:text-[#0d8bf3]">Helpful ({review.helpful})</button>
                          <button className="hover:text-[#0d8bf3]">Reply</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="shipping" className="mt-8">
            <Card className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-6 text-foreground">Shipping & Returns</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-serif font-bold mb-4 text-foreground">Shipping Information</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <Truck className="h-5 w-5 text-[#0d8bf3] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Free Standard Shipping</p>
                        <p className="text-sm">On orders over $50 • 5-7 business days</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Zap className="h-5 w-5 text-[#ff6f61] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Express Shipping - $15</p>
                        <p className="text-sm">2-3 business days</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Zap className="h-5 w-5 text-[#9b59b6] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Next Day Delivery - $25</p>
                        <p className="text-sm">Order by 2 PM for next day delivery</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-serif font-bold mb-4 text-foreground">Returns & Exchanges</h4>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <RotateCcw className="h-5 w-5 text-[#0d8bf3] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">30-Day Returns</p>
                        <p className="text-sm">Free returns on all orders</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-[#0d8bf3] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">2-Year Warranty</p>
                        <p className="text-sm">Full manufacturer warranty included</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section>
          <h2 className="text-3xl font-serif font-bold mb-8 text-foreground">You Might Also Like</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <Card
                key={product.id}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">({product.rating})</span>
                  </div>
                  <h3 className="font-serif font-bold mb-2 text-foreground">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#0d8bf3]">${product.price}</span>
                    <Button size="sm" className="gradient-coral-purple text-white hover:opacity-90">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
