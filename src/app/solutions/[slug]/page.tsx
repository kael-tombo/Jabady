import {serviceRecord} from '@/ecosystem/services';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { solutions, getSolution } from '@/content/solutions';
import { getCapability } from '@/content/capabilities';
import { engagements } from '@/content/engagements';
import { getArticlesFor } from '@/content/insights';
import RelatedReading from '@/components/site/RelatedReading';
import { contactHref, projectTypeForEngagement } from '@/lib/contact-schema';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { absoluteUrl, pageTitle, site } from '@/config/site';
import { ButtonLink, RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return { title: pageTitle(s.title), description: s.summary, alternates: { canonical: `/solutions/${s.slug}` } };
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const engagement = engagements.find((e) => e.slug === s.engagement);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          description: s.summary,
          serviceType: s.title,
          provider: { '@id': absoluteUrl('/#organization'), name: site.brandName },
          url: absoluteUrl(`/solutions/${s.slug}`),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Solutions', href: '/solutions' }, { label: s.title, href: `/solutions/${s.slug}` }]}
        eyebrow="Solution"
        title={s.title}
        intro={s.summary}
      >
        <p className="text-sm text-accent">{serviceRecord('solutions',s.slug).label}</p>
        <ButtonLink href={contactHref(engagement && projectTypeForEngagement[engagement.slug])} variant="onDark">Discuss this solution</ButtonLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="problem-title">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">01</span> · Business problem</p>
            <h2 id="problem-title" className="mt-5 text-h2">The problem</h2>
            <p className="mt-6 text-lead text-graphite">{s.problem}</p>
            <p className="eyebrow mt-12"><span className="text-accent-ink">03</span> · Proposed solution</p>
            <p className="mt-5 text-lead text-graphite">{s.approach}</p>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">02</span> · Operational impact</p>
            <div className="mt-6"><RuleList items={s.impact} /></div>
          </div>
        </div>
      </Section>

      <Section tone="ink" labelledBy="arch-title">
        <SectionHeader dark index="04" label="System architecture" id="arch-title" title="How the system is put together." />
        <ol className="border-t border-line-dark">
          {s.architecture.map((a, i) => (
            <li key={a.layer} data-reveal className="grid gap-2 border-b border-line-dark py-5 sm:grid-cols-12 sm:gap-8">
              <span className="font-mono text-xs text-accent sm:col-span-1 sm:pt-1">L{i + 1}</span>
              <span className="font-medium text-white sm:col-span-3">{a.layer}</span>
              <span className="leading-relaxed text-white/65 sm:col-span-8">{a.detail}</span>
            </li>
          ))}
        </ol>
        <div className="mt-12" data-reveal>
          <p className="eyebrow">05 · Key components</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.components.map((c) => <li key={c}><Tag tone="dark">{c}</Tag></li>)}
          </ul>
        </div>
      </Section>

      <Section tone="white" labelledBy="impl-title">
        <SectionHeader index="06" label="Implementation approach" id="impl-title" title="Staged, with a decision at every step." />
        <ol data-reveal className="grid gap-px bg-line md:grid-cols-4">
          {s.implementation.map((p, i) => (
            <li key={p.phase} className="bg-white py-6 md:px-6 md:first:pl-0">
              <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-5 text-h3">{p.phase}</h3>
              <p className="mt-2 leading-relaxed text-slate">{p.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper" labelledBy="outcomes-title">
        <div className="grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">07</span> · Expected measurable outcomes</p>
            <h2 id="outcomes-title" className="mt-5 text-h2">What we measure.</h2>
            <p className="mt-5 leading-relaxed text-slate">
              We agree baselines and targets for these indicators during discovery. Results depend on your starting point, so we do not quote generic percentages.
            </p>
            <div className="mt-8"><RuleList items={s.outcomes} /></div>
            <RelatedReading articles={getArticlesFor('solutions', s.slug)} className="mt-12" />
          </div>
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">08</span> · Engagement model</p>
            {engagement && (
              <div className="mt-6 rounded-[4px] border border-line bg-white p-7">
                <h3 className="text-h3">{engagement.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{engagement.audience}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{engagement.models.map((m) => <li key={m}><Tag tone="accent">{m}</Tag></li>)}</ul>
                <TextLink href={`/engagements#${engagement.slug}`} className="mt-6">How this engagement works</TextLink>
              </div>
            )}
            <p className="eyebrow mt-10">Capabilities involved</p>
            <ul className="mt-4 border-t border-line">
              {s.capabilities.map((slug) => {
                const c = getCapability(slug);
                return c ? (
                  <li key={slug} className="border-b border-line py-3">
                    <Link href={`/capabilities/${c.slug}`} className="text-ink hover:text-accent-ink"><span className="mr-3 font-mono text-xs text-mist">{c.code}</span>{c.title}</Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
