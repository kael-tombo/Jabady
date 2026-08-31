'use client';

import { useEffect, useRef } from 'react';

interface CalendlyEmbedProps {
  /** Calendly or Cal.com scheduling URL */
  url: string;
  /** Pre-fill name (consultation wizard step 1) */
  name?: string;
  email?: string;
  /** Custom answers — Cal.com supports this in the URL */
  notes?: string;
  height?: number;
}

/**
 * Embeds a Calendly/Cal.com scheduling widget.
 *
 * Configure by setting:
 *   NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/your-handle/30min
 * or
 *   NEXT_PUBLIC_CAL_COM_URL=https://cal.com/your-handle/30min
 *
 * Either URL works because both load via the Calendly widget API.
 * Cal.com also supports its own embed script but the Calendly widget
 * accepts Cal.com scheduling URLs transparently.
 */
export default function CalendlyEmbed({
  url,
  name,
  email,
  notes,
  height = 640,
}: CalendlyEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !url) return;

    // Clear any existing widget
    containerRef.current.innerHTML = '';

    // Build the pre-fill object
    const prefill: Record<string, unknown> = {};
    if (name) prefill.name = name;
    if (email) prefill.email = email;
    if (notes) prefill.customAnswers = { a1: notes };

    // Calendly widget API
    // @ts-expect-error Calendly attaches to window
    if (typeof window !== 'undefined' && window.Calendly) {
      // @ts-expect-error Calendly is loaded globally
      window.Calendly.initInlineWidget({
        url,
        parentElement: containerRef.current,
        prefill,
      });
    } else {
      // Fallback — load the script and then init
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.onload = () => {
        // @ts-expect-error Calendly attaches to window
        if (window.Calendly) {
          // @ts-expect-error Calendly is loaded globally
          window.Calendly.initInlineWidget({
            url,
            parentElement: containerRef.current,
            prefill,
          });
        }
      };
      document.body.appendChild(script);
    }
  }, [url, name, email, notes]);

  if (!url) {
    return (
      <div
        className="flex items-center justify-center bg-[#F8F6F1] rounded-2xl border border-[#DDD8CE] p-8 text-center"
        style={{ minHeight: height }}
      >
        <div className="max-w-md">
          <p className="text-sm text-[#5C6B64] mb-4">
            Schedule a consultation directly with our team. Set your scheduling URL in the
            <code className="mx-1 px-1.5 py-0.5 rounded bg-white border border-[#DDD8CE] text-xs">
              NEXT_PUBLIC_CALENDLY_URL
            </code>
            environment variable to enable embedded booking.
          </p>
          <a
            href="mailto:contact@jabady.com?subject=Consultation%20Request"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-colors"
          >
            Email us instead
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="calendly-inline-widget rounded-2xl overflow-hidden border border-[#DDD8CE] bg-white"
      style={{ minWidth: '320px', height: `${height}px` }}
      data-url={url}
    />
  );
}
