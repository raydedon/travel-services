import Image from 'next/image'
import Link from 'next/link'

import { buttonVariants } from '@workspace/ui/components/button'

const stats = [
  { value: '9', label: 'Sample packages' },
  { value: '5', label: 'Countries abroad' },
  { value: '24/7', label: 'On-trip support' },
]

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
      <div>
        <p className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          Tailor-made holidays
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          Discover the world, <span className="text-primary">your way</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
          Domestic and international itineraries shaped around how you like to
          travel, with stays, transfers and experiences in one plan.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#contact"
            className={buttonVariants({ className: 'h-11 px-6' })}
          >
            Get an instant quote
          </Link>
          <Link
            href="/#destinations"
            className={buttonVariants({
              variant: 'outline',
              className: 'h-11 px-6',
            })}
          >
            Explore destinations
          </Link>
        </div>
        <dl className="mt-10 flex flex-wrap gap-10 border-t pt-6">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-xs text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="text-3xl font-bold text-primary">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
        <Image
          src="/photos/hero.jpg"
          alt="Green alpine valley below snow-capped peaks"
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  )
}
