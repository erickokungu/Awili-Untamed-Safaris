import { hasAnalyticsConsent } from './cookieConsent';

export type AnalyticsEventType =
  | 'page_view'
  | 'package_view'
  | 'booking_start'
  | 'booking_package_select'
  | 'booking_submit'
  | 'inquiry_submit'
  | 'whatsapp_click';

export type DeviceCategory = 'Mobile' | 'Tablet' | 'Desktop';

export interface AnalyticsEvent {
  id: string;
  type: AnalyticsEventType;
  timestamp: string;
  visitorId: string;
  sessionId: string;
  path: string;
  pageName: string;
  source: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  device: DeviceCategory;
  timezone: string;
  country?: string;
  city?: string;
  packageId?: string;
  packageTitle?: string;
  region?: string;
  estimatedTotalUsd?: number;
  label?: string;
}

const VISITOR_ID_KEY = 'awili_visitor_id_v1';
const SESSION_ID_KEY = 'awili_session_id_v1';
const TRAFFIC_ATTR_KEY = 'awili_session_traffic_v1';

interface TrafficAttribution {
  source: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const created = `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
    window.localStorage.setItem(VISITOR_ID_KEY, created);
    return created;
  } catch {
    return `vis_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_ID_KEY);
    if (existing) return existing;
    const created = `ses_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    window.sessionStorage.setItem(SESSION_ID_KEY, created);
    return created;
  } catch {
    return `ses_${Math.random().toString(36).slice(2, 10)}`;
  }
}

function classifySource(utmSource?: string, referrerUrl?: string): string {
  if (utmSource) {
    const u = utmSource.toLowerCase();
    if (u.includes('google')) return 'Google';
    if (u.includes('insta') || u === 'ig') return 'Instagram';
    if (u.includes('face') || u === 'fb') return 'Facebook';
    if (u.includes('tiktok')) return 'TikTok';
    if (u.includes('whatsapp') || u === 'wa') return 'WhatsApp';
    if (u.includes('tripadvisor')) return 'TripAdvisor';
    if (u.includes('youtube') || u === 'yt') return 'YouTube';
    if (u.includes('email') || u.includes('newsletter')) return 'Email';
    return utmSource.charAt(0).toUpperCase() + utmSource.slice(1);
  }

  if (referrerUrl) {
    try {
      const host = new URL(referrerUrl).hostname.toLowerCase().replace(/^www\./, '');
      if (!host || host === window.location.hostname.toLowerCase().replace(/^www\./, '')) {
        return 'Direct';
      }
      if (host.includes('google.')) return 'Google';
      if (host.includes('bing.')) return 'Bing';
      if (host.includes('instagram.')) return 'Instagram';
      if (host.includes('facebook.') || host.includes('fb.')) return 'Facebook';
      if (host.includes('tiktok.')) return 'TikTok';
      if (host.includes('whatsapp.') || host.includes('wa.me')) return 'WhatsApp';
      if (host.includes('tripadvisor.')) return 'TripAdvisor';
      if (host.includes('youtube.') || host.includes('youtu.be')) return 'YouTube';
      if (host.includes('t.co') || host.includes('twitter.') || host.includes('x.com')) return 'X / Twitter';
      if (host.includes('linkedin.')) return 'LinkedIn';
      return host;
    } catch {
      return 'Direct';
    }
  }

  return 'Direct';
}

function getSessionTrafficAttribution(): TrafficAttribution {
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source')?.trim() || undefined;
    const utmMedium = params.get('utm_medium')?.trim() || undefined;
    const utmCampaign = params.get('utm_campaign')?.trim() || undefined;

    if (utmSource) {
      const attr: TrafficAttribution = {
        source: classifySource(utmSource, document.referrer || undefined),
        referrer: document.referrer || undefined,
        utmSource,
        utmMedium,
        utmCampaign,
      };
      window.sessionStorage.setItem(TRAFFIC_ATTR_KEY, JSON.stringify(attr));
      return attr;
    }

    const cached = window.sessionStorage.getItem(TRAFFIC_ATTR_KEY);
    if (cached) {
      return JSON.parse(cached) as TrafficAttribution;
    }

    const ref = document.referrer || undefined;
    const attr: TrafficAttribution = {
      source: classifySource(undefined, ref),
      referrer: ref,
    };
    window.sessionStorage.setItem(TRAFFIC_ATTR_KEY, JSON.stringify(attr));
    return attr;
  } catch {
    return { source: 'Direct' };
  }
}

function detectDevice(): DeviceCategory {
  if (typeof window === 'undefined') return 'Desktop';
  const w = window.innerWidth;
  if (w < 768) return 'Mobile';
  if (w < 1024) return 'Tablet';
  return 'Desktop';
}

function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
  } catch {
    return 'Unknown';
  }
}

export interface TrackEventInput {
  type: AnalyticsEventType;
  path?: string;
  pageName: string;
  packageId?: string;
  packageTitle?: string;
  region?: string;
  estimatedTotalUsd?: number;
  label?: string;
}

/**
 * Builds a consented AnalyticsEvent. Returns null if the visitor has NOT
 * accepted analytics cookies.
 */
export function buildConsentedAnalyticsEvent(input: TrackEventInput): AnalyticsEvent | null {
  if (typeof window === 'undefined') return null;
  if (!hasAnalyticsConsent()) return null;

  const attr = getSessionTrafficAttribution();

  return {
    id: `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    type: input.type,
    timestamp: new Date().toISOString(),
    visitorId: getOrCreateVisitorId(),
    sessionId: getOrCreateSessionId(),
    path: input.path || window.location.pathname || '/',
    pageName: input.pageName,
    source: attr.source,
    referrer: attr.referrer,
    utmSource: attr.utmSource,
    utmMedium: attr.utmMedium,
    utmCampaign: attr.utmCampaign,
    device: detectDevice(),
    timezone: detectTimezone(),
    packageId: input.packageId,
    packageTitle: input.packageTitle,
    region: input.region,
    estimatedTotalUsd: input.estimatedTotalUsd,
    label: input.label,
  };
}
