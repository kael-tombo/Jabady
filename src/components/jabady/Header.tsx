'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu, ArrowRight, Phone } from 'lucide-react';
import { navLinks, siteConfig } from '@/data/content';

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
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
    const sections = navLinks.map((l) => l.href.replace('#', ''));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <>
      {/* Skip to content - accessibility */}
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
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group" aria-label={`${siteConfig.companyName} — Home`}>
              <div className="relative overflow-hidden rounded-lg group-hover:shadow-lg group-hover:shadow-[#00B8FF]/20 transition-all duration-300">
                <JabadyLogo />
                <div className="absolute inset-0 bg-gradient-to-br from-[#00B8FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-[#0B1F3B] tracking-tight leading-none">
                  Jabady
                </span>
                <span className="text-[8px] font-semibold text-[#6B7280] tracking-[0.18em] uppercase leading-none mt-0.5">
                  Consulting
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
                      isActive
                        ? 'text-[#0B1F3B]'
                        : 'text-[#111827]/60 hover:text-[#0B1F3B]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-[#F5F7FA] rounded-md -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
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
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3B] text-white text-sm font-semibold rounded-lg hover:bg-[#0B1F3B]/90 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#0B1F3B]/10"
              >
                Book Consultation
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-10 w-10" aria-label="Open navigation menu">
                  <Menu className="h-5 w-5 text-[#0B1F3B]" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white p-0">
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
                    {navLinks.map((link, i) => (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`flex items-center gap-3 px-6 py-3.5 font-medium transition-colors ${
                          activeSection === link.href.replace('#', '')
                            ? 'text-[#0B1F3B] bg-[#F5F7FA]'
                            : 'text-[#111827] hover:bg-[#F5F7FA] hover:text-[#0B1F3B]'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00B8FF] opacity-60" />
                        {link.label}
                      </motion.a>
                    ))}
                  </nav>
                  <div className="p-6 border-t border-gray-100 space-y-3">
                    <a
                      href="#contact"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#0B1F3B] text-white font-semibold rounded-lg hover:bg-[#0B1F3B]/90 transition-colors"
                    >
                      Book Consultation
                      <ArrowRight className="w-4 h-4" />
                    </a>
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
