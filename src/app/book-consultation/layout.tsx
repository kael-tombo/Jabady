import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Free Consultation — Jabady Consulting',
  description: 'Book a free 30-minute consultation with our experts. We will analyze your operations, identify automation opportunities, and create a tailored transformation roadmap.',
  keywords: ['book consultation', 'free AI consultation', 'automation assessment', 'digital transformation consultation'],
  openGraph: {
    title: 'Book a Free Consultation — Jabady Consulting',
    description: 'Book a free 30-minute consultation with our experts. We will analyze your operations, identify automation opportunities, and create a tailored transformation roadmap.',
  },
  alternates: { canonical: '/book-consultation' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
