import OffersView from '@/components/site/OffersView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/offers', true,
  "Offres de démarrage : pilotes IA à périmètre fixe",
  "Quatre façons de commencer avec JABADY : un Sprint Opportunités IA de deux semaines et des pilotes pour assistants, documents et équipements.",
);

export default function OffersPageFr() {
  return <OffersView fr />;
}
