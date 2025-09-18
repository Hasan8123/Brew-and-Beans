"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Heart } from "lucide-react"

interface MenuItem {
  id: number
  name: string
  description: string
  price: string
  image: string
  category: string
  rating: number
  isPopular?: boolean
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Signature Espresso",
    description: "Rich, bold espresso with notes of chocolate and caramel",
    price: "$4.50",
    image: "/artisanal-espresso-shot-in-white-cup.jpg",
    category: "Coffee",
    rating: 4.9,
    isPopular: true,
  },
  {
    id: 2,
    name: "Vanilla Latte Art",
    description: "Creamy vanilla latte with beautiful foam art",
    price: "$5.75",
    image: "/latte-with-heart-foam-art-in-ceramic-cup.jpg",
    category: "Coffee",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Artisan Croissant",
    description: "Buttery, flaky croissant baked fresh daily",
    price: "$3.25",
    image: "/golden-buttery-croissant-on-wooden-plate.jpg",
    category: "Pastry",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Cold Brew Float",
    description: "Smooth cold brew with vanilla ice cream",
    price: "$6.25",
    image: "/cold-brew-coffee-with-ice-cream-float-in-tall-glas.jpg",
    category: "Cold Drinks",
    rating: 4.9,
    isPopular: true,
  },
]

export function MenuPreview() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemId = Number.parseInt(entry.target.getAttribute("data-item-id") || "0")
            setVisibleItems((prev) => [...prev, itemId])
          }
        })
      },
      { threshold: 0.1 },
    )

    const items = document.querySelectorAll("[data-item-id]")
    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="menu" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[var(--font-space-grotesk)] text-foreground mb-4 animate-fade-in-up">
            Our Featured Menu
          </h2>
          <p
            className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Discover our carefully curated selection of premium coffees, artisanal pastries, and refreshing beverages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, index) => (
            <Card
              key={item.id}
              data-item-id={item.id}
              className={`group cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${
                visibleItems.includes(item.id) ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                {item.isPopular && (
                  <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground animate-pulse">
                    Popular
                  </Badge>
                )}
                <Button
                  size="icon"
                  variant="secondary"
                  className={`absolute top-3 right-3 transition-all duration-300 ${
                    hoveredItem === item.id ? "opacity-100 scale-100" : "opacity-0 scale-75"
                  }`}
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span className="text-sm text-muted-foreground">{item.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4 text-pretty">{item.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">{item.price}</span>
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="animate-pulse-glow">
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  )
}
