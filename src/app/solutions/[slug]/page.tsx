import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SolutionView from '@/components/site/SolutionView';
import { getSolution, solutions } from '@/content/solutions';
import { localizedMetadata } from '@/lib/locale-pages';

export const dynamicParams = false;
export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSolution((await params).slug);
  return s ? localizedMetadata(`/solutions/${s.slug}`, false, s.title, s.summary, { ownImage: true }) : {};
}

export default async function SolutionPage({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  return <SolutionView solution={s} />;
}
