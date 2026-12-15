import { RoiView } from '@/components/site/ToolViews';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/tools/roi-calculator', false,
  "Automation ROI Calculator — Indicative Estimate",
  "Estimate the net annual impact and payback of automating a process, including operating and supervision costs. Every assumption is shown.",
);

export default function RoiPage() {
  return <RoiView />;
}
