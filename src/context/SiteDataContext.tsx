import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { GOOGLE_REVIEWS, GoogleReview } from '../data/googleReviews';
import {
  HERO_SLIDES,
  HeroSlide,
  JOURNAL_ARTICLES,
  JournalArticle,
  SAFARI_PACKAGES,
  SafariPackage,
} from '../data/safaris';
import {
  AnalyticsEvent,
  buildConsentedAnalyticsEvent,
  TrackEventInput,
} from '../utils/analytics';

export type LeadStatus = 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';
export type LeadType = 'booking' | 'inquiry';
export type StorageMode = 'local-file' | 'cloud-redis' | 'unconfigured' | 'browser-only';

export interface SafariLead {
  id: string;
  type: LeadType;
  status: LeadStatus;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  countryOfResidence?: string;
  packageId?: string;
  packageTitle: string;
  arrivalDate: string;
  flexibleDates?: boolean;
  adults: number;
  children: number;
  vehicle?: string;
  lodgeTier?: string;
  estimatedTotalUsd?: number;
  notes?: string;
  adminNotes?: string;
  lastInvoiceNumber?: string;
  lastInvoiceSentAt?: string;
  lastItinerarySentAt?: string;
}

export interface SiteSettings {
  businessName: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  officeAddress: string;
  businessHours: string;
  kesRateFromUsd: number;
  eurRateFromUsd: number;
  adminEmail: string;
  paymentInstructions?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  businessName: 'Awili Untamed Safaris',
  phoneDisplay: '+254 722 792 069',
  whatsappNumber: '254722792069',
  email: 'awiliuntamedsafaris@gmail.com',
  officeAddress: 'Greenspot Tower, Kamakis Eastern Bypass, 3rd Floor, Nairobi, Kenya',
  businessHours: 'Mon–Fri 8:00 AM – 6:00 PM EAT · Sat 9:00 AM – 4:00 PM EAT',
  kesRateFromUsd: 129,
  eurRateFromUsd: 0.92,
  adminEmail: 'awiliuntamedsafaris@gmail.com',
  paymentInstructions:
    'M-Pesa / Bank Transfer details will be confirmed upon reply.\nContact Nairobi Desk: +254 722 792 069 · awiliuntamedsafaris@gmail.com\n(Update your default Bank / M-Pesa Paybill details in Admin → Settings)',
};

interface PersistedSiteData {
  version: number;
  packages: SafariPackage[];
  heroSlides: HeroSlide[];
  articles: JournalArticle[];
  reviews: GoogleReview[];
  leads: SafariLead[];
  analyticsEvents: AnalyticsEvent[];
  settings: SiteSettings;
}

// v2 key ensures production-ready zero leads & zero fake analytics on fresh start
const STORAGE_KEY = 'awili_admin_site_data_v2';
const MAX_ANALYTICS_EVENTS = 5000;

function getFactoryDefaults(): PersistedSiteData {
  return {
    version: 2,
    packages: SAFARI_PACKAGES,
    heroSlides: HERO_SLIDES,
    articles: JOURNAL_ARTICLES,
    reviews: GOOGLE_REVIEWS,
    leads: [],
    analyticsEvents: [],
    settings: DEFAULT_SITE_SETTINGS,
  };
}

function mergeWithDefaults(parsed: Partial<PersistedSiteData> | null | undefined): PersistedSiteData {
  const defaults = getFactoryDefaults();
  if (!parsed || typeof parsed !== 'object') return defaults;
  return {
    version: 2,
    packages:
      Array.isArray(parsed.packages) && parsed.packages.length > 0
        ? parsed.packages
        : defaults.packages,
    heroSlides:
      Array.isArray(parsed.heroSlides) && parsed.heroSlides.length > 0
        ? parsed.heroSlides
        : defaults.heroSlides,
    articles:
      Array.isArray(parsed.articles) && parsed.articles.length > 0
        ? parsed.articles
        : defaults.articles,
    reviews:
      Array.isArray(parsed.reviews) && parsed.reviews.length > 0
        ? parsed.reviews
        : defaults.reviews,
    leads: Array.isArray(parsed.leads) ? parsed.leads : [],
    analyticsEvents: Array.isArray(parsed.analyticsEvents) ? parsed.analyticsEvents : [],
    settings: { ...DEFAULT_SITE_SETTINGS, ...(parsed.settings ?? {}) },
  };
}

function loadCachedData(): PersistedSiteData {
  if (typeof window === 'undefined') return getFactoryDefaults();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getFactoryDefaults();
    return mergeWithDefaults(JSON.parse(raw) as Partial<PersistedSiteData>);
  } catch {
    return getFactoryDefaults();
  }
}

