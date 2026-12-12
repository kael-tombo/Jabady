/**
 * Permission enforcement for tool calls. The model proposes; this module
 * decides. Execution classes, consent and approvals are checked against the
 * database, never against anything the model or the visitor typed.
 */
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { conciergeConfig } from '../config';
import { consentText, type ConciergeLocale } from '../i18n';
import { paramsHash } from '../security';
import { audit, hasConsent, appendMessage } from '../repo';
import { consentCard, toolByName, type Card, type ToolContext, type ToolDef, type ToolOutcome } from './tools';
import type { CitedPassage } from './citations';

export interface PolicyResult {
  /** Content returned to the model as the tool result. */
  modelContent: string;
  isError: boolean;
  card?: Card;
  sources?: CitedPassage[];
  status: 'succeeded' | 'failed' | 'denied' | 'approval_required' | 'consent_required' | 'invalid_input';
}

const MAX_RESULT_CHARS = 12_000;
const clip = (s: string) => (s.length > MAX_RESULT_CHARS ? `${s.slice(0, MAX_RESULT_CHARS)}…[truncated]` : s);

async function record(ctx: ToolContext, tool: ToolDef | undefined, name: string, input: unknown, status: string, output: unknown, error: string | null, started: number) {
  try {
    await db.toolExecution.create({
      data: {
        agentRunId: ctx.runId, conversationId: ctx.conversationId, tool: name, executionClass: tool?.executionClass ?? 'unknown',
        input: (input ?? {}) as Prisma.InputJsonValue, output: (output ?? undefined) as Prisma.InputJsonValue | undefined, status, error, durationMs: Date.now() - started,
      },
    });
  } catch {
    console.error(JSON.stringify({ level: 'error', message: 'tool execution audit failed', tool: name }));
  }
}

export async function executeToolCall(
  call: { name: string; input: unknown; parseError?: string },
  ctx: ToolContext,
  opts: { restricted: boolean },
): Promise<PolicyResult> {
  const started = Date.now();
  const tool = toolByName.get(call.name);

  if (!tool) {
    await record(ctx, undefined, call.name, call.input, 'denied', null, 'unknown tool', started);
    return { modelContent: `Unknown tool "${call.name}". Only the listed tools exist.`, isError: true, status: 'denied' };
  }
  if (call.parseError) {
    await record(ctx, tool, call.name, null, 'invalid_input', null, call.parseError, started);
    return { modelContent: `Invalid arguments: ${call.parseError}. Retry with valid JSON matching the schema.`, isError: true, status: 'invalid_input' };
  }
  const parsed = tool.schema.safeParse(call.input);
  if (!parsed.success) {
    const issues = parsed.error.issues.slice(0, 5).map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ');
    await record(ctx, tool, call.name, call.input, 'invalid_input', null, issues, started);
    return { modelContent: `Invalid arguments — ${issues}. Correct them and retry, or ask the visitor for the missing information.`, isError: true, status: 'invalid_input' };
  }
  const input = parsed.data;

  // A turn flagged as a likely prompt-injection attempt may only use read-only tools.
  if (opts.restricted && tool.executionClass !== 'autonomous') {
    await record(ctx, tool, call.name, input, 'denied', null, 'restricted turn', started);
    return { modelContent: 'This action is not available in this turn. Continue helping with information only.', isError: true, status: 'denied' };
  }

  if (tool.executionClass === 'conditional') {
    if (!tool.consent || !(await hasConsent(ctx.conversationId, tool.consent))) {
      const card = consentCard(tool.consent ?? 'contact_follow_up', ctx.locale, call.name);
      await record(ctx, tool, call.name, input, 'denied', { consent_required: tool.consent }, 'consent not on record', started);
      return {
        modelContent: `NOT EXECUTED: the visitor's consent (${tool.consent}) is not on record. A consent prompt is now shown in the interface. Briefly ask the visitor to review it. Accepting it continues the conversation automatically, so do not ask them to send a message; then call ${call.name} again. Never say the action was done.`,
        isError: false, card, status: 'consent_required',
      };
    }
  }

  if (tool.executionClass === 'approval') {
    const problem = tool.precheck ? await tool.precheck(input, ctx) : null;
    if (problem) {
      await record(ctx, tool, call.name, input, 'failed', null, problem, started);
      return { modelContent: `Cannot request this action: ${problem}`, isError: true, status: 'failed' };
    }
    const ttl = conciergeConfig().security.approvalTtlMinutes;
    const summary = tool.summarize ? tool.summarize(input, ctx.locale) : call.name;
    const approval = await db.approvalRequest.create({
      data: {
        conversationId: ctx.conversationId, tool: tool.name, params: input as Prisma.InputJsonValue,
        paramsHash: paramsHash(tool.name, input), summary, expiresAt: new Date(Date.now() + ttl * 60_000),
      },
    });
    const consent = tool.consent ? { purpose: tool.consent, text: consentText[tool.consent][ctx.locale], version: consentText[tool.consent].version } : undefined;
    const card: Card = { type: 'approval', approvalId: approval.id, tool: tool.name, summary, params: input as Record<string, unknown>, expiresAt: approval.expiresAt.toISOString(), consent };
    await record(ctx, tool, call.name, input, 'approval_required', { approvalId: approval.id }, null, started);
    await audit(`visitor:${ctx.conversationId}`, 'approval.requested', approval.id, { tool: tool.name });
    return {
      modelContent: `NOT EXECUTED YET: approval request ${approval.id} is shown to the visitor ("${summary}"), valid ${ttl} minutes. Tell the visitor to review and approve it in the card. Do not claim it is done; the result will be confirmed separately.`,
      isError: false, card, status: 'approval_required',
    };
  }

  let outcome: ToolOutcome;
  try {
    outcome = await tool.run(input, ctx);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await record(ctx, tool, call.name, input, 'failed', null, msg.slice(0, 500), started);
    return { modelContent: 'The tool failed unexpectedly. Do not retry more than once; offer an alternative (contact form or human handoff).', isError: true, status: 'failed' };
  }
  if (outcome.status === 'error') {
    await record(ctx, tool, call.name, input, 'failed', null, outcome.error, started);
    return { modelContent: `FAILED: ${outcome.error}`, isError: true, status: 'failed' };
  }
  await record(ctx, tool, call.name, input, 'succeeded', outcome.data, null, started);
  return { modelContent: clip(JSON.stringify(outcome.data)), isError: false, card: outcome.card, sources: outcome.sources, status: 'succeeded' };
}

