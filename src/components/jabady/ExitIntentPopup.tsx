'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import NewsletterForm from './NewsletterForm';

/**
 * ExitIntentPopup — shows a newsletter/resource capture popup when the user
 * moves their mouse toward the top of the page (exit intent).
 *
 * Triggers once per session (sessionStorage).
 * Doesn't show on /book-consultation, /contact, or /newsletter.
 */
export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Don't show on conversion pages
    if (
      pathname === '/book-consultation' ||
      pathname === '/contact' ||
      pathname === '/newsletter'
    ) {
      return;
    }

    // Check if already shown this session
    try {
      if (sessionStorage.getItem('jabady:exit-intent-shown')) return;
    } catch {
      // ignore
    }

    let triggered = false;

    const handleMouseLeave = (e: MouseEvent) => {
      if (triggered) return;
      // Only trigger when mouse leaves through the top of the page
      if (e.clientY <= 0) {
        triggered = true;
        setShow(true);
        try {
          sessionStorage.setItem('jabady:exit-intent-shown', '1');
        } catch {
          // ignore
        }
      }
    };

    // Add a small delay so it doesn't fire immediately on page load
    const timer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [pathname]);

  const close = () => setShow(false);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#0D3B2E]/60 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-popup-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          >
            {/* Header with gradient */}
            <div className="relative bg-gradient-to-br from-[#0D3B2E] to-[#1a5240] p-6 text-center">
              <button
                onClick={close}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-14 h-14 rounded-2xl bg-[#F5A623]/15 flex items-center justify-center mx-auto mb-4">
                <Download className="w-7 h-7 text-[#F5A623]" />
              </div>
              <h2 id="exit-popup-title" className="text-xl font-bold text-white mb-2">
                Wait — before you go!
              </h2>
              <p className="text-sm text-white/70 leading-relaxed">
                Get our free <span className="text-[#F5A623] font-semibold">AI Automation Guide for SMEs</span> — a 12-minute read that could save your business 40-70% in operational costs.
              </p>
            </div>

            {/* Body */}
            <div className="p-6">
              <NewsletterForm source="exit-intent-popup" variant="light" />
              <button
                onClick={close}
                className="w-full text-center text-xs text-[#9CA3AF] hover:text-[#5C6B64] transition-colors mt-3"
              >
                No thanks, I'll browse without the guide
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
