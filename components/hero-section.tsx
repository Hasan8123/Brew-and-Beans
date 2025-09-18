"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Clock } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-[120%] bg-gradient-to-br from-amber-900 via-orange-800 to-red-900"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />
        <div
          className="absolute inset-0 bg-[url('/cozy-coffee-shop-interior-with-warm-lighting-and-w.jpg')] bg-cover bg-center opacity-40"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      <div className="absolute inset-0 z-5 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-amber-600 rounded-full opacity-20 animate-float"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-[var(--font-space-grotesk)] mb-6 text-balance">
            <span
              className="inline-block animate-slide-in-left text-white drop-shadow-2xl"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              Where Every Cup
            </span>
            <span
              className="block text-white animate-slide-in-right drop-shadow-2xl"
              style={{ animationDelay: "0.3s", textShadow: "3px 3px 6px rgba(0,0,0,1)" }}
            >
              Tells a Story
            </span>
          </h1>

          <p
            className="text-lg sm:text-xl mb-8 text-white max-w-2xl mx-auto text-pretty animate-fade-in drop-shadow-lg"
            style={{ animationDelay: "0.6s", textShadow: "2px 2px 4px rgba(0,0,0,1)" }}
          >
            Experience the perfect blend of artisanal coffee, cozy atmosphere, and exceptional service at Brew & Beans -
            your neighborhood's premium coffee destination.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in"
            style={{ animationDelay: "0.9s" }}
          >
            <a href="#menu" className="group">
              <Button
                asChild
                size="lg"
                className="group relative overflow-hidden bg-primary hover:bg-primary/90 transform hover:scale-105 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center">
                  Explore Our Menu
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>
            </a>
            <a href="#cozy-corner" className="group">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white/90 border-white text-black hover:bg-white hover:text-black dark:bg-primary dark:border-primary dark:text-primary-foreground dark:hover:bg-primary/90 backdrop-blur-sm transform hover:scale-105 transition-all duration-300"
              >
                <span>Find Us</span>
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
            <a
              href="#cozy-corner"
              className="bg-black/80 backdrop-blur-md rounded-lg p-4 border border-white/30 animate-slide-in-left hover:bg-black/90 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              style={{ animationDelay: "1.2s" }}
            >
              <MapPin className="h-6 w-6 text-yellow-300 mb-2 mx-auto animate-pulse" />
              <p className="text-sm font-medium text-white">Downtown Location</p>
              <p className="text-xs text-gray-200">123 Coffee Street</p>
            </a>
            <a
              href="#opening-hours"
              className="bg-black/80 backdrop-blur-md rounded-lg p-4 border border-white/30 animate-slide-in-right hover:bg-black/90 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              style={{ animationDelay: "1.4s" }}
            >
              <Clock
                className="h-6 w-6 text-yellow-300 mb-2 mx-auto animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
              <p className="text-sm font-medium text-white">Open Daily</p>
              <p className="text-xs text-gray-200">6:00 AM - 10:00 PM</p>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-secondary rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "4s" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "6s", animationDelay: "2s" }}
      />
    </section>
  )
}
