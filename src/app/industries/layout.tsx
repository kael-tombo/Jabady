import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries — Tailored Solutions for 10+ Sectors | Jabady Consulting',
  description: 'Industry-specific AI, automation, and digital transformation solutions for e-commerce, healthcare, real estate, finance, education, logistics, manufacturing, retail, hospitality, and NGOs.',
  keywords: ['industry solutions', 'healthcare AI', 'e-commerce automation', 'real estate technology', 'finance automation', 'logistics optimization'],
  openGraph: {
    title: 'Industries — Tailored Solutions for 10+ Sectors | Jabady Consulting',
    description: 'Industry-specific AI, automation, and digital transformation solutions for e-commerce, healthcare, real estate, finance, education, logistics, manufacturing, retail, hospitality, and NGOs.',
  },
  alternates: { canonical: '/industries' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
