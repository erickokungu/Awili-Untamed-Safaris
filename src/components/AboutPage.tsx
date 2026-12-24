import { ArrowRight, Award, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../data/safaris';
import { SafeImage } from './SafeImage';

interface AboutPageProps {
  onExplorePackages: () => void;
  onContact: () => void;
}

export function AboutPage({ onExplorePackages, onContact }: AboutPageProps) {
  return (
    <div className="pt-[70px] bg-[#FAF7F2] overflow-x-clip">
      {/* Hero Banner */}
      <section className="relative min-h-[380px] md:min-h-[440px] flex items-center justify-center overflow-hidden bg-[#1b2516] px-6 py-20">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.amboseliKilimanjaro}
            alt="Elephant walking across Amboseli beneath Mount Kilimanjaro"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,25,12,0.58) 0%, rgba(44,59,31,0.85) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F2D49B] mb-3">
            Our Story &amp; Ethos
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-serif)', textShadow: '0 3px 16px rgba(0,0,0,0.4)' }}
          >
            Awili Untamed Safaris
          </h1>
          <p className="text-base sm:text-xl text-white/85 max-w-2xl mx-auto">
            Locally rooted in Nairobi, crafting private wildlife journeys across Kenya with warmth,
            integrity, and deep conservation care.
          </p>
        </div>
      </section>

      {/* Narrative Split */}
      <section className="px-4 sm:px-6 py-14 md:py-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-stretch">
          <div data-aos="fade-right" className="w-full min-w-0 rounded-3xl overflow-hidden shadow-xl aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[360px]">
            <SafeImage
              src={IMAGES.awiliGuideCruiser}
              alt="Awili Untamed Safaris guide with our custom 4x4 safari Land Cruiser in Kenya"
              className="w-full h-full object-cover"
            />
          </div>

          <div data-aos="fade-left" className="min-w-0 space-y-5 flex flex-col justify-center">
            <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D]">
              About Us
            </div>
            <h2
              className="text-2xl sm:text-4xl font-bold text-[#2C3B1F] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Experiences That Create Memories to Last a Lifetime
            </h2>
            <p className="text-[#5C4426] leading-relaxed text-base">
              Awili Untamed Safaris is a premier safari company dedicated to creating unforgettable
              travel experiences across Kenya. Driven by a passion for wildlife, nature, and
              authentic Kenyan hospitality, we offer personalized safaris that showcase Maasai
              Mara, Amboseli, Nairobi National Park, Lake Nakuru, Samburu, and Diani Beach. Whether
              you&apos;re seeking a luxury honeymoon, a family holiday, or an adventurous escape, we
              are committed to making every journey memorable.
            </p>
            <p className="text-[#5C4426] leading-relaxed text-base">
              With expert local knowledge and exceptional service, we tailor each safari to match
              your interests and travel style. Our mission is to connect travelers with the beauty
              of Africa while promoting responsible tourism and conservation. At Awili Untamed
              Safaris, every journey is more than a trip — it&apos;s an experience that creates
              memories to last a lifetime.
            </p>

            <div className="pt-3 flex flex-wrap gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onExplorePackages}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-[#182016] bg-gradient-to-r from-[#D4AF37] to-[#E8C868] hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Explore Safaris</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onContact}
                className="px-7 py-3.5 rounded-full font-bold text-[#2C3B1F] border-2 border-[#2C3B1F]/20 hover:bg-[#2C3B1F] hover:text-white transition-all cursor-pointer"
              >
                Speak With a Specialist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 sm:px-6 py-16 bg-[#F2EDE3]">
        <div className="max-w-6xl mx-auto">
          <div data-aos="fade-up" className="text-center mb-12 max-w-xl mx-auto">
            <h2
              className="text-3xl font-bold text-[#2C3B1F] mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              The Awili Standard
            </h2>
            <p className="text-[#5C4426]">
              Four pillars that define every itinerary we design across Kenya&apos;s national parks
              and conservancies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Compass,
                title: 'Local Expertise',
                text: 'Certified KPSGA guides who know seasonal wildlife corridors and quiet viewpoints.',
              },
              {
                icon: ShieldCheck,
                title: 'Transparent Pricing',
                text: 'Every park fee, permit, and lodge meal is clearly itemized before you confirm.',
              },
              {
                icon: HeartHandshake,
                title: 'Community Impact',
                text: 'Direct partnerships with conservancies, community porters, and eco-lodges.',
              },
              {
                icon: Award,
                title: '24/7 Care',
                text: 'Dedicated Nairobi operations support from your airport welcome until departure.',
              },
            ].map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  data-aos="fade-up"
                  data-aos-delay={String(idx * 80)}
                  className="bg-white rounded-2xl p-6 border border-black/5 shadow-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#2C3B1F] text-[#D4AF37] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3
                    className="font-bold text-lg text-[#2C3B1F] mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#5C4426] leading-relaxed">{val.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
