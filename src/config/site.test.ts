import { describe, it, expect } from 'vitest';
import { articles } from '@/content/insights';
import { MAX_TITLE_LENGTH, pageTitle, site } from './site';

/** The title a page will actually get once the layout template is applied. */
const rendered = (t: ReturnType<typeof pageTitle>) => (typeof t === 'string' ? `${t} | ${site.name}` : t.absolute);

describe('pageTitle', () => {
  it('keeps the brand suffix when the result fits', () => {
    expect(pageTitle('Careers')).toBe('Careers');
  });
  it('drops the suffix when it would push the title past the cut-off', () => {
    const long = 'Post-quantum readiness starts with a cryptography inventory';
    expect(pageTitle(long)).toEqual({ absolute: long });
  });
  it('every article title fits in a search result', () => {
    for (const a of articles) expect(rendered(pageTitle(a.title)).length, a.slug).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
  });
});
