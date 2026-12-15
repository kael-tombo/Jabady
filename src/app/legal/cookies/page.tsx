import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How the JABADY website uses cookies and similar storage.',
  alternates: { canonical: '/legal/cookies' },
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      path="/legal/cookies"
      updated="12 December 2026"
      intro="We keep storage on your device to a minimum and never use it for advertising."
      sections={[
        { heading: 'What we store', body: ['Your cookie choice is stored in your browser’s local storage so we do not ask again.', 'If bot protection is enabled, Cloudflare Turnstile may set a strictly necessary cookie when you submit a form.'] },
        { heading: 'Analytics', body: ['Optional usage analytics and error reporting load only after you accept them.'] },
        { heading: 'Managing your choice', body: ['You can clear the stored choice at any time by clearing site data in your browser. The banner will appear again on your next visit.'] },
      ]}
    />
  );
}
