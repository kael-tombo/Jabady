import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog — Insights on AI, Automation & Transformation | Jabady Consulting',
  description: 'Expert insights on AI automation, digital transformation strategies, workflow optimization, and technology trends from the Jabady Consulting team.',
  keywords: ['AI blog', 'automation insights', 'digital transformation blog', 'n8n vs Make vs Zapier', 'RAG systems', 'predictive analytics'],
  openGraph: {
    title: 'Blog — Insights on AI, Automation & Transformation | Jabady Consulting',
    description: 'Expert insights on AI automation, digital transformation strategies, workflow optimization, and technology trends from the Jabady Consulting team.',
  },
  alternates: { canonical: '/blog' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
