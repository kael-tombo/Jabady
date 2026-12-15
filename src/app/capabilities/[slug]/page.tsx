import {serviceRecord} from '@/ecosystem/services';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { capabilities, capabilityMetaDescription, getCapability } from '@/content/capabilities';
import { getSolution } from '@/content/solutions';
import { getArticlesFor } from '@/content/insights';
import RelatedReading from '@/components/site/RelatedReading';
import FrontierLinks from '@/components/site/FrontierLinks';
import { getFrontierFor } from '@/content/frontier';
import { absoluteUrl, pageTitle, site } from '@/config/site';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { ButtonLink, RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const dynamicParams = false;
export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCapability((await params).slug);
  if (!c) return {};
  return {
    title: pageTitle(c.title),
    description: capabilityMetaDescription(c),
    alternates: { canonical: `/capabilities/${c.slug}` },
  };
}

export default async function CapabilityPage({ params }: Props) {
  const c = getCapability((await params).slug);
  if (!c) notFound();
  const idx = capabilities.findIndex((x) => x.slug === c.slug);
  const next = capabilities[(idx + 1) % capabilities.length];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: c.title,
          description: c.description,
          serviceType: c.title,
          provider: { '@id': absoluteUrl('/#organization'), name: site.brandName },
          url: absoluteUrl(`/capabilities/${c.slug}`),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Capabilities', href: '/capabilities' }, { label: c.title, href: `/capabilities/${c.slug}` }]}
        eyebrow={`Domain ${c.code}`}
        title={c.title}
        intro={c.description}
      >
        <p className="text-sm text-accent">{serviceRecord('capabilities',c.slug).label}</p>
        <ButtonLink href="/contact" variant="onDark">Talk to us about {c.title}</ButtonLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="disciplines-title">
        <SectionHeader index="01" label="Disciplines" id="disciplines-title" title="What this domain covers." />
        <dl data-reveal className="grid gap-px border border-line bg-line md:grid-cols-2">
          {c.disciplines.map((d) => (
            <div key={d.name} className="bg-paper p-6 sm:p-7">
              <dt className="font-medium text-ink">{d.name}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{d.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="problems-title">
        <div className="grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">02</span> · Problems we address</p>
            <h2 id="problems-title" className="mt-5 text-h2">Signals you need this.</h2>
            <div className="mt-8"><RuleList items={c.problems} /></div>
          </div>
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">03</span> · Typical deliverables</p>
            <h2 className="mt-5 text-h2">What you receive.</h2>
            <div className="mt-8"><RuleList items={c.deliverables} /></div>
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="stack-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">04</span> · Technology</p>
            <h2 id="stack-title" className="mt-5 text-h2">Tools we choose to fit the problem.</h2>
            <p className="mt-5 leading-relaxed text-slate">We are technology-agnostic. These are representative tools we work with. The right choice depends on your environment, constraints and existing investments.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
            </ul>
            <RelatedReading articles={getArticlesFor('capabilities', c.slug)} className="mt-12" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <p className="eyebrow">Related solutions</p>
            <ul className="mt-5 border-t border-line">
              {c.relatedSolutions.map((slug) => {
                const s = getSolution(slug);
                if (!s) return null;
                return (
                  <li key={slug} className="border-b border-line py-5">
                    <Link href={`/solutions/${s.slug}`} className="group block">
                      <span className="font-medium text-ink group-hover:text-accent-ink">{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate">{s.summary}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <FrontierLinks areas={getFrontierFor('capability', c.slug)} className="mt-12" />
            <div className="mt-8"><TextLink href={`/capabilities/${next.slug}`}>Next domain: {next.title}</TextLink></div>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
