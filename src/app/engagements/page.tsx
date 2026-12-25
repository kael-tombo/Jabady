import EngagementsView from '@/components/site/EngagementsView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/engagements', false,
  'Engagement Models — How We Work With You',
  'Five engagement families, from assessment and proof of concept to production delivery and managed operations, each with clear deliverables and scope.',
);

export default function EngagementsPage() {
  return <EngagementsView />;
}
