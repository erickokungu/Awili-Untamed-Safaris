import { Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../data/safaris';
import { ContactSection } from './ContactSection';
import { SafeImage } from './SafeImage';

export function ContactPage() {
  return (
    <div className="pt-[70px] bg-[#FAF7F2]">
      {/* Contact Hero Banner */}
      <section className="relative min-h-[320px] sm:min-h-[360px] flex items-center justify-center overflow-hidden bg-[#1b2516] px-6 py-16 sm:py-20">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.amboseliKilimanjaro}
            sizes="100vw"
            alt="Amboseli elephants beneath Mount Kilimanjaro"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,22,12,0.58) 0%, rgba(44,59,31,0.9) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#F2D49B] mb-3">
            Speak With Our Nairobi Specialists
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-serif)', textShadow: '0 3px 16px rgba(0,0,0,0.4)' }}
          >
            Contact Us
          </h1>
          <p className="text-base sm:text-xl text-white/90 max-w-2xl mx-auto">
            Have questions about Kenya safari dates, Maasai Mara migration timing, private 4x4
            Land Cruisers, or JKIA airport pickups? Reach our team directly—we respond within 24
            hours.
          </p>
        </div>
      </section>

      {/* Quick Assurance Strip */}
      <section className="px-4 sm:px-6 py-10 bg-white border-b border-black/8">
        <div data-aos="fade-up" className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#2C3B1F]/10 text-[#2C3B1F] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#2C3B1F]" style={{ fontFamily: 'var(--font-heading)' }}>
                24-Hour Itinerary Turnaround
              </h2>
              <p className="text-xs sm:text-sm text-[#6B4E2A] mt-0.5">
                Receive a detailed, transparent quote tailored to your dates and group size.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#2C3B1F]/10 text-[#2C3B1F] flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#2C3B1F]" style={{ fontFamily: 'var(--font-heading)' }}>
                Direct Local Concierge
              </h2>
              <p className="text-xs sm:text-sm text-[#6B4E2A] mt-0.5">
                Speak directly with our safari planners in Nairobi—no middlemen or call centers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#2C3B1F]/10 text-[#2C3B1F] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#2C3B1F]" style={{ fontFamily: 'var(--font-heading)' }}>
                Flexible Private Planning
              </h2>
              <p className="text-xs sm:text-sm text-[#6B4E2A] mt-0.5">
                Every route, lodge tier, and flight connection can be customized around you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Office Details */}
      <ContactSection />

      {/* Office Location Highlight */}
      <section className="px-4 sm:px-6 py-12 bg-[#FAF7F2]">
        <div data-aos="fade-up" className="max-w-6xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-black/8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D2691E]/12 text-[#D2691E] flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#B85414] mb-1">
                Visit Our Office
              </div>
              <h2
                className="text-xl font-bold text-[#2C3B1F]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor
              </h2>
              <p className="text-sm text-[#6B4E2A] mt-1">
                Nairobi, Kenya · Open Mon – Fri 8:00 AM – 6:00 PM EAT, Sat 9:00 AM – 4:00 PM EAT
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Greenspot+Tower+Kamakis+Eastern+Bypass+Nairobi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#2C3B1F] hover:bg-[#3A4A2A] transition-colors whitespace-nowrap shrink-0"
          >
            Open in Google Maps
          </a>
        </div>
      </section>
    </div>
  );
}