// --------------------------------------------------------------- approvals
const resultText: Record<ConciergeLocale, { ok: string; failed: string; rejected: string }> = {
  en: { ok: 'Done', failed: 'This action could not be completed', rejected: 'You declined this action; nothing was done.' },
  fr: { ok: 'Effectué', failed: "Cette action n'a pas pu être réalisée", rejected: "Vous avez refusé cette action ; rien n'a été fait." },
};

export type ApprovalDecisionResult =
  | { ok: true; status: 'executed' | 'rejected'; result?: unknown; card?: Card; message: string }
  | { ok: false; code: 'not_found' | 'expired' | 'already_decided' | 'tampered' | 'failed'; message: string };

/**
 * Applies the visitor's decision on an approval request. The decision must come
 * from the conversation's owner (checked by the route). The tool runs with the
 * exact stored parameters, re-validated and integrity-checked.
 */
export async function decideApproval(approvalId: string, conversation: { id: string; locale: string }, decision: 'approve' | 'reject'): Promise<ApprovalDecisionResult> {
  const locale = (conversation.locale === 'fr' ? 'fr' : 'en') as ConciergeLocale;
  const approval = await db.approvalRequest.findFirst({ where: { id: approvalId, conversationId: conversation.id } });
  if (!approval) return { ok: false, code: 'not_found', message: 'Approval request not found.' };
  if (approval.status !== 'pending') return { ok: false, code: 'already_decided', message: `This request is already ${approval.status}.` };
  if (approval.expiresAt < new Date()) {
    await db.approvalRequest.update({ where: { id: approval.id }, data: { status: 'expired' } });
    return { ok: false, code: 'expired', message: 'This approval request has expired. Ask the assistant again.' };
  }
  const tool = toolByName.get(approval.tool);
  if (!tool || tool.executionClass !== 'approval' || paramsHash(approval.tool, approval.params) !== approval.paramsHash) {
    await db.approvalRequest.update({ where: { id: approval.id }, data: { status: 'failed' } });
    await audit(`visitor:${conversation.id}`, 'approval.tampered', approval.id);
    return { ok: false, code: 'tampered', message: 'This request failed an integrity check and was cancelled.' };
  }

  // Claim the request atomically so a double click cannot execute it twice.
  const claimed = await db.approvalRequest.updateMany({
    where: { id: approval.id, status: 'pending' },
    data: { status: decision === 'approve' ? 'approved' : 'rejected', decidedAt: new Date() },
  });
  if (claimed.count !== 1) return { ok: false, code: 'already_decided', message: 'This request was already decided.' };
  await audit(`visitor:${conversation.id}`, decision === 'approve' ? 'approval.approved' : 'approval.rejected', approval.id, { tool: approval.tool });

  if (decision === 'reject') {
    await appendMessage({ conversationId: conversation.id, role: 'assistant', content: `${resultText[locale].rejected} (${approval.summary})` });
    return { ok: true, status: 'rejected', message: resultText[locale].rejected };
  }

  if (tool.consent) {
    const c = consentText[tool.consent];
    await db.consentRecord.create({ data: { conversationId: conversation.id, purpose: tool.consent, granted: true, textVersion: c.version, text: c[locale], locale } });
  }

  const started = Date.now();
  const input = tool.schema.parse(approval.params);
  let outcome: ToolOutcome;
  try {
    outcome = await tool.run(input, { conversationId: conversation.id, locale });
  } catch (err) {
    outcome = { status: 'error', error: err instanceof Error ? err.message : 'Unexpected failure' };
  }
  const ctx = { conversationId: conversation.id, locale };
  if (outcome.status === 'error') {
    await db.approvalRequest.update({ where: { id: approval.id }, data: { status: 'failed', result: { error: outcome.error } } });
    await record(ctx, tool, tool.name, input, 'failed', null, outcome.error, started);
    const message = `${resultText[locale].failed}: ${outcome.error}`;
    await appendMessage({ conversationId: conversation.id, role: 'assistant', content: message });
    return { ok: false, code: 'failed', message };
  }
  await db.approvalRequest.update({ where: { id: approval.id }, data: { status: 'executed', result: outcome.data as Prisma.InputJsonValue } });
  await record(ctx, tool, tool.name, input, 'succeeded', outcome.data, null, started);

  // The confirmation is written by the server from the real result, not by the model.
  const message = `${resultText[locale].ok}: ${approval.summary}.${describe(outcome.data, locale)}`;
  await appendMessage({ conversationId: conversation.id, role: 'assistant', content: message, cards: outcome.card ? ([outcome.card] as unknown as Prisma.InputJsonValue) : undefined });
  return { ok: true, status: 'executed', result: outcome.data, card: outcome.card, message };
}

