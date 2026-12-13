import Hero from "@/components/Hero"
import CategoriesGrid from "@/components/CategoriesGrid"
import HowItWorks from "@/components/HowItWorks"
import TrustSafetyPillars from "@/components/TrustSafetyPillars"
import StatsTestimonials from "@/components/StatsTestimonials"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CategoriesGrid />
      <HowItWorks />
      <TrustSafetyPillars />
      <StatsTestimonials />
    </main>
  )
}
