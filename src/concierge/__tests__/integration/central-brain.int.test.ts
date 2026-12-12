/**
 * CENTRAL-BRAIN as the concierge's brain (ADR-0002), against real services. Nothing is imitated.
 *
 *  1. Tool callback (always runs; real Postgres, real HMAC): the endpoint CENTRAL-BRAIN calls. Shows that a signed
 *     call goes through the same policy as the direct path, that approval tools never act, that a replay runs
 *     nothing, and that unsigned or cross-conversation calls are refused.
 *  2. Platform (needs a running CENTRAL-BRAIN and a project for Jabady; skipped otherwise):
 *       CENTRAL_BRAIN_TEST_URL, CENTRAL_BRAIN_TEST_API_KEY, CENTRAL_BRAIN_TEST_SIGNING_SECRET
 *     and CENTRAL_BRAIN_TEST_ROUTE, saying what the platform's route really is:
 *       invalid-key  its provider key is deliberately invalid: the provider's real refusal must surface as an
 *                    honest failure, with no answer stored;
 *       live         its provider key is real: a real answer must stream, with the routed model and real usage.
 */
import { createHmac } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/db';
import { resetDb } from './helpers';
import { createConversation } from '../../repo';
import { runTurn, type ConciergeEvent } from '../../agent/orchestrator';
import { BrainClient } from '../../brain/client';
import { POST as toolRoute } from '@/app/api/v1/brain/tool/route';

vi.mock('next/headers', () => ({ cookies: async () => ({ get: () => undefined }) }));

const SECRET = 'cbs_integration_signing_secret';
const LIVE = {
  url: process.env.CENTRAL_BRAIN_TEST_URL ?? '',
  apiKey: process.env.CENTRAL_BRAIN_TEST_API_KEY ?? '',
  secret: process.env.CENTRAL_BRAIN_TEST_SIGNING_SECRET ?? '',
  route: process.env.CENTRAL_BRAIN_TEST_ROUTE ?? '',
};
const platformAvailable = Boolean(LIVE.url && LIVE.apiKey && LIVE.secret);

function useBrain(o: { url: string; apiKey: string; secret: string }) {
  vi.stubEnv('CONCIERGE_BRAIN', 'central-brain');
  vi.stubEnv('CENTRAL_BRAIN_URL', o.url);
  vi.stubEnv('CENTRAL_BRAIN_API_KEY', o.apiKey);
  vi.stubEnv('CENTRAL_BRAIN_SIGNING_SECRET', o.secret);
  vi.stubEnv('CENTRAL_BRAIN_CALLBACK_BASE_URL', 'https://jabady.vercel.app');
}

beforeEach(async () => {
  vi.unstubAllEnvs();
  await resetDb();
});

async function turnFixture() {
  const { conversation } = await createConversation({ locale: 'en' });
  const run = await db.agentRun.create({ data: { conversationId: conversation.id, backend: 'nextjs', provider: 'central-brain', model: 'jabady-concierge-turn@v1' } });
  return { conversation, run };
}

function signedCall(body: Record<string, unknown>, opts: { secret?: string; age?: number } = {}) {
  const raw = JSON.stringify(body);
  const ts = String(Math.floor(Date.now() / 1000) - (opts.age ?? 0));
  const sig = createHmac('sha256', opts.secret ?? SECRET).update(`${ts}.${raw}`).digest('hex');
  return new Request('http://localhost:3000/api/v1/brain/tool', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-cb-signature': sig, 'x-cb-timestamp': ts },
    body: raw,
  });
}
const ctx = { params: Promise.resolve({}) };
const toolCall = (conversationId: string, runId: string, tool: string, input: unknown, key = `k-${Math.random()}`) => ({
  idempotencyKey: key, tenant: conversationId, runId: 'run_platform', stepId: 'answer', tool, input, correlationId: runId,
});

