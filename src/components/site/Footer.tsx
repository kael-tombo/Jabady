import Link from 'next/link';
import { footerNav } from '@/config/navigation';
import { site, socialLinks } from '@/config/site';
import { Logo } from './Logo';
import NewsletterForm from './NewsletterForm';

const socialLabel: Record<string, string> = { linkedin: 'LinkedIn', github: 'GitHub', x: 'X' };

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="container-x border-b border-line-dark py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{site.valueProposition}</p>
            <div className="mt-8"><NewsletterForm source="footer" /></div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="eyebrow mb-4">{group.title}</h2>
                <ul className="space-y-2.5">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-white/65 transition-colors hover:text-white">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>
      <div className="container-x flex flex-col gap-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {site.legalName ?? site.name}. {site.tagline}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {socialLinks.map((s) => (
            <li key={s.network}><a href={s.href} rel="noopener noreferrer" target="_blank" className="hover:text-white">{socialLabel[s.network] ?? s.network}</a></li>
          ))}
          <li><Link href="/legal/privacy" className="hover:text-white">Privacy</Link></li>
          <li><Link href="/legal/terms" className="hover:text-white">Terms</Link></li>
          <li><Link href="/legal/cookies" className="hover:text-white">Cookies</Link></li>
        </ul>
      </div>
    </footer>
  );
}
