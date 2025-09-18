"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coffee, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog"

export function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Perfect Coffee Brewing",
      excerpt:
        "Discover the secrets behind brewing the perfect cup of coffee, from bean selection to water temperature.",
      content:
        "Brewing the perfect cup begins with fresh, high‑quality beans, a precise grind size, and water at 92–96°C. Rinse your filter, bloom for 30–45 seconds, then pour in slow concentric circles. Adjust grind and ratio (generally 1:15–1:17) to fine‑tune sweetness and clarity." ,
      author: "Sarah Johnson",
      date: "Dec 15, 2024",
      category: "Brewing Tips",
      image: "/coffee-brewing-equipment.jpg",
    },
    {
      id: 2,
      title: "Seasonal Coffee Blends: Winter Edition",
      excerpt: "Explore our special winter coffee blends that warm your soul during the cold season.",
      content:
        "Our winter blends emphasize chocolate, spice, and dried‑fruit notes. We roast slightly darker to enhance body for milk drinks while preserving origin character. Try it as a cappuccino or as a cozy pour‑over by the fireplace.",
      author: "Mike Chen",
      date: "Dec 12, 2024",
      category: "Seasonal",
      image: "/winter-coffee-with-cinnamon.jpg",
    },
    {
      id: 3,
      title: "Coffee Culture Around the World",
      excerpt: "Journey through different coffee cultures and traditions from various countries.",
      content:
        "From Italian espresso bars to Ethiopian coffee ceremonies, each culture expresses hospitality through coffee. Exploring these rituals reveals how preparation methods shape flavor, community, and daily rhythm.",
      author: "Elena Rodriguez",
      date: "Dec 10, 2024",
      category: "Culture",
      image: "/coffee-cultures-worldwide.jpg",
    },
  ]

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background image with cover/center and subtle overlay for readability */}
      <div
        className="absolute inset-0 z-0 bg-center bg-cover opacity-60"
        style={{ backgroundImage: "url(/blog-bg.jpg)" }}
      />
      <div className="absolute inset-0 z-0 bg-black/60" />
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-md ring-1 ring-primary/50 backdrop-blur-sm">
            <Coffee className="w-4 h-4" />
            Latest Stories
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">From Our Coffee Blog</h3>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Dive into the world of coffee with our expert insights and stories
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card
              key={post.id}
              className="group hover:shadow-xl transition-all duration-300 bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {post.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </div>
                </div>

                <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h4>

                <p className="text-white/85 mb-4 line-clamp-2">{post.excerpt}</p>

                <div className="flex items-center justify-end">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{post.title}</DialogTitle>
                        <DialogDescription className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" /> {post.date} • {post.category}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <img src={post.image} alt={post.title} className="w-full h-56 object-cover rounded-md" />
                        <p className="leading-7 text-foreground/90">{post.content}</p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


