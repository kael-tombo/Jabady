import type { Metadata } from 'next';
import { products, productStatusLabel, researchAreas, demonstrations } from '@/content/labs';
import { evolution } from '@/content/company';
import type { ProductStatus } from '@/content/types';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import { ButtonLink, RuleList, Section, SectionEyebrow, SectionHeader, Tag, TextLink } from '@/components/site/ui';
import { getArticle } from '@/content/insights';
import { getSolution } from '@/content/solutions';
import { getFrontierArea } from '@/content/frontier';

export const metadata: Metadata = {
  title: 'Products & Labs — Research and Proprietary Software',
  description:
    'JABADY Labs turns recurring engineering problems into reusable software and research. Every product and project is labelled with its real status.',
  alternates: { canonical: '/products-labs' },
};

/** What each status label promises. */
const statusMeaning: Record<ProductStatus, string> = {
  available: 'Usable by customers today.',
  'active-development': 'Being built against a confirmed scope.',
  research: 'Exploration. No claims about results until there is evidence.',
  roadmap: 'Committed for the future, not yet in development.',
};

const groups: { status: ProductStatus; title: string }[] = [
  { status: 'available', title: 'Available' },
  { status: 'active-development', title: 'Active development' },
  { status: 'research', title: 'Research & experiments' },
  { status: 'roadmap', title: 'Future roadmap' },
];

