'use client'

import { useEffect, useState } from 'react'
import { BedDouble, Car, ChevronDown, MapPin, Utensils } from 'lucide-react'
import { flushSync } from 'react-dom'

import { Badge } from '@workspace/ui/components/badge'
import { Button } from '@workspace/ui/components/button'

import type { Itinerary, Stay } from '@/lib/itineraries/schema'

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

function dayDate(startDate: string, offset: number) {
  const date = new Date(`${startDate}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + offset)
  return dateFormat.format(date)
}

const mealPlans: Record<Stay['mealPlan'], string> = {
  'room-only': 'Room only',
  breakfast: 'Room with breakfast',
  'half-board': 'Breakfast and dinner',
  'full-board': 'All meals',
}

function StayDetails({ stay }: { stay: Stay }) {
  return (
    <div className="rounded-lg border p-3">
      <p className="flex flex-wrap items-center gap-2 font-medium">
        <BedDouble className="size-4 text-primary" aria-hidden="true" />
        {stay.hotel}
        {stay.stars && <Badge variant="secondary">{stay.stars} star</Badge>}
      </p>
      <p className="mt-1 text-muted-foreground">
        {stay.city} · {stay.roomType} · {mealPlans[stay.mealPlan]} · Day{' '}
        {stay.checkInDay} to day {stay.checkOutDay}
      </p>
    </div>
  )
}

export function ItineraryDays({
  days,
  stays,
  startDate,
}: Pick<Itinerary, 'days' | 'stays' | 'startDate'>) {
  const [summarised, setSummarised] = useState(false)

  // A printed copy should hold every detail, whatever is collapsed on screen.
  useEffect(() => {
    let closed: HTMLDetailsElement[] = []
    function expand() {
      flushSync(() => setSummarised(false))
      closed = [
        ...document.querySelectorAll<HTMLDetailsElement>('details:not([open])'),
      ]
      closed.forEach((element) => (element.open = true))
    }
    function restore() {
      closed.forEach((element) => (element.open = false))
    }
    window.addEventListener('beforeprint', expand)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', expand)
      window.removeEventListener('afterprint', restore)
    }
  }, [])

  return (
    <section aria-labelledby="itinerary-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="itinerary-heading" className="text-2xl font-bold">
          Day-wise itinerary
        </h2>
        <div role="group" aria-label="View" className="flex gap-2 print:hidden">
          {[false, true].map((value) => (
            <Button
              key={String(value)}
              type="button"
              variant={summarised === value ? 'default' : 'outline'}
              aria-pressed={summarised === value}
              onClick={() => setSummarised(value)}
            >
              {value ? 'Summarised' : 'Detailed'}
            </Button>
          ))}
        </div>
      </div>

      {summarised ? (
        <ol className="mt-4 divide-y rounded-xl border">
          {days.map((day, index) => (
            <li key={index} className="flex gap-4 p-4">
              <span className="w-14 shrink-0 font-semibold text-primary">
                Day {index + 1}
              </span>
              <span>
                <span className="block font-medium">{day.title}</span>
                <span className="text-sm text-muted-foreground">
                  {day.activities.map((a) => a.title).join(' · ') || day.city}
                </span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="mt-4 flex flex-col gap-3">
          {days.map((day, index) => {
            const number = index + 1
            const checkIns = stays.filter((s) => s.checkInDay === number)

            return (
              <li key={index}>
                <details open={index === 0} className="group rounded-xl border">
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-4">
                    <Badge>Day {number}</Badge>
                    <span className="flex-1">
                      {startDate && (
                        <span className="block text-xs text-muted-foreground">
                          {dayDate(startDate, index)}
                        </span>
                      )}
                      <span className="font-semibold">{day.title}</span>
                    </span>
                    <ChevronDown
                      className="size-4 shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="flex flex-col gap-4 border-t p-4 text-sm">
                    <p>{day.description}</p>
                    <p className="flex flex-wrap gap-x-6 gap-y-1 text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-4" aria-hidden="true" />
                        {day.city}
                      </span>
                      <span className="flex items-center gap-1.5 capitalize">
                        <Utensils className="size-4" aria-hidden="true" />
                        {day.meals.join(', ') || 'No meals included'}
                      </span>
                    </p>
                    {checkIns.map((stay) => (
                      <StayDetails key={stay.hotel} stay={stay} />
                    ))}
                    {day.activities.length > 0 && (
                      <div>
                        <h3 className="font-semibold">Activities</h3>
                        <ul className="mt-1 list-disc pl-5">
                          {day.activities.map((activity) => (
                            <li key={activity.title}>
                              {activity.title}
                              {activity.duration && ` (${activity.duration})`}
                              {activity.description && (
                                <span className="block text-muted-foreground">
                                  {activity.description}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {day.transfers.map((transfer) => (
                      <p
                        key={`${transfer.from}-${transfer.to}`}
                        className="flex items-start gap-1.5"
                      >
                        <Car
                          className="mt-0.5 size-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>
                          <span className="capitalize">
                            {transfer.mode.replace('-', ' ')}
                          </span>
                          : {transfer.from} to {transfer.to}
                          {transfer.time && ` at ${transfer.time}`}
                        </span>
                      </p>
                    ))}
                  </div>
                </details>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
