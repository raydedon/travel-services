import { Headset, Map, Tag, Briefcase } from 'lucide-react'

import { Card, CardContent } from '@workspace/ui/components/card'

import { SectionHeading } from '@/components/section-heading'

const services = [
  {
    icon: Map,
    title: 'Bespoke itineraries',
    text: 'Flexible plans that leave room for your own discoveries.',
  },
  {
    icon: Headset,
    title: 'On-trip support',
    text: 'A person to talk to when a connection slips or plans change.',
  },
  {
    icon: Tag,
    title: 'Clear pricing',
    text: 'Inclusions, exclusions and taxes set out before you decide.',
  },
  {
    icon: Briefcase,
    title: 'Complete logistics',
    text: 'Flights, hotels, transfers and tickets arranged together.',
  },
]

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <SectionHeading
        id="services-heading"
        eyebrow="Why us"
        title="Travel services"
      />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <li key={service.title} className="flex">
            <Card className="w-full">
              <CardContent>
                <service.icon
                  className="size-8 text-primary"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
                <p className="mt-1 text-muted-foreground">{service.text}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}
