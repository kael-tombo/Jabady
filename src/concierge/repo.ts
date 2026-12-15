/**
 * Persistence for conversations, messages, consent, audit and idempotency.
 * Every read of visitor data goes through `ownedConversation`, which checks
 * the bearer token hash: a visitor can never read another visitor's data.
 */
import type { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { conciergeConfig } from './config';
import { newVisitorToken, safeEqual, sha256 } from './security';
import type { ConciergeLocale } from './i18n';

export async function createConversation(input: { locale: ConciergeLocale; pagePath?: string }) {
  const token = newVisitorToken();
  const retention = conciergeConfig().security.retentionDays;
  const conversation = await db.conversation.create({
    data: {
      tokenHash: sha256(token),
      locale: input.locale,
      pagePath: input.pagePath?.slice(0, 200),
      expiresAt: new Date(Date.now() + retention * 86_400_000),
    },
  });
  await audit(`visitor:${conversation.id}`, 'conversation.created', conversation.id, { locale: input.locale });
  return { conversation, token };
}

/** Returns the conversation only if the token matches; otherwise null (callers answer 404, not 403). */
export async function ownedConversation(id: string, token: string | null) {
  if (!token || !/^[A-Za-z0-9_-]{20,100}$/.test(token) || !/^[a-z0-9]{10,40}$/i.test(id)) return null;
  const conversation = await db.conversation.findUnique({ where: { id } });
  if (!conversation || conversation.expiresAt < new Date()) return null;
  return safeEqual(conversation.tokenHash, sha256(token)) ? conversation : null;
}

export function bearerToken(request: Request): string | null {
  const h = request.headers.get('authorization');
  if (h?.startsWith('Bearer ')) return h.slice(7).trim();
  return request.headers.get('x-concierge-token');
}

/**
 * Times are stored to the millisecond, so two records can share one. Ids are issued in increasing order within a
 * server process, and settle such a tie: the later record is the latest.
 */
export const newestFirst: [{ createdAt: 'desc' }, { id: 'desc' }] = [{ createdAt: 'desc' }, { id: 'desc' }];

export async function history(conversationId: string, limit: number) {
  const rows = await db.message.findMany({
    where: { conversationId },
    orderBy: newestFirst,
    take: limit,
    select: { role: true, content: true, cards: true },
  });
  // A brief is shown as a card, outside the text. The latest one goes back to the model, which otherwise could not
  // answer a question about it or update it. Rows are newest first here.
  let briefSeen = false;
  const messages = rows.map((r) => {
    const brief = briefSeen || !Array.isArray(r.cards) ? undefined : (r.cards as { type?: string; markdown?: string }[]).findLast((c) => c?.type === 'brief');
    if (brief) briefSeen = true;
    return { role: r.role as 'user' | 'assistant', content: brief ? `${r.content}\n\n<brief_shown>\n${brief.markdown}\n</brief_shown>` : r.content };
  });
  return startWithVisitor(messages.reverse());
}

/**
 * Drops assistant messages at the start of the window. The Messages API requires the first message to be the user's,
 * and the window can open on an assistant one: approvals add assistant messages and failed turns leave none.
 */
export function startWithVisitor<T extends { role: 'user' | 'assistant' }>(messages: T[]): T[] {
  const first = messages.findIndex((m) => m.role === 'user');
  return first === -1 ? [] : messages.slice(first);
}

export async function appendMessage(input: {
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Prisma.InputJsonValue;
  cards?: Prisma.InputJsonValue;
  unanswered?: boolean;
}) {
  const [message] = await db.$transaction([
    db.message.create({ data: input }),
    db.conversation.update({
      where: { id: input.conversationId },
      data: { messageCount: { increment: 1 }, lastActivityAt: new Date() },
    }),
  ]);
  return message;
}

/**
 * Removes the last answer so the same question can be answered again (runTurn then reuses the stored question).
 * An answer that carried a card is kept: a brief, consent or approval the visitor acted on must stay on record.
 */
export async function dropLastAnswer(conversationId: string, question: string): Promise<boolean> {
  const [answer, asked] = await db.message.findMany({ where: { conversationId }, orderBy: newestFirst, take: 2 });
  if (answer?.role !== 'assistant' || asked?.role !== 'user' || asked.content !== question) return false;
  if (Array.isArray(answer.cards) && answer.cards.length) return false;
  await db.message.delete({ where: { id: answer.id } });
  return true;
}

export async function hasConsent(conversationId: string, purpose: string): Promise<boolean> {
  const latest = await db.consentRecord.findFirst({ where: { conversationId, purpose }, orderBy: newestFirst });
  return Boolean(latest?.granted);
}

export async function audit(actor: string, action: string, target?: string, metadata?: Prisma.InputJsonValue) {
  try {
    await db.auditLog.create({ data: { actor, action, target, metadata } });
  } catch {
    // Audit must never break the visitor flow; failures surface in server logs.
    console.error(JSON.stringify({ level: 'error', message: 'audit write failed', action }));
  }
}

/**
 * Idempotency for important mutations: the first response for a key is
 * stored and replayed for retries with the same key and scope.
 */
export async function withIdempotency<T extends Prisma.InputJsonValue>(key: string | null, scope: string, run: () => Promise<T>): Promise<T> {
  if (!key) return run();
  if (!/^[A-Za-z0-9_-]{8,100}$/.test(key)) throw new Error('Invalid Idempotency-Key');
  const id = `${scope}:${key}`;
  const prior = await db.idempotencyKey.findUnique({ where: { key: id } });
  if (prior) return prior.response as T;
  const response = await run();
  await db.idempotencyKey.create({ data: { key: id, scope, response } }).catch(() => undefined);
  return response;
}

/** Deletes a visitor's conversation. A lead they consented to send stays, unlinked: the widget and the privacy policy say so. */
export async function deleteConversation(id: string) {
  await db.lead.updateMany({ where: { conversationId: id }, data: { conversationId: null } });
  await db.conversation.delete({ where: { id } });
  await audit(`visitor:${id}`, 'conversation.deleted', id);
}

/** Retention job: removes expired conversations (cascades messages, runs, approvals…). */
export async function purgeExpired() {
  const { count } = await db.conversation.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await audit('system', 'retention.purge', undefined, { conversations: count });
  return count;
}

export interface Handoff { conversationId: string; locale: string; reason: string; summary: string; contact: string | null; requestedAt: Date }

/** Visitors waiting for a person, longest wait first. The contact is the one given for the handoff, or the lead's. */
export async function openHandoffs(): Promise<Handoff[]> {
  const rows = await db.conversation.findMany({
    where: { status: 'handed_off' },
    include: {
      tools: { where: { tool: 'request_human_handoff', status: 'succeeded' }, orderBy: { createdAt: 'desc' }, take: 1 },
      leads: { orderBy: { createdAt: 'desc' }, take: 1, select: { email: true } },
    },
  });
  return rows.map((c) => {
    const input = (c.tools[0]?.input ?? {}) as { reason?: string; contactEmail?: string };
    return {
      conversationId: c.id, locale: c.locale, reason: input.reason ?? 'Asked for a person', summary: c.summary ?? '',
      contact: input.contactEmail ?? c.leads[0]?.email ?? null, requestedAt: c.tools[0]?.createdAt ?? c.lastActivityAt,
    };
  }).sort((a, b) => a.requestedAt.getTime() - b.requestedAt.getTime());
}
