import { z } from 'zod';
import { db } from '@/lib/db';
import { route, preflight } from '@/concierge/route';
import { error, json, limit, readJson } from '@/concierge/http';
import { bearerToken, ownedConversation } from '@/concierge/repo';

export const runtime = 'nodejs';

const body = z.object({ conversationId: z.string().min(10).max(40), value: z.union([z.literal(1), z.literal(-1)]) }).strict();

/** POST /api/v1/messages/:id/feedback — thumbs up/down on an assistant message. */
export const POST = route<{ id: string }>(async (request, { rid, params }) => {
  const limited = await limit(request, 'feedback', 30, 60_000, rid);
  if (limited) return limited;
  const input = body.parse(await readJson(request));
  const conversation = await ownedConversation(input.conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  const updated = await db.message.updateMany({ where: { id: params.id, conversationId: conversation.id, role: 'assistant' }, data: { feedback: input.value } });
  if (!updated.count) return error(404, 'not_found', 'Message not found', rid);
  return json({ ok: true }, rid);
});

export const OPTIONS = preflight;
