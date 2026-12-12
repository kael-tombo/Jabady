import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { error, json, limit, readJson } from '@/concierge/http';
import { bearerToken, ownedConversation, withIdempotency } from '@/concierge/repo';
import { executeToolCall } from '@/concierge/agent/policy';

export const runtime = 'nodejs';

const body = z.object({
  conversationId: z.string().min(10).max(40),
  brief: z.record(z.string(), z.unknown()),
  /** false: render only (preview). true: save for team review (requires consent on record). */
  save: z.boolean().default(false),
}).strict();

/** POST /api/v1/briefs — renders or saves a structured project brief. */
export const POST = route(async (request, { rid }) => {
  const limited = await limit(request, 'brief', 10, 600_000, rid);
  if (limited) return limited;
  const input = body.parse(await readJson(request));
  const conversation = await ownedConversation(input.conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  const locale = conversation.locale === 'fr' ? 'fr' : 'en';
  const run = (name: string, args: unknown) => executeToolCall({ name, input: args }, { conversationId: conversation.id, locale }, { restricted: false });

  const result = await withIdempotency(request.headers.get('idempotency-key'), `brief:${conversation.id}:${input.save ? 'save' : 'show'}`, async () => {
    let r = await run('generate_project_brief', input.brief);
    if (input.save && r.status === 'succeeded') r = await run('save_project_brief', {}); // saves the one just rendered
    return JSON.parse(JSON.stringify({ status: r.status, card: r.card ?? null, error: r.isError ? r.modelContent : null }));
  });
  if (result.status === 'consent_required') return error(403, 'consent_required', 'Consent to follow-up is required to save a brief.', rid, { card: result.card });
  if (result.status !== 'succeeded') return error(400, result.status, result.error ?? 'Brief rejected', rid);
  return json({ card: result.card }, rid, { status: input.save ? 201 : 200 });
});

export const OPTIONS = preflight;
