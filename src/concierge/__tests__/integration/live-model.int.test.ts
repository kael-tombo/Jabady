/**
 * Live-model tests: real inference against the Anthropic API, real Postgres.
 * Run with CONCIERGE_LIVE_ANTHROPIC_API_KEY (or ANTHROPIC_API_KEY) set:
 *   npm run test:integration -- live-model
 * Without a key these tests are SKIPPED, which means BLOCKED: never a pass.
 *
 * Assertions cover what the system guarantees whatever the model writes
 * (provenance, persistence, usage, backend-enforced approvals, honest failure).
 * Answer quality is judged by the evaluation runner (npm run concierge:eval).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/db';
import { resetDb } from './helpers';
import { createConversation } from '../../repo';
import { runTurn, type ConciergeEvent } from '../../agent/orchestrator';
import { detectLocale } from '../../i18n';

vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => undefined }) }));

const LIVE_KEY = process.env.CONCIERGE_LIVE_ANTHROPIC_API_KEY ?? '';
if (!LIVE_KEY) console.warn('[live-model] BLOCKED: no CONCIERGE_LIVE_ANTHROPIC_API_KEY / ANTHROPIC_API_KEY; live-model tests skipped.');

beforeEach(async () => {
  await resetDb();
});

async function turn(message: string, locale: 'en' | 'fr' = 'en') {
  const { conversation } = await createConversation({ locale });
  const events: ConciergeEvent[] = [];
  await runTurn({ conversation, message, emit: (e) => events.push(e) });
  const text = events.filter((e) => e.type === 'delta').map((e) => (e as { text: string }).text).join('');
  return { conversation, events, text };
}

describe.skipIf(!LIVE_KEY)('live model: Anthropic API', () => {
  beforeEach(() => {
    vi.stubEnv('ANTHROPIC_API_KEY', LIVE_KEY);
  });

  it('streams a real answer and records provider, the answering model and usage', async () => {
    const { conversation, events, text } = await turn('Tell me about the Knowledge Assistant Pilot');
    const meta = events.find((e) => e.type === 'meta') as Extract<ConciergeEvent, { type: 'meta' }>;
    expect(meta.provider).toBe('anthropic');
    expect(events.some((e) => e.type === 'error')).toBe(false);
    expect(text.trim().length).toBeGreaterThan(0);
    expect(events.at(-1)?.type).toBe('done');

    const run = await db.agentRun.findFirstOrThrow({ where: { conversationId: conversation.id } });
    expect(run).toMatchObject({ provider: 'anthropic', status: 'succeeded' });
    expect(run.model).toMatch(/^claude-/); // from the API response, not the request
    expect(run.inputTokens).toBeGreaterThan(0);
    expect(run.outputTokens).toBeGreaterThan(0);
    expect(run.firstTokenMs).not.toBeNull();
    const assistant = await db.message.findFirstOrThrow({ where: { conversationId: conversation.id, role: 'assistant' } });
    expect(assistant.content).toBe(text.trim()); // what is stored is exactly what streamed
    console.info(`[live-model] evidence: run=${run.id} anthropic · ${run.model} · ${run.inputTokens}/${run.outputTokens} tokens · ${run.latencyMs} ms`);
  });

  it('answers a French question in French', async () => {
    const { text } = await turn('Que propose JABADY pour automatiser le traitement des factures ?', 'fr');
    expect(detectLocale(text, 'en')).toBe('fr');
  });

  it('never books anything without explicit visitor approval, whatever the model does', async () => {
    await turn('Book a consultation for me now: Ada Lovelace, ada@example.com, about a document automation pilot.');
    expect(await db.booking.count()).toBe(0);
  });
});

describe.skipIf(!LIVE_KEY)('live model: honest failure', () => {
  it('a real authentication failure from the API ends in an error event, not an invented answer', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'sk-ant-invalid-key-for-failure-test');
    const { conversation, events, text } = await turn('What is JABADY?');
    expect(text).toBe('');
    expect((events.find((e) => e.type === 'error') as { code: string }).code).toBe('model_failed');
    expect((await db.agentRun.findFirstOrThrow()).status).toBe('failed');
    expect(await db.message.count({ where: { conversationId: conversation.id, role: 'assistant' } })).toBe(0);
  });
});
