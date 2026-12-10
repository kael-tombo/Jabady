import { describe, it, expect } from 'vitest';
import { articles } from './insights';
import { capabilities, capabilityMetaDescription } from './capabilities';
import { solutions } from './solutions';
import { frontierAreas, frontierStatus } from './frontier';

// Search results cut descriptions at about 155-160 characters; anything past
// that is lost, so content that feeds a page's meta description must fit.
const MAX = 160;

describe('search descriptions fit in a result snippet', () => {
  it('articles', () => {
    for (const a of articles) expect((a.description ?? a.excerpt).length, a.slug).toBeLessThanOrEqual(MAX);
  });
  it('capabilities', () => {
    for (const c of capabilities) expect(capabilityMetaDescription(c).length, c.slug).toBeLessThanOrEqual(MAX);
  });
  it('solutions', () => {
    for (const s of solutions) expect(s.summary.length, s.slug).toBeLessThanOrEqual(MAX);
  });
  it('frontier areas', () => {
    for (const a of frontierAreas) {
      const d = `${a.summary} Status: ${frontierStatus[a.status].label.toLowerCase()}.`;
      expect(d.length, a.slug).toBeLessThanOrEqual(MAX);
    }
  });
});
