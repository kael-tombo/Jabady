import SolutionsView from '@/components/site/SolutionsView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/solutions', false,
  'Solutions — Intelligence Built Around Outcomes',
  'Six engineered solution families for recurring business problems, each with a defined architecture, implementation approach and measurable outcomes.',
);

export default function SolutionsPage() {
  return <SolutionsView />;
}
