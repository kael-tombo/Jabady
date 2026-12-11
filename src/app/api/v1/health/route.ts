import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { json } from '@/concierge/http';
import { conciergeConfig } from '@/concierge/config';
import { providerChain } from '@/concierge/llm';
import { lexicalIndex } from '@/concierge/knowledge/retrieve';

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
  const providers = providerChain().map((p) => ({ id: p.id, model: p.model, mock: p.id === 'mock' }));
  const status = database === 'ok' && providers.length ? 'ok' : 'degraded';
  return json({
    status,
    backend: 'nextjs',
    enabled: cfg.enabled,
    database,
    llm: { chain: providers },
    knowledge: { corpusChunks: lexicalIndex().index.size, indexedChunks, embeddedChunks, embeddings: cfg.embeddings.provider === 'none' ? 'not configured (lexical retrieval)' : cfg.embeddings.model },
    booking: cfg.booking.provider,
    email: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM),
    time: new Date().toISOString(),
  }, rid, { status: status === 'ok' ? 200 : 503 });
}, { requireEnabled: false });
