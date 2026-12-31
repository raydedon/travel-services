import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { DestinationsSection } from '@/components/destinations/destinations-section'
import { Faq } from '@/components/faq'
import { FloatingContact } from '@/components/floating-contact'
import { Hero } from '@/components/hero'
import { Moments } from '@/components/moments'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Testimonials } from '@/components/testimonials'
import { TravelStyles } from '@/components/travel-styles'
import { getItineraries } from '@/lib/itineraries'

export default async function Page() {
  const trips = await getItineraries()

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <DestinationsSection trips={trips} />
        <Services />
        <TravelStyles trips={trips} />
        <About />
        <Moments trips={trips} />
        <Testimonials />
        <Faq />
        <Contact options={trips.map(({ slug, title }) => ({ slug, title }))} />
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  )
}
