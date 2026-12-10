import type { Metadata } from 'next';
import Link from 'next/link';
import { products, productStatusLabel, researchAreas, demonstrations } from '@/content/labs';
import { evolution } from '@/content/company';
import type { ProductStatus } from '@/content/types';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import { RuleList, Section, SectionEyebrow, SectionHeader, Tag, TextLink } from '@/components/site/ui';
import { getArticle } from '@/content/insights';
import { getSolution } from '@/content/solutions';
import { getFrontierArea } from '@/content/frontier';

export const metadata: Metadata = {
  title: 'Products & Labs — Research, Prototypes and Proprietary Software',
  description:
    'JABADY Labs turns recurring engineering problems into reusable software and research. Every product and project is labelled with its real status.',
  alternates: { canonical: '/products-labs' },
};

/** What each status label promises. Shown as a key while no products are listed. */
const statusMeaning: Record<ProductStatus, string> = {
  available: 'Usable by customers today.',
  'active-development': 'Being built against a confirmed scope.',
  research: 'Exploration. No claims about results until there is evidence.',
  roadmap: 'Committed for the future, not yet in development.',
};

const groups: { status: ProductStatus; title: string; empty: string }[] = [
  { status: 'available', title: 'Available products', empty: 'Product listings are being prepared and will appear here with their confirmed status.' },
  { status: 'active-development', title: 'Active development', empty: 'Products in active development will be listed here once their scope is confirmed.' },
  { status: 'research', title: 'Research & experiments', empty: 'See the research directions below.' },
  { status: 'roadmap', title: 'Future roadmap', empty: 'Roadmap items will be published when they are committed.' },
];

export default function ProductsLabsPage() {
  // With no products yet, four empty boxes would lead the page. Show what exists
  // first (research, demonstrations) and reduce the status grid to a short key.
  const hasProducts = products.length > 0;
  const n = (i: number) => String(i).padStart(2, '0');
  const idx = hasProducts ? { research: 2, demos: 3, model: 4 } : { research: 1, demos: 2, status: 3, model: 4 };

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
          ...(hasProducts ? [{ id: 'products-title', title: 'Products' }] : []),
          { id: 'research-title', title: 'Research directions' },
          { id: 'demos-title', title: 'Engineering demonstrations' },
          ...(hasProducts ? [] : [{ id: 'status-title', title: 'How Labs labels its work' }]),
          { id: 'model-title', title: 'The model' },
        ]}
      />

      {hasProducts && (
      <Section tone="paper" bordered={false} labelledBy="products-title">
        <SectionHeader index="01" label="Products" id="products-title" title="Products by status." intro="Available means usable today. Everything else is labelled as development, research or roadmap." />
        <div data-reveal className="grid gap-px border border-line bg-line md:grid-cols-2">
          {groups.map((g) => {
            const items = products.filter((p) => p.status === g.status);
            return (
              <div key={g.status} className="bg-paper p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-h3">{g.title}</h3>
                  <Tag tone={g.status === 'available' ? 'accent' : 'neutral'}>{productStatusLabel[g.status]}</Tag>
                </div>
                {items.length === 0 ? (
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-slate">{g.empty}</p>
                ) : (
                  <ul className="mt-5 space-y-5">
                    {items.map((p) => (
                      <li key={p.name} className="rounded-[4px] border border-line bg-white p-6">
                        <div className="flex flex-wrap items-center gap-2"><Tag>{p.category}</Tag><Tag tone="accent">{productStatusLabel[p.status]}</Tag></div>
                        <h4 className="mt-4 text-lg font-semibold text-ink">{p.name}</h4>
                        <p className="mt-2 leading-relaxed text-slate">{p.description}</p>
                        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                          <div><dt className="eyebrow">For</dt><dd className="mt-1 text-graphite">{p.targetCustomer}</dd></div>
                          <div><dt className="eyebrow">Problem solved</dt><dd className="mt-1 text-graphite">{p.problem}</dd></div>
                        </dl>
                        <ul className="mt-4 flex flex-wrap gap-2">{p.capabilities.map((c) => <li key={c}><Tag>{c}</Tag></li>)}</ul>
                        <Link href={p.cta.href} className="mt-5 inline-block text-sm font-medium text-accent-ink hover:underline">{p.cta.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </Section>
      )}

      <Section tone={hasProducts ? 'white' : 'paper'} bordered={hasProducts} labelledBy="research-title">
        <SectionHeader index={n(idx.research)} label="Research directions" id="research-title" title="What Labs is exploring." intro="These are areas of research and experimentation. They are not products, and we make no claims about results until there is evidence to share."
          action={<TextLink href="/frontier">Longer-term frontier technologies</TextLink>}
        />
        <dl data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {researchAreas.map((r) => (
            <div key={r.title} className={hasProducts ? 'bg-white p-7' : 'bg-paper p-7'}>
              <dt className="flex items-center justify-between gap-4 font-medium text-ink">{r.title}<Tag>Research</Tag></dt>
              <dd className="mt-2 leading-relaxed text-slate">{r.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="demonstrations" tone={hasProducts ? 'paper' : 'white'} labelledBy="demos-title">
        <SectionHeader
          index={n(idx.demos)} label="Engineering demonstrations" id="demos-title"
          title="Reference implementations, labelled honestly."
          intro="JABADY does not yet publish client case studies. These reference architectures show how we approach each class of problem. A label changes only when it becomes true, for example when a scenario becomes a working prototype."
        />
        <div className="space-y-6">
          {demonstrations.map((d) => (
            <article key={d.slug} id={d.slug} className={`grid gap-8 rounded-[4px] border border-line p-7 sm:p-9 lg:grid-cols-12 ${hasProducts ? 'bg-white' : 'bg-paper'}`} data-reveal>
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

      {!hasProducts && idx.status && (
        <Section tone="paper" labelledBy="status-title">
          <div className="grid gap-10 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-4">
              <SectionEyebrow index={n(idx.status)} label="Product status" />
              <h2 id="status-title" className="mt-6 text-h3 sm:text-2xl">How Labs labels its work.</h2>
              <p className="mt-4 leading-relaxed text-slate">
                No products are listed yet. Each one will appear here with one of these four labels, and a label changes only when it becomes true.
              </p>
            </div>
            <dl className="grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-8">
              {groups.map((g) => (
                <div key={g.status} className="bg-paper p-6">
                  <dt><Tag tone={g.status === 'available' ? 'accent' : 'neutral'}>{productStatusLabel[g.status]}</Tag></dt>
                  <dd className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{statusMeaning[g.status]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>
      )}

      <Section tone="white" labelledBy="model-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionEyebrow index={n(idx.model)} label="The model" />
            <h2 id="model-title" className="mt-6 text-h2">From services to intellectual property.</h2>
            <p className="mt-5 leading-relaxed text-slate">Services fund the company and keep us close to real problems. Products capture what we learn. Research keeps our engineering ahead. Only Phase 1 describes what JABADY does today.</p>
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
