import CapabilitiesView from '@/components/site/CapabilitiesView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/capabilities', false,
  'Capabilities — Enterprise AI, Data & Automation',
  'Six engineering domains: enterprise AI, data, software and integration, intelligent automation, AI infrastructure, and applied industrial intelligence.',
);

export default function CapabilitiesPage() {
  return <CapabilitiesView />;
}
