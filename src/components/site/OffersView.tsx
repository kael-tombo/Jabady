import { offers as offersEn, designPartner as designPartnerEn } from '@/content/offers';
import { offersFr, designPartnerFr, industryTitlesFr, linkedTitlesFr } from '@/content/fr/offers';
import { getSolution } from '@/content/solutions';
import { demonstrations } from '@/content/labs';
import { industries } from '@/content/industries';
import { contactHref } from '@/lib/contact-schema';
import PageHero from '@/components/site/PageHero';
import CtaBand from '@/components/site/CtaBand';
import OnThisPage from '@/components/site/OnThisPage';
import Testimonials from '@/components/site/Testimonials';
import { ButtonLink, JumpNav, RuleList, Section, SectionHeader, Tag, TextLink } from '@/components/site/ui';

const rulesEn = [
  { title: 'Fixed scope and duration', text: 'Each offer states what is included, what you provide and what is out of scope before you commit.' },
  { title: 'One price, agreed up front', text: 'After a 30-minute scoping call you receive a single price for the offer as written. No open-ended time and materials.' },
  { title: 'An early exit in every offer', text: 'Each pilot has a checkpoint where you can stop if the evidence says the build will not pay off.' },
];

const rulesFr = [
  { title: 'Périmètre et durée fixes', text: 'Chaque offre précise ce qui est inclus, ce que vous fournissez et ce qui est hors périmètre avant tout engagement.' },
  { title: 'Un prix unique, convenu d’avance', text: 'Après un échange de cadrage de 30 minutes, vous recevez un prix unique pour l’offre telle qu’elle est décrite. Pas de facturation ouverte au temps passé.' },
  { title: 'Un point d’arrêt dans chaque offre', text: 'Chaque pilote comporte une étape où vous pouvez arrêter si les faits montrent que le développement ne sera pas rentable.' },
];

