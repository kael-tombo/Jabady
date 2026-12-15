'use client';

/**
 * Browser client for the concierge API (the same contract is served by the
 * Next.js routes and by the optional Python service). The visitor's bearer
 * token lives in localStorage and is sent only to the concierge API.
 */

export const API_BASE = (process.env.NEXT_PUBLIC_CONCIERGE_API_BASE || '').replace(/\/$/, '');
const STORE_KEY = 'jabady:concierge';

export type Locale = 'en' | 'fr';

export interface Source { ref: number; title: string; url: string; collection: string }
export type Card =
  | { type: 'brief'; briefId?: string; title: string; markdown: string; saved: boolean }
  | { type: 'approval'; approvalId: string; tool: string; summary: string; params: Record<string, unknown>; expiresAt: string; consent?: { purpose: string; text: string; version: string } }
  | { type: 'consent'; purpose: 'contact_follow_up' | 'booking' | 'handoff'; text: string; version: string; reason: string }
  | { type: 'slots'; provider: string; timeZone: string; slots: { start: string; end: string }[]; schedulingUrl?: string }
  | { type: 'link'; label: string; url: string }
  | { type: 'handoff'; status: 'requested' }
  | { type: 'lead'; status: string }
  | { type: 'email_draft'; subject: string; body: string };

export interface Page { title: string; url: string }
export interface InternalReason { reason: string; reopensAt: string | null }

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
  cards?: Card[];
  feedback?: number | null;
  status?: 'streaming' | 'done' | 'error';
  activity?: string;
  error?: string;
  stopped?: boolean;
  /** On a failed turn: matching pages of the site, and (internal testing only) the real reason. */
  pages?: Page[];
  internal?: InternalReason;
}

export interface Session { conversationId: string; token: string; locale: Locale }

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<Session> | null;
    return s && typeof s.conversationId === 'string' && s.conversationId.length > 0
      && typeof s.token === 'string' && s.token.length > 0 && (s.locale === 'en' || s.locale === 'fr') ? s as Session : null;
  } catch {
    return null;
  }
}

export function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(STORE_KEY, JSON.stringify(s));
    else localStorage.removeItem(STORE_KEY);
  } catch {
    // private mode: the conversation lasts for this page view
  }
}

export class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly code: string, readonly retryAfter?: number) {
    super(message);
  }
}

async function call<T>(path: string, init: RequestInit & { token?: string; idempotencyKey?: string } = {}): Promise<T> {
  const { token, idempotencyKey, headers, ...rest } = init;
  const res = await fetch(`${API_BASE}${path}`, {
    signal: AbortSignal.timeout(20_000),
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      ...headers,
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = (body as { error?: { message?: string; code?: string; retryAfter?: number } }).error ?? {};
    throw new ApiError(e.message ?? `Request failed (${res.status})`, res.status, e.code ?? 'error', e.retryAfter);
  }
  return body as T;
}

function textHash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

export const api = {
  start: (locale: Locale, pagePath: string) =>
    call<{ conversationId: string; token: string; locale: Locale; greeting: string; starters: { id: string; label: string; prompt: string }[] }>(
      '/api/v1/conversations', { method: 'POST', body: JSON.stringify({ locale, pagePath }) }),
  transcript: (s: Session) =>
    call<{ messages: { id: string; role: 'user' | 'assistant'; content: string; sources: Source[] | null; cards: Card[] | null; feedback: number | null }[] }>(
      `/api/v1/conversations/${s.conversationId}`, { token: s.token }),
  erase: (s: Session) => call<{ deleted: boolean }>(`/api/v1/conversations/${s.conversationId}`, { method: 'DELETE', token: s.token }),
  feedback: (s: Session, messageId: string, value: 1 | -1) =>
    call(`/api/v1/messages/${messageId}/feedback`, { method: 'POST', token: s.token, body: JSON.stringify({ conversationId: s.conversationId, value }) }),
  consent: (s: Session, purpose: string, granted: boolean) =>
    call(`/api/v1/consents`, { method: 'POST', token: s.token, body: JSON.stringify({ conversationId: s.conversationId, purpose, granted }) }),
  decide: (s: Session, approvalId: string, decision: 'approve' | 'reject') =>
    call<{ ok: boolean; status: string; message: string; card?: Card }>(`/api/v1/approvals/${approvalId}`, {
      method: 'POST', token: s.token, idempotencyKey: `${approvalId}-${decision}`, body: JSON.stringify({ conversationId: s.conversationId, decision }),
    }),
  lead: (s: Session, input: { name: string; email: string; company?: string; serviceInterest: string; summary: string }) =>
    call<{ leadId: string; stage: string }>(`/api/v1/leads`, {
      method: 'POST', token: s.token, // One key per request sent: a double click is one lead, a second, different request is not swallowed.
      idempotencyKey: `lead-${s.conversationId}-${textHash(JSON.stringify(input))}`,
      body: JSON.stringify({ conversationId: s.conversationId, consent: true, ...input }),
    }),
};

export type StreamEvent =
  | { type: 'meta'; runId: string; provider: string; model: string; locale: Locale }
  | { type: 'delta'; text: string }
  | { type: 'tool'; name: string; status: string }
  | { type: 'card'; card: Card }
  | { type: 'sources'; sources: Source[] }
  | { type: 'done'; messageId: string; unanswered: boolean }
  | { type: 'error'; code: string; message: string; pages?: Page[]; internal?: InternalReason };

/** POST /api/v1/chat and yield SSE events as they arrive. */
export async function* streamChat(s: Session, message: string, pagePath: string, signal: AbortSignal, options: { focus?: string; regenerate?: boolean } = {}): AsyncGenerator<StreamEvent> {
  const res = await fetch(`${API_BASE}/api/v1/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${s.token}` },
    body: JSON.stringify({ conversationId: s.conversationId, message, pagePath, ...options }),
    signal,
  });
  if (!res.ok || !res.body) {
    const body = await res.json().catch(() => ({}));
    const e = (body as { error?: { message?: string; code?: string; retryAfter?: number } }).error ?? {};
    throw new ApiError(e.message ?? `Request failed (${res.status})`, res.status, e.code ?? 'error', e.retryAfter);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) throw new ApiError('The reply was interrupted.', 502, 'stream_interrupted');
      buf += decoder.decode(value, { stream: true });
      let boundary: RegExpExecArray | null;
      while ((boundary = /\r?\n\r?\n/.exec(buf))) {
        const block = buf.slice(0, boundary.index);
        buf = buf.slice(boundary.index + boundary[0].length);
        const data = block.split(/\r?\n/).filter((line) => line.startsWith('data:'))
          .map((line) => line.slice(5).replace(/^ /, '')).join('\n');
        if (!data) continue; // comments / keep-alives
        let event: StreamEvent;
        try {
          event = JSON.parse(data) as StreamEvent;
        } catch {
          throw new ApiError('The reply could not be read.', 502, 'stream_interrupted');
        }
        if (!event || typeof event.type !== 'string') {
          throw new ApiError('The reply could not be read.', 502, 'stream_interrupted');
        }
        yield event;
        if (event.type === 'done' || event.type === 'error') return;
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
