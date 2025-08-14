"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageCircle, X, Send, Bot, User, ShoppingCart, Star, ExternalLink, Zap } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"
import { toast } from "sonner"

const productDatabase = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 299,
    originalPrice: 399,
    category: "Electronics",
    rating: 4.8,
    reviews: 124,
    image: "/premium-wireless-headphones.jpeg",
    description:
      "Experience crystal-clear audio with advanced noise cancellation, 30-hour battery life, and premium materials.",
    features: ["Active Noise Cancellation", "30-hour battery", "Bluetooth 5.0", "Quick charge"],
    colors: ["Black", "White", "Blue"],
    inStock: true,
    tags: ["wireless", "headphones", "audio", "music", "bluetooth", "noise cancellation", "sound", "earphones"],
  },
  {
    id: 2,
    name: "Luxury Leather Handbag",
    price: 189,
    category: "Fashion",
    rating: 4.9,
    reviews: 89,
    image: "/luxury-leather-handbag.jpeg",
    description: "Elegant black leather handbag with premium buckle straps and spacious interior.",
    features: ["Genuine leather", "Multiple compartments", "Adjustable straps", "Premium hardware"],
    colors: ["Black", "Brown", "Tan"],
    inStock: true,
    tags: ["handbag", "leather", "fashion", "luxury", "accessories", "women", "purse", "bag", "bags"],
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
    description: "Advanced fitness tracking with heart rate monitoring, GPS, and 7-day battery life.",
    features: ["Heart rate monitor", "GPS tracking", "7-day battery", "Water resistant", "Sleep tracking"],
    colors: ["Black", "Silver", "Rose Gold"],
    inStock: true,
    tags: ["smartwatch", "fitness", "health", "tracking", "sports", "wearable"],
  },
  {
    id: 4,
    name: "Premium Black T-Shirt",
    price: 45,
    category: "Fashion",
    rating: 4.6,
    reviews: 156,
    image: "/premium-black-tshirt.jpeg",
    description: "Premium cotton t-shirt with perfect fit and superior comfort for everyday wear.",
    features: ["100% Premium Cotton", "Pre-shrunk", "Comfortable fit", "Durable construction"],
    colors: ["Black", "White", "Gray"],
    inStock: true,
    tags: ["tshirt", "shirt", "clothing", "cotton", "casual", "men", "fashion", "apparel"],
  },
  {
    id: 5,
    name: "Designer Casual Shirt",
    price: 89,
    originalPrice: 120,
    category: "Fashion",
    rating: 4.8,
    reviews: 92,
    image: "/premium-casual-shirt.jpeg",
    description: "Stylish casual shirt perfect for both professional and casual occasions.",
    features: ["Wrinkle-resistant", "Breathable fabric", "Modern fit", "Easy care"],
    colors: ["Blue", "White", "Light Gray"],
    inStock: true,
    tags: ["shirt", "casual", "professional", "men", "fashion", "clothing", "button-up"],
  },
  {
    id: 6,
    name: "Leather Travel Bag",
    price: 159,
    category: "Fashion",
    rating: 4.7,
    reviews: 78,
    image: "/casual-shopping-outfit.jpeg",
    description: "Spacious leather travel bag perfect for weekend trips and daily commutes.",
    features: ["Genuine leather", "Multiple pockets", "Adjustable strap", "Laptop compartment"],
    colors: ["Brown", "Black", "Tan"],
    inStock: true,
    tags: ["bag", "travel", "leather", "luggage", "accessories", "men", "bags", "briefcase"],
  },
  {
    id: 7,
    name: "Executive Business Suit",
    price: 299,
    originalPrice: 450,
    category: "Fashion",
    rating: 4.9,
    reviews: 67,
    image: "/executive-business-suit.jpeg",
    description: "Professional navy blue business suit with modern tailoring and premium fabric.",
    features: ["Wool blend", "Modern fit", "Wrinkle resistant", "Professional tailoring"],
    colors: ["Navy", "Charcoal", "Black"],
    inStock: true,
    tags: ["suit", "business", "formal", "professional", "men", "clothing", "jacket"],
  },
  {
    id: 8,
    name: "Designer Wardrobe Collection",
    price: 199,
    originalPrice: 299,
    category: "Fashion",
    rating: 4.8,
    reviews: 134,
    image: "/designer-wardrobe.jpeg",
    description: "Curated collection of premium clothing items for the modern professional.",
    features: ["Premium fabrics", "Versatile pieces", "Modern styling", "Complete wardrobe"],
    colors: ["Mixed", "Various"],
    inStock: true,
    tags: ["wardrobe", "collection", "clothing", "fashion", "professional", "shirts", "suits"],
  },
]

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  products?: typeof productDatabase
}

interface ChatbotProps {
  className?: string
  isOpen?: boolean
  onClose?: () => void
}

