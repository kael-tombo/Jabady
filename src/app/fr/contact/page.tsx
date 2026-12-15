import ContactView from '@/components/site/ContactView';
import { parseProjectType } from '@/lib/contact-schema';
import { localizedMetadata } from '@/lib/locale-pages';

export const metadata = localizedMetadata(
  '/contact', true,
  "Contact : parlons de votre projet",
  "Présentez à JABADY votre problème métier, technologique ou industriel. Nous répondons à chaque demande qualifiée.",
);

export default async function ContactPageFr({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  // Offer, solution and careers links pass ?type= to pre-select the project type.
  return <ContactView fr defaultProjectType={parseProjectType((await searchParams).type)} />;
}
