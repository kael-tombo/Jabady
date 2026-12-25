import { capabilitiesFr } from '@/content/fr/capabilities';
import { site } from '@/config/site';
import { SHARE_CARD_SIZE, shareCard } from '@/lib/share-card';

export const alt = `Compétence ${site.name}`;
export const size = SHARE_CARD_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return capabilitiesFr.map((c) => ({ slug: c.slug }));
}

export default async function CapabilityOpengraphImageFr({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = capabilitiesFr.find((x) => x.slug === slug);
  return shareCard({
    section: 'Compétences',
    title: c?.title ?? `Compétences ${site.name}`,
    subtitle: c?.summary,
    accent: c && `Domaine ${c.code}`,
  });
}
