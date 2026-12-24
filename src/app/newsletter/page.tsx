import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/site/PageHero';
import { ButtonLink, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';
import NewsletterForm from '@/components/site/NewsletterForm';
import BrandSymbol from '@/components/site/BrandSymbol';
import { articles } from '@/content/insights';
import { formatDate } from '@/lib/utils';

type Props = { searchParams: Promise<{ status?: string; token?: string | string[] }> };

const messages: Record<string, { title: string; text: string }> = {
  unsubscribed: { title: 'You have been unsubscribed.', text: 'You will not receive further newsletter emails from us.' },
  already: { title: 'You were already unsubscribed.', text: 'No further action is needed.' },
  invalid: { title: 'This link is not valid.', text: 'The unsubscribe link may be incomplete or out of date.' },
  error: { title: 'Something went wrong.', text: 'We could not process your request. Please try again later or contact us.' },
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { status } = await searchParams;
  return {
    title: 'Newsletter',
    description: 'JABADY Insights by email: notes on the engineering decisions behind intelligent systems.',
    alternates: { canonical: '/newsletter' },
    // Unsubscribe outcomes are personal, one-off pages; only the signup page belongs in search.
    ...(status ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function NewsletterPage({ searchParams }: Props) {
  const { status, token } = await searchParams;
  if (status === 'confirm' && typeof token === 'string') {
    return (
      <PageHero crumbs={[{ label: 'Newsletter', href: '/newsletter' }]} eyebrow="Newsletter" title="Unsubscribe from the newsletter?" intro="Confirm below and we will stop sending you newsletter emails.">
        <form method="post" action={`/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`}>
          <button type="submit" className="inline-flex min-h-12 items-center rounded-[3px] bg-accent px-6 font-medium text-ink transition-colors hover:bg-white">Unsubscribe</button>
        </form>
      </PageHero>
    );
  }
  const m = status ? messages[status] : undefined;
  if (m) {
    return (
      <PageHero crumbs={[{ label: 'Newsletter', href: '/newsletter' }]} eyebrow="Newsletter" title={m.title} intro={m.text}>
        <ButtonLink href="/insights" variant="onDark">Read Insights</ButtonLink>
      </PageHero>
    );
  }

  const recent = [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Newsletter', href: '/newsletter' }]}
        eyebrow="Newsletter"
        title="JABADY Insights"
        intro="Notes on the engineering decisions behind intelligent systems, sent when there is something worth reading. Unsubscribe at any time."
        aside={<BrandSymbol />}
      >
        <NewsletterForm source="newsletter-page" label="Work email" />
      </PageHero>
      <Section tone="paper" labelledBy="recent-title">
        <SectionHeader
          id="recent-title"
          label="Recent notes"
          title="What the newsletter covers."
          layout="inline"
          intro="Each issue links to a new article like these: architecture, evaluation, data and operations."
          action={<TextLink href="/insights">All insights</TextLink>}
        />
        <ul className="grid gap-px border border-line bg-line md:grid-cols-3">
          {recent.map((a) => (
            <li key={a.slug} className="bg-paper">
              <Link href={`/insights/${a.slug}`} className="group flex h-full flex-col items-start p-7">
                <Tag tone="accent">{a.category}</Tag>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent-ink">{a.title}</h3>
                <p className="mt-auto pt-6 font-mono text-xs text-mist">
                  <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingMinutes} min
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
