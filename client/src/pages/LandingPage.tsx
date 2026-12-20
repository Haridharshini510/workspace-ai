import { LandingNav } from '@/components/landing/LandingNav'
import { HeroSection } from '@/components/landing/HeroSection'
import { MarqueeTicker } from '@/components/landing/MarqueeTicker'
import { ProblemSection } from '@/components/landing/ProblemSection'
import { FeaturesSection } from '@/components/landing/FeaturesSection'
import { UseCasesSection } from '@/components/landing/UseCasesSection'
import { ProcessSection } from '@/components/landing/ProcessSection'
import { ResultsSection } from '@/components/landing/ResultsSection'
import { ExamplesSection } from '@/components/landing/ExamplesSection'
import { ToolsSection } from '@/components/landing/ToolsSection'
import { TestimonialsSection } from '@/components/landing/TestimonialsSection'
import { PricingSection } from '@/components/landing/PricingSection'
import { FaqSection } from '@/components/landing/FaqSection'
import { CtaSection } from '@/components/landing/CtaSection'
import { Footer } from '@/components/landing/Footer'
import { useReveal } from '@/components/landing/motion'

export default function LandingPage() {
  useReveal()

  return (
    <div className="lp">
      <div className="frame" aria-hidden="true" />

      <LandingNav />
      <main>
        <div className="hero-scene">
          <div className="hero-sky" aria-hidden="true" />
          <HeroSection />
          <MarqueeTicker />
        </div>
        <ProblemSection />
        <FeaturesSection />
        <UseCasesSection />
        <ProcessSection />
        <ResultsSection />
        <ExamplesSection />
        <ToolsSection />
        <TestimonialsSection />
        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
