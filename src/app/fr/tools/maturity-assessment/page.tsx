import { MaturityView } from '@/components/site/ToolViews';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/tools/maturity-assessment', true,
  "Évaluation de maturité numérique et IA",
  "Six questions sur les données, l’architecture, l’automatisation, l’IA, la gouvernance et la visibilité. Obtenez un niveau, vos lacunes et les étapes suivantes.",
);

export default function MaturityPageFr() {
  return <MaturityView fr />;
}
