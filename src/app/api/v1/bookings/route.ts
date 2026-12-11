import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { error, json, limit, readJson } from '@/concierge/http';
import { bearerToken, ownedConversation } from '@/concierge/repo';
import { executeToolCall } from '@/concierge/agent/policy';

export const runtime = 'nodejs';

const body = z.object({
  conversationId: z.string().min(10).max(40),
  name: z.string(),
  email: z.string(),
  topic: z.string(),
  start: z.string().optional(),
}).strict();

/**
 * POST /api/v1/bookings — creates a booking *approval request* for the exact
 * slot and details. Nothing is booked until the visitor approves it through
 * POST /api/v1/approvals/:id (the response carries the approval card).
 */
export const POST = route(async (request, { rid }) => {
  const limited = await limit(request, 'booking', 5, 600_000, rid);
  if (limited) return limited;
  const { conversationId, ...input } = body.parse(await readJson(request));
  const conversation = await ownedConversation(conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  const r = await executeToolCall({ name: 'book_consultation', input }, { conversationId: conversation.id, locale: conversation.locale === 'fr' ? 'fr' : 'en' }, { restricted: false });
  if (r.status !== 'approval_required') return error(400, r.status, r.modelContent, rid);
  return json({ approval: r.card }, rid, { status: 202 });
});

export const OPTIONS = preflight;
