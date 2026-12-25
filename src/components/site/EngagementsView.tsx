import { engagementModels, engagements as engagementsEn } from '@/content/engagements';
import { engagementModelNameFr, engagementModelsFr, engagementsFr } from '@/content/fr/engagements';
import { contactHref, projectTypeForEngagement } from '@/lib/contact-schema';
import CtaBand from './CtaBand';
import OnThisPage from './OnThisPage';
import PageHero from './PageHero';
import { ctaFr } from './SolutionsView';
import { ButtonLink, JumpNav, RuleList, Section, SectionHeader, Tag } from './ui';

/** The engagement models page in English or French. Both languages share this layout so they cannot drift apart. */
export default function EngagementsView({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const prefix = fr ? '/fr' : '';
  const engagements = fr ? engagementsFr : engagementsEn;
  const models = fr ? engagementModelsFr : engagementModels.map((m) => ({ name: m.model, text: m.text }));

  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[{ label: 'Solutions', href: `${prefix}/solutions` }, { label: t('Engagement models', 'Modes de collaboration'), href: `${prefix}/engagements` }]}
        eyebrow={t('Commercial architecture', 'Cadre commercial')}
        title={t('Clear scope. Clear deliverables. Decisions at every stage.', 'Un périmètre clair. Des livrables clairs. Une décision à chaque étape.')}
        intro={t('We do not publish fixed prices or promise returns before we understand your context. We do make the shape of every engagement explicit: who it is for, what you receive and where it stops.', 'Nous ne publions pas de prix fixes et ne promettons pas de gains avant de comprendre votre situation. En revanche, le cadre de chaque collaboration est explicite\u00a0: à qui elle s’adresse, ce que vous recevez et où elle s’arrête.')}
      >
        <JumpNav label={t('Engagement families', 'Familles de collaboration')} items={engagements.map((e) => ({ id: e.slug, title: e.title }))} />
      </PageHero>
      <OnThisPage fr={fr} items={[{ id: 'models-title', title: t('Engagement models', 'Modes de collaboration') }, ...engagements.map((e) => ({ id: `${e.slug}-title`, title: e.title }))]} />

      <Section tone="paper" bordered={false} labelledBy="models-title">
        <SectionHeader index="01" label={t('Engagement models', 'Modes de collaboration')} id="models-title" title={t('Ways to start, and ways to continue.', 'Des façons de commencer, et de continuer.')} intro={t('Most organizations begin with an assessment or a proof of concept and continue only when the evidence supports it.', 'La plupart des organisations commencent par une évaluation ou une preuve de concept, et ne continuent que si les résultats le justifient.')} />
        {/* The first four models are entry points, the last three are how work continues;
            showing them as two rows says so, and avoids an empty eighth cell in a 4-column grid. */}
        <div className="space-y-10">
          {[
            { label: t('Ways to start', 'Pour commencer'), items: models.slice(0, 4), cols: 'lg:grid-cols-4' },
            { label: t('Ways to continue', 'Pour continuer'), items: models.slice(4), cols: 'lg:grid-cols-3' },
          ].map((row) => (
            <div key={row.label}>
              <p className="eyebrow mb-4">{row.label}</p>
              <dl data-reveal className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${row.cols}`}>
                {row.items.map((m) => (
                  <div key={m.name} className="bg-paper p-6 sm:last:odd:col-span-2 lg:last:odd:col-span-1">
                    <dt className="font-medium text-ink">{m.name}</dt>
                    <dd className="mt-2 text-[0.9375rem] leading-relaxed text-slate">{m.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>

      {engagements.map((e, i) => (
        <Section key={e.slug} id={e.slug} tone={i % 2 ? 'paper' : 'white'} labelledBy={`${e.slug}-title`}>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal>
              <p className="eyebrow"><span className="text-accent-ink">{String(i + 1).padStart(2, '0')}</span> · {t('Engagement family', 'Famille de collaboration')}</p>
              <h2 id={`${e.slug}-title`} className="mt-5 text-h2">{e.title}</h2>
              <p className="eyebrow mt-8">{t('Who it is for', 'Pour qui')}</p>
              <p className="mt-2 leading-relaxed text-graphite">{e.audience}</p>
              <p className="eyebrow mt-6">{t('Customer problem', 'Problème du client')}</p>
              <p className="mt-2 leading-relaxed text-graphite">{e.problem}</p>
              <ul className="mt-6 flex flex-wrap gap-2">{e.models.map((m) => <li key={m}><Tag tone="accent">{fr ? engagementModelNameFr(m) : m}</Tag></li>)}</ul>
              <div className="mt-8"><ButtonLink href={contactHref(projectTypeForEngagement[e.slug], fr)} variant="secondary">{t('Discuss this engagement', 'Discuter de cette collaboration')}</ButtonLink></div>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7" data-reveal>
              <div><p className="eyebrow mb-4">{t('Deliverables', 'Livrables')}</p><RuleList items={e.deliverables} /></div>
              <div><p className="eyebrow mb-4">{t('Typical stages', 'Étapes habituelles')}</p><RuleList items={e.stages} /></div>
              <div className="sm:col-span-2">
                <p className="eyebrow mb-4">{t('Scope boundaries', 'Limites du périmètre')}</p>
                <ul className="space-y-2 text-[0.9375rem] leading-relaxed text-slate">
                  {e.boundaries.map((b) => <li key={b} className="border-l-2 border-line-strong pl-4">{b}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      ))}

      {fr ? <CtaBand fr {...ctaFr} /> : <CtaBand />}
    </div>
  );
}
