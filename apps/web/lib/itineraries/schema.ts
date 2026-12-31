import { z } from 'zod'

// The contract between the site and its content source. Records stay plain
// JSON so that a CMS can supply them without changes to the components.

export const travellerTypes = [
  'couple',
  'family',
  'friends',
  'group',
  'solo',
] as const

const dayNumber = z.number().int().positive()

export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
})

export const staySchema = z.object({
  hotel: z.string(),
  city: z.string(),
  stars: z.union([z.literal(3), z.literal(4), z.literal(5)]).optional(),
  roomType: z.string(),
  mealPlan: z.enum(['room-only', 'breakfast', 'half-board', 'full-board']),
  checkInDay: dayNumber,
  checkOutDay: dayNumber,
})

export const activitySchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  duration: z.string().optional(),
})

export const transferSchema = z.object({
  mode: z.enum(['flight', 'private-cab', 'shared', 'train', 'ferry']),
  from: z.string(),
  to: z.string(),
  /** Local time, HH:mm. */
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
    .optional(),
})

export const daySchema = z.object({
  title: z.string(),
  city: z.string(),
  description: z.string(),
  meals: z.array(z.enum(['breakfast', 'lunch', 'dinner'])),
  activities: z.array(activitySchema),
  transfers: z.array(transferSchema),
})

export const itinerarySchema = z
  .object({
    id: z.string(),
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    status: z.enum(['draft', 'published']),
    updatedAt: z.iso.datetime(),
    title: z.string(),
    summary: z.string(),
    destination: z.object({ name: z.string(), country: z.string() }),
    scope: z.enum(['domestic', 'international']),
    travellerTypes: z.array(z.enum(travellerTypes)),
    nights: z.number().int().positive(),
    /** Only for fixed departures. */
    startDate: z.iso.date().optional(),
    price: z.object({
      /** Per person, whole units. `null` means the price is quoted on request. */
      amount: z.number().int().positive().nullable(),
      currency: z.literal('INR'),
      taxNote: z.string().optional(),
    }),
    heroImage: imageSchema,
    gallery: z.array(imageSchema),
    highlights: z.array(z.string()),
    inclusions: z.array(z.string()),
    exclusions: z.array(z.string()),
    stays: z.array(staySchema),
    /** A day's position in this list is its day number. */
    days: z.array(daySchema),
  })
  .refine((trip) => trip.days.length === trip.nights + 1, {
    message: 'days must have one more entry than nights',
    path: ['days'],
  })
  .refine(
    (trip) =>
      trip.stays.every(
        (stay) =>
          stay.checkInDay < stay.checkOutDay &&
          stay.checkOutDay <= trip.days.length
      ),
    { message: 'stays must fall within the trip', path: ['stays'] }
  )

export type Itinerary = z.infer<typeof itinerarySchema>
export type TravellerType = (typeof travellerTypes)[number]
export type Stay = z.infer<typeof staySchema>
export type Day = z.infer<typeof daySchema>
export type Transfer = z.infer<typeof transferSchema>
