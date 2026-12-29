import crypto from 'crypto';
import { DEFAULT_ADMIN_EMAIL } from './_resend.js';

/**
 * Atomic, race-free Upstash Redis storage adapter for Vercel Serverless Functions.
 *
 * Data is split into 4 independent Redis keys so concurrent traffic analytics,
 * admin logins, CMS edits, and customer bookings can NEVER overwrite each other:
 *  - awili:prod:leads:v1      (Redis LIST — atomic LPUSH on every booking/inquiry)
 *  - awili:prod:analytics:v1  (Redis LIST — atomic LPUSH + LTRIM on every event)
 *  - awili:prod:cms:v1        (JSON string — packages, heroSlides, articles, reviews, settings)
 *  - awili:prod:auth:v1       (JSON string — admin sessions & hashed credentials)
 */

export interface StoredSession {
  token: string;
  username: string;
  expiresAt: number;
}

export interface StoredCredentials {
  username: string;
  passwordSalt: string;
  passwordHash: string;
  updatedAt: string;
}

export interface AuthState {
  sessions: StoredSession[];
  credentials?: StoredCredentials | null;
}

export interface CmsState {
  packages?: unknown[];
  heroSlides?: unknown[];
  articles?: unknown[];
  reviews?: unknown[];
  settings?: Record<string, unknown>;
  updatedAt: string;
}

export interface RemoteStorePayload {
  version: number;
  updatedAt: string;
  packages?: unknown[];
  heroSlides?: unknown[];
  articles?: unknown[];
  reviews?: unknown[];
  leads: Record<string, unknown>[];
  analyticsEvents: Record<string, unknown>[];
  settings?: Record<string, unknown>;
  _auth?: AuthState;
}

const LEGACY_STORE_KEY = 'awili:production:store:v1';
const LEADS_KEY = 'awili:prod:leads:v1';
const ANALYTICS_KEY = 'awili:prod:analytics:v1';
const CMS_KEY = 'awili:prod:cms:v1';
const AUTH_KEY = 'awili:prod:auth:v1';
const MAX_ANALYTICS_EVENTS = 5000;

export function createEmptyStore(): RemoteStorePayload {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    leads: [],
    analyticsEvents: [],
    _auth: { sessions: [], credentials: null },
  };
}

export function stripPrivateAuth(store: RemoteStorePayload): Omit<RemoteStorePayload, '_auth'> {
  const { _auth: _ignored, ...publicStore } = store;
  return publicStore;
}

function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function createHashedCredentials(username: string, password: string): StoredCredentials {
  const passwordSalt = crypto.randomBytes(16).toString('hex');
  const passwordHash = crypto.scryptSync(password, passwordSalt, 64).toString('hex');
  return {
    username: username.trim(),
    passwordSalt,
    passwordHash,
    updatedAt: new Date().toISOString(),
  };
}

function verifyHashedPassword(password: string, salt: string, expectedHash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return safeEqual(derived, expectedHash);
}

export function verifyAdminCredentials(
  username: string,
  password: string,
  auth?: AuthState,
  env: Record<string, string | undefined> = process.env
): { ok: boolean; configured: boolean } {
  const liveCreds = auth?.credentials;
  if (liveCreds && liveCreds.username && liveCreds.passwordHash && liveCreds.passwordSalt) {
    const userMatch = safeEqual(
      username.trim().toLowerCase(),
      liveCreds.username.trim().toLowerCase()
    );
    const passMatch = verifyHashedPassword(password, liveCreds.passwordSalt, liveCreds.passwordHash);
    return { ok: userMatch && passMatch, configured: true };
  }

  const expectedUser = (env.ADMIN_USERNAME || '').trim();
  const expectedPass = (env.ADMIN_PASSWORD || '').trim();

  if (!expectedUser || !expectedPass) {
    return { ok: false, configured: false };
  }

  const userMatch = safeEqual(username.trim().toLowerCase(), expectedUser.toLowerCase());
  const passMatch = safeEqual(password, expectedPass);
  return { ok: userMatch && passMatch, configured: true };
}

