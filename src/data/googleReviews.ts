export interface GoogleReview {
  id: string;
  name: string;
  subtitle: string;
  rating: number;
  /** ISO-8601 timestamp used to compute live relative time (e.g. "2 weeks ago" -> "3 weeks ago") */
  publishedAt: string;
  text: string;
  tags?: string[];
  avatarUrl?: string;
  avatarInitial: string;
  avatarBg: string;
}

export const GOOGLE_BUSINESS_PROFILE = {
  name: 'Awili Untamed Safaris',
  address: 'Greenspot Tower, 15359, Ruiru, Kenya',
  rating: 5.0,
  totalReviews: 12,
  reviewsUrl:
    'https://www.google.com/maps/place/Awili+Untamed+Safaris/@-1.1684965,36.9662828,17z/data=!4m8!3m7!1s0x182f11c67faf9e59:0x71bfe0c4b18b7d5c!8m2!3d-1.1684965!4d36.9688577!9m1!1b1!16s%2Fg%2F11p7fh134c',
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'grev-walter',
    name: 'Walter Lomoru',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-20T12:00:00Z',
    text: `We did a 3 day safari starting in Amboseli, plus a day in Nairobi National Park, and everything went smoothly from start to finish. Amboseli was breathtaking, with huge elephant herds and Mount Kilimanjaro in the background. Nairobi National Park was the perfect finish, seeing wildlife with the city skyline behind it.\n\nOur guide Erick was friendly, knowledgeable and patient, always finding the best spots and answering every question. The vehicle was clean and comfortable, pickups were on time, and the team kept in touch the whole way.\n\nIf you want a well organised, good value safari run by people who truly know Kenya, book with Awili Untamed Safaris. We'll definitely travel with them again!\n\nWalter`,
    avatarInitial: 'W',
    avatarBg: '#D81B60',
  },
  {
    id: 'grev-sights',
    name: 'Sights Travel',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-20T10:00:00Z',
    text: `I had an amazing experience on my 4-day Maasai Mara safari with Awili Untamed Safaris. From the beginning to the end, it was a memorable adventure filled with beautiful scenery, incredible wildlife and unforgettable moments.\n\nThe Maasai Mara is truly magical, and experiencing it with Awili Untamed Safaris made the journey even more special. The safari was a wonderful opportunity to explore Kenya's breathtaking wilderness and appreciate nature up close.\n\nThank you, Awili Untamed Safaris, for making this adventure so memorable. I would happily recommend them to anyone looking for an exciting Kenyan safari experience.\n\nHighly recommended!`,
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjV41EHZpYoec4kdDrGaX3-HqsLWUCNY9QQTEoK6tLnCGUFj5sQ=w72-h72-p-rp-mo-br100',
    avatarInitial: 'S',
    avatarBg: '#1E88E5',
  },
  {
    id: 'grev-james',
    name: 'James Kamau',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-20T14:00:00Z',
    text: 'Good and excellent service. We enjoyed our day trip at Nakuru National Park. Highly recommend Awili untamed safaris.',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjV8cFf6RYLEGrs3Y51pdzZaiDOrVGVk5-Y1PADl9xfHutzh3n4Y=w72-h72-p-rp-mo-br100',
    avatarInitial: 'J',
    avatarBg: '#2E7D32',
  },
  {
    id: 'grev-kasale',
    name: 'Kasale Saningo',
    subtitle: 'Verified Guest',
    rating: 5,
    publishedAt: '2026-12-24T12:50:00Z',
    text: 'I highly recommend. We enjoy our Samburu Safari tour. The experience was amazing',
    avatarInitial: 'K',
    avatarBg: '#7E57C2',
  },
  {
    id: 'grev-jane',
    name: 'Jane Wangui',
    subtitle: '3 reviews',
    rating: 5,
    publishedAt: '2026-12-17T12:00:00Z',
    text: 'Awesome 1 Day safari at Nairobi National Park. Highly recommend',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjXsQMcwYh4wJr_a4i1aQm6_BSUOoFw6bRN51wq1xim4lKmSaQkE=w72-h72-p-rp-mo-br100',
    avatarInitial: 'J',
    avatarBg: '#8D6E63',
  },
  {
    id: 'grev-brianantony',
    name: 'brianantony waweru',
    subtitle: 'Local Guide · 25 reviews · 21 photos',
    rating: 5,
    publishedAt: '2026-12-17T09:00:00Z',
    text: 'I did not find him online i was personally referred and he took our bookings to nairobi national Park and delivered',
    tags: ['Family', '4+ hr tour'],
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjUbAw6Z206K9GjF_CEpfRnV4Gf2KT4e3PghIPHI9SS2jrGD6U4Hfg=w72-h72-p-rp-mo-ba12-br100',
    avatarInitial: 'B',
    avatarBg: '#E65100',
  },
  {
    id: 'grev-loiden',
    name: 'LOIDEN SOLUTIONS',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-16T15:00:00Z',
    text: '1 day Safari at Nairobi National Park. We enjoyed. Very professional',
    tags: ['Friends'],
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjX_Ma8O2H1O0tvXjwcIh_dhgSSycGK0pM29NGGYf7ox4AfFE8Y=w72-h72-p-rp-mo-br100',
    avatarInitial: 'L',
    avatarBg: '#00695C',
  },
  {
    id: 'grev-douglas',
    name: 'Douglas Muriiki',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-10T12:00:00Z',
    text: 'Good and excellent service. We enjoy our Maasai Mara safari with Awili Untamed Safaris.',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjXdpMbTKARrGkWOr9B13JZNTwRG0rEsxWm67zodpGIQlmo1wrha=w72-h72-p-rp-mo-br100',
    avatarInitial: 'D',
    avatarBg: '#1565C0',
  },
  {
    id: 'grev-cynthia',
    name: 'Cynthia Njeri',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-10T10:00:00Z',
    text: 'We visited Nairobi National Park. We saw plenty of animals. I highly recommend Awili Untamed Safaris to everyone who want to explore wildlife.',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjWrL2_CBjQTpWvT_jSYZVBhLEZwO2WS2Hc9iGOQLuKZ0m5otCiMoQ=w72-h72-p-rp-mo-br100',
    avatarInitial: 'C',
    avatarBg: '#5E35B1',
  },
  {
    id: 'grev-lastborn',
    name: 'Lastborn Lasty',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-10T09:00:00Z',
    text: 'Very professional and great customer service.',
    avatarInitial: 'L',
    avatarBg: '#0277BD',
  },
  {
    id: 'grev-whisky',
    name: 'whisky wagon',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-10T08:00:00Z',
    text: 'Good customer service......',
    avatarInitial: 'W',
    avatarBg: '#558B2F',
  },
  {
    id: 'grev-kanyita',
    name: 'Kanyita Stephen',
    subtitle: '1 review',
    rating: 5,
    publishedAt: '2026-12-10T07:00:00Z',
    text: 'Excellent services',
    avatarUrl:
      'https://lh3.googleusercontent.com/a-/ALV-UjUoaTikmn8YNvtkMgybAJQajYnA7qTy9AVBc730ppDCpeXOTaao=w72-h72-p-rp-mo-br100',
    avatarInitial: 'K',
    avatarBg: '#BF360C',
  },
];

/**
 * Formats a review's ISO timestamp into Google-style relative time that
 * automatically counts forward as days, weeks, months, and years pass.
 */
export function formatGoogleRelativeTime(publishedAtIso: string, now: Date = new Date()): string {
  const publishedMs = new Date(publishedAtIso).getTime();
  if (Number.isNaN(publishedMs)) return 'Recently';

  const diffMs = Math.max(0, now.getTime() - publishedMs);
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 60) {
    return diffMinutes <= 1 ? 'just now' : `${diffMinutes} minutes ago`;
  }
  if (diffHours < 24) {
    return diffHours === 1 ? 'an hour ago' : `${diffHours} hours ago`;
  }
  if (diffDays < 7) {
    return diffDays === 1 ? 'a day ago' : `${diffDays} days ago`;
  }
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffDays < 30) {
    return diffWeeks === 1 ? 'a week ago' : `${diffWeeks} weeks ago`;
  }
  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) {
    return diffMonths === 1 ? 'a month ago' : `${diffMonths} months ago`;
  }
  const diffYears = Math.floor(diffDays / 365);
  return diffYears === 1 ? '1 year ago' : `${diffYears} years ago`;
}
