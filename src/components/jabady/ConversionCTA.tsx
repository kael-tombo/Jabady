'use client';

import { AnimatedSection } from './AnimatedSection';
import { ArrowRight, Sparkles, Shield, Clock, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface ConversionCTAProps {
  headline?: string;
  subtext?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: 'navy' | 'electric' | 'light';
}

export default function ConversionCTA({
  headline = 'Ready to Transform Your Business?',
  subtext = 'Book a free consultation and discover how AI, automation, and intelligent systems can reduce your costs by 40-70% and scale your operations.',
  primaryCta = { label: 'Book Free Consultation', href: '/book-consultation' },
  secondaryCta = { label: 'View Our Services', href: '/services' },
  variant = 'navy',
}: ConversionCTAProps) {
  const isNavy = variant === 'navy';
  const isElectric = variant === 'electric';

  return (
    <section className={`relative py-20 overflow-hidden ${
      isNavy ? 'bg-[#0D3B2E]' : isElectric ? 'bg-[#F5A623]' : 'bg-[#F8F6F1]'
    }`}>
      {/* Decorative radial gradients (replacing blur for perf) */}
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245, 166, 35, 0.12) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(13, 59, 46, 0.06) 0%, transparent 70%)' }}
      />

      {/* Decorative ring borders */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full border border-white/20" />
        <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full border border-white/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/10" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection variant="fadeUp">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6 backdrop-blur-sm">
            <Sparkles className={`w-4 h-4 ${isElectric ? 'text-white' : 'text-[#F5A623]'}`} />
            <span className={`text-xs font-semibold tracking-wide uppercase ${
              isNavy ? 'text-[#F5A623]' : isElectric ? 'text-white' : 'text-[#0D3B2E]'
            }`}>
              Start Your Transformation
            </span>
          </div>

          {/* Headline */}
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 ${
            isNavy || isElectric ? 'text-white' : 'text-[#0D3B2E]'
          }`}>
            {headline}
          </h2>

          {/* Subtext */}
          <p className={`text-lg leading-relaxed mb-10 max-w-2xl mx-auto ${
            isNavy || isElectric ? 'text-white/60' : 'text-[#5C6B64]'
          }`}>
            {subtext}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryCta.href}
              className={`btn-ripple group inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${
                isNavy || isElectric
                  ? 'bg-white text-[#0D3B2E] hover:bg-white/90 hover:shadow-white/20'
                  : 'bg-[#0D3B2E] text-white hover:bg-[#0D3B2E]/90 hover:shadow-[#0D3B2E]/20'
              }`}
            >
              {primaryCta.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-lg border transition-all duration-300 hover:-translate-y-0.5 ${
                  isNavy || isElectric
                    ? 'border-white/20 text-white hover:bg-white/10'
                    : 'border-[#0D3B2E]/20 text-[#0D3B2E] hover:bg-white'
                }`}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>

          {/* Trust indicators with icons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            {[
              { icon: Shield, text: 'Free 30-Min Consultation' },
              { icon: CheckCircle2, text: 'No Obligation' },
              { icon: Clock, text: 'Response Within 24 Hours' },
            ].map((item) => (
              <span
                key={item.text}
                className={`flex items-center gap-1.5 ${
                  isNavy || isElectric ? 'text-white/60' : 'text-[#5C6B64]/60'
                }`}
              >
                <item.icon className={`w-3.5 h-3.5 ${isNavy || isElectric ? 'text-[#F5A623]' : 'text-[#0D3B2E]'}`} />
                {item.text}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

