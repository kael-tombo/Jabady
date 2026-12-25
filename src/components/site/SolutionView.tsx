import Link from 'next/link';
import { capabilities } from '@/content/capabilities';
import { engagements } from '@/content/engagements';
import { capabilitiesFr } from '@/content/fr/capabilities';
import { engagementModelNameFr, engagementsFr } from '@/content/fr/engagements';
import { getArticlesFor } from '@/content/insights';
import type { Solution } from '@/content/types';
import { absoluteUrl, site } from '@/config/site';
import { serviceRecord } from '@/ecosystem/services';
import { contactHref, projectTypeForEngagement } from '@/lib/contact-schema';
import CtaBand from './CtaBand';
import JsonLd from './JsonLd';
import PageHero from './PageHero';
import RelatedReading from './RelatedReading';
import { ctaFr } from './SolutionsView';
import { ButtonLink, RuleList, Section, SectionHeader, Tag, TextLink } from './ui';

/** One solution page in English or French. Both languages share this layout so they cannot drift apart. */
export default function SolutionView({ solution: s, fr = false }: { solution: Solution; fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const base = fr ? '/fr/solutions' : '/solutions';
  const path = `${base}/${s.slug}`;
  const engagement = (fr ? engagementsFr : engagements).find((e) => e.slug === s.engagement);

  return (
    <div lang={fr ? 'fr' : undefined}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          description: s.summary,
          serviceType: s.title,
          provider: { '@id': absoluteUrl('/#organization'), name: site.brandName },
          url: absoluteUrl(path),
          ...(fr ? { inLanguage: 'fr' } : {}),
        }}
      />
      <PageHero
        fr={fr}
        crumbs={[{ label: 'Solutions', href: base }, { label: s.title, href: path }]}
        eyebrow="Solution"
        title={s.title}
        intro={s.summary}
      >
        <p className="mb-5 text-sm text-accent">{t(serviceRecord('solutions', s.slug).label, 'Périmètre de projet proposé · Ouvert à la discussion')}</p>
        <ButtonLink href={contactHref(engagement && projectTypeForEngagement[engagement.slug], fr)} variant="onDark">{t('Discuss this solution', 'Discuter de cette solution')}</ButtonLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="problem-title">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">01</span> · {t('Business problem', 'Problème métier')}</p>
            <h2 id="problem-title" className="mt-5 text-h2">{t('The problem', 'Le problème')}</h2>
            <p className="mt-6 text-lead text-graphite">{s.problem}</p>
            <p className="eyebrow mt-12"><span className="text-accent-ink">03</span> · {t('Proposed solution', 'Solution proposée')}</p>
            <p className="mt-5 text-lead text-graphite">{s.approach}</p>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">02</span> · {t('Operational impact', 'Conséquences opérationnelles')}</p>
            <div className="mt-6"><RuleList items={s.impact} /></div>
          </div>
        </div>
      </Section>

      <Section tone="ink" labelledBy="arch-title">
        <SectionHeader dark index="04" label={t('System architecture', 'Architecture du système')} id="arch-title" title={t('How the system is put together.', 'Comment le système est assemblé.')} />
        <ol className="border-t border-line-dark">
          {s.architecture.map((a, i) => (
            <li key={a.layer} data-reveal className="grid gap-2 border-b border-line-dark py-5 sm:grid-cols-12 sm:gap-8">
              <span className="font-mono text-xs text-accent sm:col-span-1 sm:pt-1">L{i + 1}</span>
              <span className="font-medium text-white sm:col-span-3">{a.layer}</span>
              <span className="leading-relaxed text-white/65 sm:col-span-8">{a.detail}</span>
            </li>
          ))}
        </ol>
        <div className="mt-12" data-reveal>
          <p className="eyebrow">05 · {t('Key components', 'Composants clés')}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.components.map((c) => <li key={c}><Tag tone="dark">{c}</Tag></li>)}
          </ul>
        </div>
      </Section>

      <Section tone="white" labelledBy="impl-title">
        <SectionHeader index="06" label={t('Implementation approach', 'Mise en œuvre')} id="impl-title" title={t('Staged, with a decision at every step.', 'Par étapes, avec une décision à chacune.')} />
        <ol data-reveal className="grid gap-px bg-line md:grid-cols-4">
          {s.implementation.map((p, i) => (
            <li key={p.phase} className="bg-white py-6 md:px-6 md:first:pl-0">
              <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-5 text-h3">{p.phase}</h3>
              <p className="mt-2 leading-relaxed text-slate">{p.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper" labelledBy="outcomes-title">
        <div className="grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">07</span> · {t('Expected measurable outcomes', 'Résultats mesurables attendus')}</p>
            <h2 id="outcomes-title" className="mt-5 text-h2">{t('What we measure.', 'Ce que nous mesurons.')}</h2>
            <p className="mt-5 leading-relaxed text-slate">
              {t('We agree baselines and targets for these indicators during discovery. Results depend on your starting point, so we do not quote generic percentages.', 'Nous fixons avec vous les valeurs de départ et les objectifs de ces indicateurs pendant la phase de découverte. Les résultats dépendent de votre situation\u00a0: nous n’annonçons donc pas de pourcentages génériques.')}
            </p>
            <div className="mt-8"><RuleList items={s.outcomes} /></div>
            <RelatedReading articles={getArticlesFor('solutions', s.slug)} fr={fr} className="mt-12" />
          </div>
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">08</span> · {t('Engagement model', 'Mode de collaboration')}</p>
            {engagement && (
              <div className="mt-6 rounded-[4px] border border-line bg-white p-7">
                <h3 className="text-h3">{engagement.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{engagement.audience}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{engagement.models.map((m) => <li key={m}><Tag tone="accent">{fr ? engagementModelNameFr(m) : m}</Tag></li>)}</ul>
                <TextLink href={`${fr ? '/fr' : ''}/engagements#${engagement.slug}`} className="mt-6">{t('How this engagement works', 'Comment se déroule cette collaboration')}</TextLink>
              </div>
            )}
            <p className="eyebrow mt-10">{t('Capabilities involved', 'Compétences mobilisées')}</p>
            <ul className="mt-4 border-t border-line">
              {s.capabilities.map((slug) => {
                const c = (fr ? capabilitiesFr : capabilities).find((x) => x.slug === slug);
                return c ? (
                  <li key={slug} className="border-b border-line py-3">
                    <Link href={`${fr ? '/fr' : ''}/capabilities/${c.slug}`} className="text-ink hover:text-accent-ink"><span className="mr-3 font-mono text-xs text-mist">{c.code}</span>{c.title}</Link>
                  </li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </Section>

      {fr ? <CtaBand fr {...ctaFr} /> : <CtaBand />}
    </div>
  );
}
