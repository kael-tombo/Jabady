'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { conciergeNav, mainNav as english, mobileGroupLinks } from '@/config/navigation';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';
import { isBilingualPage } from '@/lib/locale-pages';

export default function Header() {
  const pathname = usePathname();
  const fr = /^\/fr(?:\/|$)/.test(pathname);
  const alternate = fr ? pathname.slice(3)||'/' : /^\/(technologies|convergence|industries|products|ecosystem|explore|research|ai-concierge)(\/|$)/.test(pathname)||isBilingualPage(pathname)?'/fr'+pathname:'/fr';
  const mainNav: typeof english = fr ? [
    conciergeNav(true),
    {label:'Offres',href:'/fr/offers'}, {label:'Explorer',href:'/fr/explore'}, {label:'Écosystème',href:'/fr/ecosystem'},
    {label:'Technologies',href:'/fr/technologies'}, {label:'Secteurs',href:'/fr/industries'},
    {label:'Produits',href:'/fr/products'}, {label:'Recherche',href:'/fr/research'},
  ] : english;
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on navigation (state adjustment during render, per React guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
    setMobileOpen(false);
  }

  // Escape closes, returning focus to the control that opened the menu so it is
  // not lost when the menu unmounts or hides. Click outside closes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const active = document.activeElement;
      if (active && mobileMenuRef.current?.contains(active)) toggleRef.current?.focus();
      else if (active instanceof HTMLElement && active.closest('[data-dropdown]')) {
        active.closest('[data-dropdown]')?.querySelector<HTMLButtonElement>('button')?.focus();
      }
      setOpen(null);
      setMobileOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, []);

  // Lock scroll behind the mobile menu, and make the page behind it inert so
  // Tab cannot move focus into content the menu covers.
  useEffect(() => {
    const behind = [document.getElementById('main-content'), document.querySelector('body > footer')];
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    behind.forEach((el) => el?.toggleAttribute('inert', mobileOpen));
    return () => {
      document.body.style.overflow = '';
      behind.forEach((el) => el?.removeAttribute('inert'));
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  /** A link can lead to the page already open (another topic of the Concierge), so menus also close on use. */
  const close = () => { setOpen(null); setMobileOpen(false); };
  const hoverOpen = (label: string) => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(label); };
  const hoverClose = () => { closeTimer.current = setTimeout(() => setOpen(null), 140); };

  return (
    <header lang={fr?'fr':'en'} className="on-dark sticky top-0 z-50 border-b border-line-dark bg-ink text-white">
      <a href="#main-content" className="skip-link">{fr?'Aller au contenu':'Skip to content'}</a>
      <div ref={navRef} className="container-x flex h-[4.25rem] items-center justify-between gap-2">
        <Link href={fr?'/fr':'/'} aria-label={fr?'Accueil Jabady Technology':'Jabady Technology home'} className="shrink-0">
          <Logo compactOnMobile />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center 2xl:gap-1">
            {mainNav.map((item) => {
              const active = isActive(item.href);
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn('block whitespace-nowrap rounded-[3px] px-2 py-2 text-sm 2xl:px-3 transition-colors', active ? 'text-white' : 'text-white/70 hover:text-white')}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const expanded = open === item.label;
              const wide = item.children.length > 4;
              const menuId = `menu${item.href.replace(/\W+/g, '-')}`;
              return (
                <li
                  key={item.label}
                  data-dropdown
                  className="relative"
                  onMouseEnter={() => hoverOpen(item.label)}
                  onMouseLeave={hoverClose}
                  // Close when keyboard focus leaves the item and its dropdown.
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen((cur) => (cur === item.label ? null : cur)); }}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={menuId}
                    onClick={() => setOpen(expanded ? null : item.label)}
                    className={cn('flex items-center gap-1 whitespace-nowrap rounded-[3px] px-2 py-2 text-sm 2xl:px-3 transition-colors', item.accent ? 'font-medium text-accent hover:text-white' : active || expanded ? 'text-white' : 'text-white/70 hover:text-white')}
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={cn('size-3.5 transition-transform', expanded && 'rotate-180')} />
                  </button>
                  <div
                    id={menuId}
                    hidden={!expanded}
                    className={cn(
                      'absolute top-full pt-3',
                      item.accent ? 'left-0 w-[44rem]' : wide ? 'left-1/2 w-[44rem] -translate-x-1/2' : 'left-0 w-80',
                    )}
                  >
                    <div className="rounded-[4px] border border-line-dark bg-ink-2 p-2 shadow-[0_24px_48px_-12px_rgb(0_0_0/0.5)]">
                      <ul className={cn('grid', wide ? 'grid-cols-2 gap-1' : 'gap-0.5')}>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={close} className="block rounded-[3px] px-3 py-2.5 transition-colors hover:bg-white/[0.06]">
                              <span className="block text-sm font-medium text-white">{child.label}</span>
                              {child.desc && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-white/55">{child.desc}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {item.footer && (
                        <Link href={item.footer.href} onClick={close} className="mt-1 flex items-center justify-between border-t border-line-dark px-3 pb-1.5 pt-3 text-sm text-accent hover:text-white">
                          {item.footer.label} <ArrowRight aria-hidden className="size-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link className="px-2 py-3 text-sm" href={alternate} hrefLang={fr?"en":"fr"} aria-label={fr?"English":"Français"}>{fr?"EN":"FR"}</Link>
          <Link
            href={fr?'/fr/contact':'/contact'}
            className="hidden min-h-10 items-center whitespace-nowrap rounded-[3px] bg-accent px-4 text-sm font-medium text-ink transition-colors hover:bg-white sm:inline-flex"
          >
            {fr?'Contact':'Contact us'}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[3px] text-white xl:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? (fr?'Fermer':'Close menu') : (fr?'Menu':'Open menu')}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div ref={mobileMenuRef} id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[4.25rem] overflow-y-auto bg-ink xl:hidden">
          <nav aria-label="Mobile" className="container-x pb-10 pt-4">
            <ul className="divide-y divide-white/10 border-b border-line-dark">
              {mainNav.map((item) =>
                item.children ? (
                  <li key={item.label}>
                    <details className="group">
                      <summary className={cn('flex min-h-14 cursor-pointer list-none items-center justify-between text-lg [&::-webkit-details-marker]:hidden', item.accent ? 'text-accent' : 'text-white')}>
                        {item.label}
                        <ChevronDown aria-hidden className="size-5 text-white/60 transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="pb-4">
                        {mobileGroupLinks(item).map((child) => (
                          <li key={child.href + child.label}>
                            <Link href={child.href} onClick={close} className="block py-2.5 pl-3 text-[0.9375rem] text-white/70 hover:text-white">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link href={item.href} className="flex min-h-14 items-center text-lg text-white">{item.label}</Link>
                  </li>
                ),
              )}
              <li><Link href={fr?'/fr/contact':'/contact'} className="flex min-h-14 items-center text-lg text-white">Contact</Link></li>
            </ul>
            <Link href={fr?'/fr/contact':'/contact'} className="mt-8 flex min-h-12 items-center justify-center gap-2 rounded-[3px] bg-accent font-medium text-ink">
              {fr?'Contact':'Contact us'} <ArrowRight aria-hidden className="size-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
