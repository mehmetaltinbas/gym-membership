import { LandingNavbar } from './LandingNavbar.js'
import { HeroSection } from './HeroSection.js'
import { PlansSection } from './PlansSection.js'
import { FeaturesSection } from './FeaturesSection.js'
import { CtaSection } from './CtaSection.js'
import { SiteFooter } from './SiteFooter.js'

/* Public landing page — the marketing entry point of the app. */
export function LandingPage() {
  return (
    <div>
      <LandingNavbar />
      <HeroSection />
      <PlansSection />
      <FeaturesSection />
      <CtaSection />
      <SiteFooter />
    </div>
  )
}
