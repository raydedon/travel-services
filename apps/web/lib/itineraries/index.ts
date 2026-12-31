import { itinerarySchema, type Itinerary } from './schema'
import { seed } from './seed'

export * from './schema'

// The only place that knows where content comes from. To move to a CMS,
// replace `seed` here with a fetch; records are validated either way.
async function load(): Promise<Itinerary[]> {
  return itinerarySchema
    .array()
    .parse(seed)
    .filter((trip) => trip.status === 'published')
}

export async function getItineraries() {
  return load()
}

export async function getItinerary(slug: string) {
  return (await load()).find((trip) => trip.slug === slug)
}
