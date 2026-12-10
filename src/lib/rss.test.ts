import { describe, it, expect } from 'vitest';
import { buildRssFeed, escapeXml } from './rss';

const channel = {
  title: 'Example Insights',
  url: 'https://example.com/insights',
  feedUrl: 'https://example.com/insights/feed.xml',
  description: 'Notes',
  language: 'en',
};

describe('escapeXml', () => {
  it('escapes the five XML special characters', () => {
    expect(escapeXml(`R&D <"a"> 'b'`)).toBe('R&amp;D &lt;&quot;a&quot;&gt; &apos;b&apos;');
  });
});

describe('buildRssFeed', () => {
  it('writes items newest first with RFC 822 dates', () => {
    const xml = buildRssFeed({
      ...channel,
      items: [
        { title: 'Older', url: 'https://example.com/a', description: 'a', category: 'X', date: '2026-01-05' },
        { title: 'Newer', url: 'https://example.com/b', description: 'b', category: 'X', date: '2026-03-01' },
      ],
    });
    expect(xml.indexOf('Newer')).toBeLessThan(xml.indexOf('Older'));
    expect(xml).toContain('<pubDate>Sun, 01 Mar 2026 00:00:00 GMT</pubDate>');
    expect(xml).toContain('<lastBuildDate>Sun, 01 Mar 2026 00:00:00 GMT</lastBuildDate>');
  });

  it('escapes item text so titles cannot break the document', () => {
    const xml = buildRssFeed({
      ...channel,
      items: [{ title: 'Data & <models>', url: 'https://example.com/c', description: 'x', category: 'Data & ML', date: '2026-01-01' }],
    });
    expect(xml).toContain('<title>Data &amp; &lt;models&gt;</title>');
    expect(xml).toContain('<category>Data &amp; ML</category>');
  });

  it('omits lastBuildDate when there are no items', () => {
    expect(buildRssFeed({ ...channel, items: [] })).not.toContain('lastBuildDate');
  });
});
