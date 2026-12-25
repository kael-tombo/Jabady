import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { solutionsFr } from '@/content/fr/solutions';
import { solutions } from '@/content/solutions';
import CtaBand from './CtaBand';
import { Icon } from './icons';
import PageHero from './PageHero';
import { Section, TextLink } from './ui';

export const ctaFr = {
  title: 'Construisons la suite ensemble.',
  text: 'Parlez-nous d’un processus, d’un flux de documents ou d’un équipement qui vous coûte trop cher. Nous vous dirons honnêtement si une offre de démarrage convient, et laquelle.',
  cta: 'Commencer un échange',
  href: '/fr/contact',
};

/** The solutions list in English or French. Both languages share this layout so they cannot drift apart. */
export default function SolutionsView({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const base = fr ? '/fr/solutions' : '/solutions';
  const items = fr ? solutionsFr : solutions;

  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[{ label: 'Solutions', href: base }]}
        eyebrow="Solutions"
        title={t('Engineered answers to recurring business problems.', 'Des réponses d’ingénierie à des problèmes d’entreprise récurrents.')}
        intro={t('Solutions are approaches we deliver as projects and adapt to your systems and constraints. They are not off-the-shelf software. Each one starts by defining how success will be measured.', 'Nos solutions sont des approches livrées sous forme de projets et adaptées à vos systèmes et à vos contraintes. Ce ne sont pas des logiciels prêts à l’emploi. Chacune commence par définir comment la réussite sera mesurée.')}
      >
        <TextLink dark href={fr ? '/fr/engagements' : '/engagements'}>{t('See how engagements are structured', 'Voir nos modes de collaboration')}</TextLink>
      </PageHero>

      <Section tone="paper" bordered={false} labelledBy="solutions-list">
        <h2 id="solutions-list" className="sr-only">{t('Solution families', 'Familles de solutions')}</h2>
        <div data-reveal className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
          {items.map((s, i) => (
            <Link key={s.slug} href={`${base}/${s.slug}`} className="group flex flex-col bg-paper p-8 transition-colors hover:bg-white sm:p-10">
              <div className="flex items-center justify-between">
                <Icon name={s.icon} className="size-6 text-ink" />
                <span className="font-mono text-xs text-mist">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="mt-10 text-2xl font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{s.summary}</p>
              <p className="mt-6 border-t border-line pt-5 text-sm text-slate">
                <span className="eyebrow mr-2">{t('Measured by', 'Mesuré par')}</span>{s.outcomes.slice(0, 3).join(' · ')}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">
                {t('View solution', 'Voir la solution')} <ArrowUpRight aria-hidden className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {fr ? <CtaBand fr {...ctaFr} /> : <CtaBand />}
    </div>
  );
}
