import { Card, CardContent } from '@workspace/ui/components/card'

import { SectionHeading } from '@/components/section-heading'

const reviews = [
  {
    name: 'Sample traveller A',
    trip: 'Kerala',
    text: 'The pace was just right and every driver was waiting when we arrived.',
  },
  {
    name: 'Sample traveller B',
    trip: 'Bali',
    text: 'We asked for two changes and had a revised plan the same day.',
  },
  {
    name: 'Sample traveller C',
    trip: 'Switzerland',
    text: 'Having the rail legs worked out for us saved hours of planning.',
  },
]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-20 bg-muted/50"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Sample reviews"
          title="What travellers might say"
        >
          These quotes are placeholders, not real reviews.
        </SectionHeading>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name} className="flex">
              <Card className="w-full">
                <CardContent>
                  <blockquote className="text-base">“{review.text}”</blockquote>
                  <p className="mt-4 font-semibold">{review.name}</p>
                  <p className="text-muted-foreground">{review.trip} trip</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
