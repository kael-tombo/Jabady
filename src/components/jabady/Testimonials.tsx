'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';

const testimonials = [
  {
    quote: 'Jabady transformed our entire operation. What used to take our team 20 hours a week now runs automatically. The ROI was visible within the first month.',
    name: 'Sarah Mitchell',
    title: 'CEO, TechScale Solutions',
    industry: 'SaaS',
    rating: 5,
  },
  {
    quote: 'Their AI chatbot deployment reduced our support costs by 70% and actually improved customer satisfaction scores. The team understood our business before writing a single line of code.',
    name: 'David Chen',
    title: 'COO, MediCare Plus',
    industry: 'Healthcare',
    rating: 5,
  },
  {
    quote: 'We went from manual lead tracking in spreadsheets to a fully automated sales pipeline. Our conversion rate tripled and our sales team finally focuses on closing, not data entry.',
    name: 'Amara Johnson',
    title: 'VP Sales, PropertyHub',
    industry: 'Real Estate',
    rating: 5,
  },
  {
    quote: 'The automation systems Jabady built for our e-commerce operation handle everything from order processing to customer follow-ups. We scaled 4x without adding a single team member.',
    name: 'Michael Torres',
    title: 'Founder, ShopWave',
    industry: 'E-commerce',
    rating: 5,
  },
];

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
    }, 6000);
  }, []);

  useEffect(() => {
    startInterval();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startInterval]);

  // Pause on hover/focus, resume on leave/blur
  const handlePause = useCallback(() => { isPaused.current = true; }, []);
  const handleResume = useCallback(() => { isPaused.current = false; }, []);

  // Pause when tab is not visible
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

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]" style={{ background: "radial-gradient(circle, rgba(245,166,35,0.03) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            Trusted by Growing Businesses
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            Real results from real clients. Our partners see measurable impact within weeks, not months.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-4xl mx-auto"
            onMouseEnter={handlePause}
            onMouseLeave={handleResume}
            onFocus={handlePause}
            onBlur={handleResume}
          >
            <div className="relative p-8 lg:p-12 rounded-2xl bg-[#F8F6F1] border border-[#DDD8CE]">
              <Quote className="absolute top-6 left-8 w-10 h-10 text-[#F5A623]/10" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                    ))}
                  </div>

                  <blockquote className="text-xl lg:text-2xl font-medium text-[#0D3B2E] leading-relaxed mb-8">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </blockquote>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#1A2E26]">{testimonials[current].name}</p>
                      <p className="text-sm text-[#5C6B64]">{testimonials[current].title}</p>
                    </div>
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#F5A623]/10 text-[#F5A623]">
                      {testimonials[current].industry}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation dots */}
            <div className="flex items-center justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? 'w-8 h-2 bg-[#F5A623]'
                      : 'w-2 h-2 bg-[#DDD8CE] hover:bg-[#F5A623]/40'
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
