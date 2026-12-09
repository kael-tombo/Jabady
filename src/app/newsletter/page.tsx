import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import { ButtonLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Newsletter',
  robots: { index: false, follow: false },
  alternates: { canonical: '/newsletter' },
};

const messages: Record<string, { title: string; text: string }> = {
  unsubscribed: { title: 'You have been unsubscribed.', text: 'You will not receive further newsletter emails from us.' },
  already: { title: 'You were already unsubscribed.', text: 'No further action is needed.' },
  invalid: { title: 'This link is not valid.', text: 'The unsubscribe link may be incomplete or out of date.' },
  error: { title: 'Something went wrong.', text: 'We could not process your request. Please try again later or contact us.' },
};

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const m = (status && messages[status]) || { title: 'JABADY Insights', text: 'Subscribe from any page footer to receive engineering notes by email.' };
  return (
    <PageHero crumbs={[{ label: 'Newsletter', href: '/newsletter' }]} eyebrow="Newsletter" title={m.title} intro={m.text}>
      <ButtonLink href="/insights" variant="onDark">Read Insights</ButtonLink>
    </PageHero>
  );
}
