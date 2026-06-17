'use client';

import { useEffect, useRef } from 'react';

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section ref={ref} className="section-reveal py-20 lg:py-28 bg-[#0B1F3B] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00B8FF]/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-4">
          Get Started
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
          Let&apos;s Build Your Intelligent Business System
        </h2>
        <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-2xl mx-auto">
          Book a free consultation and discover how AI and automation can transform your operations. No commitment, no pressure — just expert insight tailored to your business.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#00B8FF] text-[#0B1F3B] font-bold rounded-lg hover:bg-[#00B8FF]/90 transition-all shadow-lg shadow-[#00B8FF]/20 text-base"
          >
            Get Started
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-lg hover:border-white/40 hover:bg-white/5 transition-all text-base"
          >
            Book Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
