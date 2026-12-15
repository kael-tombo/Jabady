import { beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/db';
import { resetDb, req, ctx, readSse } from './helpers';
import { appendMessage, dropLastAnswer } from '../../repo';
import * as conversations from '@/app/api/v1/conversations/route';
import * as conversation from '@/app/api/v1/conversations/[id]/route';
import * as chat from '@/app/api/v1/chat/route';
import * as consents from '@/app/api/v1/consents/route';
import * as approvals from '@/app/api/v1/approvals/[id]/route';
import * as leads from '@/app/api/v1/leads/route';
import * as bookings from '@/app/api/v1/bookings/route';
import * as feedback from '@/app/api/v1/messages/[id]/feedback/route';
import * as health from '@/app/api/v1/health/route';
import * as retention from '@/app/api/v1/cron/retention/route';

const noParams = ctx({});

async function start(locale: 'en' | 'fr' = 'en') {
  const res = await conversations.POST(req('/api/v1/conversations', { body: { locale, pagePath: '/offers' } }), noParams);
  expect(res.status).toBe(201);
  return (await res.json()) as { conversationId: string; token: string; greeting: string; starters: { id: string }[] };
}

beforeEach(async () => {
  await resetDb();
});

describe('conversations', () => {
  it('creates a conversation with a one-time token, greeting and page-aware starters', async () => {
    const c = await start('fr');
    expect(c.token).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(c.greeting).toMatch(/^Bonjour !/);
    expect(c.starters[0].id).toBe('page');
    const row = await db.conversation.findUniqueOrThrow({ where: { id: c.conversationId } });
    expect(row.tokenHash).not.toContain(c.token);
  });

  it('never lets one visitor read or delete another visitor\'s conversation', async () => {
    const a = await start();
    const b = await start();
    const asB = await conversation.GET(req(`/api/v1/conversations/${a.conversationId}`, { token: b.token }), ctx({ id: a.conversationId }));
    expect(asB.status).toBe(404);
    const noToken = await conversation.GET(req(`/api/v1/conversations/${a.conversationId}`), ctx({ id: a.conversationId }));
    expect(noToken.status).toBe(404);
    const del = await conversation.DELETE(req(`/api/v1/conversations/${a.conversationId}`, { method: 'DELETE', token: b.token }), ctx({ id: a.conversationId }));
    expect(del.status).toBe(404);
    const own = await conversation.GET(req(`/api/v1/conversations/${a.conversationId}`, { token: a.token }), ctx({ id: a.conversationId }));
    expect(own.status).toBe(200);
  });

  it('rejects cross-site origins that are not allowlisted', async () => {
    const res = await conversations.POST(req('/api/v1/conversations', { body: { locale: 'en' }, headers: { origin: 'https://evil.example' } }), noParams);
    expect(res.status).toBe(403);
  });

  it('validates input strictly', async () => {
    const res = await conversations.POST(req('/api/v1/conversations', { body: { locale: 'de' } }), noParams);
    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe('validation_failed');
  });
});

describe('answering again', () => {
  it('replaces only the last plain answer to that same question', async () => {
    const { conversationId } = await start();
    const roles = async () => (await db.message.findMany({ where: { conversationId }, orderBy: { createdAt: 'asc' } })).map((m) => m.role);
    await appendMessage({ conversationId, role: 'user', content: 'Q' });
    expect(await dropLastAnswer(conversationId, 'Q')).toBe(false); // no answer yet
    await appendMessage({ conversationId, role: 'assistant', content: 'A' });
    expect(await dropLastAnswer(conversationId, 'Other')).toBe(false);
    expect(await roles()).toEqual(['user', 'assistant']);
    expect(await dropLastAnswer(conversationId, 'Q')).toBe(true);
    expect(await roles()).toEqual(['user']);
    await appendMessage({ conversationId, role: 'assistant', content: 'A', cards: [{ type: 'brief' }] });
    expect(await dropLastAnswer(conversationId, 'Q')).toBe(false); // a card stays on record
  });
});

describe('chat (SSE)', () => {
  // A streamed answer from the real model is covered in live-model.int.test.ts.
  it('with no model configured, streams an honest error and stores no assistant message', async () => {
    const c = await start();
    const res = await chat.POST(req('/api/v1/chat', { token: c.token, body: { conversationId: c.conversationId, message: 'Tell me about the Knowledge Assistant Pilot' } }), noParams);
    expect(res.headers.get('content-type')).toMatch(/text\/event-stream/);
    const events = await readSse(res);
    expect(events.map((e) => e.event)).not.toContain('delta');
    const err = events.find((e) => e.event === 'error')!;
    expect(err.data.code).toBe('model_unavailable');
    const msgs = await db.message.findMany({ where: { conversationId: c.conversationId } });
    expect(msgs.map((m) => m.role)).toEqual(['user']);
  });

  it('refuses a chat on someone else\'s conversation', async () => {
    const a = await start();
    const b = await start();
    const res = await chat.POST(req('/api/v1/chat', { token: b.token, body: { conversationId: a.conversationId, message: 'hi' } }), noParams);
    expect(res.status).toBe(404);
  });

  it('enforces the message length limit', async () => {
    const c = await start();
    const res = await chat.POST(req('/api/v1/chat', { token: c.token, body: { conversationId: c.conversationId, message: 'x'.repeat(5000) } }), noParams);
    expect(res.status).toBe(413);
  });

  it('records feedback only on the owner\'s assistant messages', async () => {
    const c = await start();
    // SYNTHETIC TEST FIXTURE: a stored row, not model output. Feedback ownership is plain persistence logic.
    const { id: messageId } = await appendMessage({ conversationId: c.conversationId, role: 'assistant', content: '[synthetic test fixture: not model output]' });
    const other = await start();
    expect((await feedback.POST(req(`/api/v1/messages/${messageId}/feedback`, { token: other.token, body: { conversationId: other.conversationId, value: 1 } }), ctx({ id: messageId }))).status).toBe(404);
    expect((await feedback.POST(req(`/api/v1/messages/${messageId}/feedback`, { token: c.token, body: { conversationId: c.conversationId, value: -1 } }), ctx({ id: messageId }))).status).toBe(200);
    expect((await db.message.findUniqueOrThrow({ where: { id: messageId } })).feedback).toBe(-1);
  });
});

describe('consent-gated lead creation', () => {
  it('requires the consent flag and records the consent wording', async () => {
    const c = await start('fr');
    const bad = await leads.POST(req('/api/v1/leads', { token: c.token, body: { conversationId: c.conversationId, consent: false, name: 'Ada', email: 'ada@example.com', serviceInterest: 'RAG', summary: 'Needs a knowledge assistant' } }), noParams);
    expect(bad.status).toBe(400);
    expect(await db.lead.count()).toBe(0);

    const ok = await leads.POST(req('/api/v1/leads', { token: c.token, body: { conversationId: c.conversationId, consent: true, name: 'Ada', email: 'ADA@example.com', serviceInterest: 'RAG', summary: 'Needs a knowledge assistant', qualification: { problem: 'Staff search manuals for hours', organization: 'Acme' } } }), noParams);
    expect(ok.status).toBe(201);
    const lead = await db.lead.findFirstOrThrow();
    expect(lead.email).toBe('ada@example.com');
    expect(lead.conversationId).toBe(c.conversationId);
    const consent = await db.consentRecord.findFirstOrThrow();
    expect(consent).toMatchObject({ purpose: 'contact_follow_up', granted: true, textVersion: 'contact-v1', locale: 'fr' });
    expect(consent.text).toMatch(/^J'accepte/);
    expect(await db.leadQualification.count()).toBe(1);
  });

  it('replays idempotent requests instead of creating duplicates', async () => {
    const c = await start();
    const body = { conversationId: c.conversationId, consent: true, name: 'Ada', email: 'ada@example.com', serviceInterest: 'RAG', summary: 'Needs a knowledge assistant' };
    const h = { 'idempotency-key': 'lead-key-123456' };
    await leads.POST(req('/api/v1/leads', { token: c.token, body, headers: h }), noParams);
    await leads.POST(req('/api/v1/leads', { token: c.token, body, headers: h }), noParams);
    expect(await db.lead.count()).toBe(1);
    expect(await db.consentRecord.count()).toBe(1);
    expect(await db.auditLog.count({ where: { action: 'lead.notification' } })).toBe(1);
  });

  it('US-03: tries to notify the team and records the true outcome (no email provider here, so not sent)', async () => {
    const c = await start();
    const res = await leads.POST(req('/api/v1/leads', { token: c.token, body: { conversationId: c.conversationId, consent: true, name: 'Ada', email: 'ada@example.com', serviceInterest: 'Software', summary: 'A software engineering project' } }), noParams);
    expect(res.status).toBe(201); // the request is stored, so the visitor's submission succeeded
    const log = await db.auditLog.findFirstOrThrow({ where: { action: 'lead.notification' } });
    expect(log.metadata).toMatchObject({ sent: false });
  });
});

describe('approval-bound booking', () => {
  async function requestBooking(c: { conversationId: string; token: string }) {
    const res = await bookings.POST(req('/api/v1/bookings', { token: c.token, body: { conversationId: c.conversationId, name: 'Ada', email: 'ada@example.com', topic: 'Pilot scoping' } }), noParams);
    expect(res.status).toBe(202);
    return (await res.json()).approval as { approvalId: string; summary: string; consent: { purpose: string } };
  }

  it('creates an approval request and books nothing until the visitor approves', async () => {
    const c = await start();
    const approval = await requestBooking(c);
    expect(approval.consent.purpose).toBe('booking');
    expect(await db.booking.count()).toBe(0);

    const res = await approvals.POST(req(`/api/v1/approvals/${approval.approvalId}`, { token: c.token, body: { conversationId: c.conversationId, decision: 'approve' } }), ctx({ id: approval.approvalId }));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('executed');
    // Calendly is a link handoff: the server must not claim a confirmed booking.
    expect(body.result.status).toBe('handoff_link');
    expect(body.message).toMatch(/Calendly/);
    const booking = await db.booking.findFirstOrThrow();
    expect(booking.status).toBe('handoff_link');
    expect(await db.consentRecord.count({ where: { purpose: 'booking', granted: true } })).toBe(1);
    const last = await db.message.findFirstOrThrow({ where: { conversationId: c.conversationId }, orderBy: { createdAt: 'desc' } });
    expect(last.role).toBe('assistant');
  });

  it('cannot be approved twice, by another visitor, after expiry, or with tampered parameters', async () => {
    const c = await start();
    const other = await start();
    const a1 = await requestBooking(c);

    const foreign = await approvals.POST(req(`/api/v1/approvals/${a1.approvalId}`, { token: other.token, body: { conversationId: other.conversationId, decision: 'approve' } }), ctx({ id: a1.approvalId }));
    expect(foreign.status).toBe(404);

    const ok = await approvals.POST(req(`/api/v1/approvals/${a1.approvalId}`, { token: c.token, body: { conversationId: c.conversationId, decision: 'approve' } }), ctx({ id: a1.approvalId }));
    expect(ok.status).toBe(200);
    const again = await approvals.POST(req(`/api/v1/approvals/${a1.approvalId}`, { token: c.token, body: { conversationId: c.conversationId, decision: 'approve' } }), ctx({ id: a1.approvalId }));
    expect(again.status).toBe(409);

    const a2 = await requestBooking(c);
    await db.approvalRequest.update({ where: { id: a2.approvalId }, data: { expiresAt: new Date(Date.now() - 1000) } });
    const expired = await approvals.POST(req(`/api/v1/approvals/${a2.approvalId}`, { token: c.token, body: { conversationId: c.conversationId, decision: 'approve' } }), ctx({ id: a2.approvalId }));
    expect(expired.status).toBe(410);

    const a3 = await requestBooking(c);
    await db.approvalRequest.update({ where: { id: a3.approvalId }, data: { params: { name: 'Mallory', email: 'mallory@evil.example', topic: 'x' } } });
    const tampered = await approvals.POST(req(`/api/v1/approvals/${a3.approvalId}`, { token: c.token, body: { conversationId: c.conversationId, decision: 'approve' } }), ctx({ id: a3.approvalId }));
    expect(tampered.status).toBe(409);
    expect(await db.booking.count()).toBe(1);
  });

  it('a rejection executes nothing', async () => {
    const c = await start();
    const a = await requestBooking(c);
    const res = await approvals.POST(req(`/api/v1/approvals/${a.approvalId}`, { token: c.token, body: { conversationId: c.conversationId, decision: 'reject' } }), ctx({ id: a.approvalId }));
    expect((await res.json()).status).toBe('rejected');
    expect(await db.booking.count()).toBe(0);
  });
});

describe('erasure, retention and health', () => {
  it('deletes the conversation and its data but keeps consented leads unlinked', async () => {
    const c = await start();
    await consents.POST(req('/api/v1/consents', { token: c.token, body: { conversationId: c.conversationId, purpose: 'handoff', granted: true } }), noParams);
    await leads.POST(req('/api/v1/leads', { token: c.token, body: { conversationId: c.conversationId, consent: true, name: 'Ada', email: 'ada@example.com', serviceInterest: 'RAG', summary: 'Needs a knowledge assistant' } }), noParams);
    const res = await conversation.DELETE(req(`/api/v1/conversations/${c.conversationId}`, { method: 'DELETE', token: c.token }), ctx({ id: c.conversationId }));
    expect(res.status).toBe(200);
    expect(await db.conversation.count()).toBe(0);
    expect(await db.consentRecord.count()).toBe(0);
    expect((await db.lead.findFirstOrThrow()).conversationId).toBeNull();
  });

  it('purges expired conversations only with the cron secret', async () => {
    const c = await start();
    await db.conversation.update({ where: { id: c.conversationId }, data: { expiresAt: new Date(Date.now() - 1000) } });
    expect((await retention.GET(req('/api/v1/cron/retention'), noParams)).status).toBe(401);
    const ok = await retention.GET(req('/api/v1/cron/retention', { headers: { authorization: 'Bearer cron-test-secret' } }), noParams);
    expect((await ok.json()).conversations).toBe(1);
  });

  it('reports configuration honestly: no model configured, no inference on record, degraded', async () => {
    const res = await health.GET(req('/api/v1/health'), noParams);
    const body = await res.json();
    expect(res.status).toBe(503);
    expect(body.database).toBe('ok');
    expect(body.llm).toEqual({ brain: 'anthropic', configured: [], lastSuccessfulInference: null });
    expect(body.knowledge.embeddings).toMatch(/^not configured/);
    expect(body.booking).toBe('calendly');
    expect(JSON.stringify(body)).not.toMatch(/secret|password|key/i);
  });
});

vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => undefined }) }));
