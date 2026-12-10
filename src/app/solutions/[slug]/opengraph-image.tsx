import { getSolution, solutions } from '@/content/solutions';
import { site } from '@/config/site';
import { SHARE_CARD_SIZE, shareCard } from '@/lib/share-card';

export const alt = `${site.name} solution`;
export const size = SHARE_CARD_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function SolutionOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug);
  return shareCard({
    section: 'Solutions',
    title: s?.title ?? `${site.name} solutions`,
    subtitle: s?.summary,
  });
}
