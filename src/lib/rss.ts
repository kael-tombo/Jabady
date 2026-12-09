export interface FeedItem {
  title: string;
  url: string;
  description: string;
  category: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
}

export interface FeedChannel {
  title: string;
  url: string;
  feedUrl: string;
  description: string;
  language: string;
  items: FeedItem[];
}

export function escapeXml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function rfc822(isoDate: string) {
  return new Date(isoDate + 'T00:00:00Z').toUTCString();
}

/** Builds an RSS 2.0 document. Items are written newest first. */
export function buildRssFeed(channel: FeedChannel): string {
  const items = [...channel.items].sort((a, b) => b.date.localeCompare(a.date));
  const lastBuild = items[0]?.date;
  const itemXml = items
    .map(
      (i) => `    <item>
      <title>${escapeXml(i.title)}</title>
      <link>${escapeXml(i.url)}</link>
      <guid isPermaLink="true">${escapeXml(i.url)}</guid>
      <description>${escapeXml(i.description)}</description>
      <category>${escapeXml(i.category)}</category>
      <pubDate>${rfc822(i.date)}</pubDate>
    </item>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(channel.title)}</title>
    <link>${escapeXml(channel.url)}</link>
    <atom:link href="${escapeXml(channel.feedUrl)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(channel.description)}</description>
    <language>${escapeXml(channel.language)}</language>${lastBuild ? `\n    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>` : ''}
${itemXml}
  </channel>
</rss>
`;
}
