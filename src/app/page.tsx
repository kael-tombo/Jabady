import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/config/site';
import { positioningPillars, challenges, methodology, evolution } from '@/content/company';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { demonstrations } from '@/content/labs';
import { frontierAreas } from '@/content/frontier';
import FrontierStatusTag from '@/components/site/FrontierStatusTag';
import HeroDiagram from '@/components/site/HeroDiagram';
import CtaBand from '@/components/site/CtaBand';
import { Icon } from '@/components/site/icons';
import { ButtonLink, Section, SectionEyebrow, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Engineering the Intelligent Future` },
  description:
    'JABADY engineers intelligent systems: enterprise AI, data, industrial intelligence and software, extending into robotics, electronics, energy and quantum.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero */}
      <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
        <div className="container-x relative grid gap-14 pb-16 pt-10 sm:pb-20 sm:pt-24 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-28">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">Technology &amp; intelligence company</p>
            <h1 id="hero-title" className="mt-5 text-display text-white sm:mt-6">
              Engineering the <span className="text-accent">Intelligent</span> Future.
            </h1>
            <p className="mt-6 max-w-xl text-lead text-white/85 sm:mt-8">{site.valueProposition}</p>
            <p className="mt-4 max-w-xl text-white/60 leading-relaxed">{site.narrative}</p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <ButtonLink href="/contact" variant="onDark">Discuss your project</ButtonLink>
              <ButtonLink href="/capabilities" variant="ghostDark">Explore our capabilities</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pl-4">
            <div className="rounded-[4px] border border-line-dark bg-ink-2/60 p-5 sm:p-7">
              <HeroDiagram />
              <p className="mt-4 border-t border-line-dark pt-4 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-white/55">
                Operations → Data → Intelligence → Decisions
              </p>
            </div>
          </div>
        </div>
        <div className="hidden border-t border-line-dark lg:block">
          <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
            {positioningPillars.map((p, i) => (
              <li key={p.title} className="border-line-dark py-6 pr-4 text-sm text-white/70 [&:not(:last-child)]:lg:border-r lg:px-6 lg:first:pl-0">
                <span className="mr-2 font-mono text-xs text-accent">0{i + 1}</span>{p.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 — Positioning */}
      <Section tone="paper" bordered={false} labelledBy="positioning-title">
        {/* Statement layout: the thesis runs full width at H1 scale. */}
        <div className="mb-16 sm:mb-20" data-reveal>
          <SectionEyebrow index="01" label="Positioning" />
          <h2 id="positioning-title" className="mt-8 max-w-[16ch] text-h1 text-ink lg:max-w-[22ch]">
            Technology is not the transformation. <span className="text-accent-ink">Intelligence is.</span>
          </h2>
          <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-10">
            <p className="max-w-2xl text-lead text-slate lg:col-span-8 lg:col-start-5">
              Software, data, AI and operations create value only when they work as one system. We engineer that system end to end, from the data on a sensor or in an ERP to the decision a person makes with it.
            </p>
          </div>
        </div>
        <div className="grid border-t border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {positioningPillars.map((p, i) => (
            <div key={p.title} data-reveal className="border-b border-line py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <p className="font-mono text-xs text-accent-ink">0{i + 1}</p>
              <h3 className="mt-4 text-h3">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3 — Challenges */}
      <Section tone="white" labelledBy="challenges-title">
        <SectionHeader
          index="02" label="Business challenges" id="challenges-title"
          title="Complex challenges require integrated intelligence."
          intro="The problems we are asked to solve rarely belong to a single technology. Each one maps to an engineering discipline."
        />
        <div className="border-t border-line-strong">
          <div aria-hidden className="hidden grid-cols-12 gap-6 border-b border-line py-3 md:grid md:px-2">
            <span className="eyebrow col-span-5">Challenge</span>
            <span className="eyebrow col-span-7">How we address it</span>
          </div>
          <ul>
            {challenges.map((c) => {
              const cap = capabilities.find((x) => x.slug === c.capability)!;
              return (
                <li key={c.problem}>
                  <Link
                    href={`/capabilities/${cap.slug}`}
                    className="group grid gap-1 border-b border-line py-5 transition-colors hover:bg-paper md:grid-cols-12 md:gap-6 md:px-2"
                  >
                    <span className="font-medium text-ink md:col-span-5">{c.problem}</span>
                    <span className="flex items-start justify-between gap-4 text-slate md:col-span-7">
                      <span>
                        {c.response}
                        <span className="mt-1.5 block font-mono text-xs text-mist">{cap.code} · {cap.title}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-mist transition-colors group-hover:text-accent-ink" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* 4 — Capabilities */}
      <Section tone="paper" labelledBy="capabilities-title">
        <SectionHeader
          layout="inline"
          index="03" label="Capabilities" id="capabilities-title"
          title="Six engineering domains. One integrated practice."
          intro="Intelligent systems fail at the seams between disciplines, so these six are delivered together."
          action={<TextLink href="/capabilities">All capabilities</TextLink>}
        />
        <div className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-3">
          {capabilities.map((c) => (
            <Link
              key={c.slug}
              href={`/capabilities/${c.slug}`}
              data-reveal
              className="group flex flex-col border-b border-r border-line bg-paper p-4 sm:min-h-64 sm:p-7 transition-colors hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <Icon name={c.icon} className="size-6 text-ink" />
                <span className="font-mono text-xs text-mist">{c.code}</span>
              </div>
              <h3 className="mt-5 text-base font-medium leading-snug sm:mt-10 sm:text-h3">{c.title}</h3>
              <p className="mt-3 hidden flex-1 text-[0.9375rem] leading-relaxed text-slate sm:block">{c.summary}</p>
              <span className="mt-6 hidden items-center gap-1.5 text-sm font-medium text-accent-ink sm:inline-flex">
                Explore <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 5 — Solutions */}
      <Section tone="ink" labelledBy="solutions-title">
        {/* Sticky rail: the header holds while the six solutions scroll past it. */}
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeader
              layout="stacked" className="lg:sticky lg:top-28 lg:mb-0"
              dark index="04" label="Solutions" id="solutions-title"
              title="Built around business outcomes, not technologies."
              intro="Each solution family is an engineered approach to a recurring business problem. We define the measures of success before we build."
              action={<TextLink dark href="/solutions">All solutions</TextLink>}
            />
          </div>
          <ol className="border-t border-line-dark lg:col-span-7">
            {solutions.map((s, i) => (
              <li key={s.slug} data-reveal>
                <Link href={`/solutions/${s.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 border-b border-line-dark py-6 sm:py-8">
                  <span className="pt-1.5 font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-h3 text-white transition-colors group-hover:text-accent">{s.title}</h3>
                    <p className="mt-2 line-clamp-2 leading-relaxed text-white/60 sm:line-clamp-none">{s.summary}</p>
                  </div>
                  <ArrowUpRight aria-hidden className="mt-1 size-5 text-white/40 transition-colors group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 6 — Industries */}
      <Section tone="paper" bordered={false} labelledBy="industries-title">
        <SectionHeader
          index="05" label="Industries" id="industries-title"
          title="Where intelligent systems change operations."
          intro="We focus on environments where the stakes are operational: enterprises running complex processes, and industrial operations where downtime, quality and visibility determine performance."
          action={<TextLink href="/industries">Industries we serve</TextLink>}
        />
        <div data-reveal className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
          {industries.map((f) => (
            <div key={f.id} className={f.id === 'industrial-infrastructure' ? 'on-dark bg-ink p-6 text-white sm:p-8' : 'bg-paper p-6 sm:p-8'}>
              <Icon name={f.icon} className={f.id === 'industrial-infrastructure' ? 'size-6 text-accent' : 'size-6 text-ink'} />
              <h3 className={`mt-8 text-h3 ${f.id === 'industrial-infrastructure' ? 'text-white' : ''}`}>{f.title}</h3>
              <p className={`mt-3 text-[0.9375rem] leading-relaxed ${f.id === 'industrial-infrastructure' ? 'text-white/65' : 'text-slate'}`}>{f.summary}</p>
              <ul className="mt-6 hidden flex-wrap gap-2 sm:flex">
                {f.sectors.map((s) => <li key={s.name}><Tag tone={f.id === 'industrial-infrastructure' ? 'dark' : 'neutral'}>{s.name}</Tag></li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 7 — Methodology */}
      <Section tone="white" labelledBy="method-title">
        <SectionHeader
          layout="inline"
          index="06" label="Engineering methodology" id="method-title"
          title="A disciplined path from objective to operation."
          intro="Every engagement follows the same five stages. Each stage ends with explicit decisions, so you can continue, change course or stop with full information."
        />
        {/* Timeline: one rule, a node per stage. Vertical on mobile, horizontal from md. */}
        <ol className="relative grid gap-10 border-l border-line-strong pl-8 md:grid-cols-5 md:gap-8 md:border-l-0 md:border-t md:pl-0 md:pt-10">
          {methodology.map((m) => (
            <li key={m.step} data-reveal className="relative">
              <span
                aria-hidden
                className="absolute -left-8 top-1 grid size-4 -translate-x-1/2 place-items-center rounded-full border border-accent-ink bg-white md:-top-10 md:left-0 md:-translate-y-1/2 md:translate-x-0"
              >
                <span className="size-1.5 rounded-full bg-accent-ink" />
              </span>
              <p className="font-mono text-sm text-accent-ink">{m.step}</p>
              <h3 className="mt-3 text-h3">{m.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 8 — Proof: engineering demonstrations */}
      <Section tone="paper" labelledBy="proof-title">
        <SectionHeader
          index="07" label="Engineering demonstrations" id="proof-title"
          title="How we approach the work, shown openly."
          intro={<>We do not publish client results we cannot verify. These reference architectures show our engineering approach, and each one is labelled with exactly what it is.</>}
          action={<TextLink href="/products-labs#demonstrations">All demonstrations</TextLink>}
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {demonstrations.filter((d) => !d.frontier).map((d) => (
            <article key={d.slug} data-reveal className="flex flex-col rounded-[4px] border border-line bg-white p-6 sm:p-7">
              <div className="flex flex-wrap gap-2"><Tag tone="accent">{d.kind}</Tag><Tag>{d.domain}</Tag></div>
              <h3 className="mt-6 text-h3">{d.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-slate">{d.summary}</p>
              <ul className="mt-6 hidden space-y-1.5 border-t border-line pt-5 font-mono text-xs text-slate sm:block">
                {d.architecture.slice(0, 4).map((a) => <li key={a}>→ {a}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      {/* 9 — Products & Labs */}
      <Section tone="white" labelledBy="labs-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow flex items-center gap-3"><span className="text-accent-ink">08</span><span aria-hidden className="h-px w-8 bg-line-strong" />Products &amp; Labs</p>
            <h2 id="labs-title" className="mt-6 text-h2">Engineering today. Building tomorrow’s platforms.</h2>
            <p className="mt-5 text-lead text-slate">
              Client engineering shows us which problems recur across organizations. JABADY Labs turns the most important of them into reusable software and research. Every product is labelled with its real status.
            </p>
            <div className="mt-8"><ButtonLink href="/products-labs" variant="secondary">Visit Products &amp; Labs</ButtonLink></div>
          </div>
          <ol className="lg:col-span-7 lg:pl-8">
            {evolution.map((e) => (
              <li key={e.phase} data-reveal className="grid gap-2 border-b border-line py-6 first:border-t sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-mist pt-1">{e.phase}</span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-3 text-h3">
                    {e.title}
                    {e.current ? <Tag tone="accent">Current</Tag> : <Tag>Ambition</Tag>}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 10 — Frontier: the five-to-ten-year direction */}
      <Section tone="paper" labelledBy="frontier-title">
        <SectionHeader
          index="09" label="Frontier" id="frontier-title"
          title="Where we are heading in the next decade."
          intro="Edge AI, energy systems, robotics, embedded electronics and quantum technologies. Each frontier area is labelled with how far along it is, and none of them is presented as past client work."
          action={<TextLink href="/frontier">All frontier technologies</TextLink>}
          layout="inline"
        />
        <ul data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {frontierAreas.map((a) => (
            <li key={a.slug} className="bg-paper">
              <Link href={`/frontier/${a.slug}`} className="group flex h-full items-start gap-4 p-5 sm:p-6">
                <Icon name={a.icon} className="mt-0.5 size-6 shrink-0 text-accent-ink" />
                <span className="flex flex-1 flex-col gap-2">
                  <span className="font-medium text-ink group-hover:text-accent-ink">{a.title}</span>
                  <span className="line-clamp-2 text-sm leading-relaxed text-slate sm:line-clamp-none">{a.summary}</span>
                  <span className="mt-1"><FrontierStatusTag status={a.status} /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 11 — Final CTA */}
      <CtaBand />
    </>
  );
}
