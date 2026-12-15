import PageHero from './PageHero';
import MaturityAssessment from './MaturityAssessment';
import RoiCalculator from './RoiCalculator';
import { TextLink } from './ui';

const parent = (fr: boolean) => (fr ? { label: 'Produits et outils', href: '/fr/products' } : { label: 'Insights', href: '/insights' });

/** The free tool pages in English or French. */
export function RoiView({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[parent(fr), { label: t('ROI calculator', 'Calculateur de ROI'), href: (fr ? '/fr' : '') + '/tools/roi-calculator' }]}
        eyebrow={t('Tool', 'Outil')}
        title={t('Automation ROI, calculated honestly.', 'Le ROI de l’automatisation, calculé honnêtement.')}
        intro={t('Enter your own figures for one process. The model subtracts operating and supervision costs and shows a conservative and an expected scenario, with every assumption visible.', 'Saisissez vos propres chiffres pour un processus. Le modèle déduit les coûts d’exploitation et de supervision, puis affiche un scénario prudent et un scénario attendu, avec toutes les hypothèses visibles.')}
      >
        <TextLink dark href="/insights/honest-automation-roi">{t('Read the method behind it', 'Lire la méthode (EN)')}</TextLink>
      </PageHero>
      <section className="bg-paper py-16 sm:py-20" aria-label={t('ROI calculator', 'Calculateur de ROI')}>
        <div className="container-x"><RoiCalculator fr={fr} /></div>
      </section>
    </div>
  );
}

export function MaturityView({ fr = false }: { fr?: boolean }) {
  const t = (en: string, f: string) => (fr ? f : en);
  return (
    <div lang={fr ? 'fr' : undefined}>
      <PageHero
        fr={fr}
        crumbs={[parent(fr), { label: t('Maturity assessment', 'Évaluation de maturité'), href: (fr ? '/fr' : '') + '/tools/maturity-assessment' }]}
        eyebrow={t('Tool', 'Outil')}
        title={t('Where does your organization stand?', 'Où en est votre organisation\u00a0?')}
        intro={t('Six questions, about three minutes. You get a maturity level, the gaps that matter most and concrete next steps. No email required.', 'Six questions, environ trois minutes. Vous obtenez un niveau de maturité, les lacunes les plus importantes et des étapes concrètes. Aucun e-mail demandé.')}
      />
      <section className="bg-paper py-16 sm:py-20" aria-label={t('Maturity assessment', 'Évaluation de maturité')}>
        <div className="container-x"><MaturityAssessment fr={fr} /></div>
      </section>
    </div>
  );
}