describe('tool callback from CENTRAL-BRAIN', () => {
  beforeEach(() => useBrain({ url: 'http://central-brain.test:8787', apiKey: 'cbp_x', secret: SECRET }));

  it('runs a read tool through the policy and returns the text the model reads', async () => {
    const { conversation, run } = await turnFixture();
    const res = await toolRoute(signedCall(toolCall(conversation.id, run.id, 'get_company_profile', {})), ctx);
    expect(res.status).toBe(200);
    expect(await res.text()).not.toMatch(/^ERROR/);
    expect(await db.toolExecution.count({ where: { agentRunId: run.id, tool: 'get_company_profile', status: 'succeeded' } })).toBe(1);
  });

  it('an approval tool only creates an approval request, and its card reaches the turn', async () => {
    const { conversation, run } = await turnFixture();
    const res = await toolRoute(signedCall(toolCall(conversation.id, run.id, 'book_consultation', { name: 'Ada', email: 'ada@example.com', topic: 'Pilot' })), ctx);
    expect(await res.text()).toMatch(/NOT EXECUTED YET/);
    expect(await db.booking.count()).toBe(0);
    expect(await db.approvalRequest.count({ where: { conversationId: conversation.id, status: 'pending' } })).toBe(1);
    const stored = await db.idempotencyKey.findFirst({ where: { scope: `brain-run:${run.id}` } });
    expect((stored?.response as { card?: { type: string } }).card?.type).toBe('approval');
  });

  it('a replay with the same idempotency key runs nothing again', async () => {
    const { conversation, run } = await turnFixture();
    const body = toolCall(conversation.id, run.id, 'book_consultation', { name: 'Ada', email: 'ada@example.com', topic: 'Pilot' }, 'same-key');
    const first = await (await toolRoute(signedCall(body), ctx)).text();
    const second = await (await toolRoute(signedCall(body), ctx)).text();
    expect(second).toBe(first);
    expect(await db.approvalRequest.count()).toBe(1);
    expect(await db.toolExecution.count()).toBe(1);
  });

  it('a turn flagged as injection may only read', async () => {
    const { conversation, run } = await turnFixture();
    const res = await toolRoute(signedCall({ ...toolCall(conversation.id, run.id, 'book_consultation', { name: 'Ada', email: 'ada@example.com', topic: 'Pilot' }), correlationId: `${run.id}:restricted` }), ctx);
    expect(await res.text()).toMatch(/^ERROR: This action is not available/);
    expect(await db.approvalRequest.count()).toBe(0);
  });

  it('refuses unsigned, wrongly signed and stale calls, running nothing', async () => {
    const { conversation, run } = await turnFixture();
    const body = toolCall(conversation.id, run.id, 'get_company_profile', {});
    const unsigned = new Request('http://localhost:3000/api/v1/brain/tool', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    expect((await toolRoute(unsigned, ctx)).status).toBe(401);
    expect((await toolRoute(signedCall(body, { secret: 'another-secret' }), ctx)).status).toBe(401);
    expect((await toolRoute(signedCall(body, { age: 600 }), ctx)).status).toBe(401);
    expect(await db.toolExecution.count()).toBe(0);
  });

  it('refuses a call naming a turn of another conversation', async () => {
    const a = await turnFixture();
    const b = await turnFixture();
    const res = await toolRoute(signedCall(toolCall(b.conversation.id, a.run.id, 'get_company_profile', {})), ctx);
    expect(res.status).toBe(403);
    expect(await db.toolExecution.count()).toBe(0);
  });

  it('does not exist when CENTRAL-BRAIN is not the selected brain', async () => {
    vi.stubEnv('CONCIERGE_BRAIN', 'anthropic');
    const { conversation, run } = await turnFixture();
    expect((await toolRoute(signedCall(toolCall(conversation.id, run.id, 'get_company_profile', {})), ctx)).status).toBe(404);
  });
});

describe.skipIf(!platformAvailable)('against a running CENTRAL-BRAIN', () => {
  beforeEach(() => useBrain(LIVE));

  it('is ready and routes this project only to commercial models', async () => {
    const client = new BrainClient({ baseUrl: LIVE.url, apiKey: LIVE.apiKey });
    expect((await client.healthCheck()).ok).toBe(true);
    const routes = await client.discoverModels();
    expect(routes.some((r) => r.tier === 'strong')).toBe(true);
    for (const r of routes) expect(r.licence).toBe('commercial');
  });

  it.runIf(LIVE.route === 'invalid-key')('a provider refusal is an honest failure: no answer, run failed, reason recorded', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    const events: ConciergeEvent[] = [];
    await runTurn({ conversation, message: 'What services does Jabady offer?', emit: (e) => events.push(e) });

    expect(events.filter((e) => e.type === 'delta')).toEqual([]);
    expect(events.at(-1)).toMatchObject({ type: 'error', code: 'model_failed' });
    expect(await db.message.count({ where: { conversationId: conversation.id, role: 'assistant' } })).toBe(0);
    const run = await db.agentRun.findFirstOrThrow({ where: { conversationId: conversation.id } });
    expect(run.status).toBe('failed');
    expect(run.provider).toBe('central-brain');
    expect(run.error).toMatch(/CENTRAL-BRAIN run \S+ failed/);
  });

  it.runIf(LIVE.route === 'live')('streams a real answer with the routed model and real usage', async () => {
    const { conversation } = await createConversation({ locale: 'en' });
    const events: ConciergeEvent[] = [];
    await runTurn({ conversation, message: 'In one sentence: what does Jabady do?', emit: (e) => events.push(e) });

    expect(events.some((e) => e.type === 'delta')).toBe(true);
    expect(events.at(-1)?.type).toBe('done');
    const run = await db.agentRun.findFirstOrThrow({ where: { conversationId: conversation.id } });
    expect(run.status).toBe('succeeded');
    expect(run.model).toMatch(/^[\w-]+\/\S+$/); // runtime/model as the platform routed it
    expect(run.inputTokens).toBeGreaterThan(0);
    expect(run.outputTokens).toBeGreaterThan(0);
  });
});
