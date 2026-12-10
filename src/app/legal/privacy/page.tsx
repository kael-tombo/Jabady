import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How JABADY collects, uses and protects personal information submitted through this website.',
  alternates: { canonical: '/legal/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/legal/privacy"
      updated="9 December 2026"
      intro="We collect as little personal information as possible, and only to respond to you and to operate this website."
      sections={[
        {
          heading: 'Information we collect',
          body: [
            'Project inquiries: your name, professional email, company, project type, a description of your challenge, an estimated timeline and, if you choose, a budget range.',
            'Newsletter: your email address and, if provided, your name.',
            'Technical data: standard server logs (such as IP address, browser type and requested pages) used for security, rate limiting and reliability.',
            'The ROI calculator and maturity assessment run entirely in your browser. Their inputs are not sent to us.',
          ],
        },
        {
          heading: 'How we use it',
          body: [
            'To respond to your inquiry and, where relevant, prepare a proposal.',
            'To send the newsletter you subscribed to. Every email contains an unsubscribe link.',
            'To protect the website against spam and abuse.',
            'We do not sell or rent personal information, and we do not use it for advertising.',
          ],
        },
        {
          heading: 'Service providers',
          body: [
            'We rely on infrastructure providers to operate the site: hosting (Vercel), transactional email delivery, and bot protection (Cloudflare Turnstile) when enabled. They process data on our behalf and only for these purposes.',
          ],
        },
        {
          heading: 'Analytics',
          body: [
            'We use privacy-friendly, aggregated analytics to understand how the site is used. Optional analytics that require consent load only after you accept them in the cookie banner.',
          ],
        },
        {
          heading: 'Retention',
          body: [
            'Inquiries are kept for as long as needed to handle the relationship and meet legal obligations, then deleted. Newsletter data is kept until you unsubscribe.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            'Depending on where you live, you may have the right to access, correct, delete or restrict the processing of your personal data, and to object to processing. Contact us to exercise these rights.',
          ],
        },
      ]}
    />
  );
}