/** The offers page in English or French. Both languages share this layout so they cannot drift apart. */
export default function OffersView({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  const offers = fr ? offersFr : offersEn;
  const designPartner = fr ? designPartnerFr : designPartnerEn;
  const rules = fr ? rulesFr : rulesEn;
  const industryTitle = (id: string) => (fr ? industryTitlesFr[id] : industries.find((i) => i.id === id)?.title) ?? id;
  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[fr ? { label: 'Offres', href: '/fr/offers' } : { label: 'Offers', href: '/offers' }]}
        eyebrow={t("Starter offers", "Offres de démarrage")}
        title={t("Four fixed-scope ways to start.", "Quatre façons de commencer, à périmètre fixe.")}
        intro={t("Most AI projects fail before they start, through vague scope and no exit. Each offer below has a fixed duration, a named deliverable and a point where you can stop. They apply across sectors because the underlying problems do.", "La plupart des projets d’IA échouent avant de commencer, faute de périmètre clair et de porte de sortie. Chaque offre ci-dessous a une durée fixe, un livrable précis et un point où vous pouvez arrêter. Elles s’appliquent à tous les secteurs, car les problèmes de fond sont les mêmes.")}
      >
        <JumpNav label={t("Offers", "Offres")} items={offers.map((o) => ({ id: o.slug, title: o.title }))} />
      </PageHero>
      <OnThisPage
        fr={fr}
        items={[
          { id: 'rules-title', title: t('How the offers work', 'Fonctionnement des offres') },
          ...offers.map((o) => ({ id: `${o.slug}-title`, title: o.title })),
          { id: 'partner-title', title: designPartner.title },
        ]}
      />

      <Section tone="paper" bordered={false} labelledBy="rules-title">
        <SectionHeader index="01" label={t("How the offers work", "Fonctionnement des offres")} id="rules-title" title={t("Designed so you never pay for a doomed build.", "Conçues pour que vous ne payiez jamais un projet condamné d’avance.")} />
        <dl data-reveal className="grid gap-px border border-line bg-line md:grid-cols-3">
          {rules.map((r) => (
            <div key={r.title} className="bg-paper p-7">
              <dt className="font-medium text-ink">{r.title}</dt>
              <dd className="mt-2 leading-relaxed text-slate">{r.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {offers.map((o, i) => {
        const solution = o.solution ? getSolution(o.solution) : undefined;
        const demo = o.demonstration ? demonstrations.find((d) => d.slug === o.demonstration) : undefined;
        return (
          <Section key={o.slug} id={o.slug} tone={i % 2 ? 'paper' : 'white'} labelledBy={`${o.slug}-title`}>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5" data-reveal>
                <p className="eyebrow"><span className="text-accent-ink">{String(i + 2).padStart(2, '0')}</span> · {t('Starter offer', 'Offre de démarrage')}</p>
                <h2 id={`${o.slug}-title`} className="mt-5 text-h2">{o.title}</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Tag tone="accent">{o.duration}</Tag>
                  {o.industries.map((id) => <Tag key={id}>{industryTitle(id)}</Tag>)}
                </div>
                <p className="mt-6 text-lead text-slate">{o.summary}</p>
                <p className="eyebrow mt-8">{t("Who it is for", "Pour qui")}</p>
                <p className="mt-2 leading-relaxed text-graphite">{o.forWho}</p>
                <p className="eyebrow mt-6">{t("You end with", "Ce que vous obtenez")}</p>
                <p className="mt-2 leading-relaxed text-graphite">{o.outcome}</p>
                <p className="mt-6 border-l-2 border-accent-ink pl-4 text-[0.9375rem] leading-relaxed text-slate">{o.exit}</p>
                <div className="mt-8"><ButtonLink href={contactHref(o.projectType, fr)}>{t("Start with this offer", "Choisir cette offre")}</ButtonLink></div>
              </div>
              <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7" data-reveal>
                <div className="sm:col-span-2"><p className="eyebrow mb-4">{t("Included", "Inclus")}</p><RuleList items={o.includes} /></div>
                <div><p className="eyebrow mb-4">{t("You provide", "Ce que vous fournissez")}</p><RuleList items={o.youProvide} /></div>
                <div>
                  <p className="eyebrow mb-4">{t("Not included", "Non inclus")}</p>
                  <ul className="space-y-2 text-[0.9375rem] leading-relaxed text-slate">
                    {o.notIncluded.map((n) => <li key={n} className="border-l-2 border-line-strong pl-4">{n}</li>)}
                  </ul>
                </div>
                {(solution || demo) && (
                  <ul className="space-y-2 sm:col-span-2">
                    {demo && <li><TextLink href={`/products-labs#${demo.slug}`}>{fr ? `Modèle de référence\u00a0: ${linkedTitlesFr[demo.slug]} (EN)` : `Reference design: ${demo.title}`}</TextLink></li>}
                    {solution && <li><TextLink href={`${fr ? '/fr' : ''}/solutions/${solution.slug}`}>{fr ? `Pour aller plus loin\u00a0: ${linkedTitlesFr[solution.slug]}` : `Where it leads: ${solution.title}`}</TextLink></li>}
                  </ul>
                )}
              </div>
            </div>
          </Section>
        );
      })}

      <Section tone="ink" labelledBy="partner-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow text-accent">{t("Now accepting", "Candidatures ouvertes")}</p>
            <h2 id="partner-title" className="mt-5 text-h2 text-white">{designPartner.title}</h2>
            <p className="mt-5 text-lead text-white/70">{designPartner.text}</p>
            <div className="mt-8"><ButtonLink href={contactHref('Partnership inquiry', fr)} variant="onDark">{t("Apply as a design partner", "Devenir partenaire")}</ButtonLink></div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8" data-reveal>
            <RuleList dark items={designPartner.terms} />
          </div>
        </div>
      </Section>

      <Testimonials />

      <Section tone="paper" labelledBy="after-title">
        <SectionHeader
          layout="inline" index={String(offers.length + 2).padStart(2, '0')} label={t("After a pilot", "Après un pilote")} id="after-title"
          title={t("When the pilot works, the work continues.", "Quand le pilote réussit, le travail continue.")}
          intro={t("A successful pilot moves into production implementation, dedicated engineering or managed operations, scoped from what the pilot proved.", "Un pilote réussi se poursuit par une mise en production, une équipe d’ingénierie dédiée ou une exploitation gérée, dont le périmètre découle de ce que le pilote a prouvé.")}
          action={<TextLink href={fr ? '/fr/engagements' : '/engagements'}>{t("Engagement models", "Modes de collaboration")}</TextLink>}
        />
      </Section>

      <CtaBand fr={fr} href={contactHref(undefined, fr)} title={t("Not sure which offer fits?", "Vous hésitez entre les offres ?")} text={t("Describe the problem in a few sentences. We will tell you which offer fits, or whether none of them does.", "Décrivez le problème en quelques phrases. Nous vous dirons quelle offre convient, ou si aucune ne convient.")} cta={t("Ask us", "Nous écrire")} />
    </div>
  );
}
