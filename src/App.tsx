import { lazy, Suspense, useEffect, useState } from 'react';
import { BackToTopButton } from './components/BackToTopButton';
import { Footer } from './components/Footer';
import { HeroSlideshow } from './components/HeroSlideshow';
import { ActivePage, CountryFilter, Navbar } from './components/Navbar';
import { QuickTripFinder, TripFinderSelection } from './components/QuickTripFinder';
import { SafariAssistantWidget } from './components/SafariAssistantWidget';
import { WhatsAppIcon } from './components/SocialIcons';
import { StatsAndFeatured } from './components/StatsAndFeatured';
import { CurrencyProvider } from './context/CurrencyContext';
import { JOURNAL_ARTICLES, JournalArticle, SAFARI_PACKAGES, SafariPackage } from './data/safaris';
import { useScrollReveal } from './hooks/useScrollReveal';

// Lazy-load below-the-fold homepage sections and secondary pages for fast initial FCP/LCP
const WhyAwiliAndDestinations = lazy(() =>
  import('./components/WhyAwiliAndDestinations').then((m) => ({
    default: m.WhyAwiliAndDestinations,
  }))
);
const CinematicAndReviews = lazy(() =>
  import('./components/CinematicAndReviews').then((m) => ({ default: m.CinematicAndReviews }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const PackagesCatalog = lazy(() =>
  import('./components/PackagesCatalog').then((m) => ({ default: m.PackagesCatalog }))
);
const PackageDetailsPage = lazy(() =>
  import('./components/PackageDetailsPage').then((m) => ({ default: m.PackageDetailsPage }))
);
const BookingPage = lazy(() =>
  import('./components/BookingPage').then((m) => ({ default: m.BookingPage }))
);
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const JournalPage = lazy(() =>
  import('./components/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./components/LegalPage').then((m) => ({ default: m.LegalPage }))
);

const SITE_ORIGIN = 'https://www.awiliuntamedsafaris.com';
const VALID_REGIONS: CountryFilter[] = [
  'maasai-mara',
  'amboseli',
  'nairobi-rift',
  'samburu-coast',
];

interface ParsedRoute {
  page: ActivePage;
  country: CountryFilter;
  pkg: SafariPackage | null;
  article: JournalArticle | null;
}

function parsePathname(rawPathname: string): ParsedRoute {
  const pathname = rawPathname.replace(/\/+$/, '') || '/';

  if (pathname === '/') {
    return { page: 'home', country: 'all', pkg: null, article: null };
  }
  if (pathname === '/book' || pathname === '/booking') {
    return { page: 'book', country: 'all', pkg: null, article: null };
  }
  if (pathname === '/packages' || pathname === '/packages/kenya') {
    return { page: 'packages', country: 'all', pkg: null, article: null };
  }
  if (pathname.startsWith('/packages/')) {
    const segment = decodeURIComponent(pathname.slice('/packages/'.length));
    if (VALID_REGIONS.includes(segment as CountryFilter)) {
      return { page: 'packages', country: segment as CountryFilter, pkg: null, article: null };
    }
    const matchedPkg =
      SAFARI_PACKAGES.find((p) => p.slug === segment || p.id === segment) ?? null;
    if (matchedPkg) {
      return {
        page: 'package-details',
        country: matchedPkg.filterCountry,
        pkg: matchedPkg,
        article: null,
      };
    }
    return { page: 'packages', country: 'all', pkg: null, article: null };
  }
  if (pathname === '/journal') {
    return { page: 'journal', country: 'all', pkg: null, article: null };
  }
  if (pathname.startsWith('/journal/')) {
    const slug = decodeURIComponent(pathname.slice('/journal/'.length));
    const matchedArticle =
      JOURNAL_ARTICLES.find((a) => a.slug === slug || a.id === slug) ?? null;
    return { page: 'journal', country: 'all', pkg: null, article: matchedArticle };
  }
  if (pathname === '/about') {
    return { page: 'about', country: 'all', pkg: null, article: null };
  }
  if (pathname === '/contact') {
    return { page: 'contact', country: 'all', pkg: null, article: null };
  }
  if (pathname === '/privacy-policy' || pathname === '/privacy') {
    return { page: 'privacy', country: 'all', pkg: null, article: null };
  }
  if (pathname === '/booking-terms') {
    return { page: 'terms', country: 'all', pkg: null, article: null };
  }

  return { page: 'home', country: 'all', pkg: null, article: null };
}

function buildRoutePath(
  page: ActivePage,
  country: CountryFilter,
  pkg: SafariPackage | null,
  article: JournalArticle | null
): string {
  if (page === 'book') return '/book';
  if (page === 'package-details' && pkg) {
    return `/packages/${pkg.slug}`;
  }
  if (page === 'packages') {
    return country === 'all' ? '/packages' : `/packages/${country}`;
  }
  if (page === 'journal') {
    return article ? `/journal/${article.slug}` : '/journal';
  }
  if (page === 'about') return '/about';
  if (page === 'contact') return '/contact';
  if (page === 'privacy') return '/privacy-policy';
  if (page === 'terms') return '/booking-terms';
  return '/';
}

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF7F2] pt-24">
      <div className="w-8 h-8 rounded-full border-2 border-[#D2691E] border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  const initialRoute = parsePathname(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const [activePage, setActivePage] = useState<ActivePage>(initialRoute.page);
  const [previousPage, setPreviousPage] = useState<ActivePage>('packages');
  const [selectedCountry, setSelectedCountry] = useState<CountryFilter>(initialRoute.country);
  const [selectedPackage, setSelectedPackage] = useState<SafariPackage | null>(initialRoute.pkg);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(
    initialRoute.article
  );
  const [bookingPrefill, setBookingPrefill] = useState<TripFinderSelection | null>(null);

  useScrollReveal(
    `${activePage}:${selectedCountry}:${selectedPackage?.id ?? ''}:${selectedArticle?.id ?? ''}`
  );

  // Handle browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const next = parsePathname(window.location.pathname);
      setActivePage(next.page);
      setSelectedCountry(next.country);
      setSelectedPackage(next.pkg);
      setSelectedArticle(next.article);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update title, meta description, canonical URL, and Open Graph tags per route
  useEffect(() => {
    const currentPath = buildRoutePath(
      activePage,
      selectedCountry,
      selectedPackage,
      selectedArticle
    );
    const canonicalUrl = `${SITE_ORIGIN}${currentPath}`;

    let title = 'Awili Untamed Safaris | Private Kenya Safaris — Maasai Mara, Amboseli & Nairobi NP';
    let desc =
      'Private 4x4 Kenya safaris crafted by local Nairobi specialists. Book Maasai Mara Great Migration tours, Nairobi National Park day trips, Amboseli, Lake Nakuru, Samburu, and Diani Beach.';

    if (activePage === 'package-details' && selectedPackage) {
      title = `${selectedPackage.title} ($${selectedPackage.price.toLocaleString()}) | Awili Untamed Safaris`;
      desc = selectedPackage.shortDescription;
    } else if (activePage === 'journal' && selectedArticle) {
      title = `${selectedArticle.title} | Awili Untamed Safaris Journal`;
      desc = selectedArticle.metaDescription;
    } else if (activePage === 'book') {
      title = 'Book Your Kenya Safari | Awili Untamed Safaris';
      desc =
        'Reserve your private 4x4 Kenya safari online with live group pricing, vehicle selection, and 24-hour confirmation from our Nairobi team.';
    } else if (activePage === 'packages') {
      const regionTitles: Record<CountryFilter, { title: string; desc: string }> = {
        all: {
          title:
            'Kenya Safari Packages — Maasai Mara, Amboseli, Nairobi NP & Samburu | Awili Untamed Safaris',
          desc: 'Browse curated private 4x4 Kenya safari packages covering Maasai Mara, Nairobi National Park, Amboseli, Lake Nakuru, Samburu, and Diani Beach with transparent group pricing.',
        },
        'maasai-mara': {
          title: 'Maasai Mara Safari Packages & Sunrise Skyflights | Awili Untamed Safaris',
          desc: 'Book private Maasai Mara safaris, 6-day Kenya circuits, luxury honeymoon camps, and sunrise hot air balloon flights.',
        },
        amboseli: {
          title: 'Amboseli & Tsavo Safari Packages — Kilimanjaro Elephants | Awili Untamed Safaris',
          desc: 'Private 4x4 Amboseli and Tsavo National Park safaris featuring iconic elephant herds beneath Mount Kilimanjaro.',
        },
        'nairobi-rift': {
          title: 'Nairobi National Park & Rift Valley Safaris (Nakuru & Naivasha) | Awili Untamed Safaris',
          desc: 'Book Nairobi National Park day trips from $220 pp and Lake Nakuru flamingo & black rhino sanctuary safaris.',
        },
        'samburu-coast': {
          title: 'Samburu Wildlife & Diani Beach Safari Packages | Awili Untamed Safaris',
          desc: 'Explore Samburu Special Five leopard corridors and 13-day Kenya wildlife & Diani Beach bush-to-beach escapes.',
        },
      };
      title = regionTitles[selectedCountry].title;
      desc = regionTitles[selectedCountry].desc;
    } else if (activePage === 'about') {
      title = 'About Awili Untamed Safaris | Local Nairobi Kenya Safari Specialists';
      desc =
        'Meet Awili Untamed Safaris—licensed Kenya safari specialists based in Nairobi crafting private 4x4 wildlife journeys across Kenya.';
    } else if (activePage === 'journal') {
      title = 'Kenya Safari Journal & Travel Guides | Awili Untamed Safaris';
      desc =
        'In-depth Kenya safari guides covering the best time to visit Maasai Mara in 2027, private safari costs, Land Cruiser vs. safari van, Nairobi National Park, and Kenya honeymoons.';
    } else if (activePage === 'contact') {
      title = 'Contact Awili Untamed Safaris | Plan Your Custom Kenya Safari';
      desc =
        'Contact our Nairobi safari specialists by form, email, or WhatsApp (+254 722 792 069) for a custom Kenya safari itinerary within 24 hours.';
    } else if (activePage === 'privacy') {
      title = 'Privacy Policy | Awili Untamed Safaris';
      desc =
        'Learn how Awili Untamed Safaris protects your personal travel inquiry and safari booking information.';
    } else if (activePage === 'terms') {
      title = 'Booking Terms & Conditions | Awili Untamed Safaris';
      desc =
        'Read Awili Untamed Safaris booking terms covering deposits, cancellations, rescheduling, and travel insurance.';
    }

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);
  }, [activePage, selectedCountry, selectedPackage, selectedArticle]);

  const pushUrl = (path: string, hash?: string) => {
    const target = hash ? `${path}${hash}` : path;
    if (`${window.location.pathname}${window.location.hash}` !== target) {
      window.history.pushState(null, '', target);
    }
  };

  const handleSelectPackage = (pkg: SafariPackage) => {
    if (activePage !== 'package-details') {
      setPreviousPage(activePage);
    }
    setSelectedPackage(pkg);
    setSelectedArticle(null);
    setActivePage('package-details');
    pushUrl(`/packages/${pkg.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectArticle = (article: JournalArticle | null) => {
    setSelectedArticle(article);
    setActivePage('journal');
    pushUrl(article ? `/journal/${article.slug}` : '/journal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeCountry = (country: CountryFilter) => {
    setSelectedCountry(country);
    pushUrl(country === 'all' ? '/packages' : `/packages/${country}`);
  };

  const handleNavigate = (page: ActivePage, country?: CountryFilter, hash?: string) => {
    const nextCountry: CountryFilter =
      country ?? (page === 'packages' ? 'all' : selectedCountry);

    setActivePage(page);
    if (page !== 'package-details') {
      setSelectedPackage(null);
    }
    if (page !== 'journal') {
      setSelectedArticle(null);
    } else {
      setSelectedArticle(null);
    }
    if (country) {
      setSelectedCountry(country);
    } else if (page === 'packages' && !country) {
      setSelectedCountry('all');
    }

    pushUrl(buildRoutePath(page, nextCountry, null, null), hash);

    if (hash) {
      window.setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    if (activePage !== 'home') {
      handleNavigate('home', undefined, '#contact');
    } else {
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStartBookingWithPrefill = (prefill: TripFinderSelection) => {
    setBookingPrefill(prefill);
    handleNavigate('book');
  };

  return (
    <CurrencyProvider>
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#3D2F1F]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSlideshow
              onExplorePackages={() => handleNavigate('packages', 'all')}
              onPlanConsultation={() => handleNavigate('contact')}
              onSelectPackage={handleSelectPackage}
            />
            <StatsAndFeatured
              packages={SAFARI_PACKAGES}
              onSelectPackage={handleSelectPackage}
              onViewAllPackages={() => handleNavigate('packages', 'all')}
              afterStatsSlot={<QuickTripFinder onStartBooking={handleStartBookingWithPrefill} />}
            />
            <Suspense fallback={null}>
              <WhyAwiliAndDestinations
                onSelectDestination={(region) => handleNavigate('packages', region)}
              />
              <CinematicAndReviews
                onBrowsePackages={() => handleNavigate('packages', 'all')}
                onPlanConsultation={() => handleNavigate('book')}
              />
              <FaqSection onContact={() => handleNavigate('book')} />
              <ContactSection />
            </Suspense>
          </>
        )}

        {activePage === 'book' && (
          <Suspense fallback={<PageFallback />}>
            <BookingPage
              key={`${bookingPrefill?.packageId ?? 'default'}-${bookingPrefill?.adults ?? 2}-${bookingPrefill?.lodgeTier ?? 'Mid-range'}-${bookingPrefill?.arrivalDate ?? ''}`}
              initialPrefill={bookingPrefill}
            />
          </Suspense>
        )}

        {activePage === 'packages' && (
          <Suspense fallback={<PageFallback />}>
            <PackagesCatalog
              packages={SAFARI_PACKAGES}
              selectedCountry={selectedCountry}
              onChangeCountry={handleChangeCountry}
              onSelectPackage={handleSelectPackage}
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'package-details' && selectedPackage && (
          <Suspense fallback={<PageFallback />}>
            <PackageDetailsPage
              pkg={selectedPackage}
              allPackages={SAFARI_PACKAGES}
              onBack={() =>
                handleNavigate(previousPage === 'package-details' ? 'packages' : previousPage)
              }
              onSelectPackage={handleSelectPackage}
              onCustomizeAndBook={(pkg, guests) =>
                handleStartBookingWithPrefill({
                  packageId: pkg.id,
                  adults: guests,
                  lodgeTier: pkg.type,
                })
              }
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'about' && (
          <Suspense fallback={<PageFallback />}>
            <AboutPage
              onExplorePackages={() => handleNavigate('packages', 'all')}
              onContact={() => handleNavigate('book')}
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'journal' && (
          <Suspense fallback={<PageFallback />}>
            <JournalPage
              selectedArticle={selectedArticle}
              onSelectArticle={handleSelectArticle}
              onExplorePackages={() => handleNavigate('packages', 'all')}
              onContact={() => handleNavigate('book')}
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'contact' && (
          <Suspense fallback={<PageFallback />}>
            <ContactPage />
          </Suspense>
        )}

        {(activePage === 'privacy' || activePage === 'terms') && (
          <Suspense fallback={<PageFallback />}>
            <LegalPage
              docType={activePage}
              onSwitchDoc={(doc) => handleNavigate(doc)}
              onBack={() => handleNavigate('home')}
              onContact={scrollToContact}
            />
          </Suspense>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Auto-hiding Back to Top Button (2s inactivity) */}
      <BackToTopButton />

      {/* 24/7 AI Kenya Safari Assistant */}
      <SafariAssistantWidget
        onSelectPackage={handleSelectPackage}
        onOpenBooking={() => handleNavigate('book')}
      />

      {/* Floating Real WhatsApp Chat Button */}
      <a
        href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%27m%20interested%20in%20booking%20a%20Kenya%20safari"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Awili Untamed Safaris on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] ring-2 ring-white/85 flex items-center justify-center hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
    </CurrencyProvider>
  );
}
