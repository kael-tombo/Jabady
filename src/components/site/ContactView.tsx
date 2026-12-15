import { site } from '@/config/site';
import { methodology } from '@/content/company';
import PageHero from '@/components/site/PageHero';
import ContactForm from '@/components/site/ContactForm';
import { RuleList } from '@/components/site/ui';
import type { ProjectType } from '@/lib/contact-schema';

/** The contact page in English or French. */
export default function ContactView({ defaultProjectType, fr = false }: { defaultProjectType?: ProjectType; fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[{ label: 'Contact', href: fr ? '/fr/contact' : '/contact' }]}
        eyebrow="Contact"
        title={t('Let’s discuss your project.', 'Parlons de votre projet.')}
        intro={t('Describe the challenge in your own words. A few sentences are enough to start a useful conversation.', 'Décrivez le problème avec vos mots. Quelques phrases suffisent pour commencer un échange utile.')}
      />
      <section className="bg-paper py-16 sm:py-24" aria-label={t('Project inquiry', 'Demande de projet')}>
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 relative"><ContactForm key={defaultProjectType ?? "none"} defaultProjectType={defaultProjectType} fr={fr} /></div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="eyebrow">{t('What happens next', 'La suite')}</h2>
            <div className="mt-5">
              <RuleList
                items={[
                  t('We review your inquiry and, if useful, ask a few clarifying questions by email.', 'Nous étudions votre demande et, si c’est utile, vous posons quelques questions par e-mail.'),
                  t('A first conversation to understand objectives, systems and constraints. No cost, no obligation.', 'Un premier échange pour comprendre vos objectifs, vos systèmes et vos contraintes. Gratuit et sans engagement.'),
                  t('If there is a fit, we propose a scoped first step, typically an assessment or a proof of concept.', 'Si nous pouvons vous aider, nous proposons une première étape au périmètre défini, en général une évaluation ou une preuve de concept.'),
                ]}
              />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate">{t(site.contact.responseCommitment, 'Nous répondons à chaque demande qualifiée, en général sous deux jours ouvrés.')}</p>
            {site.contact.email && (
              <p className="mt-8 text-sm text-slate">
                {t('Prefer email?', 'Vous préférez l’e-mail\u00a0?')} <a href={`mailto:${site.contact.email}`} className="font-medium text-accent-ink hover:underline">{site.contact.email}</a>
              </p>
            )}
            <div className="mt-10 border-t border-line pt-8">
              <h2 className="eyebrow">{t('How we work', 'Notre méthode')}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{(fr ? ['Comprendre', 'Concevoir', 'Construire', 'Déployer', 'Améliorer'] : methodology.map((m) => m.title)).join(' → ')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
