import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { solutions } from '@/content/solutions';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import { Icon } from '@/components/site/icons';
import { Section, TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Solutions — Workflow, Customer, Knowledge, Modernization, Revenue & Predictive Intelligence',
  description:
    'Six engineered solution families for recurring business problems, each with a defined architecture, implementation approach and measurable outcomes.',
  alternates: { canonical: '/solutions' },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Solutions', href: '/solutions' }]}
        eyebrow="Solutions"
        title="Engineered answers to recurring business problems."
        intro="Solutions are approaches we deliver as projects and adapt to your systems and constraints. They are not off-the-shelf software. Each one starts by defining how success will be measured."
      >
        <TextLink dark href="/engagements">See how engagements are structured</TextLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="solutions-list">
        <h2 id="solutions-list" className="sr-only">Solution families</h2>
        <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
          {solutions.map((s, i) => (
            <Link key={s.slug} href={`/solutions/${s.slug}`} data-reveal className="group flex flex-col bg-paper p-8 transition-colors hover:bg-white sm:p-10">
              <div className="flex items-center justify-between">
                <Icon name={s.icon} className="size-6 text-ink" />
                <span className="font-mono text-xs text-mist">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-10 text-2xl font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{s.summary}</p>
              <p className="mt-6 border-t border-line pt-5 text-sm text-slate">
                <span className="eyebrow mr-2">Measured by</span>{s.outcomes.slice(0, 3).join(' · ')}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">
                View solution <ArrowUpRight aria-hidden className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
