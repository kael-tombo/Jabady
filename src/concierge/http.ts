/**
 * HTTP helpers for the /api/v1 concierge routes: request ids, JSON errors,
 * origin checks (CORS allowlist), and rate limiting.
 */
import { NextResponse } from 'next/server';
import { site } from '@/config/site';
import { getClientIP, rateLimitShared } from '@/lib/rate-limit';
import { conciergeConfig, isLoopbackHost } from './config';

export function requestId(request: Request): string {
  const incoming = request.headers.get('x-request-id');
  return incoming && /^[A-Za-z0-9-]{8,64}$/.test(incoming) ? incoming : crypto.randomUUID();
}

export function allowedOrigin(request: Request): string | null {
  const origin = request.headers.get('origin');
  if (!origin) return null;
  const allowed = new Set([site.url, ...conciergeConfig().security.allowedOrigins]);
  if (process.env.NODE_ENV !== 'production') {
    allowed.add('http://localhost:3000');
    allowed.add('http://127.0.0.1:3000');
  }
  // Same-origin requests (preview deployments) are always allowed.
  const host = request.headers.get('host');
  if (host && (origin === `https://${host}` || origin === `http://${host}`)) return origin;
  return allowed.has(origin) ? origin : null;
}

/**
 * Rejects cross-site browser requests from origins not on the allowlist.
 * Requests with no Origin header (server-to-server, curl) pass; they still
 * need the visitor token for anything private.
 */
export function originGuard(request: Request, rid: string): NextResponse | null {
  if (!request.headers.get('origin')) return null;
  return allowedOrigin(request) ? null : error(403, 'origin_not_allowed', 'Origin not allowed', rid);
}

export function corsHeaders(request: Request): Record<string, string> {
  const origin = allowedOrigin(request);
  return origin
    ? {
        'Access-Control-Allow-Origin': origin,
        Vary: 'Origin',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, Idempotency-Key, X-Request-Id',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
        'Access-Control-Max-Age': '600',
      }
    : {};
}

export function json(body: unknown, rid: string, init: { status?: number; headers?: Record<string, string> } = {}) {
  return NextResponse.json(body, {
    status: init.status ?? 200,
    headers: { 'X-Request-Id': rid, 'Cache-Control': 'no-store', ...init.headers },
  });
}

export function error(status: number, code: string, message: string, rid: string, extra: Record<string, unknown> = {}, headers: Record<string, string> = {}) {
  return json({ error: { code, message, requestId: rid, ...extra } }, rid, { status, headers });
}

export async function limit(request: Request, bucket: string, max: number, windowMs: number, rid: string): Promise<NextResponse | null> {
  const r = await rateLimitShared({ key: `concierge:${bucket}:${getClientIP(request)}`, limit: max, windowMs });
  if (r.allowed) return null;
  const retry = Math.max(1, Math.ceil((r.resetAt - Date.now()) / 1000));
  return error(429, 'rate_limited', 'Too many requests. Please wait a moment.', rid, { retryAfter: retry }, { 'Retry-After': String(retry) });
}

export async function readJson(request: Request, maxBytes = 32_000): Promise<unknown> {
  const len = Number(request.headers.get('content-length') ?? '0');
  if (len > maxBytes) throw new BodyError('Request body too large');
  const text = await request.text();
  if (text.length > maxBytes) throw new BodyError('Request body too large');
  try {
    return JSON.parse(text);
  } catch {
    throw new BodyError('Invalid JSON body');
  }
}

/**
 * While the internal development route is on, only someone at this machine may chat: `next dev` also listens on the
 * local network, and a tunnel would put it on the internet. Null in every other configuration.
 */
export function internalDevGuard(request: Request, rid: string): NextResponse | null {
  const cfg = conciergeConfig();
  if (cfg.llm.provider !== 'central-brain' || !cfg.centralBrain.internalDev) return null;
  const hosts = [request.headers.get('host') ?? '', ...(request.headers.get('x-forwarded-host')?.split(',') ?? [])];
  const local = hosts.every((h) => {
    try {
      return isLoopbackHost(new URL(`http://${h.trim()}`).hostname);
    } catch {
      return false;
    }
  });
  return local ? null : error(403, 'internal_dev_only', 'This assistant is in internal testing and answers only on the machine it runs on.', rid);
}

export class BodyError extends Error {}

export function enabledGuard(rid: string): NextResponse | null {
  return conciergeConfig().enabled ? null : error(503, 'concierge_disabled', 'The assistant is not enabled on this deployment.', rid);
}
