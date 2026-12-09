import type { Metadata } from 'next';
import Link from 'next/link';
import { frontierAreas, frontierStatus } from '@/content/frontier';
import type { FrontierStatus } from '@/content/types';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import FrontierStatusTag from '@/components/site/FrontierStatusTag';
import { Icon } from '@/components/site/icons';
import { ButtonLink, RuleList, Section, SectionHeader, TextLink } from '@/components/site/ui';
import { contactHref, FRONTIER_PROJECT_TYPE } from '@/lib/contact-schema';
import JsonLd from '@/components/site/JsonLd';
import { absoluteUrl } from '@/config/site';

export const metadata: Metadata = {
  title: 'Frontier Technologies — Robotics, Electronics, Quantum, Edge AI and Energy',
  description:
    'Where JABADY is heading over the next five to ten years: edge and physical AI, next-generation AI and data, energy technology, robotics, embedded electronics and quantum technologies, each with an honest status.',
  alternates: { canonical: '/frontier' },
};

const groups: { status: FrontierStatus; title: string; intro: string }[] = [
  { status: 'delivering', title: 'Delivering', intro: 'Frontier areas we now offer to clients.' },
  { status: 'extending', title: 'Extending today’s work', intro: 'Areas that grow directly out of the capabilities we deliver now.' },
  { status: 'exploring', title: 'Exploring', intro: 'Research directions. We are building knowledge and partnerships, not selling them yet.' },
];

const promotion = [
  'A real problem, brought by a client or partner, that the area would solve.',
  'People on the team, or a named partner, with hands-on experience in it.',
  'A working prototype in Labs, published with its label.',
  'A first delivery with a client or partner. Only then does the status change.',
];

export default function FrontierPage() {
  // Groups with no areas are skipped, so numbering follows what is shown (01 is the status key).
  const visibleGroups = groups
    .map((g) => ({ ...g, areas: frontierAreas.filter((a) => a.status === g.status) }))
    .filter((g) => g.areas.length > 0);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Frontier technologies',
          itemListElement: frontierAreas.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: absoluteUrl(`/frontier/${a.slug}`) })),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Frontier', href: '/frontier' }]}
        eyebrow="Frontier technologies"
        title="Building toward the next decade of intelligent systems."
        intro="Today we deliver enterprise AI, data, industrial intelligence and software engineering. These are the areas we are extending into over the next five to ten years, from edge AI and energy systems to robotics, embedded electronics and quantum technologies. Each one says plainly how far along it is."
      >
        <ButtonLink href={contactHref(FRONTIER_PROJECT_TYPE)} variant="onDark">Discuss a research partnership</ButtonLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="status-key-title">
        <SectionHeader
          index="01" label="How to read this page" id="status-key-title"
          title="Three labels, used strictly."
          intro="A label changes only when it becomes true. Nothing here describes past client work."
          layout="inline"
        />
        <dl className="grid gap-px border border-line bg-line md:grid-cols-3">
          {(Object.keys(frontierStatus) as FrontierStatus[]).map((s) => (
            <div key={s} className="bg-paper p-6">
              <dt><FrontierStatusTag status={s} /></dt>
              <dd className="mt-3 text-sm leading-relaxed text-slate">{frontierStatus[s].meaning}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {visibleGroups.map(({ areas, ...g }, i) => (
        <Section key={g.status} tone={i % 2 ? 'paper' : 'white'} labelledBy={`group-${g.status}-title`}>
          <SectionHeader index={`0${i + 2}`} label={frontierStatus[g.status].label} id={`group-${g.status}-title`} title={g.title} intro={g.intro} layout="inline" />
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.slug} className={i % 2 ? 'bg-paper' : 'bg-white'}>
                <Link href={`/frontier/${a.slug}`} className="group flex h-full flex-col p-7">
                  <div className="flex items-center justify-between">
                    <Icon name={a.icon} className="size-6 text-accent-ink" />
                    <FrontierStatusTag status={a.status} />
                  </div>
                  <h3 className="mt-6 text-h3 group-hover:text-accent-ink">{a.title}</h3>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-slate">{a.summary}</p>
                  <span className="mt-6 text-sm font-medium text-accent-ink">Read the direction →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section tone="ink" labelledBy="promotion-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeader dark label="From exploring to delivering" id="promotion-title" title="What it takes for a label to change." layout="stacked" className="mb-0" />
            <p className="mt-5 leading-relaxed text-white/70">
              Every frontier area has to clear this bar before we offer it as a service. Until then, it stays labelled as what it is.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <RuleList dark items={promotion} />
            <div className="mt-8"><TextLink dark href="/products-labs">See what Labs is working on</TextLink></div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Working on robots, devices, energy or quantum?"
        text="We are looking for research partners, hardware partners and early clients with a real problem in these areas. Tell us what you are building."
        cta="Discuss a partnership"
        href={contactHref(FRONTIER_PROJECT_TYPE)}
      />
    </>
  );
}
