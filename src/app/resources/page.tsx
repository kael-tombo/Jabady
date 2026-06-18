'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Filter,
  Download,
  ExternalLink,
  BookOpen,
  Wrench,
  FileCode,
  FileBarChart,
  CheckSquare,
  Calculator,
  Brain,
  BarChart3,
  Shield,
  Presentation,
  Mail,
  Star,
  ArrowRight,
  X,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import PageHero from '@/components/jabady/PageHero';
import Breadcrumbs from '@/components/jabady/Breadcrumbs';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
  SectionLabel,
} from '@/components/jabady/AnimatedSection';
import { resources } from '@/data/content';

/* ------------------------------------------------------------------ */
/*  Icon Map                                                           */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, LucideIcon> = {
  CheckSquare,
  Calculator,
  Brain,
  BarChart3,
  FileCode,
  FileBarChart,
  Shield,
  Presentation,
};

/* ------------------------------------------------------------------ */
/*  Type badge colour map                                              */
/* ------------------------------------------------------------------ */

const typeColors: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  guide: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', dot: 'bg-blue-500' },
  tool: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  template: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', dot: 'bg-purple-500' },
  report: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  checklist: { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200', dot: 'bg-teal-500' },
};

const typeLabels: Record<string, string> = {
  guide: 'Guide',
  tool: 'Tool',
  template: 'Template',
  report: 'Report',
  checklist: 'Checklist',
};

/* ------------------------------------------------------------------ */
/*  Derive unique filter options                                       */
/* ------------------------------------------------------------------ */

const allTypes = Array.from(new Set(resources.map((r) => r.type)));
const allCategories = Array.from(new Set(resources.map((r) => r.category)));

/* ------------------------------------------------------------------ */
/*  Resource Card                                                      */
/* ------------------------------------------------------------------ */

