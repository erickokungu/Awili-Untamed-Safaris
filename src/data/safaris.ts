export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
  accommodation: string;
}

export type KenyaDestinationId = 'maasai-mara' | 'amboseli' | 'nairobi-rift' | 'samburu-coast';

export interface SafariPackage {
  id: string;
  slug: string;
  title: string;
  country: 'Kenya';
  filterCountry: KenyaDestinationId;
  duration: string;
  durationDays: number;
  price: number;
  category: string;
  type: 'Luxury' | 'Mid-range' | 'Budget';
  safariType: 'Private' | 'Group';
  accommodation: string;
  parks: string[];
  groupSize: string;
  bestTime: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  image: string;
  images: string[];
  isFeatured: boolean;
  itinerary: ItineraryDay[];
}

export interface HeroSlide {
  id: string;
  image: string;
  mobileImage?: string;
  mobileAvifImage?: string;
  alt: string;
  location: string;
  objectPosition?: string;
}

export interface DestinationItem {
  country: KenyaDestinationId;
  name: string;
  highlights: string;
  image: string;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
}

export interface JournalFaq {
  question: string;
  answer: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  metaDescription: string;
  seoKeywords: string[];
  image: string;
  paragraphs: string[];
  sections: JournalSection[];
  faqs: JournalFaq[];
}

const CLD_BASE = 'https://res.cloudinary.com/i8j3uh9x/image/upload';
/** Native >2.09MP high-res photography — sharpened + responsive up to 4K */
export const cld = (publicId: string, width = 3840, quality: 'good' | 'best' = 'best') =>
  `${CLD_BASE}/e_sharpen:30,f_auto,q_auto:${quality},c_limit,w_${width}/${publicId}`;

/** ≤2.09MP originals — AI Super-Resolution upscaled cleanly up to 4K */
export const cldHd = (publicId: string, width = 3840, quality: 'good' | 'best' = 'best') =>
  `${CLD_BASE}/e_upscale/e_sharpen:35,f_auto,q_auto:${quality},c_limit,w_${width}/${publicId}`;

export const cldHeroDesktop = (publicId: string, gravity = 'auto:subject') =>
  `${CLD_BASE}/e_upscale/e_sharpen:40,f_auto,q_auto:best,c_fill,g_${gravity},ar_16:9,w_3840/${publicId}`;

export const cldHeroMobile = (publicId: string, gravity = 'auto:subject') =>
  `${CLD_BASE}/e_upscale/e_sharpen:30,f_auto,q_auto:best,c_fill,g_${gravity},ar_3:4,w_1080/${publicId}`;

/**
 * Real HD/4K WebP wildlife & safari photography shot in the wild by Awili Untamed Safaris,
 * securely hosted on Cloudinary (i8j3uh9x) with AI Super-Resolution + responsive AVIF/WebP delivery.
 */
export const IMAGES = {
  maraSunset: cldHd('awili/kenya/mara-wildebeest-dusk'),
  maraCrossing: cldHd('awili/kenya/mara-river-crossing'),
  maraCheetahHunt: cldHd('awili/kenya/mara-cheetah-hunt'),
  amboseliKilimanjaro: cld('awili/kenya/amboseli-kilimanjaro-tusker'),
  amboseliCamp: cldHd('awili/kenya/amboseli-camp-kilimanjaro'),
  amboseliTsavoElephants: cldHd('awili/kenya/amboseli-tsavo-elephants'),
  nairobiNationalPark: cld('awili/kenya/nairobi-np-giraffe-skyline'),
  lakeNakuru: cldHd('awili/kenya/lake-nakuru-flamingos-zebras'),
  hotAirBalloon: cld('awili/kenya/mara-balloons-bright'),
  leopardAcacia: cld('awili/kenya/samburu-leopard-acacia'),
  landCruiserElephant: cldHd('awili/kenya/land-cruiser-elephant'),
  landCruiserLion: cld('awili/kenya/land-cruiser-lion'),
  awiliGuideCruiser: cld('awili/kenya/awili-guide-cruiser'),
  awiliGuestsSavannah: cld('awili/kenya/awili-guests-savannah'),
  luxuryCamp: cldHd('awili/kenya/amboseli-camp-kilimanjaro'),
  kenyaLodgePool: cldHd('awili/kenya/kenya-lodge-pool'),
  tsavoSaltLick: cld('awili/kenya/tsavo-salt-lick-elephants'),
  dianiWatamuBeach: cld('awili/kenya/diani-watamu-beach'),
  maasaiDancers: cldHd('awili/kenya/maasai-cultural-dancers'),
  tsavoWestSign: cldHd('awili/kenya/tsavo-west-gate-sign'),
  tsavoKaribuniGate: cldHd('awili/kenya/tsavo-west-karibuni-gate'),
  maraCheetahCubs: cld('awili/kenya/mara-cheetah-mother-cubs'),
  olPejetaRhinos: cld('awili/kenya/ol-pejeta-rhinos'),
  kenyaRhinoTrail: cld('awili/kenya/kenya-rhino-trail'),
  kenyaLioness: cldHd('awili/kenya/kenya-lioness-bush'),
  watamuBay: cldHd('awili/kenya/watamu-turquoise-bay'),
  coastInfinityPool: cldHd('awili/kenya/coast-infinity-pool'),
  coastSunsetDining: cldHd('awili/kenya/coast-sunset-dining'),
  coastOceanSuite: cldHd('awili/kenya/coast-ocean-suite'),
  coastSunsetResort: cldHd('awili/kenya/coast-sunset-resort'),
  safariLodgeRockPool: cldHd('awili/kenya/safari-lodge-rock-pool'),
  lakeNakuruRhinoFlamingos: cldHd('awili/hero/11_lake_nakuru_rhino'),
  maraBalloonGuests: cld('awili/kenya/mara-balloon-guests'),
  samburuCruiser: cld('awili/kenya/samburu-leopard-cruiser'),
  kenyaLionsCruiser: cld('awili/kenya/kenya-lions-cruiser'),
  kenyaGiraffe: cld('awili/kenya/kenya-giraffe-savannah'),
  watamuBeachCabana: cldHd('awili/kenya/watamu-beach-cabana'),
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: cldHeroDesktop('awili/hero/01_leopard_acacia_dusk'),
    mobileAvifImage: '/assets/hero-mobile-lcp.avif',
    mobileImage: '/assets/hero-mobile-lcp.webp',
    alt: 'Leopard resting on an acacia branch at dusk in Kenya',
    location: 'Samburu & Laikipia, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-2',
    image: cldHeroDesktop('awili/hero/02_cruiser_interior'),
    mobileImage: cldHeroMobile('awili/hero/02_cruiser_interior'),
    alt: 'Smiling travelers and guide inside a custom pop-top 4x4 safari Land Cruiser in Kenya',
    location: 'Kenya 4x4 Safari Fleet',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-3',
    image: cldHeroDesktop('awili/kenya/amboseli-tsavo-elephants'),
    mobileImage: cldHeroMobile('awili/kenya/amboseli-tsavo-elephants'),
    alt: 'Real Kenyan elephant family with calves crossing a red-earth safari track in Amboseli and Tsavo',
    location: 'Amboseli & Tsavo, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-4',
    image: cldHeroDesktop('awili/kenya/mara-river-crossing', 'auto'),
    mobileImage: cldHeroMobile('awili/kenya/mara-river-crossing', 'auto'),
    alt: 'Wildebeest herds crossing the Mara River during the Great Migration in Maasai Mara',
    location: 'Maasai Mara, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-5',
    image: cldHeroDesktop('awili/kenya/watamu-turquoise-bay'),
    mobileImage: cldHeroMobile('awili/kenya/watamu-turquoise-bay'),
    alt: 'Turquoise Indian Ocean lagoon and white coral beach along Kenya’s Watamu and Diani coastline',
    location: 'Watamu & Diani Coast, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-6',
    image: cldHeroDesktop('awili/kenya/coast-infinity-pool', 'auto'),
    mobileImage: cldHeroMobile('awili/kenya/coast-infinity-pool', 'auto'),
    alt: 'Oceanfront infinity swimming pool lined with umbrellas overlooking Kenya’s turquoise Indian Ocean',
    location: 'Diani & Watamu Resorts, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-7',
    image: cldHeroDesktop('awili/kenya/coast-sunset-resort', 'auto'),
    mobileImage: cldHeroMobile('awili/kenya/coast-sunset-resort', 'auto'),
    alt: 'Golden sunset over palm-fringed beachfront Swahili suites on the Kenyan coast',
    location: 'Mombasa & Diani Beach, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-8',
    image: cldHeroDesktop('awili/hero/11_lake_nakuru_rhino'),
    mobileImage: cldHeroMobile('awili/hero/11_lake_nakuru_rhino'),
    alt: 'White rhino with pelicans and pink flamingos along the Lake Nakuru shoreline',
    location: 'Lake Nakuru National Park, Kenya',
    objectPosition: 'object-center',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    country: 'maasai-mara',
    name: 'Maasai Mara',
    highlights: 'Great Migration · Big Cats · Balloon Safaris',
    image: IMAGES.maraCrossing,
  },
  {
    country: 'amboseli',
    name: 'Amboseli & Tsavo',
    highlights: 'Kilimanjaro Views · Iconic Elephant Herds',
    image: IMAGES.amboseliKilimanjaro,
  },
  {
    country: 'nairobi-rift',
    name: 'Nairobi & Rift Valley',
    highlights: 'Nairobi National Park · Lake Nakuru · Naivasha',
    image: IMAGES.nairobiNationalPark,
  },
  {
    country: 'samburu-coast',
    name: 'Samburu & Coast',
    highlights: 'Special Five · Watamu & Diani Beach',
    image: IMAGES.dianiWatamuBeach,
  },
];

