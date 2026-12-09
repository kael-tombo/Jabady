import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing the use of the JABADY website.',
  alternates: { canonical: '/legal/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/legal/terms"
      updated="9 December 2026"
      intro="These terms govern your use of this website. Client engagements are governed by their own written agreements."
      sections={[
        { heading: 'Use of the website', body: ['You may use this website for lawful purposes. Do not attempt to disrupt it, gain unauthorized access to it, or submit automated or abusive requests.'] },
        { heading: 'Information on this website', body: ['Content is provided for general information. It does not constitute professional advice for your specific situation.', 'Reference architectures and demonstrations are labelled with their nature (for example “Illustrative scenario”). They do not describe results achieved for a particular client.'] },
        { heading: 'Interactive tools', body: ['The ROI calculator and maturity assessment produce indicative estimates based solely on the information you enter. They are not guarantees of results or of return on investment.'] },
        { heading: 'Services', body: ['The scope, deliverables, fees, intellectual-property terms and responsibilities for any engagement are defined in a separate written agreement.'] },
        { heading: 'Intellectual property', body: ['Content, design and code on this website belong to JABADY unless stated otherwise. You may quote short extracts with attribution.'] },
        { heading: 'Liability', body: ['To the extent permitted by law, JABADY is not liable for losses arising from reliance on general website content or tool estimates.'] },
        { heading: 'Changes', body: ['We may update these terms. The date above shows the latest version.'] },
      ]}
    />
  );
}
