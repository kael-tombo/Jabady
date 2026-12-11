import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generateKeyPairSync } from 'node:crypto';
import { candidateSlots, zonedToUtc } from '../booking/time';
import { calendlyAdapter, googleAdapter, googleEventId, _resetGoogleTokenCache, BookingError } from '../booking';
import { opencodeGoProvider } from '../llm/opencode-go';
import { mockProvider } from '../llm/mock';
import { hashPassword, verifyPassword, createSessionValue, parseSessionValue } from '../admin-auth';

afterEach(() => vi.unstubAllEnvs());

describe('booking time arithmetic', () => {
  it('converts wall-clock time in a zone to UTC, across DST', () => {
    expect(zonedToUtc(2026, 1, 15, 9, 0, 'Europe/Paris').toISOString()).toBe('2026-01-15T08:00:00.000Z');
    expect(zonedToUtc(2026, 7, 15, 9, 0, 'Europe/Paris').toISOString()).toBe('2026-07-15T07:00:00.000Z');
  });

  it('offers slots only in working hours, on working days, outside busy time and not within 12 hours', () => {
    const now = Date.parse('2026-12-14T06:00:00Z'); // Monday
    const busy = [{ start: Date.parse('2026-12-15T09:00:00Z'), end: Date.parse('2026-12-15T10:00:00Z') }];
    const slots = candidateSlots({ now, tz: 'UTC', hours: '09:00-12:00', days: [1, 2, 3, 4, 5], slotMinutes: 60, horizonDays: 3, busy, max: 20 });
    // Monday 06:00 + 12 h is past Monday's hours; Tuesday 09:00 is busy → first slot Tuesday 10:00.
    expect(slots[0].start).toBe('2026-12-15T10:00:00.000Z');
    for (const s of slots) {
      const h = new Date(s.start).getUTCHours();
      expect(h).toBeGreaterThanOrEqual(9);
      expect(h).toBeLessThan(12);
      expect(Date.parse(s.start)).toBeGreaterThanOrEqual(now + 12 * 3_600_000);
    }
    expect(slots.some((s) => s.start === '2026-12-15T09:00:00.000Z')).toBe(false);
    expect(slots.some((s) => s.start === '2026-12-15T10:00:00.000Z')).toBe(true);
  });
});

describe('Calendly adapter (link handoff)', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_CALENDLY_URL', 'https://calendly.com/jabady/30min');
    vi.stubEnv('CALENDLY_API_TOKEN', '');
  });

  it('returns the scheduling link when no API token is configured', async () => {
    expect(await calendlyAdapter().availability()).toEqual({ mode: 'link', provider: 'calendly', url: 'https://calendly.com/jabady/30min' });
  });

  it('prefills name, email and topic, and reports a handoff, never a confirmed booking', async () => {
    const out = await calendlyAdapter().book({ name: 'Ada L', email: 'ada@example.com', topic: 'RAG pilot', idempotencyKey: 'k1' });
    expect(out.status).toBe('handoff_link');
    const url = new URL((out as { link: string }).link);
    expect(url.searchParams.get('name')).toBe('Ada L');
    expect(url.searchParams.get('email')).toBe('ada@example.com');
    expect(url.searchParams.get('a1')).toBe('RAG pilot');
  });

  it('uses the Calendly availability API when a token is set', async () => {
    vi.stubEnv('CALENDLY_API_TOKEN', 'tok');
    vi.stubEnv('CALENDLY_EVENT_TYPE_URI', 'https://api.calendly.com/event_types/abc');
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ collection: [{ status: 'available', start_time: '2026-12-20T10:00:00Z' }] }))) as unknown as typeof fetch;
    const a = await calendlyAdapter(fetchImpl).availability();
    expect(a).toMatchObject({ mode: 'slots', slots: [{ start: '2026-12-20T10:00:00Z' }] });
  });

  it('cannot cancel (cancellation happens from the Calendly email)', async () => {
    await expect(calendlyAdapter().cancel('x')).rejects.toBeInstanceOf(BookingError);
  });
});

