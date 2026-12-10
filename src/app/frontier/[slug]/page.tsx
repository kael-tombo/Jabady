import type { Metadata } from 'next';
import { pageTitle } from '@/config/site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { frontierAreas, frontierStatus, getFrontierArea } from '@/content/frontier';
import { getCapability } from '@/content/capabilities';
import { industries } from '@/content/industries';
import { getArticlesFor } from '@/content/insights';
import RelatedReading from '@/components/site/RelatedReading';
import { demonstrations } from '@/content/labs';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import FrontierStatusTag from '@/components/site/FrontierStatusTag';
import { ButtonLink, Section, SectionHeader, TextLink } from '@/components/site/ui';
import { contactHref, FRONTIER_PROJECT_TYPE } from '@/lib/contact-schema';

export const dynamicParams = false;
export function generateStaticParams() {
  return frontierAreas.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getFrontierArea((await params).slug);
  if (!a) return {};
  return {
    title: pageTitle(`${a.title} — Frontier`),
    description: `${a.summary} Status: ${frontierStatus[a.status].label.toLowerCase()}.`,
    alternates: { canonical: `/frontier/${a.slug}` },
  };
}

export default async function FrontierAreaPage({ params }: Props) {
  const a = getFrontierArea((await params).slug);
  if (!a) notFound();
  const idx = frontierAreas.findIndex((x) => x.slug === a.slug);
  const next = frontierAreas[(idx + 1) % frontierAreas.length];
  const status = frontierStatus[a.status];
  const offered = a.status !== 'exploring';
  const labsWork = demonstrations.filter((d) => d.frontier === a.slug);
  const path = [
    { label: 'Now', text: a.path.now },
    { label: 'Next', text: a.path.next },
    { label: 'Later', text: a.path.later },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Frontier', href: '/frontier' }, { label: a.title, href: `/frontier/${a.slug}` }]}
        eyebrow="Frontier technology"
        title={a.title}
        intro={a.summary}
      >
        <div className="flex max-w-2xl flex-col gap-3 rounded-[3px] border border-white/15 bg-white/5 p-5 sm:flex-row sm:items-start sm:gap-4">
          <FrontierStatusTag status={a.status} dark />
          <p className="text-sm leading-relaxed text-white/75">{status.meaning}</p>
        </div>
        <div className="mt-8">
          <ButtonLink href={contactHref(FRONTIER_PROJECT_TYPE)} variant="onDark">
            {offered ? `Talk to us about ${a.title}` : 'Discuss a research partnership'}
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="why-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeader index="01" label="Why it matters" id="why-title" title="The next five to ten years." layout="stacked" className="mb-0" />
          </div>
          <p className="text-lead text-graphite lg:col-span-7" data-reveal>{a.whyItMatters}</p>
        </div>
      </Section>

      <Section tone="white" labelledBy="focus-title">
        <SectionHeader index="02" label="Focus" id="focus-title" title="Where the work concentrates." />
        <ul data-reveal className="grid gap-px border border-line bg-line md:grid-cols-2">
          {a.focus.map((f) => (
            <li key={f.name} className="bg-white p-7">
              <h3 className="font-medium text-ink">{f.name}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{f.detail}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="ink" labelledBy="path-title">
        <SectionHeader dark index="03" label="Path" id="path-title" title="Where it stands, and where it is going." intro="Intentions, not promises. Each step happens when the evidence supports it." />
        <ol className="grid gap-px bg-white/10 md:grid-cols-3">
          {path.map((p) => (
            <li key={p.label} className="bg-ink py-6 pr-6 md:px-6 md:first:pl-0" data-reveal>
              <p className="eyebrow text-accent">{p.label}</p>
              <p className="mt-4 leading-relaxed text-white/80">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper" labelledBy="connects-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeader index="04" label="Connections" id="connects-title" title="What it grows out of." layout="stacked" className="mb-0" />
            <p className="mt-5 leading-relaxed text-slate">
              Frontier areas build on capabilities we deliver today, so the engineering discipline carries over even where the technology is new to us.
            </p>
            <RelatedReading articles={getArticlesFor('frontier', a.slug)} className="mt-12" />
            {labsWork.length > 0 && (
              <div className="mt-12">
                <p className="eyebrow">In Labs</p>
                <ul className="mt-4 space-y-2">
                  {labsWork.map((d) => <li key={d.slug}><TextLink href={`/products-labs#${d.slug}`}>{d.title} ({d.kind.toLowerCase()})</TextLink></li>)}
                </ul>
              </div>
            )}
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <p className="eyebrow">Builds on</p>
            <ul className="mt-4 border-t border-line">
              {a.buildsOn.map((slug) => {
                const c = getCapability(slug);
                return c ? (
                  <li key={slug} className="border-b border-line py-3">
                    <Link href={`/capabilities/${c.slug}`} className="text-ink hover:text-accent-ink"><span className="mr-3 font-mono text-xs text-mist">{c.code}</span>{c.title}</Link>
                  </li>
                ) : null;
              })}
            </ul>
            <p className="eyebrow mt-10">Where it applies</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {a.industries.map((id) => {
                const f = industries.find((x) => x.id === id);
                return f ? (
                  <li key={id}>
                    <Link href={`/industries#${f.id}`} className="inline-block rounded-[2px] border border-line bg-white px-3 py-1.5 text-sm text-graphite hover:border-accent-ink">{f.title}</Link>
                  </li>
                ) : null;
              })}
            </ul>
            <div className="mt-10"><TextLink href={`/frontier/${next.slug}`}>Next frontier: {next.title}</TextLink></div>
          </div>
        </div>
      </Section>

      <CtaBand
        title={offered ? `Have a problem in ${a.title.toLowerCase()}?` : 'Building in this space?'}
        text={
          offered
            ? 'Tell us about it. We will say which parts we can deliver today and which are still ahead of us.'
            : 'We are looking for research partners, hardware partners and early clients with a real problem. Tell us what you are working on.'
        }
        cta={offered ? 'Start a conversation' : 'Discuss a partnership'}
        href={contactHref(FRONTIER_PROJECT_TYPE)}
      />
    </>
  );
}
