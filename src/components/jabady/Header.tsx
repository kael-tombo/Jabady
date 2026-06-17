'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu, ArrowRight, Phone, ChevronDown, ChevronRight } from 'lucide-react';
import { navLinks, siteConfig, serviceCategories } from '@/data/content';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function JabadyLogo({ className = '' }: { className?: string }) {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0B1F3B"/>
      <path d="M10 10L20 30L30 10" stroke="#00B8FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="10" cy="10" r="2.5" fill="#00B8FF"/>
      <circle cx="20" cy="30" r="2.5" fill="#00B8FF"/>
      <circle cx="30" cy="10" r="2.5" fill="#00B8FF"/>
      <line x1="10" y1="10" x2="15" y2="20" stroke="#00B8FF" strokeWidth="1" opacity="0.4"/>
      <line x1="30" y1="10" x2="25" y2="20" stroke="#00B8FF" strokeWidth="1" opacity="0.4"/>
      <circle cx="15" cy="20" r="1.5" fill="#00B8FF" opacity="0.5"/>
      <circle cx="25" cy="20" r="1.5" fill="#00B8FF" opacity="0.5"/>
    </svg>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState<string | null>(null);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<string | null>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close mega menu on route change
  useEffect(() => {
    setMegaMenuOpen(null);
    setMobileOpen(false);
  }, [pathname]);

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
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border-b border-gray-100/50'
            : 'bg-white/80 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group" aria-label={`${siteConfig.companyName} — Home`}>
              <div className="relative overflow-hidden rounded-lg group-hover:shadow-lg group-hover:shadow-[#00B8FF]/20 transition-all duration-300">
                <JabadyLogo />
                <div className="absolute inset-0 bg-gradient-to-br from-[#00B8FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-[#0B1F3B] tracking-tight leading-none">Jabady</span>
                <span className="text-[8px] font-semibold text-[#6B7280] tracking-[0.18em] uppercase leading-none mt-0.5">Consulting</span>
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
                      className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors duration-300 flex items-center gap-1 ${
                        active
                          ? 'text-[#0B1F3B]'
                          : 'text-[#111827]/60 hover:text-[#0B1F3B]'
                      }`}
                    >
                      {link.label}
                      {hasChildren && (
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen === link.label ? 'rotate-180' : ''}`} />
                      )}
                      {active && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 bg-[#F5F7FA] rounded-md -z-10"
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
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[640px] bg-white rounded-xl shadow-2xl shadow-black/10 border border-gray-100/80 overflow-hidden"
                            onMouseEnter={() => openMegaMenu(link.label)}
                            onMouseLeave={() => closeMegaMenu()}
                          >
                            <div className="p-2">
                              <div className="grid grid-cols-2 gap-0.5">
                                {link.children!.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#F5F7FA] transition-colors duration-200 group/item"
                                  >
                                    <div className="w-8 h-8 rounded-md bg-[#0B1F3B]/[0.04] flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-[#00B8FF]/10 transition-colors">
                                      <span className="text-[#00B8FF] text-xs font-bold">
                                        {child.tag || child.icon?.[0] || ''}
                                      </span>
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-sm font-semibold text-[#0B1F3B] group-hover/item:text-[#00B8FF] transition-colors">
                                        {child.label}
                                      </div>
                                      {child.desc && (
                                        <div className="text-xs text-[#6B7280] mt-0.5 line-clamp-2 leading-relaxed">
                                          {child.desc}
                                        </div>
                                      )}
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                            {/* Mega Menu Footer */}
                            <div className="border-t border-gray-100 px-4 py-3 bg-[#F5F7FA]/50">
                              <Link
                                href={link.href}
                                className="flex items-center gap-1.5 text-xs font-semibold text-[#00B8FF] hover:text-[#0B1F3B] transition-colors"
                              >
                                View all {link.label.toLowerCase()}
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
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
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#6B7280] hover:text-[#0B1F3B] transition-colors"
                aria-label={`Call us at ${siteConfig.phone}`}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:inline">{siteConfig.phone}</span>
              </a>
              <Link
                href="/book-consultation"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3B] text-white text-sm font-semibold rounded-lg hover:bg-[#0B1F3B]/90 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#0B1F3B]/10"
              >
                Book Consultation
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10" aria-label="Open navigation menu">
                  <Menu className="h-5 w-5 text-[#0B1F3B]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white p-0 overflow-y-auto">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-2.5 p-6 border-b border-gray-100">
                    <JabadyLogo />
                    <div className="flex flex-col">
                      <span className="font-bold text-lg text-[#0B1F3B] leading-none">Jabady</span>
                      <span className="text-[8px] font-semibold text-[#6B7280] tracking-[0.15em] uppercase leading-none mt-0.5">Consulting</span>
                    </div>
                  </div>
                  <nav className="flex-1 py-4" aria-label="Mobile navigation">
                    {navLinks.map((link, i) => {
                      const hasChildren = link.children && link.children.length > 0;
                      const isSubmenuOpen = mobileSubmenuOpen === link.label;

                      return (
                        <div key={link.label}>
                          <div className="flex items-center">
                            <Link
                              href={link.href}
                              onClick={() => !hasChildren && setMobileOpen(false)}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.03 }}
                              className={`flex-1 flex items-center gap-3 px-6 py-3.5 font-medium transition-colors ${
                                isActive(link.href)
                                  ? 'text-[#0B1F3B] bg-[#F5F7FA]'
                                  : 'text-[#111827] hover:bg-[#F5F7FA] hover:text-[#0B1F3B]'
                              }`}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00B8FF] opacity-60" />
                              {link.label}
                            </Link>
                            {hasChildren && (
                              <button
                                onClick={() => setMobileSubmenuOpen(isSubmenuOpen ? null : link.label)}
                                className="px-4 py-3.5 text-[#6B7280] hover:text-[#0B1F3B] transition-colors"
                                aria-label={`Toggle ${link.label} submenu`}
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
                                  className="overflow-hidden bg-[#F5F7FA]/50"
                                >
                                  {link.children!.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center gap-2 px-10 py-2.5 text-sm text-[#111827]/70 hover:text-[#0B1F3B] hover:bg-[#F5F7FA] transition-colors"
                                    >
                                      <ChevronRight className="w-3 h-3 text-[#00B8FF]" />
                                      {child.label}
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>
                      );
                    })}
                  </nav>
                  <div className="p-6 border-t border-gray-100 space-y-3">
                    <Link
                      href="/book-consultation"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#0B1F3B] text-white font-semibold rounded-lg hover:bg-[#0B1F3B]/90 transition-colors"
                    >
                      Book Consultation
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={siteConfig.phoneHref}
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 border border-gray-200 text-[#0B1F3B] font-medium rounded-lg hover:bg-[#F5F7FA] transition-colors text-sm"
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
