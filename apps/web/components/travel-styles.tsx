import Image from 'next/image'
import Link from 'next/link'

import { SectionHeading } from '@/components/section-heading'
import type { Itinerary, TravellerType } from '@/lib/itineraries/schema'

const styles: { type: TravellerType; title: string; image: string }[] = [
  { type: 'couple', title: 'Honeymoons and couples', image: 'maldives' },
  { type: 'family', title: 'Family holidays', image: 'kerala' },
  { type: 'group', title: 'Group outings', image: 'rajasthan' },
  { type: 'friends', title: 'Trips with friends', image: 'goa' },
]

export function TravelStyles({ trips }: { trips: Itinerary[] }) {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeading
        id="categories-heading"
        eyebrow="Categories"
        title="Browse by travel style"
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {styles.map((style) => (
          <li key={style.type}>
            <Link
              href={`/?type=${style.type}#destinations`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={`/photos/${style.image}.jpg`}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-white">
                <span className="block text-lg font-semibold">
                  {style.title}
                </span>
                <span className="text-sm">
                  {
                    trips.filter((t) => t.travellerTypes.includes(style.type))
                      .length
                  }{' '}
                  packages
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
