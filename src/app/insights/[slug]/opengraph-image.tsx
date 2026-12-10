import { articles, getArticle } from '@/content/insights';
import { site } from '@/config/site';
import { SHARE_CARD_SIZE, shareCard } from '@/lib/share-card';
import { formatDate } from '@/lib/utils';

export const alt = `${site.name} Insights article`;
export const size = SHARE_CARD_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticleOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  return shareCard({
    section: 'Insights',
    title: a?.title ?? `${site.name} Insights`,
    accent: a?.category,
    detail: a && `${formatDate(a.date)} · ${a.readingMinutes} min read`,
  });
}
