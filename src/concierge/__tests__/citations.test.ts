import { describe, expect, it } from 'vitest';
import { CitationRegistry, citedRefs, sourcesForAnswer } from '../agent/citations';
import { startWithVisitor } from '../repo';
import type { Passage } from '../knowledge/retrieve';

const p = (id: string, url = `/${id}`): Passage => ({ id, url, title: id, collection: 'services', heading: '', text: '', score: 1 });

describe('citation numbers', () => {
  it('keeps one number per passage for the whole turn, across tool calls', () => {
    const reg = new CitationRegistry();
    expect(reg.assign([p('a'), p('b')]).map((x) => x.ref)).toEqual([1, 2]);
    expect(reg.assign([p('c'), p('a')]).map((x) => x.ref)).toEqual([3, 1]);
  });

  it('can start after numbers handed out by another process', () => {
    expect(new CitationRegistry(7).assign([p('a')])[0].ref).toBe(7);
    const reg = new CitationRegistry(7, [{ ...p('a'), ref: 7 }]);
    expect(reg.assign([p('b'), p('a')]).map((x) => x.ref)).toEqual([8, 7]);
  });

  it('[n] in the answer points at passage n even when two passages share a page', () => {
    const all = new CitationRegistry().assign([p('a#0', '/a'), p('a#1', '/a'), p('b#0', '/b')]);
    expect(sourcesForAnswer('Claim [3].', all)).toEqual([{ ref: 3, title: 'b#0', url: '/b', collection: 'services' }]);
    expect(sourcesForAnswer('One [2], two [3], one again [2].', all).map((s) => [s.ref, s.url])).toEqual([[2, '/a'], [3, '/b']]);
  });

  it('lists the evidence once per page when the answer cites nothing', () => {
    const all = new CitationRegistry().assign([p('a#0', '/a'), p('a#1', '/a'), p('b#0', '/b')]);
    expect(sourcesForAnswer('No citation.', all).map((s) => s.ref)).toEqual([1, 3]);
  });

  it('ignores numbers that belong to no passage, and markdown links', () => {
    expect(sourcesForAnswer('Odd [9].', new CitationRegistry().assign([p('a')])).map((s) => s.ref)).toEqual([1]);
    expect([...citedRefs('see [1](/x) and [2]')]).toEqual([2]);
  });
});

describe('history window', () => {
  it('starts with a visitor message: the API rejects a conversation that opens with the assistant', () => {
    const a = { role: 'assistant' as const, content: 'a' };
    const u = { role: 'user' as const, content: 'u' };
    expect(startWithVisitor([a, a, u, a])).toEqual([u, a]);
    expect(startWithVisitor([a])).toEqual([]);
  });
});
