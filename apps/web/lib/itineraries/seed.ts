// Dummy data. Trips, hotels, prices and timings are all invented.
import type { Day, Itinerary, Transfer } from './schema'

const updatedAt = '2026-12-01T09:00:00Z'

const photo = (name: string, alt: string, height: number, width = 1280) => ({
  src: `/photos/${name}.jpg`,
  alt,
  width,
  height,
})

const cab = (from: string, to: string, time?: string): Transfer => ({
  mode: 'private-cab',
  from,
  to,
  time,
})

const hop = (
  mode: Transfer['mode'],
  from: string,
  to: string,
  time?: string
): Transfer => ({ mode, from, to, time })

const day = (
  city: string,
  title: string,
  description: string,
  activities: string[],
  transfers: Transfer[] = [],
  meals: Day['meals'] = ['breakfast']
): Day => ({
  city,
  title,
  description,
  meals,
  activities: activities.map((activity) => ({ title: activity })),
  transfers,
})

const stay = (
  hotel: string,
  city: string,
  checkInDay: number,
  checkOutDay: number,
  stars: 3 | 4 | 5 = 4,
  mealPlan: Itinerary['stays'][number]['mealPlan'] = 'breakfast',
  roomType = 'Double or twin room'
) => ({ hotel, city, stars, roomType, mealPlan, checkInDay, checkOutDay })

const landExclusions = [
  'Flights to and from the starting city',
  'Lunches and dinners not listed',
  'Entry tickets not listed',
  'Personal expenses and tips',
  'Travel insurance',
]

const abroadExclusions = [
  'Visa fees',
  'Lunches and dinners not listed',
  'Personal expenses and tips',
  'Travel insurance',
  'Anything not listed under inclusions',
]

const gst = 'Excludes 5% GST'
const gstTcs = 'Excludes 5% GST and TCS'

