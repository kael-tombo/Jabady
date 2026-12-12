import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { error, json, limit, readJson } from '@/concierge/http';
import { notifyNewLead } from '@/lib/email';
import { audit, bearerToken, ownedConversation, withIdempotency } from '@/concierge/repo';
import { executeToolCall, recordConsent } from '@/concierge/agent/policy';

export const runtime = 'nodejs';

const body = z.object({
  conversationId: z.string().min(10).max(40),
  /** The visitor ticked the consent box in the lead card. Required. */
  consent: z.literal(true),
  name: z.string(),
  email: z.string(),
  company: z.string().optional(),
  serviceInterest: z.string(),
  summary: z.string(),
  qualification: z.record(z.string(), z.unknown()).optional(),
}).strict();

/**
 * POST /api/v1/leads — the widget's lead form. Records consent, then runs the
 * same create_lead tool the agent uses (same validation, dedupe and audit).
 */
export const POST = route(async (request, { rid }) => {
  const limited = await limit(request, 'lead', 5, 600_000, rid);
  if (limited) return limited;
  const { conversationId, consent: _consent, ...lead } = body.parse(await readJson(request));
  const conversation = await ownedConversation(conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  const locale = conversation.locale === 'fr' ? 'fr' : 'en';

  const result = await withIdempotency(request.headers.get('idempotency-key'), `lead:${conversation.id}`, async () => {
    await recordConsent(conversation, 'contact_follow_up', true, locale);
    const r = await executeToolCall({ name: 'create_lead', input: { ...lead, qualification: lead.qualification ?? {} } }, { conversationId: conversation.id, locale }, { restricted: false });
    if (r.status === 'succeeded') {
      // Like the contact page: tell the team. The request is already stored (/admin/leads), so a failed email does not
      // fail the visitor's submission; the real outcome is recorded.
      const mail = await notifyNewLead({ name: lead.name, email: lead.email, type: 'Jabady AI', summary: lead.summary });
      await audit('system', 'lead.notification', conversation.id, { sent: mail.success, ...(mail.message ? { detail: mail.message } : {}) });
    }
    return { status: r.status, result: r.isError ? null : JSON.parse(r.modelContent), error: r.isError ? r.modelContent : null };
  });
  if (result.status !== 'succeeded') return error(400, result.status, result.error ?? 'Lead could not be created', rid);
  return json(result.result, rid, { status: 201 });
});

export const OPTIONS = preflight;
