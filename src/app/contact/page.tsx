import ContactView from '@/components/site/ContactView';
import { parseProjectType } from '@/lib/contact-schema';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/contact', false,
  "Contact — Discuss Your Project",
  "Tell JABADY about your business, technology or industrial challenge. We reply to every qualified inquiry.",
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  // Offer, solution and careers links pass ?type= to pre-select the project type.
  return <ContactView defaultProjectType={parseProjectType((await searchParams).type)} />;
}
