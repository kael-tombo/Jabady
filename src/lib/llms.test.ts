import { describe, it, expect } from 'vitest';
import { buildLlmsTxt } from './llms';
import { capabilities } from '@/content/capabilities';
import { frontierAreas, frontierStatus } from '@/content/frontier';
import { articles } from '@/content/insights';

describe('buildLlmsTxt', () => {
  const txt = buildLlmsTxt();

  it('starts with the site name as the only H1 and a summary quote', () => {
    const lines = txt.split('\n');
    expect(lines[0]).toBe('# Jabady Technology');
    expect(lines.filter((l) => /^# /.test(l))).toHaveLength(1);
    expect(lines[2].startsWith('> ')).toBe(true);
  });

  it('lists every capability, frontier area and article', () => {
    for (const c of capabilities) expect(txt).toContain(`/capabilities/${c.slug})`);
    for (const a of articles) expect(txt).toContain(`/insights/${a.slug})`);
    for (const a of frontierAreas) expect(txt).toContain(`/frontier/${a.slug}): ${frontierStatus[a.status].label}.`);
  });

  it('keeps frontier areas out of the delivered capabilities section', () => {
    const delivered = txt.split('## Capabilities (delivered today)')[1].split('\n## ')[0];
    for (const a of frontierAreas) expect(delivered).not.toContain(`/frontier/${a.slug}`);
  });
});
