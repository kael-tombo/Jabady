import { describe, it, expect } from 'vitest';
import { dimensions, scoreMaturity } from './maturity';

const all = (level: number) => Object.fromEntries(dimensions.map((d) => [d.id, level]));

describe('scoreMaturity', () => {
  it('covers the six required dimensions', () => {
    expect(dimensions.map((d) => d.id)).toEqual(['data', 'architecture', 'automation', 'ai', 'governance', 'visibility']);
    dimensions.forEach((d) => expect(d.options).toHaveLength(4));
  });

  it.each([
    [1, 'Foundational'],
    [2, 'Developing'],
    [3, 'Established'],
    [4, 'Advanced'],
  ])('maps uniform level %i to %s', (lvl, name) => {
    expect(scoreMaturity(all(lvl)).level.name).toBe(name);
  });

  it('lists gaps (levels 1–2) weakest first and strengths (3–4)', () => {
    const r = scoreMaturity({ ...all(3), ai: 1, governance: 2 });
    expect(r.gaps.map((g) => g.id)).toEqual(['ai', 'governance']);
    expect(r.strengths).toHaveLength(4);
    expect(r.average).toBeCloseTo((3 * 4 + 1 + 2) / 6);
  });

  it('throws when an answer is missing or out of range', () => {
    const partial = all(2);
    delete partial.data;
    expect(() => scoreMaturity(partial)).toThrow();
    expect(() => scoreMaturity({ ...all(2), ai: 5 })).toThrow();
  });
});
