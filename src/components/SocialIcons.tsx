interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.1 28.8l6.544-1.716A12.74 12.74 0 0 0 16.004 28.8c7.058 0 12.8-5.742 12.8-12.8s-5.742-12.8-12.8-12.8zm0 23.36a10.52 10.52 0 0 1-5.37-1.47l-.386-.23-3.884 1.018 1.036-3.786-.25-.398a10.51 10.51 0 0 1-1.616-5.594c0-5.822 4.738-10.56 10.56-10.56s10.56 4.738 10.56 10.56-4.738 10.56-10.65 10.56zm5.792-7.916c-.318-.16-1.88-.928-2.172-1.034-.292-.106-.504-.16-.716.16-.212.318-.82 1.034-1.006 1.246-.186.212-.37.238-.688.08-.318-.16-1.342-.494-2.556-1.578-.944-.842-1.582-1.882-1.768-2.2-.186-.318-.02-.49.14-.648.144-.144.318-.37.478-.556.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.556-.08-.16-.716-1.724-.982-2.36-.258-.62-.52-.536-.716-.546-.186-.01-.398-.01-.61-.01-.212 0-.556.08-.848.398-.292.318-1.114 1.088-1.114 2.652s1.14 3.076 1.298 3.288c.16.212 2.244 3.428 5.436 4.806.76.328 1.352.524 1.814.67.762.242 1.454.208 2.002.126.61-.092 1.88-.768 2.144-1.51.266-.742.266-1.378.186-1.51-.078-.134-.29-.214-.608-.374z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
    </svg>
  );
}

export function TripAdvisorIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 6c-3.1 0-6.05.62-8.46 1.66L1.75 6.5l1.1 2.54A5.25 5.25 0 0 0 1.5 12.5a5.25 5.25 0 0 0 9.63 2.91L12 16.9l.87-1.49A5.25 5.25 0 0 0 22.5 12.5a5.25 5.25 0 0 0-1.35-3.46L22.25 6.5l-1.79 1.16C18.05 6.62 15.1 6 12 6zm-5.25 9.75a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zm10.5 0a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zm-10.5-4.75a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm10.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
    </svg>
  );
}

export const SOCIAL_HANDLES = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@awiliuntamedsafaris',
    subtitle: 'Daily Wildlife Reels',
    badgeClass: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    url: 'https://www.instagram.com/awiliuntamedsafaris/',
  },
  {
    id: 'tripadvisor',
    name: 'TripAdvisor',
    handle: 'Awili Untamed Safaris',
    subtitle: '5.0 Traveler Reviews',
    badgeClass: 'bg-[#00AF87] text-white',
    url: 'https://www.tripadvisor.com/Search?q=Awili%20Untamed%20Safaris',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '@awiliuntamedsafaris',
    subtitle: 'Safari Community',
    badgeClass: 'bg-[#1877F2] text-white',
    url: 'https://www.facebook.com/awiliuntamedsafaris/',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@awiliuntamedsafaris',
    subtitle: 'Live Game Drive Clips',
    badgeClass: 'bg-[#111111] text-white ring-1 ring-white/25',
    url: 'https://www.tiktok.com/@awiliuntamedsafaris',
  },
] as const;

export function SocialPlatformIcon({
  id,
  className = 'w-4 h-4',
}: {
  id: (typeof SOCIAL_HANDLES)[number]['id'];
  className?: string;
}) {
  if (id === 'instagram') return <InstagramIcon className={className} />;
  if (id === 'tripadvisor') return <TripAdvisorIcon className={className} />;
  if (id === 'facebook') return <FacebookIcon className={className} />;
  return <TikTokIcon className={className} />;
}
