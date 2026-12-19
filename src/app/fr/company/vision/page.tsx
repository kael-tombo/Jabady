import VisionView from '@/components/site/VisionView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/company/vision', true,
  "Vision : la technologie pour les conditions réelles",
  "Pourquoi Jabady Technology existe, ce en quoi elle croit et comment elle compte grandir depuis Madagascar, avec une condition écrite à chaque étape.",
);

export default function VisionPageFr() {
  return <VisionView fr />;
}
