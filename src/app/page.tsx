import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/config/site';
import { positioningPillars, methodology } from '@/content/company';
import { capabilities } from '@/content/capabilities';
import { solutions } from '@/content/solutions';
import { industries } from '@/content/industries';
import { demonstrations, products } from '@/content/labs';
import { frontierAreas } from '@/content/frontier';
import { offers, offersForIndustry, designPartner } from '@/content/offers';
import { contactHref } from '@/lib/contact-schema';
import FrontierStatusTag from '@/components/site/FrontierStatusTag';
import HeroDiagram from '@/components/site/HeroDiagram';
import CtaBand from '@/components/site/CtaBand';
import OfferCard from '@/components/site/OfferCard';
import Testimonials from '@/components/site/Testimonials';
import { testimonials } from '@/content/proof';
import { Icon } from '@/components/site/icons';
import { ButtonLink, Section, SectionEyebrow, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: { absolute: `${site.name} — AI Systems for Real Operations` },
  description:
    'JABADY builds AI, data and automation systems for enterprises and industrial operations. Start with a fixed-scope pilot that has an early exit.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero: what we do, and the first step */}
      <section aria-labelledby="hero-title" className="on-dark relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
        <div className="container-x relative grid gap-14 pb-16 pt-10 sm:pb-20 sm:pt-24 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-28">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">{site.tagline}</p>
            <h1 id="hero-title" className="mt-5 text-display text-white sm:mt-6">
              AI systems that run inside <span className="text-accent">real operations</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lead text-white/85 sm:mt-8">{site.valueProposition}</p>
            <p className="mt-4 max-w-xl text-white/60 leading-relaxed">{site.narrative}</p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <ButtonLink href="/offers" variant="onDark">See the starter offers</ButtonLink>
              <ButtonLink href="/contact" variant="ghostDark">Discuss your project</ButtonLink>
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

      {/* 2 — Starter offers: the front door */}
      <Section tone="paper" bordered={false} labelledBy="offers-title">
        <SectionHeader
          layout="inline"
          index="01" label="Starter offers" id="offers-title"
          title="Four fixed-scope ways to start."
          intro="Each offer has a fixed duration, a named deliverable and a point where you can stop. No open-ended discovery, no build you cannot exit."
          action={<TextLink href="/offers">Compare the offers</TextLink>}
        />
        <ul data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o, i) => <li key={o.slug}><OfferCard offer={o} index={i} /></li>)}
        </ul>
      </Section>

      {/* 3 — Sectors: broad reach, each with a concrete first step */}
      <Section tone="white" labelledBy="industries-title">
        <SectionHeader
          index="02" label="Sectors" id="industries-title"
          title="Different sectors. The same recurring problems."
          intro="Documents that are re-keyed, knowledge nobody can find, equipment that fails without warning. They look different in a mine, a hospital and a bank, but they are engineered the same way. That is why our offers travel across sectors."
          action={<TextLink href="/industries">Sectors in detail</TextLink>}
        />
        <div data-reveal className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
          {industries.map((f) => {
            const dark = f.id === 'industrial-infrastructure';
            return (
              <div key={f.id} className={dark ? 'on-dark flex flex-col bg-ink p-6 text-white sm:p-8' : 'flex flex-col bg-white p-6 sm:p-8'}>
                <Icon name={f.icon} className={dark ? 'size-6 text-accent' : 'size-6 text-ink'} />
                <h3 className={`mt-8 text-h3 ${dark ? 'text-white' : ''}`}>{f.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {f.sectors.map((s) => <li key={s.name}><Tag tone={dark ? 'dark' : 'neutral'}>{s.name}</Tag></li>)}
                </ul>
                <p className={`eyebrow mt-8 ${dark ? 'text-white/55' : ''}`}>Start with</p>
                <ul className={`mt-3 flex-1 border-t ${dark ? 'border-line-dark' : 'border-line'}`}>
                  {offersForIndustry(f.id).map((o) => (
                    <li key={o.slug}>
                      <Link href={`/offers#${o.slug}`} className={`group flex items-center justify-between gap-4 border-b py-3 text-[0.9375rem] ${dark ? 'border-line-dark text-white/85 hover:text-accent' : 'border-line text-graphite hover:text-accent-ink'}`}>
                        <span>{o.title} <span className={`font-mono text-xs ${dark ? 'text-white/50' : 'text-mist'}`}>· {o.duration}</span></span>
                        <ArrowUpRight aria-hidden className="size-4 shrink-0 opacity-60" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 4 — Solutions: where a successful pilot leads */}
      <Section tone="ink" labelledBy="solutions-title">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeader
              layout="stacked" className="lg:sticky lg:top-28 lg:mb-0"
              dark index="03" label="Solutions" id="solutions-title"
              title="Where a successful pilot leads."
              intro="Each solution family is an engineered approach to a recurring business problem. Pilots prove the value on one process; solutions scale it across the organization."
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

      {/* 5 — Capabilities, under the thesis that ties them together */}
      <Section tone="paper" bordered={false} labelledBy="capabilities-title">
        <SectionHeader
          layout="inline"
          index="04" label="Capabilities" id="capabilities-title"
          title={<>Technology is not the transformation. <span className="text-accent-ink">Intelligence is.</span></>}
          intro="Intelligent systems fail at the seams between disciplines, so we deliver these six as one practice: from the data on a sensor or in an ERP to the decision a person makes with it."
          action={<TextLink href="/capabilities">All capabilities</TextLink>}
        />
        <div className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-3">
          {capabilities.map((c) => (
            <Link
              key={c.slug}
              href={`/capabilities/${c.slug}`}
              data-reveal
              className="group flex flex-col border-b border-r border-line bg-paper p-4 sm:min-h-56 sm:p-7 transition-colors hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <Icon name={c.icon} className="size-6 text-ink" />
                <span className="font-mono text-xs text-mist">{c.code}</span>
              </div>
              <h3 className="mt-5 text-base font-medium leading-snug sm:mt-8 sm:text-h3">{c.title}</h3>
              <p className="mt-3 hidden flex-1 text-[0.9375rem] leading-relaxed text-slate sm:block">{c.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* 6 — Methodology */}
      <Section tone="white" labelledBy="method-title">
        <SectionHeader
          layout="inline"
          index="05" label="Engineering methodology" id="method-title"
          title="A disciplined path from objective to operation."
          intro="Every engagement follows the same five stages. Each stage ends with explicit decisions, so you can continue, change course or stop with full information."
        />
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

      {/* 7 — Proof you can check today */}
      <Section tone="paper" labelledBy="proof-title">
        <SectionHeader
          index="06" label="Proof" id="proof-title"
          title="What you can check today, not just read about."
          intro="We do not publish client results we cannot verify. Instead: tools you can use now, and the reference designs our offers are built on, each labelled with exactly what it is."
          action={<TextLink href="/products-labs">Products &amp; Labs</TextLink>}
        />
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            {products.filter((p) => p.status === 'available').map((p) => (
              <Link key={p.name} href={p.cta.href} data-reveal className="group block rounded-[4px] border border-line bg-white p-6 transition-colors hover:border-accent-ink sm:p-7">
                <div className="flex flex-wrap gap-2"><Tag tone="accent">Available now</Tag><Tag>{p.category}</Tag></div>
                <h3 className="mt-5 text-h3 group-hover:text-accent-ink">{p.name}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate">{p.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">{p.cta.label} <ArrowUpRight aria-hidden className="size-3.5" /></span>
              </Link>
            ))}
          </div>
          <ul className="border-t border-line-strong lg:col-span-7" data-reveal>
            {demonstrations.filter((d) => !d.frontier).map((d) => (
              <li key={d.slug}>
                <Link href={`/products-labs#${d.slug}`} className="group block border-b border-line py-6">
                  <div className="flex flex-wrap gap-2"><Tag tone="accent">{d.kind}</Tag><Tag>{d.domain}</Tag></div>
                  <h3 className="mt-4 text-h3 group-hover:text-accent-ink">{d.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{d.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="on-dark mt-10 grid gap-6 rounded-[4px] bg-ink p-7 text-white sm:p-9 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent">{designPartner.title}</p>
            <p className="mt-3 text-lead text-white/80">{designPartner.text}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href={contactHref('Partnership inquiry')} variant="onDark">Become a design partner</ButtonLink>
          </div>
        </div>
      </Section>

      <Testimonials index="07" />

      {/* 8 — Labs & Frontier: the long-term direction, kept in proportion */}
      <Section tone="white" labelledBy="frontier-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <SectionEyebrow index={testimonials.length ? '08' : '07'} label="Labs & Frontier" />
            <h2 id="frontier-title" className="mt-6 text-h2">Where the next decade of work comes from.</h2>
            <p className="mt-5 leading-relaxed text-slate">
              Client work funds Labs; Labs turns recurring problems into products and explores what comes next. Each frontier area is labelled with how far along it is. None is presented as past client work.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <TextLink href="/frontier">All frontier technologies</TextLink>
              <TextLink href="/products-labs">Products &amp; Labs</TextLink>
            </div>
          </div>
          <ul data-reveal className="grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {frontierAreas.map((a) => (
              <li key={a.slug} className="bg-white">
                <Link href={`/frontier/${a.slug}`} className="group flex h-full items-start gap-4 p-5 sm:p-6">
                  <Icon name={a.icon} className="mt-0.5 size-6 shrink-0 text-accent-ink" />
                  <span className="flex flex-1 flex-col gap-2">
                    <span className="font-medium text-ink group-hover:text-accent-ink">{a.title}</span>
                    <span className="mt-1"><FrontierStatusTag status={a.status} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
