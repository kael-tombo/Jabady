/** Search by meaning on real pgvector, with a stand-in for the embedding model: the same word gives the same direction. */
import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '@/lib/db';
import { lexicalIndex, retrieve } from '../../knowledge/retrieve';
import { searchStatus, syncKnowledge } from '../../knowledge/store';

const target = 'contact:channels#0';
let serviceUp = true;

beforeEach(() => {
  serviceUp = true;
  vi.stubEnv('CONCIERGE_EMBEDDINGS_PROVIDER', 'openai-compatible');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_BASE_URL', 'http://127.0.0.1:3590/v1');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_MODEL', 'stand-in');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_API_KEY', 'k');
  vi.stubEnv('CONCIERGE_EMBEDDINGS_MIN_ABOVE_AVERAGE', '0.04');
  const wanted = lexicalIndex().byId.get(target)!.text;
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    if (!serviceUp) throw new TypeError('fetch failed');
    const { input } = JSON.parse(String(init.body)) as { input: string[] };
    return Response.json({ data: input.map((text, index) => ({ index, embedding: text === wanted || text === 'zzzz' ? [1, 0] : [0, 1] })) });
  });
});
afterAll(async () => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  await db.knowledgeDocument.deleteMany(); // other test files expect to index from nothing
});

describe('US-11: search by meaning on pgvector', () => {
  it('finds a passage that shares no word with the question, and says the search is whole', async () => {
    const r = await syncKnowledge();
    expect(r.embeddingError).toBeUndefined();
    expect(await searchStatus()).toEqual({ mode: 'hybrid', currentChunks: r.chunks });
    const found = await retrieve('zzzz');
    expect(found.mode).toBe('hybrid');
    expect(found.passages.map((p) => p.id)).toEqual([target]);
  });

  it('reports an index of older page versions, which the search ignores, and a sync repairs it', async () => {
    await syncKnowledge();
    await db.knowledgeDocument.updateMany({ data: { version: 'older' } });
    expect((await retrieve('zzzz')).passages).toEqual([]);
    expect(await searchStatus()).toMatchObject({ mode: 'lexical', currentChunks: 0, problem: expect.stringContaining('concierge:ingest') });
    await syncKnowledge();
    expect((await searchStatus()).problem).toBeUndefined();
  });

  it('keeps answering on words, and says so, while the embedding service is down', async () => {
    await syncKnowledge();
    serviceUp = false;
    const warned = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const found = await retrieve('knowledge assistant pilot');
    expect(found.mode).toBe('lexical');
    expect(found.passages.length).toBeGreaterThan(0);
    expect(warned.mock.calls.join()).toContain('retrieval.vector_unavailable');
    expect(await searchStatus()).toMatchObject({ mode: 'lexical', problem: expect.stringContaining('concierge:embeddings') });
  });
});
