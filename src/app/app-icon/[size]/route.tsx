import { APP_ICON_SIZES } from '@/lib/app-icons';
import { brandMarkImage } from '@/lib/brand-mark';

export const dynamicParams = false;
export function generateStaticParams() {
  return APP_ICON_SIZES.map((s) => ({ size: String(s) }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  return brandMarkImage(Number((await params).size));
}
