import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type ActivePage =
  | 'home'
  | 'packages'
  | 'package-details'
  | 'about'
  | 'journal'
  | 'contact'
  | 'privacy'
  | 'terms';
export type CountryFilter = 'all' | 'kenya' | 'tanzania' | 'uganda' | 'rwanda';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, country?: CountryFilter, hash?: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const SAFARI_DESTINATIONS: { country: CountryFilter; label: string; region: string }[] = [
  { country: 'kenya', label: 'Kenya Safaris', region: 'Maasai Mara · Amboseli' },
  { country: 'tanzania', label: 'Tanzania Safaris', region: 'Serengeti · Ngorongoro' },
  { country: 'uganda', label: 'Uganda Safaris', region: 'Bwindi Gorillas · Nile' },
  { country: 'rwanda', label: 'Rwanda Safaris', region: 'Volcanoes · Akagera' },
];

export function Navbar({ activePage, onNavigate, cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [safarisDropdownOpen, setSafarisDropdownOpen] = useState(false);
  const [mobileSafarisOpen, setMobileSafarisOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (mobileOpen) {
      setMobileSafarisOpen(true);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSafarisDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSafarisDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    page: ActivePage,
    country?: CountryFilter,
    hash?: string,
    e?: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
    }
    setMobileOpen(false);
    setSafarisDropdownOpen(false);
    onNavigate(page, country, hash);
  };

  const isOverHero = activePage === 'home' && !scrolled && !mobileOpen;

  const navLinkClass = (isActive: boolean) =>
    `relative px-3.5 py-2.5 text-[15px] font-semibold rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
      isOverHero
        ? isActive
          ? 'text-[#F2D49B] bg-white/15 backdrop-blur-xs'
          : 'text-white/95 hover:text-[#F2D49B] hover:bg-white/12'
        : isActive
          ? 'text-[#D2691E] bg-[#D2691E]/12'
          : 'text-[#2C3B1F] hover:text-[#D2691E] hover:bg-[#D2691E]/8'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isOverHero
            ? 'bg-gradient-to-b from-black/60 via-black/25 to-transparent border-b border-transparent shadow-none'
            : 'bg-white/96 backdrop-blur-md border-b border-black/8 shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
        }`}
      >
      <div
        className={`max-w-7xl mx-auto px-3.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-6 transition-all duration-300 ${
          isOverHero ? 'h-[76px] sm:h-[82px]' : 'h-[70px]'
        }`}
      >
        {/* Zone 1: Brand Mark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('home', undefined, undefined, e)}
          className="flex items-center gap-2.5 sm:gap-3.5 text-left group whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded-lg"
          aria-label="Awili Untamed Safaris home"
        >
          <BrandMark
            className={`transition-all duration-300 group-hover:scale-105 shrink-0 ${
              isOverHero
                ? 'w-10 h-10 sm:w-14 sm:h-14 shadow-[0_4px_18px_rgba(0,0,0,0.45)] ring-2 ring-[#D4AF37]/60'
                : 'w-10 h-10 sm:w-11 sm:h-11'
            }`}
          />
          <span
            className={`font-semibold tracking-[-0.02em] leading-none transition-colors whitespace-nowrap shrink-0 ${
              isOverHero
                ? 'text-[19px] min-[390px]:text-2xl sm:text-[27px] text-white group-hover:text-[#F2D49B] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]'
                : 'text-[18px] min-[390px]:text-xl sm:text-2xl text-[#2C3B1F] group-hover:text-[#D2691E]'
            }`}
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Awili{' '}
            <em
              className={`italic font-medium ${
                isOverHero ? 'text-[#F1D39A]' : 'text-[#D2691E]'
              }`}
            >
              Untamed
            </em>{' '}
            Safaris
          </span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick('home', undefined, undefined, e)}
                className={navLinkClass(activePage === 'home')}
              >
                Home
              </a>
            </li>

            <li
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setSafarisDropdownOpen(true)}
              onMouseLeave={() => setSafarisDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSafarisDropdownOpen((prev) => !prev)}
                aria-expanded={safarisDropdownOpen}
                aria-haspopup="menu"
                className={`${navLinkClass(false)} inline-flex items-center gap-1`}
              >
                <span>Safaris</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    safarisDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {safarisDropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div
                    role="menu"
                    aria-label="Safari Destinations"
                    className="bg-white rounded-2xl shadow-[0_16px_44px_rgba(24,32,22,0.18)] border border-black/8 py-2 overflow-hidden"
                  >
                    {SAFARI_DESTINATIONS.map((dest) => (
                      <a
                        key={dest.country}
                        href={`/packages/${dest.country}`}
                        role="menuitem"
                        onClick={(e) => handleLinkClick('packages', dest.country, undefined, e)}
                        className="w-full text-left px-4 py-2.5 hover:bg-[#FAF7F2] transition-colors cursor-pointer block"
                      >
                        <span className="block text-sm font-bold text-[#2C3B1F] hover:text-[#D2691E]">
                          {dest.label}
                        </span>
                        <span className="block text-xs text-[#6B4E2A]">{dest.region}</span>
                      </a>
                    ))}
                    <div className="my-1.5 border-t border-black/8" />
                    <a
                      href="/#safaris"
                      role="menuitem"
                      onClick={(e) => handleLinkClick('home', undefined, '#safaris', e)}
                      className="block w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9A430D] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      Featured Safaris
                    </a>
                  </div>
                </div>
              )}
            </li>

            <li>
              <a
                href="/packages"
                onClick={(e) => handleLinkClick('packages', 'all', undefined, e)}
                className={navLinkClass(activePage === 'packages')}
              >
                All Packages
              </a>
            </li>

            <li>
              <a
                href="/about"
                onClick={(e) => handleLinkClick('about', undefined, undefined, e)}
                className={navLinkClass(activePage === 'about')}
              >
                About
              </a>
            </li>

            <li>
              <a
                href="/journal"
                onClick={(e) => handleLinkClick('journal', undefined, undefined, e)}
                className={navLinkClass(activePage === 'journal')}
              >
                Journal
              </a>
            </li>

            <li>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick('contact', undefined, undefined, e)}
                className={navLinkClass(activePage === 'contact')}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Zone 3: Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-xl transition-colors cursor-pointer shrink-0 ${
              isOverHero
                ? 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-xs'
                : 'bg-[#D2691E]/10 text-[#2C3B1F] hover:bg-[#D2691E]/20'
            }`}
            aria-label={`Open safari trip planner (${cartCount} packages)`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#D2691E] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="/contact"
            onClick={(e) => handleLinkClick('contact', undefined, undefined, e)}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] shadow-[0_4px_15px_rgba(184,84,20,0.28)] hover:shadow-[0_6px_20px_rgba(184,84,20,0.38)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get Quote
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl transition-colors cursor-pointer ${
              isOverHero
                ? 'text-white hover:bg-white/15'
                : 'text-[#2C3B1F] hover:bg-black/5'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Left Slide-Out Drawer (100vh x 75% width) */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`lg:hidden fixed inset-0 z-[60] transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop overlay covering the full viewport */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

        {/* Slide-in Drawer Panel from Left */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          onClick={(e) => e.stopPropagation()}
          className={`relative h-[100vh] w-[75%] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-black/8 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <BrandMark className="w-9 h-9 shrink-0" />
              <span
                className="text-lg font-semibold text-[#2C3B1F] leading-none"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Awili <em className="italic font-medium text-[#D2691E]">Untamed</em>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-[#2C3B1F] hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Navigation Links */}
          <nav
            aria-label="Mobile Primary Navigation"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-1"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`block w-full text-left px-4 py-3 rounded-xl font-semibold text-[15px] transition-colors cursor-pointer ${
                activePage === 'home'
                  ? 'text-[#D2691E] bg-[#D2691E]/10'
                  : 'text-[#2C3B1F] hover:bg-[#FAF7F2]'
              }`}
            >
              Home
            </button>

            <div>
              <button
                type="button"
                onClick={() => setMobileSafarisOpen((prev) => !prev)}
                aria-expanded={mobileSafarisOpen}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-[15px] text-[#2C3B1F] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                <span>Safaris by Country</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B4E2A] transition-transform duration-200 ${
                    mobileSafarisOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileSafarisOpen && (
                <div className="pl-5 pr-2 py-1 space-y-1">
                  {SAFARI_DESTINATIONS.map((dest) => (
                    <button
                      key={dest.country}
                      type="button"
                      onClick={() => handleLinkClick('packages', dest.country)}
                      className="block w-full text-left px-3.5 py-2.5 rounded-xl text-[14px] font-medium text-[#6B4E2A] hover:bg-[#FAF7F2] hover:text-[#2C3B1F] transition-colors cursor-pointer"
                    >
                      {dest.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleLinkClick('home', undefined, '#safaris')}
                    className="block w-full text-left px-3.5 py-2.5 rounded-xl text-[14px] font-semibold text-[#D2691E] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    Featured Safaris
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('packages', 'all')}
              className={`block w-full text-left px-4 py-3 rounded-xl font-semibold text-[15px] transition-colors cursor-pointer ${
                activePage === 'packages' || activePage === 'package-details'
                  ? 'text-[#D2691E] bg-[#D2691E]/10'
                  : 'text-[#2C3B1F] hover:bg-[#FAF7F2]'
              }`}
            >
              All Packages
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`block w-full text-left px-4 py-3 rounded-xl font-semibold text-[15px] transition-colors cursor-pointer ${
                activePage === 'about'
                  ? 'text-[#D2691E] bg-[#D2691E]/10'
                  : 'text-[#2C3B1F] hover:bg-[#FAF7F2]'
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('journal')}
              className={`block w-full text-left px-4 py-3 rounded-xl font-semibold text-[15px] transition-colors cursor-pointer ${
                activePage === 'journal'
                  ? 'text-[#D2691E] bg-[#D2691E]/10'
                  : 'text-[#2C3B1F] hover:bg-[#FAF7F2]'
              }`}
            >
              Journal
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className={`block w-full text-left px-4 py-3 rounded-xl font-semibold text-[15px] transition-colors cursor-pointer ${
                activePage === 'contact'
                  ? 'text-[#D2691E] bg-[#D2691E]/10'
                  : 'text-[#2C3B1F] hover:bg-[#FAF7F2]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Pinned Bottom CTA */}
          <div className="p-4 border-t border-black/8 shrink-0 bg-[#FAF7F2]">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#D2691E] to-[#D4AF37] shadow-sm active:scale-[0.99] transition-all cursor-pointer"
            >
              Get Quote
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

