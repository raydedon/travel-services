import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, CircleCheck, Eye } from 'lucide-react'

import { Badge } from '@workspace/ui/components/badge'
import { buttonVariants } from '@workspace/ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
} from '@workspace/ui/components/card'

import { ShareButton } from '@/components/share-button'
import type { Itinerary } from '@/lib/itineraries/schema'
import { formatDuration, formatPrice } from '@/lib/site'

export function ItineraryCard({ trip }: { trip: Itinerary }) {
  const href = `/trips/${trip.slug}`
  const more = trip.inclusions.length - 3

  return (
    <Card className="w-full pt-0 transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3]">
        <Image
          src={trip.heroImage.src}
          alt={trip.heroImage.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <ShareButton path={href} title={trip.title} />
          <Link
            href={href}
            aria-label={`View ${trip.title}`}
            className={buttonVariants({
              variant: 'secondary',
              size: 'icon-sm',
            })}
          >
            <Eye />
          </Link>
        </div>
        <Badge className="absolute bottom-3 left-3 uppercase">
          {trip.scope}
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-2">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {formatDuration(trip.nights)}
        </p>
        <h3 className="line-clamp-2 text-base font-semibold">
          <Link href={href} className="hover:text-primary">
            {trip.title}
          </Link>
        </h3>
        <CardDescription className="line-clamp-2">
          {trip.summary}
        </CardDescription>
        <ul className="flex flex-col items-start gap-1">
          {trip.inclusions.slice(0, 3).map((item) => (
            <li
              key={item}
              className="flex max-w-full items-center gap-1.5 rounded-full bg-primary/10 px-2 py-0.5 text-xs"
            >
              <CircleCheck
                className="size-3 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>
        {more > 0 && (
          <Link
            href={`${href}#inclusions`}
            className="text-xs text-muted-foreground hover:text-primary"
          >
            +{more} more
          </Link>
        )}
      </CardContent>
      <CardFooter className="mt-auto justify-between gap-3">
        <p>
          <span className="block text-xs text-muted-foreground uppercase">
            {trip.price.amount === null ? 'Price' : 'Starting from'}
          </span>
          <span className="text-lg font-bold">
            {formatPrice(trip.price.amount)}
          </span>
        </p>
        <Link
          href={`/?trip=${trip.slug}#contact`}
          className={buttonVariants({ size: 'lg' })}
        >
          Get quote
        </Link>
      </CardFooter>
    </Card>
  )
}