export const HOSPITALITY_PARTNERS = [
  { name: 'Serena Hotels', subtitle: 'Lodges & Luxury Camps' },
  { name: 'Sarova Hotels', subtitle: 'Kenya Safari Resorts' },
  { name: 'Sweetwaters Serena', subtitle: 'Ol Pejeta Sanctuary' },
  { name: 'Kempinski Hotels', subtitle: 'Villa Rosa & Olare Mara' },
  { name: 'PrideInn Hotels', subtitle: 'Nairobi & Coastal Resorts' },
  { name: 'Elewana Collection', subtitle: 'Boutique Bush Camps' },
];

export const SAFARI_PACKAGES: SafariPackage[] = [
  {
    id: 'awili-nairobi-01',
    slug: 'nairobi-national-park-wildlife-safari',
    title: 'Nairobi National Park Half-Day & Full-Day Wildlife Safari',
    country: 'Kenya',
    filterCountry: 'nairobi-rift',
    duration: '1 Day',
    durationDays: 1,
    price: 220,
    category: 'Wildlife Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Nairobi Hotel / JKIA Airport Pickup & Drop-off',
    parks: ['Nairobi National Park', 'Ivory Burning Site Monument'],
    groupSize: '1–8 guests',
    bestTime: 'Year-round',
    rating: 5.0,
    reviewCount: 165,
    shortDescription:
      'Track lions, endangered black rhinos, giraffes, and buffalo in the world’s only national park framed by a capital city skyline.',
    description:
      'Just twenty minutes from downtown Nairobi and JKIA, Nairobi National Park offers an extraordinary wild escape where endangered black rhinos, prides of lions, Rothschild giraffes, and hippos roam open savannah plains against the dramatic backdrop of Nairobi’s modern skyline. Ideal for layovers, business travelers, families, or as a thrilling kickoff to your Kenyan safari.',
    highlights: [
      'Private 4x4 pop-top Land Cruiser with expert naturalist guide',
      'Spot black & white rhinos, lions, giraffes, zebras & over 400 bird species',
      'Visit the historic Ivory Burning Site Monument & hippo pools',
      'Optional add-on stops at Sheldrick Elephant Orphanage & Giraffe Centre',
    ],
    includes: [
      'Nairobi National Park KWS conservation & entry fees',
      'Private 4x4 safari Land Cruiser with pop-up roof',
      'Professional English-speaking safari driver-guide',
      'Complimentary pickup & drop-off from Nairobi hotels or JKIA',
      'Bottled drinking water during the game drive',
    ],
    excludes: [
      'Lunch & personal refreshments',
      'Optional Sheldrick Elephant Orphanage or Giraffe Centre entry fees',
      'Tips & personal travel insurance',
    ],
    image: IMAGES.nairobiNationalPark,
    images: [IMAGES.nairobiNationalPark, IMAGES.kenyaLionsCruiser],
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi National Park Game Drive & Skyline Safari',
        description:
          'Early 6:00 AM pickup from your Nairobi hotel or JKIA airport to catch predators at their most active. Enter through the Main Gate for a 4- to 6-hour game drive across open grass plains, riverine forests, and the historic Ivory Burning Site—spotting lions, black rhinos, giraffes, elands, and crowned cranes with Nairobi’s skyline rising behind them. Optional afternoon extensions to the David Sheldrick Elephant Orphanage and Giraffe Centre can be arranged before drop-off.',
        meals: 'Bottled Water Included (Optional Lunch Stop)',
        accommodation: 'Drop-off at Nairobi Hotel or JKIA Airport',
      },
    ],
  },
  {
    id: 'awili-001',
    slug: '6-day-maasai-mara-lake-naivasha-amboseli-safari',
    title: 'Maasai Mara, Lake Naivasha & Amboseli Safari',
    country: 'Kenya',
    filterCountry: 'maasai-mara',
    duration: '6 Days',
    durationDays: 6,
    price: 1650,
    category: 'Multi-Park Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Mid-range Safari Lodges & Tented Camps',
    parks: ['Maasai Mara National Reserve', 'Lake Naivasha', 'Amboseli National Park'],
    groupSize: '2–8 guests',
    bestTime: 'Year-round (Peak Migration Jul–Oct)',
    rating: 5.0,
    reviewCount: 214,
    shortDescription:
      'Experience Kenya’s iconic southern circuit—tracking Big Five in Maasai Mara, cruising hippo waters on Lake Naivasha, and photographing elephants beneath Mount Kilimanjaro.',
    description:
      'Designed as the definitive first-time Kenya safari, this 6-day private 4x4 expedition links three contrasting ecosystems. Spend two full days tracking big cats and migrating herds across the sweeping plains of Maasai Mara, unwind with a scenic Rift Valley boat safari and Crescent Island walking experience at Lake Naivasha, and conclude in Amboseli National Park where giant tuskers roam wetlands beneath snow-capped Mount Kilimanjaro.',
    highlights: [
      'Private 4x4 pop-top Land Cruiser with guaranteed window seats',
      'Full-day game drive to the Mara River with bush picnic lunch',
      'Lake Naivasha boat cruise among hippos and African fish eagles',
      'Iconic elephant herds framed by Mount Kilimanjaro in Amboseli',
    ],
    includes: [
      'All Kenya park & reserve entry fees (Mara, Naivasha, Amboseli)',
      'Private 4x4 safari Land Cruiser with pop-up roof',
      'Full-board accommodation in vetted lodges & tented camps',
      'Experienced English-speaking KPSGA-certified safari guide',
      'JKIA airport / Nairobi hotel transfers & bottled drinking water',
    ],
    excludes: [
      'International flights & Kenya eTA',
      'Optional Maasai Mara Sunrise Hot Air Balloon ($485)',
      'Optional Maasai cultural village visit, tips & personal beverages',
    ],
    image: IMAGES.maraCheetahHunt,
    images: [IMAGES.maraCheetahHunt, IMAGES.maraCheetahCubs, IMAGES.maraCrossing, IMAGES.maraSunset],
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Maasai Mara National Reserve',
        description:
          'Morning departure from Nairobi with a scenic stop at the Great Rift Valley viewpoint. Arrive at your Mara camp in time for lunch before heading out on your first afternoon game drive across the Talek and Musiara plains.',
        meals: 'Lunch & Dinner',
        accommodation: 'Maasai Mara Mid-range Tented Camp',
      },
      {
        day: 2,
        title: 'Full Day Exploring Maasai Mara',
        description:
          'Spend a full day tracking lions, cheetahs, leopards, elephants, and buffalo across the reserve with a picnic lunch near the Mara River—the famous stage of the Great Wildebeest Migration.',
        meals: 'Breakfast, Picnic Lunch & Dinner',
        accommodation: 'Maasai Mara Mid-range Tented Camp',
      },
      {
        day: 3,
        title: 'Maasai Mara to Lake Naivasha',
        description:
          'Optional dawn sunrise game drive or Maasai village visit, then drive into the Great Rift Valley to Lake Naivasha. Enjoy an afternoon boat cruise past pods of hippos and optional walking safari on Crescent Island.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Lake Naivasha Lakeside Lodge',
      },
      {
        day: 4,
        title: 'Lake Naivasha to Amboseli National Park',
        description:
          'Depart after breakfast south toward Amboseli National Park. Arrive for lunch and embark on an afternoon game drive as afternoon clouds clear to reveal Mount Kilimanjaro.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Amboseli Safari Lodge / Tented Camp',
      },
      {
        day: 5,
        title: 'Amboseli Wetlands & Observation Hill',
        description:
          'Full-day exploration of Amboseli’s spring-fed marshes where large elephant families bathe, plus panoramic views from Observation Hill and big cat sightings along the dry lakebed.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Amboseli Safari Lodge / Tented Camp',
      },
      {
        day: 6,
        title: 'Sunrise Game Drive & Return to Nairobi',
        description:
          'Catch golden sunrise photographs of Kilimanjaro during a final early-morning drive before returning to Nairobi for your hotel drop-off or evening flight at JKIA.',
        meals: 'Breakfast',
        accommodation: 'Drop-off at Nairobi Hotel or JKIA Airport',
      },
    ],
  },
  {
    id: 'awili-004',
    slug: 'amboseli-tsavo-red-elephants-skyflight-safari',
    title: 'Amboseli & Tsavo Red Elephants + Skyflight Safari',
    country: 'Kenya',
    filterCountry: 'amboseli',
    duration: '3 Days',
    durationDays: 3,
    price: 1480,
    category: 'Multi-Park Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Safari Lodges & Tented Camps',
    parks: ['Amboseli National Park', 'Tsavo West National Park'],
    groupSize: '2–8 guests',
    bestTime: 'Jun–Oct & Jan–Feb',
    rating: 4.9,
    reviewCount: 118,
    shortDescription:
      'Pair Amboseli’s Kilimanjaro elephant herds with Tsavo West’s red-earth wilderness, Mzima Springs, and an optional dawn hot air balloon flight.',
    description:
      'This action-packed 3-day southern Kenya safari combines two legendary elephant strongholds. Start beneath Africa’s highest peak in Amboseli National Park before crossing the dramatic Shetani Lava Flows into rugged Tsavo West—home to the famous dust-red elephants, crystal-clear Mzima Springs underwater hippo observatory, and vast volcanic landscapes.',
    highlights: [
      'Unobstructed sunrise views of Mount Kilimanjaro over Amboseli marshes',
      'Cross the Shetani Lava Flows into Tsavo West National Park',
      'Visit Mzima Springs underwater hippo & crocodile viewing chamber',
      'Optional sunrise hot air balloon flight with bush breakfast',
    ],
    includes: [
      'Amboseli & Tsavo West KWS park entry fees',
      'Private 4x4 safari Land Cruiser with pop-up roof',
      '2 nights full-board lodge/camp accommodation',
      'Professional English-speaking safari guide & bottled water',
      'Nairobi hotel or JKIA pickup & drop-off',
    ],
    excludes: [
      'Optional sunrise balloon flight upgrade',
      'Tips, drinks & personal travel insurance',
    ],
    image: IMAGES.tsavoSaltLick,
    images: [
      IMAGES.tsavoSaltLick,
      IMAGES.amboseliTsavoElephants,
      IMAGES.tsavoWestSign,
      IMAGES.tsavoKaribuniGate,
    ],
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Amboseli National Park',
        description:
          'Morning pickup from Nairobi and drive south across Maasai land into Amboseli. Check in for lunch followed by an afternoon game drive tracking elephants, wildebeest, zebras, and lions.',
        meals: 'Lunch & Dinner',
        accommodation: 'Amboseli Tented Camp',
      },
      {
        day: 2,
        title: 'Dawn Skyflight & Transfer to Tsavo West',
        description:
          'Early sunrise game drive (or optional sunrise hot air balloon flight) beneath Kilimanjaro, then drive past the Shetani Lava Flows into Tsavo West to explore Mzima Springs and rhino country.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Tsavo West Safari Lodge',
      },
      {
        day: 3,
        title: 'Tsavo Morning Safari & Return to Nairobi',
        description:
          'Final morning game drive spotting Tsavo’s iconic red elephants and kudu before driving back to Nairobi (or optional SGR train connection to Mombasa/Diani).',
        meals: 'Breakfast',
        accommodation: 'Drop-off in Nairobi or SGR Station',
      },
    ],
  },
  {
    id: 'awili-005',
    slug: 'lake-nakuru-flamingo-rhino-sanctuary',
    title: 'Lake Nakuru Flamingo & Rhino Sanctuary',
    country: 'Kenya',
    filterCountry: 'nairobi-rift',
    duration: '2 Days',
    durationDays: 2,
    price: 899,
    category: 'Birding & Wildlife',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Lake Nakuru Safari Lodge',
    parks: ['Lake Nakuru National Park'],
    groupSize: '1–8 guests',
    bestTime: 'Year-round',
    rating: 5.0,
    reviewCount: 94,
    shortDescription:
      'A high-impact Rift Valley getaway famous for both black and white rhinos, tree-climbing lions, Rothschild giraffes, and flamingo-lined soda shores.',
    description:
      'Perfect for a weekend escape or short Kenya itinerary, Lake Nakuru National Park packs extraordinary wildlife density into a compact Rift Valley sanctuary. Track endangered black and southern white rhinos along the acacia shoreline, scan yellow-barked fever trees for leopards and lions, and admire flocks of pink flamingos and pelicans.',
    highlights: [
      'One of Kenya’s premier sanctuaries for black & white rhinos',
      'Spot Rothschild giraffes, Cape buffalo, leopards & tree-climbing lions',
      'Panoramic Rift Valley views from Baboon Cliff and Out of Africa Lookout',
      'Short scenic 3-hour drive from Nairobi with Rift Valley escarpment stop',
    ],
    includes: [
      'Lake Nakuru National Park KWS entry fees',
      'Private 4x4 safari Land Cruiser with pop-up roof',
      '1 night full-board lodge accommodation inside/near the park',
      'Professional driver-guide, bottled water & Nairobi transfers',
    ],
    excludes: [
      'Drinks, tips & personal travel insurance',
    ],
    image: IMAGES.lakeNakuru,
    images: [IMAGES.lakeNakuru, IMAGES.lakeNakuruRhinoFlamingos],
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Lake Nakuru National Park',
        description:
          'Depart Nairobi via the Great Rift Valley viewpoint. Arrive at Lake Nakuru for lunch and spend the afternoon exploring the lakeshore, Baboon Cliff, and Makalia Falls.',
        meals: 'Lunch & Dinner',
        accommodation: 'Lake Nakuru Safari Lodge',
      },
      {
        day: 2,
        title: 'Morning Rhino Tracking & Nairobi Return',
        description:
          'Early-morning game drive focusing on white and black rhinos, Rothschild giraffes, and big cats before departing for Nairobi with afternoon arrival.',
        meals: 'Breakfast',
        accommodation: 'Drop-off at Nairobi Hotel or JKIA',
      },
    ],
  },
  {
    id: 'awili-balloon-02',
    slug: 'maasai-mara-sunrise-skyflight-champagne-breakfast',
    title: 'Maasai Mara Hot Air Balloon Safari & Champagne Breakfast',
    country: 'Kenya',
    filterCountry: 'maasai-mara',
    duration: '1 Day',
    durationDays: 1,
    price: 485,
    category: 'Hot Air Balloon Safari',
    type: 'Luxury',
    safariType: 'Group',
    accommodation: 'Pickup from Your Maasai Mara Camp or Lodge',
    parks: ['Maasai Mara National Reserve'],
    groupSize: '1–16 guests per basket',
    bestTime: 'Year-round',
    rating: 5.0,
    reviewCount: 142,
    shortDescription:
      'Drift silently over the Maasai Mara at sunrise in a hot air balloon, followed by a celebratory champagne bush breakfast on the savannah.',
    description:
      'Experience the Maasai Mara from an unforgettable bird’s-eye perspective. Launching just before dawn, your licensed balloon pilot glides quietly above winding riverine forests, hippo pools, and vast wildlife plains as the sun paints the savannah gold. Touch down to a full cooked champagne breakfast laid out under an acacia tree before returning on a morning game drive.',
    highlights: [
      '60-minute sunrise hot air balloon flight over Maasai Mara',
      'Full bush breakfast with chilled sparkling wine upon landing',
      'Pre-dawn 4x4 transfer from your Mara camp & return game drive',
      'Commemorative flight certificate signed by your pilot',
    ],
    includes: [
      'Licensed Maasai Mara sunrise balloon flight & launch fees',
      'Champagne bush breakfast on the savannah',
      'Return 4x4 camp transfers & flight certificate',
    ],
    excludes: [
      'Maasai Mara park entry fees (covered by your main safari)',
      'Overnight lodge accommodation & gratuities',
    ],
    image: IMAGES.hotAirBalloon,
    images: [IMAGES.hotAirBalloon, IMAGES.maraBalloonGuests],
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Dawn Launch, Savannah Skyflight & Bush Breakfast',
        description:
          '5:00 AM transfer from your Mara camp to the launch site. Watch the envelopes inflate against the pre-dawn sky, ascend at sunrise for roughly one hour over herds of elephants, giraffes, and big cats, then celebrate with a freshly cooked champagne breakfast on the plains.',
        meals: 'Champagne Bush Breakfast',
        accommodation: 'Return transfer to your Maasai Mara Lodge/Camp',
      },
    ],
  },
  {
    id: 'awili-009',
    slug: '4-day-samburu-wild-frontier-leopard-tracking',
    title: 'Samburu Wild Frontier & Leopard Tracking',
    country: 'Kenya',
    filterCountry: 'samburu-coast',
    duration: '4 Days',
    durationDays: 4,
    price: 1799,
    category: 'Wildlife Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Ewaso Nyiro Riverfront Tented Camp',
    parks: ['Samburu National Reserve', 'Buffalo Springs National Reserve'],
    groupSize: '2–6 guests',
    bestTime: 'Jun–Oct & Dec–Mar',
    rating: 5.0,
    reviewCount: 83,
    shortDescription:
      'Venture north of the Equator to Samburu’s rugged riverbanks to spot the rare Samburu Special Five and elusive leopards in fewer crowds.',
    description:
      'Set along the palm-lined Ewaso Nyiro River in northern Kenya, Samburu National Reserve offers dramatic red-earth horizons, uncrowded game drives, and wildlife found nowhere else in southern Kenya—the Samburu Special Five: reticulated giraffe, Grevy’s zebra, Somali ostrich, gerenuk, and Beisa oryx—alongside thriving leopard and elephant populations.',
    highlights: [
      'Track the rare Samburu Special Five north of the Equator',
      'Exceptional leopard sightings along the Ewaso Nyiro riverbanks',
      'Explore both Samburu and neighboring Buffalo Springs reserves',
      'Authentic cultural visit with a traditional Samburu manyatta',
    ],
    includes: [
      'Samburu & Buffalo Springs reserve fees',
      'Private 4x4 safari Land Cruiser with pop-up roof',
      '3 nights full-board riverfront tented camp accommodation',
      'Expert local safari guide, bottled water & Nairobi transfers',
    ],
    excludes: [
      'Optional domestic flight upgrade from Wilson Airport',
      'Cultural village entry fee, drinks & tips',
    ],
    image: IMAGES.leopardAcacia,
    images: [IMAGES.leopardAcacia, IMAGES.samburuCruiser, IMAGES.maasaiDancers],
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi North Across the Equator to Samburu',
        description:
          'Scenic drive past Mount Kenya highlands and across the Equator at Nanyuki into arid northern Kenya. Arrive at your Ewaso Nyiro riverfront camp for lunch and an evening game drive.',
        meals: 'Lunch & Dinner',
        accommodation: 'Samburu Riverfront Tented Camp',
      },
      {
        day: 2,
        title: 'Samburu Special Five & Leopard Corridors',
        description:
          'Full day exploring Samburu’s doum-palm riverbanks and rocky kopjes—searching for leopards, lions, reticulated giraffes, Grevy’s zebras, and gerenuk.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Samburu Riverfront Tented Camp',
      },
      {
        day: 3,
        title: 'Buffalo Springs & Samburu Cultural Village',
        description:
          'Cross into Buffalo Springs for crystal-clear desert oasis sightings and elephant herds, with an optional afternoon visit to a welcoming Samburu community village.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Samburu Riverfront Tented Camp',
      },
      {
        day: 4,
        title: 'Morning Predator Drive & Nairobi Return',
        description:
          'Early predator-tracking drive along the river before returning south through the central highlands to Nairobi.',
        meals: 'Breakfast',
        accommodation: 'Drop-off at Nairobi Hotel or JKIA',
      },
    ],
  },
  {
    id: 'awili-honeymoon-01',
    slug: '5-day-maasai-mara-amboseli-luxury-honeymoon-safari',
    title: 'Maasai Mara & Amboseli Luxury Honeymoon Safari',
    country: 'Kenya',
    filterCountry: 'maasai-mara',
    duration: '5 Days',
    durationDays: 5,
    price: 2250,
    category: 'Honeymoon & Luxury',
    type: 'Luxury',
    safariType: 'Private',
    accommodation: 'Boutique Luxury Tented Suites & Honeymoon Villas',
    parks: ['Maasai Mara National Reserve', 'Amboseli National Park'],
    groupSize: '2 guests (Private Couple)',
    bestTime: 'Year-round',
    rating: 5.0,
    reviewCount: 46,
    shortDescription:
      'A romantic private Kenya honeymoon combining candlelit bush dinners in Maasai Mara, private game drives, and Kilimanjaro sunrises in Amboseli.',
    description:
      'Crafted exclusively for couples celebrating a honeymoon or anniversary, this 5-day private Kenya journey blends unhurried wildlife viewing with intimate luxury tented suites. Enjoy private 4x4 game drives on your own schedule, sundowner cocktails overlooking the plains, a private candlelit bush dinner, and optional Diani Beach extension.',
    highlights: [
      '100% private 4x4 Land Cruiser just for the two of you',
      'Boutique luxury tented suites with private decks & savannah views',
      'Complimentary honeymoon sundowner & candlelit bush dinner',
      'Seamless optional flight extension to Diani Beach coastline',
    ],
    includes: [
      'All Maasai Mara & Amboseli park fees',
      'Private 4x4 safari Land Cruiser & dedicated guide',
      '4 nights luxury full-board honeymoon accommodation',
      'Private sundowner setup & honeymoon room amenities',
      'JKIA VIP meet-and-greet & Nairobi transfers',
    ],
    excludes: [
      'Optional Maasai Mara sunrise balloon flight ($485 pp)',
      'Optional Diani Beach coastal extension & international flights',
    ],
    image: IMAGES.amboseliCamp,
    images: [IMAGES.amboseliCamp, IMAGES.coastSunsetDining, IMAGES.coastOceanSuite],
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Maasai Mara Luxury Camp',
        description:
          'Private departure from Nairobi (by 4x4 or optional Wilson Airport bush flight) to your boutique Mara tented suite. Afternoon game drive followed by champagne sundowners.',
        meals: 'Lunch & Dinner',
        accommodation: 'Maasai Mara Luxury Tented Suite',
      },
      {
        day: 2,
        title: 'Private Big Cat Tracking & Bush Dinner',
        description:
          'Unhurried morning and late-afternoon game drives tailored for photography and privacy, returning to a private lantern-lit bush dinner under the Kenyan stars.',
        meals: 'Breakfast, Lunch & Bush Dinner',
        accommodation: 'Maasai Mara Luxury Tented Suite',
      },
      {
        day: 3,
        title: 'Maasai Mara Sunrise & Transfer to Amboseli',
        description:
          'Optional dawn hot air balloon flight over the Mara, then connect to Amboseli National Park for sunset views of Mount Kilimanjaro from your lodge deck.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Amboseli Luxury Tented Camp',
      },
      {
        day: 4,
        title: 'Kilimanjaro Elephants & Private Sundowners',
        description:
          'Full day photographing Amboseli’s iconic elephant families against Mount Kilimanjaro, with a relaxed afternoon by the lodge pool and golden-hour drive.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Amboseli Luxury Tented Camp',
      },
      {
        day: 5,
        title: 'Sunrise Drive & Nairobi / Diani Connection',
        description:
          'Enjoy a final Kilimanjaro sunrise breakfast before returning to Nairobi or connecting smoothly to Diani Beach for coastal relaxation.',
        meals: 'Breakfast',
        accommodation: 'Drop-off at Nairobi / JKIA or Diani Flight',
      },
    ],
  },
  {
    id: 'awili-007',
    slug: '13-day-kenya-wildlife-diani-beach-escape',
    title: 'Kenya Wildlife, Diani & Watamu Beach Escape',
    country: 'Kenya',
    filterCountry: 'samburu-coast',
    duration: '13 Days',
    durationDays: 13,
    price: 2490,
    category: 'Safari & Beach',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Safari Lodges & Diani / Watamu Beach Resort',
    parks: ['Maasai Mara', 'Lake Nakuru', 'Lake Naivasha', 'Amboseli', 'Diani & Watamu Beach'],
    groupSize: '2–8 guests',
    bestTime: 'Jul–Oct & Dec–Mar',
    rating: 4.9,
    reviewCount: 109,
    shortDescription:
      'The ultimate Kenya bush-to-beach journey: Big Five safaris across four premier parks followed by five sunlit nights along Diani and Watamu beaches.',
    description:
      'Combine Kenya’s greatest wildlife reserves with the turquoise waters of the Mombasa coastline. Track lions and migration herds in Maasai Mara, rhinos in Lake Nakuru, hippos in Naivasha, and Kilimanjaro elephants in Amboseli—before unwinding on the white sands of Diani Beach or Watamu Marine National Park with reef snorkeling and sunset dhow cruises.',
    highlights: [
      'Complete Kenya classic circuit: Mara, Nakuru, Naivasha & Amboseli',
      '5 full nights relaxing on award-winning Diani Beach or Watamu coastline',
      'Wasini Island / Watamu Marine Park snorkeling excursion option',
      'Includes private 4x4 safari vehicle & coastal transfer logistics',
    ],
    includes: [
      'All national park & reserve entry fees',
      'Private 4x4 safari Land Cruiser during safari circuit',
      '12 nights accommodation (Full board on safari, Half board at the coast)',
      'Coastal transfer to Diani / Watamu & return flight/SGR coordination',
      'Professional English-speaking safari guide & bottled water',
    ],
    excludes: [
      'International flights & Kenya eTA',
      'Optional water sports, marine park snorkeling & personal expenses',
    ],
    image: IMAGES.dianiWatamuBeach,
    images: [IMAGES.dianiWatamuBeach, IMAGES.kenyaLodgePool, IMAGES.amboseliKilimanjaro, IMAGES.landCruiserLion],
    isFeatured: false,
    itinerary: [
      { day: 1, title: 'Arrival in Nairobi & City Welcome', description: 'Meet and greet at JKIA and transfer to your Nairobi boutique hotel for rest and safari briefing.', meals: 'Bed & Breakfast', accommodation: 'Nairobi Boutique Hotel' },
      { day: 2, title: 'Nairobi to Maasai Mara National Reserve', description: 'Drive across the Great Rift Valley into Maasai Mara for lunch and an introductory afternoon game drive.', meals: 'Breakfast, Lunch & Dinner', accommodation: 'Maasai Mara Tented Camp' },
      { day: 3, title: 'Full Day Maasai Mara Plains & Mara River', description: 'Explore the Mara River and prime big-cat territories on a full-day game drive with savannah picnic lunch.', meals: 'Breakfast, Picnic Lunch & Dinner', accommodation: 'Maasai Mara Tented Camp' },
      { day: 4, title: 'Maasai Mara to Lake Nakuru National Park', description: 'Optional Maasai village visit before heading north to Lake Nakuru for an afternoon rhino and flamingo drive.', meals: 'Breakfast, Lunch & Dinner', accommodation: 'Lake Nakuru Lodge' },
      { day: 5, title: 'Lake Nakuru to Lake Naivasha', description: 'Morning wildlife drive followed by a short transfer to Lake Naivasha for an afternoon hippo boat safari.', meals: 'Breakfast, Lunch & Dinner', accommodation: 'Lake Naivasha Resort' },
      { day: 6, title: 'Hell’s Gate & Transfer to Amboseli', description: 'Optional cycling or gorge walk at Hell’s Gate before traveling south to Amboseli National Park.', meals: 'Breakfast, Lunch & Dinner', accommodation: 'Amboseli Safari Camp' },
      { day: 7, title: 'Full Day Amboseli Tusker Wetlands', description: 'Full-day game viewing beneath Mount Kilimanjaro with visits to Observation Hill and marshlands.', meals: 'Breakfast, Lunch & Dinner', accommodation: 'Amboseli Safari Camp' },
      { day: 8, title: 'Amboseli to Diani Beach Coastline', description: 'Morning transfer to the coast via SGR or domestic flight, arriving at your Diani Beach resort by afternoon.', meals: 'Breakfast & Dinner', accommodation: 'Diani Beach Oceanfront Resort' },
      { day: 9, title: 'Diani Beach Leisure & Indian Ocean', description: 'Unwind on Diani’s powder-white sands, swim in warm reef-protected waters, or relax poolside.', meals: 'Breakfast & Dinner', accommodation: 'Diani Beach Oceanfront Resort' },
      { day: 10, title: 'Wasini Island & Kisite Marine Snorkeling', description: 'Optional traditional dhow trip to Kisite-Mpunguti Marine Park for dolphin spotting and coral reef snorkeling.', meals: 'Breakfast & Dinner', accommodation: 'Diani Beach Oceanfront Resort' },
      { day: 11, title: 'Kongo River Sunset Canoe & Coastal Dining', description: 'Leisurely beach morning followed by an optional sunset canoe glide along the serene Kongo River estuary.', meals: 'Breakfast & Dinner', accommodation: 'Diani Beach Oceanfront Resort' },
      { day: 12, title: 'Final Coastal Sunrise & Spa Afternoon', description: 'Enjoy a final full day by the Indian Ocean with optional spa treatments or Colobus Conservation visit.', meals: 'Breakfast & Dinner', accommodation: 'Diani Beach Oceanfront Resort' },
      { day: 13, title: 'Coastal Flight to Nairobi for Departure', description: 'Transfer to Ukunda Airstrip for your short flight back to Nairobi to connect with your onward flight.', meals: 'Breakfast', accommodation: 'Departure Transfer' },
    ],
  },
  {
    id: 'awili-ol-pejeta',
    slug: 'ol-pejeta-conservancy-big-five-rhino-safari',
    title: 'Ol Pejeta Conservancy Big Five & Rhino Sanctuary',
    country: 'Kenya',
    filterCountry: 'nairobi-rift',
    duration: '2 Days',
    durationDays: 2,
    price: 680,
    category: 'Wildlife Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Sweetwaters Tented Camp / Laikipia Lodge',
    parks: ['Ol Pejeta Conservancy', 'Sweetwaters Chimpanzee Sanctuary'],
    groupSize: '1–8 guests',
    bestTime: 'Year-round',
    rating: 5.0,
    reviewCount: 64,
    shortDescription:
      'Visit East Africa’s largest black rhino sanctuary, meet the world’s last two northern white rhinos, and explore Sweetwaters Chimpanzee Sanctuary beneath Mount Kenya.',
    description:
      'Set on the Laikipia plateau straddling the Equator with sweeping views of Mount Kenya, Ol Pejeta Conservancy is one of Kenya’s most inspiring conservation success stories. Track all of the Big Five in a private 4x4 Land Cruiser, visit the endangered species enclosure protecting Najin and Fatu (the last two northern white rhinos on earth), and stop at the Sweetwaters Chimpanzee Sanctuary.',
    highlights: [
      'Home to East Africa’s largest black rhino population & all Big Five',
      'Optional visit to the last two Northern White Rhinos on earth',
      'Includes entry to the Sweetwaters Chimpanzee Sanctuary',
      'Cross the Equator at Nanyuki with scenic Mount Kenya vistas',
    ],
    includes: [
      'Ol Pejeta Conservancy & Chimpanzee Sanctuary entry fees',
      'Private 4x4 safari Land Cruiser with pop-up roof',
      '1 night full-board lodge or tented camp accommodation',
      'Professional English-speaking safari guide & Nairobi transfers',
      'Bottled drinking water during all game drives',
    ],
    excludes: [
      'Optional Northern White Rhino enclosure & night game drive add-ons',
      'Drinks, gratuities & personal travel insurance',
    ],
    image: IMAGES.olPejetaRhinos,
    images: [IMAGES.olPejetaRhinos, IMAGES.kenyaRhinoTrail, IMAGES.safariLodgeRockPool, IMAGES.kenyaLioness],
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi Across the Equator to Ol Pejeta Conservancy',
        description:
          'Morning pickup from Nairobi and scenic drive through the central highlands to Nanyuki. Cross the Equator into Ol Pejeta Conservancy for lunch, followed by an afternoon game drive tracking black rhinos, lions, elephants, and visiting the Sweetwaters Chimpanzee Sanctuary.',
        meals: 'Lunch & Dinner',
        accommodation: 'Ol Pejeta Tented Camp / Lodge',
      },
      {
        day: 2,
        title: 'Sunrise Big Five Drive & Return to Nairobi',
        description:
          'Early morning game drive with crisp Mount Kenya views and optional endangered species enclosure visit before departing for Nairobi with afternoon drop-off.',
        meals: 'Breakfast',
        accommodation: 'Drop-off at Nairobi Hotel or JKIA',
      },
    ],
  },
  {
    id: 'awili-watamu-diani',
    slug: 'watamu-diani-mombasa-coast-beach-holiday',
    title: 'Watamu & Diani Mombasa Coast Beach Holiday',
    country: 'Kenya',
    filterCountry: 'samburu-coast',
    duration: '4 Days',
    durationDays: 4,
    price: 790,
    category: 'Safari & Beach',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Oceanfront Resort in Diani or Watamu',
    parks: ['Diani Beach', 'Watamu Marine National Park', 'Mombasa Coast'],
    groupSize: '2–8 guests',
    bestTime: 'Jul–Oct & Dec–Mar',
    rating: 5.0,
    reviewCount: 52,
    shortDescription:
      'Unwind on Kenya’s pristine Mombasa coastline—powder-white Diani sands, Watamu coral reefs, sunset dhow cruises, and Swahili coastal dining.',
    description:
      'Whether paired with a Maasai Mara or Tsavo safari or enjoyed as a standalone tropical getaway, Kenya’s Mombasa coastline offers turquoise coral lagoons, swaying coconut palms, and warm Indian Ocean breezes. Choose between award-winning Diani Beach on the south coast or the marine paradise of Watamu on the north coast, complete with transfers and curated ocean excursions.',
    highlights: [
      '3 nights at a vetted oceanfront resort in Diani Beach or Watamu',
      'Coral reef snorkeling in Watamu Marine Park or Kisite-Mpunguti',
      'Optional sunset dhow cruise on Mida Creek or Kongo River',
      'Seamless SGR Madaraka Express or domestic flight transfers from Nairobi',
    ],
    includes: [
      '3 nights half-board oceanfront resort accommodation',
      'Private return transfers from Ukunda, Malindi, or Mombasa SGR/airport',
      'Dedicated Awili Untamed Safaris coastal concierge support',
    ],
    excludes: [
      'Domestic flights or SGR train tickets (arranged on request)',
      'Optional scuba diving, glass-bottom boat & marine park fees',
    ],
    image: IMAGES.watamuBay,
    images: [
      IMAGES.watamuBay,
      IMAGES.coastInfinityPool,
      IMAGES.coastSunsetResort,
      IMAGES.watamuBeachCabana,
    ],
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Arrival on the Mombasa Coast (Diani or Watamu)',
        description:
          'Meet your coastal transfer at Ukunda Airstrip, Malindi, or Mombasa SGR terminus and check into your palm-fringed beachfront resort for an afternoon swim and Swahili dinner.',
        meals: 'Dinner',
        accommodation: 'Diani / Watamu Oceanfront Resort',
      },
      {
        day: 2,
        title: 'Coral Reef Snorkeling & Marine Park Adventure',
        description:
          'Spend the morning exploring vibrant coral gardens and spotting dolphins in Watamu Marine National Park or Kisite-Mpunguti Marine Park, followed by a relaxed coastal afternoon.',
        meals: 'Breakfast & Dinner',
        accommodation: 'Diani / Watamu Oceanfront Resort',
      },
      {
        day: 3,
        title: 'Leisure Day & Sunset Creek / River Cruise',
        description:
          'Enjoy beachfront relaxation, spa treatments, or kite-surfing, ending with a golden sunset dhow cruise along Mida Creek (Watamu) or Kongo River (Diani).',
        meals: 'Breakfast & Dinner',
        accommodation: 'Diani / Watamu Oceanfront Resort',
      },
      {
        day: 4,
        title: 'Morning Beach Stroll & Departure Transfer',
        description:
          'Leisurely coastal breakfast before your private transfer to the airstrip or SGR station for your return to Nairobi.',
        meals: 'Breakfast',
        accommodation: 'Departure Transfer',
      },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'journal-mara-2027',
    slug: 'best-time-to-visit-maasai-mara-2027',
    title: 'Best Time to Visit Maasai Mara in 2027',
    category: 'Seasonal Planning',
    readTime: '6 min read',
    date: 'December 2026',
    excerpt:
      'The best time to visit Maasai Mara in 2027 depends on your goal: July to October delivers dramatic Great Migration Mara River crossings, January to March brings warm dry skies and big-cat newborn season, and April to May offers lush green landscapes and up to 35% lower lodge rates.',
    metaDescription:
      'Plan your 2027 Maasai Mara safari with our month-by-month guide to Great Migration river crossings, dry-season wildlife viewing, crowd levels, and 2027 park fee seasons.',
    seoKeywords: [
      'best time to visit Maasai Mara 2027',
      'Maasai Mara Great Migration 2027',
      'Mara River crossings months',
      'Kenya safari seasons',
      'Maasai Mara park fees 2027',
    ],
    image: IMAGES.maraCrossing,
    paragraphs: [
      'Because Kenya’s Maasai Mara National Reserve sits at around 1,500 meters above sea level with resident populations of lions, leopards, cheetahs, elephants, and rhinos, wildlife viewing is rewarding every single month of the year. However, rainfall patterns, grass height, camp rates, and the arrival of over 1.5 million migrating wildebeest change the experience dramatically from season to season.',
      'If you are planning a Kenya safari in 2027, choosing the right window—and booking preferred riverfront camps early—will shape both your sightings and your budget.',
    ],
    sections: [
      {
        heading: 'July to October 2027: Peak Great Migration & Mara River Crossings',
        paragraphs: [
          'July through October is the most famous window in the Maasai Mara. Massive herds of wildebeest and zebra cross north from Tanzania into Kenya’s Talek, Musiara, and Mara Triangle sectors, triggering dramatic river crossings past waiting Nile crocodiles and heightened predator activity.',
          'Because this is peak high season (when Maasai Mara reserve entry fees are at their higher seasonal rate and top camps sell out 6 to 9 months ahead), we recommend reserving 2027 Migration dates early—especially if you want a private 4x4 Land Cruiser with flexible dawn departures.',
        ],
      },
      {
        heading: 'January to March 2027: Warm Dry Skies, Short Grass & Big Cats',
        paragraphs: [
          'Often called the insiders’ favorite season, January through March offers crisp sunny mornings, short grass for effortless cheetah and leopard spotting, and far fewer safari vehicles at sightings. Resident antelopes give birth across the plains, keeping lion prides and cheetahs highly active.',
          'Lodge rates are significantly more affordable than July–October, making early 2027 ideal for wildlife photographers, families, and honeymooners.',
        ],
      },
      {
        heading: 'April to June & November to December 2027: Green Season Value',
        paragraphs: [
          'April and May bring the long rains—usually afternoon showers rather than all-day washouts—transforming the Mara into emerald-green hills full of migratory birds and dramatic storm-cloud light. June is a golden shoulder month right before peak pricing kicks in, while November and early December offer short refreshing rains and excellent resident wildlife before the festive rush.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which exact month in 2027 is best for Mara River crossings?',
        answer:
          'Late July, August, and September historically offer the highest probability of witnessing dramatic Mara River crossings, though herds remain in the Maasai Mara into October depending on rainfall.',
      },
      {
        question: 'How far in advance should I book a 2027 Maasai Mara safari?',
        answer:
          'For July–October 2027 Migration safaris, booking 5 to 9 months ahead secures the best camp locations and pricing. For January–June or November, 2 to 4 months in advance is usually comfortable.',
      },
    ],
  },
  {
    id: 'journal-safari-cost',
    slug: 'how-much-does-a-private-kenya-safari-cost',
    title: 'How Much Does a Private Kenya Safari Cost?',
    category: 'Budget & Pricing',
    readTime: '7 min read',
    date: 'December 2026',
    excerpt:
      'A private Kenya safari typically costs $220 for a Nairobi National Park day trip, $275–$420 per person per day for comfortable mid-range 4x4 safaris, and $550–$1,100+ per person per day for luxury tented camps—with per-person rates dropping by 10%–20% when 4 to 6 travelers share one Land Cruiser.',
    metaDescription:
      'Complete 2027 breakdown of private Kenya safari costs per person: park conservation fees, 4x4 Land Cruiser costs, lodge tiers, and smart ways to save without sacrificing wildlife quality.',
    seoKeywords: [
      'how much does a private Kenya safari cost',
      'Kenya safari cost per day',
      'private safari Kenya budget',
      'Maasai Mara safari price',
      'Kenya park fees breakdown',
    ],
    image: IMAGES.landCruiserLion,
    paragraphs: [
      'One of the first questions travelers ask when planning a trip to Kenya is why two itineraries visiting the exact same parks can differ by thousands of dollars. Understanding the four building blocks of a private Kenya safari—park conservation fees, private vehicle costs, accommodation tier, and season—lets you budget accurately with zero surprises.',
      'Unlike group bus tours where you share a schedule with strangers, a private Kenya safari gives your party exclusive use of a custom 4x4 vehicle and dedicated KPSGA-certified guide.',
    ],
    sections: [
      {
        heading: 'Typical Private Kenya Safari Cost Tiers (Per Person, Per Day)',
        paragraphs: [
          'Budget Camping / Economy Lodges ($220 – $290 per person/day): Clean en-suite budget camps or lodges just outside park gates, private safari vehicle, full-board meals, and all park entry fees.',
          'Mid-Range Tented Camps & Lodges ($300 – $480 per person/day): Our most popular tier—spacious en-suite canvas tents or classic safari lodges inside or bordering Maasai Mara, Amboseli, and Lake Nakuru, private 4x4 Land Cruiser, and curated dining.',
          'Luxury & Boutique Conservancies ($550 – $1,200+ per person/day): Intimate eco-luxury suites, private conservancy night drives and bush walks, premium wines, and optional domestic bush flights from Wilson Airport.',
        ],
      },
      {
        heading: 'What Actually Drives the Price? (Park Fees & Group Size)',
        paragraphs: [
          'Park conservation fees are fixed government and county charges (for example, Maasai Mara reserve fees vary between low season and peak July–December season, while KWS parks like Amboseli, Lake Nakuru, and Nairobi National Park carry standard daily conservation rates).',
          'Because the cost of your private 4x4 Land Cruiser, fuel, and guide is fixed per vehicle rather than per person, traveling as a group of 4 or 6 lowers each person’s daily rate substantially compared to a solo traveler or couple.',
        ],
      },
      {
        heading: 'Hidden Costs to Watch Out For',
        paragraphs: [
          'Always verify whether a quote includes all park entry fees, driver-guide allowances, JKIA airport transfers, and bottled water. Optional extras you should budget separately include the Maasai Mara sunrise hot air balloon ($485 pp), Kenya eTA online authorization, Maasai village visits ($20–$30), and guide gratuities.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a private Kenya safari worth it compared to a shared group tour?',
        answer:
          'Yes. With a private 4x4, you control your wake-up times, stay as long as you want at a leopard or lion sighting, and enjoy guaranteed window seats and roof-hatch space—often for only a modest difference when traveling with 2 or more guests.',
      },
      {
        question: 'Are Kenya safari prices cheaper in low season?',
        answer:
          'Yes. Traveling between April and June or November and early December can reduce lodge and camp costs by 20% to 35% while still delivering great resident Big Five wildlife viewing.',
      },
    ],
  },
  {
    id: 'journal-cruiser-vs-van',
    slug: 'kenya-safari-land-cruiser-vs-safari-van',
    title: 'Kenya Safari: Land Cruiser Versus Safari Van',
    category: 'Safari Vehicles',
    readTime: '5 min read',
    date: 'December 2026',
    excerpt:
      'A custom 4x4 Toyota Land Cruiser offers higher ground clearance, smoother suspension, superior mud and off-track capability, and better elevated photography angles than a safari minivan—making it the clear choice for Maasai Mara, Samburu, and rainy-season drives, while a safari van can trim $70–$110 per day on smooth dry-season routes.',
    metaDescription:
      'Comparing a 4x4 Safari Land Cruiser vs. a Safari Tour Van in Kenya: comfort, road handling, photography height, fuel costs, and which vehicle suits your itinerary best.',
    seoKeywords: [
      'Kenya safari Land Cruiser vs safari van',
      '4x4 Land Cruiser safari Kenya',
      'safari van vs jeep Kenya',
      'best safari vehicle Maasai Mara',
    ],
    image: IMAGES.landCruiserElephant,
    paragraphs: [
      'When booking a road safari in Kenya, you will spend 4 to 8 hours a day inside your safari vehicle—both transferring between parks and tracking wildlife along rutted bush tracks. Choosing between a custom 4x4 Toyota Land Cruiser (often called a Safari Jeep) and a 4WD Safari Tour Van (Toyota HiAce) is one of the smartest decisions you can make.',
      'Both vehicles feature pop-up roofs for 360-degree wildlife viewing and guaranteed window seats, but their comfort and off-road performance are worlds apart.',
    ],
    sections: [
      {
        heading: '4x4 Safari Land Cruiser: Built for Kenya’s Wildest Tracks',
        paragraphs: [
          'Extended safari Land Cruisers are purpose-built for African bush terrain. Heavy-duty suspension absorbs corrugated gravel roads around Maasai Mara, Amboseli, and Samburu, dramatically reducing fatigue on longer drives.',
          'Their high ground clearance and true low-range 4x4 drivetrain allow your guide to cross muddy black-cotton soil after rain, ford shallow streams, and reach quiet predator sightings that vans simply cannot safely access.',
        ],
      },
      {
        heading: 'Safari Tour Van: When Does It Make Sense?',
        paragraphs: [
          'A converted safari tour van is lower to the ground with lighter suspension, which makes it roughly $70 to $110 per vehicle per day less expensive than a Land Cruiser. On paved highway corridors and well-graded dry-season tracks—such as a short budget trip to Lake Naivasha or Lake Nakuru—a safari van gets the job done reliably.',
          'However, on bumpy Maasai Mara or Amboseli tracks or during rainy months (March–May and November), vans bounce noticeably more and are much more prone to getting stuck in deep mud.',
        ],
      },
      {
        heading: 'Our Recommendation for Awili Untamed Safaris Guests',
        paragraphs: [
          'At Awili Untamed Safaris, we default to custom 4x4 pop-top Land Cruisers equipped with individual charging ports, cool boxes, binoculars, and wide viewing hatches. When split among 2 to 6 travelers, the extra comfort, reliability, and elevated photographic perspective easily outweigh the small per-person savings of a van.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many passengers fit comfortably in a Kenya 4x4 Safari Land Cruiser?',
        answer:
          'Standard extended Safari Land Cruisers have 6 to 7 passenger window seats behind the driver, ensuring every guest gets an unobstructed window seat and easy access to the pop-up roof.',
      },
      {
        question: 'Do safari Land Cruisers have phone charging ports and coolers?',
        answer:
          'Yes. All Awili Untamed Safaris 4x4 Land Cruisers come fitted with inverter/USB charging ports for cameras and phones plus a cooler box stocked with chilled bottled drinking water.',
      },
    ],
  },
  {
    id: 'journal-six-day-safari',
    slug: 'what-to-expect-on-a-six-day-kenya-safari',
    title: 'What to Expect on a Six-Day Kenya Safari',
    category: 'Itinerary Guide',
    readTime: '6 min read',
    date: 'December 2026',
    excerpt:
      'A classic six-day Kenya safari links Maasai Mara, Lake Naivasha, and Amboseli National Park—delivering early-morning predator drives, relaxed midday camp meals, Rift Valley hippo boat cruises, and Kilimanjaro elephant photography at a comfortable, unhurried pace.',
    metaDescription:
      'Day-by-day expectations for a 6-day Kenya safari: typical daily game-drive schedule, driving distances, meals, lodges, packing tips, and wildlife highlights.',
    seoKeywords: [
      'what to expect on a six day Kenya safari',
      '6 day Kenya safari itinerary',
      'Maasai Mara Naivasha Amboseli',
      'daily safari schedule Kenya',
    ],
    image: IMAGES.maraSunset,
    paragraphs: [
      'Six days is the sweet spot for a first-time Kenya safari. It gives you enough time to experience three radically different landscapes—the endless predator plains of Maasai Mara, the freshwater bird and hippo sanctuary of Lake Naivasha, and the dramatic Kilimanjaro wetlands of Amboseli—without feeling rushed.',
      'Here is what your daily rhythm, road transfers, meals, and wildlife encounters actually look like on the ground.',
    ],
    sections: [
      {
        heading: 'The Daily Safari Rhythm: Dawn Drives & Golden Evenings',
        paragraphs: [
          'Wild cats hunt in the cool hours, so full safari days usually begin with a 6:00 AM wake-up call, fresh Kenyan coffee or tea, and a sunrise departure by 6:30 AM. You spend the crisp morning tracking lions, cheetahs, elephants, and giraffes before returning for a hearty breakfast or enjoying a bush picnic lunch out on the plains.',
          'Midday is for relaxing by the pool, charging cameras, or reading on your tent veranda while animals rest in the shade. Around 3:30 PM, you head back out for golden-hour photography before returning for hot showers, campfire stories, and a three-course dinner.',
        ],
      },
      {
        heading: 'Days 1–2: Maasai Mara | Day 3: Lake Naivasha | Days 4–6: Amboseli',
        paragraphs: [
          'Your first two nights in Maasai Mara immerse you immediately in Big Five country, including a full-day excursion toward the Mara River. On Day 3, you break up the journey in the Great Rift Valley at Lake Naivasha with a peaceful boat cruise alongside hippos and optional guided walk among giraffes on Crescent Island.',
          'Days 4 to 6 take you south to Amboseli National Park, where you wake up to crisp dawn views of Mount Kilimanjaro and watch multi-generational elephant herds cross the spring-fed marshes before returning to Nairobi on Day 6.',
        ],
      },
      {
        heading: 'What to Pack for Six Days in the Kenyan Bush',
        paragraphs: [
          'Pack light in a soft-sided duffel bag: neutral earth-toned layers (khaki, olive, beige) for cool 6:00 AM mornings and warm 26°C afternoons, a lightweight fleece or windbreaker, sunglasses, high-SPF sunscreen, binoculars, a camera with a 200mm–400mm zoom lens, and a universal UK-style Type G adapter.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the drives between parks on a 6-day Kenya safari very long?',
        answer:
          'Driving from Nairobi to Maasai Mara takes about 5 to 5.5 hours with a Rift Valley viewpoint stop, Mara to Naivasha takes about 4.5 hours, and Naivasha to Amboseli takes about 5.5 hours. Scenic stops and comfortable 4x4 Land Cruisers keep the journeys enjoyable, and domestic bush flights are available if you prefer to fly.',
      },
      {
        question: 'Is Wi-Fi and electricity available at safari lodges and tented camps?',
        answer:
          'Yes. Almost all mid-range and luxury Kenya lodges and tented camps offer Wi-Fi in main lounge areas and 24-hour power or solar-inverter charging right inside your tent or room.',
      },
    ],
  },
  {
    id: 'journal-nairobi-np',
    slug: 'nairobi-national-park-safari-near-the-city',
    title: 'Nairobi National Park: A Safari Near the City',
    category: 'Destination Guide',
    readTime: '5 min read',
    date: 'December 2026',
    excerpt:
      'Just 20 minutes from downtown Nairobi and JKIA, Nairobi National Park is the world’s only wildlife national park bordering a capital city—offering private 4x4 half-day and full-day safaris from $220 pp where black rhinos, lions, and giraffes roam in front of the Nairobi skyline.',
    metaDescription:
      'Everything you need to know about visiting Nairobi National Park: wildlife to see, best morning game-drive hours, JKIA layover logistics, and Sheldrick Elephant Orphanage add-ons.',
    seoKeywords: [
      'Nairobi National Park safari',
      'safari near Nairobi city',
      'Nairobi National Park day trip',
      'JKIA layover safari Kenya',
      'Nairobi black rhino safari',
    ],
    image: IMAGES.nairobiNationalPark,
    paragraphs: [
      'Nowhere else on earth can you watch an endangered black rhino graze or a Rothschild giraffe stride across golden savannah while glass skyscrapers shimmer on the horizon. Established in 1946, Nairobi National Park sits just 7 kilometers from Nairobi’s central business district and roughly 20 minutes from Jomo Kenyatta International Airport (JKIA).',
      'Whether you have a 7-hour international layover, a free morning during a business conference, or want an unforgettable Day 1 warm-up before heading to Maasai Mara, Nairobi National Park delivers genuine Big Four wildlife right on the city’s doorstep.',
    ],
    sections: [
      {
        heading: 'Wildlife You Can Spot in Half a Day',
        paragraphs: [
          'Nairobi National Park is one of Kenya’s most successful rhino sanctuaries, protecting healthy populations of both critically endangered eastern black rhinos and southern white rhinos. Visitors regularly encounter prides of lions, Cape buffalo, Maasai giraffes, elands, Coke’s hartebeest, hippos in the river pools, ostriches, and over 400 bird species.',
          'The park’s open southern boundary allows seasonal wildlife movement onto the Kitengela plains, keeping the ecosystem genuinely wild and unfenced to the south.',
        ],
      },
      {
        heading: 'Best Time of Day & Perfect Full-Day City-Wildlife Combo',
        paragraphs: [
          'We strongly recommend a 6:00 AM hotel or JKIA pickup so you enter the Main Gate right as the sun rises—when lions are still active on the roads and the soft light frames the Nairobi skyline beautifully. A focused game drive takes 4 to 5 hours.',
          'Many Awili Untamed Safaris guests pair their morning park drive with the 11:00 AM feeding session at the David Sheldrick Wildlife Trust Elephant Orphanage (pre-booking required), a visit to the Giraffe Centre in Karen, and lunch overlooking the Ngong Hills.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I do a Nairobi National Park safari during a JKIA airport layover?',
        answer:
          'Yes! If your layover at JKIA is at least 6 to 7 hours, our driver-guide meets you right at arrivals with your luggage securely stored in our 4x4 Land Cruiser, takes you straight into the park, and returns you in plenty of time for check-in.',
      },
      {
        question: 'Are there elephants in Nairobi National Park?',
        answer:
          'Wild elephants do not live inside Nairobi National Park due to its proximity to the city, which is why combining your morning drive with the neighboring Sheldrick Elephant Orphanage is so popular.',
      },
    ],
  },
  {
    id: 'journal-honeymoon',
    slug: 'kenya-safari-for-honeymoon-couples',
    title: 'Kenya Safari for Honeymoon Couples',
    category: 'Honeymoon & Romance',
    readTime: '6 min read',
    date: 'December 2026',
    excerpt:
      'Kenya is one of the world’s most romantic honeymoon destinations—combining intimate luxury tented suites, private 4x4 game drives, sunrise Maasai Mara hot air balloons, and candlelit bush dinners with an effortless 1-hour flight to Diani Beach’s white coral sands.',
    metaDescription:
      'Plan the ultimate Kenya honeymoon safari: best romantic parks, Maasai Mara and Amboseli luxury camps, bush-to-beach Diani itineraries, and honeymoon perks.',
    seoKeywords: [
      'Kenya safari for honeymoon couples',
      'Kenya honeymoon safari and beach',
      'Maasai Mara luxury honeymoon',
      'Diani Beach safari honeymoon',
    ],
    image: IMAGES.amboseliCamp,
    paragraphs: [
      'Few honeymoons rival the magic of waking up in a canvas luxury suite to the distant roar of lions, sipping Kenyan coffee on a private deck facing Mount Kilimanjaro, and ending your week barefoot on the turquoise Indian Ocean coast. Kenya’s world-class bush-and-beach infrastructure makes it effortless to pair thrilling wildlife with pure romance.',
      'The key to an extraordinary Kenya honeymoon safari is pacing: fewer hotel changes, more privacy, and handpicked intimate camps.',
    ],
    sections: [
      {
        heading: 'Best Kenya Parks & Camps for Honeymooners',
        paragraphs: [
          'Maasai Mara National Reserve & Private Conservancies: Unmatched big-cat sightings, vast sunset horizons, sunrise hot air balloon flights with champagne bush breakfasts, and boutique camps with private plunge pools and lantern-lit dinners.',
          'Amboseli National Park: Iconic views of snow-capped Mount Kilimanjaro rising above elephant herds—ideal for dramatic couple photography and serene luxury tented retreats.',
          'Samburu National Reserve: Warm, secluded riverfront luxury north of the Equator with far fewer vehicles and star-studded desert skies.',
        ],
      },
      {
        heading: 'The Classic Bush-to-Beach Formula (5 Days Safari + 4 Days Diani Beach)',
        paragraphs: [
          'Our most requested honeymoon structure spends 4 to 5 nights on a private 4x4 safari (Maasai Mara alone, or Maasai Mara plus Amboseli), followed by a direct scheduled flight to Ukunda Airstrip for 4 to 5 nights at a boutique oceanfront villa on Diani Beach.',
          'Because we arrange every road transfer, bush flight, and honeymoon room setup directly from Nairobi, you simply relax and soak in every moment.',
        ],
      },
      {
        heading: 'Signature Honeymoon Touches We Arrange',
        paragraphs: [
          'When you book a honeymoon safari with Awili Untamed Safaris, we coordinate complimentary honeymoon upgrades where available—including private sundowner setups in the bush, candlelit dinners for two, rose-petal turndowns, and a 100% private 4x4 Land Cruiser so your game drives move entirely at your pace.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the ideal length for a Kenya safari and beach honeymoon?',
        answer:
          'Between 8 and 11 days is ideal—giving you 4 to 5 days of private wildlife viewing in Maasai Mara and Amboseli followed by 4 to 5 relaxing days on Diani Beach.',
      },
      {
        question: 'Should honeymoon couples drive or fly between Maasai Mara and Diani Beach?',
        answer:
          'We recommend a scenic private 4x4 road safari or short flight into Maasai Mara, followed by a direct bush flight from the Mara airstrip straight to Ukunda (Diani Beach) so you arrive at the ocean in under two hours.',
      },
    ],
  },
];

export interface GroupPricingTier {
  id: '2pax' | '4pax' | '6pax' | '8pax';
  label: string;
  guests: number;
  pricePerPerson: number;
  savingsPercent: number;
}

export function getGroupPricingTiers(basePrice: number): GroupPricingTier[] {
  const roundTo5 = (val: number) => Math.round(val / 5) * 5;
  return [
    {
      id: '2pax',
      label: '2 Guests',
      guests: 2,
      pricePerPerson: basePrice,
      savingsPercent: 0,
    },
    {
      id: '4pax',
      label: '4 Guests',
      guests: 4,
      pricePerPerson: roundTo5(basePrice * 0.92),
      savingsPercent: 8,
    },
    {
      id: '6pax',
      label: '6 Guests',
      guests: 6,
      pricePerPerson: roundTo5(basePrice * 0.86),
      savingsPercent: 14,
    },
    {
      id: '8pax',
      label: '8+ Guests',
      guests: 8,
      pricePerPerson: roundTo5(basePrice * 0.82),
      savingsPercent: 18,
    },
  ];
}

export function getPerPersonRateForGuests(basePrice: number, guests: number): number {
  const tiers = getGroupPricingTiers(basePrice);
  if (guests >= 8) return tiers[3].pricePerPerson;
  if (guests >= 6) return tiers[2].pricePerPerson;
  if (guests >= 4) return tiers[1].pricePerPerson;
  return tiers[0].pricePerPerson;
}
