'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Users, Bot, Share2, Database, Code2,
  ArrowRight, ChevronDown, ChevronUp, Filter, X,
  Clock, TrendingUp, Award, Zap, Target, BarChart3,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import {
  AnimatedSection, StaggerContainer, StaggerItem, SectionLabel,
} from '@/components/jabady/AnimatedSection';
import { caseStudies } from '@/data/content';

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  Building2, Users, Bot, Share2, Database, Code2,
};

// ─── Extract unique industries and tags ─────────────────────
const allIndustries = Array.from(new Set(caseStudies.map((cs) => cs.industry).filter(Boolean) as string[]));
const allTags = Array.from(new Set(caseStudies.flatMap((cs) => cs.tags)));

// ─── Case Study Card ───────────────────────────────────────
function CaseStudyCard({ study }: { study: typeof caseStudies[0] }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[study.icon] || Building2;

  return (
    <StaggerItem>
      <motion.div
        className="group bg-white rounded-2xl border border-[#DDD8CE] overflow-hidden card-hover gradient-border"
        layout
      >
        {/* Top accent */}
        <div className="h-1 bg-gradient-to-r from-[#0D3B2E] to-[#F5A623]" />

        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-[#F8F6F1] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F5A623]/10 transition-colors duration-300">
              <Icon className="w-6 h-6 text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <Link href={`/case-studies/${study.id}`} className="block">
                <h3 className="text-xl font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300 mb-1">
                  {study.title}
                </h3>
              </Link>
              <div className="flex flex-wrap items-center gap-3 text-sm text-[#5C6B64]">
                {study.industry && (
                  <span className="flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />
                    {study.industry}
                  </span>
                )}
                {study.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {study.duration}
                  </span>
                )}
                {study.clientType && (
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {study.clientType}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Metric Highlight */}
          <div className="mb-6 p-4 rounded-xl bg-[#0D3B2E] relative overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-20" />
            <div className="relative flex items-center gap-4">
              <div className="flex-shrink-0">
                <span className="text-3xl sm:text-4xl font-bold text-[#F5A623] stat-counter">
                  {study.metric}
                </span>
              </div>
              <div>
                <p className="text-white/80 font-medium text-sm">{study.metricLabel}</p>
                <p className="text-white/40 text-xs">Key Result</p>
              </div>
            </div>
          </div>

          {/* Challenge */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-[#0D3B2E] mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-red-500" />
              Challenge
            </h4>
            <p className="text-[#5C6B64] text-sm leading-relaxed line-clamp-3">{study.challenge}</p>
          </div>

          {/* Solution & Result (expandable) */}
          <AnimatePresence mode="wait">
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[#0D3B2E] mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#F5A623]" />
                    Solution
                  </h4>
                  <p className="text-[#5C6B64] text-sm leading-relaxed">{study.solution}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-[#0D3B2E] mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    Result
                  </h4>
                  <p className="text-[#5C6B64] text-sm leading-relaxed">{study.result}</p>
                </div>

                {/* Services used */}
                {study.services && study.services.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-[#0D3B2E] mb-2">Services Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {study.services.map((service) => (
                        <Link
                          key={service}
                          href={`/services#${service}`}
                          className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0D3B2E]/5 text-[#0D3B2E] hover:bg-[#F5A623]/10 hover:text-[#F5A623] transition-colors"
                        >
                          {service.replace(/-/g, ' ')}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#F8F6F1] text-[#0D3B2E] border border-[#DDD8CE]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setExpanded(!expanded)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C6B64] hover:text-[#0D3B2E] transition-colors"
            >
              {expanded ? (
                <>
                  Show Less
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Quick View
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
            <Link
              href={`/case-studies/${study.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5A623] hover:text-[#0D3B2E] transition-colors ml-auto group/link"
            >
              Read Full Story
              <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

// ─── Impact Summary Stats ───────────────────────────────────
function ImpactSummary() {
  const stats = useMemo(() => {
    const totalStudies = caseStudies.length;
    const industries = new Set(caseStudies.map((cs) => cs.industry).filter(Boolean)).size;
    const avgDuration = caseStudies.reduce((acc, cs) => {
      const weeks = parseInt(cs.duration || '0');
      return acc + (isNaN(weeks) ? 0 : weeks);
    }, 0) / caseStudies.filter((cs) => cs.duration).length;

    return [
      {
        icon: Award,
        value: totalStudies.toString(),
        label: 'Successful Projects',
        desc: 'Proven track record across industries',
      },
      {
        icon: Building2,
        value: industries.toString(),
        label: 'Industries Served',
        desc: 'From healthcare to finance to e-commerce',
      },
      {
        icon: Clock,
        value: `${Math.round(avgDuration)}`,
        label: 'Avg. Weeks to Deploy',
        desc: 'Rapid implementation with zero disruption',
      },
      {
        icon: TrendingUp,
        value: '95%',
        label: 'Client Retention',
        desc: 'Our clients stay because results speak',
      },
    ];
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-[#0D3B2E] relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <SectionLabel>Our Impact</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Proven Results Across Every Engagement
            </h2>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              Every project we deliver creates measurable, lasting impact. From reducing manual workloads
              by 65% to generating $30K in monthly recurring revenue at launch, our case studies demonstrate
              the breadth and depth of transformation we achieve for our clients. These aggregate metrics
              reflect our commitment to outcomes over outputs — every engagement is judged by the business
              value it creates, not just the technology we deploy.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <StaggerItem key={stat.label}>
                <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#F5A623]/30 transition-colors duration-300">
                  <div className="w-14 h-14 rounded-xl bg-[#F5A623]/10 flex items-center justify-center mx-auto mb-4">
                    <StatIcon className="w-7 h-7 text-[#F5A623]" />
                  </div>
                  <p className="text-4xl font-bold text-white mb-2 stat-counter">{stat.value}</p>
                  <p className="text-white/80 font-semibold mb-1">{stat.label}</p>
                  <p className="text-white/40 text-sm">{stat.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

// ─── Main Page ──────────────────────────────────────────────
export default function CaseStudiesPage() {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  // Filter logic
  const filteredStudies = useMemo(() => {
    return caseStudies.filter((cs) => {
      const matchesIndustry = !activeIndustry || cs.industry === activeIndustry;
      const matchesTag = !activeTag || cs.tags.includes(activeTag);
      return matchesIndustry && matchesTag;
    });
  }, [activeIndustry, activeTag]);

  const hasFilters = activeIndustry || activeTag;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Hero */}
      <PageHero
        label="Case Studies"
        title="Real Results. **Real Impact.**"
        subtitle="A proven track record of transforming businesses across industries with AI, automation, and intelligent systems — delivering measurable outcomes that compound over time."
        description="Every case study represents a real business challenge solved with precision engineering and strategic thinking. Explore the transformations we've delivered and envision what we can achieve together."
        primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
        secondaryCta={{ label: 'View Solutions', href: '/solutions' }}
      />

      {/* Breadcrumbs */}
      <div className="bg-[#F8F6F1] border-b border-[#DDD8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Breadcrumbs items={[{ label: 'Case Studies', href: '/case-studies' }]} />
        </div>
      </div>

      <main id="main-content" role="main" className="flex-1">

      {/* ─── Filter Bar ──────────────────────────────────── */}
      <section className="py-8 bg-[#F8F6F1] border-b border-[#DDD8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-4">
              <Filter className="w-5 h-5 text-[#0D3B2E]" />
              <h3 className="font-semibold text-[#0D3B2E]">Filter Case Studies</h3>
              {hasFilters && (
                <button
                  onClick={() => {
                    setActiveIndustry(null);
                    setActiveTag(null);
                  }}
                  className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0D3B2E] text-white hover:bg-[#0D3B2E]/90 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear Filters
                </button>
              )}
            </div>

            {/* Industry filter */}
            <div className="mb-3">
              <span className="text-xs font-semibold text-[#5C6B64] uppercase tracking-wide mb-2 block">
                Industry
              </span>
              <div className="flex flex-wrap gap-2">
                {allIndustries.map((industry) => (
                  <button
                    key={industry}
                    onClick={() => setActiveIndustry(activeIndustry === industry ? null : industry)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      activeIndustry === industry
                        ? 'bg-[#0D3B2E] text-white shadow-sm'
                        : 'bg-white text-[#0D3B2E] border border-[#DDD8CE] hover:border-[#F5A623]/40 hover:text-[#F5A623]'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            {/* Tag filter */}
            <div>
              <span className="text-xs font-semibold text-[#5C6B64] uppercase tracking-wide mb-2 block">
                Service / Technology
              </span>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                      activeTag === tag
                        ? 'bg-[#F5A623] text-white shadow-sm'
                        : 'bg-white text-[#5C6B64] border border-[#DDD8CE] hover:border-[#F5A623]/40 hover:text-[#F5A623]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Case Studies Grid ────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center justify-between mb-10">
              <div>
                <SectionLabel>Client Stories</SectionLabel>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E]">
                  {hasFilters ? 'Filtered Results' : 'All Case Studies'}
                </h2>
              </div>
              <span className="text-sm text-[#5C6B64] font-medium">
                {filteredStudies.length} {filteredStudies.length === 1 ? 'study' : 'studies'} found
              </span>
            </div>
          </AnimatedSection>

          <AnimatePresence mode="wait">
            {filteredStudies.length > 0 ? (
              <StaggerContainer key="results" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredStudies.map((study) => (
                  <CaseStudyCard key={study.id} study={study} />
                ))}
              </StaggerContainer>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-20"
              >
                <BarChart3 className="w-16 h-16 text-[#DDD8CE] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#0D3B2E] mb-2">No matching case studies</h3>
                <p className="text-[#5C6B64] mb-6">
                  Try adjusting your filters to find relevant case studies.
                </p>
                <button
                  onClick={() => {
                    setActiveIndustry(null);
                    setActiveTag(null);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all"
                >
                  <X className="w-4 h-4" />
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ─── Impact Summary ───────────────────────────────── */}
      <ImpactSummary />

      {/* ─── Conversion CTA ──────────────────────────────── */}
      <ConversionCTA
        headline="Ready to Write Your Success Story?"
        subtext="Join the growing list of businesses that transformed their operations with Jabady Consulting. Book a free consultation and discover how we can deliver measurable results for your organization."
        primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
        secondaryCta={{ label: 'Explore Solutions', href: '/solutions' }}
        variant="navy"
      />

      </main>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
