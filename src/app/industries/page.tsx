'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Search,
  Filter,
  ShoppingBag,
  Home,
  Heart,
  GraduationCap,
  DollarSign,
  Truck,
  Factory,
  Store,
  UtensilsCrossed,
  Globe,
  Cpu,
  Zap,
  Database,
  BarChart3,
  Bot,
  Layers,
  X,
  ChevronDown,
} from 'lucide-react';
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
import { industries } from '@/data/content';

// ─── Icon Map ──────────────────────────────────────────────
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingBag,
  Home,
  Heart,
  GraduationCap,
  DollarSign,
  Truck,
  Factory,
  Store,
  UtensilsCrossed,
  Globe,
};

// Pre-resolve icon components so they are stable references (avoids creating components during render)
const industriesWithIcons = industries.map((ind) => ({
  ...ind,
  IconComponent: iconMap[ind.icon] || ShoppingBag,
}));

// ─── Industry Category Definitions ─────────────────────────
type IndustryCategory = 'all' | 'commerce' | 'professional' | 'infrastructure' | 'social';

const categories: { id: IndustryCategory; label: string }[] = [
  { id: 'all', label: 'All Industries' },
  { id: 'commerce', label: 'Commerce & Retail' },
  { id: 'professional', label: 'Professional Services' },
  { id: 'infrastructure', label: 'Infrastructure & Operations' },
  { id: 'social', label: 'Social Impact' },
];

const industryCategoryMap: Record<string, IndustryCategory> = {
  ecommerce: 'commerce',
  retail: 'commerce',
  'real-estate': 'professional',
  finance: 'professional',
  healthcare: 'professional',
  education: 'professional',
  logistics: 'infrastructure',
  manufacturing: 'infrastructure',
  hospitality: 'commerce',
  ngo: 'social',
};

// ─── Cross-Industry Capabilities Data ──────────────────────
const crossIndustryCapabilities = [
  {
    icon: Cpu,
    title: 'AI & Machine Learning',
    desc: 'Predictive models, intelligent automation, and generative AI applied across every sector to drive smarter decisions and autonomous operations.',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    desc: 'End-to-end process automation that eliminates manual bottlenecks, reduces errors, and accelerates throughput from lead to cash, order to delivery.',
  },
  {
    icon: Database,
    title: 'Data Engineering & Analytics',
    desc: 'Unified data platforms, real-time ETL pipelines, and executive dashboards that turn scattered data into strategic intelligence.',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    desc: 'Real-time reporting, KPI tracking, and predictive analytics that give leaders the visibility to act with confidence and speed.',
  },
  {
    icon: Bot,
    title: 'AI Customer Engagement',
    desc: 'Multi-channel AI chatbots, lead qualification engines, and personalized communication systems that convert and retain at scale.',
  },
  {
    icon: Layers,
    title: 'Digital Transformation',
    desc: 'Legacy modernization, cloud migration, and system integration that builds a scalable, future-ready operational foundation.',
  },
];

// ─── Industry Card Component ───────────────────────────────
function IndustryCard({
  industry,
  onClick,
}: {
  industry: (typeof industriesWithIcons)[number];
  onClick: () => void;
}) {
  const { IconComponent: Icon } = industry;

  return (
    <motion.button
      onClick={onClick}
      className="group relative flex flex-col items-start text-left p-6 rounded-2xl border border-[#E4E4E7] bg-white card-hover gradient-border w-full"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-12 h-12 rounded-xl bg-[#FAFAFA] flex items-center justify-center mb-4 group-hover:bg-[#0A0A0F] transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#06B6D4]/10">
        <Icon className="w-5 h-5 text-[#0A0A0F]/60 group-hover:text-[#06B6D4] transition-colors duration-300" />
      </div>
      <h3 className="font-semibold text-[#18181B] mb-1.5 group-hover:text-[#0A0A0F] transition-colors">
        {industry.label}
      </h3>
      <p className="text-sm text-[#71717A] leading-relaxed mb-4 line-clamp-2">
        {industry.desc}
      </p>
      {industry.stats && industry.stats.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {industry.stats.slice(0, 2).map((stat) => (
            <span
              key={stat.label}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#06B6D4]/5 rounded-md text-xs font-medium text-[#0A0A0F]"
            >
              <span className="text-[#06B6D4] font-bold">{stat.value}</span>
              {stat.label}
            </span>
          ))}
        </div>
      )}
      <ArrowRight className="w-4 h-4 text-[#06B6D4] absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.button>
  );
}

