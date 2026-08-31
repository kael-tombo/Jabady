'use client';

import { AnimatedSection } from './AnimatedSection';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface PageHeroProps {
  label: string;
  /** Main title text (plain string, no markup) */
  title: string;
  /** Optional highlighted word/phrase shown in brand gradient */
  titleHighlight?: string;
  subtitle: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?: 'light' | 'dark';
}

/**
 * PageHero — section header for sub-pages.
 *
 * Replaces the previous `**highlight**` string parsing (which broke if copy
 * contained literal asterisks) with explicit `title` + `titleHighlight` props.
 *
 * Backwards-compatible: if old-style title with `**` is passed, it falls back
 * to safe parsing.
 */
export default function PageHero({
  label,
  title,
  titleHighlight,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  variant = 'light',
}: PageHeroProps) {
  const isDark = variant === 'dark';

  // Backwards-compat: if `titleHighlight` is not provided but title contains
  // `**...**`, extract the highlighted segment. This is the only safe way to
  // parse the legacy format.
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
      className={`relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden ${
        isDark ? 'bg-[#0A0A0F]' : 'bg-white'
      }`}
    >
      {/* Background grid pattern */}
      <div className={`absolute inset-0 ${isDark ? 'grid-pattern' : 'grid-pattern opacity-30'}`} />

      {/* Gradient accents — using radial gradients instead of blur for perf */}
      <div
        className="absolute top-0 right-0 w-96 h-96 -translate-y-1/2 translate-x-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245, 166, 35, 0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 translate-y-1/2 -translate-x-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245, 166, 35, 0.05) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="max-w-3xl">
            {/* Label */}
            <span className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-[#06B6D4]" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#06B6D4]">
                {label}
              </span>
            </span>

            {/* Title */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6 ${
                isDark ? 'text-white' : 'text-[#0A0A0F]'
              }`}
            >
              {displayTitle}
              {displayHighlight && (
                <>
                  {' '}
                  <span className="text-gradient-navy-electric">{displayHighlight}</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p
              className={`text-lg lg:text-xl leading-relaxed mb-4 ${
                isDark ? 'text-white/60' : 'text-[#71717A]'
              }`}
            >
              {subtitle}
            </p>

            {/* Description */}
            {description && (
              <p
                className={`text-base leading-relaxed mb-8 max-w-2xl ${
                  isDark ? 'text-white/60' : 'text-[#71717A]/80'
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
                    className="group btn-ripple inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0A0A0F] text-white font-semibold rounded-lg hover:bg-[#0A0A0F]/90 transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-[#0A0A0F]/10"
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
                        : 'border-[#0A0A0F]/20 text-[#0A0A0F] hover:bg-[#FAFAFA]'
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
