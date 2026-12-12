/**
 * Admin authentication and role-based access control.
 *
 * Users are configured in CONCIERGE_ADMIN_USERS (JSON array of
 * { email, role: "admin" | "viewer", passwordHash }), hashes produced by
 * `npm run concierge:hash-password`. Sessions are HMAC-signed, httpOnly,
 * SameSite=Strict cookies valid for 8 hours. No admin route is reachable
 * without a valid session; mutating routes require the "admin" role.
 */
import { createHmac, randomBytes, scryptSync } from 'node:crypto';
import { cookies } from 'next/headers';
import { conciergeConfig } from './config';
import { safeEqual } from './security';

export type Role = 'admin' | 'viewer';
export interface AdminSession { email: string; role: Role; exp: number }

export const ADMIN_COOKIE = 'jabady_admin';
const SESSION_HOURS = 8;

export function hashPassword(password: string, salt = randomBytes(16).toString('hex')): string {
  const hash = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, salt, hash] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !hash) return false;
  const candidate = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString('hex');
  return safeEqual(candidate, hash);
}

function users(): { email: string; role: Role; passwordHash: string }[] {
  try {
    const parsed = JSON.parse(conciergeConfig().admin.users || '[]') as { email: string; role: Role; passwordHash: string }[];
    return parsed.filter((u) => u.email && (u.role === 'admin' || u.role === 'viewer') && u.passwordHash);
  } catch {
    return [];
  }
}

function secret(): string {
  const s = conciergeConfig().admin.sessionSecret;
  if (s.length < 32) throw new Error('CONCIERGE_ADMIN_SESSION_SECRET must be at least 32 characters');
  return s;
}

const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('base64url');

export function createSessionValue(email: string, role: Role, now = Date.now()): string {
  const payload = Buffer.from(JSON.stringify({ email, role, exp: now + SESSION_HOURS * 3_600_000 })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function parseSessionValue(value: string | undefined, now = Date.now()): AdminSession | null {
  if (!value) return null;
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  try {
    if (!safeEqual(sig, sign(payload))) return null;
    const s = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AdminSession;
    if (s.exp < now) return null;
    // The user must still exist with the same role: removing a user revokes their sessions.
    const u = users().find((x) => x.email === s.email);
    return u && u.role === s.role ? s : null;
  } catch {
    return null;
  }
}

/** Constant-time-ish login: always runs a hash, even for unknown users. */
export function authenticate(email: string, password: string): AdminSession | null {
  const u = users().find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
  const ok = verifyPassword(password, u?.passwordHash ?? hashPassword('decoy-password'));
  return u && ok ? { email: u.email, role: u.role, exp: Date.now() + SESSION_HOURS * 3_600_000 } : null;
}

export async function currentAdmin(): Promise<AdminSession | null> {
  if (!conciergeConfig().admin.sessionSecret) return null;
  const store = await cookies();
  return parseSessionValue(store.get(ADMIN_COOKIE)?.value);
}

export function sessionCookie(value: string) {
  return {
    name: ADMIN_COOKIE,
    value,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge: SESSION_HOURS * 3600,
  };
}

/** Route guard: returns the session or null; mutations pass role "admin". */
export async function requireAdmin(role: Role = 'viewer'): Promise<AdminSession | null> {
  const s = await currentAdmin();
  if (!s) return null;
  if (role === 'admin' && s.role !== 'admin') return null;
  return s;
}
