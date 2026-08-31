import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';

describe('rateLimit', () => {
  let rateLimit: typeof import('@/lib/rate-limit').rateLimit;
  let getClientIP: typeof import('@/lib/rate-limit').getClientIP;
  let cleanupRateLimit: typeof import('@/lib/rate-limit').cleanupRateLimit;

  beforeEach(async () => {
    vi.resetModules();
    vi.useFakeTimers();
    const mod = await import('@/lib/rate-limit');
    rateLimit = mod.rateLimit;
    getClientIP = mod.getClientIP;
    cleanupRateLimit = mod.cleanupRateLimit;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('allows requests within the limit', () => {
    const result1 = rateLimit({ key: 'test-allow', limit: 5, windowMs: 10_000 });
    const result2 = rateLimit({ key: 'test-allow', limit: 5, windowMs: 10_000 });
    const result3 = rateLimit({ key: 'test-allow', limit: 5, windowMs: 10_000 });

    expect(result1.allowed).toBe(true);
    expect(result1.remaining).toBe(4);
    expect(result2.allowed).toBe(true);
    expect(result2.remaining).toBe(3);
    expect(result3.allowed).toBe(true);
    expect(result3.remaining).toBe(2);
  });

  it('blocks requests once the limit is reached', () => {
    const key = 'test-block';
    const limit = 3;

    // Use up the entire budget
    for (let i = 0; i < limit; i++) {
      const r = rateLimit({ key, limit, windowMs: 10_000 });
      expect(r.allowed).toBe(true);
    }

    // Next request should be blocked
    const blocked = rateLimit({ key, limit, windowMs: 10_000 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);

    // Subsequent requests remain blocked within the same window
    const blockedAgain = rateLimit({ key, limit, windowMs: 10_000 });
    expect(blockedAgain.allowed).toBe(false);
  });

  it('resets after the window expires', () => {
    const key = 'test-reset';
    const limit = 2;
    const windowMs = 10_000;

    // Exhaust the limit
    rateLimit({ key, limit, windowMs });
    rateLimit({ key, limit, windowMs });
    const blocked = rateLimit({ key, limit, windowMs });
    expect(blocked.allowed).toBe(false);

    // Advance time past the window
    vi.advanceTimersByTime(windowMs + 1);

    // Should be allowed again with fresh budget
    const afterReset = rateLimit({ key, limit, windowMs });
    expect(afterReset.allowed).toBe(true);
    expect(afterReset.remaining).toBe(limit - 1);
  });

  it('returns a future resetAt timestamp when blocked', () => {
    const key = 'test-resetat';
    const limit = 1;
    const windowMs = 30_000;
    const now = Date.now();

    rateLimit({ key, limit, windowMs });
    const blocked = rateLimit({ key, limit, windowMs });

    expect(blocked.allowed).toBe(false);
    expect(blocked.resetAt).toBeGreaterThan(now);
    // resetAt should be roughly now + windowMs
    expect(blocked.resetAt).toBeLessThanOrEqual(now + windowMs + 50);
  });

  it('isolates rate-limit buckets by key', () => {
    const limit = 1;
    const windowMs = 10_000;

    const a = rateLimit({ key: 'ip-A', limit, windowMs });
    const b = rateLimit({ key: 'ip-B', limit, windowMs });
    const aBlocked = rateLimit({ key: 'ip-A', limit, windowMs });
    const bAllowed = rateLimit({ key: 'ip-B', limit, windowMs });

    expect(a.allowed).toBe(true);
    expect(b.allowed).toBe(true);
    expect(aBlocked.allowed).toBe(false);
    expect(bAllowed.allowed).toBe(false); // B's second request hits its own limit
  });

  describe('getClientIP', () => {
    it('reads x-forwarded-for header first', () => {
      const req = new Request('https://example.com', {
        headers: {
          'x-forwarded-for': '203.0.113.7, 70.41.3.18',
          'x-real-ip': '10.0.0.1',
        },
      });
      expect(getClientIP(req)).toBe('203.0.113.7');
    });

    it('falls back to x-real-ip when x-forwarded-for is absent', () => {
      const req = new Request('https://example.com', {
        headers: { 'x-real-ip': '198.51.100.42' },
      });
      expect(getClientIP(req)).toBe('198.51.100.42');
    });

    it('returns "unknown" when no proxy headers are present', () => {
      const req = new Request('https://example.com');
      expect(getClientIP(req)).toBe('unknown');
    });
  });

  describe('cleanupRateLimit', () => {
    it('removes expired entries from the buckets', () => {
      const limit = 1;
      const windowMs = 5_000;

      rateLimit({ key: 'cleanup-1', limit, windowMs });
      rateLimit({ key: 'cleanup-2', limit, windowMs });

      // Advance past expiry
      vi.advanceTimersByTime(windowMs + 100);
      cleanupRateLimit();

      // After cleanup, requests should start fresh again
      const r1 = rateLimit({ key: 'cleanup-1', limit, windowMs });
      const r2 = rateLimit({ key: 'cleanup-2', limit, windowMs });
      expect(r1.allowed).toBe(true);
      expect(r1.remaining).toBe(limit - 1);
      expect(r2.allowed).toBe(true);
      expect(r2.remaining).toBe(limit - 1);
    });
  });
});