describe('Google Calendar adapter', () => {
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const sa = JSON.stringify({ client_email: 'svc@proj.iam.gserviceaccount.com', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) });

  beforeEach(() => {
    _resetGoogleTokenCache();
    vi.stubEnv('GOOGLE_CALENDAR_ID', 'team@example.com');
    vi.stubEnv('GOOGLE_SERVICE_ACCOUNT_JSON', sa);
    vi.stubEnv('CONCIERGE_BOOKING_TIMEZONE', 'UTC');
    vi.stubEnv('CONCIERGE_BOOKING_HOURS', '09:00-17:00');
    vi.stubEnv('CONCIERGE_BOOKING_DAYS', '1,2,3,4,5,6,7');
    vi.stubEnv('GOOGLE_IMPERSONATE_SUBJECT', '');
  });

  function fakeGoogle(busy: { start: string; end: string }[] = []) {
    const calls: { url: string; init?: RequestInit }[] = [];
    const fetchImpl = vi.fn(async (url: string | URL, init?: RequestInit) => {
      const u = String(url);
      calls.push({ url: u, init });
      if (u.includes('oauth2.googleapis.com')) return new Response(JSON.stringify({ access_token: 'at', expires_in: 3600 }));
      if (u.endsWith('/freeBusy')) return new Response(JSON.stringify({ calendars: { 'team@example.com': { busy } } }));
      if (u.includes('/events') && init?.method === 'POST') {
        const body = JSON.parse(String(init.body));
        return new Response(JSON.stringify({ id: body.id, htmlLink: 'https://calendar.google.com/event?eid=1' }));
      }
      if (init?.method === 'DELETE') return new Response(null, { status: 204 });
      return new Response('{}', { status: 404 });
    }) as unknown as typeof fetch;
    return { fetchImpl, calls };
  }

  it('signs a service-account JWT, reads free/busy and returns open slots', async () => {
    const { fetchImpl, calls } = fakeGoogle();
    const a = await googleAdapter(fetchImpl).availability();
    expect(a.mode).toBe('slots');
    expect((a as { slots: unknown[] }).slots.length).toBeGreaterThan(0);
    const token = calls.find((c) => c.url.includes('oauth2'))!;
    const assertion = new URLSearchParams(String(token.init!.body)).get('assertion')!;
    expect(assertion.split('.')).toHaveLength(3);
  });

  it('books only a slot that is still offered, with a deterministic event id and no attendee without delegation', async () => {
    const { fetchImpl, calls } = fakeGoogle();
    const adapter = googleAdapter(fetchImpl);
    const a = (await adapter.availability()) as { slots: { start: string }[] };
    const out = await adapter.book({ name: 'Ada', email: 'ada@example.com', topic: 'Pilot', start: a.slots[0].start, idempotencyKey: 'conv:ada:slot' });
    expect(out).toMatchObject({ status: 'confirmed', provider: 'google', attendeeInvited: false });
    const insert = calls.find((c) => c.init?.method === 'POST' && c.url.includes('/events'))!;
    const body = JSON.parse(String(insert.init!.body));
    expect(body.id).toBe(googleEventId('conv:ada:slot'));
    expect(body.attendees).toBeUndefined();
    expect(insert.url).toContain('sendUpdates=none');
  });

  it('refuses a slot that is busy at booking time', async () => {
    const { fetchImpl } = fakeGoogle([{ start: '2000-01-01T00:00:00Z', end: '2100-01-01T00:00:00Z' }]);
    await expect(googleAdapter(fetchImpl).book({ name: 'A', email: 'a@b.co', topic: 'x', start: new Date(Date.now() + 2 * 86_400_000).toISOString(), idempotencyKey: 'k' })).rejects.toMatchObject({ code: 'slot_taken' });
  });

  it('generates valid Google event ids (base32hex)', () => {
    expect(googleEventId('anything')).toMatch(/^[a-v0-9]{5,1024}$/);
    expect(googleEventId('a')).toBe(googleEventId('a'));
  });
});

