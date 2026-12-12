import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { error, json, limit, readJson } from '@/concierge/http';
import { bearerToken, ownedConversation } from '@/concierge/repo';
import { recordConsent } from '@/concierge/agent/policy';

export const runtime = 'nodejs';

const body = z.object({
  conversationId: z.string().min(10).max(40),
  purpose: z.enum(['contact_follow_up', 'booking', 'handoff']),
  granted: z.boolean(),
}).strict();

/** POST /api/v1/consents — records the visitor's decision on a consent prompt, with the exact wording shown. */
export const POST = route(async (request, { rid }) => {
  const limited = await limit(request, 'consent', 20, 60_000, rid);
  if (limited) return limited;
  const input = body.parse(await readJson(request));
  const conversation = await ownedConversation(input.conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  const row = await recordConsent(conversation, input.purpose, input.granted, conversation.locale === 'fr' ? 'fr' : 'en');
  return json({ consentId: row.id, purpose: row.purpose, granted: row.granted, textVersion: row.textVersion }, rid, { status: 201 });
});

export const OPTIONS = preflight;
