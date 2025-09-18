"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Coffee, Users, Award, Leaf } from "lucide-react"

const features = [
  {
    icon: Coffee,
    title: "Premium Beans",
    description: "Sourced directly from sustainable farms worldwide",
  },
  {
    icon: Users,
    title: "Expert Baristas",
    description: "Trained professionals crafting perfect cups daily",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in coffee and service",
  },
  {
    icon: Leaf,
    title: "Eco Friendly",
    description: "Committed to sustainable and ethical practices",
  },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("about")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Match hero-style visibility: image (opacity-40) + strong dark overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-center bg-cover opacity-60"
          style={{ backgroundImage: "url(/coffee-beans-bg.jpg)" }}
        />
        <div className="absolute inset-0 bg-black/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-space-grotesk)] text-white mb-6">
              Crafting Coffee
              <span className="block text-primary">Since 2015</span>
            </h2>

            <p className="text-lg text-white mb-6 text-pretty">
              At Brew & Beans, we believe that great coffee brings people together. Our journey began with a simple
              mission: to create a space where exceptional coffee meets warm hospitality.
            </p>

            <p className="text-white mb-8 text-pretty">
              Every cup we serve is a testament to our commitment to quality, sustainability, and community. From bean
              to cup, we ensure that every step of our process meets the highest standards.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <Card
                  key={feature.title}
                  className={`transition-all duration-500 hover:shadow-lg bg-card/50 backdrop-blur-sm border-border/50 ${
                    isVisible ? "animate-fade-in-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-4 text-center">
                    <feature.icon className="h-8 w-8 text-primary mx-auto mb-2 animate-float" />
                    <h3 className="font-semibold text-sm mb-1 text-white">{feature.title}</h3>
                    <p className="text-xs text-white/85 text-pretty">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Image/Video Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/barista-making-latte-art-in-modern-coffee-shop-wit.jpg"
                alt="Barista crafting coffee"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

              {/* Floating Stats */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center animate-float">
                    <div className="text-2xl font-bold text-primary">50K+</div>
                    <div className="text-xs text-muted-foreground">Happy Customers</div>
                  </div>
                  <div
                    className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center animate-float"
                    style={{ animationDelay: "0.5s" }}
                  >
                    <div className="text-2xl font-bold text-primary">15</div>
                    <div className="text-xs text-muted-foreground">Coffee Origins</div>
                  </div>
                  <div
                    className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-center animate-float"
                    style={{ animationDelay: "1s" }}
                  >
                    <div className="text-2xl font-bold text-primary">4.9</div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
