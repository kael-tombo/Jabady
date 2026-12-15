import OffersView from '@/components/site/OffersView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/offers', false,
  "Starter Offers — Fixed-Scope AI Pilots",
  "Four fixed-scope ways to start with JABADY: a two-week AI Opportunity Sprint, and pilots for knowledge assistants, document automation and equipment health.",
);

export default function OffersPage() {
  return <OffersView />;
}