export interface LeadSubmitResult {
  ok: boolean;
  lead: SafariLead;
  emailStatus?: {
    adminSent?: boolean;
    guestSent?: boolean;
    adminReason?: string;
    guestReason?: string;
  };
  error?: string;
}

interface SiteDataContextValue {
  packages: SafariPackage[];
  heroSlides: HeroSlide[];
  articles: JournalArticle[];
  reviews: GoogleReview[];
  leads: SafariLead[];
  analyticsEvents: AnalyticsEvent[];
  settings: SiteSettings;
  storageMode: StorageMode;
  resendConfigured: boolean;
  serverAuthenticated: boolean | null;
  isSyncing: boolean;
  lastSyncedAt: string | null;

  // Package actions
  savePackage: (pkg: SafariPackage) => void;
  deletePackage: (id: string) => void;
  togglePackageFeatured: (id: string) => void;
  duplicatePackage: (id: string) => void;

  // Hero slide actions
  saveHeroSlide: (slide: HeroSlide) => void;
  deleteHeroSlide: (id: string) => void;
  moveHeroSlide: (id: string, direction: 'up' | 'down') => void;

  // Journal actions
  saveArticle: (article: JournalArticle) => void;
  deleteArticle: (id: string) => void;

  // Review actions
  saveReview: (review: GoogleReview) => void;
  deleteReview: (id: string) => void;

  // Lead / Booking actions
  addLead: (
    lead: Omit<SafariLead, 'id' | 'createdAt' | 'status'> & { status?: LeadStatus }
  ) => SafariLead;
  submitLead: (
    lead: Omit<SafariLead, 'id' | 'createdAt' | 'status'> & { status?: LeadStatus }
  ) => Promise<LeadSubmitResult>;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  updateLeadAdminNotes: (id: string, adminNotes: string) => void;
  updateLead: (id: string, patch: Partial<SafariLead>) => void;
  deleteLead: (id: string) => void;

  // Consent-gated Analytics actions
  trackEvent: (input: TrackEventInput) => void;
  clearAnalytics: () => void;
  refreshFromServer: () => Promise<void>;

