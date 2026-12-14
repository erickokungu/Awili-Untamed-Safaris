export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string;
  accommodation: string;
}

export interface SafariPackage {
  id: string;
  slug: string;
  title: string;
  country: 'Kenya' | 'Tanzania' | 'Uganda' | 'Rwanda' | 'Kenya & Tanzania' | 'East Africa';
  filterCountry: 'kenya' | 'tanzania' | 'uganda' | 'rwanda';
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
  country: 'kenya' | 'tanzania' | 'uganda' | 'rwanda';
  name: string;
  highlights: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  trip: string;
  quote: string;
  avatarBg: string;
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
export const cld = (publicId: string, width = 1600, quality: 'good' | 'best' = 'best') =>
  `${CLD_BASE}/f_auto,q_auto:${quality},c_limit,w_${width}/${publicId}`;

export const IMAGES = {
  maraSunset: cld('awili/images/hero_masai_mara_sunset_1794821092493', 1600, 'best'),
  serengetiMigration: cld('awili/images/hero_serengeti_migration_1794821092428', 1600, 'best'),
  amboseliKilimanjaro: cld('awili/images/hero_amboseli_kilimanjaro_1794821093363', 1600, 'best'),
  leopardAcacia: cld('awili/images/hero_leopard_acacia_1794821095245', 1600, 'best'),
  kenyaMara: cld('awili/images/dest_kenya_mara_1794821095525', 1600, 'best'),
  tanzaniaSerengeti: cld('awili/images/dest_tanzania_serengeti_1794821094406', 1600, 'best'),
  ugandaGorilla: cld('awili/images/dest_uganda_gorilla_1794821096401', 1600, 'best'),
  ugandaChimpanzee: cld('awili/images/safari_uganda_kibale_chimpanzee', 1600, 'best'),
  rwandaVolcanoes: cld('awili/images/dest_rwanda_volcanoes_1794821096961', 1600, 'best'),
  lakeNakuru: cld('awili/images/safari_lake_nakuru_1794821096290', 1600, 'best'),
  dianiBeach: cld('awili/images/safari_diani_beach_1794821096830', 1600, 'best'),
  luxuryCamp: cld('awili/images/safari_luxury_camp_1794821097317', 1600, 'best'),
  hotAirBalloon: cld('awili/images/safari_hot_air_balloon_1794823896374', 1600, 'best'),
  lionPride: cld('awili/images/wildlife_lion_pride_savannah_1796467159472', 1600, 'best'),
  cheetahMara: cld('awili/images/wildlife_cheetah_mara_1796467159396', 1600, 'best'),
  blackRhinoNakuru: cld('awili/images/wildlife_black_rhino_nakuru_1796467160424', 1600, 'best'),
  elephantAmboseli: cld('awili/images/wildlife_elephant_family_amboseli_1796467161287', 1600, 'best'),
  gorillaBwindi: cld('awili/images/wildlife_mountain_gorilla_bwindi_1796467162970', 1600, 'best'),
  giraffeSamburu: cld('awili/images/wildlife_giraffe_samburu_1796467162693', 1600, 'best'),
  nairobiNationalPark: cld('awili/images/safari_nairobi_national_park', 1600, 'best'),
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: cld('awili/hero/01_leopard_acacia_dusk', 1920, 'best'),
    mobileAvifImage: '/assets/hero-mobile-lcp.avif',
    mobileImage: '/assets/hero-mobile-lcp.webp',
    alt: 'Leopard resting on an acacia branch at dusk in East Africa',
    location: 'Samburu & Laikipia, Kenya',
    objectPosition: 'object-center',
  },
  {
    id: 'slide-2',
    image: cld('awili/hero/02_cruiser_interior', 1920, 'best'),
    alt: 'Smiling travelers and guide inside a custom pop-top 4x4 safari Land Cruiser',
    location: 'East Africa Safari Fleet',
  },
  {
    id: 'slide-3',
    image: cld('awili/hero/03_amboseli_kilimanjaro', 1920, 'best'),
    alt: 'Bull elephant walking in Amboseli beneath snow-capped Mount Kilimanjaro',
    location: 'Amboseli, Kenya',
  },
  {
    id: 'slide-5',
    image: cld('awili/hero/05_maasai_guides_sunset', 1920, 'best'),
    alt: 'Maasai guides silhouetted against a golden East African sunset',
    location: 'Maasai Mara, Kenya',
  },
  {
    id: 'slide-6',
    image: cld('awili/hero/06_luxury_safari_suite', 1920, 'best'),
    alt: 'Open-air canopy luxury safari suite overlooking the savannah horizon',
    location: 'Luxury Safari Lodges, East Africa',
  },
  {
    id: 'slide-7',
    image: cld('awili/hero/07_4x4_popup_sunset', 1920, 'best'),
    alt: 'Guests and guide enjoying a golden-hour game drive from the pop-up roof of a 4x4 safari Land Cruiser',
    location: 'Private 4x4 Game Drives, Kenya',
    objectPosition: 'object-[center_42%]',
  },
  {
    id: 'slide-8',
    image: cld('awili/hero/08_guided_giraffe_walk', 1920, 'best'),
    alt: 'Guided walking safari approaching a herd of giraffes among acacia trees',
    location: 'Guided Bush Walks, Kenya',
  },
  {
    id: 'slide-9',
    image: cld('awili/hero/09_maasai_mara_elephants_sunset', 1920, 'best'),
    alt: 'Elephants crossing the Maasai Mara savannah at golden sunset',
    location: 'Maasai Mara, Kenya',
  },
  {
    id: 'slide-10',
    image: cld('awili/hero/10_serengeti_migration', 1920, 'best'),
    alt: 'Great Migration wildebeest and zebra herds across the Serengeti at sunrise',
    location: 'Serengeti Plains, Tanzania',
  },
  {
    id: 'slide-11',
    image: cld('awili/hero/11_lake_nakuru_rhino', 1920, 'best'),
    alt: 'White rhino with pelicans and pink flamingos along the Lake Nakuru shoreline',
    location: 'Lake Nakuru National Park, Kenya',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    country: 'kenya',
    name: 'Kenya',
    highlights: 'Maasai Mara · Amboseli · Samburu',
    image: IMAGES.cheetahMara,
  },
  {
    country: 'tanzania',
    name: 'Tanzania',
    highlights: 'Serengeti · Ngorongoro · Zanzibar',
    image: IMAGES.tanzaniaSerengeti,
  },
  {
    country: 'uganda',
    name: 'Uganda',
    highlights: 'Bwindi Gorillas · Queen Elizabeth',
    image: IMAGES.gorillaBwindi,
  },
  {
    country: 'rwanda',
    name: 'Rwanda',
    highlights: 'Volcanoes NP · Akagera · Nyungwe',
    image: IMAGES.rwandaVolcanoes,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'David Henderson',
    initials: 'D',
    trip: 'Kenya Safari · Maasai Mara & Amboseli',
    quote:
      'Amazing safari experience! Our guide from Awili Untamed Safaris knew every ridge of the Mara and positioned us ahead of the river crossing. The wildlife viewing was spectacular.',
    avatarBg: 'from-[#3A4A2A] to-[#2C3B1F]',
  },
  {
    id: 'rev-2',
    name: 'Sarah Williams',
    initials: 'S',
    trip: 'Maasai Mara · Verified Guest',
    quote:
      'Seamless service from Nairobi airport pickup to our final bush breakfast. Seeing all Big Five in three days with our family was the highlight of our lives.',
    avatarBg: 'from-[#8B6F47] to-[#6B4E2A]',
  },
  {
    id: 'rev-3',
    name: 'Michael Chen',
    initials: 'M',
    trip: 'Tanzania & Kenya Tour · Verified Guest',
    quote:
      'Thoughtful lodge selection, zero hidden park fees, and genuine warmth from start to finish. Awili Untamed Safaris delivered an unforgettable East African journey.',
    avatarBg: 'from-[#D2691E] to-[#8B6F47]',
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
    filterCountry: 'kenya',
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
    rating: 4.9,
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
    title: '6-Day Maasai Mara, Lake Naivasha & Amboseli Safari',
    country: 'Kenya',
    filterCountry: 'kenya',
    duration: '6 Days',
    durationDays: 6,
    price: 1650,
    category: 'Multi-Park Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Boutique Tented Camps & Safari Lodges',
    parks: ['Maasai Mara National Reserve', 'Lake Naivasha', 'Amboseli National Park'],
    groupSize: '2–8 guests',
    bestTime: 'June – October & Jan – Feb',
    rating: 4.9,
    reviewCount: 142,
    shortDescription:
      'Combine Kenya’s iconic Big Five plains, Rift Valley boat rides, and elephant herds beneath Mount Kilimanjaro.',
    description:
      'Journey through Kenya’s classic southern circuit in a private 4x4 pop-top Land Cruiser. Begin along the golden savannahs of the Maasai Mara tracking prides and leopards, pause for a serene boat excursion past hippos at Lake Naivasha, and conclude beneath the snow-crowned silhouette of Mount Kilimanjaro in Amboseli.',
    highlights: [
      'Private 4x4 Land Cruiser with dedicated naturalist guide',
      'Full-day Maasai Mara game drive with Mara River picnic',
      'Crescent Island walking safari & Lake Naivasha boat cruise',
      'Sunset photography facing Mount Kilimanjaro in Amboseli',
    ],
    includes: [
      'All park conservation & reserve entrance fees',
      'Full-board accommodation at handpicked lodges',
      'Private 4x4 safari vehicle & English-speaking guide',
      'Airport transfers from/to Jomo Kenyatta International Airport',
      'Bottled drinking water during all game drives',
    ],
    excludes: [
      'International flights & Kenya ETA visa',
      'Optional sunrise skyflight excursion ($450 pp)',
      'Tips & personal travel insurance',
    ],
    image: IMAGES.lionPride,
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Maasai Mara National Reserve',
        description:
          'Morning departure through the Great Rift Valley escarpment with scenic viewpoint stops, arriving in time for lunch and an afternoon game drive.',
        meals: 'Lunch, Dinner',
        accommodation: 'Mara Sopa Lodge / Basecamp',
      },
      {
        day: 2,
        title: 'Full Day Exploring Maasai Mara',
        description:
          'Dawn-to-dusk wildlife tracking across the Mara plains and river crossings in search of lions, cheetahs, elephants, and seasonal migration herds.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mara Sopa Lodge / Basecamp',
      },
      {
        day: 3,
        title: 'Maasai Mara to Lake Naivasha',
        description:
          'Optional Maasai village cultural visit before ascending to Lake Naivasha for an afternoon boat ride among hippos and fish eagles.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Lake Naivasha Resort',
      },
      {
        day: 4,
        title: 'Lake Naivasha to Amboseli National Park',
        description:
          'Drive south across scenic acacia valleys into Amboseli, catching late-afternoon elephants silhouetted against Mount Kilimanjaro.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Amboseli Serena Safari Lodge',
      },
      {
        day: 5,
        title: 'Amboseli Wetlands & Observation Hill',
        description:
          'Morning and afternoon game drives around spring-fed marshes, Observation Hill panoramas, and large family herds of tuskers.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Amboseli Serena Safari Lodge',
      },
      {
        day: 6,
        title: 'Sunrise Game Drive & Return to Nairobi',
        description:
          'Early coffee overlooking Kilimanjaro followed by a relaxed transfer back to Nairobi for your onward flight or dinner.',
        meals: 'Breakfast',
        accommodation: 'Drop-off JKIA / Nairobi Hotel',
      },
    ],
  },
  {
    id: 'awili-002',
    slug: 'serengeti-great-migration-ngorongoro-crater',
    title: 'Serengeti Great Migration & Ngorongoro Crater',
    country: 'Tanzania',
    filterCountry: 'tanzania',
    duration: '6 Days',
    durationDays: 6,
    price: 3299,
    category: 'Migration Safari',
    type: 'Luxury',
    safariType: 'Private',
    accommodation: 'Luxury Tented Suites & Crater Rim Lodge',
    parks: ['Tarangire National Park', 'Serengeti National Park', 'Ngorongoro Conservation Area'],
    groupSize: '2–6 guests',
    bestTime: 'Year-round (Migration peaks Jun–Oct & Jan–Mar)',
    rating: 4.9,
    reviewCount: 118,
    shortDescription:
      'Follow the rhythm of millions of wildebeest across endless Serengeti plains and descend into Ngorongoro’s ancient caldera.',
    description:
      'Designed for discerning wildlife enthusiasts, this northern Tanzania expedition pairs Tarangire’s baobab groves with prime central and northern Serengeti camps and a dawn descent onto the Ngorongoro Crater floor—one of Earth’s highest-density Big Five sanctuaries.',
    highlights: [
      'Private Serengeti sunrise and sunset game drives',
      'Full-day Ngorongoro Crater floor wildlife expedition',
      'Curated luxury tented camp overlooking open savannah',
      'Baobab valleys and elephant herds of Tarangire',
    ],
    includes: [
      'All Tanzania national park & Ngorongoro crater fees',
      'Luxury full-board lodge & canvas camp accommodation',
      'Custom 4x4 Land Cruiser with fridge & charging ports',
      'Kilimanjaro Airport transfers',
    ],
    excludes: [
      'International airfare & Tanzania visa',
      'Optional Serengeti sunrise skyflight excursion',
      'Premium spirits & gratuities',
    ],
    image: IMAGES.serengetiMigration,
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Arusha to Tarangire National Park',
        description:
          'Depart Arusha after breakfast for Tarangire’s ancient baobab landscapes and river-crossing elephant herds.',
        meals: 'Lunch, Dinner',
        accommodation: 'Tarangire Sopa / Sanctuary',
      },
      {
        day: 2,
        title: 'Into the Endless Serengeti Plains',
        description:
          'Traverse the Ngorongoro highlands into central Serengeti, game-driving along kopjes favored by lions and leopards.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Serengeti Luxury Tented Camp',
      },
      {
        day: 3,
        title: 'Following the Great Migration',
        description:
          'Full-day tracking tailored to seasonal herd movements—either Mara River crossings or Ndutu calving plains.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Serengeti Luxury Tented Camp',
      },
      {
        day: 4,
        title: 'Serengeti Dawn & Ngorongoro Crater Rim',
        description:
          'Final morning game drive across Seronera Valley before ascending to the misty Ngorongoro Crater rim.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Ngorongoro Serena Safari Lodge',
      },
      {
        day: 5,
        title: 'Ngorongoro Crater Floor Safari',
        description:
          'Descend 600 meters at dawn for rare black rhino sightings, hippo pools, and dense predator action.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Karatu Country Lodge',
      },
      {
        day: 6,
        title: 'Return to Arusha / Kilimanjaro Airport',
        description:
          'Leisurely breakfast among coffee plantations followed by transfer to Kilimanjaro Airport.',
        meals: 'Breakfast',
        accommodation: 'Airport Transfer',
      },
    ],
  },
  {
    id: 'awili-003',
    slug: 'uganda-bwindi-gorilla-trekking-adventure',
    title: 'Uganda Bwindi Gorilla Trekking Adventure',
    country: 'Uganda',
    filterCountry: 'uganda',
    duration: '3 Days',
    durationDays: 3,
    price: 2899,
    category: 'Gorilla Trekking',
    type: 'Luxury',
    safariType: 'Private',
    accommodation: 'Cloud Forest Eco-Lodge',
    parks: ['Bwindi Impenetrable National Park'],
    groupSize: '2–8 guests',
    bestTime: 'June – September & December – February',
    rating: 4.9,
    reviewCount: 94,
    shortDescription:
      'Come face to face with endangered mountain gorillas inside Uganda’s mist-draped Bwindi Impenetrable Rainforest.',
    description:
      'An intimate, deeply moving primate encounter. Stay at an eco-luxury sanctuary on the edge of Bwindi Impenetrable Forest and trek alongside expert Uganda Wildlife Authority rangers for a magical hour in the company of a habituated silverback gorilla family.',
    highlights: [
      'Guaranteed Uganda gorilla trekking permit included ($800 value)',
      'Scenic domestic flight or highland drive from Entebbe/Kigali',
      'Batwa cultural heritage walk & forest birdwatching',
      'Eco-luxury forest lodge overlooking ancient canopy',
    ],
    includes: [
      'Official mountain gorilla trekking permit',
      'Full-board forest lodge stays',
      '4x4 transport with experienced primate guide',
      'Porter assistance & ranger escort',
    ],
    excludes: [
      'Uganda visa & international flights',
      'Optional golden monkey or Kigali city extension',
      'Personal trekking gear & tips',
    ],
    image: IMAGES.gorillaBwindi,
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Transfer to Bwindi Forest',
        description:
          'Scenic flight or drive through emerald terraced hills to your sanctuary nestled beside Bwindi Impenetrable Forest.',
        meals: 'Lunch, Dinner',
        accommodation: 'Mahogany Springs / Bwindi Lodge',
      },
      {
        day: 2,
        title: 'Mountain Gorilla Trekking Experience',
        description:
          'Morning ranger briefing followed by a guided rainforest trek to spend one unforgettable hour observing a wild gorilla family.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mahogany Springs / Bwindi Lodge',
      },
      {
        day: 3,
        title: 'Forest Sunrise & Departure',
        description:
          'Wake to hornbills and mist rising through the canopy before transferring back to Entebbe or Kigali.',
        meals: 'Breakfast',
        accommodation: 'Departure Transfer',
      },
    ],
  },
  {
    id: 'awili-004',
    slug: 'amboseli-tsavo-red-elephants-skyflight-safari',
    title: 'Amboseli & Tsavo Red Elephants + Skyflight Safari',
    country: 'Kenya',
    filterCountry: 'kenya',
    duration: '3 Days',
    durationDays: 3,
    price: 1480,
    category: 'Multi-Park Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Safari Tented Lodge',
    parks: ['Amboseli National Park', 'Tsavo East National Park'],
    groupSize: '2–6 guests',
    bestTime: 'Year-round',
    rating: 4.9,
    reviewCount: 86,
    shortDescription:
      'Drift quietly above Kilimanjaro’s foothills at sunrise before tracking Tsavo’s iconic red-dusted elephants.',
    description:
      'Crafted for travelers short on time who refuse to compromise on wonder. Witness Amboseli’s massive tuskers beneath Africa’s highest peak, soar on a dawn savannah skyflight with champagne bush breakfast, and explore Tsavo’s vast red-earth wilderness.',
    highlights: [
      'Kilimanjaro-backdrop Amboseli elephant photography',
      'Optional sunrise skyflight & champagne breakfast',
      'Red elephants of Tsavo & Mzima Springs hippo oasis',
    ],
    includes: [
      'Park entry fees & private 4x4 Land Cruiser',
      'Full-board lodge accommodation',
      'Dedicated Awili Untamed Safaris driver-guide',
    ],
    excludes: ['Flights, visa & optional skyflight upgrade if not selected', 'Personal items'],
    image: IMAGES.elephantAmboseli,
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Amboseli National Park',
        description:
          'Morning drive down Mombasa Road to Amboseli, checking in for lunch before an afternoon game drive.',
        meals: 'Lunch, Dinner',
        accommodation: 'Oltukai Lodge Amboseli',
      },
      {
        day: 2,
        title: 'Dawn Skyflight & Transfer to Tsavo',
        description:
          'Early morning game drive or aerial skyflight over Amboseli wetlands, then cross into Tsavo’s rugged lava plains.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Kilaguni Serena Safari Lodge',
      },
      {
        day: 3,
        title: 'Tsavo Morning Safari & Return',
        description:
          'Visit Mzima Springs crystal-clear pools before returning to Nairobi or connecting to the Kenyan coast.',
        meals: 'Breakfast',
        accommodation: 'Return Transfer',
      },
    ],
  },
  {
    id: 'awili-005',
    slug: 'lake-nakuru-flamingo-rhino-sanctuary',
    title: 'Lake Nakuru Flamingo & Rhino Sanctuary',
    country: 'Kenya',
    filterCountry: 'kenya',
    duration: '2 Days',
    durationDays: 2,
    price: 899,
    category: 'Birding & Wildlife',
    type: 'Budget',
    safariType: 'Private',
    accommodation: 'Rift Valley Safari Lodge',
    parks: ['Lake Nakuru National Park'],
    groupSize: '2–12 guests',
    bestTime: 'Year-round',
    rating: 4.7,
    reviewCount: 73,
    shortDescription:
      'Witness shimmering pink flamingo shores, endangered black and white rhinos, and cliff-edge baboon viewpoints.',
    description:
      'An accessible two-day Rift Valley escape from Nairobi. Lake Nakuru is renowned both as an international bird sanctuary hosting over 450 avian species and one of Kenya’s premier fenced sanctuaries for black and southern white rhinoceros.',
    highlights: [
      'Pink flamingo & pelican shores at Lake Nakuru',
      'High probability of spotting black & white rhinos',
      'Baboon Cliff panoramic Rift Valley lookout',
    ],
    includes: [
      'Lake Nakuru National Park fees',
      'Overnight lodge stay & all meals',
      'Private safari vehicle & guide from Nairobi',
    ],
    excludes: ['International flights', 'Drinks & gratuities'],
    image: IMAGES.blackRhinoNakuru,
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Lake Nakuru National Park',
        description:
          'Descend the Great Rift Valley escarpment for midday arrival and an afternoon circuit around the alkaline lake shores.',
        meals: 'Lunch, Dinner',
        accommodation: 'Sarova Lion Hill Game Lodge',
      },
      {
        day: 2,
        title: 'Morning Rhino Tracking & Nairobi Return',
        description:
          'Sunrise drive through yellow-barked fever tree forests searching for tree-climbing lions and rhinos before returning.',
        meals: 'Breakfast, Lunch',
        accommodation: 'Return to Nairobi',
      },
    ],
  },
  {
    id: 'awili-balloon-02',
    slug: 'maasai-mara-sunrise-skyflight-champagne-breakfast',
    title: 'Maasai Mara Sunrise Skyflight & Champagne Breakfast',
    country: 'Kenya',
    filterCountry: 'kenya',
    duration: '1 Day',
    durationDays: 1,
    price: 485,
    category: 'Skyflight Safari',
    type: 'Luxury',
    safariType: 'Private',
    accommodation: 'Skyflight Launch & Bush Breakfast Experience',
    parks: ['Maasai Mara National Reserve'],
    groupSize: '1–12 guests',
    bestTime: 'Year-round',
    rating: 5.0,
    reviewCount: 204,
    shortDescription:
      'Once-in-a-lifetime dawn aerial flight drifting low over hippo pools and savannah herds, complete with an English-style champagne bush breakfast.',
    description:
      'Ideal as a standalone highlight if you are already staying in the Maasai Mara or adding to a custom itinerary. Includes dawn camp pickup, a full one-hour guided sunrise aerial skyflight with FAA/KCAA-certified pilots, sparkling champagne toast upon touchdown, and an extensive bush breakfast.',
    highlights: [
      '4:45 AM camp pickup & launch-site coffee briefing',
      '60-minute panoramic sunrise skyflight over the Mara',
      'Full champagne bush breakfast prepared live on the plains',
      'Game drive transfer back to your lodge or camp',
    ],
    includes: [
      'Pre-dawn 4x4 transfer from any central Mara camp',
      '60-minute sunrise aerial skyflight excursion',
      'Champagne & full hot bush breakfast',
      'Official commemorative flight certificate & return game drive',
    ],
    excludes: [
      'Reserve entry fees (if not already covered by main safari)',
      'Accommodation before/after the flight',
    ],
    image: IMAGES.hotAirBalloon,
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Dawn Launch, Savannah Skyflight & Bush Breakfast',
        description:
          'Picked up before sunrise from your Mara camp to watch the glowing burners light the pre-dawn sky. Lift off gently with the morning breeze, spotting elephants, giraffes, and river crossings from treetop height before landing for a champagne toast and freshly cooked bush breakfast.',
        meals: 'Champagne Bush Breakfast',
        accommodation: 'Return to your Mara Lodge / Camp',
      },
    ],
  },
  {
    id: 'awili-006',
    slug: '3-day-akagera-wildlife-rwanda-volcanoes-escape',
    title: '3-Day Akagera Wildlife & Rwanda Volcanoes Escape',
    country: 'Rwanda',
    filterCountry: 'rwanda',
    duration: '3 Days',
    durationDays: 3,
    price: 1499,
    category: 'Wildlife Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Akagera Game Lodge',
    parks: ['Akagera National Park', 'Lake Ihema'],
    groupSize: '2–8 guests',
    bestTime: 'June – September & Dec – Feb',
    rating: 4.8,
    reviewCount: 124,
    shortDescription:
      'Explore Rwanda’s rolling savannahs, boat across hippo-filled Lake Ihema, and enjoy a thrilling nocturnal game drive.',
    description:
      'Discover Rwanda beyond the misty peaks in Akagera National Park—East Africa’s remarkable conservation comeback story. Spot lions, elephants, rhinos, giraffes, and nocturnal leopards alongside tranquil sunset boat cruises on Lake Ihema.',
    highlights: [
      'Big Five tracking in Akagera savannahs',
      'Lake Ihema boat cruise past hippos & fish eagles',
      'Guided sunset night game drive with spotlight',
    ],
    includes: [
      'Akagera park fees, boat excursion & night drive',
      '2 nights full-board lodge accommodation',
      'Private 4x4 Land Cruiser & Kigali transfers',
    ],
    excludes: ['International flights & Rwanda visa', 'Personal expenses'],
    image: IMAGES.rwandaVolcanoes,
    isFeatured: true,
    itinerary: [
      {
        day: 1,
        title: 'Kigali to Akagera & Night Game Drive',
        description:
          'Drive east across Rwanda’s thousand hills to Akagera, enjoying an afternoon safari and guided nocturnal spotlight drive.',
        meals: 'Lunch, Dinner',
        accommodation: 'Mantis Akagera Game Lodge',
      },
      {
        day: 2,
        title: 'Lake Ihema Boat Cruise & Full-Day Safari',
        description:
          'Morning cruise along Lake Ihema followed by a full north-bound savannah drive across Kilala Plains.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mantis Akagera Game Lodge',
      },
      {
        day: 3,
        title: 'Morning Exit Drive & Kigali Return',
        description:
          'Relaxed morning wildlife viewing before transferring back to Kigali International Airport or hotel.',
        meals: 'Breakfast',
        accommodation: 'Kigali Transfer',
      },
    ],
  },
  {
    id: 'awili-007',
    slug: '13-day-kenya-wildlife-diani-beach-escape',
    title: '13-Day Kenya Wildlife & Diani Beach Escape',
    country: 'Kenya',
    filterCountry: 'kenya',
    duration: '13 Days',
    durationDays: 13,
    price: 2490,
    category: 'Safari & Beach',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Safari Camps & Indian Ocean Beach Resort',
    parks: ['Maasai Mara', 'Lake Nakuru', 'Lake Naivasha', 'Amboseli National Park', 'Diani Beach'],
    groupSize: '2–8 guests',
    bestTime: 'Year-round',
    rating: 4.9,
    reviewCount: 109,
    shortDescription:
      'Pair exhilarating Big Five game drives across Kenya’s greatest parks with five turquoise days along Diani’s white sands.',
    description:
      'The ultimate bush-and-beach balance. Track big cats in the Maasai Mara, spot rhinos at Lake Nakuru, cycle past zebras at Hell’s Gate, photograph Amboseli elephants below Kilimanjaro, then unwind beside the warm Indian Ocean in Diani.',
    highlights: [
      'Maasai Mara, Lake Nakuru, Naivasha & Amboseli wildlife circuit',
      'First-class Madaraka Express train or coastal flight to Diani',
      'Swahili dhow sunset sailing & coral reef snorkeling',
      'Private 4x4 safari Land Cruiser throughout the bush circuit',
    ],
    includes: [
      'All Kenya National Park & Reserve entry fees',
      'Full-board safari lodges & camps (Days 1–8)',
      'Half-board 4-star beachfront resort in Diani (Days 8–12)',
      'Madaraka Express / coastal transfer & JKIA airport shuttles',
    ],
    excludes: ['International airfare & Kenya ETA visa', 'Water sports rentals & gratuities'],
    image: IMAGES.dianiBeach,
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Nairobi & City Welcome',
        description: 'Warm JKIA meet-and-greet by your Awili representative and transfer to your Nairobi boutique hotel for safari briefing.',
        meals: 'Dinner',
        accommodation: 'Nairobi Tamarind / Emara Ole-Sereni',
      },
      {
        day: 2,
        title: 'Nairobi to Maasai Mara National Reserve',
        description: 'Scenic drive down the Great Rift Valley into the Mara plains, arriving for lunch and an afternoon Big Five game drive.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mara Sopa / Sarova Mara Camp',
      },
      {
        day: 3,
        title: 'Full Day Maasai Mara Plains & Mara River',
        description: 'Full day exploring predator territories, hippo pools, and seasonal wildebeest crossing points with a savannah picnic lunch.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mara Sopa / Sarova Mara Camp',
      },
      {
        day: 4,
        title: 'Maasai Cultural Visit & Transfer to Lake Nakuru',
        description: 'Optional morning Maasai village visit before driving north through the Rift Valley to Lake Nakuru National Park.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Sarova Lion Hill Game Lodge',
      },
      {
        day: 5,
        title: 'Lake Nakuru Rhinos to Lake Naivasha',
        description: 'Morning rhino and flamingo game drive, then transfer to Lake Naivasha for a tranquil afternoon hippo boat safari.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Lake Naivasha Sopa Resort',
      },
      {
        day: 6,
        title: 'Hell’s Gate Cycling & Transfer to Amboseli',
        description: 'Morning guided walk/cycle through Hell’s Gate Gorge before travelling south to Amboseli beneath Mount Kilimanjaro.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Amboseli Serena Safari Lodge',
      },
      {
        day: 7,
        title: 'Full Day Amboseli Tusker Wetlands',
        description: 'Dawn-to-dusk drives across Amboseli’s spring-fed swamps and Observation Hill with clear views of Kilimanjaro.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Amboseli Serena Safari Lodge',
      },
      {
        day: 8,
        title: 'Amboseli to Diani Beach Coastline',
        description: 'Morning safari exit to Emali SGR station for the scenic Madaraka Express journey to Mombasa and private transfer to Diani.',
        meals: 'Breakfast, Dinner',
        accommodation: 'Diani Reef Beach Resort & Spa',
      },
      {
        day: 9,
        title: 'Diani Beach Leisure & Indian Ocean',
        description: 'Full day relaxing on powdery white sands, swimming in warm turquoise reefs, or enjoying spa rituals.',
        meals: 'Breakfast, Dinner',
        accommodation: 'Diani Reef Beach Resort & Spa',
      },
      {
        day: 10,
        title: 'Wasini Island & Kisite Marine Snorkeling',
        description: 'Optional full-day traditional dhow excursion to Kisite-Mpunguti Marine Park for dolphin spotting and reef snorkeling.',
        meals: 'Breakfast, Dinner',
        accommodation: 'Diani Reef Beach Resort & Spa',
      },
      {
        day: 11,
        title: 'Kongo River Sunset Canoe & Coastal Dining',
        description: 'Unhurried beach morning followed by a serene sunset canoe ride along mangrove-lined Kongo River.',
        meals: 'Breakfast, Dinner',
        accommodation: 'Diani Reef Beach Resort & Spa',
      },
      {
        day: 12,
        title: 'Final Coastal Sunrise & Spa Afternoon',
        description: 'Enjoy your final full day beside the Indian Ocean with oceanfront dining.',
        meals: 'Breakfast, Dinner',
        accommodation: 'Diani Reef Beach Resort & Spa',
      },
      {
        day: 13,
        title: 'Coastal Flight to Nairobi for Departure',
        description: 'Transfer to Ukunda Airstrip for your short flight to Nairobi JKIA connecting smoothly to your homebound flight.',
        meals: 'Breakfast',
        accommodation: 'JKIA Airport Transfer',
      },
    ],
  },
  {
    id: 'awili-008',
    slug: '8-day-maasai-mara-serengeti-cross-border-luxury',
    title: '8-Day Maasai Mara & Serengeti Cross-Border Luxury',
    country: 'Kenya & Tanzania',
    filterCountry: 'tanzania',
    duration: '8 Days',
    durationDays: 8,
    price: 4299,
    category: 'Cross-Border Safari',
    type: 'Luxury',
    safariType: 'Private',
    accommodation: 'Signature Luxury Tented Camps',
    parks: ['Maasai Mara National Reserve', 'Serengeti National Park', 'Ngorongoro Crater'],
    groupSize: '2–6 guests',
    bestTime: 'June – October & January – March',
    rating: 5.0,
    reviewCount: 88,
    shortDescription:
      'Seamless East African luxury linking Kenya’s Maasai Mara with Tanzania’s Serengeti and Ngorongoro Crater.',
    description:
      'Experience the unbroken Mara-Serengeti ecosystem on both sides of the border. Curated for honeymooners, photographers, and discerning families seeking private camp decks, lantern-lit bush dinners, and unrivalled big-cat density.',
    highlights: [
      'Private cross-border logistics via Isebania or bush flight',
      'Luxury canvas camps with private decks & sundowners',
      'Three world-heritage savannah ecosystems in one trip',
      'Full-day Ngorongoro Crater floor rhino & lion tracking',
    ],
    includes: [
      'All Kenya & Tanzania national park & crater fees',
      '7 nights luxury full-board tented camps & crater rim lodge',
      'Dedicated Kenya & Tanzania naturalist guides in 4x4 Cruisers',
      'Nairobi arrival & Kilimanjaro departure transfers',
    ],
    excludes: ['Kenya ETA & Tanzania border visas', 'International flights & gratuities'],
    image: IMAGES.cheetahMara,
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi to Maasai Mara Signature Camp',
        description: 'Morning departure from Nairobi into the Maasai Mara, settling into your luxury canvas camp for evening sundowners.',
        meals: 'Lunch, Dinner',
        accommodation: 'Awili Signature Mara Camp',
      },
      {
        day: 2,
        title: 'Private Conservancies & Big Cat Tracking',
        description: 'Full-day private 4x4 safari tracking prides, cheetahs, and riverside leopards across the Mara Triangle.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Awili Signature Mara Camp',
      },
      {
        day: 3,
        title: 'Mara River Crossings & Bush Dinner',
        description: 'Explore northern Mara crossing points with a gourmet picnic and return for a lantern-lit bush dinner.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Awili Signature Mara Camp',
      },
      {
        day: 4,
        title: 'Cross Isebania Border into Serengeti National Park',
        description: 'Seamless border handover to your Tanzanian Awili guide, driving straight into the wildlife-rich Serengeti plains.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Serengeti Migration Tented Camp',
      },
      {
        day: 5,
        title: 'Full Day Serengeti Great Migration Plains',
        description: 'Follow vast herds and granite kopje predators across central and northern Serengeti corridors.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Serengeti Migration Tented Camp',
      },
      {
        day: 6,
        title: 'Serengeti Dawn to Ngorongoro Crater Rim',
        description: 'Early game drive out of Seronera Valley before ascending the misty highlands to your lodge perched on Ngorongoro Crater rim.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Ngorongoro Serena Safari Lodge',
      },
      {
        day: 7,
        title: 'Ngorongoro Crater Floor Big Five Expedition',
        description: 'Descend 600 meters at sunrise into the world’s largest intact volcanic caldera for black rhino and lion sightings.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Karatu Luxury Plantation Lodge',
      },
      {
        day: 8,
        title: 'Arusha Craft Market & Kilimanjaro Departure',
        description: 'Relaxed breakfast among coffee estates before private transfer to Kilimanjaro International Airport.',
        meals: 'Breakfast',
        accommodation: 'Kilimanjaro Airport Drop-off',
      },
    ],
  },
  {
    id: 'awili-009',
    slug: '4-day-samburu-wild-frontier-leopard-tracking',
    title: '4-Day Samburu Wild Frontier & Leopard Tracking',
    country: 'Kenya',
    filterCountry: 'kenya',
    duration: '4 Days',
    durationDays: 4,
    price: 1799,
    category: 'Wildlife Safari',
    type: 'Mid-range',
    safariType: 'Private',
    accommodation: 'Riverside Safari Camp',
    parks: ['Samburu National Reserve', 'Buffalo Springs National Reserve'],
    groupSize: '2–8 guests',
    bestTime: 'Year-round',
    rating: 4.8,
    reviewCount: 64,
    shortDescription:
      'Track northern Kenya’s elusive leopards and the Samburu Special Five along the palm-lined Ewaso Nyiro River.',
    description:
      'Venture north of the equator into rugged doum-palm riverbeds teeming with Grevy’s zebra, reticulated giraffe, Somali ostrich, Beisa oryx, and gerenuk—alongside renowned leopard and wild dog populations.',
    highlights: [
      'Spot all five rare Samburu endemic northern species',
      'Ewaso Nyiro riverside leopard & elephant sightings',
      'Samburu cultural encounter & guided bush walk',
    ],
    includes: [
      'All Samburu & Buffalo Springs reserve fees',
      '3 nights full-board riverside tented camp',
      'Private 4x4 safari Land Cruiser & Nairobi transfers',
    ],
    excludes: ['Flights & personal insurance', 'Optional camel trek & gratuities'],
    image: IMAGES.giraffeSamburu,
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Nairobi North Across the Equator to Samburu',
        description: 'Drive past Mount Kenya’s scenic highlands across the equator marker into Samburu for afternoon riverfront game drives.',
        meals: 'Lunch, Dinner',
        accommodation: 'Samburu Intrepids / Ashnil Camp',
      },
      {
        day: 2,
        title: 'Samburu Special Five & Leopard Corridors',
        description: 'Morning and late-afternoon drives along Ewaso Nyiro River tracking leopards, Grevy’s zebras, and reticulated giraffes.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Samburu Intrepids / Ashnil Camp',
      },
      {
        day: 3,
        title: 'Buffalo Springs & Samburu Cultural Village',
        description: 'Explore crystal-clear oasis springs in Buffalo Springs followed by an authentic afternoon Samburu community visit.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Samburu Intrepids / Ashnil Camp',
      },
      {
        day: 4,
        title: 'Morning Predator Drive & Nairobi Return',
        description: 'Dawn riverside game drive before departing south back to Nairobi for your evening flight or hotel stay.',
        meals: 'Breakfast',
        accommodation: 'Nairobi Drop-off',
      },
    ],
  },
  {
    id: 'awili-010',
    slug: '10-day-uganda-grand-primate-savannah-explorer',
    title: '10-Day Uganda Grand Primate & Savannah Explorer',
    country: 'Uganda',
    filterCountry: 'uganda',
    duration: '10 Days',
    durationDays: 10,
    price: 5499,
    category: 'Primate & Wildlife',
    type: 'Luxury',
    safariType: 'Private',
    accommodation: 'Boutique Wilderness Lodges',
    parks: ['Ziwa Rhino Sanctuary', 'Murchison Falls', 'Kibale Forest', 'Queen Elizabeth NP', 'Bwindi Impenetrable Forest'],
    groupSize: '2–6 guests',
    bestTime: 'June – September & December – February',
    rating: 4.9,
    reviewCount: 57,
    shortDescription:
      'Chimpanzee tracking in Kibale, Kazinga Channel boat cruises, tree-climbing lions, and Bwindi mountain gorillas.',
    description:
      'Uganda’s flagship wilderness circuit from the Nile’s thunderous Murchison Falls down through primate-rich Kibale and savannah-draped Queen Elizabeth National Park to Bwindi’s mist-cloaked gorilla highlands.',
    highlights: [
      'Both gorilla ($800) & chimpanzee ($250) permits included',
      'Private boat safaris along Victoria Nile & Kazinga Channel',
      'On-foot white rhino tracking at Ziwa Sanctuary',
      'Ishasha sector tree-climbing lion tracking',
    ],
    includes: [
      'Official Uganda Gorilla & Chimpanzee trekking permits',
      '9 nights full-board boutique lodges',
      'Private 4x4 safari Land Cruiser & boat launches',
      'Entebbe airport pickup & drop-off',
    ],
    excludes: ['International flights & Uganda visa', 'Tips & personal laundry'],
    image: IMAGES.ugandaChimpanzee,
    isFeatured: false,
    itinerary: [
      {
        day: 1,
        title: 'Entebbe Arrival & Botanical Welcome',
        description: 'Airport reception at Entebbe and relaxation beside Lake Victoria.',
        meals: 'Dinner',
        accommodation: 'Hotel No. 5 Entebbe',
      },
      {
        day: 2,
        title: 'Ziwa Rhino Trek & Murchison Falls Top Hike',
        description: 'Track white rhinos on foot at Ziwa Sanctuary before standing above the roaring Murchison Falls gorge.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Nile Safari Lodge',
      },
      {
        day: 3,
        title: 'Victoria Nile Delta Boat Safari & Game Drive',
        description: 'Morning northern bank savannah drive followed by an afternoon boat launch to the base of Murchison Falls.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Nile Safari Lodge',
      },
      {
        day: 4,
        title: 'Albertine Escarpment Drive to Kibale Forest',
        description: 'Scenic drive past tea plantations and crater lakes to Kibale, primate capital of the world.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Kyaninga Lodge / Crater Safari Lodge',
      },
      {
        day: 5,
        title: 'Kibale Chimpanzee Tracking & Bigodi Wetland',
        description: 'Morning rainforest trek with habituated chimpanzees followed by an afternoon community swamp walk.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Kyaninga Lodge / Crater Safari Lodge',
      },
      {
        day: 6,
        title: 'Transfer to Queen Elizabeth NP & Kazinga Cruise',
        description: 'Cross the equator into Queen Elizabeth National Park for a hippo-and-elephant Kazinga Channel boat cruise.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mweya Safari Lodge',
      },
      {
        day: 7,
        title: 'Ishasha Tree-Climbing Lions to Bwindi Forest',
        description: 'Morning search for Ishasha’s famous fig-tree lions before climbing into Bwindi’s emerald mist.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Bwindi Lodge / Mahogany Springs',
      },
      {
        day: 8,
        title: 'Bwindi Mountain Gorilla Trekking Day',
        description: 'Guided trek deep inside Bwindi Impenetrable Forest for one unforgettable hour with a wild silverback family.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Bwindi Lodge / Mahogany Springs',
      },
      {
        day: 9,
        title: 'Lake Bunyonyi / Lake Mburo Relaxation',
        description: 'Unwind by calm terraced lakes or enjoy a guided zebra walking safari at Lake Mburo.',
        meals: 'Breakfast, Lunch, Dinner',
        accommodation: 'Mihingo Lodge',
      },
      {
        day: 10,
        title: 'Morning Bush Walk & Entebbe Departure',
        description: 'Relaxed breakfast overlooking the savannah before transferring back to Entebbe International Airport.',
        meals: 'Breakfast',
        accommodation: 'Entebbe Airport Drop-off',
      },
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'journal-1',
    slug: 'when-to-witness-the-great-migration-month-by-month',
    title: 'When to Witness the Great Migration: Month-by-Month Field Guide (Kenya & Tanzania)',
    category: 'Seasonal Planning',
    readTime: '8 min read',
    date: 'October 2026',
    excerpt:
      'From January calving across Ndutu’s short-grass plains to dramatic Mara River crossings in August, plan your Maasai Mara and Serengeti safari around nature’s greatest spectacle.',
    metaDescription:
      'Complete month-by-month Great Migration safari guide for the Serengeti and Maasai Mara. Learn the best months for Mara River crossings, Ndutu calving season, and private 4x4 camp locations.',
    seoKeywords: [
      'Great Migration safari',
      'best time to visit Maasai Mara',
      'Serengeti migration month by month',
      'Mara River crossings Kenya',
      'Ndutu calving season Tanzania',
      'Kenya and Tanzania safari',
    ],
    image: IMAGES.serengetiMigration,
    paragraphs: [
      'The Great Wildebeest Migration is not a single isolated event—it is a continuous, year-round 800-kilometer circular journey of more than 1.5 million wildebeest, 400,000 plains zebras, and 200,000 Thomson’s gazelles following fresh rain and mineral-rich pasture across the Serengeti–Maasai Mara ecosystem.',
    ],
    sections: [
      {
        heading: 'January to March: Calving Season on the Southern Serengeti & Ndutu Plains',
        paragraphs: [
          'Between January and March, the mega-herds settle across the short-grass plains of the southern Serengeti and the Ndutu region of the Ngorongoro Conservation Area. Fueled by nutrient-dense volcanic soils, roughly 8,000 wildebeest calves are born every single day during peak February weeks.',
          'Because newborn calves attract high concentrations of predators, this is arguably the most action-packed season for big-cat photography in Tanzania. Lions, cheetahs, spotted hyenas, and black-backed jackals are active from first light, while clear post-rain mornings offer dramatic skies and fewer vehicles than the July–September peak.',
        ],
      },
      {
        heading: 'April to June: The Long Rains & Western Corridor Grumeti Crossings',
        paragraphs: [
          'As southern pastures dry out in April and May, long columns of wildebeest and zebra stretch for kilometers as they move northwest through Moru Kopjes and the central Seronera Valley. This green season rewards travelers with emerald landscapes, migratory birdlife, and quieter luxury camps at better seasonal rates.',
          'By June, the herds gather along the Grumeti River in Tanzania’s Western Corridor. While smaller than the Mara River, Grumeti’s muddy channels hold massive Nile crocodiles and offer thrilling early-season river crossings without peak-season crowds.',
        ],
      },
      {
        heading: 'July to October: Dramatic Mara River Crossings in Kenya’s Maasai Mara',
        paragraphs: [
          'From late July through October, the herds reach the northern Serengeti (Kogatende) and surge across the Mara River into Kenya’s Maasai Mara National Reserve. Watching thousands of wildebeest gather on steep riverbanks before plunging into swirling currents is one of wildlife travel’s most unforgettable moments.',
          'Timing and positioning matter enormously during peak crossing months. Staying inside or directly adjacent to the Mara Triangle or northern reserve with an experienced Awili Untamed Safaris naturalist guide allows you to leave camp at dawn, read herd pressure along quieter crossing points, and avoid congested vehicle clusters.',
        ],
      },
      {
        heading: 'November to December: The Short Rains & Return South',
        paragraphs: [
          'As the short rains return to northern Tanzania in November, the herds leave Kenya’s Maasai Mara and sweep southward through the eastern Serengeti and Lobo hills back toward Ndutu. Resident wildlife—including elephants, leopards, black rhinos, and lion prides—remains abundant year-round in both parks.',
        ],
      },
      {
        heading: 'How Far Ahead Should You Book a Great Migration Safari?',
        paragraphs: [
          'Prime tented camps near the Mara River and northern Serengeti often sell out 8 to 12 months in advance for July through September. For January–March calving or shoulder-season crossings in June and October, booking 4 to 6 months ahead secures ideal lodge locations and private 4x4 Land Cruiser availability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What are the best months to see the Mara River crossings in Kenya?',
        answer:
          'Peak Mara River crossings occur from mid-July through October in Kenya’s Maasai Mara and the northern Serengeti, with August and September offering the highest concentration of herds along the riverbanks.',
      },
      {
        question: 'When is Great Migration calving season in Tanzania?',
        answer:
          'Calving season takes place from January to March on the nutrient-rich southern Serengeti and Ndutu plains, where over 400,000 wildebeest calves are born alongside intense cheetah, lion, and hyena activity.',
      },
    ],
  },
  {
    id: 'journal-2',
    slug: 'mountain-gorilla-trekking-bwindi-volcanoes-guide',
    title: 'Preparing for Mountain Gorilla Trekking in Bwindi & Volcanoes National Park',
    category: 'Primate Expeditions',
    readTime: '7 min read',
    date: 'September 2026',
    excerpt:
      'Essential packing advice, 2026–2027 gorilla permit costs, fitness expectations, Uganda vs. Rwanda comparisons, and respectful forest etiquette for your hour with wild silverbacks.',
    metaDescription:
      'Plan your mountain gorilla trekking safari in Uganda Bwindi Impenetrable Forest or Rwanda Volcanoes National Park. Permits, packing list, fitness tips, and best months to trek.',
    seoKeywords: [
      'Uganda gorilla trekking safari',
      'Bwindi Impenetrable Forest permits',
      'Rwanda Volcanoes National Park gorillas',
      'mountain gorilla trekking packing list',
      'Uganda vs Rwanda gorilla trekking',
      'East Africa primate safari',
    ],
    image: IMAGES.gorillaBwindi,
    paragraphs: [
      'Tracking endangered mountain gorillas on foot inside Uganda’s mist-draped Bwindi Impenetrable National Park or Rwanda’s bamboo-clad Volcanoes National Park is consistently described by seasoned travelers as the single most moving wildlife encounter on Earth.',
    ],
    sections: [
      {
        heading: 'Uganda (Bwindi) vs. Rwanda (Volcanoes NP): Which Should You Choose?',
        paragraphs: [
          'Both countries protect thriving populations of habituated mountain gorillas and enforce strict conservation standards. Uganda’s Bwindi Impenetrable Forest is home to roughly half the world’s remaining mountain gorillas, with permits priced at $800 per person—making it ideal for travelers combining gorilla trekking with Queen Elizabeth National Park, Kibale chimpanzees, or Murchison Falls.',
          'Rwanda’s Volcanoes National Park offers the shortest drive from an international airport (just 2.5 hours from Kigali) and ultra-luxury forest lodges, with permits priced at $1,500 per person. Many Awili guests even fly into Kigali and cross seamlessly into southern Bwindi to enjoy both convenience and Uganda’s permit value.',
        ],
      },
      {
        heading: 'Permit Booking Timelines & Best Months to Trek',
        paragraphs: [
          'Only eight visitors are permitted to visit each habituated gorilla family per day, and each encounter is strictly capped at one hour to protect the apes from stress and human illness. Because permits are tightly limited, reserving 4 to 6 months ahead is strongly recommended—especially during the drier trekking windows of June–September and December–February.',
          'Trekking is possible year-round, and rainy months (March–May and October–November) bring lush emerald forests, fewer hikers, and gorillas often foraging lower down the slopes.',
        ],
      },
      {
        heading: 'Fitness Expectations & Why Hiring a Local Porter Matters',
        paragraphs: [
          'Gorilla treks take place at elevations between 1,400 and 2,600 meters and can last anywhere from 45 minutes to 5 hours depending on where your assigned family nested the night before. You do not need to be an athlete—your guide sets a steady, unhurried pace with frequent water breaks—and Uganda Wildlife Authority rangers match groups to trail difficulty whenever possible.',
          'We strongly encourage every traveler to hire a local community porter at the trailhead (roughly $20 plus tip). Porters carry your daypack, lend a steady hand on muddy slopes, and represent one of the most direct ways gorilla tourism funds local village livelihoods and conservation.',
        ],
      },
      {
        heading: 'Essential Gorilla Trekking Packing Checklist',
        paragraphs: [
          'Pack broken-in waterproof hiking boots with strong ankle support, lightweight long-sleeve moisture-wicking shirts, neutral-toned trekking trousers tucked into thick socks (to guard against safari ants), a breathable rain jacket, and lightweight gardening gloves for gripping stinging nettles or damp bamboo.',
          'Carry at least 2 liters of drinking water, high-energy trail snacks, insect repellent, and a camera with flash disabled—flash photography is strictly prohibited around gorillas. Maintain a respectful 7-meter distance and speak in hushed tones while observing the silverback and juveniles.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a mountain gorilla trekking permit cost in Uganda vs. Rwanda?',
        answer:
          'A Uganda Wildlife Authority gorilla trekking permit in Bwindi Impenetrable National Park costs $800 USD per person, while a Rwanda Development Board permit in Volcanoes National Park costs $1,500 USD per person.',
      },
      {
        question: 'How hard is gorilla trekking in Bwindi Impenetrable Forest?',
        answer:
          'Treks range from 2 to 6 hours across steep, humid rainforest terrain depending on the assigned gorilla family. Hiring a local porter ($20 USD) and wearing waterproof hiking boots makes the trek manageable for travelers of moderate fitness.',
      },
    ],
  },
  {
    id: 'journal-3',
    slug: 'amboseli-vs-maasai-mara-first-kenya-safari',
    title: 'Amboseli vs. Maasai Mara: How to Choose (or Combine) Your First Kenya Safari',
    category: 'Destination Guide',
    readTime: '7 min read',
    date: 'August 2026',
    excerpt:
      'Comparing Mount Kilimanjaro’s elephant-rich wetlands in Amboseli against the sweeping big-cat savannahs of the Maasai Mara—plus how to pair both with Nairobi National Park.',
    metaDescription:
      'Amboseli vs Maasai Mara safari comparison for first-time Kenya travelers. Wildlife density, landscapes, travel times from Nairobi, best seasons, and 6-day combined itinerary tips.',
    seoKeywords: [
      'Amboseli vs Maasai Mara',
      'first Kenya safari guide',
      'Maasai Mara Big Five safari',
      'Amboseli elephants Kilimanjaro',
      'Nairobi National Park safari',
      'best Kenya safari itinerary',
    ],
    image: IMAGES.elephantAmboseli,
    paragraphs: [
      'First-time visitors planning a Kenya safari frequently ask whether they should prioritize Amboseli National Park or the Maasai Mara National Reserve. In truth, the two parks complement one another like two halves of a classic East African painting—each delivering a completely distinct landscape, wildlife rhythm, and photographic mood.',
    ],
    sections: [
      {
        heading: 'Maasai Mara National Reserve: Unrivalled Big-Cat & Savannah Drama',
        paragraphs: [
          'The Maasai Mara is Kenya’s crown jewel for predator density and sweeping golden horizons. Across its rolling grasslands, acacia thickets, and riverine corridors, visitors routinely encounter large lion prides, cheetahs scanning from termite mounds, elusive leopards draped across fig branches, and massive pods of hippos along the Mara River.',
          'From July through October, the Mara hosts the Great Wildebeest Migration, turning every morning game drive into high-stakes drama. Even outside migration months, resident Big Five wildlife makes the Maasai Mara exceptional 12 months a year—and an unforgettable setting for a sunrise skyflight excursion.',
        ],
      },
      {
        heading: 'Amboseli National Park: Iconic Tuskers Beneath Mount Kilimanjaro',
        paragraphs: [
          'Located roughly four hours south of Nairobi, Amboseli is famous for two sights found nowhere else on Earth: Africa’s largest free-ranging elephant matriarchs and bull tuskers marching across open dust pans, framed directly beneath the snow-crowned summit of Mount Kilimanjaro.',
          'Because Amboseli’s vegetation is open and spring-fed marshes concentrate wildlife in clear sightlines, photography is effortless—especially at sunrise and late afternoon when Kilimanjaro’s peak clears of clouds. It is also an easy 2- to 3-day safari from Nairobi or a natural stepping stone toward Tsavo and Diani Beach.',
        ],
      },
      {
        heading: 'Don’t Overlook Nairobi National Park on Arrival or Departure Day',
        paragraphs: [
          'Before heading into the Mara or Amboseli, many travelers add a half-day or full-day private game drive in Nairobi National Park—just 20 minutes from Jomo Kenyatta International Airport (JKIA). As the world’s only national park bordering a capital city skyline, it is one of Kenya’s strongest sanctuaries for endangered black rhinos, lions, and giraffes.',
        ],
      },
      {
        heading: 'The Ideal First-Timer Route: Combining Maasai Mara, Lake Naivasha & Amboseli',
        paragraphs: [
          'If you have 6 days in Kenya, you never have to choose between the two. Our signature 6-Day Maasai Mara, Lake Naivasha & Amboseli circuit starts with two full days of big-cat tracking in the Mara, breaks up the drive with a peaceful hippo boat safari and Crescent Island walk at Lake Naivasha, and finishes with sunrise Kilimanjaro views in Amboseli.',
          'Traveling in a private pop-top 4x4 Land Cruiser with your own Awili Untamed Safaris guide lets you set your own morning departure times, linger at sightings as long as you wish, and tailor lodge comfort to your exact budget.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should I choose Amboseli or Maasai Mara for my first Kenya safari?',
        answer:
          'Choose Maasai Mara for high-density big cats, the Big Five, and July–October Great Migration river crossings. Choose Amboseli for iconic Mount Kilimanjaro views and huge free-roaming elephant herds. On a 6-day itinerary, you can comfortably combine both with Lake Naivasha.',
      },
      {
        question: 'Can I visit Nairobi National Park before heading to Amboseli or Maasai Mara?',
        answer:
          'Yes. Nairobi National Park is just 20 minutes from downtown Nairobi and JKIA, making a $220 half-day or full-day black rhino and lion safari an ideal Day 1 warm-up before your main Kenya circuit.',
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