export const seed: Itinerary[] = [
  {
    id: 'trip-kashmir',
    slug: 'kashmir-valley-escape',
    status: 'published',
    updatedAt,
    title: 'Kashmir Valley Escape: Srinagar, Gulmarg and Pahalgam',
    summary:
      'Shikara evenings on Dal Lake, meadows at Gulmarg and river walks in Pahalgam.',
    destination: { name: 'Kashmir', country: 'India' },
    scope: 'domestic',
    travellerTypes: ['couple', 'family'],
    nights: 5,
    price: { amount: 32999, currency: 'INR', taxNote: gst },
    heroImage: photo('kashmir', 'Shikara boats moored on Dal Lake', 757),
    gallery: [],
    highlights: [
      'A night on a houseboat',
      'Sunset shikara ride',
      'Day trips to Gulmarg and Pahalgam',
    ],
    inclusions: [
      '4 nights in hotels and 1 on a houseboat',
      'Daily breakfast and dinner',
      'Private cab for all transfers and sightseeing',
      'One-hour shikara ride',
      'Airport pick-up and drop',
    ],
    exclusions: landExclusions,
    stays: [
      stay('Sample Lakeview Houseboat', 'Srinagar', 1, 2, 4, 'half-board'),
      stay('Sample Chinar Residency', 'Srinagar', 2, 4, 4, 'half-board'),
      stay('Sample Pine Lodge', 'Pahalgam', 4, 6, 4, 'half-board'),
    ],
    days: [
      day(
        'Srinagar',
        'Arrive in Srinagar and drift on Dal Lake',
        'Transfer to your houseboat, then take a shikara out as the light fades.',
        ['Shikara ride on Dal Lake'],
        [cab('Srinagar Airport', 'Dal Lake', '12:00')],
        ['dinner']
      ),
      day(
        'Srinagar',
        'Mughal gardens and the old city',
        'Walk the terraced gardens and browse the old city markets.',
        ['Shalimar and Nishat gardens', 'Old city heritage walk'],
        [cab('Dal Lake', 'Srinagar hotel', '10:00')],
        ['breakfast', 'dinner']
      ),
      day(
        'Gulmarg',
        'Day trip to Gulmarg',
        'Drive up to the meadow, with an optional gondola ride.',
        ['Gulmarg meadow walk'],
        [cab('Srinagar', 'Gulmarg and back', '08:30')],
        ['breakfast', 'dinner']
      ),
      day(
        'Pahalgam',
        'Drive to Pahalgam by the saffron fields',
        'A scenic drive with stops along the Lidder river.',
        ['Saffron field stop', 'Riverside walk'],
        [cab('Srinagar', 'Pahalgam', '09:00')],
        ['breakfast', 'dinner']
      ),
      day(
        'Pahalgam',
        'Valleys around Pahalgam',
        'Spend the day in Betaab and Aru valleys.',
        ['Betaab Valley', 'Aru Valley'],
        [],
        ['breakfast', 'dinner']
      ),
      day(
        'Srinagar',
        'Departure',
        'Return to Srinagar for your flight home.',
        [],
        [cab('Pahalgam', 'Srinagar Airport', '08:00')]
      ),
    ],
  },
  {
    id: 'trip-kerala',
    slug: 'kerala-hills-and-backwaters',
    status: 'published',
    updatedAt,
    title: 'Kerala Hills and Backwaters',
    summary:
      'Tea gardens in Munnar, spice walks in Thekkady and a night on the water at Alleppey.',
    destination: { name: 'Kerala', country: 'India' },
    scope: 'domestic',
    travellerTypes: ['couple', 'family', 'friends'],
    nights: 4,
    price: { amount: 24499, currency: 'INR', taxNote: gst },
    heroImage: photo(
      'kerala',
      'A cottage and tree reflected in Kerala backwaters',
      848
    ),
    gallery: [],
    highlights: [
      'Private houseboat night',
      'Munnar tea estates',
      'Spice plantation walk',
    ],
    inclusions: [
      '3 nights in hotels and 1 on a houseboat',
      'Daily breakfast, all meals on the houseboat',
      'Private cab from Kochi to Kochi',
      'Spice plantation walk',
    ],
    exclusions: landExclusions,
    stays: [
      stay('Sample Tea County Resort', 'Munnar', 1, 3),
      stay('Sample Spice Grove', 'Thekkady', 3, 4),
      stay('Sample Backwater Houseboat', 'Alleppey', 4, 5, 4, 'full-board'),
    ],
    days: [
      day(
        'Munnar',
        'Kochi to Munnar',
        'Climb into the hills past waterfalls and tea estates.',
        ['Waterfall stops on the way'],
        [cab('Kochi Airport', 'Munnar', '10:00')],
        []
      ),
      day(
        'Munnar',
        'Tea country',
        'A full day among the estates and viewpoints.',
        ['Tea museum', 'Mattupetty Dam viewpoint']
      ),
      day(
        'Thekkady',
        'Spices and the Periyar forests',
        'Drive to Thekkady and tour a working spice garden.',
        ['Spice plantation walk'],
        [cab('Munnar', 'Thekkady', '09:00')]
      ),
      day(
        'Alleppey',
        'Board your houseboat',
        'Cruise the canals and dine on board.',
        ['Backwater cruise'],
        [cab('Thekkady', 'Alleppey jetty', '08:00')],
        ['breakfast', 'lunch', 'dinner']
      ),
      day(
        'Kochi',
        'Departure from Kochi',
        'Disembark after breakfast and head to the airport.',
        [],
        [cab('Alleppey', 'Kochi Airport', '09:30')]
      ),
    ],
  },
  {
    id: 'trip-goa',
    slug: 'goa-beach-break',
    status: 'published',
    updatedAt,
    title: 'Goa Beach Break',
    summary:
      'An easy long weekend of beaches, Old Goa churches and a river cruise.',
    destination: { name: 'Goa', country: 'India' },
    scope: 'domestic',
    travellerTypes: ['friends', 'couple', 'solo'],
    nights: 3,
    price: { amount: 14999, currency: 'INR', taxNote: gst },
    heroImage: photo('goa', 'Colourful beach huts under coconut palms', 850),
    gallery: [],
    highlights: ['South Goa beaches', 'Sunset river cruise', 'Old Goa'],
    inclusions: [
      '3 nights near the beach',
      'Daily breakfast',
      'Airport transfers',
      'Sunset river cruise',
    ],
    exclusions: landExclusions,
    stays: [stay('Sample Palm Shore Inn', 'Goa', 1, 4, 3)],
    days: [
      day(
        'Goa',
        'Arrive and unwind',
        'Check in and spend the afternoon by the sea.',
        ['Beach evening'],
        [cab('Goa Airport', 'Hotel')],
        []
      ),
      day(
        'Goa',
        'Old Goa and the Mandovi',
        'Heritage churches by day, a river cruise at dusk.',
        ['Old Goa churches', 'Sunset river cruise']
      ),
      day('Goa', 'South Goa at leisure', 'A free day for quieter beaches.', [
        'Free time at Palolem',
      ]),
      day(
        'Goa',
        'Departure',
        'Transfer to the airport.',
        [],
        [cab('Hotel', 'Goa Airport')]
      ),
    ],
  },
  {
    id: 'trip-rajasthan',
    slug: 'royal-rajasthan-circuit',
    status: 'published',
    updatedAt,
    title: 'Royal Rajasthan: Jaipur, Jodhpur and Udaipur',
    summary:
      "Forts, palaces and bazaars across three of Rajasthan's great cities.",
    destination: { name: 'Rajasthan', country: 'India' },
    scope: 'domestic',
    travellerTypes: ['family', 'group'],
    nights: 6,
    startDate: '2027-02-14',
    price: { amount: 38750, currency: 'INR', taxNote: gst },
    heroImage: photo(
      'rajasthan',
      'The pink facade of Hawa Mahal in Jaipur',
      874
    ),
    gallery: [],
    highlights: ['Amber Fort', 'Mehrangarh Fort', 'Lake Pichola boat ride'],
    inclusions: [
      '6 nights in heritage-style hotels',
      'Daily breakfast',
      'Private vehicle for the whole circuit',
      'Guided fort visits',
      'Lake Pichola boat ride',
    ],
    exclusions: landExclusions,
    stays: [
      stay('Sample Haveli Jaipur', 'Jaipur', 1, 3),
      stay('Sample Blue City Palace', 'Jodhpur', 3, 5),
      stay('Sample Lake Court', 'Udaipur', 5, 7),
    ],
    days: [
      day(
        'Jaipur',
        'Welcome to the pink city',
        'Settle in and explore the walled city.',
        ['Hawa Mahal and bazaar walk'],
        [cab('Jaipur Airport', 'Hotel')],
        []
      ),
      day(
        'Jaipur',
        'Amber and the City Palace',
        'Forts and royal courtyards.',
        ['Amber Fort', 'City Palace and Jantar Mantar']
      ),
      day(
        'Jodhpur',
        'Road to the blue city',
        'Drive west and stroll the clock tower market.',
        ['Clock tower market'],
        [cab('Jaipur', 'Jodhpur', '08:00')]
      ),
      day('Jodhpur', 'Mehrangarh', 'The great fort and the old lanes below.', [
        'Mehrangarh Fort',
        'Jaswant Thada',
      ]),
      day(
        'Udaipur',
        'Via Ranakpur to Udaipur',
        'Stop at the marble temples on the way.',
        ['Ranakpur temples'],
        [cab('Jodhpur', 'Udaipur', '08:00')]
      ),
      day('Udaipur', 'City of lakes', 'Palace by morning, water by evening.', [
        'City Palace',
        'Lake Pichola boat ride',
      ]),
      day(
        'Udaipur',
        'Departure',
        'Transfer to the airport.',
        [],
        [cab('Hotel', 'Udaipur Airport')]
      ),
    ],
  },
  {
    id: 'trip-almaty',
    slug: 'almaty-mountains-and-canyons',
    status: 'published',
    updatedAt,
    title: 'Almaty Mountains and Canyons',
    summary:
      'City viewpoints, alpine lakes and the red cliffs of Charyn Canyon.',
    destination: { name: 'Almaty', country: 'Kazakhstan' },
    scope: 'international',
    travellerTypes: ['friends', 'family', 'group'],
    nights: 4,
    startDate: '2027-05-12',
    price: { amount: 89500, currency: 'INR', taxNote: gstTcs },
    heroImage: photo('almaty', 'Sandstone cliffs near Almaty', 853),
    gallery: [],
    highlights: ['Kok-Tobe cable car', 'Shymbulak', 'Charyn Canyon'],
    inclusions: [
      'Return economy flights from Delhi',
      '4 nights in a 4-star hotel',
      'Daily breakfast',
      'Shared transfers and tours',
      'Gala dinner on day 3',
    ],
    exclusions: abroadExclusions,
    stays: [stay('Sample Alatau Hotel', 'Almaty', 1, 5)],
    days: [
      day(
        'Almaty',
        'Delhi to Almaty and Kok-Tobe',
        'Land, check in and ride up to the city viewpoint.',
        ['Kok-Tobe cable car'],
        [
          hop('flight', 'Delhi', 'Almaty', '07:30'),
          hop('shared', 'Almaty Airport', 'Hotel'),
        ],
        ['dinner']
      ),
      day(
        'Almaty',
        'City tour and Green Bazaar',
        "Parks, the cathedral and the city's busiest market.",
        ['Panfilov Park', 'Green Bazaar'],
        [hop('shared', 'Hotel', 'City centre', '09:30')]
      ),
      day(
        'Almaty',
        'Medeu and Shymbulak',
        'Up to the skating rink and ski resort, then a gala dinner.',
        ['Medeu rink', 'Shymbulak gondola'],
        [hop('shared', 'Hotel', 'Medeu', '09:00')],
        ['breakfast', 'dinner']
      ),
      day(
        'Almaty',
        'Charyn Canyon',
        'A long, rewarding day in the canyon.',
        ['Charyn Canyon walk'],
        [hop('shared', 'Hotel', 'Charyn Canyon and back', '07:00')],
        ['breakfast', 'lunch']
      ),
      day(
        'Almaty',
        'Fly home',
        'Last shopping before the flight to Delhi.',
        ['Arbat Street stroll'],
        [hop('flight', 'Almaty', 'Delhi', '18:40')]
      ),
    ],
  },
  {
    id: 'trip-bali',
    slug: 'bali-temples-and-terraces',
    status: 'published',
    updatedAt,
    title: 'Bali Temples and Rice Terraces',
    summary: "Ubud's green terraces followed by slow days on the south coast.",
    destination: { name: 'Bali', country: 'Indonesia' },
    scope: 'international',
    travellerTypes: ['couple', 'solo'],
    nights: 5,
    price: { amount: 54900, currency: 'INR', taxNote: gstTcs },
    heroImage: photo('bali', 'Green rice terraces in Bali', 853),
    gallery: [],
    highlights: ['Tegallalang terraces', 'Uluwatu at sunset', 'Nusa Penida'],
    inclusions: [
      '5 nights in 4-star stays',
      'Daily breakfast',
      'Private airport transfers',
      'Ubud and Uluwatu tours',
      'Nusa Penida day trip',
    ],
    exclusions: ['International flights', ...abroadExclusions],
    stays: [
      stay('Sample Terrace Retreat', 'Ubud', 1, 3),
      stay('Sample Coral Bay Resort', 'Seminyak', 3, 6),
    ],
    days: [
      day(
        'Ubud',
        'Arrive and head inland',
        'Drive to Ubud and settle among the fields.',
        [],
        [cab('Denpasar Airport', 'Ubud')],
        []
      ),
      day('Ubud', 'Terraces and temples', 'The classic Ubud circuit.', [
        'Tegallalang rice terraces',
        'Tirta Empul temple',
      ]),
      day(
        'Seminyak',
        'South to the coast and Uluwatu',
        'Change base, then watch the sunset from the cliffs.',
        ['Uluwatu temple'],
        [cab('Ubud', 'Seminyak', '10:00')]
      ),
      day(
        'Nusa Penida',
        'Island day trip',
        'Cross by boat for cliff viewpoints.',
        ['Kelingking viewpoint'],
        [hop('ferry', 'Sanur', 'Nusa Penida and back', '07:30')],
        ['breakfast', 'lunch']
      ),
      day('Seminyak', 'Free day', 'Beach, spa or cafés, as you please.', []),
      day(
        'Seminyak',
        'Departure',
        'Transfer to the airport.',
        [],
        [cab('Seminyak', 'Denpasar Airport')]
      ),
    ],
  },
  {
    id: 'trip-dubai',
    slug: 'dubai-city-and-desert',
    status: 'published',
    updatedAt,
    title: 'Dubai City and Desert',
    summary:
      'Skyline views, an abra crossing on the creek and an evening in the dunes.',
    destination: { name: 'Dubai', country: 'United Arab Emirates' },
    scope: 'international',
    travellerTypes: ['family', 'friends', 'group'],
    nights: 4,
    price: { amount: 62400, currency: 'INR', taxNote: gstTcs },
    heroImage: photo('dubai', 'A wooden boat before the Dubai skyline', 852),
    gallery: [],
    highlights: ['Burj Khalifa', 'Desert safari', 'Old Dubai'],
    inclusions: [
      '4 nights in a 4-star hotel',
      'Daily breakfast',
      'Airport transfers',
      'Burj Khalifa ticket',
      'Desert safari with dinner',
    ],
    exclusions: ['International flights', ...abroadExclusions],
    stays: [stay('Sample Creek Tower Hotel', 'Dubai', 1, 5)],
    days: [
      day(
        'Dubai',
        'Arrival and creek evening',
        'Check in and cross the creek by abra.',
        ['Abra ride and souks'],
        [cab('Dubai Airport', 'Hotel')],
        []
      ),
      day('Dubai', 'Modern Dubai', 'Towers, fountains and the marina.', [
        'Burj Khalifa observation deck',
        'Dubai Fountain',
      ]),
      day(
        'Dubai',
        'Desert safari',
        'Dune drive and dinner under the stars.',
        ['Dune drive', 'Camp dinner'],
        [hop('shared', 'Hotel', 'Desert camp', '15:00')],
        ['breakfast', 'dinner']
      ),
      day('Dubai', 'At leisure', 'Shop, swim or add a theme park.', []),
      day(
        'Dubai',
        'Departure',
        'Transfer to the airport.',
        [],
        [cab('Hotel', 'Dubai Airport')]
      ),
    ],
  },
  {
    id: 'trip-switzerland',
    slug: 'swiss-alps-by-rail',
    status: 'published',
    updatedAt,
    title: 'Swiss Alps by Rail',
    summary: 'Lucerne, Interlaken and Zermatt, linked by mountain railways.',
    destination: { name: 'Switzerland', country: 'Switzerland' },
    scope: 'international',
    travellerTypes: ['couple', 'family'],
    nights: 6,
    price: { amount: 214000, currency: 'INR', taxNote: gstTcs },
    heroImage: photo(
      'switzerland',
      'Zermatt village below the Matterhorn',
      1280,
      853
    ),
    gallery: [],
    highlights: ['Rail pass travel', 'Lake Lucerne cruise', 'Matterhorn views'],
    inclusions: [
      '6 nights in hotels',
      'Daily breakfast',
      'Second-class rail pass',
      'Lake Lucerne cruise',
    ],
    exclusions: ['International flights', ...abroadExclusions],
    stays: [
      stay('Sample Lakeside Hotel', 'Lucerne', 1, 3),
      stay('Sample Jungfrau Lodge', 'Interlaken', 3, 5),
      stay('Sample Matterhorn Chalet', 'Zermatt', 5, 7),
    ],
    days: [
      day(
        'Lucerne',
        'Zurich to Lucerne',
        'Take the train to the lake and wander the old town.',
        ['Chapel Bridge walk'],
        [hop('train', 'Zurich Airport', 'Lucerne')],
        []
      ),
      day('Lucerne', 'On the lake', 'Cruise, then ride up for the view.', [
        'Lake Lucerne cruise',
      ]),
      day(
        'Interlaken',
        'Over the Brünig pass',
        'One of the prettiest short rail journeys.',
        ['Harder Kulm viewpoint'],
        [hop('train', 'Lucerne', 'Interlaken', '10:05')]
      ),
      day('Interlaken', 'Lauterbrunnen valley', 'Waterfalls and villages.', [
        'Lauterbrunnen and Wengen',
      ]),
      day(
        'Zermatt',
        'To the Matterhorn',
        'Ride south into the car-free village.',
        ['Village walk'],
        [hop('train', 'Interlaken', 'Zermatt', '09:00')]
      ),
      day('Zermatt', 'Mountain day', 'Choose a ridge railway or a trail.', [
        'Gornergrat excursion',
      ]),
      day(
        'Zermatt',
        'Departure',
        'Return to Zurich by train.',
        [],
        [hop('train', 'Zermatt', 'Zurich Airport', '08:15')]
      ),
    ],
  },
  {
    id: 'trip-maldives',
    slug: 'maldives-overwater-retreat',
    status: 'published',
    updatedAt,
    title: 'Maldives Overwater Retreat',
    summary:
      'Four quiet nights above a turquoise lagoon, arranged around you two.',
    destination: { name: 'Maldives', country: 'Maldives' },
    scope: 'international',
    travellerTypes: ['couple'],
    nights: 4,
    price: { amount: null, currency: 'INR', taxNote: gstTcs },
    heroImage: photo('maldives', 'A wooden pier to overwater villas', 857),
    gallery: [],
    highlights: ['Overwater villa', 'House reef snorkelling', 'Sunset cruise'],
    inclusions: [
      '4 nights in an overwater villa',
      'All meals',
      'Speedboat transfers',
      'Sunset cruise',
    ],
    exclusions: ['International flights', ...abroadExclusions],
    stays: [
      stay(
        'Sample Lagoon Resort',
        'North Malé Atoll',
        1,
        5,
        5,
        'full-board',
        'Overwater villa'
      ),
    ],
    days: [
      day(
        'North Malé Atoll',
        'Arrive by speedboat',
        'Transfer across the lagoon to your villa.',
        [],
        [hop('ferry', 'Malé Airport', 'Resort')],
        ['dinner']
      ),
      day(
        'North Malé Atoll',
        'Reef morning',
        'Snorkel straight off the house reef.',
        ['Guided snorkelling'],
        [],
        ['breakfast', 'lunch', 'dinner']
      ),
      day(
        'North Malé Atoll',
        'Sunset cruise',
        'A slow day and an evening on the water.',
        ['Sunset cruise'],
        [],
        ['breakfast', 'lunch', 'dinner']
      ),
      day(
        'North Malé Atoll',
        'At leisure',
        'Nothing planned at all.',
        [],
        [],
        ['breakfast', 'lunch', 'dinner']
      ),
      day(
        'North Malé Atoll',
        'Departure',
        'Speedboat back to the airport.',
        [],
        [hop('ferry', 'Resort', 'Malé Airport')]
      ),
    ],
  },
]
