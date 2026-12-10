import type { Metadata } from 'next';
import { engagements, engagementModels } from '@/content/engagements';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import { ButtonLink, JumpNav, RuleList, Section, SectionHeader, Tag } from '@/components/site/ui';
import { contactHref, projectTypeForEngagement } from '@/lib/contact-schema';

export const metadata: Metadata = {
  title: 'Engagement Models — How We Work With You',
  description:
    'Five engagement families, from assessment and proof of concept to production delivery and managed operations, each with clear deliverables and scope.',
  alternates: { canonical: '/engagements' },
};

export default function EngagementsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Solutions', href: '/solutions' }, { label: 'Engagement models', href: '/engagements' }]}
        eyebrow="Commercial architecture"
        title="Clear scope. Clear deliverables. Decisions at every stage."
        intro="We do not publish fixed prices or promise returns before we understand your context. We do make the shape of every engagement explicit: who it is for, what you receive and where it stops."
      >
        <JumpNav label="Engagement families" items={engagements.map((e) => ({ id: e.slug, title: e.title }))} />
      </PageHero>
      <OnThisPage items={[{ id: 'models-title', title: 'Engagement models' }, ...engagements.map((e) => ({ id: `${e.slug}-title`, title: e.title }))]} />

      <Section tone="paper" bordered={false} labelledBy="models-title">
        <SectionHeader index="01" label="Engagement models" id="models-title" title="Ways to start, and ways to continue." intro="Most organizations begin with an assessment or a proof of concept and continue only when the evidence supports it." />
        {/* The first four models are entry points, the last three are how work continues;
            showing them as two rows says so, and avoids an empty eighth cell in a 4-column grid. */}
        <div className="space-y-10">
          {[
            { label: 'Ways to start', items: engagementModels.slice(0, 4), cols: 'lg:grid-cols-4' },
            { label: 'Ways to continue', items: engagementModels.slice(4), cols: 'lg:grid-cols-3' },
          ].map((row) => (
            <div key={row.label}>
              <p className="eyebrow mb-4">{row.label}</p>
              <dl data-reveal className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${row.cols}`}>
                {row.items.map((m) => (
                  <div key={m.model} className="bg-paper p-6 sm:last:odd:col-span-2 lg:last:odd:col-span-1">
                    <dt className="font-medium text-ink">{m.model}</dt>
                    <dd className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{m.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      {engagements.map((e, i) => (
        <Section key={e.slug} id={e.slug} tone={i % 2 ? 'paper' : 'white'} labelledBy={`${e.slug}-title`}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal>
              <p className="eyebrow"><span className="text-accent-ink">{String(i + 1).padStart(2, '0')}</span> · Engagement family</p>
              <h2 id={`${e.slug}-title`} className="mt-5 text-h2">{e.title}</h2>
              <p className="eyebrow mt-8">Who it is for</p>
              <p className="mt-2 leading-relaxed text-graphite">{e.audience}</p>
              <p className="eyebrow mt-6">Customer problem</p>
              <p className="mt-2 leading-relaxed text-graphite">{e.problem}</p>
              <ul className="mt-6 flex flex-wrap gap-2">{e.models.map((m) => <li key={m}><Tag tone="accent">{m}</Tag></li>)}</ul>
              <div className="mt-8"><ButtonLink href={contactHref(projectTypeForEngagement[e.slug])} variant="secondary">Discuss this engagement</ButtonLink></div>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7" data-reveal>
              <div><p className="eyebrow mb-4">Deliverables</p><RuleList items={e.deliverables} /></div>
              <div><p className="eyebrow mb-4">Typical stages</p><RuleList items={e.stages} /></div>
              <div className="sm:col-span-2">
                <p className="eyebrow mb-4">Scope boundaries</p>
                <ul className="space-y-2 text-[0.9375rem] leading-relaxed text-slate">
                  {e.boundaries.map((b) => <li key={b} className="border-l-2 border-line-strong pl-4">{b}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      ))}

      <CtaBand />
    </>
  );
}
