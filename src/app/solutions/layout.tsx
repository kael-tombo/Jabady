import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Solutions — Complete Business Transformation Systems | Jabady Consulting',
  description: 'End-to-end transformation solutions: Intelligent Automation Platform, AI Customer Engine, Data Intelligence Hub, Digital Operations Platform, Social Revenue System, and Predictive Business Engine.',
  keywords: ['automation platform', 'AI customer engine', 'data intelligence', 'digital operations', 'social selling system', 'predictive analytics'],
  openGraph: {
    title: 'Solutions — Complete Business Transformation Systems | Jabady Consulting',
    description: 'End-to-end transformation solutions: Intelligent Automation Platform, AI Customer Engine, Data Intelligence Hub, Digital Operations Platform, Social Revenue System, and Predictive Business Engine.',
  },
  alternates: { canonical: '/solutions' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
