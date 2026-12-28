import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Compass,
  Database,
  Globe,
  Monitor,
  MousePointerClick,
  RefreshCw,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { AnalyticsEventType } from '../../utils/analytics';

interface AdminAnalyticsTabProps {
  onNotify: (msg: string) => void;
}

type DateRangeKey = 'all' | 'today' | '7d' | '30d';

const EVENT_LABELS: Record<AnalyticsEventType, { label: string; color: string }> = {
  page_view: { label: 'Page View', color: 'bg-stone-100 text-stone-700' },
  package_view: { label: 'Package View', color: 'bg-amber-100 text-amber-900' },
  booking_start: { label: 'Started Booking', color: 'bg-sky-100 text-sky-900' },
  booking_package_select: { label: 'Selected Package', color: 'bg-indigo-100 text-indigo-900' },
  booking_submit: { label: 'Booking Submitted', color: 'bg-emerald-100 text-emerald-900' },
  inquiry_submit: { label: 'Inquiry Submitted', color: 'bg-teal-100 text-teal-900' },
  whatsapp_click: { label: 'WhatsApp Click', color: 'bg-green-100 text-green-900' },
};

export function AdminAnalyticsTab({ onNotify }: AdminAnalyticsTabProps) {
  const { analyticsEvents, leads, storageMode, clearAnalytics, refreshFromServer } = useSiteData();
  const [range, setRange] = useState<DateRangeKey>('all');
  const [refreshing, setRefreshing] = useState(false);

  const filteredEvents = useMemo(() => {
    if (range === 'all') return analyticsEvents;
    const now = Date.now();
    const cutoff =
      range === 'today'
        ? new Date(new Date().setHours(0, 0, 0, 0)).getTime()
        : range === '7d'
          ? now - 7 * 24 * 60 * 60 * 1000
          : now - 30 * 24 * 60 * 60 * 1000;
    return analyticsEvents.filter((e) => new Date(e.timestamp).getTime() >= cutoff);
  }, [analyticsEvents, range]);

  const metrics = useMemo(() => {
    const pageViews = filteredEvents.filter((e) => e.type === 'page_view');
    const packageViews = filteredEvents.filter((e) => e.type === 'package_view');
    const bookingStarts = filteredEvents.filter((e) => e.type === 'booking_start');
    const bookingSelects = filteredEvents.filter((e) => e.type === 'booking_package_select');
    const bookingsSubmitted = filteredEvents.filter(
      (e) => e.type === 'booking_submit' || e.type === 'inquiry_submit'
    );
    const whatsappClicks = filteredEvents.filter((e) => e.type === 'whatsapp_click');

    const uniqueVisitors = new Set(filteredEvents.map((e) => e.visitorId)).size;
    const uniqueSessions = new Set(filteredEvents.map((e) => e.sessionId)).size;

    // Traffic sources (count by unique sessions per source, fallback to event count)
    const sourceSessionMap = new Map<string, Set<string>>();
    for (const evt of filteredEvents) {
      const src = evt.utmCampaign ? `${evt.source} (${evt.utmCampaign})` : evt.source || 'Direct';
      if (!sourceSessionMap.has(src)) sourceSessionMap.set(src, new Set());
      sourceSessionMap.get(src)!.add(evt.sessionId);
    }
    const sources = Array.from(sourceSessionMap.entries())
      .map(([name, sessions]) => ({ name, count: sessions.size }))
      .sort((a, b) => b.count - a.count);

    // Top pages visited
    const pageCountMap = new Map<string, { path: string; pageName: string; count: number }>();
    for (const evt of pageViews) {
      const key = evt.path || '/';
      const existing = pageCountMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        pageCountMap.set(key, { path: key, pageName: evt.pageName || key, count: 1 });
      }
    }
    const topPages = Array.from(pageCountMap.values()).sort((a, b) => b.count - a.count);

    // Package interest & booking funnel
    const pkgStatsMap = new Map<
      string,
      { title: string; views: number; selects: number; bookings: number }
    >();
    const bumpPkg = (title: string | undefined, field: 'views' | 'selects' | 'bookings') => {
      if (!title) return;
      const existing = pkgStatsMap.get(title) ?? { title, views: 0, selects: 0, bookings: 0 };
      existing[field] += 1;
      pkgStatsMap.set(title, existing);
    };
    for (const e of packageViews) bumpPkg(e.packageTitle, 'views');
    for (const e of bookingSelects) bumpPkg(e.packageTitle, 'selects');
    for (const e of bookingStarts) bumpPkg(e.packageTitle, 'selects');
    for (const e of bookingsSubmitted) bumpPkg(e.packageTitle, 'bookings');

    const topPackages = Array.from(pkgStatsMap.values()).sort(
      (a, b) => b.bookings * 5 + b.selects * 2 + b.views - (a.bookings * 5 + a.selects * 2 + a.views)
    );

    // Devices by unique visitor
    const deviceVisitorMap = new Map<string, Set<string>>();
    for (const evt of filteredEvents) {
      const d = evt.device || 'Desktop';
      if (!deviceVisitorMap.has(d)) deviceVisitorMap.set(d, new Set());
      deviceVisitorMap.get(d)!.add(evt.visitorId);
    }
    const devices = (['Mobile', 'Desktop', 'Tablet'] as const).map((name) => ({
      name,
      count: deviceVisitorMap.get(name)?.size ?? 0,
    }));

    // Visitor Regions (Geo country if on Vercel, otherwise timezone)
    const regionMap = new Map<string, Set<string>>();
    for (const evt of filteredEvents) {
      const loc = evt.country
        ? evt.city
          ? `${evt.city}, ${evt.country}`
          : evt.country
        : evt.timezone || 'Unknown';
      if (!regionMap.has(loc)) regionMap.set(loc, new Set());
      regionMap.get(loc)!.add(evt.visitorId);
    }
    const regions = Array.from(regionMap.entries())
      .map(([name, visitors]) => ({ name, count: visitors.size }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const conversionRate =
      uniqueVisitors > 0 ? ((bookingsSubmitted.length / uniqueVisitors) * 100).toFixed(1) : '0.0';

    return {
      pageViewCount: pageViews.length,
      packageViewCount: packageViews.length,
      bookingStartCount: bookingStarts.length,
      bookingSubmitCount: bookingsSubmitted.length,
      whatsappClickCount: whatsappClicks.length,
      uniqueVisitors,
      uniqueSessions,
      conversionRate,
      sources,
      topPages,
      topPackages,
      devices,
      regions,
    };
  }, [filteredEvents]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshFromServer();
    setRefreshing(false);
    onNotify('Refreshed live analytics from data store');
  };

  const storageMeta =
    storageMode === 'local-file'
      ? {
          badge: 'Local File Store (.awili-local-data/store.json — Gitignored)',
          desc: 'Local test data is stored outside Git. Pushing code to GitHub or deploying to Vercel will never overwrite live production stats or bookings.',
          tone: 'bg-emerald-50 border-emerald-200 text-emerald-900',
        }
      : storageMode === 'cloud-redis'
        ? {
            badge: 'Production Cloud Database Connected (External to Git)',
            desc: 'All visitor analytics, bookings, and admin changes persist in external cloud storage and survive every GitHub / Vercel deployment.',
            tone: 'bg-emerald-50 border-emerald-200 text-emerald-900',
          }
        : {
            badge: 'Cloud Database Not Yet Connected',
            desc: 'Connect Upstash Redis / Vercel KV env vars in Vercel before going live so production analytics & bookings persist outside Git deployments.',
            tone: 'bg-amber-50 border-amber-200 text-amber-900',
          };

  return (
    <div className="space-y-6">
      {/* Code vs Data Isolation Banner */}
      <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${storageMeta.tone}`}>
        <div className="flex items-start gap-3">
          <Database className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider">{storageMeta.badge}</div>
            <p className="text-xs mt-0.5 opacity-90">{storageMeta.desc}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 hover:bg-white text-[#2C3B1F] text-xs font-bold border border-black/10 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          {analyticsEvents.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (!window.confirm('Clear all recorded analytics events? (Leads will remain intact.)'))
                  return;
                clearAnalytics();
                onNotify('Cleared analytics history');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/85 hover:bg-red-50 text-red-700 text-xs font-bold border border-red-200 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-black/8 shadow-xs">
        <div>
          <h2 className="font-bold text-[#2C3B1F] text-base">Consent-Gated Visitor Analytics</h2>
          <p className="text-xs text-[#6B4E2A]">
            Only visitors who click &ldquo;Accept All&rdquo; on the Cookie Consent banner are tracked.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1 rounded-xl border border-black/8">
          {(
            [
              { id: 'all', label: 'All Time' },
              { id: 'today', label: 'Today' },
              { id: '7d', label: '7 Days' },
              { id: '30d', label: '30 Days' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                range === item.id
                  ? 'bg-[#2C3B1F] text-white'
                  : 'text-[#6B4E2A] hover:text-[#2C3B1F]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
            <span>Page Views</span>
            <BarChart3 className="w-4 h-4 text-[#D2691E]" />
          </div>
          <div className="text-3xl font-extrabold text-[#2C3B1F] mt-1.5 tabular-nums">
            {metrics.pageViewCount.toLocaleString()}
          </div>
          <div className="text-xs text-[#6B4E2A] mt-1">
            {metrics.whatsappClickCount} WhatsApp button clicks
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
            <span>Consented Visitors</span>
            <Users className="w-4 h-4 text-[#D2691E]" />
          </div>
          <div className="text-3xl font-extrabold text-[#2C3B1F] mt-1.5 tabular-nums">
            {metrics.uniqueVisitors.toLocaleString()}
          </div>
          <div className="text-xs text-[#6B4E2A] mt-1">
            {metrics.uniqueSessions} tracked session{metrics.uniqueSessions !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
            <span>Package Interest</span>
            <Compass className="w-4 h-4 text-[#D2691E]" />
          </div>
          <div className="text-3xl font-extrabold text-[#2C3B1F] mt-1.5 tabular-nums">
            {metrics.packageViewCount.toLocaleString()}
          </div>
          <div className="text-xs text-[#6B4E2A] mt-1">
            {metrics.bookingStartCount} booking flow starts
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-black/8 shadow-xs">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6B4E2A]">
            <span>Tracked Conversions</span>
            <MousePointerClick className="w-4 h-4 text-[#D2691E]" />
          </div>
          <div className="text-3xl font-extrabold text-[#2C3B1F] mt-1.5 tabular-nums">
            {metrics.bookingSubmitCount.toLocaleString()}
          </div>
          <div className="text-xs text-emerald-700 font-semibold mt-1">
            {metrics.conversionRate}% visitor conversion · {leads.length} total leads
          </div>
        </div>
      </div>

      {/* Traffic Sources + Top Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
          <h3 className="font-bold text-[#2C3B1F] text-base mb-1">Where Visitors Come From</h3>
          <p className="text-xs text-[#6B4E2A] mb-4">
            Attributed via referrer domain &amp; UTM tags (?utm_source=instagram, google, etc.)
          </p>

          {metrics.sources.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#6B4E2A] bg-[#FAF7F2] rounded-xl">
              No consented traffic recorded yet. Accept cookies on the storefront to test live tracking.
            </div>
          ) : (
            <div className="space-y-3">
              {metrics.sources.map((src) => {
                const max = metrics.sources[0]?.count || 1;
                const pct = Math.max(6, Math.round((src.count / max) * 100));
                return (
                  <div key={src.name}>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#2C3B1F] mb-1">
                      <span className="truncate">{src.name}</span>
                      <span className="tabular-nums text-[#6B4E2A]">
                        {src.count} session{src.count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#FAF7F2] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2C3B1F] to-[#D2691E]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
          <h3 className="font-bold text-[#2C3B1F] text-base mb-1">Most Visited Pages</h3>
          <p className="text-xs text-[#6B4E2A] mb-4">
            Exact storefront pages your guests explore before booking
          </p>

          {metrics.topPages.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#6B4E2A] bg-[#FAF7F2] rounded-xl">
              No page views recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-black/6">
              {metrics.topPages.slice(0, 7).map((pg) => {
                const share =
                  metrics.pageViewCount > 0
                    ? Math.round((pg.count / metrics.pageViewCount) * 100)
                    : 0;
                return (
                  <div key={pg.path} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#2C3B1F] truncate">
                        {pg.pageName}
                      </div>
                      <div className="text-[11px] font-mono text-[#6B4E2A] truncate">{pg.path}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-[#2C3B1F] tabular-nums">
                        {pg.count}
                      </span>
                      <span className="text-[11px] text-[#6B4E2A] ml-1.5">({share}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Package Interest & Booking Funnel Table */}
      <div className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
        <h3 className="font-bold text-[#2C3B1F] text-base mb-1">
          Safari Packages: Views vs. Selections vs. Bookings
        </h3>
        <p className="text-xs text-[#6B4E2A] mb-4">
          See which Kenya itineraries generate the most interest and convert into bookings
        </p>

        {metrics.topPackages.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#6B4E2A] bg-[#FAF7F2] rounded-xl">
            No package views or booking selections recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-black/8 text-[11px] uppercase tracking-wider text-[#6B4E2A]">
                  <th className="py-2.5 pr-4">Safari Package</th>
                  <th className="py-2.5 px-3 text-right">Page Views</th>
                  <th className="py-2.5 px-3 text-right">Booking Selections</th>
                  <th className="py-2.5 pl-3 text-right">Bookings / Inquiries</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6">
                {metrics.topPackages.map((row) => (
                  <tr key={row.title}>
                    <td className="py-3 pr-4 font-semibold text-[#2C3B1F]">{row.title}</td>
                    <td className="py-3 px-3 text-right tabular-nums text-[#5C4426]">
                      {row.views}
                    </td>
                    <td className="py-3 px-3 text-right tabular-nums text-[#9A430D] font-semibold">
                      {row.selects}
                    </td>
                    <td className="py-3 pl-3 text-right tabular-nums font-extrabold text-emerald-700">
                      {row.bookings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Devices + Regions + Live Event Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
            <h3 className="font-bold text-[#2C3B1F] text-base mb-4">Visitor Devices</h3>
            <div className="grid grid-cols-3 gap-3">
              {metrics.devices.map((dev) => {
                const Icon =
                  dev.name === 'Mobile'
                    ? Smartphone
                    : dev.name === 'Tablet'
                      ? Tablet
                      : Monitor;
                return (
                  <div
                    key={dev.name}
                    className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-black/6 text-center"
                  >
                    <Icon className="w-5 h-5 mx-auto text-[#D2691E] mb-1.5" />
                    <div className="text-xl font-extrabold text-[#2C3B1F] tabular-nums">
                      {dev.count}
                    </div>
                    <div className="text-[11px] font-semibold text-[#6B4E2A]">{dev.name}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-4 h-4 text-[#D2691E]" />
              <h3 className="font-bold text-[#2C3B1F] text-base">Visitor Regions / Timezones</h3>
            </div>
            {metrics.regions.length === 0 ? (
              <p className="text-xs text-[#6B4E2A]">No visitor regions recorded yet.</p>
            ) : (
              <div className="space-y-2">
                {metrics.regions.map((r) => (
                  <div
                    key={r.name}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-black/5 last:border-0"
                  >
                    <span className="font-semibold text-[#2C3B1F]">{r.name}</span>
                    <span className="font-bold text-[#6B4E2A] tabular-nums">
                      {r.count} visitor{r.count !== 1 ? 's' : ''}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Live Recent Activity Feed */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-black/8 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#D2691E]" />
              <h3 className="font-bold text-[#2C3B1F] text-base">Recent Consented Activity</h3>
            </div>
            <span className="text-xs text-[#6B4E2A] tabular-nums">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
            </span>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#6B4E2A] bg-[#FAF7F2] rounded-xl">
              Waiting for consented user activity. Visit the storefront, click &ldquo;Accept All&rdquo;
              on the cookie banner, and browse packages to see live events appear here.
            </div>
          ) : (
            <div className="divide-y divide-black/6 max-h-[380px] overflow-y-auto pr-1">
              {filteredEvents.slice(0, 30).map((evt) => {
                const badge = EVENT_LABELS[evt.type];
                return (
                  <div key={evt.id} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badge.color}`}
                        >
                          {badge.label}
                        </span>
                        <span className="text-xs font-bold text-[#2C3B1F] truncate">
                          {evt.packageTitle || evt.pageName}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#6B4E2A] mt-1">
                        Source: <strong className="text-[#2C3B1F]">{evt.source}</strong> ·{' '}
                        {evt.device} · {evt.country || evt.timezone} ·{' '}
                        <span className="font-mono">{evt.path}</span>
                      </div>
                    </div>
                    <span className="text-[11px] text-[#6B4E2A] shrink-0 tabular-nums">
                      {new Date(evt.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
