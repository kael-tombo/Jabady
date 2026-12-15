import { describe, expect, it } from 'vitest';
import dataset from '../../../evals/concierge/dataset.json';
import { retrieve } from '../knowledge/retrieve';

interface Case { id: string; lang: 'en' | 'fr'; query: string; expect: string[] | 'none' }
const cases = dataset.cases as Case[];

/**
 * Retrieval evaluation over the FR/EN dataset (lexical path; no network).
 * A case passes when any expected source appears in the top 6 results, or,
 * for out-of-scope questions, when nothing clears the relevance threshold.
 */
const results = await Promise.all(cases.map(async (c) => {
  const hits = (await retrieve(c.query, { topK: 6, vector: null })).passages;
  const keys = hits.map((h) => h.id.split('#')[0]);
  const pass = c.expect === 'none' ? hits.length === 0 : c.expect.some((e) => keys.some((k) => k.startsWith(e)));
  return { c, keys, pass };
}));

describe('concierge retrieval eval (FR/EN)', () => {
  it.each(results.map((r) => [r.c.id, r] as const))('%s', (_id, r) => {
    expect(r.pass, `${r.c.query}\n→ ${r.keys.join(', ') || '(nothing)'}`).toBe(true);
  });

  it('keeps recall@6 at or above 95% in each language', () => {
    for (const lang of ['en', 'fr'] as const) {
      const subset = results.filter((r) => r.c.lang === lang);
      const rate = subset.filter((r) => r.pass).length / subset.length;
      expect(rate, lang).toBeGreaterThanOrEqual(0.95);
    }
  });
});
