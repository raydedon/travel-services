import { Suspense } from 'react'

import {
  DestinationExplorer,
  LinkedDestinationExplorer,
} from '@/components/destinations/destination-explorer'
import { SectionHeading } from '@/components/section-heading'
import type { Itinerary } from '@/lib/itineraries/schema'

export function DestinationsSection({ trips }: { trips: Itinerary[] }) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="scroll-mt-20 bg-muted/50 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="destinations-heading"
          eyebrow="Featured packages"
          title="Popular tour destinations"
        >
          Sample domestic and international trips, each one open to change.
        </SectionHeading>
        <Suspense fallback={<DestinationExplorer trips={trips} />}>
          <LinkedDestinationExplorer trips={trips} />
        </Suspense>
      </div>
    </section>
  )
}
