import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles, getArticle, getRelatedArticles } from '@/content/insights';
import { absoluteUrl, pageTitle, site } from '@/config/site';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { Tag, TextLink } from '@/components/site/ui';
import { formatDate } from '@/lib/utils';
import { getFrontierArea } from '@/content/frontier';
import FrontierLinks from '@/components/site/FrontierLinks';

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: pageTitle(a.title),
    description: a.description ?? a.excerpt,
    alternates: { canonical: `/insights/${a.slug}`, types: { 'application/rss+xml': '/insights/feed.xml' } },
    openGraph: { type: 'article', title: a.title, description: a.description ?? a.excerpt, publishedTime: a.date, url: `/insights/${a.slug}` },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const others = getRelatedArticles(a.slug);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          description: a.description ?? a.excerpt,
          datePublished: a.date,
          image: absoluteUrl(`/insights/${a.slug}/opengraph-image`),
          articleSection: a.category,
          author: { '@type': 'Organization', name: `${site.name} Engineering`, url: site.url },
          publisher: { '@id': absoluteUrl('/#organization') },
          mainEntityOfPage: absoluteUrl(`/insights/${a.slug}`),
        }}
      />
      <header className="on-dark bg-ink text-white">
        <div className="container-x pb-14 pt-10 sm:pb-20">
          <Breadcrumbs items={[{ label: 'Insights', href: '/insights' }, { label: a.title, href: `/insights/${a.slug}` }]} />
          <div className="mx-auto mt-12 max-w-[68ch]">
            <div className="flex flex-wrap items-center gap-3"><Tag tone="dark">{a.category}</Tag><span className="font-mono text-xs text-white/55"><time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min read · {site.name} Engineering</span></div>
            <h1 className="mt-6 text-h1 text-white">{a.title}</h1>
            <p className="mt-6 text-lead text-white/70">{a.excerpt}</p>
          </div>
        </div>
      </header>
      <article className="bg-paper py-16 sm:py-20">
        <div className="container-x">
          <div className="prose-body mx-auto max-w-[68ch]">
            {a.body.map((b, i) => {
              if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
              if (b.type === 'list') return <ul key={i}>{b.items?.map((it) => <li key={it}>{it}</li>)}</ul>;
              if (b.type === 'note') return <p key={i} className="border-l-2 border-accent-ink bg-white px-5 py-4 !text-[0.9875rem]">{b.text}</p>;
              return <p key={i}>{b.text}</p>;
            })}
          </div>
          {a.frontier && (
            <FrontierLinks
              areas={a.frontier.flatMap((slug) => getFrontierArea(slug) ?? [])}
              label="Frontier area"
              className="mx-auto mt-16 max-w-[68ch]"
            />
          )}
          {others.length > 0 && (
            <div className="mx-auto mt-20 max-w-[68ch] border-t border-line pt-8">
              <p className="eyebrow">Continue reading</p>
              <ul className="mt-4 space-y-3">{others.map((o) => <li key={o.slug}><TextLink href={`/insights/${o.slug}`}>{o.title}</TextLink></li>)}</ul>
            </div>
          )}
        </div>
      </article>
      <CtaBand />
    </>
  );
}
