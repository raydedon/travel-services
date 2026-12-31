import { SectionHeading } from '@/components/section-heading'

const questions = [
  [
    'Can a package be changed?',
    'Yes. Treat each itinerary as a starting point: dates, hotels and activities can all be adjusted.',
  ],
  [
    'Are flights included?',
    'Only where a package lists them under inclusions. Otherwise they are quoted separately.',
  ],
  [
    'What taxes apply?',
    'Each price says what it excludes. The quote would show the final figure.',
  ],
  [
    'Can I book online?',
    'Not yet. This is a sample site, so nothing can be booked or paid for.',
  ],
] as const

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <SectionHeading
        id="faq-heading"
        eyebrow="FAQ"
        title="Questions, answered"
      />
      <div className="mt-8 divide-y rounded-xl border">
        {questions.map(([question, answer]) => (
          <details key={question} className="p-4">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-2 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
