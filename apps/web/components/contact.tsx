'use client'

import { Suspense, useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { useSearchParams } from 'next/navigation'

import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'

import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

type Option = { slug: string; title: string }

const field =
  'w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'

// Visual only: nothing is submitted or stored.
function EnquiryForm({
  options,
  selected = '',
}: {
  options: Option[]
  selected?: string
}) {
  const [trip, setTrip] = useState(selected)

  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      <Input aria-label="Your name" placeholder="Your name" className="h-10" />
      <Input
        type="email"
        aria-label="Email address"
        placeholder="you@example.com"
        className="h-10"
      />
      <select
        aria-label="Package"
        value={trip}
        onChange={(event) => setTrip(event.target.value)}
        className={`${field} h-10 sm:col-span-2`}
      >
        <option value="">Not sure yet</option>
        {options.map((option) => (
          <option key={option.slug} value={option.slug}>
            {option.title}
          </option>
        ))}
      </select>
      <textarea
        aria-label="Your plans"
        placeholder="Dates, number of travellers, anything else"
        rows={4}
        className={`${field} py-2 sm:col-span-2`}
      />
      <Button type="button" disabled className="h-10 sm:col-span-2">
        Sending is not available yet
      </Button>
    </div>
  )
}

function LinkedEnquiryForm({ options }: { options: Option[] }) {
  const param = useSearchParams().get('trip')
  const selected = options.find((option) => option.slug === param)?.slug

  return <EnquiryForm key={selected} options={options} selected={selected} />
}

export function Contact({ options }: { options: Option[] }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-muted/50"
    >
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Get a quote"
        >
          This form is a preview. Nothing you type is sent or stored.
        </SectionHeading>
        <Suspense fallback={<EnquiryForm options={options} />}>
          <LinkedEnquiryForm options={options} />
        </Suspense>
        <p className="mt-6 flex flex-wrap justify-center gap-6 text-sm">
          <a href={site.phoneHref} className="flex items-center gap-1.5">
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-1.5"
          >
            <Mail className="size-4 text-primary" aria-hidden="true" />
            {site.email}
          </a>
        </p>
      </div>
    </section>
  )
}
