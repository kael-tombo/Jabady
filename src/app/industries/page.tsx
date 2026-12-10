import type { Metadata } from 'next';
import Link from 'next/link';
import { industries } from '@/content/industries';
import { getCapability } from '@/content/capabilities';
import { getFrontierFor } from '@/content/frontier';
import { offersForIndustry } from '@/content/offers';
import FrontierLinks from '@/components/site/FrontierLinks';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import { Icon } from '@/components/site/icons';
import { JumpNav, RuleList, Section } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Industries — Enterprise and Industrial Operations',
  description:
    'Where JABADY applies intelligent systems: business operations; mining, manufacturing, energy, logistics and infrastructure; and specialized digital ecosystems.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Industries', href: '/industries' }]}
        eyebrow="Industries"
        title="Three market families where intelligence changes operations."
        intro="The same recurring problems show up in every sector: documents re-keyed by hand, knowledge nobody can find, equipment that fails without warning. Each family below lists where to start. The sectors show where our capabilities apply; they are not a list of past clients."
      >
        <JumpNav label="Industry families" items={industries} />
      </PageHero>
      <OnThisPage items={industries.map((f) => ({ id: `${f.id}-title`, title: f.title }))} />

      {industries.map((f, i) => {
        const dark = f.id === 'industrial-infrastructure';
        return (
          <Section key={f.id} id={f.id} tone={dark ? 'ink' : i % 2 ? 'white' : 'paper'} bordered={i > 0} labelledBy={`${f.id}-title`}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5" data-reveal>
                <p className="eyebrow">{String(i + 1).padStart(2, '0')} · Market family</p>
                <Icon name={f.icon} className={`mt-8 size-7 ${dark ? 'text-accent' : 'text-ink'}`} />
                <h2 id={`${f.id}-title`} className={`mt-5 text-h2 ${dark ? 'text-white' : ''}`}>{f.title}</h2>
                <p className={`mt-5 text-lead ${dark ? 'text-white/70' : 'text-slate'}`}>{f.summary}</p>
                <p className="eyebrow mt-10">Typical challenges</p>
                <div className="mt-4"><RuleList dark={dark} items={f.challenges} /></div>
              </div>
              <div className="lg:col-span-6 lg:col-start-7" data-reveal>
                <p className="eyebrow">Sectors &amp; focus</p>
                <dl className={`mt-4 border-t ${dark ? 'border-line-dark' : 'border-line'}`}>
                  {f.sectors.map((s) => (
                    <div key={s.name} className={`grid gap-1 border-b py-5 sm:grid-cols-5 sm:gap-6 ${dark ? 'border-line-dark' : 'border-line'}`}>
                      <dt className={`font-medium sm:col-span-2 ${dark ? 'text-white' : 'text-ink'}`}>{s.name}</dt>
                      <dd className={`leading-relaxed sm:col-span-3 ${dark ? 'text-white/65' : 'text-slate'}`}>{s.focus}</dd>
                    </div>
                  ))}
                </dl>
                <p className="eyebrow mt-10">Where to start</p>
                <ul className={`mt-4 border-t ${dark ? 'border-line-dark' : 'border-line'}`}>
                  {offersForIndustry(f.id).map((o) => (
                    <li key={o.slug}>
                      <Link href={`/offers#${o.slug}`} className={`flex items-baseline justify-between gap-4 border-b py-3 ${dark ? 'border-line-dark text-white hover:text-accent' : 'border-line text-ink hover:text-accent-ink'}`}>
                        <span className="font-medium">{o.title}</span>
                        <span className={`font-mono text-xs ${dark ? 'text-white/55' : 'text-mist'}`}>{o.duration}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="eyebrow mt-10">Relevant capabilities</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {f.capabilities.map((slug) => {
                    const c = getCapability(slug);
                    return c ? (
                      <li key={slug}>
                        <Link
                          href={`/capabilities/${slug}`}
                          className={`inline-block rounded-[2px] border px-3 py-1.5 text-sm ${dark ? 'border-white/20 text-white/80 hover:border-accent hover:text-white' : 'border-line bg-white text-graphite hover:border-accent-ink'}`}
                        >
                          {c.title}
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
                <FrontierLinks areas={getFrontierFor('industry', f.id)} label="On the horizon" dark={dark} className="mt-10" />
              </div>
            </div>
          </Section>
        );
      })}

      <CtaBand title="Operating in a demanding environment?" text="Tell us about your operations, systems and constraints. We will tell you where intelligent systems can realistically help." />
    </>
  );
}
