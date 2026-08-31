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
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  });
}

async function callRoute(body: unknown, ip = `127.0.0.${Math.floor(Math.random() * 255 + 1)}`) {
  const { POST } = await import('@/app/api/contact/route');
  // Cast: NextRequest vs Request — Request is the runtime base; cast is fine for tests.
  return POST(makeRequest(body, ip) as unknown as Parameters<typeof POST>[0]);
}

// ── Reset module state between tests ────────────────────────────────────────
beforeEach(async () => {
  vi.resetModules();
  // Re-import to ensure fresh mock state after resetModules.
  const db = await import('@/lib/db');
  (db.db.lead.create as ReturnType<typeof vi.fn>).mockClear().mockResolvedValue({ id: 'lead_1' });
  (db.db.lead.count as ReturnType<typeof vi.fn>).mockClear();
  const email = await import('@/lib/email');
  (email.notifyNewLead as ReturnType<typeof vi.fn>).mockClear().mockResolvedValue(undefined);
  (email.sendEmail as ReturnType<typeof vi.fn>).mockClear().mockResolvedValue({ success: true });
});

describe('POST /api/contact', () => {
  it('returns 400 when required fields are missing', async () => {
    const res = await callRoute({ name: 'Jane' }); // missing email + message
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/required/i);
    expect(json.success).toBeUndefined();
  });

  it('returns 400 when email is present but invalid', async () => {
    const res = await callRoute({
      name: 'Jane',
      email: 'not-an-email',
      message: 'Hello there',
    });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/valid email/i);
  });

  it('returns 400 when message is missing but name + email present', async () => {
    const res = await callRoute({ name: 'Jane', email: 'jane@example.com' });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/required/i);
  });

  it('silently succeeds (200) when the honeypot field is filled', async () => {
    const res = await callRoute({
      name: 'Bot',
      email: 'bot@example.com',
      message: 'spam',
      website: 'https://spam.example',
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);

    // DB and email should NOT have been called for honeypot hits
    const db = await import('@/lib/db');
    expect(db.db.lead.create).not.toHaveBeenCalled();
    const email = await import('@/lib/email');
    expect(email.notifyNewLead).not.toHaveBeenCalled();
  });

  it('creates a lead and notifies the team on a valid submission', async () => {
    const res = await callRoute({
      name: 'Jane Doe',
      email: 'JANE@Example.com',
      company: 'Acme',
      phone: '+1 555 0100',
      message: 'I would love a consultation.',
    });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.message).toMatch(/24 hours/i);

    const db = await import('@/lib/db');
    expect(db.db.lead.create).toHaveBeenCalledTimes(1);
    const createArgs = (db.db.lead.create as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(createArgs.data.name).toBe('Jane Doe');
    // Email must be normalized to lowercase
    expect(createArgs.data.email).toBe('jane@example.com');
    expect(createArgs.data.type).toBe('contact');

    const email = await import('@/lib/email');
    expect(email.notifyNewLead).toHaveBeenCalledTimes(1);
    const notifyArgs = (email.notifyNewLead as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(notifyArgs.name).toBe('Jane Doe');
    expect(notifyArgs.type).toBe('contact');
  });

  it('marks leads as type "consultation" when preferredDate is provided', async () => {
    const res = await callRoute({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'I want to book a call',
      preferredDate: '2025-01-01',
      preferredTime: '10:00',
    });
    expect(res.status).toBe(200);

    const db = await import('@/lib/db');
    const createArgs = (db.db.lead.create as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(createArgs.data.type).toBe('consultation');
    expect(createArgs.data.preferredDate).toBe('2025-01-01');
    expect(createArgs.data.preferredTime).toBe('10:00');
  });

  it('returns 429 when the rate limit is exceeded', async () => {
    const ip = '10.10.10.10';
    // limit is 5 per 10 minutes — exhaust it with valid payloads
    for (let i = 0; i < 5; i++) {
      const ok = await callRoute(
        { name: 'Jane', email: 'jane@example.com', message: `msg ${i}` },
        ip,
      );
      expect(ok.status).toBe(200);
    }
    // 6th should be blocked
    const blocked = await callRoute(
      { name: 'Jane', email: 'jane@example.com', message: 'too many' },
      ip,
    );
    expect(blocked.status).toBe(429);
    const json = await blocked.json();
    expect(json.error).toMatch(/too many/i);
    // Retry-After header should be present
    expect(blocked.headers.get('Retry-After')).toBeTruthy();
  });

  it('returns 500 if the database throws', async () => {
    const db = await import('@/lib/db');
    (db.db.lead.create as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error('DB connection failed'),
    );
    const res = await callRoute({
      name: 'Jane',
      email: 'jane@example.com',
      message: 'hi',
    });
    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.error).toMatch(/something went wrong/i);
  });

  it('rejects oversized name/email fields', async () => {
    const long = 'a'.repeat(201);
    const res = await callRoute({
      name: long,
      email: 'jane@example.com',
      message: 'hi',
    });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/length/i);
  });

  it('rejects messages exceeding the maximum length', async () => {
    const res = await callRoute({
      name: 'Jane',
      email: 'jane@example.com',
      message: 'x'.repeat(10_001),
    });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.error).toMatch(/maximum length/i);
  });
});
