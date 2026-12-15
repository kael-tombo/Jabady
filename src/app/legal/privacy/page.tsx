import type { Metadata } from 'next';
import LegalPage from '@/components/site/LegalPage';
import { conciergeConfig } from '@/concierge/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How JABADY collects, uses and protects personal information submitted through this website.',
  alternates: { canonical: '/legal/privacy' },
};

export default function PrivacyPage() {
  // Stated from the configuration the retention job enforces, so the policy cannot drift from it.
  const retentionDays = conciergeConfig().security.retentionDays;
  return (
    <LegalPage
      title="Privacy Policy"
      path="/legal/privacy"
      updated="12 December 2026"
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
          heading: 'Jabady AI, the website assistant',
          body: [
            'Jabady AI is an AI assistant, not a person. It answers from the information published on this website and can hand the conversation to our team when you ask.',
            'What it stores: the messages of your conversation, the answers, the sources it cited, any feedback you give on an answer, and technical records of each answer (such as timing and errors). Your browser keeps, in local storage, the list of your conversations (their names and a random token for each) so you can return to them. The tokens are sent only to the assistant. Anyone using the same browser can open that list, so delete your conversations on a shared computer.',
            'Who processes it: each message, with the recent conversation and the website passages found for it, is sent to Anthropic, which provides the AI model that writes the answer. Members of our team can read conversations to answer follow-up requests and to improve the assistant.',
            'Your choices: the assistant saves your name, email or other contact details only after you agree to it for a stated purpose (follow-up, booking or talking to the team). Booking a meeting or sending anything on your behalf happens only after you approve that exact action. Bookings go through our scheduling provider (Google Calendar or Calendly).',
            `Retention: conversations are deleted automatically ${retentionDays} days after they start. You can delete any conversation at any time, from the assistant menu ("Delete my conversation") or from the list on the AI Concierge page. Contact details and a request you agreed to send to our team are kept separately so we can reply; contact us to have them deleted.`,
            'Please do not share sensitive personal information, such as health or financial details, in the chat.',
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
            'We rely on infrastructure providers to operate the site: hosting (Vercel), the AI model behind the website assistant (Anthropic), meeting scheduling (Google Calendar or Calendly) when you book through the assistant, transactional email delivery, and bot protection (Cloudflare Turnstile) when enabled. They process data on our behalf and only for these purposes.',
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
