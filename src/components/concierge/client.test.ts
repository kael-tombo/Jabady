import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadSession, streamChat, type StreamEvent } from './client';

const session = { conversationId: 'conversation-1', token: 'visitor-token', locale: 'en' as const };
const encoder = new TextEncoder();

function respond(chunks: Uint8Array[], close = true) {
  const cancel = vi.fn();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      chunks.forEach((chunk) => controller.enqueue(chunk));
      if (close) controller.close();
    },
    cancel,
  });
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body)));
  return { body, cancel };
}

async function collect() {
  const events: StreamEvent[] = [];
  for await (const event of streamChat(session, 'Hello', '/', new AbortController().signal)) events.push(event);
  return events;
}

afterEach(() => vi.unstubAllGlobals());

describe('concierge reply streaming', () => {
  it('decodes split UTF-8, CRLF boundaries, optional spaces and multiline data', async () => {
    const bytes = encoder.encode(': keepalive\r\n\r\ndata:{"type":"delta",\r\ndata: "text":"Bonjour à vous"}\r\n\r\ndata: {"type":"done","messageId":"m1","unanswered":false}\r\n\r\n');
    const { body } = respond(Array.from(bytes, (byte) => new Uint8Array([byte])));
    expect(await collect()).toEqual([
      { type: 'delta', text: 'Bonjour à vous' },
      { type: 'done', messageId: 'm1', unanswered: false },
    ]);
    expect(body.locked).toBe(false);
  });

  it('reports a truncated reply instead of leaving it streaming forever', async () => {
    const { body } = respond([encoder.encode('data: {"type":"delta","text":"Partial answer"}\n\n')]);
    const received: StreamEvent[] = [];
    const read = async () => {
      for await (const event of streamChat(session, 'Hello', '/', new AbortController().signal)) received.push(event);
    };
    await expect(read()).rejects.toMatchObject({ code: 'stream_interrupted' });
    expect(received).toEqual([{ type: 'delta', text: 'Partial answer' }]);
    expect(body.locked).toBe(false);
  });

  it('rejects malformed events and releases the reader', async () => {
    const { body } = respond([encoder.encode('data: invalid-json\n\n')]);
    await expect(collect()).rejects.toMatchObject({ code: 'stream_interrupted' });
    expect(body.locked).toBe(false);
  });

  it('stops immediately on a terminal error even if the server keeps the connection open', async () => {
    const error = { type: 'error', code: 'unavailable', message: 'Please try again.' };
    const { cancel, body } = respond([encoder.encode(`data: ${JSON.stringify(error)}\n\n`)], false);
    expect(await collect()).toEqual([error]);
    expect(cancel).toHaveBeenCalledOnce();
    expect(body.locked).toBe(false);
  });

  it('cancels the reader when the consumer stops reading', async () => {
    const { cancel, body } = respond([encoder.encode('data: {"type":"delta","text":"Hello"}\n\n')], false);
    for await (const event of streamChat(session, 'Hello', '/', new AbortController().signal)) {
      expect(event.type).toBe('delta');
      break;
    }
    expect(cancel).toHaveBeenCalledOnce();
    expect(body.locked).toBe(false);
  });

  it('keeps rate-limit details available for recovery', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({
      error: { message: 'Wait a moment.', code: 'rate_limited', retryAfter: 30 },
    }), { status: 429 })));
    await expect(collect()).rejects.toMatchObject({ status: 429, retryAfter: 30 });
  });
});

describe('saved concierge sessions', () => {
  it.each([null, 'invalid json', 'null', '{}', JSON.stringify({ ...session, locale: 'de' }), JSON.stringify({ ...session, token: 42 })])('ignores invalid storage: %s', (raw) => {
    vi.stubGlobal('localStorage', { getItem: () => raw });
    expect(loadSession()).toBeNull();
  });

  it('restores valid sessions', () => {
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(session) });
    expect(loadSession()).toEqual(session);
  });
});
