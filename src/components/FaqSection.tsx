import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const SAFARI_FAQS: FaqItem[] = [
  {
    id: 'best-time',
    question: 'When is the best time to witness the Great Migration in Kenya and Tanzania?',
    answer:
      'The Great Migration moves year-round across the Serengeti–Mara ecosystem. From July to October, massive herds cross the Mara River in Kenya’s Maasai Mara and the northern Serengeti. Between January and March, the herds gather on the southern Serengeti plains in Ndutu for calving season, while May–June and November–December offer lush scenery, fewer vehicles, and rewarding predator sightings.',
  },
  {
    id: 'included',
    question: 'What is included in every Awili Untamed Safaris package?',
    answer:
      'All standard multi-day safaris include private or small-group transport in a custom 4x4 Land Cruiser with a pop-up roof, an experienced English-speaking driver-guide, all national park and conservancy entrance fees, full-board lodge or tented camp accommodation, unlimited bottled mineral water on drives, and JKIA airport pickup and drop-off. Gorilla permits and sunrise skyflights are clearly itemized on each itinerary.',
  },
  {
    id: 'balloon',
    question: 'How does the Maasai Mara or Serengeti Sunrise Skyflight Safari work?',
    answer:
      'You are picked up from camp around 5:00 AM for a pre-dawn transfer to the launch site. After a pilot safety briefing, you lift off at sunrise for roughly 60 minutes floating quietly over riverine forests, acacia plains, and wildlife herds. Upon landing, your crew sets up a signature champagne bush breakfast right on the savannah before reconnecting with your guide for a morning game drive.',
  },
  {
    id: 'gorillas',
    question: 'How far in advance should I book Gorilla Trekking permits in Uganda or Rwanda?',
    answer:
      'Mountain gorilla permits are strictly limited per day by the Uganda Wildlife Authority (currently $800 per trek in Bwindi) and the Rwanda Development Board ($1,500 per trek in Volcanoes National Park). We strongly recommend reserving 4 to 8 months in advance—especially for peak dry seasons (June–September and December–February)—so we can lock in permits and nearby eco-lodges immediately.',
  },
  {
    id: 'visas-health',
    question: 'What visas, Electronic Travel Authorization (eTA), and health preparations do I need?',
    answer:
      'Travelers entering Kenya apply online for the Kenya eTA prior to departure, while Tanzania, Uganda, and Rwanda offer e-visas or the East Africa Tourist Visa (covering Kenya, Uganda, and Rwanda together). A Yellow Fever vaccination certificate is required if arriving from or transiting through an endemic zone, and malaria prophylaxis is recommended for lower-altitude parks. Our specialists send a complete pre-departure checklist upon confirmation.',
  },
  {
    id: 'customization',
    question: 'Can you tailor an itinerary for families, honeymooners, or private photography groups?',
    answer:
      'Yes. Every journey can be customized around your travel dates, preferred pace, dietary requirements, lodge tier, and bush-to-beach combinations such as Maasai Mara plus Diani Beach or Serengeti plus Zanzibar. Families receive child-friendly lodges and flexible drive timings, while photographers can request beanbags, window seats, and extended golden-hour departures.',
  },
  {
    id: 'nairobi-np',
    question: 'How much does a Nairobi National Park safari cost?',
    answer:
      'Awili Untamed Safaris offers private 4x4 half-day and full-day Nairobi National Park wildlife safaris starting from $220 USD per person, including hotel or JKIA airport pickup, a private pop-up roof Land Cruiser, a professional naturalist guide, and bottled water.',
  },
  {
    id: 'booking-policy',
    question: 'What deposit is required and how do cancellations work?',
    answer:
      'A 30% deposit secures your 4x4 safari vehicle, lodges, and camps—plus 100% of any government gorilla trekking permits or domestic bush flights at the time of booking. The remaining balance is due 30 days prior to arrival. If your plans change, we work closely with our lodge partners to reschedule dates flexibly whenever possible.',
  },
];

interface FaqSectionProps {
  onContact?: () => void;
}

export function FaqSection({ onContact }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SAFARI_FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="px-4 sm:px-6 py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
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
            Essential answers on Migration timing, 4x4 game drives, gorilla permits, sunrise
            skyflights, and booking with our Nairobi team.
          </p>
        </div>

        <div className="space-y-3.5">
          {SAFARI_FAQS.map((item) => {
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
