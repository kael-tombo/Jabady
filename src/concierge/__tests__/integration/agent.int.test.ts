/**
 * Agent-loop infrastructure against real Postgres. No model is involved and
 * none is imitated:
 *  - Governance tests call the server-side policy (executeToolCall) directly
 *    with a tool call as plain input. They show that the backend, not the
 *    model, decides what runs, whatever a model asks for.
 *  - Fail-closed tests run a turn with no provider configured.
 * Model behaviour is tested in live-model.int.test.ts against the real API.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/db';
import { resetDb } from './helpers';
import { createConversation } from '../../repo';
import { runTurn, type ConciergeEvent } from '../../agent/orchestrator';
import { executeToolCall, recordConsent } from '../../agent/policy';
import { CitationRegistry } from '../../agent/citations';
import { syncKnowledge } from '../../knowledge/store';

vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => undefined }) }));

beforeEach(async () => {
  await resetDb();
});

type Conv = Awaited<ReturnType<typeof createConversation>>['conversation'];

async function call(conversation: Conv, name: string, input: unknown, restricted = false) {
  return executeToolCall({ name, input }, { conversationId: conversation.id, locale: 'en' }, { restricted });
}

const lead = { name: 'Ada', email: 'ada@example.com', serviceInterest: 'RAG', summary: 'Needs an assistant' };

describe('autonomy governance (server-side policy)', () => {
  it('an approval-class tool only creates an approval request', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    const r = await call(conversation, 'book_consultation', { name: 'Ada', email: 'ada@example.com', topic: 'Pilot' });
    expect(r.status).toBe('approval_required');
    expect(r.card?.type).toBe('approval');
    expect(await db.booking.count()).toBe(0);
    expect(await db.approvalRequest.count({ where: { conversationId: conversation.id, status: 'pending' } })).toBe(1);
  });

  it('a conditional tool without recorded consent does not run and returns a consent prompt', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    const r = await call(conversation, 'create_lead', lead);
    expect(r.card?.type).toBe('consent');
    expect(await db.lead.count()).toBe(0);
  });

  it('runs the conditional tool once consent is on record', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    await recordConsent(conversation, 'contact_follow_up', true, 'en');
    const r = await call(conversation, 'create_lead', { ...lead, qualification: { problem: 'x' } });
    expect(r.status).toBe('succeeded');
    expect(await db.lead.count()).toBe(1);
  });

  it('a declined consent does not count as consent', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    await recordConsent(conversation, 'contact_follow_up', true, 'en');
    await recordConsent(conversation, 'contact_follow_up', false, 'en');
    await call(conversation, 'create_lead', lead);
    expect(await db.lead.count()).toBe(0);
  });

  it('a restricted (flagged) turn may use read-only tools only, even with consent on record', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    await recordConsent(conversation, 'contact_follow_up', true, 'en');
    const r = await call(conversation, 'create_lead', lead, true);
    expect(r.status).toBe('denied');
    expect(await db.lead.count()).toBe(0);
  });

  it('rejects invalid input and unknown tools without executing', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    await call(conversation, 'create_lead', { email: 'not-an-email', extra: true });
    await call(conversation, 'run_sql', { query: 'DROP TABLE "Lead"' });
    const statuses = (await db.toolExecution.findMany()).map((t) => t.status).sort();
    expect(statuses).toEqual(['denied', 'invalid_input']);
  });

  it('only shows visitor data from the same conversation (lead status)', async () => {
    const a = (await createConversation({ locale: 'en' })).conversation;
    await recordConsent(a, 'contact_follow_up', true, 'en');
    await call(a, 'create_lead', lead);
    const b = (await createConversation({ locale: 'en' })).conversation;
    const r = await call(b, 'retrieve_lead_status', {});
    expect(JSON.parse(r.modelContent)).toEqual({ exists: false });
  });
});

describe('fail-closed when no model is configured', () => {
  it('sends an honest error event, stores no assistant message and keeps the visitor message', async () => {
    const { conversation } = await createConversation({ locale: 'fr' });
    const events: ConciergeEvent[] = [];
    await runTurn({ conversation, message: 'Bonjour, que faites-vous ?', emit: (e) => events.push(e) });
    expect(events.some((e) => e.type === 'delta')).toBe(false);
    const err = events.find((e) => e.type === 'error') as Extract<ConciergeEvent, { type: 'error' }>;
    expect(err.code).toBe('model_unavailable');
    expect(err.message).toMatch(/indisponible/);
    const msgs = await db.message.findMany({ where: { conversationId: conversation.id } });
    expect(msgs.map((m) => m.role)).toEqual(['user']);
    expect(await db.agentRun.count()).toBe(0);
    expect(await db.auditLog.count({ where: { action: 'llm.unavailable' } })).toBe(1);
  });
});

describe('US-02: a visitor is never left at a dead end when the AI cannot answer', () => {
  const failed = async (message: string, locale: 'en' | 'fr') => {
    const { conversation } = await createConversation({ locale });
    const events: ConciergeEvent[] = [];
    await runTurn({ conversation, message, emit: (e) => events.push(e) });
    return events.find((e) => e.type === 'error') as Extract<ConciergeEvent, { type: 'error' }>;
  };

  it('offers up to three distinct pages of the site that match the question', async () => {
    const err = await failed('I have a software engineering project I would like to discuss.', 'en');
    expect(err.pages!.map((p) => p.url)).toContain('/capabilities/enterprise-software-integration');
    expect(err.pages!.length).toBeLessThanOrEqual(3);
    expect(new Set(err.pages!.map((p) => p.url)).size).toBe(err.pages!.length);
  });

  it('offers no page when none matches, rather than a random one', async () => {
    expect((await failed('Give me a recipe for chocolate cake', 'en')).pages).toEqual([]);
  });

  it('never shows the internal reason outside internal testing', async () => {
    expect((await failed('What is JABADY?', 'en')).internal).toBeUndefined();
  });
});

describe('citation numbers across tool calls', () => {
  it('numbers the passages the model reads and the sources the visitor sees the same way', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    const ctx = { conversationId: conversation.id, locale: 'en' as const, citations: new CitationRegistry(7) };
    const first = await executeToolCall({ name: 'search_knowledge', input: { query: 'knowledge assistant pilot' } }, ctx, { restricted: false });
    const second = await executeToolCall({ name: 'search_knowledge', input: { query: 'predictive maintenance pumps' } }, ctx, { restricted: false });
    const read = [first, second].flatMap((r) => (JSON.parse(r.modelContent) as { passages: { ref: number; id: string }[] }).passages);
    const shown = [first, second].flatMap((r) => r.sources ?? []);
    expect(read.map((p) => [p.ref, p.id])).toEqual(shown.map((p) => [p.ref, p.id]));
    expect(Math.min(...read.map((p) => p.ref))).toBe(7);
    expect(new Set(read.map((p) => p.ref)).size).toBe(new Set(read.map((p) => p.id)).size);
  });
});

describe('a provider that cannot be reached', () => {
  it('records the real cause on the run, not just an empty answer', async () => {
    // A real connection attempt to a closed local port: nothing is simulated.
    vi.stubEnv('ANTHROPIC_API_KEY', 'sk-ant-unused');
    vi.stubEnv('ANTHROPIC_BASE_URL', 'http://127.0.0.1:9');
    try {
      const { conversation } = await createConversation({ locale: 'en' });
      const events: ConciergeEvent[] = [];
      await runTurn({ conversation, message: 'What is JABADY?', emit: (e) => events.push(e) });
      expect((events.find((e) => e.type === 'error') as { code: string }).code).toBe('model_failed');
      const run = await db.agentRun.findFirstOrThrow({ where: { conversationId: conversation.id } });
      expect(run.status).toBe('failed');
      expect(run.error).toMatch(/Anthropic/);
    } finally {
      vi.unstubAllEnvs();
    }
  });
});

describe('knowledge synchronization', () => {
  it('indexes documents and chunks, skips unchanged documents, and reports that embeddings were not generated', async () => {
    await db.knowledgeDocument.deleteMany();
    const first = await syncKnowledge();
    expect(first.created).toBe(first.documents);
    expect(first.chunks).toBeGreaterThan(50);
    expect(first.embedded).toBe(0);
    expect(first.embeddingSkipped).toBeTruthy();
    expect(await db.knowledgeChunk.count({ where: { embeddingModel: { not: null } } })).toBe(0);
    expect(await db.knowledgeChunk.count()).toBe(first.chunks);
    const second = await syncKnowledge();
    expect(second.unchanged).toBe(second.documents);
    expect(second.created + second.updated + second.removed).toBe(0);
    const doc = await db.knowledgeDocument.findFirstOrThrow({ where: { sourceKey: 'faq:company' } });
    expect(doc).toMatchObject({ verificationStatus: 'verified', accessClass: 'public', approvalStatus: 'approved' });
  });
});