  // Settings & Data management
  updateSettings: (partial: Partial<SiteSettings>) => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string };
  resetToDefaults: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const ADMIN_TOKEN_SESSION_KEY = 'awili_admin_session_token_v1';

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PersistedSiteData>(() => loadCachedData());
  const [storageMode, setStorageMode] = useState<StorageMode>('browser-only');
  const [resendConfigured, setResendConfigured] = useState<boolean>(false);
  const [serverAuthenticated, setServerAuthenticated] = useState<boolean | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const dataRef = useRef(data);
  dataRef.current = data;

  // Fetch authoritative live data from /api/store (local gitignored JSON in dev, external DB in prod)
  const refreshFromServer = useCallback(async () => {
    try {
      let token = '';
      try {
        token = window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY) || '';
      } catch {
        token = '';
      }
      const res = await fetch('/api/store', {
        cache: 'no-store',
        headers: token ? { 'x-admin-token': token } : undefined,
      });
      if (!res.ok) return;
      const json = (await res.json()) as {
        mode?: StorageMode;
        resendConfigured?: boolean;
        authenticated?: boolean;
        store?: Partial<PersistedSiteData>;
      };
      if (json.mode) setStorageMode(json.mode);
      if (typeof json.resendConfigured === 'boolean') {
        setResendConfigured(json.resendConfigured);
      }
      if (typeof json.authenticated === 'boolean') {
        setServerAuthenticated(json.authenticated);
      }
      if (json.store && (json.mode === 'local-file' || json.mode === 'cloud-redis')) {
        const merged = mergeWithDefaults(json.store);
        setData(merged);
        setLastSyncedAt(new Date().toISOString());
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // ignore
        }
      }
    } catch {
      setStorageMode('browser-only');
    }
  }, []);

  useEffect(() => {
    void refreshFromServer();
  }, [refreshFromServer]);

  // Keep localStorage cache in sync
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore quota errors
    }
  }, [data]);

  // Cross-tab sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setData(mergeWithDefaults(JSON.parse(e.newValue) as Partial<PersistedSiteData>));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persistAdminMutation = useCallback(
    (
      updater: (prev: PersistedSiteData) => PersistedSiteData,
      scope: 'cms' | 'leads' | 'analytics-clear' | 'all' = 'cms'
    ) => {
      setData((prev) => {
        const next = updater(prev);
        let token = '';
        try {
          token = window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY) || '';
        } catch {
          token = '';
        }

        // Only send the exact scoped fields so CMS/analytics edits NEVER touch leads!
        const payload =
          scope === 'leads'
            ? { scope: 'leads', leads: next.leads }
            : scope === 'analytics-clear'
              ? { scope: 'analytics-clear' }
              : scope === 'all'
                ? { scope: 'all', ...next }
                : {
                    scope: 'cms',
                    packages: next.packages,
                    heroSlides: next.heroSlides,
                    articles: next.articles,
                    reviews: next.reviews,
                    settings: next.settings,
                  };

        setIsSyncing(true);
        void fetch('/api/store', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-token': token,
          },
          body: JSON.stringify(payload),
        })
          .then((res) => {
            if (res.ok) setLastSyncedAt(new Date().toISOString());
          })
          .catch(() => {
            // offline / browser-only fallback
          })
          .finally(() => setIsSyncing(false));

        return next;
      });
    },
    []
  );

  const savePackage = (pkg: SafariPackage) => {
    persistAdminMutation((prev) => {
      const exists = prev.packages.some((p) => p.id === pkg.id);
      const packages = exists
        ? prev.packages.map((p) => (p.id === pkg.id ? pkg : p))
        : [pkg, ...prev.packages];
      return { ...prev, packages };
    });
  };

  const deletePackage = (id: string) => {
    persistAdminMutation((prev) => ({
      ...prev,
      packages: prev.packages.filter((p) => p.id !== id),
    }));
  };

  const togglePackageFeatured = (id: string) => {
    persistAdminMutation((prev) => ({
      ...prev,
      packages: prev.packages.map((p) =>
        p.id === id ? { ...p, isFeatured: !p.isFeatured } : p
      ),
    }));
  };

  const duplicatePackage = (id: string) => {
    persistAdminMutation((prev) => {
      const source = prev.packages.find((p) => p.id === id);
      if (!source) return prev;
      const suffix = Date.now().toString(36).slice(-4);
      const copy: SafariPackage = {
        ...source,
        id: `${source.id}-copy-${suffix}`,
        slug: `${source.slug}-${suffix}`,
        title: `${source.title} (Copy)`,
        isFeatured: false,
      };
      return { ...prev, packages: [copy, ...prev.packages] };
    });
  };

  const saveHeroSlide = (slide: HeroSlide) => {
    persistAdminMutation((prev) => {
      const exists = prev.heroSlides.some((s) => s.id === slide.id);
      const heroSlides = exists
        ? prev.heroSlides.map((s) => (s.id === slide.id ? slide : s))
        : [...prev.heroSlides, slide];
      return { ...prev, heroSlides };
    });
  };

  const deleteHeroSlide = (id: string) => {
    persistAdminMutation((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.filter((s) => s.id !== id),
    }));
  };

  const moveHeroSlide = (id: string, direction: 'up' | 'down') => {
    persistAdminMutation((prev) => {
      const idx = prev.heroSlides.findIndex((s) => s.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.heroSlides.length) return prev;
      const next = [...prev.heroSlides];
      const [item] = next.splice(idx, 1);
      next.splice(targetIdx, 0, item);
      return { ...prev, heroSlides: next };
    });
  };

  const saveArticle = (article: JournalArticle) => {
    persistAdminMutation((prev) => {
      const exists = prev.articles.some((a) => a.id === article.id);
      const articles = exists
        ? prev.articles.map((a) => (a.id === article.id ? article : a))
        : [article, ...prev.articles];
      return { ...prev, articles };
    });
  };

  const deleteArticle = (id: string) => {
    persistAdminMutation((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
  };

  const saveReview = (review: GoogleReview) => {
    persistAdminMutation((prev) => {
      const exists = prev.reviews.some((r) => r.id === review.id);
      const reviews = exists
        ? prev.reviews.map((r) => (r.id === review.id ? review : r))
        : [review, ...prev.reviews];
      return { ...prev, reviews };
    });
  };

  const deleteReview = (id: string) => {
    persistAdminMutation((prev) => ({
      ...prev,
      reviews: prev.reviews.filter((r) => r.id !== id),
    }));
  };

  const submitLead = async (
    leadInput: Omit<SafariLead, 'id' | 'createdAt' | 'status'> & { status?: LeadStatus }
  ): Promise<LeadSubmitResult> => {
    const newLead: SafariLead = {
      ...leadInput,
      id: `lead-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      status: leadInput.status ?? 'new',
      createdAt: new Date().toISOString(),
    };

    setData((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
    }));

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        lead?: SafariLead;
        emailStatus?: LeadSubmitResult['emailStatus'];
        error?: string;
      };
      if (!res.ok || !json.ok) {
        return {
          ok: false,
          lead: newLead,
          error: json.error || `Server error (${res.status})`,
        };
      }
      return {
        ok: true,
        lead: json.lead ?? newLead,
        emailStatus: json.emailStatus,
      };
    } catch (err) {
      return {
        ok: false,
        lead: newLead,
        error: err instanceof Error ? err.message : 'Network error submitting booking',
      };
    }
  };

  const addLead = (
    leadInput: Omit<SafariLead, 'id' | 'createdAt' | 'status'> & { status?: LeadStatus }
  ): SafariLead => {
    const newLead: SafariLead = {
      ...leadInput,
      id: `lead-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      status: leadInput.status ?? 'new',
      createdAt: new Date().toISOString(),
    };

    setData((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
    }));

    void fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLead),
    }).catch(() => {
      // ignore if browser-only
    });

    return newLead;
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    persistAdminMutation(
      (prev) => ({
        ...prev,
        leads: prev.leads.map((l) => (l.id === id ? { ...l, status } : l)),
      }),
      'leads'
    );
  };

  const updateLeadAdminNotes = (id: string, adminNotes: string) => {
    persistAdminMutation(
      (prev) => ({
        ...prev,
        leads: prev.leads.map((l) => (l.id === id ? { ...l, adminNotes } : l)),
      }),
      'leads'
    );
  };

  const updateLead = (id: string, patch: Partial<SafariLead>) => {
    persistAdminMutation(
      (prev) => ({
        ...prev,
        leads: prev.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
      }),
      'leads'
    );
  };

  const deleteLead = (id: string) => {
    persistAdminMutation(
      (prev) => ({
        ...prev,
        leads: prev.leads.filter((l) => l.id !== id),
      }),
      'leads'
    );
  };

  const trackEvent = useCallback((input: TrackEventInput) => {
    const event = buildConsentedAnalyticsEvent(input);
    if (!event) return; // Strictly respect cookie consent

    setData((prev) => ({
      ...prev,
      analyticsEvents: [event, ...prev.analyticsEvents].slice(0, MAX_ANALYTICS_EVENTS),
    }));

    void fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
      keepalive: true,
    }).catch(() => {
      // ignore network errors
    });
  }, []);

  const clearAnalytics = () => {
    persistAdminMutation(
      (prev) => ({
        ...prev,
        analyticsEvents: [],
      }),
      'analytics-clear'
    );
  };

  const updateSettings = (partial: Partial<SiteSettings>) => {
    persistAdminMutation((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const exportBackupJson = () => JSON.stringify(dataRef.current, null, 2);

  const importBackupJson = (jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<PersistedSiteData>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid JSON backup structure.' };
      }
      persistAdminMutation(
        (prev) => ({
          version: 2,
          packages: Array.isArray(parsed.packages) ? parsed.packages : prev.packages,
          heroSlides: Array.isArray(parsed.heroSlides) ? parsed.heroSlides : prev.heroSlides,
          articles: Array.isArray(parsed.articles) ? parsed.articles : prev.articles,
          reviews: Array.isArray(parsed.reviews) ? parsed.reviews : prev.reviews,
          leads: Array.isArray(parsed.leads) ? parsed.leads : prev.leads,
          analyticsEvents: Array.isArray(parsed.analyticsEvents)
            ? parsed.analyticsEvents
            : prev.analyticsEvents,
          settings: { ...prev.settings, ...(parsed.settings ?? {}) },
        }),
        'all'
      );
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to parse JSON file.',
      };
    }
  };

  const resetToDefaults = () => {
    persistAdminMutation(() => getFactoryDefaults(), 'cms');
  };

  return (
    <SiteDataContext.Provider
      value={{
        packages: data.packages,
        heroSlides: data.heroSlides,
        articles: data.articles,
        reviews: data.reviews,
        leads: data.leads,
        analyticsEvents: data.analyticsEvents,
        settings: data.settings,
        storageMode,
        resendConfigured,
        serverAuthenticated,
        isSyncing,
        lastSyncedAt,
        savePackage,
        deletePackage,
        togglePackageFeatured,
        duplicatePackage,
        saveHeroSlide,
        deleteHeroSlide,
        moveHeroSlide,
        saveArticle,
        deleteArticle,
        saveReview,
        deleteReview,
        addLead,
        submitLead,
        updateLeadStatus,
        updateLeadAdminNotes,
        updateLead,
        deleteLead,
        trackEvent,
        clearAnalytics,
        refreshFromServer,
        updateSettings,
        exportBackupJson,
        importBackupJson,
        resetToDefaults,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside <SiteDataProvider>');
  }
  return ctx;
}
