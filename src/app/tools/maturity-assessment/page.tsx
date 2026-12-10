import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import MaturityAssessment from '@/components/site/MaturityAssessment';

export const metadata: Metadata = {
  title: 'Digital & AI Maturity Assessment',
  description: 'Six questions covering data, architecture, automation, AI readiness, governance and operational visibility. Get a maturity level, gaps and next steps.',
  alternates: { canonical: '/tools/maturity-assessment' },
};

export default function MaturityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Insights', href: '/insights' }, { label: 'Maturity assessment', href: '/tools/maturity-assessment' }]}
        eyebrow="Tool"
        title="Where does your organization stand?"
        intro="Six questions, about three minutes. You get a maturity level, the gaps that matter most and concrete next steps. No email required."
      />
      <section className="bg-paper py-16 sm:py-20" aria-label="Maturity assessment">
        <div className="container-x"><MaturityAssessment /></div>
      </section>
    </>
  );
}
