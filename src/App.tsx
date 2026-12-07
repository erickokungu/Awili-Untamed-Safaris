import { lazy, Suspense, useEffect, useState } from 'react';
import { BackToTopButton } from './components/BackToTopButton';
import type { CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HeroSlideshow } from './components/HeroSlideshow';
import { ActivePage, CountryFilter, Navbar } from './components/Navbar';
import { WhatsAppIcon } from './components/SocialIcons';
import { StatsAndFeatured } from './components/StatsAndFeatured';
import { SAFARI_PACKAGES, SafariPackage } from './data/safaris';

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
const AboutPage = lazy(() =>
  import('./components/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const JournalPage = lazy(() =>
  import('./components/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const LegalPage = lazy(() =>
  import('./components/LegalPage').then((m) => ({ default: m.LegalPage }))
);

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF7F2] pt-24">
      <div className="w-8 h-8 rounded-full border-2 border-[#D2691E] border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [previousPage, setPreviousPage] = useState<ActivePage>('packages');
  const [selectedCountry, setSelectedCountry] = useState<CountryFilter>('all');
  const [selectedPackage, setSelectedPackage] = useState<SafariPackage | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (activePage === 'package-details' && selectedPackage) {
      document.title = `${selectedPackage.title} ($${selectedPackage.price.toLocaleString()}) | Awili Untamed Safaris`;
      metaDesc?.setAttribute('content', selectedPackage.shortDescription);
      return;
    }

    const pageSeo: Record<Exclude<ActivePage, 'package-details'>, { title: string; desc: string }> = {
      home: {
        title: 'Awili Untamed Safaris | Private Kenya, Tanzania, Uganda & Rwanda Safaris',
        desc: 'Private East Africa safaris crafted by local Nairobi specialists. Book Maasai Mara Great Migration tours, Nairobi National Park day trips, Amboseli, Serengeti, and Bwindi gorilla trekking.',
      },
      packages: {
        title: 'East Africa Safari Packages (Kenya, Tanzania, Uganda & Rwanda) | Awili Untamed Safaris',
        desc: 'Browse curated private 4x4 safari packages across Kenya, Tanzania, Uganda, and Rwanda with transparent group pricing and local naturalist guides.',
      },
      about: {
        title: 'About Awili Untamed Safaris | Local Nairobi Safari Specialists',
        desc: 'Meet Awili Untamed Safaris—licensed East Africa safari specialists crafting private wildlife and primate journeys across Kenya, Tanzania, Uganda, and Rwanda.',
      },
      journal: {
        title: 'Safari Journal & East Africa Travel Guides | Awili Untamed Safaris',
        desc: 'In-depth East Africa safari guides covering the Great Migration, Bwindi mountain gorilla trekking permits, and Amboseli vs. Maasai Mara planning.',
      },
      contact: {
        title: 'Contact Awili Untamed Safaris | Plan Your Custom East Africa Safari',
        desc: 'Contact our Nairobi safari specialists by form, email, or WhatsApp (+254 722 792 069) for a custom East Africa safari itinerary within 24 hours.',
      },
      privacy: {
        title: 'Privacy Policy | Awili Untamed Safaris',
        desc: 'Learn how Awili Untamed Safaris protects your personal travel inquiry and safari booking information.',
      },
      terms: {
        title: 'Booking Terms & Conditions | Awili Untamed Safaris',
        desc: 'Read Awili Untamed Safaris booking terms covering deposits, gorilla permits, cancellations, rescheduling, and travel insurance.',
      },
    };

    if (activePage !== 'package-details') {
      const seo = pageSeo[activePage];
      document.title = seo.title;
      metaDesc?.setAttribute('content', seo.desc);
    }
  }, [activePage, selectedPackage]);

  const handleSelectPackage = (pkg: SafariPackage) => {
    if (activePage !== 'package-details') {
      setPreviousPage(activePage);
    }
    setSelectedPackage(pkg);
    setActivePage('package-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: ActivePage, country?: CountryFilter, hash?: string) => {
    setActivePage(page);
    if (page !== 'package-details') {
      setSelectedPackage(null);
    }
    if (country) {
      setSelectedCountry(country);
    } else if (page === 'packages' && !country) {
      setSelectedCountry('all');
    }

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

  const handleBookPackage = (pkg: SafariPackage, guests = 2) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.pkg.id === pkg.id);
      if (existing) {
        return prev.map((item) =>
          item.pkg.id === pkg.id ? { ...item, guests } : item
        );
      }
      return [
        ...prev,
        {
          pkg,
          guests,
          travelDate: '',
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateGuests = (id: string, guests: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.pkg.id === id ? { ...item, guests } : item))
    );
  };

  const handleUpdateDate = (id: string, travelDate: string) => {
    setCartItems((prev) =>
      prev.map((item) => (item.pkg.id === id ? { ...item, travelDate } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.pkg.id !== id));
  };

  const scrollToContact = () => {
    if (activePage !== 'home') {
      handleNavigate('home', undefined, '#contact');
    } else {
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#3D2F1F]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cartItems.length}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSlideshow
              onExplorePackages={() => handleNavigate('packages', 'all')}
              onPlanConsultation={scrollToContact}
            />
            <StatsAndFeatured
              packages={SAFARI_PACKAGES}
              onSelectPackage={handleSelectPackage}
              onBookPackage={handleBookPackage}
              onViewAllPackages={() => handleNavigate('packages', 'all')}
            />
            <Suspense fallback={null}>
              <WhyAwiliAndDestinations
                onSelectDestination={(country) => handleNavigate('packages', country)}
              />
              <CinematicAndReviews
                onBrowsePackages={() => handleNavigate('packages', 'all')}
                onPlanConsultation={scrollToContact}
              />
              <FaqSection onContact={scrollToContact} />
              <ContactSection />
            </Suspense>
          </>
        )}

        {activePage === 'packages' && (
          <Suspense fallback={<PageFallback />}>
            <PackagesCatalog
              packages={SAFARI_PACKAGES}
              selectedCountry={selectedCountry}
              onChangeCountry={setSelectedCountry}
              onSelectPackage={handleSelectPackage}
              onBookPackage={handleBookPackage}
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'package-details' && selectedPackage && (
          <Suspense fallback={<PageFallback />}>
            <PackageDetailsPage
              pkg={selectedPackage}
              allPackages={SAFARI_PACKAGES}
              onBack={() => handleNavigate(previousPage === 'package-details' ? 'packages' : previousPage)}
              onSelectPackage={handleSelectPackage}
              onBookPackage={handleBookPackage}
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'about' && (
          <Suspense fallback={<PageFallback />}>
            <AboutPage
              onExplorePackages={() => handleNavigate('packages', 'all')}
              onContact={scrollToContact}
            />
            <ContactSection />
          </Suspense>
        )}

        {activePage === 'journal' && (
          <Suspense fallback={<PageFallback />}>
            <JournalPage
              onExplorePackages={() => handleNavigate('packages', 'all')}
              onContact={() => handleNavigate('contact')}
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
              onContact={() => handleNavigate('contact')}
            />
          </Suspense>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Trip Planner Cart Drawer */}
      {(cartOpen || cartItems.length > 0) && (
        <Suspense fallback={null}>
          <CartDrawer
            open={cartOpen}
            items={cartItems}
            onClose={() => setCartOpen(false)}
            onUpdateGuests={handleUpdateGuests}
            onUpdateDate={handleUpdateDate}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCartItems([])}
            onBrowsePackages={() => handleNavigate('packages', 'all')}
          />
        </Suspense>
      )}

      {/* Auto-hiding Back to Top Button (2s inactivity) */}
      <BackToTopButton />

      {/* Floating Real WhatsApp Chat Button */}
      <a
        href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%27m%20interested%20in%20your%20safari%20services"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Awili Untamed Safaris on WhatsApp"
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] ring-2 ring-white/85 flex items-center justify-center hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
