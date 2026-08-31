import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resources — Guides, Tools & Templates | Jabady Consulting',
  description: 'Free guides, tools, templates, and checklists for AI adoption, automation readiness, digital maturity assessment, and business transformation planning.',
  keywords: ['automation guide', 'AI adoption framework', 'ROI calculator', 'digital maturity assessment', 'workflow templates'],
  openGraph: {
    title: 'Resources — Guides, Tools & Templates | Jabady Consulting',
    description: 'Free guides, tools, templates, and checklists for AI adoption, automation readiness, digital maturity assessment, and business transformation planning.',
  },
  alternates: { canonical: '/resources' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