export function createSessionRecord(username: string): StoredSession {
  return {
    token: crypto.randomBytes(32).toString('hex'),
    username: username.trim(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  };
}

export function isValidAdminToken(auth: AuthState | undefined, token: string): boolean {
  if (!token) return false;
  const sessions = auth?.sessions || [];
  const now = Date.now();
  return sessions.some((s) => s.token === token && s.expiresAt > now);
}

export function getAdminEmail(cms?: CmsState): string {
  const fromEnv = (process.env.ADMIN_EMAIL || '').trim();
  if (fromEnv) return fromEnv.toLowerCase();
  const fromSettings =
    cms?.settings && typeof cms.settings.adminEmail === 'string'
      ? cms.settings.adminEmail.trim()
      : '';
  return (fromSettings || DEFAULT_ADMIN_EMAIL).toLowerCase();
}

function getRedisCredentials(): { url: string; token: string } | null {
  let url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.REDIS_REST_URL ||
    '';
  let token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.REDIS_REST_TOKEN ||
    '';

  if (!url || !token) {
    for (const [key, val] of Object.entries(process.env)) {
      if (!val) continue;
      if (!url && (key.endsWith('_REST_API_URL') || key.endsWith('_REDIS_REST_URL'))) {
        url = val;
      }
      if (!token && (key.endsWith('_REST_API_TOKEN') || key.endsWith('_REDIS_REST_TOKEN'))) {
        token = val;
      }
    }
  }

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

export function getStorageMode(): 'cloud-redis' | 'unconfigured' {
  return getRedisCredentials() ? 'cloud-redis' : 'unconfigured';
}

async function redisCommand<T = unknown>(command: unknown[]): Promise<T> {
  const creds = getRedisCredentials();
  if (!creds) {
    throw new Error('External cloud database not configured.');
  }
  const res = await fetch(creds.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) {
    throw new Error(`Redis command ${String(command[0])} failed (${res.status})`);
  }
  const json = (await res.json()) as { result: T };
  return json.result;
}

async function redisPipeline(commands: unknown[][]): Promise<{ result: unknown }[]> {
  const creds = getRedisCredentials();
  if (!creds) {
    throw new Error('External cloud database not configured.');
  }
  const res = await fetch(`${creds.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });
  if (!res.ok) {
    throw new Error(`Redis pipeline failed (${res.status})`);
  }
  return (await res.json()) as { result: unknown }[];
}

export async function pingRemoteStore(): Promise<boolean> {
  if (!getRedisCredentials()) return false;
  const pong = await redisCommand<string>(['PING']);
  return pong === 'PONG';
}

function safeParseJson<T>(raw: unknown): T | null {
  if (typeof raw !== 'string' || !raw) return null;
  try {
    let parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'string') parsed = JSON.parse(parsed);
    return parsed as T;
  } catch {
    return null;
  }
}

export async function readAuthState(): Promise<AuthState> {
  if (!getRedisCredentials()) return { sessions: [], credentials: null };
  const [authRaw, legacyRaw] = (
    await redisPipeline([
      ['GET', AUTH_KEY],
      ['GET', LEGACY_STORE_KEY],
    ])
  ).map((r) => r.result);

  const auth = safeParseJson<AuthState>(authRaw);
  if (auth) {
    return {
      sessions: Array.isArray(auth.sessions)
        ? auth.sessions.filter((s) => s.expiresAt > Date.now())
        : [],
      credentials: auth.credentials ?? null,
    };
  }

  // Fallback migration from legacy single-key blob if present
  const legacy = safeParseJson<RemoteStorePayload>(legacyRaw);
  return {
    sessions: Array.isArray(legacy?._auth?.sessions)
      ? legacy!._auth!.sessions.filter((s) => s.expiresAt > Date.now())
      : [],
    credentials: legacy?._auth?.credentials ?? null,
  };
}

export async function writeAuthState(auth: AuthState): Promise<void> {
  if (!getRedisCredentials()) return;
  const clean: AuthState = {
    sessions: (auth.sessions || []).filter((s) => s.expiresAt > Date.now()).slice(-10),
    credentials: auth.credentials ?? null,
  };
  await redisCommand(['SET', AUTH_KEY, JSON.stringify(clean)]);
}

export async function readCmsState(): Promise<CmsState> {
  if (!getRedisCredentials()) return { updatedAt: new Date().toISOString() };
  const [cmsRaw, legacyRaw] = (
    await redisPipeline([
      ['GET', CMS_KEY],
      ['GET', LEGACY_STORE_KEY],
    ])
  ).map((r) => r.result);

  const cms = safeParseJson<CmsState>(cmsRaw);
  if (cms) return cms;

  const legacy = safeParseJson<RemoteStorePayload>(legacyRaw);
  if (legacy) {
    return {
      packages: legacy.packages,
      heroSlides: legacy.heroSlides,
      articles: legacy.articles,
      reviews: legacy.reviews,
      settings: legacy.settings,
      updatedAt: legacy.updatedAt || new Date().toISOString(),
    };
  }
  return { updatedAt: new Date().toISOString() };
}

export async function writeCmsState(cms: CmsState): Promise<void> {
  if (!getRedisCredentials()) return;
  const clean: CmsState = {
    ...cms,
    updatedAt: new Date().toISOString(),
  };
  await redisCommand(['SET', CMS_KEY, JSON.stringify(clean)]);
}

/**
 * Atomic LPUSH onto awili:prod:leads:v1 — can NEVER be overwritten by analytics, logins, or CMS edits!
 */
export async function appendLead(lead: Record<string, unknown>): Promise<void> {
  if (!getRedisCredentials()) return;
  await redisCommand(['LPUSH', LEADS_KEY, JSON.stringify(lead)]);
}

export async function replaceLeads(leads: Record<string, unknown>[]): Promise<void> {
  if (!getRedisCredentials()) return;
  const cmds: unknown[][] = [['DEL', LEADS_KEY]];
  if (leads.length > 0) {
    // RPUSH preserves newest-first order of leads array
    cmds.push(['RPUSH', LEADS_KEY, ...leads.map((l) => JSON.stringify(l))]);
  }
  await redisPipeline(cmds);
}

/**
 * Atomic LPUSH + LTRIM onto awili:prod:analytics:v1 — completely isolated from leads!
 */
export async function appendAnalyticsEvent(event: Record<string, unknown>): Promise<void> {
  if (!getRedisCredentials()) return;
  await redisPipeline([
    ['LPUSH', ANALYTICS_KEY, JSON.stringify(event)],
    ['LTRIM', ANALYTICS_KEY, 0, MAX_ANALYTICS_EVENTS - 1],
  ]);
}

export async function clearAnalyticsEvents(): Promise<void> {
  if (!getRedisCredentials()) return;
  await redisCommand(['DEL', ANALYTICS_KEY]);
}

export async function readRemoteStore(includePrivate = true): Promise<RemoteStorePayload> {
  if (!getRedisCredentials()) return createEmptyStore();

  const commands: unknown[][] = [
    ['GET', CMS_KEY],
    ['GET', AUTH_KEY],
    ['GET', LEGACY_STORE_KEY],
  ];
  if (includePrivate) {
    commands.push(['LRANGE', LEADS_KEY, 0, 999]);
    commands.push(['LRANGE', ANALYTICS_KEY, 0, MAX_ANALYTICS_EVENTS - 1]);
  }

  const results = await redisPipeline(commands);
  const cms = safeParseJson<CmsState>(results[0]?.result);
  const auth = safeParseJson<AuthState>(results[1]?.result);
  const legacy = safeParseJson<RemoteStorePayload>(results[2]?.result);

  const rawLeads = includePrivate && Array.isArray(results[3]?.result) ? results[3].result : [];
  const rawAnalytics =
    includePrivate && Array.isArray(results[4]?.result) ? results[4].result : [];

  const leads =
    rawLeads.length > 0
      ? rawLeads
          .map((item) => safeParseJson<Record<string, unknown>>(item))
          .filter((x): x is Record<string, unknown> => Boolean(x))
      : includePrivate && Array.isArray(legacy?.leads)
        ? legacy!.leads
        : [];

  const analyticsEvents =
    rawAnalytics.length > 0
      ? rawAnalytics
          .map((item) => safeParseJson<Record<string, unknown>>(item))
          .filter((x): x is Record<string, unknown> => Boolean(x))
      : includePrivate && Array.isArray(legacy?.analyticsEvents)
        ? legacy!.analyticsEvents
        : [];

  return {
    version: 2,
    updatedAt: cms?.updatedAt || legacy?.updatedAt || new Date().toISOString(),
    packages: cms?.packages ?? legacy?.packages,
    heroSlides: cms?.heroSlides ?? legacy?.heroSlides,
    articles: cms?.articles ?? legacy?.articles,
    reviews: cms?.reviews ?? legacy?.reviews,
    settings: cms?.settings ?? legacy?.settings,
    leads,
    analyticsEvents,
    _auth: auth ?? legacy?._auth ?? { sessions: [], credentials: null },
  };
}
