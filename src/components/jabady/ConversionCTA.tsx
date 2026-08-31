'use client';

import { AnimatedSection } from './AnimatedSection';
import { ArrowRight, Sparkles, Shield, Clock, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface ConversionCTAProps {
  headline?: string;
  subtext?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: 'dark' | 'gradient' | 'light';
}

export default function ConversionCTA({
  headline = 'Ready to Transform Your Business?',
  subtext = 'Book a free consultation and discover how AI, automation, and intelligent systems can reduce your costs by 40-70% and scale your operations.',
  primaryCta = { label: 'Book Free Consultation', href: '/book-consultation' },
  secondaryCta = { label: 'View Our Services', href: '/services' },
  variant = 'dark',
}: ConversionCTAProps) {
  const isDark = variant === 'dark';
  const isGradient = variant === 'gradient';

  return (
    <section
      className={`relative py-24 overflow-hidden ${
        isDark
          ? 'bg-[#0D3B2E] text-white'
          : isGradient
          ? 'bg-gradient-to-br from-[#0D3B2E] via-[#1a5240] to-[#0D3B2E] text-white'
          : 'bg-[#F8F6F1] text-[#1A2E26]'
      }`}
    >
      {/* Background effects */}
      {isDark || isGradient ? (
        <>
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 60%)' }}
          />
          <div
            className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 60%)' }}
          />
        </>
      ) : (
        <>
          <div
            className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.06) 0%, transparent 60%)' }}
          />
        </>
      )}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection variant="fadeUp">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 backdrop-blur-sm ${
              isDark || isGradient
                ? 'bg-white/5 border border-cyan-500/20'
                : 'bg-[#1A2E26]/5 border border-cyan-500/15'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${isDark || isGradient ? 'text-cyan-400' : 'text-cyan-600'}`} />
            <span
              className={`text-xs font-semibold tracking-wide uppercase ${
                isDark || isGradient ? 'text-cyan-300' : 'text-cyan-700'
              }`}
            >
              Start Your Transformation
            </span>
          </div>

          {/* Headline */}
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 ${
              isDark || isGradient ? 'text-white' : 'text-[#1A2E26]'
            }`}
          >
            {headline}
          </h2>

          {/* Subtext */}
          <p
            className={`text-lg leading-relaxed mb-10 max-w-2xl mx-auto ${
              isDark || isGradient ? 'text-zinc-400' : 'text-[#5C6B64]'
            }`}
          >
            {subtext}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryCta.href}
              className="btn-ripple group inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-white hover:from-cyan-400 hover:to-violet-500 shadow-cyan-500/25 hover:shadow-cyan-500/40"
            >
              {primaryCta.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-lg border transition-all duration-300 hover:-translate-y-0.5 ${
                  isDark || isGradient
                    ? 'border-white/10 text-white hover:bg-white/5 hover:border-cyan-500/30'
                    : 'border-[#1A2E26]/10 text-[#1A2E26] hover:bg-white'
                }`}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>

          {/* Trust indicators with icons */}
          <div
            className={`mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm ${
              isDark || isGradient ? 'text-zinc-500' : 'text-[#5C6B64]'
            }`}
          >
            {[
              { icon: Shield, text: 'Free 30-Min Consultation' },
              { icon: CheckCircle2, text: 'No Obligation' },
              { icon: Clock, text: 'Response Within 24 Hours' },
            ].map((item) => (
              <span key={item.text} className="flex items-center gap-1.5">
                <item.icon
                  className={`w-3.5 h-3.5 ${isDark || isGradient ? 'text-cyan-400' : 'text-cyan-600'}`}
                />
                {item.text}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
