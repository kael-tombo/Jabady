import EngagementsView from '@/components/site/EngagementsView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/engagements', true,
  'Modes de collaboration avec JABADY',
  'Cinq familles de collaboration, de l’évaluation à la mise en production et à l’exploitation gérée, chacune avec des livrables et un périmètre clairs.',
);

export default function EngagementsPageFr() {
  return <EngagementsView fr />;
}
