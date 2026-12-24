import { solutionsFr } from '@/content/fr/solutions';
import { site } from '@/config/site';
import { SHARE_CARD_SIZE, shareCard } from '@/lib/share-card';

export const alt = `Solution ${site.name}`;
export const size = SHARE_CARD_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return solutionsFr.map((s) => ({ slug: s.slug }));
}

export default async function SolutionOpengraphImageFr({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutionsFr.find((x) => x.slug === slug);
  return shareCard({ section: 'Solutions', title: s?.title ?? `Solutions ${site.name}`, subtitle: s?.summary });
}
