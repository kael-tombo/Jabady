import { RoiView } from '@/components/site/ToolViews';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/tools/roi-calculator', true,
  "Calculateur de ROI de l’automatisation",
  "Estimez le gain net annuel et le délai de retour de l’automatisation d’un processus, coûts d’exploitation et de supervision compris. Hypothèses visibles.",
);

export default function RoiPageFr() {
  return <RoiView fr />;
}
