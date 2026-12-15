import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { error, json, limit, readJson } from '@/concierge/http';
import { bearerToken, ownedConversation, withIdempotency } from '@/concierge/repo';
import { decideApproval } from '@/concierge/agent/policy';

export const runtime = 'nodejs';

const body = z.object({ conversationId: z.string().min(10).max(40), decision: z.enum(['approve', 'reject']) }).strict();

const STATUS: Record<string, number> = { not_found: 404, expired: 410, already_decided: 409, tampered: 409, failed: 502 };

/**
 * POST /api/v1/approvals/:id — the only way a sensitive action (booking,
 * cancellation, external email) is executed. The decision is bound to the
 * conversation owner and to the exact parameters stored with the request.
 */
export const POST = route<{ id: string }>(async (request, { rid, params }) => {
  const limited = await limit(request, 'approval', 10, 60_000, rid);
  if (limited) return limited;
  const input = body.parse(await readJson(request));
  const conversation = await ownedConversation(input.conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);

  const result = await withIdempotency(request.headers.get('idempotency-key'), `approval:${params.id}`, async () =>
    JSON.parse(JSON.stringify(await decideApproval(params.id, conversation, input.decision))),
  );
  if (!result.ok) return error(STATUS[result.code] ?? 400, result.code, result.message, rid);
  return json(result, rid);
});

export const OPTIONS = preflight;
