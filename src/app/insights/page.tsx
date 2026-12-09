import type { Metadata } from 'next';
import Link from 'next/link';
import { articles, insightCategories } from '@/content/insights';
import PageHero from '@/components/site/PageHero';
import NewsletterForm from '@/components/site/NewsletterForm';
import { Section, Tag, TextLink } from '@/components/site/ui';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Insights — Engineering, Enterprise AI & Industrial Intelligence',
  description: 'Technical notes and strategy articles on enterprise AI, data and machine learning, industrial intelligence and technology strategy.',
  alternates: { canonical: '/insights', types: { 'application/rss+xml': '/insights/feed.xml' } },
};

export default function InsightsPage() {
  const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const used = new Set(articles.map((a) => a.category));
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Insights', href: '/insights' }]}
        eyebrow="Insights"
        title="Engineering notes on building intelligent systems."
        intro="Practical writing about architecture, evaluation, data and operations, in the order we would want to read it ourselves."
      />
      <Section tone="paper" bordered={false} labelledBy="articles-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <h2 className="eyebrow">Topics</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {insightCategories.map((c) => (
                <li key={c} className={used.has(c) ? 'text-graphite' : 'text-mist'}>
                  {c}{!used.has(c) && <span className="ml-2 font-mono text-[0.6875rem]">soon</span>}
                </li>
              ))}
            </ul>
            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow">Tools</p>
              <ul className="mt-4 space-y-3">
                <li><TextLink href="/tools/roi-calculator">ROI calculator</TextLink></li>
                <li><TextLink href="/tools/maturity-assessment">Maturity assessment</TextLink></li>
              </ul>
            </div>
            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow">Follow</p>
              <ul className="mt-4 space-y-3">
                <li><TextLink href="/newsletter">Email newsletter</TextLink></li>
                <li><a href="/insights/feed.xml" className="text-sm font-medium text-accent-ink underline-offset-4 hover:underline">RSS feed</a></li>
              </ul>
            </div>
          </aside>
          <div className="lg:col-span-9">
            <h2 id="articles-title" className="sr-only">Articles</h2>
            <ul className="border-t border-line-strong">
              {sorted.map((a) => (
                <li key={a.slug} data-reveal>
                  <Link href={`/insights/${a.slug}`} className="group block border-b border-line py-8">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <Tag tone="accent">{a.category}</Tag>
                      <p className="font-mono text-xs text-mist"><time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min</p>
                    </div>
                    <h3 className="mt-4 max-w-3xl text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-ink">{a.title}</h3>
                    <p className="mt-3 max-w-2xl leading-relaxed text-slate">{a.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <section aria-labelledby="subscribe-title" className="on-dark bg-ink text-white">
        <div className="container-x grid gap-8 py-16 lg:grid-cols-2 lg:items-center">
          <h2 id="subscribe-title" className="text-h2 text-white">Get new insights by email.</h2>
          <NewsletterForm source="insights" />
        </div>
      </section>
    </>
  );
}
