/**
 * Rate limiting.
 *
 * rateLimitShared() is the one routes use: a fixed-window counter in Postgres (table rate_limits), so every Vercel
 * instance counts against the same budget. One atomic upsert per request; no extra service.
 *
 * rateLimit() is the in-memory counter. It only counts per instance, so it is the fallback when the database is
 * unreachable (limits stay on, just weaker) rather than the primary limiter.
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateLimitEntry>();

interface RateLimitOptions {
  /** Unique key — usually IP + route name */
  key: string;
  /** Maximum requests allowed within the window */
  limit: number;
  /** Window size in milliseconds */
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export function rateLimit({ key, limit, windowMs }: RateLimitOptions): RateLimitResult {
  const now = Date.now();
  const bucketKey = `${key}`;
  const entry = buckets.get(bucketKey);

  // No existing entry OR window has expired — start fresh
  if (!entry || entry.resetAt <= now) {
    const newEntry: RateLimitEntry = {
      count: 1,
      resetAt: now + windowMs,
    };
    buckets.set(bucketKey, newEntry);
    return {
      allowed: true,
      remaining: limit - 1,
      resetAt: newEntry.resetAt,
    };
  }

  // Existing entry within window
  if (entry.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: entry.resetAt,
    };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: limit - entry.count,
    resetAt: entry.resetAt,
  };
}

/** Get client IP from request, accounting for common proxy headers */
export function getClientIP(request: Request): string {
  const headers = new Headers(request.headers);
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const real = headers.get('x-real-ip');
  if (real) return real;
  return 'unknown';
}

/** Prune expired entries periodically (call from any API route) */
export function cleanupRateLimit(): void {
  const now = Date.now();
  for (const [key, entry] of buckets.entries()) {
    if (entry.resetAt <= now) {
      buckets.delete(key);
    }
  }
}

/**
 * Shared fixed-window limiter (Postgres). The upsert is atomic, so concurrent requests from many instances cannot
 * both take the last slot. Falls back to the per-instance limiter if the database fails, and logs that it did.
 */
export async function rateLimitShared({ key, limit, windowMs }: RateLimitOptions): Promise<RateLimitResult> {
  try {
    const { db } = await import('@/lib/db');
    const rows = await db.$queryRaw<{ count: number; reset_at: Date }[]>`
      INSERT INTO rate_limits (key, count, reset_at)
      VALUES (${key}, 1, now() + make_interval(secs => ${windowMs / 1000}))
      ON CONFLICT (key) DO UPDATE SET
        count    = CASE WHEN rate_limits.reset_at <= now() THEN 1 ELSE rate_limits.count + 1 END,
        reset_at = CASE WHEN rate_limits.reset_at <= now() THEN EXCLUDED.reset_at ELSE rate_limits.reset_at END
      RETURNING count, reset_at`;
    const { count, reset_at } = rows[0];
    return { allowed: count <= limit, remaining: Math.max(0, limit - count), resetAt: reset_at.getTime() };
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', message: 'shared rate limit unavailable, using per-instance limit', error: err instanceof Error ? err.message : String(err) }));
    return rateLimit({ key, limit, windowMs });
  }
}
