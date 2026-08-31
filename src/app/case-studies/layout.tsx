import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies — Real Results, Real Impact | Jabady Consulting',
  description: 'See how Jabady Consulting has helped businesses achieve 65% cost reduction, 3x qualified leads, 80% AI resolution rates, and $200K+ annual savings through AI, automation, and digital transformation.',
  keywords: ['case studies', 'automation results', 'AI implementation', 'digital transformation ROI', 'business automation success'],
  openGraph: {
    title: 'Case Studies — Real Results, Real Impact | Jabady Consulting',
    description: 'See how Jabady Consulting has helped businesses achieve 65% cost reduction, 3x qualified leads, 80% AI resolution rates, and $200K+ annual savings through AI, automation, and digital transformation.',
  },
  alternates: { canonical: '/case-studies' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
