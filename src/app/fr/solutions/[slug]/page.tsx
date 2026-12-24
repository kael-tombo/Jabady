import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SolutionView from '@/components/site/SolutionView';
import { solutionsFr } from '@/content/fr/solutions';
import { localizedMetadata } from '@/lib/locale-pages';

export const dynamicParams = false;
export function generateStaticParams() {
  return solutionsFr.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return solutionsFr.find((s) => s.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await find(props);
  return s ? localizedMetadata(`/solutions/${s.slug}`, true, s.title, s.summary, { ownImage: true }) : {};
}

export default async function SolutionPageFr(props: Props) {
  const s = await find(props);
  if (!s) notFound();
  return <SolutionView solution={s} fr />;
}
