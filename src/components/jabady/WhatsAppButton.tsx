'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { siteConfig } from '@/data/content';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  // Show tooltip after 4-second delay (once per session via sessionStorage)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const dismissed = sessionStorage.getItem('jabady:whatsapp-dismissed');
    if (dismissed) return;

    const t = setTimeout(() => setShowTooltip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const dismissTooltip = () => {
    setShowTooltip(false);
    try {
      sessionStorage.setItem('jabady:whatsapp-dismissed', '1');
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="hidden sm:flex items-center gap-3 pl-4 pr-2 py-2 bg-white rounded-xl shadow-xl shadow-black/10 border border-[#E4E4E7] max-w-xs"
          >
            <div>
              <p className="text-sm font-semibold text-[#0A0A0F] whitespace-nowrap">
                Need help? Chat with us
              </p>
              <p className="text-xs text-[#71717A]">Average reply time: under 5 minutes</p>
            </div>
            <button
              onClick={dismissTooltip}
              className="w-6 h-6 rounded-full bg-[#F4F4F5] flex items-center justify-center hover:bg-[#E4E4E7] transition-colors flex-shrink-0"
              aria-label="Dismiss notification"
            >
              <X className="w-3 h-3 text-[#71717A]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button */}
      <motion.a
        href={siteConfig.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/50 transition-shadow duration-300 relative group"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Chat on WhatsApp — opens in a new tab"
      >
        <MessageSquare className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        {/* Online indicator dot */}
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
        {/* Pulse ring — only on first appearance, 3-burst then stop */}
        {!showTooltip && (
          <span
            className="absolute inset-0 rounded-full bg-[#25D366]/40"
            style={{ animation: 'ping 1s cubic-bezier(0, 0, 0.2, 1) 3' }}
          />
        )}
      </motion.a>
    </div>
  );
}
