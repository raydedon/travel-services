import Image from 'next/image'
import Link from 'next/link'

import { SectionHeading } from '@/components/section-heading'
import type { Itinerary } from '@/lib/itineraries/schema'

export function Moments({ trips }: { trips: Itinerary[] }) {
  return (
    <section
      id="moments"
      aria-labelledby="moments-heading"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeading
        id="moments-heading"
        eyebrow="Gallery"
        title="Scenes from the road"
      />
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
        {trips.slice(0, 8).map((trip) => (
          <li key={trip.id}>
            <Link
              href={`/trips/${trip.slug}`}
              aria-label={trip.title}
              className="relative block aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={trip.heroImage.src}
                alt={trip.heroImage.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
