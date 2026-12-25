import Link from 'next/link';
import { capabilities } from '@/content/capabilities';
import { capabilitiesFr } from '@/content/fr/capabilities';
import { solutionsFr } from '@/content/fr/solutions';
import { getFrontierFor } from '@/content/frontier';
import { getArticlesFor } from '@/content/insights';
import { solutions } from '@/content/solutions';
import type { CapabilityDomain } from '@/content/types';
import { absoluteUrl, site } from '@/config/site';
import { serviceRecord } from '@/ecosystem/services';
import { contactHref } from '@/lib/contact-schema';
import CtaBand from './CtaBand';
import FrontierLinks from './FrontierLinks';
import JsonLd from './JsonLd';
import PageHero from './PageHero';
import RelatedReading from './RelatedReading';
import { ctaFr } from './SolutionsView';
import { ButtonLink, RuleList, Section, SectionHeader, Tag, TextLink } from './ui';

/** One capability page in English or French. Both languages share this layout so they cannot drift apart. */
export default function CapabilityView({ capability: c, fr = false }: { capability: CapabilityDomain; fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const base = fr ? '/fr/capabilities' : '/capabilities';
  const path = `${base}/${c.slug}`;
  const all = fr ? capabilitiesFr : capabilities;
  const next = all[(all.findIndex((x) => x.slug === c.slug) + 1) % all.length];

  return (
    <div lang={fr ? 'fr' : undefined}>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: c.title,
          description: c.description,
          serviceType: c.title,
          provider: { '@id': absoluteUrl('/#organization'), name: site.brandName },
          url: absoluteUrl(path),
          ...(fr ? { inLanguage: 'fr' } : {}),
        }}
      />
      <PageHero
        fr={fr}
        crumbs={[{ label: t('Capabilities', 'Compétences'), href: base }, { label: c.title, href: path }]}
        eyebrow={`${t('Domain', 'Domaine')} ${c.code}`}
        title={c.title}
        intro={c.description}
      >
        <p className="mb-5 text-sm text-accent">{t(serviceRecord('capabilities', c.slug).label, 'Périmètre de projet proposé · Ouvert à la discussion')}</p>
        <ButtonLink href={contactHref(undefined, fr)} variant="onDark">{t(`Talk to us about ${c.title}`, 'Parlons de votre besoin')}</ButtonLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="disciplines-title">
        <SectionHeader index="01" label="Disciplines" id="disciplines-title" title={t('What this domain covers.', 'Ce que couvre ce domaine.')} />
        <dl data-reveal className="grid gap-px border border-line bg-line md:grid-cols-2">
          {c.disciplines.map((d) => (
            <div key={d.name} className="bg-paper p-6 sm:p-7">
              <dt className="font-medium text-ink">{d.name}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{d.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="white" labelledBy="problems-title">
        <div className="grid gap-14 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">02</span> · {t('Problems we address', 'Problèmes traités')}</p>
            <h2 id="problems-title" className="mt-5 text-h2">{t('Signals you need this.', 'Les signes que vous en avez besoin.')}</h2>
            <div className="mt-8"><RuleList items={c.problems} /></div>
          </div>
          <div data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">03</span> · {t('Typical deliverables', 'Livrables habituels')}</p>
            <h2 className="mt-5 text-h2">{t('What you receive.', 'Ce que vous recevez.')}</h2>
            <div className="mt-8"><RuleList items={c.deliverables} /></div>
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="stack-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow"><span className="text-accent-ink">04</span> · {t('Technology', 'Technologie')}</p>
            <h2 id="stack-title" className="mt-5 text-h2">{t('Tools we choose to fit the problem.', 'Des outils choisis selon le problème.')}</h2>
            <p className="mt-5 leading-relaxed text-slate">{t('We are technology-agnostic. These are representative tools we work with. The right choice depends on your environment, constraints and existing investments.', 'Nous ne sommes liés à aucune technologie. Voici des outils représentatifs de ceux que nous utilisons. Le bon choix dépend de votre environnement, de vos contraintes et de vos investissements existants.')}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
            </ul>
            <RelatedReading articles={getArticlesFor('capabilities', c.slug)} fr={fr} className="mt-12" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7" data-reveal>
            <p className="eyebrow">{t('Related solutions', 'Solutions associées')}</p>
            <ul className="mt-5 border-t border-line">
              {c.relatedSolutions.map((slug) => {
                const s = (fr ? solutionsFr : solutions).find((x) => x.slug === slug);
                if (!s) return null;
                return (
                  <li key={slug} className="border-b border-line py-5">
                    <Link href={`${fr ? '/fr' : ''}/solutions/${s.slug}`} className="group block">
                      <span className="font-medium text-ink group-hover:text-accent-ink">{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-slate">{s.summary}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <FrontierLinks areas={getFrontierFor('capability', c.slug)} fr={fr} className="mt-12" />
            <div className="mt-8"><TextLink href={`${base}/${next.slug}`}>{t('Next domain: ', 'Domaine suivant\u00a0: ')}{next.title}</TextLink></div>
          </div>
        </div>
      </Section>

      {fr ? <CtaBand fr {...ctaFr} /> : <CtaBand />}
    </div>
  );
}
