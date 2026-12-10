import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('@/lib/db', () => ({ db: { lead: { create: vi.fn() } } }));
vi.mock('@/lib/email', () => ({ notifyNewLead: vi.fn() }));

const valid = {
  name: 'Jane Doe',
  email: 'Jane@Example.com',
  company: 'Acme Industrial',
  projectType: 'Enterprise AI system',
  challenge: 'We need a knowledge assistant over 20 years of maintenance manuals.',
  timeline: 'Within 3 months',
};

async function call(body: unknown, ip = `10.0.0.${Math.floor(Math.random() * 250 + 1)}`) {
  const { POST } = await import('@/app/api/contact/route');
  const req = new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return POST(req as unknown as Parameters<typeof POST>[0]);
}

async function mocks() {
  const { db } = await import('@/lib/db');
  const email = await import('@/lib/email');
  return {
    create: db.lead.create as unknown as ReturnType<typeof vi.fn>,
    notify: email.notifyNewLead as unknown as ReturnType<typeof vi.fn>,
  };
}

beforeEach(async () => {
  vi.resetModules();
  delete process.env.TURNSTILE_SECRET_KEY;
  const m = await mocks();
  m.create.mockReset().mockResolvedValue({ id: 'lead_1' });
  m.notify.mockReset().mockResolvedValue({ success: true });
});

describe('POST /api/contact', () => {
  it('rejects malformed JSON', async () => {
    const res = await call('{not json');
    expect(res.status).toBe(400);
  });

  it('returns field errors for missing required fields', async () => {
    const res = await call({ name: 'Jane' });
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(Object.keys(json.fields)).toEqual(
      expect.arrayContaining(['email', 'company', 'projectType', 'challenge', 'timeline']),
    );
  });

  it('rejects an unknown project type', async () => {
    const res = await call({ ...valid, projectType: 'Hack the planet' });
    expect(res.status).toBe(400);
    expect((await res.json()).fields.projectType).toBeDefined();
  });

  it('stores and notifies on a valid submission, normalizing email', async () => {
    const res = await call(valid);
    expect(res.status).toBe(200);
    const m = await mocks();
    expect(m.create).toHaveBeenCalledTimes(1);
    const data = m.create.mock.calls[0][0].data;
    expect(data.email).toBe('jane@example.com');
    expect(data.message).toContain('Project type: Enterprise AI system');
    expect(m.notify).toHaveBeenCalledTimes(1);
  });

  it('succeeds when the database fails but email delivery works', async () => {
    const m = await mocks();
    m.create.mockRejectedValue(new Error('read-only filesystem'));
    const res = await call(valid);
    expect(res.status).toBe(200);
  });

  it('succeeds when stored even if email is not configured', async () => {
    const m = await mocks();
    m.notify.mockResolvedValue({ success: false, skipped: true });
    const res = await call(valid);
    expect(res.status).toBe(200);
  });

  it('returns 503 when the lead cannot be captured by any channel', async () => {
    const m = await mocks();
    m.create.mockRejectedValue(new Error('db down'));
    m.notify.mockResolvedValue({ success: false, skipped: true });
    const res = await call(valid);
    expect(res.status).toBe(503);
  });

  it('silently accepts honeypot submissions without storing them', async () => {
    const res = await call({ ...valid, website: 'http://spam.example' });
    expect(res.status).toBe(200);
    const m = await mocks();
    expect(m.create).not.toHaveBeenCalled();
  });

  it('requires a Turnstile token when Turnstile is configured', async () => {
    process.env.TURNSTILE_SECRET_KEY = 'secret';
    const res = await call(valid);
    expect(res.status).toBe(400);
    delete process.env.TURNSTILE_SECRET_KEY;
  });

  it('rate-limits repeated submissions from one IP', async () => {
    const ip = '192.168.50.1';
    for (let i = 0; i < 5; i++) await call(valid, ip);
    const res = await call(valid, ip);
    expect(res.status).toBe(429);
  });
});
