import { frontierAreas, frontierStatus, getFrontierArea } from '@/content/frontier';
import { site } from '@/config/site';
import { SHARE_CARD_SIZE, shareCard } from '@/lib/share-card';

export const alt = `${site.name} frontier technology`;
export const size = SHARE_CARD_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return frontierAreas.map((a) => ({ slug: a.slug }));
}

export default async function FrontierOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getFrontierArea((await params).slug);
  return shareCard({
    section: 'Frontier',
    title: a?.title ?? `${site.name} frontier technologies`,
    subtitle: a?.summary,
    accent: a && frontierStatus[a.status].label,
  });
}