export default function Chatbot({ className, isOpen: externalIsOpen, onClose }: ChatbotProps) {
  const [chatHistory, setChatHistory] = useState<Message[]>([])
  const [userSession, setUserSession] = useState({
    id: Math.random().toString(36).substr(2, 9),
    startTime: new Date(),
    queries: 0,
    satisfaction: null as number | null,
  })
  const [showHumanHandoff, setShowHumanHandoff] = useState(false)
  const [userPreferences, setUserPreferences] = useState({
    language: "en",
    currency: "USD",
    previousPurchases: [] as string[],
    browsingHistory: [] as string[],
  })

  const detectIntent = (message: string) => {
    const intents = {
      product_search: ["show", "find", "looking for", "search", "want", "need"],
      pricing: ["price", "cost", "expensive", "cheap", "discount", "sale"],
      sizing: ["size", "fit", "measurements", "chart", "large", "small"],
      shipping: ["shipping", "delivery", "ship", "send", "arrive"],
      returns: ["return", "exchange", "refund", "send back"],
      support: ["help", "problem", "issue", "complaint", "support"],
      account: ["account", "login", "register", "password", "profile"],
      order_status: ["order", "track", "status", "where is", "when will"],
      payment: ["payment", "pay", "card", "paypal", "checkout"],
      recommendations: ["recommend", "suggest", "best", "popular", "trending"],
    }

    const lowerMessage = message.toLowerCase()
    const detectedIntents = []

    for (const [intent, keywords] of Object.entries(intents)) {
      const confidence = keywords.filter((keyword) => lowerMessage.includes(keyword)).length / keywords.length
      if (confidence > 0) {
        detectedIntents.push({ intent, confidence })
      }
    }

    return detectedIntents.sort((a, b) => b.confidence - a.confidence)
  }

  const getPersonalizedRecommendations = (userQuery: string, previousInteractions: Message[]) => {
    const userInterests = previousInteractions
      .filter((msg) => msg.type === "user")
      .map((msg) => msg.content.toLowerCase())
      .join(" ")

    const categoryScores = {
      electronics: 0,
      fashion: 0,
      accessories: 0,
    }

    // Analyze user interests
    if (userInterests.includes("tech") || userInterests.includes("electronic")) categoryScores.electronics += 2
    if (userInterests.includes("fashion") || userInterests.includes("clothing")) categoryScores.fashion += 2
    if (userInterests.includes("bag") || userInterests.includes("watch")) categoryScores.accessories += 2

    // Get top category
    const topCategory = Object.entries(categoryScores).sort(([, a], [, b]) => b - a)[0][0]

    return productDatabase
      .filter((product) => product.category.toLowerCase().includes(topCategory))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)
  }

  const generateUpsellSuggestions = (currentProduct: (typeof productDatabase)[0]) => {
    const suggestions = []

    // Price-based upselling
    const higherPriced = productDatabase.filter(
      (p) =>
        p.category === currentProduct.category &&
        p.price > currentProduct.price &&
        p.price <= currentProduct.price * 1.5,
    )

    // Cross-selling based on category
    const complementary = productDatabase.filter((p) => {
      if (currentProduct.category === "Electronics" && p.category === "Fashion") return true
      if (currentProduct.category === "Fashion" && p.category === "Fashion") return true
      return false
    })

    return [...higherPriced.slice(0, 2), ...complementary.slice(0, 2)]
  }

  const generateAdvancedBotResponse = (
    userMessage: string,
    context: Message[],
  ): { content: string; products?: typeof productDatabase; requiresHuman?: boolean } => {
    const intents = detectIntent(userMessage)
    const primaryIntent = intents[0]?.intent || "general"

    // Increment query count
    setUserSession((prev) => ({ ...prev, queries: prev.queries + 1 }))

    // Complex query detection for human handoff
    const complexityIndicators = [
      "legal",
      "lawsuit",
      "attorney",
      "court",
      "sue",
      "medical",
      "allergic",
      "health condition",
      "custom order",
      "bulk order over",
      "wholesale pricing",
      "damaged package",
      "missing order",
      "wrong item",
      "speak to manager",
      "escalate",
      "supervisor",
    ]

    const isComplex = complexityIndicators.some((indicator) => userMessage.toLowerCase().includes(indicator))

    if (isComplex || userSession.queries > 10) {
      return {
        content:
          "I understand this is a complex inquiry that requires specialized assistance. Let me connect you with one of our human specialists who can provide personalized help.\n\n🔄 Transferring to human agent...\n📞 Or call (555) 123-4567 for immediate assistance\n💬 Average wait time: 2-3 minutes",
        requiresHuman: true,
      }
    }

    // Enhanced responses based on intent and context
    switch (primaryIntent) {
      case "product_search":
        const searchResults = searchProducts(userMessage)
        const recommendations = getPersonalizedRecommendations(userMessage, context)

        if (searchResults.length > 0) {
          return {
            content: `Found ${searchResults.length} products matching your search. Based on your interests, I've also included some personalized recommendations:`,
            products: [...searchResults, ...recommendations].slice(0, 6),
          }
        }
        break

      case "recommendations":
        const trendingProducts = productDatabase.sort((a, b) => b.rating - a.rating).slice(0, 4)

        return {
          content:
            "Here are my top recommendations based on customer ratings, current trends, and your browsing pattern:\n\n⭐ Highest rated products\n🔥 Currently trending\n💎 Premium quality guaranteed\n\nEach item comes with our satisfaction guarantee!",
          products: trendingProducts,
        }

      // ... existing cases remain the same ...

      default:
        // Fallback with smart suggestions
        const smartSuggestions = getPersonalizedRecommendations(userMessage, context)
        return {
          content: `I'm here to help! Based on our conversation, you might be interested in:\n\n🎯 Personalized recommendations\n💡 Smart suggestions based on your preferences\n🛍️ Popular items in your interest areas\n\nWhat specific information can I provide?`,
          products: smartSuggestions,
        }
    }

    return generateBotResponse(userMessage) // Fallback to existing logic
  }

  const trackUserInteraction = (query: string, response: string, satisfaction?: number) => {
    const interaction = {
      sessionId: userSession.id,
      timestamp: new Date(),
      query,
      response,
      intent: detectIntent(query)[0]?.intent || "unknown",
      satisfaction,
      responseTime: Date.now() - userSession.startTime.getTime(),
    }

    // In a real implementation, this would send to analytics service
    console.log("Analytics:", interaction)
  }

  const handleAdvancedSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setChatHistory((prev) => [...prev, userMessage])

    const currentInput = inputValue
    setInputValue("")
    setIsTyping(true)

    setTimeout(async () => {
      const response = generateAdvancedBotResponse(currentInput, messages)

      if (response.requiresHuman) {
        setShowHumanHandoff(true)
      }

      await streamResponse(response.content, response.products)
      trackUserInteraction(currentInput, response.content)
    }, 800)
  }

  const HumanHandoffModal = () =>
    showHumanHandoff && (
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 rounded-lg">
        <Card className="p-6 m-4 max-w-sm">
          <h3 className="font-bold text-lg mb-4">Connect with Human Agent</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Our AI has identified that you need specialized assistance. Would you like to connect with a human agent?
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setShowHumanHandoff(false)
                // In real implementation, would initiate human chat
                toast.success("Connecting to human agent...")
              }}
              className="flex-1"
            >
              Yes, Connect
            </Button>
            <Button variant="outline" onClick={() => setShowHumanHandoff(false)} className="flex-1">
              Continue with AI
            </Button>
          </div>
        </Card>
      </div>
    )
  const [internalIsOpen, setInternalIsOpen] = useState(false)
  
  // Use external state if provided, otherwise use internal state
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen
  const setIsOpen = externalIsOpen !== undefined ? (onClose || (() => {})) : setInternalIsOpen
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "Hello! I'm your VibrantShop AI assistant. I can help you find products, answer questions about our inventory, and provide detailed product information. What are you looking for today?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [streamingMessage, setStreamingMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCartStore()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, streamingMessage])

  const searchProducts = (query: string) => {
    const lowerQuery = query.toLowerCase()

    // Handle specific product category queries
    const categoryMappings: { [key: string]: string[] } = {
      bag: ["bag", "handbag", "purse", "briefcase", "travel", "luggage"],
      bags: ["bag", "handbag", "purse", "briefcase", "travel", "luggage"],
      shirt: ["shirt", "tshirt", "clothing", "apparel", "casual", "button-up"],
      shirts: ["shirt", "tshirt", "clothing", "apparel", "casual", "button-up"],
      headphone: ["headphone", "audio", "sound", "music", "wireless"],
      headphones: ["headphone", "audio", "sound", "music", "wireless"],
      watch: ["watch", "smartwatch", "fitness", "wearable"],
      suit: ["suit", "business", "formal", "professional", "jacket"],
      clothing: ["shirt", "suit", "clothing", "apparel", "fashion"],
      fashion: ["fashion", "clothing", "apparel", "accessories"],
      electronics: ["electronics", "headphone", "watch", "smart", "wireless"],
    }

    // Check for direct category matches
    for (const [key, synonyms] of Object.entries(categoryMappings)) {
      if (lowerQuery.includes(key)) {
        return productDatabase.filter((product) => {
          const searchableText =
            `${product.name} ${product.description} ${product.category} ${product.tags.join(" ")}`.toLowerCase()
          return synonyms.some((synonym) => searchableText.includes(synonym))
        })
      }
    }

    // Fallback to general search with improved logic
    const searchTerms = lowerQuery.split(" ").filter((term) => term.length > 1) // Reduced from 2 to 1

    return productDatabase.filter((product) => {
      const searchableText =
        `${product.name} ${product.description} ${product.category} ${product.tags.join(" ")}`.toLowerCase()
      return searchTerms.some(
        (term) =>
          searchableText.includes(term) ||
          product.name.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term),
      )
    })
  }

  const generateBotResponse = (userMessage: string): { content: string; products?: typeof productDatabase } => {
    const lowerMessage = userMessage.toLowerCase()

    // Careers - Job Opportunities
    if (
      lowerMessage.includes("job") ||
      lowerMessage.includes("career") ||
      lowerMessage.includes("hiring") ||
      lowerMessage.includes("work") ||
      lowerMessage.includes("employment")
    ) {
      return {
        content:
          "We're always looking for talented individuals to join our VibrantShop family!\n\n💼 CURRENT OPENINGS:\n• Customer Service Representative\n• E-commerce Specialist\n• Marketing Coordinator\n• Warehouse Associate\n• UI/UX Designer\n\n📋 HOW TO APPLY:\n1. Visit our Careers page\n2. Submit your resume and cover letter\n3. Complete our online application\n4. HR will contact qualified candidates within 5-7 business days\n\n📧 Questions? Email careers@vibrantshop.com\n🌟 We offer competitive salaries, health benefits, and growth opportunities!",
      }
    }

    if (
      lowerMessage.includes("application process") ||
      lowerMessage.includes("how to apply") ||
      lowerMessage.includes("interview")
    ) {
      return {
        content:
          "Our hiring process is designed to be thorough yet efficient:\n\n📝 APPLICATION STEPS:\n1. Online application submission\n2. Resume and portfolio review (2-3 days)\n3. Phone/video screening (30 minutes)\n4. In-person/virtual interview (1 hour)\n5. Reference checks\n6. Job offer and onboarding\n\n⏰ TIMELINE:\n• Initial response: 5-7 business days\n• Complete process: 2-3 weeks\n\n💡 TIPS:\n• Tailor your resume to the specific role\n• Research our company values\n• Prepare examples of your achievements\n\nQuestions about a specific position? Contact careers@vibrantshop.com",
      }
    }

    if (
      lowerMessage.includes("company culture") ||
      lowerMessage.includes("work environment") ||
      lowerMessage.includes("benefits")
    ) {
      return {
        content:
          "VibrantShop is committed to creating an inclusive, innovative workplace:\n\n🌟 OUR CULTURE:\n• Collaborative team environment\n• Innovation and creativity encouraged\n• Work-life balance priority\n• Continuous learning opportunities\n• Diversity and inclusion focus\n\n🎁 BENEFITS PACKAGE:\n• Competitive salary and bonuses\n• Health, dental, and vision insurance\n• 401(k) with company matching\n• Paid time off and holidays\n• Employee discount program\n• Professional development budget\n• Flexible work arrangements\n\n🏢 OFFICE PERKS:\n• Modern workspace in San Francisco\n• Free snacks and beverages\n• Team building events\n• Wellness programs\n\nWant to learn more? Visit our Careers page or email careers@vibrantshop.com",
      }
    }

    if (
      lowerMessage.includes("internship") ||
      lowerMessage.includes("intern") ||
      lowerMessage.includes("student opportunity")
    ) {
      return {
        content:
          "We offer exciting internship opportunities for students and recent graduates:\n\n🎓 INTERNSHIP PROGRAMS:\n• Summer Internship (12 weeks)\n• Part-time Academic Year Internships\n• Co-op Programs\n• Graduate Trainee Positions\n\n📚 DEPARTMENTS:\n• Marketing and Social Media\n• E-commerce and Analytics\n• Customer Experience\n• Product Development\n• Operations and Supply Chain\n\n💰 COMPENSATION:\n• Competitive hourly rates\n• Mentorship program\n• Networking opportunities\n• Potential for full-time offers\n\n📅 APPLICATION DEADLINES:\n• Summer: March 1st\n• Fall: July 1st\n• Spring: November 1st\n\nApply at careers@vibrantshop.com with 'Internship Application' in the subject line.",
      }
    }

    // Feedback - Customer Feedback
    if (
      lowerMessage.includes("feedback") ||
      lowerMessage.includes("suggestion") ||
      lowerMessage.includes("improve") ||
      lowerMessage.includes("recommend")
    ) {
      return {
        content:
          "We value your feedback and use it to continuously improve our service!\n\n💭 WAYS TO SHARE FEEDBACK:\n• Online feedback form on our website\n• Email: feedback@vibrantshop.com\n• Phone: (555) 123-4567\n• Live chat (available 24/7)\n• Social media channels\n\n📝 FEEDBACK CATEGORIES:\n• Product quality and selection\n• Website user experience\n• Customer service\n• Shipping and delivery\n• Pricing and promotions\n• New feature suggestions\n\n⚡ RESPONSE TIME:\n• Acknowledgment: Within 24 hours\n• Detailed response: 2-3 business days\n• Implementation updates: Monthly newsletter\n\n🎁 FEEDBACK REWARDS:\n• 5% discount for detailed feedback\n• Monthly drawing for $50 gift card\n• Beta testing opportunities for new features",
      }
    }

    if (
      lowerMessage.includes("complaint") ||
      lowerMessage.includes("problem") ||
      lowerMessage.includes("issue") ||
      lowerMessage.includes("dissatisfied")
    ) {
      return {
        content:
          "We sincerely apologize for any issues you've experienced. Let's resolve this quickly:\n\n🚨 IMMEDIATE ASSISTANCE:\n• Call: (555) 123-4567 (24/7 support)\n• Email: complaints@vibrantshop.com\n• Live chat: Click the chat icon\n• Priority support ticket system\n\n📋 COMPLAINT PROCESS:\n1. Describe the issue in detail\n2. Provide order number (if applicable)\n3. Include photos/screenshots if relevant\n4. Our team investigates within 24 hours\n5. Resolution provided within 48 hours\n\n💯 OUR COMMITMENT:\n• Full refund or replacement guarantee\n• Expedited shipping for replacements\n• Follow-up to ensure satisfaction\n• Process improvements based on feedback\n\n🎯 ESCALATION:\nIf not satisfied with initial response, ask to speak with a supervisor or email management@vibrantshop.com",
      }
    }

    if (lowerMessage.includes("review") || lowerMessage.includes("rating") || lowerMessage.includes("testimonial")) {
      return {
        content:
          "Thank you for considering leaving a review! Customer reviews help other shoppers make informed decisions:\n\n⭐ WHERE TO LEAVE REVIEWS:\n• Product pages on our website\n• Google Business Profile\n• Trustpilot\n• Facebook page\n• Email review invitations after purchase\n\n📝 REVIEW GUIDELINES:\n• Be honest and specific\n• Include product photos if possible\n• Mention sizing, quality, and value\n• Share your overall experience\n\n🎁 REVIEW INCENTIVES:\n• 10% off next purchase for verified reviews\n• Entry into monthly $100 gift card drawing\n• Early access to new product launches\n• VIP customer status benefits\n\n📧 Need help writing a review? Email reviews@vibrantshop.com and we'll guide you through the process!",
      }
    }

    if (
      lowerMessage.includes("survey") ||
      lowerMessage.includes("questionnaire") ||
      lowerMessage.includes("customer satisfaction")
    ) {
      return {
        content:
          "We regularly conduct customer satisfaction surveys to improve our service:\n\n📊 SURVEY OPPORTUNITIES:\n• Post-purchase satisfaction surveys\n• Quarterly customer experience surveys\n• Product development feedback sessions\n• Website usability testing\n• Focus groups for new initiatives\n\n⏰ SURVEY DETAILS:\n• Duration: 5-10 minutes\n• Frequency: Quarterly or after major purchases\n• Anonymous and confidential\n• Results shared in transparency reports\n\n🎁 PARTICIPATION REWARDS:\n• $5 store credit for completed surveys\n• Entry into quarterly prize drawings\n• Exclusive preview of survey results\n• Input on future product selections\n\n📧 To participate in our next survey, email surveys@vibrantshop.com or watch for email invitations!",
      }
    }

    if (lowerMessage.includes("size") && (lowerMessage.includes("available") || lowerMessage.includes("have"))) {
      return {
        content:
          "All our products are available in multiple sizes:\n\nClothing: XS, S, M, L, XL, XXL\nShoes: US 6-13 (EU 36-47)\nAccessories: One size fits most\n\nFor specific size availability, please check the product page or contact us at support@vibrantshop.com. Would you like me to show you a specific product?",
      }
    }

    if (lowerMessage.includes("color") && (lowerMessage.includes("available") || lowerMessage.includes("more"))) {
      return {
        content:
          "Most of our products come in multiple color options:\n\nHeadphones: Black, White, Blue\nHandbags: Black, Brown, Tan\nWatches: Black, Silver, Rose Gold\nClothing: Various colors per item\n\nCheck individual product pages for complete color selections. Which product are you interested in?",
      }
    }

    if (lowerMessage.includes("stock") || lowerMessage.includes("available") || lowerMessage.includes("in stock")) {
      return {
        content:
          "Good news! All our featured products are currently in stock and ready to ship:\n\n✅ Same-day processing for orders placed before 2 PM\n✅ Real-time inventory updates\n✅ Automatic notifications if items become unavailable\n\nWould you like me to check a specific product for you?",
      }
    }

    if (lowerMessage.includes("notify") || lowerMessage.includes("back in stock")) {
      return {
        content:
          "I can help you set up stock notifications:\n\n1. Create an account or sign in\n2. Visit the product page\n3. Click 'Notify When Available'\n4. We'll email you when it's back in stock\n\nAlternatively, contact support@vibrantshop.com with your email and desired product. What item are you waiting for?",
      }
    }

    if (lowerMessage.includes("limited edition") || lowerMessage.includes("exclusive")) {
      return {
        content:
          "Our Executive Business Suit and Designer Wardrobe Collection are limited edition items with exclusive designs. These premium pieces feature:\n\n🌟 Limited production runs\n🌟 Exclusive materials and craftsmanship\n🌟 Certificate of authenticity\n\nWould you like to see our limited edition collection?",
        products: productDatabase.filter((p) => p.name.includes("Executive") || p.name.includes("Designer")),
      }
    }

    // 2. Size & Fit Help
    if (
      lowerMessage.includes("size chart") ||
      lowerMessage.includes("sizing") ||
      lowerMessage.includes("measurements")
    ) {
      return {
        content:
          'Here\'s our comprehensive size guide:\n\n📏 CLOTHING SIZES:\nXS: Chest 32-34", Waist 26-28"\nS: Chest 34-36", Waist 28-30"\nM: Chest 36-38", Waist 30-32"\nL: Chest 38-40", Waist 32-34"\nXL: Chest 40-42", Waist 34-36"\n\n👟 SHOE SIZES:\nUS 7 = EU 40, US 8 = EU 41, US 9 = EU 42\n\n📐 HOW TO MEASURE:\n1. Use a soft measuring tape\n2. Measure over undergarments\n3. Keep tape snug but not tight\n\nNeed help with a specific size?',
      }
    }

    if (
      lowerMessage.includes("true to fit") ||
      lowerMessage.includes("run small") ||
      lowerMessage.includes("run large")
    ) {
      return {
        content:
          "Our sizing is designed to be true to fit:\n\n✅ Standard US sizing for all clothing\n✅ European sizing for shoes with US conversion\n✅ Customer reviews include fit feedback\n✅ 95% of customers find our sizes accurate\n\nIf you're between sizes, we recommend sizing up for comfort. Free exchanges available within 30 days!",
      }
    }

    if (lowerMessage.includes("custom tailoring") || lowerMessage.includes("alterations")) {
      return {
        content:
          "We offer professional tailoring services:\n\n✂️ AVAILABLE ALTERATIONS:\n• Hem adjustments\n• Waist and sleeve modifications\n• Length adjustments\n• Custom fitting\n\n💰 PRICING:\n• Basic alterations: $15-25\n• Complex modifications: $30-50\n• Rush service available (+50%)\n\nContact support@vibrantshop.com to arrange tailoring consultation.",
      }
    }

    // 3. Pricing & Discounts
    if (lowerMessage.includes("student discount") || lowerMessage.includes("student")) {
      return {
        content:
          "Yes! We offer student discounts:\n\n🎓 15% OFF for verified students\n🎓 Valid student ID or .edu email required\n🎓 Applies to all regular-priced items\n🎓 Cannot combine with other offers\n\nTo verify: Email support@vibrantshop.com with your student ID or use your .edu email address during checkout.",
      }
    }

    if (lowerMessage.includes("bulk discount") || lowerMessage.includes("wholesale")) {
      return {
        content:
          "We offer attractive bulk pricing:\n\n📦 BULK DISCOUNTS:\n• 5-9 items: 10% off\n• 10-19 items: 15% off\n• 20+ items: 20% off\n• Corporate orders: Custom pricing\n\n💼 BUSINESS ACCOUNTS:\n• Net 30 payment terms\n• Dedicated account manager\n• Priority customer service\n\nContact sales@vibrantshop.com for bulk orders.",
      }
    }

    if (
      lowerMessage.includes("coupon") ||
      lowerMessage.includes("promo code") ||
      lowerMessage.includes("discount code")
    ) {
      return {
        content:
          "Here's how to use discount codes:\n\n🎟️ AT CHECKOUT:\n1. Add items to cart\n2. Proceed to checkout\n3. Enter code in 'Promo Code' field\n4. Click 'Apply' to see discount\n\n📱 CURRENT CODES:\n• WELCOME10: 10% off first order\n• FREESHIP: Free shipping over $25\n• SAVE20: 20% off orders over $100\n\nCodes cannot be combined. One per order.",
      }
    }

    // 4. Order Placement
    if (
      lowerMessage.includes("place order") ||
      lowerMessage.includes("how to order") ||
      lowerMessage.includes("checkout")
    ) {
      return {
        content:
          "Ordering is simple and secure:\n\n🛒 EASY CHECKOUT PROCESS:\n1. Browse and add items to cart\n2. Review your cart\n3. Enter shipping information\n4. Choose payment method\n5. Confirm and place order\n\n📧 You'll receive:\n• Order confirmation email\n• Shipping notification\n• Tracking information\n\nNo account required, but creating one saves your info for faster future orders!",
      }
    }

    if (lowerMessage.includes("without account") || lowerMessage.includes("guest checkout")) {
      return {
        content:
          "Yes! You can order as a guest:\n\n👤 GUEST CHECKOUT:\n✅ No account creation required\n✅ Same secure payment processing\n✅ Email confirmation provided\n✅ Order tracking available\n\n💡 ACCOUNT BENEFITS:\n• Faster future checkouts\n• Order history tracking\n• Exclusive member offers\n• Wishlist and favorites\n\nYour choice - both options are fully supported!",
      }
    }

    // 5. Payment & Checkout
    if (lowerMessage.includes("payment") || lowerMessage.includes("pay") || lowerMessage.includes("card")) {
      return {
        content:
          "We accept all major payment methods:\n\n💳 CREDIT/DEBIT CARDS:\n• Visa, Mastercard, American Express\n• Discover, JCB, Diners Club\n\n📱 DIGITAL WALLETS:\n• PayPal, Apple Pay, Google Pay\n• Shop Pay, Amazon Pay\n\n💰 OTHER OPTIONS:\n• Buy now, pay later (Klarna, Afterpay)\n• Bank transfers for large orders\n• Gift cards and store credit\n\nAll payments are secured with 256-bit SSL encryption.",
      }
    }

    if (
      lowerMessage.includes("cash on delivery") ||
      lowerMessage.includes("cod") ||
      lowerMessage.includes("pay on delivery")
    ) {
      return {
        content:
          "Cash on Delivery (COD) is available in select areas:\n\n📦 COD AVAILABILITY:\n✅ Major cities and metro areas\n✅ $5 COD processing fee applies\n✅ Maximum order value: $500\n✅ Exact change required\n\n🚚 DELIVERY PROCESS:\n1. Place order and select COD\n2. Confirm delivery address\n3. Pay driver upon delivery\n4. Receive receipt and products\n\nEnter your zip code at checkout to check COD availability.",
      }
    }

    if (lowerMessage.includes("safe") || lowerMessage.includes("secure") || lowerMessage.includes("security")) {
      return {
        content:
          "Your payment security is our top priority:\n\n🔒 SECURITY FEATURES:\n• 256-bit SSL encryption\n• PCI DSS compliant processing\n• Fraud detection systems\n• Secure tokenization\n\n🛡️ WE NEVER STORE:\n• Full credit card numbers\n• CVV codes\n• Banking passwords\n\n✅ TRUSTED BY:\n• 50,000+ satisfied customers\n• A+ Better Business Bureau rating\n• Verified by major payment processors\n\nYour financial information is completely safe with us.",
      }
    }

    // 6. Shipping & Delivery
    if (lowerMessage.includes("free shipping") || lowerMessage.includes("shipping cost")) {
      return {
        content:
          "Here are our shipping options and costs:\n\n🚚 FREE SHIPPING:\n• Orders over $50 (Standard 5-7 days)\n• No minimum for VIP members\n\n💨 PAID SHIPPING:\n• Standard: $5.99 (5-7 business days)\n• Express: $14.99 (2-3 business days)\n• Next-Day: $24.99 (order by 2 PM)\n• International: Starting at $19.99\n\n📦 All orders include tracking and insurance at no extra cost!",
      }
    }

    if (lowerMessage.includes("track") || lowerMessage.includes("tracking")) {
      return {
        content:
          "Tracking your order is easy:\n\n📱 TRACKING OPTIONS:\n1. Check email for tracking link\n2. Visit our Order Status page\n3. Text updates (opt-in during checkout)\n4. Call customer service\n\n📦 TRACKING UPDATES:\n• Order confirmed\n• Processing\n• Shipped with carrier\n• Out for delivery\n• Delivered\n\nTracking numbers are sent within 24 hours of shipment. Need help finding your tracking info?",
      }
    }

    if (lowerMessage.includes("express") || lowerMessage.includes("same day") || lowerMessage.includes("rush")) {
      return {
        content:
          "We offer expedited shipping options:\n\n⚡ RUSH DELIVERY:\n• Same-Day: $39.99 (select cities, order by 12 PM)\n• Next-Day: $24.99 (order by 2 PM)\n• 2-Day Express: $14.99\n\n🏙️ SAME-DAY CITIES:\n• New York, Los Angeles, Chicago\n• San Francisco, Miami, Dallas\n• More cities being added\n\n📞 For urgent orders, call (555) 123-4567 and we'll do our best to accommodate special requests!",
      }
    }

    // 7. Returns & Exchanges
    if (lowerMessage.includes("return") || lowerMessage.includes("refund") || lowerMessage.includes("exchange")) {
      return {
        content:
          "Our hassle-free return policy:\n\n📅 30-DAY RETURNS:\n✅ Full refund or exchange\n✅ Free return shipping\n✅ No restocking fees\n✅ Original packaging not required\n\n💰 REFUND PROCESS:\n1. Initiate return online or by phone\n2. Print prepaid return label\n3. Package and ship items\n4. Refund processed within 5-7 business days\n\n🔄 EXCHANGES:\n• Size/color exchanges prioritized\n• New item ships before return arrives\n• No additional shipping charges",
      }
    }

    if (lowerMessage.includes("damaged") || lowerMessage.includes("defective") || lowerMessage.includes("broken")) {
      return {
        content:
          "We're sorry to hear about a damaged item! Here's what to do:\n\n📸 IMMEDIATE STEPS:\n1. Take photos of damage\n2. Keep all packaging\n3. Contact us within 48 hours\n4. We'll arrange immediate replacement\n\n🚀 PRIORITY HANDLING:\n• Expedited replacement shipping\n• Full refund if preferred\n• No return shipping required for damaged items\n• Quality team investigates to prevent future issues\n\nContact support@vibrantshop.com or call (555) 123-4567 immediately.",
      }
    }

    // 8. Order Status & Modifications
    if (lowerMessage.includes("cancel") || lowerMessage.includes("cancel order")) {
      return {
        content:
          "Order cancellation is possible with timing:\n\n⏰ CANCELLATION WINDOW:\n• Within 1 hour: Automatic cancellation available\n• 1-24 hours: Contact customer service\n• After 24 hours: May have shipped, return instead\n\n📞 TO CANCEL:\n1. Call (555) 123-4567 immediately\n2. Have order number ready\n3. Confirm cancellation details\n\n💳 REFUNDS:\n• Immediate for non-processed orders\n• 3-5 business days for processed orders\n• Full refund including shipping costs",
      }
    }

    if (lowerMessage.includes("change order") || lowerMessage.includes("modify") || lowerMessage.includes("add item")) {
      return {
        content:
          "Order modifications depend on processing status:\n\n✏️ BEFORE PROCESSING (within 2 hours):\n• Add/remove items\n• Change shipping address\n• Update payment method\n• Modify shipping speed\n\n📦 AFTER PROCESSING:\n• Cannot modify shipped orders\n• Can place additional order\n• Can return unwanted items\n\n📞 For urgent changes, call (555) 123-4567 immediately with your order number.",
      }
    }

    // 9. Product Recommendations & Styling
    if (lowerMessage.includes("wedding") || lowerMessage.includes("formal event")) {
      return {
        content:
          "Perfect! Here are our wedding and formal event recommendations:\n\n👔 FOR MEN:\n• Executive Business Suit (Navy/Charcoal)\n• Premium dress shirts\n• Leather dress shoes\n• Silk ties and accessories\n\n👗 FOR WOMEN:\n• Elegant dresses and gowns\n• Designer handbags\n• Statement jewelry\n• Formal footwear\n\nWould you like me to show you our formal collection?",
        products: productDatabase.filter((p) => p.name.includes("Executive") || p.name.includes("Luxury")),
      }
    }

    if (
      lowerMessage.includes("trending") ||
      lowerMessage.includes("popular") ||
      lowerMessage.includes("best selling")
    ) {
      return {
        content:
          "Here are our trending and best-selling items this season:\n\n🔥 TOP SELLERS:\n1. Premium Wireless Headphones - Tech favorite\n2. Executive Business Suit - Professional choice\n3. Smart Fitness Watch - Health & wellness trend\n4. Luxury Leather Handbag - Timeless style\n\n📈 TRENDING NOW:\n• Sustainable fashion pieces\n• Smart wearable technology\n• Classic leather accessories\n• Professional workwear\n\nSee our trending collection below:",
        products: productDatabase.slice(0, 4),
      }
    }

    if (lowerMessage.includes("gift") || lowerMessage.includes("present")) {
      return {
        content:
          "Great gift ideas for every occasion:\n\n🎁 POPULAR GIFTS:\n• Tech lovers: Wireless Headphones, Smart Watch\n• Fashion enthusiasts: Handbags, Designer clothing\n• Professionals: Business suits, Leather accessories\n• Anyone: Gift cards ($25-$500)\n\n🎀 GIFT SERVICES:\n• Free gift wrapping\n• Personal message cards\n• Direct shipping to recipient\n• Gift receipts (no prices shown)\n\nWhat's the occasion and who are you shopping for?",
        products: productDatabase.filter((p) => p.rating >= 4.7),
      }
    }

    // 10. Account & Loyalty
    if (
      lowerMessage.includes("create account") ||
      lowerMessage.includes("sign up") ||
      lowerMessage.includes("register")
    ) {
      return {
        content:
          "Creating an account is quick and beneficial:\n\n📝 ACCOUNT BENEFITS:\n• Faster checkout process\n• Order history and tracking\n• Exclusive member discounts\n• Wishlist and favorites\n• Early access to sales\n\n🚀 SIGN UP PROCESS:\n1. Click 'Sign Up' in top menu\n2. Enter email and create password\n3. Verify email address\n4. Start shopping with benefits!\n\n🎉 WELCOME BONUS: 10% off your first order as a new member!",
      }
    }

    if (lowerMessage.includes("loyalty") || lowerMessage.includes("rewards") || lowerMessage.includes("points")) {
      return {
        content:
          "Join our VibrantShop Rewards program:\n\n⭐ EARN POINTS:\n• 1 point per $1 spent\n• 50 bonus points for account creation\n• 100 points for first purchase\n• Double points during special events\n\n🎁 REDEEM REWARDS:\n• 100 points = $5 off\n• 500 points = $25 off + free shipping\n• 1000 points = $50 off + VIP status\n\n👑 VIP BENEFITS:\n• Free shipping on all orders\n• Exclusive early access\n• Birthday discounts\n• Priority customer service",
      }
    }

    if (lowerMessage.includes("forgot password") || lowerMessage.includes("reset password")) {
      return {
        content:
          "Password reset is simple and secure:\n\n🔑 RESET STEPS:\n1. Go to login page\n2. Click 'Forgot Password'\n3. Enter your email address\n4. Check email for reset link\n5. Create new password\n\n📧 DIDN'T GET EMAIL?\n• Check spam/junk folder\n• Verify email address spelling\n• Wait 5-10 minutes for delivery\n• Contact support if still no email\n\n🔒 For security, reset links expire in 24 hours.",
      }
    }

    // Enhanced product search with "show me" queries
    if (lowerMessage.includes("show me") || lowerMessage.includes("find") || lowerMessage.includes("looking for")) {
      const searchResults = searchProducts(userMessage)
      if (searchResults.length > 0) {
        const queryTerm = userMessage.replace(/show me|find|looking for|i want|i need/gi, "").trim()
        return {
          content: `Here are ${searchResults.length} ${queryTerm || "products"} I found for you:`,
          products: searchResults,
        }
      } else {
        return {
          content: `I couldn't find any products matching "${userMessage}". Here are our popular items you might like:`,
          products: productDatabase.slice(0, 4),
        }
      }
    }

    // Direct product category queries
    const directSearchResults = searchProducts(userMessage)
    if (
      directSearchResults.length > 0 &&
      (lowerMessage.includes("bag") ||
        lowerMessage.includes("shirt") ||
        lowerMessage.includes("headphone") ||
        lowerMessage.includes("watch") ||
        lowerMessage.includes("suit") ||
        lowerMessage.includes("clothing"))
    ) {
      const productType = lowerMessage.includes("bag")
        ? "bags"
        : lowerMessage.includes("shirt")
          ? "shirts"
          : lowerMessage.includes("headphone")
            ? "headphones"
            : lowerMessage.includes("watch")
              ? "watches"
              : lowerMessage.includes("suit")
                ? "suits"
                : "products"

      return {
        content: `Here are our available ${productType} (${directSearchResults.length} items):`,
        products: directSearchResults,
      }
    }

    // Existing discount, price, contact, shipping logic remains the same...
    if (
      lowerMessage.includes("discount") ||
      lowerMessage.includes("sale") ||
      lowerMessage.includes("cheapest") ||
      lowerMessage.includes("lowest price") ||
      lowerMessage.includes("best deal") ||
      lowerMessage.includes("on sale")
    ) {
      const discountedProducts = productDatabase
        .filter((product) => product.originalPrice && product.originalPrice > product.price)
        .map((product) => ({
          ...product,
          discountPercent: Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100),
        }))
        .sort((a, b) => b.discountPercent - a.discountPercent)

      if (discountedProducts.length > 0) {
        const topDiscount = discountedProducts[0]
        const totalSavings = discountedProducts.reduce(
          (sum, product) => sum + (product.originalPrice! - product.price),
          0,
        )

        return {
          content: `Here are our highest discount products right now:\n\nBest Deal: ${topDiscount.name} - ${topDiscount.discountPercent}% OFF (Save $${topDiscount.originalPrice! - topDiscount.price})\n\nTotal available savings: $${totalSavings} across ${discountedProducts.length} sale items\n\nAll discounted products shown below:`,
          products: discountedProducts,
        }
      }
    }

    if (lowerMessage.includes("contact") || lowerMessage.includes("phone") || lowerMessage.includes("email")) {
      return {
        content:
          "Here's our contact information:\n\nEmail: support@vibrantshop.com\nPhone: +1 (555) 123-4567\nAddress: 123 Innovation Drive, San Francisco, CA 94105\n\nBusiness Hours:\nMonday - Friday: 9:00 AM - 6:00 PM PST\nSaturday: 10:00 AM - 4:00 PM PST\nSunday: Closed\n\nHow can I help you today?",
      }
    }

    // General search fallback
    const searchResults = searchProducts(userMessage)
    if (searchResults.length > 0) {
      return {
        content: `Found ${searchResults.length} products matching your search:`,
        products: searchResults,
      }
    }

    // Default helpful response
    return {
      content:
        'I can help you with:\n\nProducts: "Show me headphones" or "Find leather bags"\nSizing: "Size chart" or "Do you have size M?"\nOrders: "How to place order" or "Track my order"\nPayments: "Payment methods" or "Is it secure?"\nShipping: "Free shipping" or "Express delivery"\nReturns: "Return policy" or "How to exchange"\nAccount: "Create account" or "Loyalty program"\n\nWhat would you like to know?',
    }
  }

  const streamResponse = async (content: string, products?: typeof productDatabase) => {
    setStreamingMessage("")
    const words = content.split(" ")

    for (let i = 0; i < words.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 50))
      setStreamingMessage((prev) => prev + (i === 0 ? words[i] : " " + words[i]))
    }

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: content,
      products: products,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, botMessage])
    setStreamingMessage("")
    setIsTyping(false)
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = inputValue
    setInputValue("")
    setIsTyping(true)

    setTimeout(async () => {
      const response = generateBotResponse(currentInput)
      await streamResponse(response.content, response.products)
    }, 800)
  }

  const handleAddToCart = (product: (typeof productDatabase)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    toast.success(`${product.name} added to cart!`)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      <Button
        onClick={() => {
          if (externalIsOpen !== undefined) {
            // External state management
            if (onClose) onClose()
          } else {
            // Internal state management
            setInternalIsOpen(!internalIsOpen)
          }
        }}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl gradient-coral-purple text-white hover:opacity-90 transition-all duration-300 hover:scale-110 ${className}`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff6f61] rounded-full border-2 border-white animate-ping"></div>
      </Button>

      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-40 w-96 h-[600px] shadow-2xl border-2 border-[#0d8bf3]/20 bg-card animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between p-4 border-b border-border gradient-coral-purple text-white rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-10 h-10 border-2 border-white">
                  <AvatarFallback className="bg-white text-[#0d8bf3]">
                    <Bot className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-ping"></div>
              </div>
              <div>
                <h3 className="font-serif font-bold">VibrantShop AI</h3>
                <p className="text-xs text-white/80">Advanced AI • {userSession.queries} queries • 24/7 Available</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                if (externalIsOpen !== undefined) {
                  // External state management
                  if (onClose) onClose()
                } else {
                  // Internal state management
                  setInternalIsOpen(false)
                }
              }}
              className="text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative flex-1 overflow-y-auto p-4 space-y-4 h-[400px] bg-background">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-in slide-in-from-bottom-2 duration-300`}
              >
                <div className={`max-w-[80%] ${message.type === "user" ? "order-2" : "order-1"}`}>
                  <div className="flex items-start gap-2">
                    {message.type === "bot" && (
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-[#0d8bf3] text-white">
                          <Bot className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={`rounded-2xl p-3 shadow-lg transition-all duration-300 hover:shadow-xl ${
                        message.type === "user" ? "bg-[#0d8bf3] text-white ml-auto" : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                    {message.type === "user" && (
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-[#ff6f61] text-white">
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>

                  {message.products && message.products.length > 0 && (
                    <div className="mt-3 space-y-3 animate-in slide-in-from-left-2 duration-500">
                      {message.products.map((product) => (
                        <Card
                          key={product.id}
                          className="p-3 bg-card border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
                        >
                          <div className="flex gap-3">
                            <div className="relative w-16 h-16 flex-shrink-0">
                              <Image
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                fill
                                className="object-cover rounded-lg transition-transform duration-300 hover:scale-110"
                              />
                              {product.originalPrice && (
                                <Badge className="absolute -top-1 -right-1 text-xs bg-[#ff6f61] text-white animate-pulse">
                                  Sale
                                </Badge>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm text-foreground truncate">{product.name}</h4>
                              <div className="flex items-center gap-1 mt-1">
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-3 w-3 transition-colors ${
                                        i < Math.floor(product.rating)
                                          ? "fill-yellow-400 text-yellow-400"
                                          : "text-muted-foreground"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-xs text-muted-foreground">({product.reviews})</span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="font-bold text-[#0d8bf3] text-sm">${product.price}</span>
                                {product.originalPrice && (
                                  <span className="text-xs text-muted-foreground line-through">
                                    ${product.originalPrice}
                                  </span>
                                )}
                              </div>
                              <div className="flex gap-1 mt-2">
                                <Button
                                  size="sm"
                                  className="text-xs h-6 px-2 gradient-coral-purple text-white hover:opacity-90 transition-opacity"
                                  onClick={() => handleAddToCart(product)}
                                >
                                  <ShoppingCart className="h-3 w-3 mr-1" />
                                  Add
                                </Button>
                                <Link href={`/products/${product.id}`}>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-xs h-6 px-2 hover:bg-muted transition-colors bg-transparent"
                                  >
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    View
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {(isTyping || streamingMessage) && (
              <div className="flex justify-start animate-in slide-in-from-left-2 duration-300">
                <div className="flex items-start gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-[#0d8bf3] text-white">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-muted rounded-2xl p-3 shadow-lg">
                    {streamingMessage ? (
                      <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">
                        {streamingMessage}
                        <span className="animate-pulse">|</span>
                      </p>
                    ) : (
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-[#0d8bf3] rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-[#0d8bf3] rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-[#0d8bf3] rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
            <HumanHandoffModal />
          </div>

          <div className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask anything about products, orders, or support..."
                className="flex-1 focus:ring-2 focus:ring-[#0d8bf3] focus:border-transparent transition-all duration-300"
                disabled={isTyping}
              />
              <Button
                onClick={handleAdvancedSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="gradient-coral-purple text-white hover:opacity-90 px-3 transition-all duration-300 hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-2">
                <Zap className="h-3 w-3 text-[#0d8bf3] animate-pulse" />
                <p className="text-xs text-muted-foreground">Advanced AI • Real-time Data • 24/7</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHumanHandoff(true)}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Human Agent
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}

export { Chatbot }
