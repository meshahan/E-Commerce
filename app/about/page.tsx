"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ShoppingCart,
  Users,
  Award,
  Globe,
  Heart,
  Zap,
  Shield,
  Star,
  ArrowRight,
  Play,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

// Mock team data
const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Founder & CEO",
    image: "/team-sarah.png?height=300&width=300&query=professional woman CEO portrait",
    bio: "Passionate about creating exceptional shopping experiences with 15+ years in e-commerce.",
  },
  {
    name: "Michael Chen",
    role: "Head of Design",
    image: "/team-michael.png?height=300&width=300&query=professional man designer portrait",
    bio: "Award-winning designer focused on user-centered design and vibrant visual experiences.",
  },
  {
    name: "Emily Rodriguez",
    role: "VP of Operations",
    image: "/team-emily.png?height=300&width=300&query=professional woman operations portrait",
    bio: "Operations expert ensuring seamless fulfillment and customer satisfaction worldwide.",
  },
  {
    name: "David Kim",
    role: "CTO",
    image: "/team-david.png?height=300&width=300&query=professional man technology portrait",
    bio: "Tech visionary building scalable platforms that power the future of shopping.",
  },
]

// Timeline data
const timelineEvents = [
  {
    year: "2020",
    title: "The Beginning",
    description:
      "VibrantShop was founded with a vision to revolutionize online shopping through vibrant design and premium quality.",
    active: false,
  },
  {
    year: "2021",
    title: "First Million",
    description: "Reached our first million customers and expanded our product catalog to over 10,000 items.",
    active: false,
  },
  {
    year: "2022",
    title: "Global Expansion",
    description: "Launched international shipping to 50+ countries and opened our first fulfillment centers worldwide.",
    active: false,
  },
  {
    year: "2023",
    title: "Innovation Award",
    description: "Won the E-commerce Innovation Award for our AI-powered personalization and sustainable packaging.",
    active: false,
  },
  {
    year: "2024",
    title: "Future Forward",
    description: "Continuing to push boundaries with new technologies and expanding our commitment to sustainability.",
    active: true,
  },
]

const stats = [
  { icon: Users, label: "Happy Customers", value: "2M+" },
  { icon: Globe, label: "Countries Served", value: "50+" },
  { icon: Award, label: "Awards Won", value: "15+" },
  { icon: Star, label: "Average Rating", value: "4.9" },
]

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description: "Every decision we make starts with our customers. Their satisfaction drives everything we do.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We constantly push boundaries to create new and exciting shopping experiences.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Your data and transactions are protected with enterprise-grade security.",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "We're committed to reducing our environmental impact through sustainable practices.",
  },
]

export default function AboutPage() {
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(4)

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
                <Link href="/about" className="text-[#0d8bf3] font-semibold">
                  About
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-[#0d8bf3] transition-colors">
                  Contact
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

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">Our Story</Badge>
              <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
                Redefining Shopping Excellence
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-white/90 font-sans">
                We believe shopping should be vibrant, personal, and extraordinary. Every product tells a story, and
                we're here to help you discover yours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-[#0d8bf3] hover:bg-white/90 px-8 py-4 text-lg">
                  <Play className="h-5 w-5 mr-2" />
                  Watch Our Story
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#0d8bf3] px-8 py-4 text-lg bg-transparent"
                >
                  Meet the Team
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="animate-float">
                <Image
                  src="/about-hero.png?height=600&width=600&query=diverse team working together modern office vibrant"
                  alt="Our team"
                  width={600}
                  height={600}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <stat.icon className="h-8 w-8 text-[#0d8bf3]" />
                </div>
                <div className="text-3xl font-bold text-[#0d8bf3] mb-2">{stat.value}</div>
                <p className="text-gray-600 font-sans">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-gray-600 font-sans leading-relaxed mb-8">
                To create a shopping experience that's not just transactional, but transformational. We curate premium
                products that enhance your lifestyle while building a community of conscious consumers who value
                quality, sustainability, and innovation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-[#0d8bf3]" />
                  <span className="font-sans">Premium quality guaranteed</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-[#0d8bf3]" />
                  <span className="font-sans">Sustainable and ethical sourcing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-[#0d8bf3]" />
                  <span className="font-sans">Exceptional customer service</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-[#0d8bf3]" />
                  <span className="font-sans">Innovation-driven approach</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/mission-image.png?height=500&width=500&query=sustainable shopping eco-friendly products modern lifestyle"
                alt="Our mission"
                width={500}
                height={500}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 font-sans">From startup to industry leader</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-300 hidden lg:block"></div>

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    activeTimelineIndex === index ? "scale-105" : "hover:scale-102"
                  }`}
                  onClick={() => setActiveTimelineIndex(index)}
                >
                  <div
                    className={`lg:grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                  >
                    {/* Content */}
                    <div className={`${index % 2 === 1 ? "lg:order-2 lg:text-right" : ""}`}>
                      <Card
                        className={`p-6 ${activeTimelineIndex === index ? "ring-2 ring-[#0d8bf3] shadow-xl" : "shadow-lg"}`}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className="bg-[#0d8bf3] text-white text-lg px-3 py-1">{event.year}</Badge>
                          {event.active && <Badge className="bg-[#ff6f61] text-white">Current</Badge>}
                        </div>
                        <h3 className="text-2xl font-serif font-bold mb-3">{event.title}</h3>
                        <p className="text-gray-600 font-sans">{event.description}</p>
                      </Card>
                    </div>

                    {/* Timeline Dot */}
                    <div className="hidden lg:flex justify-center">
                      <div
                        className={`w-6 h-6 rounded-full border-4 border-white shadow-lg ${
                          activeTimelineIndex === index ? "bg-[#0d8bf3]" : "bg-gray-300"
                        }`}
                      ></div>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className={`${index % 2 === 1 ? "lg:order-1" : ""} hidden lg:block`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 font-sans">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-[#0d8bf3] to-[#9b59b6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600 font-sans">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 font-sans">The passionate people behind VibrantShop</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-1">{member.name}</h3>
                  <p className="text-[#0d8bf3] font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 font-sans text-sm">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-white mb-4">Ready to Join Our Story?</h2>
          <p className="text-xl text-white/90 font-sans mb-8">
            Discover premium products and become part of the VibrantShop community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-white text-[#0d8bf3] hover:bg-white/90 px-8 py-4 text-lg">
                Start Shopping
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#0d8bf3] px-8 py-4 text-lg bg-transparent"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