// ─── Industry Detail Modal/Expanded View ───────────────────
function IndustryDetailPanel({
  industry,
  onClose,
}: {
  industry: (typeof industriesWithIcons)[number];
  onClose: () => void;
}) {
  const { IconComponent: Icon } = industry;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0F]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-[#E4E4E7] px-6 sm:px-8 py-5 flex items-start justify-between gap-4 rounded-t-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0A0A0F] flex items-center justify-center shadow-lg shadow-[#06B6D4]/10">
              <Icon className="w-5 h-5 text-[#06B6D4]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#0A0A0F]">
                {industry.label}
              </h3>
              <p className="text-sm text-[#71717A] mt-0.5">{industry.desc}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-[#FAFAFA] flex items-center justify-center hover:bg-[#E4E4E7] transition-colors flex-shrink-0"
            aria-label="Close detail panel"
          >
            <X className="w-4 h-4 text-[#71717A]" />
          </button>
        </div>

        {/* Stats Badges */}
        {industry.stats && industry.stats.length > 0 && (
          <div className="px-6 sm:px-8 pt-6">
            <div className="flex flex-wrap gap-3">
              {industry.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#FAFAFA] rounded-xl"
                >
                  <span className="text-lg font-bold text-[#06B6D4]">
                    {stat.value}
                  </span>
                  <span className="text-sm text-[#71717A]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Challenges & Solutions Grid */}
        <div className="px-6 sm:px-8 py-6 grid md:grid-cols-2 gap-6">
          {/* Challenges */}
          {industry.challenges && industry.challenges.length > 0 && (
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0A0A0F] mb-4">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Key Challenges
              </h4>
              <ul className="space-y-3">
                {industry.challenges.map((challenge, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-2.5 text-sm text-[#71717A]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                    {challenge}
                  </motion.li>
                ))}
              </ul>
            </div>
          )}

          {/* Solutions */}
          {industry.solutions && industry.solutions.length > 0 && (
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0A0A0F] mb-4">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                Our Solutions
              </h4>
              <ul className="space-y-3">
                {industry.solutions.map((solution, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-2.5 text-sm text-[#71717A]"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    {solution}
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="px-6 sm:px-8 pb-8">
          <Link
            href="/book-consultation"
            className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0A0A0F] text-white font-semibold rounded-lg hover:bg-[#0A0A0F]/90 transition-all duration-300 shadow-sm hover:shadow-md w-full sm:w-auto"
          >
            Get Started — {industry.label}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Page Component ───────────────────────────────────
export default function IndustriesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<IndustryCategory>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<(typeof industriesWithIcons)[number] | null>(null);
  const [showAllFilters, setShowAllFilters] = useState(false);

  // Filter industries
  const filteredIndustries = useMemo(() => {
    return industriesWithIcons.filter((ind) => {
      const matchesSearch =
        searchQuery === '' ||
        ind.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ind.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (ind.challenges?.some((c) =>
          c.toLowerCase().includes(searchQuery.toLowerCase())
        ) ??
          false);

      const matchesCategory =
        activeCategory === 'all' ||
        industryCategoryMap[ind.id] === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main id="main-content" className="flex-1">
        {/* ─── Hero ─────────────────────────────────────────── */}
        <PageHero
          label="Industries"
          title="Deep Expertise. **Tailored Solutions.**"
          subtitle="We don't offer one-size-fits-all. Every industry has unique challenges, regulations, and growth dynamics — and we build systems that understand them from the inside out."
          description="From e-commerce cart recovery to healthcare compliance automation, our industry-specific transformations deliver measurable impact where it matters most."
          primaryCta={{ label: 'Find Your Industry', href: '#solution-finder' }}
          secondaryCta={{ label: 'Book a Consultation', href: '/book-consultation' }}
          variant="light"
        />

        {/* ─── Breadcrumbs ──────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Industries', href: '/industries' }]} />
        </div>

        {/* ─── Industry Solution Finder ─────────────────────── */}
        <section id="solution-finder" className="py-16 lg:py-24 bg-[#FAFAFA] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#06B6D4]/[0.02] rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#0A0A0F]/[0.02] rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mx-auto text-center mb-12">
              <SectionLabel>Solution Finder</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-6">
                Find Your Industry
              </h2>
              <p className="text-lg text-[#71717A] leading-relaxed">
                Search or filter to discover how we transform operations in your specific sector — with real challenges, real solutions, and real results.
              </p>
            </AnimatedSection>

            {/* Search & Filter Controls */}
            <AnimatedSection variant="fadeUp" delay={0.1} className="mb-10">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                {/* Search Input */}
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717A]" />
                  <input
                    type="text"
                    placeholder="Search industries, challenges..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-[#E4E4E7] rounded-xl text-sm text-[#0A0A0F] placeholder:text-[#71717A]/60 focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/30 focus:border-[#06B6D4]/50 transition-all"
                    aria-label="Search industries"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#0A0A0F] transition-colors"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Category Filter Dropdown (mobile) */}
                <div className="sm:hidden w-full">
                  <button
                    onClick={() => setShowAllFilters(!showAllFilters)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white border border-[#E4E4E7] rounded-xl text-sm text-[#0A0A0F] font-medium hover:bg-[#FAFAFA] transition-colors"
                  >
                    <Filter className="w-4 h-4" />
                    {categories.find((c) => c.id === activeCategory)?.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${showAllFilters ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {showAllFilters && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden mt-2"
                      >
                        <div className="bg-white border border-[#E4E4E7] rounded-xl p-2 space-y-1">
                          {categories.map((cat) => (
                            <button
                              key={cat.id}
                              onClick={() => {
                                setActiveCategory(cat.id);
                                setShowAllFilters(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                activeCategory === cat.id
                                  ? 'bg-[#0A0A0F] text-white'
                                  : 'text-[#71717A] hover:bg-[#FAFAFA]'
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Category Pills (desktop) */}
              <div className="hidden sm:flex items-center justify-center gap-2 mt-6">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      activeCategory === cat.id
                        ? 'bg-[#0A0A0F] text-white shadow-md shadow-[#0A0A0F]/10'
                        : 'bg-white text-[#71717A] border border-[#E4E4E7] hover:border-[#06B6D4]/30 hover:text-[#0A0A0F]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </AnimatedSection>

            {/* Industry Cards Grid */}
            <AnimatePresence mode="wait">
              {filteredIndustries.length > 0 ? (
                <StaggerContainer
                  key={`${activeCategory}-${searchQuery}`}
                  className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                  staggerDelay={0.06}
                >
                  {filteredIndustries.map((industry) => (
                    <StaggerItem key={industry.id}>
                      <IndustryCard
                        industry={industry}
                        onClick={() => setSelectedIndustry(industry)}
                      />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-16"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white border border-[#E4E4E7] flex items-center justify-center mx-auto mb-4">
                    <Search className="w-6 h-6 text-[#71717A]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A0A0F] mb-2">
                    No industries found
                  </h3>
                  <p className="text-sm text-[#71717A] mb-4">
                    Try adjusting your search or filter criteria
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#06B6D4] hover:text-[#0A0A0F] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    Clear filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results count */}
            {filteredIndustries.length > 0 && (
              <p className="text-center text-sm text-[#71717A] mt-8">
                Showing {filteredIndustries.length} of {industries.length} industries
              </p>
            )}
          </div>
        </section>

        {/* ─── Industry Detail Sections (anchored for mega menu) ── */}
        <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
              <SectionLabel>By Industry</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-6">
                Deep-Dive Into Your Sector
              </h2>
              <p className="text-lg text-[#71717A] leading-relaxed">
                Each industry has its own language, regulations, and operational DNA. We don&apos;t just understand it — we engineer solutions that fit seamlessly.
              </p>
            </AnimatedSection>

            <div className="space-y-6">
              {industriesWithIcons.map((industry, idx) => {
                const { IconComponent: Icon } = industry;
                const isEven = idx % 2 === 0;

                return (
                  <AnimatedSection
                    key={industry.id}
                    variant={isEven ? 'fadeLeft' : 'fadeRight'}
                    delay={0.1}
                  >
                    <div
                      id={industry.id}
                      className="scroll-mt-24 group relative rounded-2xl border border-[#E4E4E7] bg-white overflow-hidden hover:border-[#06B6D4]/20 transition-all duration-500"
                    >
                      {/* Accent line */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0A0A0F] to-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="p-6 sm:p-8 lg:p-10">
                        <div className="grid lg:grid-cols-3 gap-8">
                          {/* Left column: Icon, Label, Desc, Stats */}
                          <div className="lg:col-span-1">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-11 h-11 rounded-xl bg-[#0A0A0F] flex items-center justify-center shadow-md shadow-[#06B6D4]/10">
                                <Icon className="w-5 h-5 text-[#06B6D4]" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-[#0A0A0F]">
                                  {industry.label}
                                </h3>
                              </div>
                            </div>

                            <p className="text-sm text-[#71717A] leading-relaxed mb-5">
                              {industry.desc}
                            </p>

                            {/* Stats */}
                            {industry.stats && industry.stats.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-5">
                                {industry.stats.map((stat) => (
                                  <span
                                    key={stat.label}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#06B6D4]/5 border border-[#06B6D4]/10 rounded-lg text-xs font-medium"
                                  >
                                    <span className="text-[#06B6D4] font-bold text-sm">
                                      {stat.value}
                                    </span>
                                    <span className="text-[#71717A]">
                                      {stat.label}
                                    </span>
                                  </span>
                                ))}
                              </div>
                            )}

                            <Link
                              href="/book-consultation"
                              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#0A0A0F] text-white text-sm font-semibold rounded-lg hover:bg-[#0A0A0F]/90 transition-all duration-300 shadow-sm hover:shadow-md"
                            >
                              Get Started
                              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>

                          {/* Right column: Challenges & Solutions */}
                          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
                            {/* Challenges */}
                            {industry.challenges && industry.challenges.length > 0 && (
                              <div className="bg-amber-50/40 rounded-xl p-5 border border-amber-100/50">
                                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 mb-4">
                                  <AlertTriangle className="w-3.5 h-3.5" />
                                  Challenges
                                </h4>
                                <ul className="space-y-2.5">
                                  {industry.challenges.map((challenge, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-sm text-[#71717A]"
                                    >
                                      <span className="w-1 h-1 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                                      {challenge}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Solutions */}
                            {industry.solutions && industry.solutions.length > 0 && (
                              <div className="bg-emerald-50/40 rounded-xl p-5 border border-emerald-100/50">
                                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-4">
                                  <CheckCircle className="w-3.5 h-3.5" />
                                  Solutions
                                </h4>
                                <ul className="space-y-2.5">
                                  {industry.solutions.map((solution, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-sm text-[#71717A]"
                                    >
                                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                                      {solution}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── Cross-Industry Capabilities ──────────────────── */}
        <section className="py-16 lg:py-24 bg-[#0A0A0F] relative overflow-hidden noise-overlay">
          <div className="absolute inset-0 grid-pattern opacity-50" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#06B6D4]/[0.03] rounded-full blur-[150px] translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#06B6D4]/[0.02] rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
              <SectionLabel>Cross-Industry</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
                Capabilities That Scale Across Every Sector
              </h2>
              <p className="text-lg text-white/50 leading-relaxed">
                While each industry has unique needs, these core capabilities form the foundation of every transformation we deliver — adapted and optimized for your specific context.
              </p>
            </AnimatedSection>

            <StaggerContainer
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
              staggerDelay={0.08}
            >
              {crossIndustryCapabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <StaggerItem key={cap.title}>
                    <div className="group relative flex flex-col p-6 rounded-2xl border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 h-full">
                      <div className="w-11 h-11 rounded-xl bg-[#06B6D4]/10 flex items-center justify-center mb-4 group-hover:bg-[#06B6D4]/20 transition-colors duration-300">
                        <Icon className="w-5 h-5 text-[#06B6D4]" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-white/40 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Bottom CTA */}
            <AnimatedSection className="text-center mt-14">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[#06B6D4] text-white font-semibold rounded-lg hover:bg-[#06B6D4]/90 transition-all duration-300 shadow-lg shadow-[#06B6D4]/20 hover:shadow-xl hover:shadow-[#06B6D4]/30"
              >
                Explore All Services
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>
        </section>

        {/* ─── Conversion CTA ───────────────────────────────── */}
        <ConversionCTA
          headline="Ready to Transform Your Industry?"
          subtext="Whether you're in e-commerce or healthcare, finance or logistics — we've built the systems, solved the challenges, and delivered the results. Let's do the same for you."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'View Case Studies', href: '/case-studies' }}
          variant="dark"
        />
      </main>

      <Footer />

      {/* ─── Industry Detail Modal ──────────────────────────── */}
      <AnimatePresence>
        {selectedIndustry && (
          <IndustryDetailPanel
            industry={selectedIndustry}
            onClose={() => setSelectedIndustry(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
