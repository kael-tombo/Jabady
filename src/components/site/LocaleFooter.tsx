'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Logo } from './Logo';

export default function LocaleFooter({children}:{children:React.ReactNode}) {
  const path=usePathname();
  if(!/^\/fr(?:\/|$)/.test(path))return children;
  return <footer lang="fr" className="on-dark bg-ink py-14 text-white">
    <div className="container-x">
      <Link href="/fr" aria-label="Accueil Jabady Technology"><Logo className="-ml-1.5 h-12" /></Link>
      <nav aria-label="Pied de page" className="mt-6 flex flex-wrap gap-5 text-sm">
        <Link href="/fr/offers">Offres de démarrage</Link>
        <Link href="/fr/solutions">Solutions</Link>
        <Link href="/fr/capabilities">Compétences</Link>
        <Link href="/fr/engagements">Modes de collaboration</Link>
        <Link href="/fr/tools/roi-calculator">Calculateur de ROI</Link>
        <Link href="/fr/tools/maturity-assessment">Évaluation de maturité</Link>
        <Link href="/fr/explore">Explorer</Link>
        <Link href="/fr/convergence">Croisements technologiques</Link>
        <Link href="/fr/ai-concierge">Concierge IA</Link>
        <Link href="/fr/company/vision">Vision</Link>
        <Link href="/fr/contact">Contact</Link>
        <Link href="/legal/privacy">Confidentialité (EN)</Link>
        <Link href="/legal/terms">Conditions (EN)</Link>
        <Link href="/legal/cookies">Cookies (EN)</Link>
      </nav>
    </div>
  </footer>;
}
