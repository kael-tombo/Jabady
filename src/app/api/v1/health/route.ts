import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { json } from '@/concierge/http';
import { conciergeConfig } from '@/concierge/config';
import { providerChain } from '@/concierge/llm';
import { lexicalIndex } from '@/concierge/knowledge/retrieve';
import { searchStatus } from '@/concierge/knowledge/store';
import { attendedRoute, brainClient, closedRoute } from '@/concierge/llm/central-brain';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * GET /api/v1/health — liveness and configuration status. Reports which
 * integrations are live and which are not configured; never reveals secrets.
 */
export const GET = route(async (_request, { rid }) => {
  const cfg = conciergeConfig();
  let database: 'ok' | 'error' = 'ok';
  let indexedChunks = 0;
  let embeddedChunks = 0;
  try {
    const rows = await db.$queryRawUnsafe<{ total: bigint; embedded: bigint }[]>(
      'SELECT count(*) AS total, count(embedding) AS embedded FROM knowledge_chunks',
    );
    indexedChunks = Number(rows[0]?.total ?? 0);
    embeddedChunks = Number(rows[0]?.embedded ?? 0);
  } catch {
    database = 'error';
  }
  const search = database === 'ok' ? await searchStatus().catch(() => null) : null;
  // "Configured" means a key is set, not that the model answers. The only evidence that it answers is the
  // most recent successful run, reported as is. No probe call is made, and nothing here claims "online".
  const configured = providerChain().map((p) => ({ id: p.id, requestedModel: p.model }));
  // Only real brains count: rows written by the mock removed in ADR-0001 are not evidence.
  let lastSuccessfulInference: { at: string; provider: string; model: string } | null = null;
  if (database === 'ok') {
    const last = await db.agentRun.findFirst({ where: { status: 'succeeded', provider: { in: ['anthropic', 'central-brain', 'claude-code'] } }, orderBy: { finishedAt: 'desc' }, select: { finishedAt: true, provider: true, model: true } }).catch(() => null);
    if (last?.finishedAt) lastSuccessfulInference = { at: last.finishedAt.toISOString(), provider: last.provider, model: last.model };
  }
  // With CENTRAL-BRAIN as the brain, its readiness (database reachable) and an open model route are dependency checks, not model calls.
  // The reason can name internal hosts, so it is shown only on the owner's machine.
  let centralBrain: { selected: true; configured: boolean; ready: boolean | null; routeOpen: boolean | null; problem?: string } | undefined;
  if (cfg.llm.provider === 'central-brain') {
    const client = brainClient();
    const [health, mode] = client ? await Promise.all([client.healthCheck(), attendedRoute(client)]) : [null, null];
    const closed = closedRoute(mode);
    centralBrain = {
      selected: true, configured: Boolean(client), ready: health?.ok ?? null, routeOpen: mode ? !closed : null,
      ...(closed && cfg.internalDev ? { problem: closed } : {}),
    };
  }
  const status = database === 'ok' && configured.length && centralBrain?.ready !== false && centralBrain?.routeOpen !== false ? 'ok' : 'degraded';
  return json({
    status,
    backend: 'nextjs',
    enabled: cfg.enabled,
    database,
    llm: { brain: cfg.llm.provider, configured, lastSuccessfulInference, ...(centralBrain ? { centralBrain } : {}) },
    knowledge: { corpusChunks: lexicalIndex().index.size, indexedChunks, embeddedChunks, embeddings: cfg.embeddings.provider === 'none' ? 'not configured (lexical retrieval)' : cfg.embeddings.model, search },
    booking: cfg.booking.provider,
    email: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM),
    time: new Date().toISOString(),
  }, rid, { status: status === 'ok' ? 200 : 503 });
}, { requireEnabled: false });
