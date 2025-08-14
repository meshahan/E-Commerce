"use client"

import type React from "react"
import { Playfair_Display, Source_Sans_3 as Source_Sans_Pro } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Chatbot } from "@/components/chatbot"
import { useState, useEffect } from "react"
import IntroVideo from "@/components/intro-video"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "700"],
})

const sourceSans = Source_Sans_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["400", "600"],
})

function RootLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [showIntro, setShowIntro] = useState(true)
  const [hasSeenIntro, setHasSeenIntro] = useState(false)

  useEffect(() => {
    // Check if user has already seen the intro in this session
    const seenIntro = sessionStorage.getItem("hasSeenIntro")
    if (seenIntro) {
      setShowIntro(false)
      setHasSeenIntro(true)
    }
  }, [])

  const handleIntroComplete = () => {
    setShowIntro(false)
    setHasSeenIntro(true)
    sessionStorage.setItem("hasSeenIntro", "true")
  }

  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <title>VibrantShop - Experience the Future of Shopping</title>
        <meta name="description" content="Shop premium products with vibrant style and effortless ease" />
        <meta name="generator" content="v0.app" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {showIntro && <IntroVideo onComplete={handleIntroComplete} />}

          <div className={`transition-opacity duration-1000 ${hasSeenIntro ? "opacity-100" : "opacity-0"}`}>
            {children}
            <Chatbot />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

export default RootLayoutClient
