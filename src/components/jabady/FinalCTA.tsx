'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';

export default function FinalCTA() {
  return (
    <section className="py-20 lg:py-28 bg-[#0D3B2E] relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-pattern-dense opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]" style={{ background: "radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D3B2E] via-transparent to-[#0D3B2E]" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#F5A623]/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              repeat: Infinity,
              duration: 4 + i,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5A623]/10 border border-[#F5A623]/20 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
            <span className="text-xs font-semibold text-[#F5A623] tracking-wider uppercase">Get Started</span>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-bold text-white tracking-tight mb-6 leading-tight">
            Let&apos;s Build Your Intelligent Business System
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
            Book a free consultation and discover how AI and automation can transform your operations. No commitment, no pressure — just expert insight tailored to your business.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/book-consultation"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#F5A623] text-[#0D3B2E] font-bold rounded-xl hover:bg-[#F5A623]/90 transition-all duration-300 shadow-xl shadow-[#F5A623]/20 hover:shadow-[#F5A623]/30 text-base hover:-translate-y-0.5"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/15 text-white font-semibold rounded-xl hover:border-white/30 hover:bg-white/5 transition-all duration-300 text-base"
            >
              Book Consultation
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
