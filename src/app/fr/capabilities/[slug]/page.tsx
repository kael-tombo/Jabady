import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CapabilityView from '@/components/site/CapabilityView';
import { capabilityMetaDescription } from '@/content/capabilities';
import { capabilitiesFr } from '@/content/fr/capabilities';
import { localizedMetadata } from '@/lib/locale-pages';

export const dynamicParams = false;
export function generateStaticParams() {
  return capabilitiesFr.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return capabilitiesFr.find((c) => c.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const c = await find(props);
  return c ? localizedMetadata(`/capabilities/${c.slug}`, true, c.title, capabilityMetaDescription(c), { ownImage: true }) : {};
}

export default async function CapabilityPageFr(props: Props) {
  const c = await find(props);
  if (!c) notFound();
  return <CapabilityView capability={c} fr />;
}