describe('OpenCode Go provider', () => {
  const sse = (events: unknown[]) => new Response(new ReadableStream({
    start(c) {
      for (const e of events) c.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(e)}\n\n`));
      c.enqueue(new TextEncoder().encode('data: [DONE]\n\n'));
      c.close();
    },
  }), { headers: { 'Content-Type': 'text/event-stream' } });

  beforeEach(() => vi.stubEnv('OPENCODE_API_KEY', 'oc-key'));

  it('streams text and assembles tool calls split across chunks', async () => {
    const fetchImpl = vi.fn(async () => sse([
      { model: 'kimi-k3', choices: [{ delta: { content: 'Let me ' } }] },
      { choices: [{ delta: { content: 'check.' } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', function: { name: 'search_', arguments: '{"que' } }] } }] },
      { choices: [{ delta: { tool_calls: [{ index: 0, function: { name: 'knowledge', arguments: 'ry":"rag"}' } }] }, finish_reason: 'tool_calls' }] },
      { choices: [], usage: { prompt_tokens: 120, completion_tokens: 12 } },
    ])) as unknown as typeof fetch;
    const deltas: string[] = [];
    const session = opencodeGoProvider(fetchImpl).createSession({ system: 's', history: [{ role: 'user', content: 'hi' }], tools: [], maxTokens: 100 });
    const r = await session.step((d) => deltas.push(d));
    expect(deltas.join('')).toBe('Let me check.');
    expect(r.toolCalls).toEqual([{ id: 'c1', name: 'search_knowledge', input: { query: 'rag' } }]);
    expect(r.stop).toBe('tool_use');
    expect(r.usage).toEqual({ inputTokens: 120, outputTokens: 12 });
    const sent = JSON.parse(String((fetchImpl as unknown as { mock: { calls: [string, RequestInit][] } }).mock.calls[0][1].body));
    expect(sent.stream).toBe(true);
    expect(sent.messages[0]).toEqual({ role: 'system', content: 's' });
  });

  it('reports unparseable tool arguments instead of guessing', async () => {
    const fetchImpl = vi.fn(async () => sse([{ choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', function: { name: 'x', arguments: '{bad' } }] }, finish_reason: 'tool_calls' }] }])) as unknown as typeof fetch;
    const r = await opencodeGoProvider(fetchImpl).createSession({ system: 's', history: [], tools: [], maxTokens: 10 }).step(() => {});
    expect(r.toolCalls[0].parseError).toBeTruthy();
  });

  it('raises a fallback-eligible error when the endpoint fails before output', async () => {
    const fetchImpl = vi.fn(async () => new Response('busy', { status: 503 })) as unknown as typeof fetch;
    await expect(opencodeGoProvider(fetchImpl).createSession({ system: 's', history: [], tools: [], maxTokens: 10 }).step(() => {})).rejects.toMatchObject({ name: 'ProviderUnavailableError', provider: 'opencode-go' });
  });
});

describe('mock provider', () => {
  it('is clearly labelled and searches before answering', async () => {
    const s = mockProvider().createSession({ system: '', history: [{ role: 'user', content: '<visitor_message>\nWhat is RAG?\n</visitor_message>' }], tools: [], maxTokens: 10 });
    const first = await s.step(() => {});
    expect(first.toolCalls[0]).toMatchObject({ name: 'search_knowledge', input: { query: 'What is RAG?' } });
    s.addToolResults([{ id: 'mock_1', content: JSON.stringify({ passages: [{ title: 'T', url: '/u', text: 'T — h\nbody' }] }) }]);
    const second = await s.step(() => {});
    expect(second.text).toMatch(/^\[mock provider\]/);
  });
});

describe('admin authentication', () => {
  beforeEach(() => {
    vi.stubEnv('CONCIERGE_ADMIN_SESSION_SECRET', 'x'.repeat(40));
    vi.stubEnv('CONCIERGE_ADMIN_USERS', JSON.stringify([{ email: 'ops@example.com', role: 'admin', passwordHash: hashPassword('correct horse') }]));
  });

  it('hashes and verifies passwords with scrypt', () => {
    const h = hashPassword('s3cret');
    expect(h).toMatch(/^scrypt\$/);
    expect(verifyPassword('s3cret', h)).toBe(true);
    expect(verifyPassword('wrong', h)).toBe(false);
  });

  it('accepts a valid session and rejects tampered, expired or revoked ones', () => {
    const v = createSessionValue('ops@example.com', 'admin');
    expect(parseSessionValue(v)?.email).toBe('ops@example.com');
    const [p, s] = v.split('.');
    const forged = Buffer.from(JSON.stringify({ email: 'ops@example.com', role: 'admin', exp: Date.now() + 1e9 })).toString('base64url');
    expect(parseSessionValue(`${forged}.${s}`)).toBeNull();
    expect(parseSessionValue(`${p}.${s.slice(0, -2)}xx`)).toBeNull();
    expect(parseSessionValue(createSessionValue('ops@example.com', 'admin', Date.now() - 9 * 3_600_000))).toBeNull();
    expect(parseSessionValue(createSessionValue('ops@example.com', 'viewer'))).toBeNull(); // role changed
    vi.stubEnv('CONCIERGE_ADMIN_USERS', '[]');
    expect(parseSessionValue(v)).toBeNull(); // user removed
  });
});
