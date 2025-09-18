"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Mail, CheckCircle, MapPin, Clock, Phone, Coffee } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        {/* Newsletter Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Mail className="w-4 h-4" />
            Stay Connected
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Join Our Coffee Community</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Get the latest coffee tips, seasonal blends, and exclusive offers delivered to your inbox
          </p>

          <Card className="max-w-md mx-auto bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              {isSubscribed ? (
                <div className="text-center animate-fade-in">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Welcome to the family!</h3>
                  <p className="text-muted-foreground">Check your email for a special welcome offer.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1"
                      required
                    />
                    <Button type="submit" className="px-6">
                      Subscribe
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    No spam, unsubscribe anytime. We respect your privacy.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        

        {/* Location Section moved to LocationSection component */}
      </div>
    </section>
  )
}
