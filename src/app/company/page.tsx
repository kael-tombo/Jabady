import type { Metadata } from 'next';
import { site } from '@/config/site';
import { brandPillars, evolution, faqs, principles } from '@/content/company';
import { purpose, vision } from '@/content/vision';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Company — Who We Are',
  description:
    'About Jabady Technology: an engineering and research company from Madagascar that designs AI, data and software systems for real operating conditions.',
  alternates: { canonical: '/company' },
};

export default function CompanyPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Company', href: '/company' }]}
        eyebrow="About JABADY"
        title="Engineering from Madagascar, for the world."
        intro={site.description}
      />

      <Section tone="paper" bordered={false} labelledBy="about-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">01</span> · Who we are</p>
            <h2 id="about-title" className="mt-5 text-h2">We design for the conditions most technology ignores.</h2>
          </div>
          <div className="space-y-5 text-lead text-graphite lg:col-span-7" data-reveal>
            <p>Much technology assumes a fast connection, clean data, one language and a generous budget. Many organizations work without at least one of them. In Madagascar, all four gaps are part of daily work, so we start there.</p>
            <p className="text-slate">We cover the whole path, from choosing the problem to running the system: consulting, AI, data, software and integration. We believe a system that holds up in hard conditions will serve easier ones too, and we test that belief one project at a time.</p>
          </div>
        </div>
      </Section>

      <Section id="vision" tone="ink" labelledBy="vision-title">
        <SectionHeader dark index="02" label="Purpose & vision" id="vision-title" title={site.tagline} />
        <div className="grid gap-px border border-line-dark bg-white/10 md:grid-cols-2">
          <div className="bg-ink p-8" data-reveal>
            <p className="eyebrow text-accent">Purpose</p>
            <p className="mt-4 text-lead text-white">{purpose}</p>
          </div>
          <div className="bg-ink p-8" data-reveal>
            <p className="eyebrow text-accent">Vision</p>
            <p className="mt-4 text-lead text-white">{vision}</p>
          </div>
        </div>
        <ol className="mt-14 border-t border-line-dark">
          {evolution.map((e) => (
            <li key={e.phase} className="grid gap-2 border-b border-line-dark py-6 md:grid-cols-12 md:gap-8" data-reveal>
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-white/55 md:col-span-2 md:pt-1">{e.phase} · {e.timeframe}</span>
              <span className="flex flex-wrap items-center gap-3 font-medium text-white md:col-span-4">{e.title}{e.current ? <Tag tone="dark">Today</Tag> : null}</span>
              <span className="leading-relaxed text-white/65 md:col-span-6">{e.text}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4"><p className="text-sm text-white/55">Horizons 2–5 describe our long-term direction, not current operations.</p><TextLink dark href="/company/vision">Read the full vision and philosophy</TextLink></div>
      </Section>

      <Section tone="white" labelledBy="principles-title">
        <SectionHeader index="03" label="Strategic principles" id="principles-title" title="How we intend to grow." />
        <dl data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="bg-white p-7">
              <dt className="font-medium text-ink">{p.title}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{p.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="paper" labelledBy="pillars-title">
        <SectionHeader index="04" label="Brand architecture" id="pillars-title" title="One company, eleven lines of work." intro="These are strategic directions, including proposed initiatives. They do not represent separate legal entities." />
        <RuleList items={brandPillars.map((p) => <span key={p.id}><strong className="font-medium text-ink">{p.name}.</strong> {p.scope}</span>)} />
      </Section>

      <Section id="leadership" tone="white" labelledBy="leadership-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">05</span> · Leadership</p>
            <h2 id="leadership-title" className="mt-5 text-h2">Accountable, senior and hands-on.</h2>
          </div>
          <div className="space-y-5 leading-relaxed text-graphite lg:col-span-7" data-reveal>
            <p>JABADY is founder-led. Our working principle is that the people who design a system stay involved through its delivery and operation.</p>
            <p className="text-slate">Leadership profiles will be published here once they are ready. In the meantime, you will meet the people responsible for your project in the first conversation.</p>
            <TextLink href="/contact">Start a conversation</TextLink>
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="faq-title">
        <SectionHeader index="06" label="Questions" id="faq-title" title="Frequently asked questions." />
        <div className="border-t border-line">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden className="font-mono text-xl text-mist transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pb-6 leading-relaxed text-slate">{f.answer}</p>
              {f.link && <div className="-mt-2 pb-6"><TextLink href={f.link.href}>{f.link.label}</TextLink></div>}
            </details>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
