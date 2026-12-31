import type { Metadata } from 'next'
import { CircleCheck, CircleX } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { buttonVariants } from '@workspace/ui/components/button'
import { Card, CardContent } from '@workspace/ui/components/card'

import { ShareButton } from '@/components/share-button'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { ItineraryDays } from '@/components/trip/itinerary-days'
import { PrintButton } from '@/components/trip/print-button'
import { getItineraries, getItinerary } from '@/lib/itineraries'
import { formatDuration, formatPrice, site } from '@/lib/site'

export async function generateStaticParams() {
  return (await getItineraries()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/trips/[slug]'>): Promise<Metadata> {
  const trip = await getItinerary((await params).slug)
  if (!trip) return {}

  return {
    title: `${trip.title} | ${site.name}`,
    description: trip.summary,
  }
}

function List({
  title,
  items,
  icon: Icon,
}: {
  title: string
  items: string[]
  icon: typeof CircleCheck
}) {
  return (
    <div>
      <h2 className="text-xl font-bold">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <Icon
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default async function TripPage({ params }: PageProps<'/trips/[slug]'>) {
  const trip = await getItinerary((await params).slug)
  if (!trip) notFound()

  const overview = [
    ['Duration', formatDuration(trip.nights)],
    ['Stays', `${trip.stays.length}`],
    ['Activities', `${trip.days.flatMap((d) => d.activities).length}`],
    ['Transfers', `${trip.days.flatMap((d) => d.transfers).length}`],
  ]

  return (
    <>
      <SiteHeader />
      <main>
        <div className="relative isolate flex min-h-[60vh] items-end print:min-h-64">
          <Image
            src={trip.heroImage.src}
            alt={trip.heroImage.alt}
            fill
            preload
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="mx-auto w-full max-w-7xl px-4 py-10 text-white sm:px-6 lg:px-8">
            <h1 className="max-w-3xl text-3xl font-bold text-balance sm:text-5xl">
              {trip.title}
            </h1>
            <p className="mt-3 max-w-2xl">{trip.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2 print:hidden">
              <PrintButton />
              <ShareButton
                path={`/trips/${trip.slug}`}
                title={trip.title}
                label="Share"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_20rem] lg:px-8">
          <div className="flex min-w-0 flex-col gap-10">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-2xl font-bold">
                Journey overview
              </h2>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {overview.map(([label, value]) => (
                  <div key={label} className="rounded-xl border p-4">
                    <dt className="text-xs text-muted-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {trip.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-full bg-primary/10 px-3 py-1"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            <ItineraryDays
              days={trip.days}
              stays={trip.stays}
              startDate={trip.startDate}
            />

            <div
              id="inclusions"
              className="grid scroll-mt-20 gap-8 md:grid-cols-2"
            >
              <List
                title="Inclusions"
                items={trip.inclusions}
                icon={CircleCheck}
              />
              <List title="Exclusions" items={trip.exclusions} icon={CircleX} />
            </div>
          </div>

          <aside className="self-start lg:sticky lg:top-24">
            <Card>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <p className="text-xs text-muted-foreground uppercase">
                    Package price per person
                  </p>
                  <p className="text-3xl font-bold">
                    {formatPrice(trip.price.amount)}
                  </p>
                  <p className="text-muted-foreground">{trip.price.taxNote}</p>
                </div>
                <Link
                  href={`/?trip=${trip.slug}#contact`}
                  className={buttonVariants({
                    className: 'h-10 print:hidden',
                  })}
                >
                  Get quote
                </Link>
                <div className="border-t pt-4">
                  <p className="font-semibold">Need help?</p>
                  <p>
                    <a href={site.phoneHref}>{site.phone}</a>
                  </p>
                  <p>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
