import CapabilitiesView from '@/components/site/CapabilitiesView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/capabilities', true,
  'Compétences : IA, données et automatisation',
  'Six domaines d’ingénierie : IA d’entreprise, données, logiciels et intégration, automatisation, infrastructure d’IA et intelligence industrielle.',
);

export default function CapabilitiesPageFr() {
  return <CapabilitiesView fr />;
}
