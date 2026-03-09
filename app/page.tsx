import { Navigation } from "@/components/navigation"
import { HeroWithShader } from "@/components/hero-with-shader"
import { Hero } from "@/components/hero"
import { ProductCategories } from "@/components/product-categories"
import { FeaturedSection } from "@/components/featured-section"
import { Services } from "@/components/services"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroWithShader />
      <Navigation />
      <Hero />
      <ProductCategories />
      <FeaturedSection />
      <Services />
      <Footer />
    </div>
  )
}

