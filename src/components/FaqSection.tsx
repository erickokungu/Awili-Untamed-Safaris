import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

type FaqCategory = 'all' | 'planning' | 'parks' | 'pricing';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  question: string;
  answer: string;
}

const SAFARI_FAQS: FaqItem[] = [
  {
    id: 'best-time',
    category: 'planning',
    question: 'When is the best time to visit Maasai Mara in 2027?',
    answer:
      'Maasai Mara offers exceptional year-round Big Five wildlife viewing. July to October 2027 is peak Great Migration season with dramatic Mara River crossings, January to March brings warm dry skies and active big cats with fewer vehicles, and April–May or November offer lush landscapes and lower lodge rates.',
  },
  {
    id: 'included',
    category: 'pricing',
    question: 'What is included in every Awili Untamed Safaris Kenya package?',
    answer:
      'All standard multi-day Kenya safaris include private transport in a custom 4x4 Land Cruiser with a pop-up roof, an experienced English-speaking driver-guide, all national park and reserve entrance fees, full-board lodge or tented camp accommodation, unlimited bottled mineral water on drives, and JKIA airport pickup and drop-off.',
  },
  {
    id: 'balloon',
    category: 'parks',
    question: 'How does the Maasai Mara Sunrise Skyflight Safari work?',
    answer:
      'You are picked up from your Maasai Mara camp around 5:00 AM for a pre-dawn transfer to the launch site. After a pilot safety briefing, you lift off at sunrise for roughly 60 minutes floating quietly over riverine forests, acacia plains, and wildlife herds. Upon landing, your crew sets up a signature champagne bush breakfast right on the savannah before reconnecting with your guide for a morning game drive.',
  },
  {
    id: 'cruiser-vs-van',
    category: 'parks',
    question: 'Should I choose a 4x4 Land Cruiser or a Safari Van in Kenya?',
    answer:
      'We recommend a custom 4x4 Toyota Land Cruiser for Maasai Mara, Amboseli, Samburu, and any rainy-season safari—it offers higher ground clearance, smoother suspension on rough tracks, and better elevated photography angles. A safari tour van can save $70–$110 per vehicle per day on short dry-season trips.',
  },
  {
    id: 'visas-health',
    category: 'planning',
    question: 'What entry requirements (Kenya eTA) and health preparations do I need?',
    answer:
      'International visitors traveling to Kenya apply online for the Kenya Electronic Travel Authorization (eTA) prior to departure. A Yellow Fever vaccination certificate is required if arriving from or transiting through an endemic country, and malaria prophylaxis is recommended for lower-altitude reserves. Our Nairobi team sends a full pre-departure checklist upon confirmation.',
  },
  {
    id: 'customization',
    category: 'planning',
    question: 'Can you tailor a Kenya safari for families, honeymooners, or photographers?',
    answer:
      'Yes. Every Kenya itinerary can be customized around your travel dates, preferred pace, dietary requirements, lodge tier, and bush-to-beach combinations such as Maasai Mara plus Diani or Watamu Beach. Families receive child-friendly lodges and flexible drive timings, while honeymooners enjoy private candlelit dinners and boutique tented suites.',
  },
  {
    id: 'nairobi-np',
    category: 'parks',
    question: 'How much does a Nairobi National Park safari cost?',
    answer:
      'Awili Untamed Safaris offers private 4x4 half-day and full-day Nairobi National Park wildlife safaris starting from $220 USD per person, including hotel or JKIA airport pickup, a private pop-up roof Land Cruiser, a professional naturalist guide, KWS park fees, and bottled water.',
  },
  {
    id: 'booking-policy',
    category: 'pricing',
    question: 'What deposit is required and how do cancellations work?',
    answer:
      'A 30% deposit secures your private 4x4 safari vehicle, lodges, and camps—plus 100% of any domestic bush flights at the time of booking. The remaining balance is due 30 days prior to arrival. If your plans change, we work closely with our Kenyan lodge partners to reschedule dates flexibly whenever possible.',
  },
];

interface FaqSectionProps {
  onContact?: () => void;
}

export function FaqSection({ onContact }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(SAFARI_FAQS[0].id);

  const filteredFaqs =
    activeCategory === 'all'
      ? SAFARI_FAQS
      : SAFARI_FAQS.filter((item) => item.category === activeCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="px-4 sm:px-6 py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-4xl mx-auto">
        <div data-aos="fade-up" className="text-center mb-12 max-w-2xl mx-auto">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#9A430D] mb-3">
            Traveler Planning Guide
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C3B1F] mb-4"
            style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-[#5C4426] text-base sm:text-lg leading-relaxed">
            Essential answers on 2027 Maasai Mara timing, 4x4 Land Cruisers vs. safari vans,
            Nairobi National Park day trips, and booking with our Nairobi team.
          </p>
        </div>

        {/* Topic Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {(
            [
              { id: 'all', label: `All (${SAFARI_FAQS.length})` },
              {
                id: 'planning',
                label: `Planning & 2027 (${SAFARI_FAQS.filter((f) => f.category === 'planning').length})`,
              },
              {
                id: 'parks',
                label: `Parks & Vehicles (${SAFARI_FAQS.filter((f) => f.category === 'parks').length})`,
              },
              {
                id: 'pricing',
                label: `Pricing & Booking (${SAFARI_FAQS.filter((f) => f.category === 'pricing').length})`,
              },
            ] as const
          ).map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.id);
                  const firstMatch =
                    tab.id === 'all'
                      ? SAFARI_FAQS[0]
                      : SAFARI_FAQS.find((f) => f.category === tab.id);
                  setOpenId(firstMatch?.id ?? null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2C3B1F] text-white shadow-xs'
                    : 'bg-white text-[#5C4426] border border-black/10 hover:border-[#D4AF37]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div data-aos="fade-up" data-aos-delay="80" className="space-y-3.5">
          {filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-colors ${
                  isOpen ? 'border-[#D4AF37]/60 shadow-[0_8px_28px_rgba(44,59,31,0.07)]' : 'border-black/8'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? `faq-panel-${item.id}` : undefined}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className="text-base sm:text-lg font-bold text-[#2C3B1F] leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#D2691E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#6B4E2A] leading-relaxed border-t border-black/6"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-[#5C4426] mb-4">
            Have a specific park route, flight schedule, or group request?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onContact && (
              <button
                type="button"
                onClick={onContact}
                className="px-6 py-3 rounded-full bg-[#2C3B1F] text-white text-sm font-semibold hover:bg-[#3A4A2A] transition-colors cursor-pointer"
              >
                Ask a Safari Specialist
              </button>
            )}
            <a
              href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%20have%20a%20question%20about%20planning%20my%20safari."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
