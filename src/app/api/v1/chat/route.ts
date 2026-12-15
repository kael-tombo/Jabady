import { z } from 'zod';
import { route, preflight } from '@/concierge/route';
import { error, internalDevGuard, limit, readJson } from '@/concierge/http';
import { conciergeConfig } from '@/concierge/config';
import { bearerToken, dropLastAnswer, ownedConversation } from '@/concierge/repo';
import { modeIds } from '@/concierge/modes';
import { runTurn, type ConciergeEvent } from '@/concierge/agent/orchestrator';

export const runtime = 'nodejs';
export const maxDuration = 120;

const body = z.object({
  conversationId: z.string().min(10).max(40),
  message: z.string().trim().min(1),
  pagePath: z.string().max(200).regex(/^\/[^\s]*$/).optional(),
  focus: z.enum(modeIds).optional(),
  /** Answer the last message again, in place of the answer it already has. */
  regenerate: z.boolean().optional(),
}).strict();

/**
 * POST /api/v1/chat — streams one assistant turn as Server-Sent Events:
 *   meta · delta* · tool* · card* · sources? · done | error
 * If the client disconnects, generation is cancelled and the run is recorded as cancelled.
 */
export const POST = route(async (request, { rid }) => {
  const internalOnly = internalDevGuard(request, rid);
  if (internalOnly) return internalOnly;
  const sec = conciergeConfig().security;
  const limited = await limit(request, 'chat-min', sec.chatRatePerMinute, 60_000, rid) ?? await limit(request, 'chat-day', sec.chatRatePerDay, 86_400_000, rid);
  if (limited) return limited;

  const input = body.parse(await readJson(request));
  if (input.message.length > sec.maxMessageChars) return error(413, 'message_too_long', `Messages are limited to ${sec.maxMessageChars} characters.`, rid);

  const conversation = await ownedConversation(input.conversationId, bearerToken(request));
  if (!conversation) return error(404, 'not_found', 'Conversation not found', rid);
  if (conversation.messageCount >= sec.maxMessagesPerConversation) {
    return error(429, 'conversation_limit', 'This conversation has reached its length limit. Please start a new one.', rid);
  }

  if (input.regenerate) await dropLastAnswer(conversation.id, input.message);

  const encoder = new TextEncoder();
  const abort = new AbortController();
  request.signal.addEventListener('abort', () => abort.abort());

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let closed = false;
      const emit = (e: ConciergeEvent) => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(`event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`));
        } catch {
          closed = true;
        }
      };
      // SSE comment line keeps proxies from closing an idle stream while the model thinks.
      const ping = setInterval(() => {
        if (!closed) try { controller.enqueue(encoder.encode(': ping\n\n')); } catch { closed = true; }
      }, 15_000);
      try {
        await runTurn({ conversation, message: input.message, pagePath: input.pagePath, focus: input.focus, emit, signal: abort.signal });
      } catch (err) {
        console.error(JSON.stringify({ level: 'error', message: 'chat turn failed', requestId: rid, error: err instanceof Error ? err.message : String(err) }));
        emit({ type: 'error', code: 'turn_failed', message: 'The assistant could not answer. Please try again.' });
      } finally {
        clearInterval(ping);
        closed = true;
        try {
          controller.close();
        } catch {
          // already closed by the client
        }
      }
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
      'X-Request-Id': rid,
    },
  });
});

export const OPTIONS = preflight;