export default function ProductsLabsPage() {
  // Only groups that have products are shown; the status key explains the other
  // labels, so the page never leads with empty boxes.
  const filled = groups.filter((g) => products.some((p) => p.status === g.status));

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Products & Labs', href: '/products-labs' }]}
        eyebrow="JABADY Labs"
        title="Engineering today. Building tomorrow’s platforms."
        intro="Our client engineering shows us which problems recur across organizations. Labs is where we turn the most important of them into reusable software, prototypes and research. Every item here carries its true status."
      />
      <OnThisPage
        items={[
          { id: 'products-title', title: 'Products' },
          { id: 'demos-title', title: 'Engineering demonstrations' },
          { id: 'research-title', title: 'Research directions' },
          { id: 'status-title', title: 'How Labs labels its work' },
          { id: 'model-title', title: 'The model' },
        ]}
      />

      <Section tone="paper" bordered={false} labelledBy="products-title">
        <SectionHeader index="01" label="Products" id="products-title" title="Use them today." intro="Available means usable now, by anyone. Other products will be listed here with their real status as they reach that point." />
        <div className="space-y-10">
          {filled.map((g) => (
            <div key={g.status}>
              <h3 className="eyebrow mb-4">{g.title}</h3>
              <ul data-reveal className="grid gap-px border border-line bg-line md:grid-cols-2">
                {products.filter((p) => p.status === g.status).map((p) => (
                  <li key={p.name} className="flex flex-col bg-white p-7">
                    <div className="flex flex-wrap items-center gap-2"><Tag>{p.category}</Tag><Tag tone={p.status === 'available' ? 'accent' : 'neutral'}>{productStatusLabel[p.status]}</Tag></div>
                    <h4 className="mt-5 text-h3">{p.name}</h4>
                    <p className="mt-3 flex-1 leading-relaxed text-slate">{p.description}</p>
                    <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                      <div><dt className="eyebrow">For</dt><dd className="mt-1 text-graphite">{p.targetCustomer}</dd></div>
                      <div><dt className="eyebrow">Problem solved</dt><dd className="mt-1 text-graphite">{p.problem}</dd></div>
                    </dl>
                    <div className="mt-6"><ButtonLink href={p.cta.href} variant="secondary">{p.cta.label}</ButtonLink></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="demonstrations" tone="white" labelledBy="demos-title">
        <SectionHeader
          index="02" label="Engineering demonstrations" id="demos-title"
          title="Reference implementations, labelled honestly."
          intro="JABADY does not yet publish client case studies. These reference architectures show how we approach each class of problem, and three of them are the basis of a starter offer. A label changes only when it becomes true, for example when a scenario becomes a working prototype."
          action={<TextLink href="/offers">Starter offers built on these designs</TextLink>}
        />
        <div className="space-y-6">
          {demonstrations.map((d) => (
            <article key={d.slug} id={d.slug} className="grid gap-8 rounded-[4px] border border-line bg-paper p-7 sm:p-9 lg:grid-cols-12" data-reveal>
              <div className="lg:col-span-5">
                <div className="flex flex-wrap gap-2"><Tag tone="accent">{d.kind}</Tag><Tag>{d.domain}</Tag></div>
                <h3 className="mt-5 text-h3 sm:text-2xl">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{d.summary}</p>
                <DemonstrationLinks article={d.article} solution={d.solution} frontier={d.frontier} />
              </div>
              <div className="lg:col-span-4">
                <p className="eyebrow mb-3">Architecture</p>
                <ul className="space-y-2 font-mono text-[0.8125rem] text-graphite">{d.architecture.map((a) => <li key={a}>→ {a}</li>)}</ul>
              </div>
              <div className="lg:col-span-3">
                <p className="eyebrow mb-3">What it shows</p>
                <ul className="space-y-3 text-sm leading-relaxed text-slate">{d.whatItShows.map((w) => <li key={w}>{w}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper" labelledBy="research-title">
        <SectionHeader index="03" label="Research directions" id="research-title" title="What Labs is exploring." intro="These are areas of research and experimentation. They are not products, and we make no claims about results until there is evidence to share."
          action={<TextLink href="/frontier">Longer-term frontier technologies</TextLink>}
        />
        <dl data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {researchAreas.map((r) => (
            <div key={r.title} className="bg-paper p-7">
              <dt className="flex items-center justify-between gap-4 font-medium text-ink">{r.title}<Tag>Research</Tag></dt>
              <dd className="mt-2 leading-relaxed text-slate">{r.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="status-title">
        <div className="grid gap-10 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-4">
            <SectionEyebrow index="04" label="Product status" />
            <h2 id="status-title" className="mt-6 text-h3 sm:text-2xl">How Labs labels its work.</h2>
            <p className="mt-4 leading-relaxed text-slate">Every product carries one of these four labels, and a label changes only when it becomes true.</p>
          </div>
          <dl className="grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {groups.map((g) => (
              <div key={g.status} className="bg-white p-6">
                <dt><Tag tone={g.status === 'available' ? 'accent' : 'neutral'}>{productStatusLabel[g.status]}</Tag></dt>
                <dd className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{statusMeaning[g.status]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="paper" labelledBy="model-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionEyebrow index="05" label="The model" />
            <h2 id="model-title" className="mt-6 text-h2">From services to intellectual property.</h2>
            <p className="mt-5 leading-relaxed text-slate">Services fund the company and keep us close to real problems. Products capture what we learn. Research keeps our engineering ahead. Only Horizon 1 describes what JABADY does today.</p>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <RuleList items={evolution.map((e) => <span key={e.phase}><strong className="font-medium text-ink">{e.phase}: {e.title}.</strong> {e.text}{e.current ? '' : ' (Ambition)'}</span>)} />
          </div>
        </div>
      </Section>

      <CtaBand title="Interested in a Labs product or a research partnership?" text="Tell us what you are working on. We are open to design partners and research collaborations where the fit is genuine." cta="Get in touch" />
    </>
  );
}

/** "Read the engineering notes" and "related solution" links under a demonstration. */
function DemonstrationLinks({ article, solution, frontier }: { article?: string; solution?: string; frontier?: string }) {
  const a = article ? getArticle(article) : undefined;
  const s = solution ? getSolution(solution) : undefined;
  const f = frontier ? getFrontierArea(frontier) : undefined;
  if (!a && !s && !f) return null;
  return (
    <ul className="mt-6 space-y-2">
      {a && <li><TextLink href={`/insights/${a.slug}`}>Read the engineering notes</TextLink></li>}
      {s && <li><TextLink href={`/solutions/${s.slug}`}>Solution: {s.title}</TextLink></li>}
      {f && <li><TextLink href={`/frontier/${f.slug}`}>Frontier: {f.title}</TextLink></li>}
    </ul>
  );
}
