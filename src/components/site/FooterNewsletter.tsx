'use client';

import { usePathname } from 'next/navigation';
import NewsletterForm from './NewsletterForm';

/** Pages that already carry their own signup form, so the footer's would be a duplicate. */
const PAGES_WITH_OWN_FORM = new Set(['/newsletter', '/insights']);

export default function FooterNewsletter() {
  const pathname = usePathname();
  if (PAGES_WITH_OWN_FORM.has(pathname)) return null;
  return <div className="mt-8"><NewsletterForm source="footer" /></div>;
}
