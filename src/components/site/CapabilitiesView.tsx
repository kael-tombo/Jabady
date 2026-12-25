import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { capabilities } from '@/content/capabilities';
import { capabilitiesFr } from '@/content/fr/capabilities';
import { pillars } from '@/ecosystem/pillars';
import { contactHref } from '@/lib/contact-schema';
import CtaBand from './CtaBand';
import { Icon } from './icons';
import PageHero from './PageHero';
import { Section, SectionHeader } from './ui';

/** The capabilities list in English or French. Both languages share this layout so they cannot drift apart. */
export default function CapabilitiesView({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const base = fr ? '/fr/capabilities' : '/capabilities';
  const items = fr ? capabilitiesFr : capabilities;

  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[{ label: t('Capabilities', 'Compétences'), href: base }]}
        eyebrow={t('Capabilities', 'Compétences')}
        title={t('Six engineering domains, designed to work as one.', 'Six domaines d’ingénierie, conçus pour fonctionner ensemble.')}
        intro={t('Intelligent systems fail at the seams between disciplines. We organize our practice so that AI, data, software, automation, infrastructure and industrial engineering are delivered together.', 'Les systèmes intelligents échouent aux jonctions entre les disciplines. Nous nous organisons pour livrer ensemble l’IA, les données, les logiciels, l’automatisation, l’infrastructure et l’ingénierie industrielle.')}
      />

      <Section tone="paper" bordered={false} labelledBy="domains-title">
        <h2 id="domains-title" className="sr-only">{t('Capability domains', 'Domaines de compétences')}</h2>
        <div data-reveal className="space-y-px overflow-hidden border border-line bg-line">
          {items.map((c) => (
            <Link key={c.slug} href={`${base}/${c.slug}`} className="group grid gap-6 bg-paper p-7 transition-colors hover:bg-white sm:p-10 lg:grid-cols-12 lg:gap-10">
              <div className="flex items-start gap-5 lg:col-span-5">
                <span className="font-mono text-sm text-accent-ink">{c.code}</span>
                <div>
                  <Icon name={c.icon} className="size-6 text-ink" />
                  <h3 className="mt-5 text-h3 sm:text-2xl">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate">{c.summary}</p>
                </div>
              </div>
              <ul className="flex flex-wrap content-start gap-2 lg:col-span-6">
                {c.disciplines.map((d) => (
                  <li key={d.name} className="rounded-[2px] border border-line bg-white px-3 py-1.5 text-sm text-graphite">{d.name}</li>
                ))}
              </ul>
              <ArrowUpRight aria-hidden className="hidden size-5 text-mist transition-colors group-hover:text-accent-ink lg:col-span-1 lg:block lg:justify-self-end" />
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="white" labelledBy="pillars-title">
        <SectionHeader
          label={t('Brand architecture', 'Architecture de la marque')} id="pillars-title"
          title={t('Eleven areas of work and ambition.', 'Onze axes de travail et d’ambition.')}
          intro={t('These are strategic directions, including proposed initiatives. They do not represent separate legal entities.', 'Ce sont des orientations stratégiques, dont certaines sont encore des projets. Elles ne représentent pas des sociétés distinctes.')}
        />
        <dl data-reveal className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {pillars.map(([id, name, en, french]) => (
            <div key={id} className="bg-white p-7">
              <dt className="font-medium text-ink">{`Jabady ${name}`}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{t(en, french)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand
        fr={fr}
        href={contactHref(undefined, fr)}
        title={t('Not sure which capability you need?', 'Vous ne savez pas de quelle compétence vous avez besoin\u00a0?')}
        text={t('Describe the challenge. We will tell you honestly which disciplines it involves and where to start.', 'Décrivez le problème. Nous vous dirons honnêtement quelles disciplines il demande et par où commencer.')}
        cta={t('Discuss your project', 'Parler de votre projet')}
      />
    </div>
  );
}
