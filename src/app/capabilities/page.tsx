import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { capabilities } from '@/content/capabilities';
import { brandPillars } from '@/content/company';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { Icon } from '@/components/site/icons';
import { Section, SectionHeader } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Capabilities — Enterprise AI, Data, Automation & Industrial Intelligence',
  description:
    'Six engineering domains: enterprise AI engineering, data & intelligence engineering, enterprise software & integration, intelligent automation, AI infrastructure & operations, and applied & industrial intelligence.',
  alternates: { canonical: '/capabilities' },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Capabilities', href: '/capabilities' }]}
        eyebrow="Capabilities"
        title="Six engineering domains, designed to work as one."
        intro="Intelligent systems fail at the seams between disciplines. We organize our practice so that AI, data, software, automation, infrastructure and industrial engineering are delivered together."
      />

      <Section tone="paper" bordered={false} labelledBy="domains-title">
        <h2 id="domains-title" className="sr-only">Capability domains</h2>
        <div className="space-y-px overflow-hidden border border-line bg-line">
          {capabilities.map((c) => (
            <Link key={c.slug} href={`/capabilities/${c.slug}`} data-reveal className="group grid gap-6 bg-paper p-7 transition-colors hover:bg-white sm:p-10 lg:grid-cols-12 lg:gap-10">
              <div className="flex items-start gap-5 lg:col-span-5">
                <span className="font-mono text-sm text-accent-ink">{c.code}</span>
                <div>
                  <Icon name={c.icon} className="size-6 text-ink" />
                  <h3 className="mt-5 text-h3 sm:text-2xl">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate">{c.summary}</p>
                </div>
              </div>
              <ul className="flex flex-wrap content-start gap-2 lg:col-span-6">
                {c.disciplines.map((d) => (
                  <li key={d.name} className="rounded-[2px] border border-line bg-white px-3 py-1.5 text-sm text-graphite">{d.name}</li>
                ))}
              </ul>
              <ArrowUpRight aria-hidden className="hidden size-5 text-mist transition-colors group-hover:text-accent-ink lg:col-span-1 lg:block lg:justify-self-end" />
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="white" labelledBy="pillars-title">
        <SectionHeader
          label="Brand architecture" id="pillars-title"
          title="One company, four pillars."
          intro="Our capabilities are delivered through four strategic pillars of a single company. They describe how we organize expertise, not separate legal entities."
        />
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {brandPillars.map((p) => (
            <div key={p.id} className="bg-white p-7" data-reveal>
              <dt className="font-medium text-ink">{p.name}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{p.scope}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand title="Not sure which capability you need?" text="Describe the challenge. We will tell you honestly which disciplines it involves and where to start." cta="Discuss your project" />
    </>
  );
}
