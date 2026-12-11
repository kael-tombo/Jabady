import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { json, limit, readJson } from '@/concierge/http';
import { conciergeConfig } from '@/concierge/config';
import { createConversation } from '@/concierge/repo';
import { greeting, startersFor } from '@/concierge/i18n';

export const runtime = 'nodejs';

const body = z.object({
  locale: z.enum(['en', 'fr']).default('en'),
  pagePath: z.string().max(200).regex(/^\/[^\s]*$/).optional(),
}).strict();

/** POST /api/v1/conversations — starts a conversation and returns its private bearer token (shown once). */
export const POST = route(async (request, { rid }) => {
  const max = conciergeConfig().security.conversationRatePerHour;
  const limited = await limit(request, 'conversation', max, 3_600_000, rid);
  if (limited) return limited;
  const input = body.parse(await readJson(request));
  const { conversation, token } = await createConversation(input);
  return json({
    conversationId: conversation.id,
    token,
    locale: conversation.locale,
    expiresAt: conversation.expiresAt,
    greeting: greeting[input.locale],
    starters: startersFor(input.locale, input.pagePath),
  }, rid, { status: 201 });
});

export const OPTIONS = preflight;
