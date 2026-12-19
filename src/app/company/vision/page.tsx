import VisionView from '@/components/site/VisionView';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/company/vision', false,
  "Vision — Technology for Real Conditions",
  "Why Jabady Technology exists, what it believes, and how it plans to grow from Madagascar: engineering partner, products, ventures, with a gate at each step.",
);

export default function VisionPage() {
  return <VisionView />;
}
