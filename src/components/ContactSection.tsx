import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SOCIAL_HANDLES, SocialPlatformIcon, WhatsAppIcon } from './SocialIcons';

export function ContactSection() {
  const { submitLead, settings, trackEvent } = useSiteData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDates, setTravelDates] = useState('');
  const [groupSize, setGroupSize] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState<'idle' | 'direct' | 'whatsapp'>('idle');
  const [submitted, setSubmitted] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const submitInquiry = async (channel: 'direct' | 'whatsapp') => {
    setErrorMsg('');
    setSubmitted(false);
    setSubmittedMessage('');

    const missing: string[] = [];
    if (!name.trim()) missing.push('Full Name');
    if (!email.trim()) missing.push('Email Address');
    if (!phone.trim()) missing.push('Phone / WhatsApp');
    if (!travelDates.trim()) missing.push('Preferred Travel Dates');
    if (!groupSize) missing.push('Group Size');
    if (!interest) missing.push('Safari Interest');

    if (missing.length > 0) {
      setErrorMsg(`Please complete all required fields: ${missing.join(', ')}.`);
      return;
    }

    const guestEmail = email.trim();
    const whatsappText = [
      'Hi Awili Untamed Safaris, I would like to submit a safari inquiry:',
      `Full Name: ${name.trim()}`,
      `Email: ${guestEmail}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      `Preferred Travel Dates: ${travelDates.trim()}`,
      `Group Size: ${groupSize}`,
      `Safari Interest: ${interest}`,
      message.trim() ? `Dream Safari Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitting(channel);
    const parsedGuests = parseInt(groupSize, 10);
    const result = await submitLead({
      type: 'inquiry',
      fullName: name.trim(),
      email: guestEmail,
      phone: phone.trim(),
      packageTitle: interest,
      arrivalDate: travelDates.trim(),
      adults: Number.isNaN(parsedGuests) ? 2 : parsedGuests,
      children: 0,
      notes: message.trim() || undefined,
    });
    setSubmitting('idle');

    if (channel === 'direct' && !result.ok) {
      setErrorMsg(
        result.error || 'We could not send your inquiry right now. Please try again or use WhatsApp.'
      );
      return;
    }

    trackEvent({
      type: 'inquiry_submit',
      path: '/contact',
      pageName: channel === 'whatsapp' ? 'Contact Inquiry (WhatsApp)' : 'Contact Inquiry (Direct)',
      packageTitle: interest,
    });

    if (channel === 'whatsapp') {
      const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setSubmittedMessage(
        result.emailStatus?.guestSent
          ? `Asante! Your inquiry has been sent (confirmation emailed to ${guestEmail}) and WhatsApp has opened for instant chat.`
          : 'Asante! Your inquiry has been saved and WhatsApp has opened with your safari details.'
      );
    } else {
      setSubmittedMessage(
        result.emailStatus?.guestSent
          ? `Asante! Your safari inquiry has been received and a confirmation email has been sent to ${guestEmail}. Our Nairobi team will reply within 24 hours.`
          : 'Asante! Your safari inquiry has been received by our Nairobi team. We will reply within 24 hours.'
      );
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setTravelDates('');
    setGroupSize('');
    setInterest('');
    setMessage('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitInquiry('direct');
  };

  return (
    <section id="contact" className="px-4 sm:px-6 py-16 md:py-24 bg-[#2C3B1F] text-white">
      <div className="max-w-6xl mx-auto">
        <div data-aos="fade-up" className="text-center mb-14 max-w-2xl mx-auto">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37] mb-3">
            Get In Touch
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
          >
            Ready for Your Safari Adventure?
          </h2>
          <p className="text-[#F0E6D2]/85 text-base sm:text-lg">
            Tell us your dream trip and we&apos;ll craft a personalized Kenya safari itinerary
            within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Info & Office Card */}
          <div data-aos="fade-right" className="space-y-7">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#F0E6D2]" style={{ fontFamily: 'var(--font-heading)' }}>
                  Phone &amp; WhatsApp
                </h3>
                <a
                  href="tel:+254722792069"
                  className="text-white/80 hover:text-[#D4AF37] transition-colors text-base tabular-nums"
                >
                  +254 722 792 069
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#F0E6D2]" style={{ fontFamily: 'var(--font-heading)' }}>
                  Email
                </h3>
                <a
                  href="mailto:awiliuntamedsafaris@gmail.com"
                  className="text-white/80 hover:text-[#D4AF37] transition-colors text-base break-all"
                >
                  awiliuntamedsafaris@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#F0E6D2]" style={{ fontFamily: 'var(--font-heading)' }}>
                  Our Office
                </h3>
                <p className="text-white/80 text-base leading-relaxed">
                  Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 flex items-center justify-center shrink-0 text-[#D4AF37]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#F0E6D2]" style={{ fontFamily: 'var(--font-heading)' }}>
                  Office Hours (EAT)
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Mon – Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 4:00 PM · Sun: By Appointment
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/15">
              <h3
                className="text-sm font-bold uppercase tracking-[0.18em] text-[#F2D49B] mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Follow &amp; Connect With Us
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SOCIAL_HANDLES.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-white text-[#2C3B1F] shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${item.badgeClass}`}
                      >
                        <SocialPlatformIcon id={item.id} className="w-5 h-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] uppercase tracking-wider font-bold text-[#6B4E2A] leading-none mb-1">
                          {item.name}
                        </span>
                        <span className="block text-sm font-bold text-[#2C3B1F] truncate">
                          {item.handle}
                        </span>
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#6B4E2A] group-hover:text-[#B85414] shrink-0 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Streamlined WhatsApp Inquiry Form */}
          <form
            data-aos="fade-left"
            onSubmit={handleSubmit}
            noValidate
            className="bg-white/7 backdrop-blur-sm border border-[#D4AF37]/25 rounded-3xl p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.22)] space-y-5"
          >
            <div className="pb-3 border-b border-white/10">
              <h3
                className="text-lg sm:text-xl font-bold text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Plan Your Custom Safari
              </h3>
              <p className="text-xs text-[#F0E6D2]/75 mt-1">
                Fill in your trip details below to send your inquiry directly or chat with our Nairobi team on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Full Name <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/55 text-sm focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Phone / WhatsApp <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+254 700 000 000"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/55 text-sm focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                Email Address (for instant confirmation) <span className="text-[#D4AF37]">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/55 text-sm focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-dates" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Preferred Travel Dates <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  id="contact-dates"
                  type="text"
                  required
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  placeholder="e.g. July 2027"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/55 text-sm focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-group" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Group Size <span className="text-[#D4AF37]">*</span>
                </label>
                <select
                  id="contact-group"
                  required
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
                >
                  <option value="" className="text-[#2C3B1F]">Select group size</option>
                  <option value="1-2 people" className="text-[#2C3B1F]">1–2 travelers</option>
                  <option value="3-4 people" className="text-[#2C3B1F]">3–4 travelers</option>
                  <option value="5-8 people" className="text-[#2C3B1F]">5–8 travelers</option>
                  <option value="9+ people" className="text-[#2C3B1F]">9+ travelers</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-interest" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                Safari Interest <span className="text-[#D4AF37]">*</span>
              </label>
              <select
                id="contact-interest"
                required
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
              >
                <option value="" className="text-[#2C3B1F]">Select experience type</option>
                <option value="Maasai Mara Safari" className="text-[#2C3B1F]">Maasai Mara &amp; Great Migration</option>
                <option value="Nairobi National Park" className="text-[#2C3B1F]">Nairobi National Park Day Safari</option>
                <option value="Amboseli & Tsavo" className="text-[#2C3B1F]">Amboseli &amp; Tsavo Elephants</option>
                <option value="Kenya Classic Circuit" className="text-[#2C3B1F]">Maasai Mara, Naivasha &amp; Amboseli Circuit</option>
                <option value="Kenya Honeymoon Safari" className="text-[#2C3B1F]">Kenya Honeymoon &amp; Luxury Camps</option>
                <option value="Safari & Diani Beach" className="text-[#2C3B1F]">Kenya Bush &amp; Diani Beach Combo</option>
                <option value="Samburu & Rift Valley" className="text-[#2C3B1F]">Samburu &amp; Lake Nakuru Wildlife</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                Tell Us About Your Dream Safari{' '}
                <span className="text-white/60 font-normal">(Optional)</span>
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share parks, lodge preferences, or special occasions..."
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/55 text-sm resize-none focus:outline-none focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/40 transition-all"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/50 text-red-100 text-sm text-center">
                {errorMsg}
              </div>
            )}

            {submitted && (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-100 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                <span>{submittedMessage}</span>
              </div>
            )}

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={submitting !== 'idle'}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#D2691E] to-[#B85414] hover:from-[#B85414] hover:to-[#9A430D] disabled:opacity-60 shadow-[0_6px_22px_rgba(210,105,30,0.32)] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting === 'direct' ? 'Sending...' : 'Send Inquiry'}</span>
              </button>
              <button
                type="button"
                disabled={submitting !== 'idle'}
                onClick={() => void submitInquiry('whatsapp')}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base text-white bg-[#15803D] hover:bg-[#166534] disabled:opacity-60 shadow-[0_6px_22px_rgba(21,128,61,0.35)] transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>{submitting === 'whatsapp' ? 'Opening...' : 'Send via WhatsApp'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
