import { FormEvent, useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { SAFARI_PACKAGES, SafariPackage } from '../data/safaris';
import { WhatsAppIcon } from './SocialIcons';

interface SafariAssistantWidgetProps {
  onSelectPackage: (pkg: SafariPackage) => void;
  onOpenBooking: () => void;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  suggestedPkg?: SafariPackage;
  showBookCta?: boolean;
}

const QUICK_PROMPTS = [
  'Best time for Maasai Mara 2027?',
  'How much is a Kenya safari?',
  'Nairobi National Park layover?',
  'Watamu & Diani beach combos?',
  'Land Cruiser vs Safari Van?',
];

export function SafariAssistantWidget({
  onSelectPackage,
  onOpenBooking,
}: SafariAssistantWidgetProps) {
  const { formatPrice } = useCurrency();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Jambo! I’m the Awili 24/7 Kenya Safari Assistant. Ask me about Maasai Mara 2027 migration dates, private safari prices, Ol Pejeta rhinos, Nairobi National Park, or Watamu & Diani beach holidays.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const generateReply = (query: string): Omit<ChatMessage, 'id' | 'role'> => {
    const q = query.trim().toLowerCase();

    if (/^(hi|hello|hey|jambo|sasa|habari|good morning|good afternoon|good evening)\b/.test(q)) {
      return {
        text: 'Jambo! Welcome to Awili Untamed Safaris. Tell me which Kenya destination you’re dreaming of (Maasai Mara, Amboseli, Ol Pejeta, Nairobi National Park, Samburu, or Watamu & Diani Coast) — or tap a quick question below!',
      };
    }

    if (q.includes('ol pejeta') || q.includes('chimpanzee') || q.includes('northern white')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-ol-pejeta');
      return {
        text: `Ol Pejeta Conservancy is home to East Africa’s largest black rhino sanctuary, the last two Northern White Rhinos on earth, and Sweetwaters Chimpanzee Sanctuary. Our private 2-Day Ol Pejeta safari starts from ${formatPrice(680)} per person.`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('watamu') || q.includes('diani') || q.includes('mombasa') || q.includes('beach') || q.includes('coast')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-watamu-diani');
      return {
        text: `We offer both standalone Mombasa Coast holidays in Watamu & Diani (4 Days from ${formatPrice(790)} pp) and our 13-Day Kenya Wildlife, Diani & Watamu Bush-to-Beach Escape (from ${formatPrice(2490)} pp) with marine park snorkeling and transfers included.`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('nairobi') || q.includes('layover') || q.includes('jkia') || q.includes('city')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-nairobi-01');
      return {
        text: `Nairobi National Park is just 20 minutes from downtown & JKIA — perfect for a 6+ hour layover or Day 1 warm-up! Private 4x4 half-day & full-day safaris start from ${formatPrice(220)} per person (KWS fees, guide & pickup included).`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('balloon') || q.includes('skyflight') || q.includes('hot air')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-balloon-02');
      return {
        text: `Our Maasai Mara Sunrise Hot Air Balloon flight launches at dawn for 60 minutes over the savannah, followed by a champagne bush breakfast — ${formatPrice(485)} per person.`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('honeymoon') || q.includes('couple') || q.includes('romantic')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-honeymoon-01');
      return {
        text: `Our 5-Day Maasai Mara & Amboseli Luxury Honeymoon Safari (from ${formatPrice(2250)} pp) includes a 100% private 4x4 Land Cruiser, luxury tented suites, sundowners, and optional Diani/Watamu beach extension.`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('cruiser') || q.includes('van') || q.includes('vehicle') || q.includes('car')) {
      return {
        text: 'We recommend a custom 4x4 Toyota Land Cruiser for Maasai Mara, Amboseli, Tsavo, and Samburu — higher clearance, smoother suspension, and elevated pop-up roof photography. A Safari Tour Van saves ~$70–$110 per vehicle/day on short dry-season routes. You can pick either on our Booking page!',
        showBookCta: true,
      };
    }

    if (q.includes('mara') || q.includes('2027') || q.includes('migration') || q.includes('best time') || q.includes('when')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-001');
      return {
        text: `For Maasai Mara in 2027: July–October is peak Great Migration & Mara River crossing season; January–March offers warm dry skies, short grass & active big cats with fewer crowds; April–May brings lush green scenery and up to 35% lower camp rates. Our 6-Day Mara, Naivasha & Amboseli circuit starts at ${formatPrice(1650)} pp.`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('cost') || q.includes('price') || q.includes('budget') || q.includes('how much')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-001');
      return {
        text: `Private Kenya safaris start from ${formatPrice(220)} pp for Nairobi National Park, ${formatPrice(680)} pp for 2-Day Ol Pejeta, ${formatPrice(1480)} pp for 3-Day Amboseli & Tsavo, and ${formatPrice(1650)} pp for our classic 6-Day Mara, Naivasha & Amboseli circuit. Groups of 4–8 save 8%–18% automatically!`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('tsavo') || q.includes('amboseli') || q.includes('elephant') || q.includes('salt lick')) {
      const pkg = SAFARI_PACKAGES.find((p) => p.id === 'awili-004');
      return {
        text: `Our 3-Day Amboseli & Tsavo Red Elephants Safari (from ${formatPrice(1480)} pp) pairs Kilimanjaro elephant herds with Tsavo West’s red elephants, Salt Lick wildlife views, and Mzima Springs.`,
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    if (q.includes('samburu') || q.includes('leopard') || q.includes('nakuru') || q.includes('flamingo')) {
      const pkg = SAFARI_PACKAGES.find((p) =>
        q.includes('nakuru') || q.includes('flamingo') ? p.id === 'awili-005' : p.id === 'awili-009'
      );
      return {
        text: pkg
          ? `Great choice! ${pkg.title} (${pkg.duration}) starts from ${formatPrice(pkg.price)} per person in a private 4x4 Land Cruiser with all park fees and full-board lodge accommodation included.`
          : 'We offer private 4x4 safaris to Samburu, Lake Nakuru, Ol Pejeta, Maasai Mara, Amboseli, and Watamu/Diani Coast!',
        suggestedPkg: pkg,
        showBookCta: true,
      };
    }

    return {
      text: 'Every Awili Untamed Safaris itinerary is 100% customizable around your dates, group size, and budget (USD, KES, or EUR). You can build your trip in 3 quick steps on our Booking page or message our Nairobi team directly on WhatsApp (+254 722 792 069)!',
      showBookCta: true,
    };
  };

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const reply = generateReply(trimmed);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating 24/7 AI Concierge Trigger (stacked neatly above WhatsApp button) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close 24/7 Safari Assistant' : 'Open 24/7 Safari Assistant'}
        className="fixed bottom-[84px] right-5 z-40 h-12 px-4 rounded-full bg-[#2C3B1F] hover:bg-[#182016] text-white shadow-[0_8px_28px_rgba(24,32,22,0.38)] ring-2 ring-[#D4AF37]/75 flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5 text-[#F2D49B]" />
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs font-bold tracking-wide hidden sm:inline">24/7 Safari AI</span>
          </>
        )}
      </button>

      {/* Assistant Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Awili 24/7 Kenya Safari Assistant"
          className="fixed bottom-[144px] right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[70vh] bg-white rounded-3xl shadow-[0_20px_60px_rgba(24,32,22,0.28)] border border-black/10 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#2C3B1F] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center text-[#F2D49B]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">Awili Safari Assistant</div>
                <div className="text-[11px] text-[#F2D49B] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#25D366]" />
                  <span>Online 24/7 · Kenya Specialist AI</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF7F2]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#2C3B1F] text-white rounded-br-sm'
                      : 'bg-white text-[#2C3B1F] border border-black/8 rounded-bl-sm shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.suggestedPkg && (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onSelectPackage(msg.suggestedPkg!);
                    }}
                    className="mt-2 max-w-[88%] w-full text-left p-2.5 rounded-xl bg-white border border-[#D4AF37]/50 hover:border-[#B85414] shadow-2xs flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <img
                      src={msg.suggestedPkg.image}
                      alt={msg.suggestedPkg.title}
                      className="w-12 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#2C3B1F] truncate">
                        {msg.suggestedPkg.title}
                      </div>
                      <div className="text-[11px] font-semibold text-[#9A430D]">
                        {msg.suggestedPkg.duration} · From {formatPrice(msg.suggestedPkg.price)} pp
                      </div>
                    </div>
                  </button>
                )}

                {msg.showBookCta && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onOpenBooking();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#B85414] hover:bg-[#9A430D] text-white text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                    <a
                      href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%20was%20chatting%20with%20your%20website%20assistant%20and%20would%20like%20help%20planning%20my%20Kenya%20safari."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[11px] font-bold transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            ))}

            {/* Quick Suggestion Chips */}
            <div className="pt-1 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1.5 rounded-full bg-white hover:bg-[#2C3B1F] hover:text-white border border-black/10 text-[11px] font-medium text-[#5C4426] transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-black/8 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about parks, dates, prices..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF7F2] border border-black/10 text-xs sm:text-sm text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-[#2C3B1F] hover:bg-[#B85414] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
