import { Navigation } from "@/components/navigation"
import { HeroClient as Hero } from "@/components/hero-client"
import { EstateSectionClient as EstateSection } from "@/components/estate-section-client"
import { StaysSectionClient as StaysSection } from "@/components/stays-section-client"
import { EventsSectionClient as EventsSection } from "@/components/events-section-client"
import { GallerySection } from "@/components/gallery-section"
import { AmenitiesSectionClient as AmenitiesSection } from "@/components/amenities-section-client"
import { LocationSectionClient as LocationSection } from "@/components/location-section-client"
import { ReviewsSectionClient as ReviewsSection } from "@/components/reviews-section-client"
import { FaqSectionClient as FaqSection } from "@/components/faq-section-client"
import { PoliciesSectionClient as PoliciesSection } from "@/components/policies-section-client"
import { ContactSectionClient as ContactSection } from "@/components/contact-section-client"
import { FooterClient as Footer } from "@/components/footer-client"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { WhatsAppFab } from "@/components/whatsapp-fab"
import { MobileActionBar } from "@/components/mobile-action-bar"

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navigation />
      <Hero />
      <EstateSection />
      <StaysSection />
      <EventsSection />
      <GallerySection />
      <AmenitiesSection />
      <LocationSection />
      <ReviewsSection />
      <FaqSection />
      <PoliciesSection />
      <ContactSection />
      <Footer />
      <WhatsAppFab />
      <MobileActionBar />
      {/* Spacer so the phone action bar never covers the footer */}
      <div aria-hidden="true" className="h-20 bg-foreground md:hidden" />
    </main>
  )
}
