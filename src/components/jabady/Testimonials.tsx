'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { testimonials } from '@/data/content';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isPaused = useRef(false);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (!isPaused.current) {
        setCurrent((prev) => (prev + 1) % testimonials.length);
      }
    }, 7000); // Slightly slower — 7s per testimonial
  }, []);

  useEffect(() => {
    startInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startInterval]);

  const handlePause = useCallback(() => { isPaused.current = true; }, []);
  const handleResume = useCallback(() => { isPaused.current = false; }, []);

  useEffect(() => {
    const handleVisibility = () => {
      isPaused.current = document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const goTo = (index: number) => {
    setCurrent(index);
    startInterval();
  };

  const goPrev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const goNext = () => goTo((current + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-20 lg:py-28 bg-[#0D3B2E] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
            Trusted by Growing Businesses
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Real results from real clients. Our partners see measurable impact within weeks, not months.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div
            className="max-w-4xl mx-auto relative"
            onMouseEnter={handlePause}
            onMouseLeave={handleResume}
            onFocus={handlePause}
            onBlur={handleResume}
          >
            {/* Card */}
            <div className="relative p-8 lg:p-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] backdrop-blur-sm">
              <Quote className="absolute top-6 left-8 w-10 h-10 text-[#F5A623]/20" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6 mt-2">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-xl lg:text-2xl font-medium text-white leading-relaxed mb-8">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {/* Avatar with initials */}
                      <div className="w-12 h-12 rounded-full bg-[#F5A623]/15 flex items-center justify-center text-[#F5A623] font-bold text-sm">
                        {t.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{t.name}</p>
                        <p className="text-sm text-white/50">{t.title}</p>
                      </div>
                    </div>
                    {t.company && (
                      <span className="hidden sm:inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/20">
                        {t.company}
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrow controls */}
            <button
              onClick={goPrev}
              className="absolute top-1/2 -left-4 lg:-left-6 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#DDD8CE] shadow-lg flex items-center justify-center text-[#5C6B64] hover:text-[#F5A623] hover:border-[#F5A623]/30 transition-all z-10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goNext}
              className="absolute top-1/2 -right-4 lg:-right-6 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#DDD8CE] shadow-lg flex items-center justify-center text-[#5C6B64] hover:text-[#F5A623] hover:border-[#F5A623]/30 transition-all z-10"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-2 bg-[#F5A623]'
                      : 'w-2 h-2 bg-white/20 hover:bg-[#F5A623]/40'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
