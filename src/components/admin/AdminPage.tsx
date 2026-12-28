import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Settings,
  Share,
  ShieldCheck,
  Smartphone,
  Star,
  User,
  X,
} from 'lucide-react';
import { ADMIN_TOKEN_SESSION_KEY, useSiteData } from '../../context/SiteDataContext';
import { BrandMark } from '../BrandMark';
import { AdminAnalyticsTab } from './AdminAnalyticsTab';
import {
  AdminHeroTab,
  AdminJournalTab,
  AdminReviewsTab,
  AdminSettingsTab,
} from './AdminContentTabs';
import { AdminLeadsTab } from './AdminLeadsTab';
import { AdminPackagesTab } from './AdminPackagesTab';

interface AdminPageProps {
  onExitToSite: () => void;
}

type AdminSection =
  | 'overview'
  | 'analytics'
  | 'leads'
  | 'packages'
  | 'hero'
  | 'journal'
  | 'reviews'
  | 'settings';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function AdminPage({ onExitToSite }: AdminPageProps) {
  const {
    packages,
    heroSlides,
    articles,
    reviews,
    leads,
    analyticsEvents,
    storageMode,
    serverAuthenticated,
    refreshFromServer,
  } = useSiteData();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(window.sessionStorage.getItem(ADMIN_TOKEN_SESSION_KEY));
  });
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [deferredInstallPrompt, setDeferredInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalledApp, setIsInstalledApp] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const nav = window.navigator as Navigator & { standalone?: boolean };
    return (
      window.matchMedia?.('(display-mode: standalone)').matches || Boolean(nav.standalone)
    );
  });
  const [showInstallModal, setShowInstallModal] = useState(false);

  // If cloud DB reports our saved session token is expired/invalid, force re-login
  // so we never silently show an empty dashboard with 0 leads.
  useEffect(() => {
    if (unlocked && storageMode === 'cloud-redis' && serverAuthenticated === false) {
      try {
        window.sessionStorage.removeItem(ADMIN_TOKEN_SESSION_KEY);
      } catch {
        // ignore
      }
      setUnlocked(false);
      setAuthError('Your admin session expired. Please sign in again to load live bookings.');
    }
  }, [unlocked, storageMode, serverAuthenticated]);

  // Register Admin PWA manifest & service worker and listen for native install prompt
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Ensure manifest link is present even when navigating client-side
    let manifestLink = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (!manifestLink) {
      manifestLink = document.createElement('link');
      manifestLink.rel = 'manifest';
      document.head.appendChild(manifestLink);
    }
    manifestLink.href = '/manifest-admin.json';

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // ignore SW registration errors in private browsing
      });
    }

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalledApp(true);
      setDeferredInstallPrompt(null);
      setShowInstallModal(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleGetAppClick = async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalledApp(true);
        notify('Installing Awili Admin App...');
      }
      setDeferredInstallPrompt(null);
      return;
    }
    setShowInstallModal(true);
  };

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: usernameInput.trim(),
          password: passwordInput,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        token?: string;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.token) {
        setAuthError(json.error || 'Invalid username or password.');
        return;
      }

      try {
        window.sessionStorage.setItem(ADMIN_TOKEN_SESSION_KEY, json.token);
      } catch {
        // ignore
      }
      setUnlocked(true);
      setPasswordInput('');
      void refreshFromServer();
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    setPasswordInput('');
    setAuthError('');
    try {
      window.sessionStorage.removeItem(ADMIN_TOKEN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const stats = useMemo(() => {
    const newLeads = leads.filter((l) => l.status === 'new').length;
    const confirmedLeads = leads.filter((l) => l.status === 'confirmed').length;
    const pipelineUsd = leads
      .filter((l) => l.status !== 'cancelled')
      .reduce((acc, l) => acc + (l.estimatedTotalUsd ?? 0), 0);
    const featuredPkgs = packages.filter((p) => p.isFeatured).length;
    const avgRating =
      reviews.length > 0
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
        : '5.0';
    const pageViews = analyticsEvents.filter((e) => e.type === 'page_view').length;
    const uniqueVisitors = new Set(analyticsEvents.map((e) => e.visitorId)).size;
    return { newLeads, confirmedLeads, pipelineUsd, featuredPkgs, avgRating, pageViews, uniqueVisitors };
  }, [leads, packages, reviews, analyticsEvents]);

  // Private Admin Login Screen (Username + Password verified strictly server-side)
  if (!unlocked) {
    return (
      <div className="min-h-screen bg-[#182016] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#FAF7F2] rounded-3xl p-8 shadow-2xl border border-[#D4AF37]/30">
          <div className="flex items-center gap-3 mb-6">
            <BrandMark className="w-12 h-12 shrink-0" />
            <div>
              <div
                className="text-xl font-bold text-[#2C3B1F] leading-none"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Awili <em className="italic text-[#D2691E]">Untamed</em> Admin
              </div>
              <div className="text-xs text-[#6B4E2A] mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2C3B1F]" />
                <span>Private Operations Console</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#6B4E2A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  autoFocus
                  value={usernameInput}
                  onChange={(e) => {
                    setUsernameInput(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter admin username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-black/15 text-sm text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-[#6B4E2A] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#6B4E2A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-white border border-black/15 text-sm text-[#2C3B1F] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B4E2A] hover:text-[#2C3B1F] p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {authError && (
                <p className="text-xs text-red-600 font-semibold mt-2">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
            >
              {authBusy ? 'Signing In...' : 'Sign In to Admin'}
            </button>
          </form>

          <button
            type="button"
            onClick={onExitToSite}
            className="mt-6 w-full text-center text-xs font-semibold text-[#6B4E2A] hover:text-[#2C3B1F] cursor-pointer"
          >
            &larr; Return to Awili Untamed Safaris Website
          </button>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminSection; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics', label: 'Traffic & Analytics', icon: BarChart3, badge: stats.pageViews || undefined },
    { id: 'leads', label: 'Bookings & Leads', icon: Inbox, badge: leads.length || undefined },
    { id: 'packages', label: 'Safari Packages', icon: Compass, badge: packages.length },
    { id: 'hero', label: 'Hero Slideshow', icon: ImageIcon, badge: heroSlides.length },
    { id: 'journal', label: 'Safari Journal', icon: BookOpen, badge: articles.length },
    { id: 'reviews', label: 'Google Reviews', icon: Star, badge: reviews.length },
    { id: 'settings', label: 'Settings & Backup', icon: Settings },
  ];

  const sectionTitle = navItems.find((n) => n.id === activeSection)?.label ?? 'Dashboard';

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C3B1F] flex">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 bg-[#182016] text-white flex flex-col shrink-0 transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark variant="light" className="w-10 h-10 shrink-0" />
            <div>
              <div
                className="text-base font-bold leading-none text-white"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Awili <em className="italic text-[#F2D49B]">Admin</em>
              </div>
              <div className="text-[11px] text-white/60 mt-1">Operations Console</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-white/75 hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D2691E] text-white shadow-xs'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                      active ? 'bg-black/20 text-white' : 'bg-white/12 text-[#F2D49B]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          {!isInstalledApp && (
            <button
              type="button"
              onClick={() => void handleGetAppClick()}
              className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#D2691E] to-[#B85414] hover:from-[#B85414] hover:to-[#9A430D] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Get Mobile App</span>
            </button>
          )}
          <button
            type="button"
            onClick={onExitToSite}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <span>Open Live Storefront</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-white/70 hover:text-white hover:bg-white/8 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-black/8 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-[#2C3B1F] hover:bg-black/5 cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-[#2C3B1F] leading-tight">
                {sectionTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {storageMode === 'local-file'
                ? 'Local Data Store (Gitignored)'
                : storageMode === 'cloud-redis'
                  ? 'Cloud DB Synced'
                  : 'Live Sync Active'}
            </span>
            {isInstalledApp ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2C3B1F]/10 text-[#2C3B1F] text-xs font-bold">
                <Smartphone className="w-3.5 h-3.5 text-[#D2691E]" />
                <span>App Mode</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => void handleGetAppClick()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#B85414] to-[#9A430D] hover:from-[#9A430D] hover:to-[#7F3609] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Get App</span>
              </button>
            )}
            <button
              type="button"
              onClick={onExitToSite}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white border border-black/10 text-xs font-bold transition-colors cursor-pointer"
            >
              <span>View Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Body */}
        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto flex-1">
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
                    Active Pipeline
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2C3B1F] mt-1 tabular-nums">
                    ${stats.pipelineUsd.toLocaleString()}
                  </div>
                  <div className="text-xs text-emerald-700 font-semibold mt-1">
                    {stats.confirmedLeads} confirmed · {stats.newLeads} new leads
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
                    Safari Packages
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2C3B1F] mt-1 tabular-nums">
                    {packages.length}
                  </div>
                  <div className="text-xs text-[#6B4E2A] mt-1">
                    {stats.featuredPkgs} featured on homepage
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
                    Google Reviews
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2C3B1F] mt-1 tabular-nums">
                    {stats.avgRating} ★
                  </div>
                  <div className="text-xs text-[#6B4E2A] mt-1">
                    {reviews.length} published testimonials
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
                    Tracked Traffic
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#2C3B1F] mt-1 tabular-nums">
                    {stats.pageViews.toLocaleString()}
                  </div>
                  <div className="text-xs text-[#6B4E2A] mt-1">
                    {stats.uniqueVisitors} consented visitor{stats.uniqueVisitors !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>

              {/* Recent Leads + Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-base text-[#2C3B1F]">
                      Recent Bookings &amp; Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveSection('leads')}
                      className="text-xs font-bold text-[#9A430D] hover:underline cursor-pointer"
                    >
                      Manage all ({leads.length}) &rarr;
                    </button>
                  </div>
                  <div className="divide-y divide-black/6">
                    {leads.length === 0 ? (
                      <div className="py-10 text-center text-xs text-[#6B4E2A] bg-[#FAF7F2] rounded-xl">
                        Zero bookings or inquiries yet — clean and production-ready. New storefront
                        bookings will appear here automatically.
                      </div>
                    ) : (
                      leads.slice(0, 5).map((lead) => (
                        <div
                          key={lead.id}
                          className="py-3.5 flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-sm text-[#2C3B1F] truncate">
                              {lead.fullName}
                            </div>
                            <div className="text-xs text-[#6B4E2A] truncate">
                              {lead.packageTitle} · {lead.arrivalDate} · {lead.adults} guests
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            {typeof lead.estimatedTotalUsd === 'number' && (
                              <div className="text-sm font-extrabold text-[#2C3B1F] tabular-nums">
                                ${lead.estimatedTotalUsd.toLocaleString()}
                              </div>
                            )}
                            <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#FAF7F2] text-[#9A430D] border border-black/8">
                              {lead.status}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-black/8 shadow-xs space-y-3">
                  <h2 className="font-bold text-base text-[#2C3B1F] mb-2">Quick Actions</h2>
                  <button
                    type="button"
                    onClick={() => setActiveSection('packages')}
                    className="w-full text-left px-4 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    + Add or Edit Safari Packages
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSection('hero')}
                    className="w-full text-left px-4 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    Manage Homepage Hero Slides
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSection('journal')}
                    className="w-full text-left px-4 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    Publish Safari Journal Guide
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSection('settings')}
                    className="w-full text-left px-4 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#2C3B1F] text-[#2C3B1F] hover:text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    Update KES/EUR Rates &amp; Backup
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'analytics' && <AdminAnalyticsTab onNotify={notify} />}
          {activeSection === 'leads' && <AdminLeadsTab onNotify={notify} />}
          {activeSection === 'packages' && <AdminPackagesTab onNotify={notify} />}
          {activeSection === 'hero' && <AdminHeroTab onNotify={notify} />}
          {activeSection === 'journal' && <AdminJournalTab onNotify={notify} />}
          {activeSection === 'reviews' && <AdminReviewsTab onNotify={notify} />}
          {activeSection === 'settings' && <AdminSettingsTab onNotify={notify} />}
        </main>
      </div>

      {/* Install Mobile App Guide Modal (iOS Safari / Manual Add to Home Screen) */}
      {showInstallModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowInstallModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-black/10"
          >
            <div className="px-6 py-4 bg-[#182016] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="text-base font-bold">Install Awili Admin Mobile App</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[#3D2F1F]">
              <p className="text-xs text-[#6B4E2A] leading-relaxed">
                Install <strong>Awili Admin</strong> directly onto your phone&apos;s home screen for
                instant full-screen access to bookings, leads, and analytics — just like a native app.
              </p>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-black/8 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#9A430D]">
                  Android (Chrome / Edge)
                </div>
                <ol className="text-xs space-y-1.5 list-decimal list-inside text-[#2C3B1F]">
                  <li>Tap the <strong>⋮ Menu</strong> icon in the top-right corner of Chrome.</li>
                  <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
                  <li>Tap <strong>Install</strong> to add <strong>Awili Admin</strong> to your phone.</li>
                </ol>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-black/8 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#9A430D] flex items-center gap-1.5">
                  <Share className="w-3.5 h-3.5" />
                  <span>iPhone / iPad (Safari)</span>
                </div>
                <ol className="text-xs space-y-1.5 list-decimal list-inside text-[#2C3B1F]">
                  <li>Tap the <strong>Share</strong> icon at the bottom of Safari.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                  <li>Tap <strong>Add</strong> in the top-right corner.</li>
                </ol>
              </div>

              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                className="w-full py-2.5 rounded-xl bg-[#2C3B1F] hover:bg-[#1E2A15] text-white text-xs font-bold cursor-pointer"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#182016] text-white text-sm font-semibold shadow-xl border border-[#D4AF37]/40">
          <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
