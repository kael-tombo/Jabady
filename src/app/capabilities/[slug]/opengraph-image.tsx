import { capabilities, getCapability } from '@/content/capabilities';
import { site } from '@/config/site';
import { SHARE_CARD_SIZE, shareCard } from '@/lib/share-card';

export const alt = `${site.name} capability`;
export const size = SHARE_CARD_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export default async function CapabilityOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCapability((await params).slug);
  return shareCard({
    section: 'Capabilities',
    title: c?.title ?? `${site.name} capabilities`,
    subtitle: c?.summary,
    accent: c && `Domain ${c.code}`,
  });
}
