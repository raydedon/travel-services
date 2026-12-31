import { CircleCheck } from 'lucide-react'

import { SectionHeading } from '@/components/section-heading'

const points = [
  'Itineraries written around your dates and pace',
  'Local partners for transfers and experiences',
  'One point of contact from enquiry to return',
  'Rail and ferry routes where they make sense',
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-muted/50"
    >
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <SectionHeading
          id="about-heading"
          eyebrow="About"
          title="Planners who start by listening"
        >
          Travel Services is a demonstration travel company. Everything on this
          site, from trips to reviews, is sample content.
        </SectionHeading>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point} className="flex gap-2">
              <CircleCheck
                className="size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
