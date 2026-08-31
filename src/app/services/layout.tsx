import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services — AI, ML, MLOps, Automation & Digital Transformation | Jabady',
  description: '15+ service categories: AI & Intelligent Systems, Generative AI, Machine Learning, MLOps & ML Engineering, LLM Engineering, Computer Vision, AI Infrastructure, Data Engineering, Business Intelligence, Software Engineering, Automation, Cloud & DevOps, and more.',
  keywords: ['AI services', 'ML engineering', 'MLOps consulting', 'LLM engineering', 'RAG systems', 'computer vision', 'AI infrastructure', 'data engineering', 'generative AI', 'automation services', 'SaaS development'],
  openGraph: {
    title: 'Services — AI, ML, MLOps, Automation & Digital Transformation | Jabady',
    description: '15+ service categories covering the full AI/ML lifecycle — from MLOps and LLM engineering to computer vision, AI infrastructure, and digital transformation.',
  },
  alternates: { canonical: '/services' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
