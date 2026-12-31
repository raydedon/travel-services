'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'next/navigation'

import { Button } from '@workspace/ui/components/button'
import { Input } from '@workspace/ui/components/input'

import { ItineraryCard } from '@/components/destinations/itinerary-card'
import {
  travellerTypes,
  type Itinerary,
  type TravellerType,
} from '@/lib/itineraries/schema'

type Scope = Itinerary['scope'] | 'all'

const scopes: Scope[] = ['all', 'domestic', 'international']

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Button
      type="button"
      size="lg"
      variant={pressed ? 'default' : 'outline'}
      aria-pressed={pressed}
      onClick={onClick}
      className="rounded-full capitalize"
    >
      {children}
    </Button>
  )
}

export function DestinationExplorer({
  trips,
  initialType = 'all',
}: {
  trips: Itinerary[]
  initialType?: TravellerType | 'all'
}) {
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<Scope>('all')
  const [destination, setDestination] = useState('all')
  const [type, setType] = useState(initialType)

  const inScope = trips.filter(
    (trip) => scope === 'all' || trip.scope === scope
  )
  const names = [...new Set(inScope.map((t) => t.destination.name))].sort()
  const needle = query.trim().toLowerCase()
  const results = inScope.filter(
    (trip) =>
      (destination === 'all' || trip.destination.name === destination) &&
      (type === 'all' || trip.travellerTypes.includes(type)) &&
      [trip.title, trip.destination.name, trip.destination.country]
        .join(' ')
        .toLowerCase()
        .includes(needle)
  )

  function reset() {
    setQuery('')
    setScope('all')
    setDestination('all')
    setType('all')
  }

  return (
    <div className="mt-8 flex flex-col items-center gap-4">
      <div className="relative w-full max-w-2xl">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search destinations and packages"
          placeholder="Search destinations or packages (Kerala, Bali, Dubai…)"
          className="h-12 bg-background pl-10"
        />
      </div>

      <div
        role="group"
        aria-label="Domestic or international"
        className="flex flex-wrap justify-center gap-2"
      >
        {scopes.map((value) => (
          <Chip
            key={value}
            pressed={scope === value}
            onClick={() => {
              setScope(value)
              setDestination('all')
            }}
          >
            {value}
          </Chip>
        ))}
      </div>

      <div
        role="group"
        aria-label="Destination"
        className="flex flex-wrap justify-center gap-2"
      >
        <Chip
          pressed={destination === 'all'}
          onClick={() => setDestination('all')}
        >
          All destinations
        </Chip>
        {names.map((name) => (
          <Chip
            key={name}
            pressed={destination === name}
            onClick={() => setDestination(name)}
          >
            {name} ({inScope.filter((t) => t.destination.name === name).length})
          </Chip>
        ))}
      </div>

      <div
        role="group"
        aria-label="Traveller type"
        className="flex flex-wrap justify-center gap-2"
      >
        {(['all', ...travellerTypes] as const).map((value) => (
          <Chip
            key={value}
            pressed={type === value}
            onClick={() => setType(value)}
          >
            {value === 'all' ? 'Everyone' : value}
          </Chip>
        ))}
      </div>

      <p role="status" className="text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? 'package' : 'packages'}
      </p>

      {results.length > 0 ? (
        <ul className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((trip) => (
            <li key={trip.id} className="flex">
              <ItineraryCard trip={trip} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-12 text-center">
          <p>No packages match those filters.</p>
          <Button type="button" variant="link" onClick={reset}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  )
}

/** Reads `?type=` so the travel style links can preselect a filter. */
export function LinkedDestinationExplorer({ trips }: { trips: Itinerary[] }) {
  const param = useSearchParams().get('type')
  const type = travellerTypes.find((value) => value === param) ?? 'all'

  return <DestinationExplorer key={type} trips={trips} initialType={type} />
}
