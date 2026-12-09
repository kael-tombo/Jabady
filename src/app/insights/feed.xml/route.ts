import { articles } from '@/content/insights';
import { absoluteUrl, site } from '@/config/site';
import { buildRssFeed } from '@/lib/rss';

export const dynamic = 'force-static';

export function GET() {
  const xml = buildRssFeed({
    title: `${site.name} Insights`,
    url: absoluteUrl('/insights'),
    feedUrl: absoluteUrl('/insights/feed.xml'),
    description: 'Engineering notes on building intelligent systems: architecture, evaluation, data and operations.',
    language: site.locale,
    items: articles.map((a) => ({
      title: a.title,
      url: absoluteUrl(`/insights/${a.slug}`),
      description: a.excerpt,
      category: a.category,
      date: a.date,
    })),
  });
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
