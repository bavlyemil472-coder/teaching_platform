import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { PackagesSection } from "@/components/packages-section"
import { TeachersSection } from "@/components/teachers-section"
import { WhyUsSection } from "@/components/why-us-section"
import { StepsSection } from "@/components/steps-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { GallerySection } from "@/components/gallery-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"



export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PackagesSection />
      <TeachersSection />
      <WhyUsSection />
      <StepsSection />
      <TestimonialsSection />
      <GallerySection />
      <CTASection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
