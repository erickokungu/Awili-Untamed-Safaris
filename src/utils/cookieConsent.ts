export type CookieConsentStatus = 'unset' | 'accepted' | 'essential';

const CONSENT_KEY = 'awili_cookie_consent_v1';
const CONSENT_EVENT = 'awili:cookie-consent-change';
const OPEN_BANNER_EVENT = 'awili:open-cookie-settings';

export function getCookieConsent(): CookieConsentStatus {
  if (typeof window === 'undefined') return 'unset';
  try {
    const val = window.localStorage.getItem(CONSENT_KEY);
    if (val === 'accepted' || val === 'essential') return val;
    return 'unset';
  } catch {
    return 'unset';
  }
}

export function hasAnalyticsConsent(): boolean {
  return getCookieConsent() === 'accepted';
}

export function setCookieConsent(status: 'accepted' | 'essential'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, status);
    if (status === 'essential') {
      // Remove anonymous visitor ID if user revokes analytics consent
      window.localStorage.removeItem('awili_visitor_id_v1');
    }
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: status }));
}

export function onCookieConsentChange(
  listener: (status: CookieConsentStatus) => void
): () => void {
  const handler = (e: Event) => {
    const custom = e as CustomEvent<CookieConsentStatus>;
    listener(custom.detail ?? getCookieConsent());
  };
  window.addEventListener(CONSENT_EVENT, handler);
  return () => window.removeEventListener(CONSENT_EVENT, handler);
}

export function openCookieSettingsModal(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(OPEN_BANNER_EVENT));
}

export function onOpenCookieSettings(listener: () => void): () => void {
  window.addEventListener(OPEN_BANNER_EVENT, listener);
  return () => window.removeEventListener(OPEN_BANNER_EVENT, listener);
}
