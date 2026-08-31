import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Jabady Consulting — Your Transformation Partner',
  description: 'Learn about Jabady Consulting — a team of AI specialists, automation architects, and software engineers dedicated to helping businesses build smarter and grow faster through intelligent systems.',
  keywords: ['about Jabady', 'consulting team', 'AI specialists', 'transformation partner', 'digital consulting Africa'],
  openGraph: {
    title: 'About Jabady Consulting — Your Transformation Partner',
    description: 'Learn about Jabady Consulting — a team of AI specialists, automation architects, and software engineers dedicated to helping businesses build smarter and grow faster through intelligent systems.',
  },
  alternates: { canonical: '/about' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