function describe(data: unknown, locale: ConciergeLocale): string {
  const d = data as { status?: string; start?: string; link?: string; calendarInviteSent?: boolean };
  if (d?.status === 'confirmed' && d.start) {
    return locale === 'fr'
      ? ` Créneau confirmé : ${new Date(d.start).toUTCString()}.${d.calendarInviteSent ? ' Une invitation vous a été envoyée.' : " L'équipe vous enverra l'invitation."}`
      : ` Confirmed for ${new Date(d.start).toUTCString()}.${d.calendarInviteSent ? ' A calendar invitation was sent to you.' : ' The team will send you the calendar invitation.'}`;
  }
  if (d?.status === 'handoff_link') return locale === 'fr' ? ' Finalisez la réservation via le lien Calendly.' : ' Finish the booking with the Calendly link.';
  return '';
}

/** Records the visitor's consent decision (from the consent card). */
export async function recordConsent(conversation: { id: string }, purpose: keyof typeof consentText, granted: boolean, locale: ConciergeLocale) {
  const c = consentText[purpose];
  const row = await db.consentRecord.create({ data: { conversationId: conversation.id, purpose, granted, textVersion: c.version, text: c[locale], locale } });
  await audit(`visitor:${conversation.id}`, granted ? 'consent.granted' : 'consent.declined', row.id, { purpose });
  return row;
}
