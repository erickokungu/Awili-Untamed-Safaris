import { ArrowRight, Compass, Globe2, Headphones, Heart, ShieldCheck, Sliders } from 'lucide-react';
import { DESTINATIONS } from '../data/safaris';
import { CountryFilter } from './Navbar';
import { SafeImage } from './SafeImage';

interface WhyAwiliAndDestinationsProps {
  onSelectDestination: (country: CountryFilter) => void;
}

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Expert Kenyan Guides',
    description:
      'Born and raised in Kenya, our KPSGA-certified guides bring decades of wildlife tracking expertise and local cultural knowledge.',
  },
  {
    icon: Sliders,
    title: '100% Tailored Trips',
    description:
      'No cookie-cutter itineraries. Every safari is custom-built around your pace, interests, budget, and travel dates.',
  },
  {
    icon: Headphones,
    title: '24/7 Personal Support',
    description:
      'From the moment you touch down at JKIA to your final flight home, our Nairobi concierge team stays by your side.',
  },
  {
    icon: Globe2,
    title: 'All Kenya Destinations',
    description:
      'Seamlessly combine Maasai Mara, Amboseli, Nairobi National Park, Lake Nakuru, Samburu, and Diani Beach in one journey.',
  },
  {
    icon: Heart,
    title: 'Sustainable Tourism',
    description:
      'We partner with conservation-first eco-lodges and community conservancies so your journey protects local wildlife.',
  },
  {
    icon: Compass,
    title: 'Private 4x4 Fleet & Direct Rates',
    description:
      'Travel in custom-fitted pop-top Land Cruisers with guaranteed window seats, cool boxes, charging ports, and transparent direct lodge pricing.',
  },
];

export function WhyAwiliAndDestinations({ onSelectDestination }: WhyAwiliAndDestinationsProps) {
  return (
    <>
      {/* Why Awili */}
      <section className="px-4 sm:px-6 py-16 md:py-24 bg-gradient-to-b from-[#F2EDE3] to-[#FAF7F2]">
        <div className="max-w-6xl mx-auto">
          <div data-aos="fade-up" className="text-center mb-14 max-w-3xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D] mb-3">
              Why Awili Untamed Safaris
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C3B1F] mb-5"
              style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
            >
              More Than a Trip — Memories to Last a Lifetime
            </h2>
            <p className="text-[#5C4426] text-base sm:text-lg leading-relaxed mb-4">
              Driven by a passion for wildlife, nature, and authentic Kenyan hospitality, we craft
              personalized luxury safaris, family holidays, and adventurous escapes across
              Kenya&apos;s premier national parks and reserves.
            </p>
            <p className="text-[#6B4E2A] text-sm sm:text-base leading-relaxed">
              Our mission is to connect travelers with the beauty of Africa while promoting
              responsible tourism and conservation — backed by expert local knowledge and
              exceptional service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={String((idx % 3) * 80)}
                  className="group relative bg-white rounded-3xl p-8 border border-black/5 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.09)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] to-[#D2691E] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3A4A2A] to-[#2C3B1F] text-[#D4AF37] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-7 h-7" strokeWidth={1.6} />
                  </div>
                  <h3
                    className="text-xl font-bold text-[#2C3B1F] mb-3"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[#5C4426] leading-relaxed text-[15px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="px-4 sm:px-6 py-16 md:py-24 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto">
          <div data-aos="fade-up" className="text-center mb-14 max-w-2xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D] mb-3">
              Top Kenya Destinations
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C3B1F] mb-4"
              style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
            >
              Where Will Kenya Take You?
            </h2>
            <p className="text-[#5C4426] text-base sm:text-lg leading-relaxed">
              From the Maasai Mara Great Migration to Amboseli&apos;s Kilimanjaro elephants and
              Nairobi National Park — explore Kenya&apos;s most iconic destinations.
            </p>
          </div>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {DESTINATIONS.map((dest, idx) => (
              <button
                key={dest.country}
                type="button"
                data-aos="fade-up"
                data-aos-delay={String(idx * 80)}
                onClick={() => onSelectDestination(dest.country)}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
              >
                <SafeImage
                  src={dest.image}
                  alt={`${dest.name} Safari Destination`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-all duration-300"
                  style={{
                    background:
                      'linear-gradient(0deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.14) 50%, transparent 100%)',
                  }}
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-[#2C3B1F]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <h3
                    className="text-2xl font-bold text-white mb-1"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {dest.name}
                  </h3>
                  <p className="text-sm text-white/95 mb-3">{dest.highlights}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2D49B] group-hover:translate-x-1 transition-transform">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
