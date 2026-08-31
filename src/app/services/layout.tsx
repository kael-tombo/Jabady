import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services — AI, Automation, Data Engineering & More | Jabady Consulting',
  description: 'Explore our 11 service categories: AI & Intelligent Systems, Generative AI, Machine Learning, Data Engineering, Business Intelligence, Software Engineering, Automation, Social Selling, Cloud & DevOps, Digital Transformation, and Industry Solutions.',
  keywords: ['AI services', 'automation services', 'data engineering', 'generative AI', 'ML consulting', 'BI dashboards', 'SaaS development', 'workflow automation'],
  openGraph: {
    title: 'Services — AI, Automation, Data Engineering & More | Jabady Consulting',
    description: 'Explore our 11 service categories: AI & Intelligent Systems, Generative AI, Machine Learning, Data Engineering, Business Intelligence, Software Engineering, Automation, Social Selling, Cloud & DevOps, Digital Transformation, and Industry Solutions.',
  },
  alternates: { canonical: '/services' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
