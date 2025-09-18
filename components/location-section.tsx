"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Phone, Coffee } from "lucide-react"

export function LocationSection() {
  return (
    <section id="cozy-corner" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            Visit Us
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Find Our Cozy Corner</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Come experience the warmth and aroma of our carefully crafted coffee in person
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <div className="aspect-[4/3] bg-muted/20 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.123456789!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />

              {/* Map Overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <Card className="bg-card/95 backdrop-blur-sm border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">Cozy Corner Cafe</h4>
                        <p className="text-sm text-muted-foreground">
                          123 Coffee Street, Downtown District
                          <br />
                          New York, NY 10001
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Location Info */}
          <div className="space-y-8">
            <div className="grid gap-6">
              <Card id="opening-hours" className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Opening Hours</h4>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                        <p>Saturday: 8:00 AM - 9:00 PM</p>
                        <p>Sunday: 8:00 AM - 7:00 PM</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Contact Info</h4>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Phone: (555) 123-CAFE</p>
                        <p>Email: hello@cozycorner.cafe</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Coffee className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">What to Expect</h4>
                      <p className="text-muted-foreground">
                        Free WiFi, cozy seating, artisan pastries, and the perfect atmosphere for work or relaxation.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="w-full">
              <MapPin className="w-5 h-5 mr-2" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}


