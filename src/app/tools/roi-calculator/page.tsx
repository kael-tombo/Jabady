import type { Metadata } from 'next';
import PageHero from '@/components/site/PageHero';
import RoiCalculator from '@/components/site/RoiCalculator';
import { TextLink } from '@/components/site/ui';

export const metadata: Metadata = {
  title: 'Automation ROI Calculator — Transparent, Indicative Estimate',
  description: 'Estimate the net annual impact and payback of automating a process, including operating and supervision costs. Every assumption is shown.',
  alternates: { canonical: '/tools/roi-calculator' },
};

export default function RoiPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Insights', href: '/insights' }, { label: 'ROI calculator', href: '/tools/roi-calculator' }]}
        eyebrow="Tool"
        title="Automation ROI, calculated honestly."
        intro="Enter your own figures for one process. The model subtracts operating and supervision costs and shows a conservative and an expected scenario, with every assumption visible."
      >
        <TextLink dark href="/insights/honest-automation-roi">Read the method behind it</TextLink>
      </PageHero>
      <section className="bg-paper py-16 sm:py-20" aria-label="ROI calculator">
        <div className="container-x"><RoiCalculator /></div>
      </section>
    </>
  );
}
