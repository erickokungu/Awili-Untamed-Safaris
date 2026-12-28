import { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CookieConsentStatus,
  getCookieConsent,
  onCookieConsentChange,
  onOpenCookieSettings,
  setCookieConsent,
} from '../utils/cookieConsent';

interface CookieConsentBannerProps {
  onOpenPrivacy: () => void;
  onConsentAccepted?: () => void;
}

export function CookieConsentBanner({
  onOpenPrivacy,
  onConsentAccepted,
}: CookieConsentBannerProps) {
  const [status, setStatus] = useState<CookieConsentStatus>(() => getCookieConsent());
  const [forceOpen, setForceOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const unsubConsent = onCookieConsentChange((next) => {
      setStatus(next);
    });
    const unsubOpen = onOpenCookieSettings(() => {
      setAnalyticsEnabled(getCookieConsent() !== 'essential');
      setShowDetails(true);
      setForceOpen(true);
    });
    return () => {
      unsubConsent();
      unsubOpen();
    };
  }, []);

  const visible = status === 'unset' || forceOpen;
  if (!visible) return null;

  const handleAcceptAll = () => {
    setCookieConsent('accepted');
    setForceOpen(false);
    setShowDetails(false);
    onConsentAccepted?.();
  };

  const handleEssentialOnly = () => {
    setCookieConsent('essential');
    setForceOpen(false);
    setShowDetails(false);
  };

  const handleSavePreferences = () => {
    if (analyticsEnabled) {
      handleAcceptAll();
    } else {
      handleEssentialOnly();
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie Consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-lg z-50"
    >
      <div className="bg-[#182016] text-[#FAF7F2] rounded-3xl p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] border border-[#D4AF37]/35 backdrop-blur-md">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white leading-tight">
                We Value Your Privacy
              </h2>
              <p className="text-[11px] text-[#D9BA7B] font-semibold">
                Awili Untamed Safaris · Kenya
              </p>
            </div>
          </div>

          {status !== 'unset' && (
            <button
              type="button"
              onClick={() => setForceOpen(false)}
              aria-label="Close cookie preferences"
              className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed mt-3">
          We use essential cookies for currency display and safari booking preferences, plus
          optional analytics cookies to understand which Kenya safari packages and travel guides
          help our guests most.{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[#F2D49B] underline hover:text-white cursor-pointer"
          >
            Privacy Policy
          </button>
        </p>

        {showDetails && (
          <div className="mt-4 space-y-2.5 p-3.5 rounded-2xl bg-white/6 border border-white/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Essential Cookies</span>
                </div>
                <p className="text-[11px] text-white/70">
                  Required for navigation, currency selection, and booking forms.
                </p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/12 text-[#F2D49B] shrink-0">
                Always On
              </span>
            </div>

            <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-white">Analytics &amp; Traffic Insights</div>
                <p className="text-[11px] text-white/70">
                  Helps us see traffic sources, popular packages, and booking trends. No ad resale.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-10 h-5.5 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:bg-[#D2691E] after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4.5" />
              </label>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 min-w-[130px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#D2691E] to-[#B85414] hover:from-[#B85414] hover:to-[#9A430D] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            Accept All
          </button>

          <button
            type="button"
            onClick={handleEssentialOnly}
            className="flex-1 min-w-[120px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 text-white text-xs font-bold border border-white/15 transition-colors cursor-pointer"
          >
            Essential Only
          </button>

          {showDetails ? (
            <button
              type="button"
              onClick={handleSavePreferences}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#c5a02e] text-[#182016] text-xs font-extrabold transition-colors cursor-pointer"
            >
              Save Choices
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowDetails(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-white/75 hover:text-[#F2D49B] text-xs font-semibold transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
