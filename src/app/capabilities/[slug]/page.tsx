import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CapabilityView from '@/components/site/CapabilityView';
import { capabilities, capabilityMetaDescription } from '@/content/capabilities';
import { localizedMetadata } from '@/lib/locale-pages';

export const dynamicParams = false;
export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return capabilities.find((c) => c.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const c = await find(props);
  return c ? localizedMetadata(`/capabilities/${c.slug}`, false, c.title, capabilityMetaDescription(c), { ownImage: true }) : {};
}

export default async function CapabilityPage(props: Props) {
  const c = await find(props);
  if (!c) notFound();
  return <CapabilityView capability={c} />;
}
