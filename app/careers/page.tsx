"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Users, Briefcase } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

const jobOpenings = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Join our team to build amazing user experiences with React and Next.js.",
    requirements: ["5+ years React experience", "TypeScript proficiency", "UI/UX design skills"],
  },
  {
    id: 2,
    title: "Product Manager",
    department: "Product",
    location: "New York, NY",
    type: "Full-time",
    description: "Lead product strategy and work with cross-functional teams to deliver exceptional products.",
    requirements: ["3+ years product management", "E-commerce experience", "Data-driven mindset"],
  },
  {
    id: 3,
    title: "Customer Success Specialist",
    department: "Support",
    location: "Remote",
    type: "Part-time",
    description: "Help our customers succeed and provide exceptional support experiences.",
    requirements: ["Customer service experience", "Excellent communication", "Problem-solving skills"],
  },
]

export default function CareersPage() {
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
                <Link href="/careers" className="text-[#0d8bf3] font-semibold">
                  Careers
                </Link>
                <Link href="/feedback" className="text-muted-foreground hover:text-[#0d8bf3] transition-colors">
                  Feedback
                </Link>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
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
          <h1 className="text-5xl font-serif font-bold text-white mb-6">Join Our Team</h1>
          <p className="text-xl text-white/90 font-sans max-w-2xl mx-auto">
            Build the future of e-commerce with us. We're looking for passionate individuals to join our growing team.
          </p>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-6 text-foreground">Why Work With Us?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We believe in creating an environment where innovation thrives and every team member can make a meaningful
              impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center">
              <Users className="h-12 w-12 text-[#0d8bf3] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Collaborative Team</h3>
              <p className="text-muted-foreground">
                Work with talented individuals who share your passion for excellence.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Briefcase className="h-12 w-12 text-[#ff6f61] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Growth Opportunities</h3>
              <p className="text-muted-foreground">
                Advance your career with continuous learning and development programs.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <MapPin className="h-12 w-12 text-[#8b5cf6] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Flexible Work</h3>
              <p className="text-muted-foreground">
                Enjoy remote work options and flexible schedules that fit your lifestyle.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Clock className="h-12 w-12 text-[#ff6f61] mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-foreground">Work-Life Balance</h3>
              <p className="text-muted-foreground">
                Maintain a healthy balance with generous PTO and wellness programs.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-6 text-foreground">Open Positions</h2>
            <p className="text-xl text-muted-foreground">
              Find your next opportunity and help us shape the future of online shopping.
            </p>
          </div>

          <div className="space-y-6">
            {jobOpenings.map((job) => (
              <Card key={job.id} className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-2xl font-serif font-bold text-foreground">{job.title}</h3>
                      <Badge className="bg-[#0d8bf3] text-white">{job.department}</Badge>
                    </div>

                    <div className="flex items-center gap-6 mb-4 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{job.type}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{job.description}</p>

                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Requirements:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {job.requirements.map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 lg:mt-0 lg:ml-8">
                    <Button className="gradient-coral-purple text-white hover:opacity-90 w-full lg:w-auto">
                      Apply Now
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
