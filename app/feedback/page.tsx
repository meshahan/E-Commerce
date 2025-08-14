"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MessageSquare, ThumbsUp, AlertCircle, MessageCircle } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import { useState } from "react"
import Chatbot from "@/components/chatbot"
import { toast } from "sonner"

export default function FeedbackPage() {
  const [rating, setRating] = useState(0)
  const [showChatbot, setShowChatbot] = useState(false)
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleStartChat = () => {
    setShowChatbot(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFeedbackData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!feedbackData.name || !feedbackData.email || !feedbackData.category || !feedbackData.subject || !feedbackData.message) {
      toast.error("Please fill in all required fields")
      return
    }

    if (rating === 0) {
      toast.error("Please provide a rating")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In a real app, you would send this to your backend
      console.log("Feedback submitted:", {
        ...feedbackData,
        rating,
        timestamp: new Date().toISOString()
      })

      toast.success("Thank you! Your feedback has been submitted successfully.")
      
      // Reset form
      setFeedbackData({
        name: '',
        email: '',
        category: '',
        subject: '',
        message: ''
      })
      setRating(0)
      
    } catch (error) {
      toast.error("Failed to submit feedback. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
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
                <Link href="/contact" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Contact
                </Link>
                <Link href="/careers" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Careers
                </Link>
                <Link href="/feedback" className="text-[#0d8bf3] font-semibold">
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
          <h1 className="text-5xl font-serif font-bold text-white mb-6">Your Voice Matters</h1>
          <p className="text-xl text-white/90 font-sans max-w-2xl mx-auto">
            Help us improve by sharing your thoughts, suggestions, and experiences with VibrantShop.
          </p>
        </div>
      </section>

      {/* Feedback Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="p-6 text-center">
              <MessageSquare className="h-12 w-12 text-[#0d8bf3] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">General Feedback</h3>
              <p className="text-muted-foreground">Share your overall experience with our platform</p>
            </Card>

            <Card className="p-6 text-center">
              <AlertCircle className="h-12 w-12 text-[#ff6f61] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Report Issues</h3>
              <p className="text-muted-foreground">Let us know about any problems you've encountered</p>
            </Card>

            <Card className="p-6 text-center">
              <ThumbsUp className="h-12 w-12 text-[#8b5cf6] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Suggestions</h3>
              <p className="text-muted-foreground">Help us improve with your ideas and recommendations</p>
            </Card>
          </div>

          {/* Feedback Form */}
          <Card className="p-8">
            <h2 className="text-3xl font-serif font-bold mb-6 text-foreground">Share Your Feedback</h2>
            <form onSubmit={handleSubmitFeedback} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input 
                    id="name" 
                    placeholder="Your name" 
                    value={feedbackData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="your@email.com" 
                    value={feedbackData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="category">Feedback Category *</Label>
                <Select value={feedbackData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Feedback</SelectItem>
                    <SelectItem value="bug">Bug Report</SelectItem>
                    <SelectItem value="feature">Feature Request</SelectItem>
                    <SelectItem value="complaint">Complaint</SelectItem>
                    <SelectItem value="compliment">Compliment</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-3 block">Overall Rating *</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="transition-colors duration-200"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          star <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {rating === 0 ? "Please select a rating" : `${rating} star${rating > 1 ? 's' : ''} selected`}
                </p>
              </div>

              <div>
                <Label htmlFor="subject">Subject *</Label>
                <Input 
                  id="subject" 
                  placeholder="Brief description of your feedback" 
                  value={feedbackData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="message">Your Feedback *</Label>
                <Textarea
                  id="message"
                  rows={6}
                  placeholder="Please share your detailed feedback, suggestions, or concerns..."
                  value={feedbackData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  required
                />
              </div>

              <div className="flex gap-4">
                <Button 
                  type="submit" 
                  className="flex-1 gradient-coral-purple text-white hover:opacity-90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Feedback"}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    setFeedbackData({
                      name: '',
                      email: '',
                      category: '',
                      subject: '',
                      message: ''
                    })
                    setRating(0)
                    toast.info("Form cleared")
                  }}
                >
                  Clear Form
                </Button>
              </div>
            </form>
          </Card>

          {/* Recent Feedback */}
          <div className="mt-12">
            <h3 className="text-2xl font-serif font-bold mb-6 text-foreground">Recent Customer Feedback</h3>
            <div className="space-y-4">
              <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">Sarah M.</h4>
                    <div className="flex items-center gap-2 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">2 days ago</span>
                </div>
                <p className="text-muted-foreground">
                  "Absolutely love the new dark mode feature! The website looks amazing and the shopping experience is
                  so much better now."
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">Mike R.</h4>
                    <div className="flex items-center gap-2 mt-1">
                      {[...Array(4)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <Star className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">1 week ago</span>
                </div>
                <p className="text-muted-foreground">
                  "Great product selection and fast shipping. Would love to see more filter options in the product
                  catalog."
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot Component */}
      {showChatbot && <Chatbot />}
    </div>
  )
}
