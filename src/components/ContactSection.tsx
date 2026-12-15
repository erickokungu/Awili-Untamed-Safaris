import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SOCIAL_HANDLES, SocialPlatformIcon, WhatsAppIcon } from './SocialIcons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [travelDates, setTravelDates] = useState('');
  const [groupSize, setGroupSize] = useState('');
  const [interest, setInterest] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitted(false);

    const missing: string[] = [];
    if (!name.trim()) missing.push('Full Name');
    if (!email.trim()) missing.push('Email Address');
    if (!phone.trim()) missing.push('Phone / WhatsApp');
    if (!travelDates.trim()) missing.push('Preferred Travel Dates');
    if (!groupSize) missing.push('Group Size');
    if (!interest) missing.push('Safari Interest');
    if (!message.trim()) missing.push('Safari Details');

    if (missing.length > 0) {
      setErrorMsg(`Please complete all required fields: ${missing.join(', ')}.`);
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const whatsappText = [
      'Hi Awili Untamed Safaris, I would like to submit a safari inquiry:',
      `Full Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone / WhatsApp: ${phone.trim()}`,
      subject.trim() ? `Subject: ${subject.trim()}` : null,
      `Preferred Travel Dates: ${travelDates.trim()}`,
      `Group Size: ${groupSize}`,
      `Safari Interest: ${interest}`,
      `Safari Details: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/254722792069?text=${encodeURIComponent(whatsappText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setTravelDates('');
    setGroupSize('');
    setInterest('');
    setMessage('');
  };

  return (
    <section id="contact" className="px-4 sm:px-6 py-16 md:py-24 bg-[#2C3B1F] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <div className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37] mb-3">
            Get In Touch
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
          >
            Ready for Your Safari Adventure?
          </h2>
          <p className="text-[#F0E6D2]/80 text-base sm:text-lg mb-7">
            Tell us your dream trip and we&apos;ll craft a personalized East African itinerary
            within 24 hours.
          </p>
          <a
            href="https://wa.me/254722792069?text=Hi%20Awili%20Untamed%20Safaris%2C%20I%27d%20love%20to%20plan%20an%20East%20Africa%20safari."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-[#15803D] hover:bg-[#166534] shadow-[0_6px_22px_rgba(21,128,61,0.35)] transition-all"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left Column: Contact Info & Office Card */}
          <div className="space-y-7">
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
                  href="mailto:info@awiliuntamedsafaris.com"
                  className="text-white/80 hover:text-[#D4AF37] transition-colors text-base break-all"
                >
                  info@awiliuntamedsafaris.com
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

          {/* Right Column: Validated Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white/6 backdrop-blur-sm border border-white/12 rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Subject <span className="text-white/60 font-normal">(Optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Custom safari inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-dates" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Preferred Travel Dates *
                </label>
                <input
                  id="contact-dates"
                  type="text"
                  required
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  placeholder="e.g. July 2027"
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
                />
              </div>
              <div>
                <label htmlFor="contact-group" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                  Group Size *
                </label>
                <select
                  id="contact-group"
                  required
                  value={groupSize}
                  onChange={(e) => setGroupSize(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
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
                Safari Interest *
              </label>
              <select
                id="contact-interest"
                required
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
              >
                <option value="" className="text-[#2C3B1F]">Select experience type</option>
                <option value="Big Five Safaris" className="text-[#2C3B1F]">Big Five Wildlife Safaris</option>
                <option value="Sunrise Skyflight Safaris" className="text-[#2C3B1F]">Sunrise Skyflight Safaris</option>
                <option value="Great Migration" className="text-[#2C3B1F]">Great Migration Tours</option>
                <option value="Gorilla Trekking" className="text-[#2C3B1F]">Gorilla Trekking (Uganda / Rwanda)</option>
                <option value="Luxury Safaris" className="text-[#2C3B1F]">Luxury Tented Camps</option>
                <option value="Safari & Beach" className="text-[#2C3B1F]">Bush &amp; Diani Beach Combo</option>
                <option value="Multi-Country" className="text-[#2C3B1F]">Multi-Country East Africa</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#F0E6D2] mb-1.5">
                Tell Us About Your Dream Safari *
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share parks, lodge preferences, or special occasions..."
                className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-white/60 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/60"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-400/50 text-red-100 text-sm text-center">
                {errorMsg}
              </div>
            )}

            {submitted && (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-100 text-sm flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                <span>
                  Asante! WhatsApp has opened with your safari inquiry details. Send the message
                  there and our Nairobi specialists will reply shortly.
                </span>
              </div>
            )}

            <div className="pt-1">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-bold text-base text-white bg-[#15803D] hover:bg-[#166534] shadow-[0_6px_22px_rgba(21,128,61,0.35)] transition-all cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Safari Inquiry via WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
