import { db } from '@/lib/db';
import { route, preflight } from '@/concierge/route';
import { error, json, limit } from '@/concierge/http';
import { bearerToken, deleteConversation, ownedConversation } from '@/concierge/repo';

export const runtime = 'nodejs';

/** GET /api/v1/conversations/:id — the owner's transcript. Anyone else gets 404. */
export const GET = route<{ id: string }>(async (request, { rid, params }) => {
  const limited = await limit(request, 'conversation-read', 60, 60_000, rid);
  if (limited) return limited;
  const conversation = await ownedConversation(params.id, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  const messages = await db.message.findMany({
    where: { conversationId: conversation.id },
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    take: 200,
    select: { id: true, role: true, content: true, sources: true, cards: true, feedback: true, createdAt: true },
  });
  const pendingApprovals = await db.approvalRequest.findMany({
    where: { conversationId: conversation.id, status: 'pending', expiresAt: { gt: new Date() } },
    select: { id: true, tool: true, summary: true, expiresAt: true },
  });
  return json({ conversationId: conversation.id, locale: conversation.locale, status: conversation.status, messages, pendingApprovals }, rid);
});

/** DELETE /api/v1/conversations/:id — the visitor erases their conversation. A lead they consented to send is kept, unlinked. */
export const DELETE = route<{ id: string }>(async (request, { rid, params }) => {
  const conversation = await ownedConversation(params.id, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  await deleteConversation(conversation.id);
  return json({ deleted: true }, rid);
});

export const OPTIONS = preflight;
