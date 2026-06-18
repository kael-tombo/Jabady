'use client';

import { AnimatedSection } from './AnimatedSection';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface PageHeroProps {
  label: string;
  title: string;
  subtitle: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: 'light' | 'dark';
}

export default function PageHero({
  label,
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  variant = 'light',
}: PageHeroProps) {
  const isDark = variant === 'dark';

  return (
    <section
      className={`relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden ${
        isDark ? 'bg-[#0D3B2E]' : 'bg-white'
      }`}
    >
      {/* Background grid pattern */}
      <div className={`absolute inset-0 ${isDark ? 'grid-pattern' : 'grid-pattern opacity-30'}`} />

      {/* Gradient accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F5A623]/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl">
            {/* Label */}
            <span className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-[#F5A623]" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F5A623]">
                {label}
              </span>
            </span>

            {/* Title */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6 ${
                isDark ? 'text-white' : 'text-[#0D3B2E]'
              }`}
            >
              {title.split('**').map((part, i) =>
                i % 2 === 1 ? (
                  <span key={i} className="text-gradient"> {part}</span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </h1>

            {/* Subtitle */}
            <p
              className={`text-lg lg:text-xl leading-relaxed mb-4 ${
                isDark ? 'text-white/60' : 'text-[#5C6B64]'
              }`}
            >
              {subtitle}
            </p>

            {/* Description */}
            {description && (
              <p
                className={`text-base leading-relaxed mb-8 max-w-2xl ${
                  isDark ? 'text-white/60' : 'text-[#5C6B64]/80'
                }`}
              >
                {description}
              </p>
            )}

            {/* CTAs */}
            {(primaryCta || secondaryCta) && (
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold rounded-lg border transition-all duration-300 ${
                      isDark
                        ? 'border-white/20 text-white hover:bg-white/10'
                        : 'border-[#0D3B2E]/20 text-[#0D3B2E] hover:bg-[#F8F6F1]'
                    }`}
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
