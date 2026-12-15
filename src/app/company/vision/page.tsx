import type { Metadata } from 'next';
import { site } from '@/config/site';
import { purpose, vision, positioning, beliefs, antiGoals, horizons, reach, longRangeVision } from '@/content/vision';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import { RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Vision & Philosophy — The Long-Term Direction',
  description:
    'Why JABADY exists, what it believes, and how it intends to grow over a decade: from engineering partner to products, sector platforms and ventures.',
  alternates: { canonical: '/company/vision' },
};

export default function VisionPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Company', href: '/company' }, { label: 'Vision & philosophy', href: '/company/vision' }]}
        eyebrow="Vision & philosophy"
        title="Working intelligence for the operations that run economies."
        intro="Why JABADY exists, what it believes, what it refuses to become, and how it intends to grow over the next decade, with the condition for every step written down."
      />
      <OnThisPage
        items={[
          { id: 'purpose-title', title: 'Purpose, vision, mission' },
          { id: 'positioning-title', title: 'Positioning' },
          { id: 'beliefs-title', title: 'What we believe' },
          { id: 'anti-title', title: 'What we will not become' },
          { id: 'horizons-title', title: 'The long-term path' },
          { id: 'reach-title', title: 'Where the vision reaches' },
        ]}
      />

      <Section tone="paper" bordered={false} labelledBy="purpose-title">
        <SectionHeader index="01" label="Purpose, vision, mission" id="purpose-title" title="Why we exist, and where we are going." />
        <dl data-reveal className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {[
            { label: 'Purpose', sub: 'Why we exist', text: purpose },
            { label: 'Vision', sub: 'The world we are building toward', text: vision },
            { label: 'Mission', sub: 'What we do today', text: `${site.valueProposition} ${site.narrative}` },
          ].map((b) => (
            <div key={b.label} className="bg-paper p-7 sm:p-8">
              <dt>
                <span className="eyebrow text-accent-ink">{b.label}</span>
                <span className="mt-1 block text-sm text-mist">{b.sub}</span>
              </dt>
              <dd className="mt-5 leading-relaxed text-graphite">{b.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="ink" labelledBy="positioning-title">
        <SectionHeader dark index="02" label="Positioning" id="positioning-title" title="One sentence we hold ourselves to." />
        <dl data-reveal className="border-t border-line-dark">
          {[
            ['For', positioning.forWho],
            [site.name + ' is', positioning.whatWeAre],
            ['Unlike', positioning.unlike],
            ['Because', positioning.because],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-2 border-b border-line-dark py-6 md:grid-cols-12 md:gap-8">
              <dt className="font-mono text-xs uppercase tracking-[0.08em] text-accent md:col-span-2 md:pt-1.5">{k}</dt>
              <dd className="text-lead text-white/85 md:col-span-10">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="beliefs-title">
        <SectionHeader index="03" label="Philosophy" id="beliefs-title" title="What we believe." intro="Six beliefs that decide what we build, what we turn down and how we grow." />
        <dl data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map((b, i) => (
            <div key={b.title} className="bg-white p-7">
              <dt className="flex items-baseline gap-3 font-medium text-ink"><span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')}</span>{b.title}</dt>
              <dd className="mt-3 leading-relaxed text-slate">{b.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="paper" labelledBy="anti-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">04</span> · Anti-goals</p>
            <h2 id="anti-title" className="mt-5 text-h2">What we will not become.</h2>
            <p className="mt-5 leading-relaxed text-slate">A broad vision needs hard edges. These are the shapes we refuse to grow into, however tempting the revenue.</p>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <RuleList items={antiGoals.map((a) => <span key={a.title}><strong className="font-medium text-ink">{a.title}.</strong> {a.text}</span>)} />
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="horizons-title">
        <SectionHeader
          index="05" label="The long-term path" id="horizons-title"
          title="Five horizons, each with a gate."
          intro="From engineering foundations toward a global technology network rooted in Madagascar. Every horizon beyond the first is an ambition, not a current operating footprint. Progress depends on evidence, talent, partnerships and financing."
        />
        <ol data-reveal className="border-t border-line-strong">
          {horizons.map((h) => (
            <li key={h.phase} className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-mist">{h.phase} · {h.timeframe}</p>
                <h3 className="mt-3 flex flex-wrap items-center gap-3 text-h3">{h.title}{h.current ? <Tag tone="accent">Today</Tag> : <Tag>Ambition</Tag>}</h3>
              </div>
              <p className="leading-relaxed text-graphite md:col-span-5">{h.text}</p>
              <div className="md:col-span-4">
                <p className="eyebrow">Gate to move on</p>
                <p className="mt-2 border-l-2 border-accent-ink pl-4 text-[0.9375rem] leading-relaxed text-slate">{h.gate}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ink" labelledBy="2040-title">
        <SectionHeader dark index="06" label={longRangeVision.horizon} id="2040-title" title="A technology network rooted in Madagascar." intro={longRangeVision.statement} />
        <dl className="grid gap-px border border-line-dark bg-line-dark sm:grid-cols-2">
          {longRangeVision.foundations.map((item) => <div key={item.title} className="bg-ink p-7 sm:p-9"><dt className="text-h3 text-white">{item.title}</dt><dd className="mt-4 max-w-lg leading-relaxed text-white/70">{item.text}</dd></div>)}
        </dl>
        <ul className="mt-9 grid gap-4 text-white/80 md:grid-cols-2">{longRangeVision.principles.map(item => <li key={item} className="border-t border-line-dark pt-4">{item}</li>)}</ul>
      </Section>

      <Section tone="paper" labelledBy="reach-title">
        <SectionHeader
          index="06" label="Where the vision reaches" id="reach-title"
          title="Broad in reach, honest about today."
          intro="The same engineering applies across sectors. For each domain: what we offer now, and what we intend to build over the long term."
          action={<TextLink href="/frontier">Frontier technologies and their status</TextLink>}
        />
        <div data-reveal className="border-t border-line-strong">
          <div aria-hidden className="hidden grid-cols-12 gap-6 border-b border-line py-3 md:grid">
            <span className="eyebrow col-span-3">Domain</span>
            <span className="eyebrow col-span-4">Offered now</span>
            <span className="eyebrow col-span-5">Long-term ambition</span>
          </div>
          <dl>
            {reach.map((r) => (
              <div key={r.domain} className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6">
                <dt className="font-medium text-ink md:col-span-3">{r.domain}</dt>
                <dd className="text-slate md:col-span-4"><span className="eyebrow mr-2 md:hidden">Now</span>{r.now}</dd>
                <dd className="text-graphite md:col-span-5"><span className="eyebrow mr-2 md:hidden">Later</span>{r.later}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand title="Building something for the long term?" text="We look for clients, design partners and research collaborators who want intelligent systems that last. Tell us what you are working on." cta="Start a conversation" />
    </>
  );
}
