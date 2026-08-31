'use client';

import { AnimatedSection } from './AnimatedSection';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface PageHeroProps {
  label: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: 'light' | 'dark';
}

export default function PageHero({
  label,
  title,
  titleHighlight,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  variant = 'dark',
}: PageHeroProps) {
  const isDark = variant === 'dark';

  // Backwards-compat for legacy `**highlight**` parsing
  let displayTitle = title;
  let displayHighlight = titleHighlight;
  if (!titleHighlight && title.includes('**')) {
    const parts = title.split('**');
    if (parts.length >= 3) {
      displayTitle = parts.filter((_, i) => i % 2 === 0).join(' ').replace(/\s+/g, ' ').trim();
      displayHighlight = parts.filter((_, i) => i % 2 === 1).join(' ');
    }
  }

  return (
    <section
      className={`relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden ${
        isDark ? 'bg-[#0D3B2E] text-white' : 'bg-[#F8F6F1] text-[#1A2E26]'
      }`}
    >
      {/* Background */}
      {isDark && <div className="absolute inset-0 grid-pattern opacity-40" />}

      {/* Radial gradient accents */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 60%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.05) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 60%)'
            : 'radial-gradient(circle, rgba(139, 92, 246, 0.04) 0%, transparent 60%)',
        }}
      />

      {/* Top gradient line */}
      {isDark && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl">
            {/* Label */}
            <span className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-cyan-400" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-cyan-400">
                {label}
              </span>
            </span>

            {/* Title */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-6 ${
                isDark ? 'text-white' : 'text-[#1A2E26]'
              }`}
            >
              {displayTitle}
              {displayHighlight && (
                <>
                  {' '}
                  <span className="text-gradient-cyan-violet">{displayHighlight}</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p
              className={`text-lg lg:text-xl leading-relaxed mb-4 ${
                isDark ? 'text-zinc-400' : 'text-[#5C6B64]'
              }`}
            >
              {subtitle}
            </p>

            {/* Description */}
            {description && (
              <p
                className={`text-base leading-relaxed mb-8 max-w-2xl ${
                  isDark ? 'text-zinc-500' : 'text-[#5C6B64]/80'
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
                    className="btn-ripple group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold rounded-lg hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
                  >
                    {primaryCta.label}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold rounded-lg border transition-all duration-300 ${
                      isDark
                        ? 'border-white/10 text-white hover:bg-white/5 hover:border-cyan-500/30'
                        : 'border-[#1A2E26]/10 text-[#1A2E26] hover:bg-white'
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
