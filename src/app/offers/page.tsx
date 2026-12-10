import type { Metadata } from 'next';
import { offers, designPartner } from '@/content/offers';
import { getSolution } from '@/content/solutions';
import { demonstrations } from '@/content/labs';
import { industries } from '@/content/industries';
import { contactHref } from '@/lib/contact-schema';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import Testimonials from '@/components/site/Testimonials';
import { ButtonLink, JumpNav, RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Starter Offers — Fixed-Scope AI Pilots',
  description:
    'Four fixed-scope ways to start with JABADY: a two-week AI Opportunity Sprint, and pilots for knowledge assistants, document automation and equipment health.',
  alternates: { canonical: '/offers' },
};

const rules = [
  { title: 'Fixed scope and duration', text: 'Each offer states what is included, what you provide and what is out of scope before you commit.' },
  { title: 'One price, agreed up front', text: 'After a 30-minute scoping call you receive a single price for the offer as written. No open-ended time and materials.' },
  { title: 'An early exit in every offer', text: 'Each pilot has a checkpoint where you can stop if the evidence says the build will not pay off.' },
];

export default function OffersPage() {
  const industryTitle = (id: string) => industries.find((i) => i.id === id)?.title ?? id;
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Offers', href: '/offers' }]}
        eyebrow="Starter offers"
        title="Four fixed-scope ways to start."
        intro="Most AI projects fail before they start, through vague scope and no exit. Each offer below has a fixed duration, a named deliverable and a point where you can stop. They apply across sectors because the underlying problems do."
      >
        <JumpNav label="Offers" items={offers.map((o) => ({ id: o.slug, title: o.title }))} />
      </PageHero>
      <OnThisPage
        items={[
          { id: 'rules-title', title: 'How the offers work' },
          ...offers.map((o) => ({ id: `${o.slug}-title`, title: o.title })),
          { id: 'partner-title', title: designPartner.title },
        ]}
      />

      <Section tone="paper" bordered={false} labelledBy="rules-title">
        <SectionHeader index="01" label="How the offers work" id="rules-title" title="Designed so you never pay for a doomed build." />
        <dl data-reveal className="grid gap-px border border-line bg-line md:grid-cols-3">
          {rules.map((r) => (
            <div key={r.title} className="bg-paper p-7">
              <dt className="font-medium text-ink">{r.title}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{r.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {offers.map((o, i) => {
        const solution = o.solution ? getSolution(o.solution) : undefined;
        const demo = o.demonstration ? demonstrations.find((d) => d.slug === o.demonstration) : undefined;
        return (
          <Section key={o.slug} id={o.slug} tone={i % 2 ? 'paper' : 'white'} labelledBy={`${o.slug}-title`}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5" data-reveal>
                <p className="eyebrow"><span className="text-accent-ink">{String(i + 2).padStart(2, '0')}</span> · Starter offer</p>
                <h2 id={`${o.slug}-title`} className="mt-5 text-h2">{o.title}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Tag tone="accent">{o.duration}</Tag>
                  {o.industries.map((id) => <Tag key={id}>{industryTitle(id)}</Tag>)}
                </div>
                <p className="mt-6 text-lead text-slate">{o.summary}</p>
                <p className="eyebrow mt-8">Who it is for</p>
                <p className="mt-2 leading-relaxed text-graphite">{o.forWho}</p>
                <p className="eyebrow mt-6">You end with</p>
                <p className="mt-2 leading-relaxed text-graphite">{o.outcome}</p>
                <p className="mt-6 border-l-2 border-accent-ink pl-4 text-[0.9375rem] leading-relaxed text-slate">{o.exit}</p>
                <div className="mt-8"><ButtonLink href={contactHref(o.projectType)}>Start with this offer</ButtonLink></div>
              </div>
              <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7" data-reveal>
                <div className="sm:col-span-2"><p className="eyebrow mb-4">Included</p><RuleList items={o.includes} /></div>
                <div><p className="eyebrow mb-4">You provide</p><RuleList items={o.youProvide} /></div>
                <div>
                  <p className="eyebrow mb-4">Not included</p>
                  <ul className="space-y-2 text-[0.9375rem] leading-relaxed text-slate">
                    {o.notIncluded.map((n) => <li key={n} className="border-l-2 border-line-strong pl-4">{n}</li>)}
                  </ul>
                </div>
                {(solution || demo) && (
                  <ul className="space-y-2 sm:col-span-2">
                    {demo && <li><TextLink href={`/products-labs#${demo.slug}`}>Reference design: {demo.title}</TextLink></li>}
                    {solution && <li><TextLink href={`/solutions/${solution.slug}`}>Where it leads: {solution.title}</TextLink></li>}
                  </ul>
                )}
              </div>
            </div>
          </Section>
        );
      })}

      <Section tone="ink" labelledBy="partner-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow text-accent">Now accepting</p>
            <h2 id="partner-title" className="mt-5 text-h2 text-white">{designPartner.title}</h2>
            <p className="mt-5 text-lead text-white/70">{designPartner.text}</p>
            <div className="mt-8"><ButtonLink href={contactHref('Partnership inquiry')} variant="onDark">Apply as a design partner</ButtonLink></div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8" data-reveal>
            <RuleList dark items={designPartner.terms} />
          </div>
        </div>
      </Section>

      <Testimonials />

      <Section tone="paper" labelledBy="after-title">
        <SectionHeader
          layout="inline" index={String(offers.length + 2).padStart(2, '0')} label="After a pilot" id="after-title"
          title="When the pilot works, the work continues."
          intro="A successful pilot moves into production implementation, dedicated engineering or managed operations, scoped from what the pilot proved."
          action={<TextLink href="/engagements">Engagement models</TextLink>}
        />
      </Section>

      <CtaBand title="Not sure which offer fits?" text="Describe the problem in a few sentences. We will tell you which offer fits, or whether none of them does." cta="Ask us" />
    </>
  );
}