function ResourceCard({ resource }: { resource: (typeof resources)[0] }) {
  const Icon = iconMap[resource.icon] || BookOpen;
  const colors = typeColors[resource.type] || typeColors.guide;

  return (
    <StaggerItem>
      <motion.div
        layout
        className="group relative bg-white rounded-2xl border border-[#DDD8CE] overflow-hidden card-hover gradient-border h-full flex flex-col"
      >
        {/* Top accent */}
        <div className="h-1 bg-gradient-to-r from-[#0D3B2E] to-[#F5A623]" />

        <div className="p-6 lg:p-7 flex flex-col flex-1">
          {/* Type badge + Icon */}
          <div className="flex items-start justify-between mb-5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
              {typeLabels[resource.type]}
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#F8F6F1] flex items-center justify-center group-hover:bg-[#F5A623]/10 transition-colors duration-300">
              <Icon className="w-5 h-5 text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300" />
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300 mb-3">
            {resource.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#5C6B64] leading-relaxed mb-5 flex-1">
            {resource.desc}
          </p>

          {/* Category tag */}
          <div className="mb-5">
            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-[#F8F6F1] text-[#0D3B2E] border border-[#DDD8CE]">
              {resource.category}
            </span>
          </div>

          {/* Download / Access button */}
          <Link
            href={resource.downloadUrl || '#'}
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-[#0D3B2E] text-white font-semibold text-sm hover:bg-[#0D3B2E]/90 transition-all duration-300 group/btn"
          >
            {resource.type === 'tool' ? (
              <>
                <ExternalLink className="w-4 h-4" />
                Access Tool
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download Free
              </>
            )}
            <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover/btn:opacity-100 group-hover/btn:ml-0 transition-all duration-300" />
          </Link>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

/* ------------------------------------------------------------------ */
/*  Featured Resource                                                  */
/* ------------------------------------------------------------------ */

function FeaturedResource() {
  const featured = resources.find((r) => r.id === 'digital-maturity-assessment');
  if (!featured) return null;
  const Icon = iconMap[featured.icon] || BarChart3;

  return (
    <AnimatedSection variant="fadeUp">
      <section className="py-20 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionLabel>Featured Resource</SectionLabel>

          <div className="mt-4 relative bg-[#0D3B2E] rounded-3xl overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 grid-pattern opacity-20" />
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5A623]/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#F5A623]/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

            <div className="relative p-8 lg:p-12 flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
              {/* Icon / visual */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center">
                  <Icon className="w-10 h-10 lg:w-12 lg:h-12 text-[#F5A623]" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Star className="w-3 h-3" />
                    Featured
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Interactive Tool
                  </span>
                </div>

                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  {featured.title}
                </h3>

                <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-6 max-w-2xl">
                  {featured.desc} This flagship assessment has been completed by over 200 businesses and delivers personalized recommendations across six critical dimensions of digital maturity — from data centralization and automation readiness to AI adoption and customer experience automation.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/book-consultation"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F5A623] text-white font-semibold rounded-xl hover:bg-[#F5A623]/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Take the Assessment
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold rounded-xl border border-white/20 text-white hover:bg-white/10 transition-all duration-300"
                  >
                    Learn About Our Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

/* ------------------------------------------------------------------ */
/*  Newsletter Signup                                                  */
/* ------------------------------------------------------------------ */

function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <AnimatedSection variant="fadeUp">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#F5A623]/10 mb-6">
              <Mail className="w-7 h-7 text-[#F5A623]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] mb-4">
              Stay Ahead of the Curve
            </h2>

            <p className="text-[#5C6B64] text-lg leading-relaxed mb-8">
              Subscribe to our newsletter and be the first to receive new guides, tools, templates, and industry reports. Join over 2,000 business leaders who rely on our insights to drive their digital transformation strategies. We publish fresh resources every month, and subscribers get early access before public release.
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200"
                >
                  <div className="flex items-center justify-center gap-2 text-emerald-700 font-semibold">
                    <Sparkles className="w-5 h-5" />
                    You&apos;re subscribed! Check your inbox for a welcome package.
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 px-4 py-3.5 rounded-xl border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all duration-300"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all duration-300 whitespace-nowrap"
                  >
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="text-xs text-[#9CA3AF] mt-4">
              No spam, ever. Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredResources = useMemo(() => {
    return resources.filter((r) => {
      const matchesSearch =
        !searchQuery ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = !activeType || r.type === activeType;
      const matchesCategory = !activeCategory || r.category === activeCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchQuery, activeType, activeCategory]);

  const hasFilters = activeType || activeCategory || searchQuery;

  const clearFilters = () => {
    setActiveType(null);
    setActiveCategory(null);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1" role="main">
        {/* Hero */}
        <PageHero
          label="Resources"
          title="Guides, Tools & **Templates**"
          subtitle="Free resources to accelerate your digital transformation — from readiness checklists and ROI calculators to automation templates and industry reports."
          description="Every resource is battle-tested with real clients. Download what you need, or reach out for personalized guidance on applying these frameworks to your unique business challenges."
          primaryCta={{ label: 'Browse Resources', href: '#resources-grid' }}
          secondaryCta={{ label: 'Book a Consultation', href: '/book-consultation' }}
        />

        {/* Breadcrumbs */}
        <div className="bg-[#F8F6F1] border-b border-[#DDD8CE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={[{ label: 'Resources', href: '/resources' }]} />
          </div>
        </div>

        {/* Filter Section */}
        <section id="resources-grid" className="py-12 bg-[#F8F6F1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection variant="fadeUp">
              {/* Search + Toggle */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search resources by title, description, or category..."
                    aria-label="Search resources"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all duration-300"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#0D3B2E] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-300 ${
                    showFilters
                      ? 'bg-[#0D3B2E] text-white border-[#0D3B2E]'
                      : 'bg-white text-[#0D3B2E] border-[#DDD8CE] hover:border-[#0D3B2E]/30'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  {(activeType || activeCategory) && (
                    <span className="w-5 h-5 rounded-full bg-[#F5A623] text-white text-xs flex items-center justify-center">
                      {(activeType ? 1 : 0) + (activeCategory ? 1 : 0)}
                    </span>
                  )}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Expanded Filters */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-[#DDD8CE] mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Type filter */}
                        <div>
                          <h4 className="text-sm font-semibold text-[#0D3B2E] mb-3">Resource Type</h4>
                          <div className="flex flex-wrap gap-2">
                            {allTypes.map((type) => {
                              const colors = typeColors[type];
                              const isActive = activeType === type;
                              return (
                                <button
                                  key={type}
                                  onClick={() => setActiveType(isActive ? null : type)}
                                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                                    isActive
                                      ? `${colors.bg} ${colors.text} ${colors.border}`
                                      : 'bg-[#F8F6F1] text-[#5C6B64] border-[#DDD8CE] hover:border-[#0D3B2E]/20'
                                  }`}
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? colors.dot : 'bg-[#9CA3AF]'}`} />
                                  {typeLabels[type]}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Category filter */}
                        <div>
                          <h4 className="text-sm font-semibold text-[#0D3B2E] mb-3">Category</h4>
                          <div className="flex flex-wrap gap-2">
                            {allCategories.map((cat) => {
                              const isActive = activeCategory === cat;
                              return (
                                <button
                                  key={cat}
                                  onClick={() => setActiveCategory(isActive ? null : cat)}
                                  className={`inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                                    isActive
                                      ? 'bg-[#0D3B2E] text-white border-[#0D3B2E]'
                                      : 'bg-[#F8F6F1] text-[#5C6B64] border-[#DDD8CE] hover:border-[#0D3B2E]/20'
                                  }`}
                                >
                                  {cat}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Clear filters */}
                      {hasFilters && (
                        <div className="mt-4 pt-4 border-t border-[#DDD8CE]">
                          <button
                            onClick={clearFilters}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5A623] hover:text-[#0D3B2E] transition-colors"
                          >
                            <X className="w-3.5 h-3.5" />
                            Clear all filters
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Results count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-[#5C6B64]">
                  Showing{' '}
                  <span className="font-semibold text-[#0D3B2E]">{filteredResources.length}</span>{' '}
                  of {resources.length} resources
                </p>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm font-semibold text-[#F5A623] hover:text-[#0D3B2E] transition-colors"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </AnimatedSection>

            {/* Resources Grid */}
            <AnimatePresence mode="wait">
              {filteredResources.length > 0 ? (
                <StaggerContainer
                  key="grid"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  staggerDelay={0.08}
                >
                  {filteredResources.map((resource) => (
                    <ResourceCard key={resource.id} resource={resource} />
                  ))}
                </StaggerContainer>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="text-center py-16"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#F8F6F1] mb-4">
                    <Search className="w-8 h-8 text-[#9CA3AF]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0D3B2E] mb-2">No resources found</h3>
                  <p className="text-[#5C6B64] mb-6">
                    Try adjusting your search or filter criteria to find what you&apos;re looking for.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all duration-300"
                  >
                    Clear all filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Featured Resource */}
        <FeaturedResource />

        {/* Newsletter Signup */}
        <NewsletterSignup />

        {/* Conversion CTA */}
        <ConversionCTA
          headline="Need Personalized Guidance?"
          subtext="Our experts can help you identify the right resources and create a tailored transformation roadmap for your business. Book a free consultation today."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'View Our Services', href: '/services' }}
          variant="navy"
        />
      </main>
      <Footer />
    </div>
  );
}
