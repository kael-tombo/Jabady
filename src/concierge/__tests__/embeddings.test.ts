import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { embeddingKey, embeddingProvider } from '../knowledge/embeddings';
import { retrieve } from '../knowledge/retrieve';

beforeEach(() => {
  vi.stubEnv('CONCIERGE_EMBEDDINGS_PROVIDER', 'openai-compatible');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_BASE_URL', 'http://127.0.0.1:3590/v1');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_MODEL', 'm');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_API_KEY', 'k');
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('US-11: embeddings in pgvector', () => {
  it('labels questions and passages for models that need it, and re-embeds when the passage label changes', async () => {
    const sent: string[] = [];
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
      sent.push(...JSON.parse(String(init.body)).input);
      return Response.json({ data: [{ index: 0, embedding: [1, 0] }] });
    });
    const unlabelled = embeddingKey(embeddingProvider()!);
    vi.stubEnv('CONCIERGE_EMBEDDINGS_QUERY_PREFIX', 'query: ');
    vi.stubEnv('CONCIERGE_EMBEDDINGS_PASSAGE_PREFIX', 'passage: ');
    const p = embeddingProvider()!;
    await p.embed(['a'], 'query');
    await p.embed(['b'], 'passage');
    expect(sent).toEqual(['query: a', 'passage: b']);
    expect(embeddingKey(p)).not.toBe(unlabelled);
  });

  it('ignores vector matches that are barely above the average for the question', async () => {
    vi.stubEnv('CONCIERGE_EMBEDDINGS_MIN_ABOVE_AVERAGE', '0.04');
    const vector = async () => [{ id: 'contact:channels#0', similarity: 0.85, average: 0.8 }, { id: 'company:vision#0', similarity: 0.83, average: 0.8 }];
    expect((await retrieve('zzzz', { vector })).passages.map((p) => p.id)).toEqual(['contact:channels#0']);
  });
});
