import { z } from 'zod';
import { db } from '@/lib/db';
import { route } from '@/concierge/route';
import { error } from '@/concierge/http';
import { conciergeConfig } from '@/concierge/config';
import { BRAIN_SIGNATURE_HEADER, BRAIN_TIMESTAMP_HEADER, verifyBrainSignature } from '@/concierge/brain/client';
import { findToolResult, readEffects, storeToolResult } from '@/concierge/brain/effects';
import { executeToolCall } from '@/concierge/agent/policy';
import { CitationRegistry, type CitedPassage } from '@/concierge/agent/citations';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** CENTRAL-BRAIN's ToolCall (packages/contracts). */
const ToolCall = z.object({
  idempotencyKey: z.string().min(1).max(300),
  tenant: z.string().min(1).max(200),
  runId: z.string().min(1),
  stepId: z.string().min(1),
  tool: z.string().min(1).max(64),
  input: z.unknown(),
  correlationId: z.string().min(1).max(200),
});

/**
 * POST /api/v1/brain/tool — a concierge tool called by CENTRAL-BRAIN on behalf of a visitor turn (ADR-0002).
 *
 * Trust comes only from the signature (HMAC with the project's signing secret, 5-minute window). The call then goes
 * through the same policy as the direct path: consent for conditional tools, an approval card for approval tools,
 * read-only for a turn flagged as a likely injection. The turn is Jabady's own agent run, named by correlationId,
 * and must belong to the tenant (conversation) the platform names, so a call cannot reach another conversation.
 * Replays with the same idempotency key return the first result and run nothing.
 *
 * The body returned is the text the model reads, as the platform passes it on.
 */
export const POST = route(async (request, { rid }) => {
  const cfg = conciergeConfig().centralBrain;
  if (conciergeConfig().llm.provider !== 'central-brain' || cfg.problem) return error(404, 'not_found', 'Not found', rid);

  const raw = await request.text();
  const signed = verifyBrainSignature({
    secret: cfg.signingSecret,
    rawBody: raw,
    signature: request.headers.get(BRAIN_SIGNATURE_HEADER),
    timestamp: request.headers.get(BRAIN_TIMESTAMP_HEADER),
  });
  if (!signed) return error(401, 'bad_signature', 'Invalid or expired signature', rid);

  const call = ToolCall.parse(JSON.parse(raw));
  const [runId, flag] = call.correlationId.split(':');
  const run = await db.agentRun.findUnique({ where: { id: runId }, select: { id: true, conversationId: true, conversation: { select: { locale: true } } } });
  if (!run || run.conversationId !== call.tenant) return error(403, 'wrong_turn', 'This call does not belong to that conversation', rid);

  const earlier = await findToolResult(call.idempotencyKey);
  if (earlier) return text(earlier.modelContent, earlier.isError);

  const locale = run.conversation.locale === 'fr' ? 'fr' : 'en';
  // Numbers 1..topK belong to the passages already in the turn; continue after them and after earlier tool calls.
  const cited = (await readEffects(run.id, new Set())).flatMap((e) => (e.sources ?? []) as CitedPassage[]);
  const citations = new CitationRegistry(conciergeConfig().retrieval.topK + 1, cited);
  const r = await executeToolCall(
    { name: call.tool, input: call.input },
    { conversationId: run.conversationId, locale, runId: run.id, citations },
    { restricted: flag === 'restricted' },
  );
  const stored = await storeToolResult(call.idempotencyKey, run.id, {
    tool: call.tool, status: r.status, card: r.card, sources: r.sources, modelContent: r.modelContent, isError: r.isError,
  });
  return text(stored.modelContent, stored.isError);
});

/** 200 either way: an error the model should read and act on (consent, invalid input) is still a delivered result. */
function text(content: string, isError: boolean) {
  return new Response(isError ? `ERROR: ${content}` : content, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
}
