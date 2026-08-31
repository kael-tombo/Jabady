'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu, ArrowRight, Phone, ChevronDown, ChevronRight, X, Sparkles, Search } from 'lucide-react';
import { navLinks, siteConfig } from '@/data/content';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { JabadyLogoFull } from './JabadyLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    setScrolled(currentY > 20);

    // Hide on scroll-down, show on scroll-up — only after 200px of scroll
    if (currentY > 200 && currentY > lastScrollY.current + 8) {
      setHidden(true);
    } else if (currentY < lastScrollY.current - 8 || currentY < 100) {
      setHidden(false);
    }
    lastScrollY.current = currentY;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close mega menu on route change
  useEffect(() => {
    setMegaMenuOpen(null);
    setMobileOpen(false);
    setMobileSubmenuOpen(null);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openMegaMenu = (label: string) => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setMegaMenuOpen(label);
  };

  const closeMegaMenu = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(null);
    }, 150);
  };

  const isActive = (href: string) => {
    if (href.startsWith('#')) return false;
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <motion.header
        role="banner"
        initial={{ y: -100 }}
        animate={{
          y: hidden && scrolled ? -120 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-nav shadow-[0_1px_3px_rgba(0,0,0,0.05)]'
            : 'bg-white/95 backdrop-blur-sm border-b border-[#F8F6F1]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group relative z-10"
              aria-label={`${siteConfig.companyName} — Home`}
            >
              <div className="relative overflow-hidden rounded-lg transition-all duration-300 group-hover:scale-105">
                <JabadyLogoFull />
                <div className="absolute inset-0 bg-gradient-to-br from-[#F5A623]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </div>
            </Link>

            {/* Desktop Navigation with Mega Menu */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {navLinks.map((link) => {
                const hasChildren = link.children && link.children.length > 0;
                const active = isActive(link.href);

                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => hasChildren && openMegaMenu(link.label)}
                    onMouseLeave={() => hasChildren && closeMegaMenu()}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors duration-300 flex items-center gap-1 ${
                        active
                          ? scrolled ? 'text-white' : 'text-[#0D3B2E]'
                          : scrolled ? 'text-white/70 hover:text-white' : 'text-[#1A2E26]/60 hover:text-[#0D3B2E]'
                      }`}
                    >
                      {link.label}
                      {hasChildren && (
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen === link.label ? 'rotate-180' : ''}`}
                        />
                      )}
                      {active && (
                        <motion.div
                          layoutId="activeNav"
                          className={`absolute inset-0 rounded-md -z-10 ${scrolled ? 'bg-white/10' : 'bg-[#F8F6F1]'}`}
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>

                    {/* Mega Menu Dropdown */}
                    {hasChildren && (
                      <AnimatePresence>
                        {megaMenuOpen === link.label && (
                          <motion.div
                            ref={megaMenuRef}
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
                            className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white rounded-2xl shadow-2xl shadow-black/15 border border-[#DDD8CE]/50 overflow-hidden ${
                              link.children!.length > 10
                                ? 'w-[960px]'  // Large mega menu for Services (25 items)
                                : 'w-[640px]'  // Standard 2-col for Industries (10 items)
                            }`}
                            onMouseEnter={() => openMegaMenu(link.label)}
                            onMouseLeave={() => closeMegaMenu()}
                          >
                            {/* Large mega menu — Services (25 items) with grouped columns */}
                            {link.children!.length > 10 ? (
                              (() => {
                                const children = link.children!;
                                // Group into 3 columns of ~8 items each
                                const col1 = children.slice(0, 9);
                                const col2 = children.slice(9, 18);
                                const col3 = children.slice(18);
                                const columns = [
                                  { title: 'AI & Intelligence', items: col1 },
                                  { title: 'Data & Engineering', items: col2 },
                                  { title: 'Strategy & Enablement', items: col3 },
                                ];
                                return (
                                  <div className="flex">
                                    {/* Left: 3-column grouped grid */}
                                    <div className="flex-1 p-5">
                                      <div className="grid grid-cols-3 gap-4">
                                        {columns.map((col, ci) => (
                                          <div key={ci}>
                                            <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#9CA3AF] mb-3 pb-2 border-b border-[#DDD8CE]">
                                              {col.title}
                                            </h4>
                                            <div className="space-y-1">
                                              {col.items.map((child) => (
                                                <Link
                                                  key={child.href}
                                                  href={child.href}
                                                  className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[#F8F6F1] transition-colors duration-150 group/item"
                                                >
                                                  {/* Small dot indicator instead of inconsistent tags */}
                                                  <span className="w-1 h-1 rounded-full bg-[#F5A623] flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                                                  <span className="text-[12px] font-medium text-[#1A2E26] group-hover/item:text-[#F5A623] transition-colors leading-tight truncate">
                                                    {child.label}
                                                  </span>
                                                </Link>
                                              ))}
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Right: Featured sidebar */}
                                    <div className="w-52 bg-[#0D3B2E] p-5 flex flex-col justify-between">
                                      <div>
                                        <div className="w-10 h-10 rounded-xl bg-[#F5A623]/15 flex items-center justify-center mb-4">
                                          <Sparkles className="w-5 h-5 text-[#F5A623]" />
                                        </div>
                                        <h4 className="text-sm font-bold text-white mb-2">
                                          Explore all 25 services
                                        </h4>
                                        <p className="text-xs text-white/70 leading-relaxed mb-4">
                                          From AI strategy to MLOps — the full spectrum of intelligent systems engineering.
                                        </p>
                                      </div>
                                      <Link
                                        href={link.href}
                                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F5A623] text-white text-xs font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-colors"
                                      >
                                        View All Services
                                        <ArrowRight className="w-3 h-3" />
                                      </Link>
                                    </div>
                                  </div>
                                );
                              })()
                            ) : (
                              /* Standard 2-column mega menu for Industries */
                              <div className="p-3">
                                <div className="grid grid-cols-2 gap-1">
                                  {link.children!.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F8F6F1] transition-colors duration-200 group/item"
                                    >
                                      <div className="w-9 h-9 rounded-lg bg-[#0D3B2E]/[0.04] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-[#F5A623]/10 transition-colors">
                                        <span className="text-[#F5A623] text-xs font-bold">
                                          {child.tag || child.icon?.[0] || ''}
                                        </span>
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <div className="text-sm font-semibold text-[#0D3B2E] group-hover/item:text-[#F5A623] transition-colors">
                                          {child.label}
                                        </div>
                                        {child.desc && (
                                          <div className="text-xs text-[#5C6B64] mt-0.5 line-clamp-2 leading-relaxed">
                                            {child.desc}
                                          </div>
                                        )}
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                            {/* Mega Menu Footer — only for standard (Industries) menu */}
                            {!(link.children!.length > 10) && (
                              <div className="border-t border-[#F8F6F1] px-4 py-3 bg-[#F8F6F1]/50 flex items-center justify-between">
                                <span className="text-xs text-[#5C6B64]">
                                  {link.children!.length} categor{link.children!.length === 1 ? 'y' : 'ies'}
                                </span>
                                <Link
                                  href={link.href}
                                  className="flex items-center gap-1.5 text-xs font-semibold text-[#F5A623] hover:text-[#0D3B2E] transition-colors group/footer"
                                >
                                  View all {link.label.toLowerCase()}
                                  <ArrowRight className="w-3 h-3 group-hover/footer:translate-x-0.5 transition-transform" />
                                </Link>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium hover:text-[#0D3B2E] transition-colors"
                aria-label={`Call us at ${siteConfig.phone}`}
              >
                <Phone className={`w-4 h-4 ${scrolled ? 'text-white/70' : 'text-[#5C6B64]'}`} />
                <span className={`hidden xl:inline ${scrolled ? 'text-white/70' : ''}`}>{siteConfig.phone}</span>
              </a>
              <Link
                href="/book-consultation"
                data-cursor="pointer"
                className="btn-ripple group inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#0D3B2E]/10"
              >
                Book Consultation
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Menu Trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 relative z-10"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileOpen}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {mobileOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="h-5 w-5 text-[#0D3B2E]" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="open"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className="h-5 w-5 text-[#0D3B2E]" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 sm:w-96 bg-white p-0 overflow-y-auto">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between gap-2.5 p-6 border-b border-[#F8F6F1]">
                    <JabadyLogoFull />
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="p-2 -m-2 text-[#5C6B64] hover:text-[#0D3B2E] transition-colors"
                      aria-label="Close menu"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Quick search */}
                  <div className="px-4 py-3 border-b border-[#F8F6F1]">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                      <input
                        type="text"
                        placeholder="Search pages..."
                        onChange={(e) => {
                          const q = e.target.value.toLowerCase();
                          const items = document.querySelectorAll('[data-nav-item]');
                          items.forEach((item) => {
                            const text = item.textContent?.toLowerCase() || '';
                            (item as HTMLElement).style.display = text.includes(q) ? '' : 'none';
                          });
                        }}
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#DDD8CE] bg-[#F8F6F1] text-sm text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all"
                        aria-label="Search navigation"
                      />
                    </div>
                  </div>

                  <nav className="flex-1 py-2" aria-label="Mobile navigation">
                    {navLinks.map((link, i) => {
                      const hasChildren = link.children && link.children.length > 0;
                      const isSubmenuOpen = mobileSubmenuOpen === link.label;

                      return (
                        <div key={link.label} data-nav-item>
                          <div className="flex items-center">
                            <motion.div
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: Math.min(i * 0.04, 0.3) }}
                              className="flex-1"
                            >
                              <Link
                                href={link.href}
                                onClick={() => !hasChildren && setMobileOpen(false)}
                                aria-current={isActive(link.href) ? 'page' : undefined}
                                className={`flex items-center gap-3 px-6 py-3.5 font-medium transition-colors ${
                                  isActive(link.href)
                                    ? 'text-[#0D3B2E] bg-[#F8F6F1] border-l-2 border-[#F5A623]'
                                    : 'text-[#1A2E26] hover:bg-[#F8F6F1] hover:text-[#0D3B2E]'
                                }`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full transition-colors ${isActive(link.href) ? 'bg-[#F5A623]' : 'bg-[#F5A623] opacity-40'}`} />
                                {link.label}
                              </Link>
                            </motion.div>
                            {hasChildren && (
                              <button
                                onClick={() => setMobileSubmenuOpen(isSubmenuOpen ? null : link.label)}
                                className="px-4 py-3.5 text-[#5C6B64] hover:text-[#0D3B2E] transition-colors"
                                aria-label={`Toggle ${link.label} submenu`}
                                aria-expanded={isSubmenuOpen}
                              >
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSubmenuOpen ? 'rotate-180' : ''}`} />
                              </button>
                            )}
                          </div>
                          {/* Mobile Submenu */}
                          {hasChildren && (
                            <AnimatePresence>
                              {isSubmenuOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden bg-[#F8F6F1]/50"
                                >
                                  <div className="max-h-[400px] overflow-y-auto py-1">
                                    {link.children!.map((child) => (
                                      <Link
                                        key={child.href}
                                        href={child.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-2 px-10 py-2.5 text-sm text-[#1A2E26]/70 hover:text-[#0D3B2E] hover:bg-[#F8F6F1] transition-colors"
                                      >
                                        <ChevronRight className="w-3 h-3 text-[#F5A623]" />
                                        {child.label}
                                      </Link>
                                    ))}
                                  </div>
                                  <Link
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center justify-center gap-1.5 px-6 py-3 text-xs font-semibold text-[#F5A623] hover:text-[#0D3B2E] transition-colors border-t border-[#F8F6F1]"
                                  >
                                    View all {link.label.toLowerCase()}
                                    <ArrowRight className="w-3 h-3" />
                                  </Link>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>
                      );
                    })}
                  </nav>
                  <div className="p-6 border-t border-[#F8F6F1] space-y-3 bg-[#F8F6F1]/30">
                    <Link
                      href="/book-consultation"
                      onClick={() => setMobileOpen(false)}
                      className="btn-ripple flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-colors"
                    >
                      Book Consultation
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={siteConfig.phoneHref}
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-[#DDD8CE] text-[#0D3B2E] font-medium rounded-lg hover:bg-[#F8F6F1] transition-colors text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>
    </>
  );
}
