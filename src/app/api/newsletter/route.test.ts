import { describe, it, expect, beforeEach, vi } from 'vitest';

// ── Mocks ──────────────────────────────────────────────────────────────────
vi.mock('@/lib/db', () => ({
  db: {
    lead: { create: vi.fn(), count: vi.fn() },
    newsletterSubscriber: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
  },
}));

vi.mock('@/lib/email', () => ({
  sendEmail: vi.fn().mockResolvedValue({ success: true }),
  notifyNewLead: vi.fn().mockResolvedValue(undefined),
}));

// ── Helpers ─────────────────────────────────────────────────────────────────
function makeRequest(body: unknown, ip = '127.0.0.1') {
  return new Request('http://localhost/api/newsletter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

async function callRoute(body: unknown, ip = `10.0.0.${Math.floor(Math.random() * 200) + 1}`) {
  const { POST } = await import('@/app/api/newsletter/route');
  return POST(makeRequest(body, ip) as unknown as Parameters<typeof POST>[0]);
}

// ── Reset module state between tests ────────────────────────────────────────
beforeEach(async () => {
  vi.resetModules();
  const db = await import('@/lib/db');
  (
    db.db.newsletterSubscriber.findUnique as ReturnType<typeof vi.fn>
  ).mockClear().mockResolvedValue(null);
  (
    db.db.newsletterSubscriber.create as ReturnType<typeof vi.fn>
  ).mockClear().mockResolvedValue({ id: 'sub_1' });
  (
    db.db.newsletterSubscriber.update as ReturnType<typeof vi.fn>
  ).mockClear().mockResolvedValue({ id: 'sub_1' });
  const email = await import('@/lib/email');
  (email.sendEmail as ReturnType<typeof vi.fn>).mockClear().mockResolvedValue({ success: true });
  (email.notifyNewLead as ReturnType<typeof vi.fn>).mockClear().mockResolvedValue(undefined);
});

describe('POST /api/newsletter', () => {
  it('returns 400 when email is missing', async () => {
    const res = await callRoute({});
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/valid email/i);
  });

  it('returns 400 for an invalid email format', async () => {
    const res = await callRoute({ email: 'not-an-email' });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/valid email/i);
  });

  it('returns 400 for an email missing the TLD', async () => {
    const res = await callRoute({ email: 'jane@example' });
    expect(res.status).toBe(400);
  });

  it('creates a new subscriber on a valid email and sends a welcome email', async () => {
    const res = await callRoute({ email: 'JANE@Example.com', name: 'Jane' });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.message).toMatch(/subscribed/i);

    const db = await import('@/lib/db');
    expect(db.db.newsletterSubscriber.findUnique).toHaveBeenCalledTimes(1);
    const findArgs = (
      db.db.newsletterSubscriber.findUnique as ReturnType<typeof vi.fn>
    ).mock.calls[0][0];
    // Email must be normalized to lowercase
    expect(findArgs.where.email).toBe('jane@example.com');

    expect(db.db.newsletterSubscriber.create).toHaveBeenCalledTimes(1);
    const createArgs = (
      db.db.newsletterSubscriber.create as ReturnType<typeof vi.fn>
    ).mock.calls[0][0];
    expect(createArgs.data.email).toBe('jane@example.com');
    expect(createArgs.data.name).toBe('Jane');
    // Token must be a non-empty hex-ish string
    expect(typeof createArgs.data.token).toBe('string');
    expect(createArgs.data.token.length).toBeGreaterThan(0);
    expect(createArgs.data.token).not.toMatch(/-/);

    const email = await import('@/lib/email');
    expect(email.sendEmail).toHaveBeenCalledTimes(1);
    const sendArgs = (email.sendEmail as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(sendArgs.to).toBe('jane@example.com');
    expect(sendArgs.subject).toMatch(/Welcome/i);
    // Welcome email should contain the unsubscribe link with the token
    expect(sendArgs.text).toContain(createArgs.data.token);
    expect(sendArgs.headers['List-Unsubscribe']).toContain(createArgs.data.token);
    expect(sendArgs.headers['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
  });

  it('is idempotent when the subscriber already exists and is active', async () => {
    const db = await import('@/lib/db');
    (
      db.db.newsletterSubscriber.findUnique as ReturnType<typeof vi.fn>
    ).mockResolvedValueOnce({ id: 'sub_x', email: 'jane@example.com', status: 'active' });

    const res = await callRoute({ email: 'jane@example.com' });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.message).toMatch(/already subscribed/i);

    // Should not have created a new record nor re-sent the welcome email
    expect(db.db.newsletterSubscriber.create).not.toHaveBeenCalled();
    expect(db.db.newsletterSubscriber.update).not.toHaveBeenCalled();
    const email = await import('@/lib/email');
    expect(email.sendEmail).not.toHaveBeenCalled();
  });

  it('reactivates a previously-unsubscribed user with a "Welcome back" message', async () => {
    const db = await import('@/lib/db');
    (
      db.db.newsletterSubscriber.findUnique as ReturnType<typeof vi.fn>
    ).mockResolvedValueOnce({
      id: 'sub_y',
      email: 'jane@example.com',
      status: 'unsubscribed',
    });

    const res = await callRoute({ email: 'jane@example.com' });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.message).toMatch(/welcome back/i);

    expect(db.db.newsletterSubscriber.update).toHaveBeenCalledTimes(1);
    const updateArgs = (
      db.db.newsletterSubscriber.update as ReturnType<typeof vi.fn>
    ).mock.calls[0][0];
    expect(updateArgs.where.email).toBe('jane@example.com');
    expect(updateArgs.data.status).toBe('active');

    // Should NOT have created a new record (the welcome email only fires for new subs)
    expect(db.db.newsletterSubscriber.create).not.toHaveBeenCalled();
  });

  it('silently succeeds when the honeypot field is filled', async () => {
    const res = await callRoute({
      email: 'bot@example.com',
      website: 'https://spam.example',
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);

    const db = await import('@/lib/db');
    expect(db.db.newsletterSubscriber.findUnique).not.toHaveBeenCalled();
    expect(db.db.newsletterSubscriber.create).not.toHaveBeenCalled();
    const email = await import('@/lib/email');
    expect(email.sendEmail).not.toHaveBeenCalled();
  });

  it('returns 429 when the rate limit is exceeded', async () => {
    const ip = '203.0.113.99';
    // Newsletter rate limit: 3 per 10 minutes
    for (let i = 0; i < 3; i++) {
      const ok = await callRoute({ email: `user${i}@example.com` }, ip);
      expect(ok.status).toBe(200);
    }
    const blocked = await callRoute({ email: 'user3@example.com' }, ip);
    expect(blocked.status).toBe(429);
    const json = await blocked.json();
    expect(json.error).toMatch(/too many/i);
  });

  it('returns 500 if the database throws', async () => {
    const db = await import('@/lib/db');
    (
      db.db.newsletterSubscriber.findUnique as ReturnType<typeof vi.fn>
    ).mockRejectedValueOnce(new Error('DB down'));

    const res = await callRoute({ email: 'jane@example.com' });
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.error).toMatch(/something went wrong/i);
  });
});
