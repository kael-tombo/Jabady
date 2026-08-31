import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Start Your Transformation | Jabady Consulting',
  description: 'Get in touch with Jabady Consulting for a free consultation on AI, automation, and digital transformation. We respond within 24 hours.',
  keywords: ['contact Jabady', 'free consultation', 'AI consulting contact', 'automation quote'],
  openGraph: {
    title: 'Contact — Start Your Transformation | Jabady Consulting',
    description: 'Get in touch with Jabady Consulting for a free consultation on AI, automation, and digital transformation. We respond within 24 hours.',
  },
  alternates: { canonical: '/contact' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
