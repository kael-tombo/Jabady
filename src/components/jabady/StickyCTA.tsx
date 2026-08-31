'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Clock } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * StickyCTA — a slide-in CTA bar that appears after the user scrolls
 * past 60% of the viewport. Shows on all pages except /book-consultation
 * and /contact (to avoid CTA fatigue on conversion pages).
 *
 * Dismissible per session (sessionStorage).
 */
export default function StickyCTA() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Don't show on conversion pages
    if (pathname === '/book-consultation' || pathname === '/contact') return;

    // Check if dismissed this session
    try {
      if (sessionStorage.getItem('jabady:sticky-cta-dismissed')) {
        setDismissed(true);
        return;
      }
    } catch {
      // ignore
    }

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const scrollPercent =
          window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight);
        // Show after 60% scroll
        if (scrollPercent > 0.6 && !dismissed) {
          setShow(true);
        } else if (scrollPercent < 0.4) {
          setShow(false);
        }
        rafId = 0;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname, dismissed]);

  const dismiss = () => {
    setShow(false);
    setDismissed(true);
    try {
      sessionStorage.setItem('jabady:sticky-cta-dismissed', '1');
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {show && !dismissed && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:bottom-6 lg:left-6 lg:right-auto lg:max-w-md"
        >
          <div className="bg-[#0D3B2E] border border-[#F5A623]/20 rounded-t-2xl lg:rounded-2xl shadow-2xl shadow-black/20 overflow-hidden">
            <div className="flex items-center gap-4 p-4 pr-3">
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-[#F5A623]/15 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#F5A623]" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white leading-tight">
                  Get your free AI consultation
                </p>
                <p className="text-xs text-white/60 mt-0.5">
                  30-min session · Response within 24h · No obligation
                </p>
              </div>

              {/* CTA */}
              <Link
                href="/book-consultation"
                onClick={dismiss}
                className="btn-ripple group inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#F5A623] text-white text-sm font-semibold rounded-lg hover:bg-[#F5A623]/90 transition-all flex-shrink-0"
              >
                Book Now
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              {/* Dismiss */}
              <button
                onClick={dismiss}
                className="p-1.5 -m-1 text-white/40 hover:text-white/80 transition-colors flex-shrink-0"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Progress accent line */}
            <div className="h-0.5 bg-gradient-to-r from-[#F5A623] to-transparent" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
