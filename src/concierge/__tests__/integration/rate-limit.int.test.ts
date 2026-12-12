/**
 * Shared rate limiting on real Postgres: the counter all instances share. Concurrency is the point, so the
 * concurrent test fires requests in parallel through separate pool connections.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '@/lib/db';
import { rateLimitShared } from '@/lib/rate-limit';
import { resetDb } from './helpers';
import { GET as retention } from '@/app/api/v1/cron/retention/route';

beforeEach(async () => {
  await resetDb();
});

describe('shared rate limit (Postgres)', () => {
  it('allows up to the limit, then refuses, within one window', async () => {
    const results = [];
    for (let i = 0; i < 4; i++) results.push(await rateLimitShared({ key: 't:seq', limit: 3, windowMs: 60_000 }));
    expect(results.map((r) => r.allowed)).toEqual([true, true, true, false]);
    expect(results.map((r) => r.remaining)).toEqual([2, 1, 0, 0]);
    expect(results[3].resetAt).toBeGreaterThan(Date.now());
  });

  it('counts concurrent requests exactly: no two take the last slot', async () => {
    const results = await Promise.all(Array.from({ length: 20 }, () => rateLimitShared({ key: 't:concurrent', limit: 5, windowMs: 60_000 })));
    expect(results.filter((r) => r.allowed)).toHaveLength(5);
    const row = await db.rateLimit.findUniqueOrThrow({ where: { key: 't:concurrent' } });
    expect(row.count).toBe(20);
  });

  it('starts a fresh window once the old one has passed', async () => {
    await rateLimitShared({ key: 't:window', limit: 1, windowMs: 1_000 });
    expect((await rateLimitShared({ key: 't:window', limit: 1, windowMs: 1_000 })).allowed).toBe(false);
    await new Promise((r) => setTimeout(r, 1_100));
    expect((await rateLimitShared({ key: 't:window', limit: 1, windowMs: 1_000 })).allowed).toBe(true);
  });

  it('keeps separate budgets per key', async () => {
    await rateLimitShared({ key: 't:a', limit: 1, windowMs: 60_000 });
    expect((await rateLimitShared({ key: 't:b', limit: 1, windowMs: 60_000 })).allowed).toBe(true);
  });

  it('the retention job prunes expired windows only', async () => {
    await db.rateLimit.create({ data: { key: 't:old', count: 3, resetAt: new Date(Date.now() - 60_000) } });
    await db.rateLimit.create({ data: { key: 't:live', count: 1, resetAt: new Date(Date.now() + 60_000) } });
    const res = await retention(new Request('http://localhost:3000/api/v1/cron/retention', { headers: { authorization: 'Bearer cron-test-secret' } }), { params: Promise.resolve({}) });
    expect((await res.json()).rateLimitWindowsPruned).toBe(1);
    expect((await db.rateLimit.findMany()).map((r) => r.key)).toEqual(['t:live']);
  });
});
