import crypto from 'crypto';
import { DEFAULT_ADMIN_EMAIL } from './_resend.js';

/**
 * Persistent external storage & secure admin session adapter for Vercel Serverless Functions.
 *
 * Production data (leads, bookings, analytics events, admin CMS overrides, sessions,
 * and live-updated admin credentials) lives OUTSIDE of Git and Vercel build artifacts
 * so pushing code updates to GitHub / Vercel NEVER overwrites live bookings,
 * statistics, or admin changes.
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

const STORE_KEY = 'awili:production:store:v1';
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
  const passwordHash = crypto
    .scryptSync(password, passwordSalt, 64)
    .toString('hex');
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

/**
 * Verifies admin username & password:
 * 1. If the admin has changed credentials live inside /awili-admin, checks store._auth.credentials.
 * 2. Otherwise checks server-side environment variables (ADMIN_USERNAME and ADMIN_PASSWORD).
 * Zero credentials ever exist in client bundles.
 */
export function verifyAdminCredentials(
  username: string,
  password: string,
  store?: RemoteStorePayload,
  env: Record<string, string | undefined> = process.env
): { ok: boolean; configured: boolean } {
  const liveCreds = store?._auth?.credentials;
  if (liveCreds && liveCreds.username && liveCreds.passwordHash && liveCreds.passwordSalt) {
    const userMatch = safeEqual(
      username.trim().toLowerCase(),
      liveCreds.username.trim().toLowerCase()
    );
    const passMatch = verifyHashedPassword(
      password,
      liveCreds.passwordSalt,
      liveCreds.passwordHash
    );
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
    expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
}

export function isValidAdminToken(store: RemoteStorePayload, token: string): boolean {
  if (!token) return false;
  const sessions = store._auth?.sessions || [];
  const now = Date.now();
  return sessions.some((s) => s.token === token && s.expiresAt > now);
}

export function getAdminEmail(store: RemoteStorePayload): string {
  const fromEnv = (process.env.ADMIN_EMAIL || '').trim();
  if (fromEnv) return fromEnv.toLowerCase();
  const fromSettings =
    store.settings && typeof store.settings.adminEmail === 'string'
      ? store.settings.adminEmail.trim()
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

  // Also auto-detect prefixed Vercel Marketplace Upstash/KV variables (e.g. AWILI_KV_REST_API_URL)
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

export async function pingRemoteStore(): Promise<boolean> {
  const creds = getRedisCredentials();
  if (!creds) return false;
  const res = await fetch(creds.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(['PING']),
  });
  return res.ok;
}

export async function readRemoteStore(): Promise<RemoteStorePayload> {
  const creds = getRedisCredentials();
  if (!creds) {
    return createEmptyStore();
  }

  const res = await fetch(`${creds.url}/get/${encodeURIComponent(STORE_KEY)}`, {
    headers: { Authorization: `Bearer ${creds.token}` },
  });

  if (!res.ok) {
    throw new Error(`Storage read failed (${res.status})`);
  }

  const json = (await res.json()) as { result?: string | null };
  if (!json.result) {
    return createEmptyStore();
  }

  try {
    let parsed: unknown = JSON.parse(json.result);
    // Recover any record previously double-stringified by /set/<key>
    if (typeof parsed === 'string') {
      parsed = JSON.parse(parsed);
    }
    const obj = (parsed && typeof parsed === 'object' ? parsed : {}) as Partial<RemoteStorePayload>;
    return {
      version: 1,
      updatedAt: obj.updatedAt || new Date().toISOString(),
      packages: obj.packages,
      heroSlides: obj.heroSlides,
      articles: obj.articles,
      reviews: obj.reviews,
      leads: Array.isArray(obj.leads) ? obj.leads : [],
      analyticsEvents: Array.isArray(obj.analyticsEvents) ? obj.analyticsEvents : [],
      settings: obj.settings,
      _auth: {
        sessions: Array.isArray(obj._auth?.sessions)
          ? obj._auth.sessions.filter((s) => s.expiresAt > Date.now())
          : [],
        credentials: obj._auth?.credentials ?? null,
      },
    };
  } catch {
    return createEmptyStore();
  }
}

export async function writeRemoteStore(payload: RemoteStorePayload): Promise<void> {
  const creds = getRedisCredentials();
  if (!creds) {
    throw new Error(
      'External cloud database not configured. Connect Upstash Redis / Vercel KV in Vercel project environment variables.'
    );
  }

  const bounded: RemoteStorePayload = {
    ...payload,
    updatedAt: new Date().toISOString(),
    analyticsEvents: (payload.analyticsEvents || []).slice(0, MAX_ANALYTICS_EVENTS),
    _auth: {
      sessions: (payload._auth?.sessions || [])
        .filter((s) => s.expiresAt > Date.now())
        .slice(-10),
      credentials: payload._auth?.credentials ?? null,
    },
  };

  // Use official Upstash REST command array format: POST / with ["SET", key, value]
  const res = await fetch(creds.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(['SET', STORE_KEY, JSON.stringify(bounded)]),
  });

  if (!res.ok) {
    throw new Error(`Storage write failed (${res.status})`);
  }
}
