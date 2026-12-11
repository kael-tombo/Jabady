/**
 * CENTRAL-BRAIN integration boundary (ADR-0002), without a network or a database: definitions, configuration and
 * fail-closed selection, the signature scheme (real HMAC), and the event-stream parser. Nothing here imitates the
 * platform or a model; runs against the real platform are in integration/central-brain.int.test.ts.
 */
import { createHmac } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { conciergeConfig } from '../config';
import { providerChain } from '../llm';
import { tools } from '../agent/tools';
import { SYSTEM_PROMPT } from '../agent/prompt';
import { parseSse, verifyBrainSignature } from '../brain/client';
import {
  BRAIN_AGENT_ID, BRAIN_DEFINITION_VERSION, BRAIN_TOOL_PATH, brainAgentDefinition, brainInstructions, brainToolDefinitions, brainToolKind, brainWorkflowDefinition,
} from '../brain/definitions';

afterEach(() => vi.unstubAllEnvs());

const brainEnv = () => {
  vi.stubEnv('CONCIERGE_BRAIN', 'central-brain');
  vi.stubEnv('CENTRAL_BRAIN_URL', 'http://central-brain.internal:8787/');
  vi.stubEnv('CENTRAL_BRAIN_API_KEY', 'cbp_test');
  vi.stubEnv('CENTRAL_BRAIN_SIGNING_SECRET', 'cbs_test');
  vi.stubEnv('CENTRAL_BRAIN_CALLBACK_BASE_URL', 'https://jabady.vercel.app/');
};

describe('brain selection', () => {
  it('defaults to the direct Anthropic path (ADR-0001)', () => {
    vi.stubEnv('CONCIERGE_BRAIN', '');
    expect(conciergeConfig().llm.provider).toBe('anthropic');
  });

  it('selects CENTRAL-BRAIN only when it is fully configured', () => {
    brainEnv();
    const cfg = conciergeConfig();
    expect(cfg.llm.provider).toBe('central-brain');
    expect(cfg.centralBrain).toMatchObject({ baseUrl: 'http://central-brain.internal:8787', callbackBaseUrl: 'https://jabady.vercel.app', problem: null });
    expect(providerChain().map((p) => p.id)).toEqual(['central-brain']);
  });

  it('fails closed when CENTRAL-BRAIN is selected but incomplete, even with an Anthropic key', () => {
    brainEnv();
    vi.stubEnv('CENTRAL_BRAIN_SIGNING_SECRET', '');
    vi.stubEnv('CENTRAL_BRAIN_CALLBACK_BASE_URL', '');
    vi.stubEnv('ANTHROPIC_API_KEY', 'sk-ant-present');
    expect(conciergeConfig().centralBrain.problem).toBe('not configured: set CENTRAL_BRAIN_SIGNING_SECRET, CENTRAL_BRAIN_CALLBACK_BASE_URL');
    // No silent substitute: the selected brain is unavailable, so nothing answers.
    expect(providerChain()).toEqual([]);
  });

  it('reports the workflow it runs, not a model it cannot know in advance', () => {
    brainEnv();
    expect(providerChain()[0].model).toBe(`jabady-concierge-turn@v${BRAIN_DEFINITION_VERSION}`);
  });
});

describe('definitions registered in CENTRAL-BRAIN', () => {
  const defs = brainToolDefinitions('https://jabady.vercel.app');

  it('registers every concierge tool, with names the platform accepts', () => {
    expect(defs.map((d) => d.name).sort()).toEqual(tools.map((t) => t.name).sort());
    for (const d of defs) {
      expect(d.name).toMatch(/^[a-z][a-z0-9_]{0,55}$/);
      expect(d.description.length).toBeLessThanOrEqual(2000);
      expect(d.inputSchema.type).toBe('object');
    }
  });

  it('only read-only tools are "read"; consent- and approval-gated tools are "propose"', () => {
    for (const t of tools) {
      const d = defs.find((x) => x.name === t.name)!;
      expect(d.kind).toBe(t.executionClass === 'autonomous' ? 'read' : 'propose');
    }
    expect(brainToolKind('approval')).toBe('propose');
    expect(brainToolKind('something-new')).toBe('propose');
  });

  it('calls back the configured origin, never a guessed host', () => {
    expect(new Set(defs.map((d) => d.endpoint))).toEqual(new Set([`https://jabady.vercel.app${BRAIN_TOOL_PATH}`]));
    expect(JSON.stringify(defs)).not.toMatch(/host\.docker\.internal|localhost|127\.0\.0\.1/);
  });

  it('the agent carries the same system prompt as the direct path, and never retries a streamed answer', () => {
    const agent = brainAgentDefinition();
    expect(brainInstructions().startsWith(SYSTEM_PROMPT)).toBe(true);
    expect(agent.instructions).toBe(brainInstructions());
    expect(agent.tools.sort()).toEqual(tools.map((t) => t.name).sort());
    expect(agent.policies.maxRetries).toBe(0);
    expect(agent.instructions.length).toBeLessThanOrEqual(50_000);
  });

  it('the workflow runs that agent version in one step', () => {
    expect(brainWorkflowDefinition().steps).toEqual([{ id: 'answer', kind: 'agent', agent: { id: BRAIN_AGENT_ID, version: BRAIN_DEFINITION_VERSION }, needs: [] }]);
  });
});

describe('tool-call signatures', () => {
  const secret = 'cbs_signing_secret';
  const body = JSON.stringify({ tool: 'search_knowledge', input: { query: 'services' } });
  const now = 1_800_000_000_000;
  const ts = String(now / 1000);
  const sign = (s: string, t: string, b: string) => createHmac('sha256', s).update(`${t}.${b}`).digest('hex');

  it('accepts a call signed with the project secret', () => {
    expect(verifyBrainSignature({ secret, rawBody: body, signature: sign(secret, ts, body), timestamp: ts, now })).toBe(true);
  });

  it('refuses a changed body, another secret, an old timestamp, or missing headers', () => {
    expect(verifyBrainSignature({ secret, rawBody: body + ' ', signature: sign(secret, ts, body), timestamp: ts, now })).toBe(false);
    expect(verifyBrainSignature({ secret, rawBody: body, signature: sign('other', ts, body), timestamp: ts, now })).toBe(false);
    const old = String(now / 1000 - 301);
    expect(verifyBrainSignature({ secret, rawBody: body, signature: sign(secret, old, body), timestamp: old, now })).toBe(false);
    expect(verifyBrainSignature({ secret, rawBody: body, signature: null, timestamp: ts, now })).toBe(false);
    expect(verifyBrainSignature({ secret: '', rawBody: body, signature: sign('', ts, body), timestamp: ts, now })).toBe(false);
    expect(verifyBrainSignature({ secret, rawBody: body, signature: 'zz', timestamp: ts, now })).toBe(false);
  });
});

describe('event-stream parser', () => {
  const stream = (chunks: string[]) =>
    new ReadableStream<Uint8Array>({
      start(c) {
        for (const x of chunks) c.enqueue(new TextEncoder().encode(x));
        c.close();
      },
    });

  it('parses frames split across chunks, CRLF line ends, comments and multi-line data', async () => {
    const out = [];
    for await (const f of parseSse(stream(['id: 1\nevent: agent.text\nda', 'ta: {"a":1}\n\n: keep-alive\n\n', 'id: 2\r\nevent: run.succeeded\r\ndata: x\r\ndata: y\r\n\r\n']))) out.push(f);
    expect(out).toEqual([
      { id: '1', event: 'agent.text', data: '{"a":1}' },
      { id: '2', event: 'run.succeeded', data: 'x\ny' },
    ]);
  });
});
