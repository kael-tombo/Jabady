import SolutionsView from '@/components/site/SolutionsView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/solutions', true,
  'Solutions : une IA conçue autour des résultats',
  'Six familles de solutions pour des problèmes d’entreprise récurrents, chacune avec une architecture, une mise en œuvre et des résultats mesurables.',
);

export default function SolutionsPageFr() {
  return <SolutionsView fr />;
}
