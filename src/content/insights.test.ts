import { describe, it, expect } from 'vitest';
import { articles, getArticlesFor, getRelatedArticles } from './insights';
import { capabilities } from './capabilities';
import { solutions } from './solutions';
import { demonstrations } from './labs';
import { frontierAreas } from './frontier';

describe('getRelatedArticles', () => {
  it('never includes the current article and respects the limit', () => {
    for (const a of articles) {
      const related = getRelatedArticles(a.slug, 2);
      expect(related.map((r) => r.slug)).not.toContain(a.slug);
      expect(related.length).toBe(Math.min(2, articles.length - 1));
    }
  });

  it('puts same-category articles before others, newest first within each group', () => {
    for (const a of articles) {
      const related = getRelatedArticles(a.slug, articles.length);
      const rank = related.map((r) => (r.category === a.category ? 1 : 0));
      expect(rank).toEqual([...rank].sort((x, y) => y - x));
      for (let i = 1; i < related.length; i++) {
        if (rank[i] === rank[i - 1]) expect(related[i - 1].date >= related[i].date).toBe(true);
      }
    }
  });
});

describe('article topic links', () => {
  it('only reference capabilities and solutions that exist', () => {
    const capabilitySlugs = new Set(capabilities.map((c) => c.slug));
    const solutionSlugs = new Set(solutions.map((s) => s.slug));
    const frontierSlugs = new Set(frontierAreas.map((f) => f.slug));
    for (const a of articles) {
      for (const slug of a.frontier ?? []) expect(frontierSlugs, `${a.slug} → ${slug}`).toContain(slug);
      for (const slug of a.capabilities ?? []) expect(capabilitySlugs, `${a.slug} → ${slug}`).toContain(slug);
      for (const slug of a.solutions ?? []) expect(solutionSlugs, `${a.slug} → ${slug}`).toContain(slug);
    }
  });

  it('getArticlesFor returns the tagged articles', () => {
    const rag = getArticlesFor('capabilities', 'enterprise-ai-engineering').map((a) => a.slug);
    expect(rag).toContain('enterprise-rag-from-demo-to-production');
    expect(getArticlesFor('solutions', 'no-such-solution')).toEqual([]);
  });
});

describe('demonstration links', () => {
  it('only reference articles and solutions that exist', () => {
    const articleSlugs = new Set(articles.map((a) => a.slug));
    const solutionSlugs = new Set(solutions.map((s) => s.slug));
    for (const d of demonstrations) {
      if (d.article) expect(articleSlugs, `${d.slug} → ${d.article}`).toContain(d.article);
      if (d.solution) expect(solutionSlugs, `${d.slug} → ${d.solution}`).toContain(d.solution);
      if (d.frontier) expect(frontierAreas.map((f) => f.slug), `${d.slug} → ${d.frontier}`).toContain(d.frontier);
    }
  });
});
