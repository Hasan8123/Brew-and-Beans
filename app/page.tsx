import { HeroSection } from "@/components/hero-section"
import { MenuPreview } from "@/components/menu-preview"
import { AboutSection } from "@/components/about-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { BlogSection } from "@/components/blog-section"
import { LocationSection } from "@/components/location-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  return (
    <main suppressHydrationWarning className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <MenuPreview />
      <AboutSection />
      <NewsletterSection />
      <BlogSection />
      <LocationSection />
      <Footer />
    </main>
  )
}
