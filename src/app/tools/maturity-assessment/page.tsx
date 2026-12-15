import { MaturityView } from '@/components/site/ToolViews';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/tools/maturity-assessment', false,
  "Digital & AI Maturity Assessment",
  "Six questions covering data, architecture, automation, AI readiness, governance and operational visibility. Get a maturity level, gaps and next steps.",
);

export default function MaturityPage() {
  return <MaturityView />;
}
