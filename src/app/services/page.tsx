'use client';

import { useState, useMemo } from 'react';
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
import { serviceCategories, processSteps } from '@/data/content';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Brain,
  Sparkles,
  TrendingUp,
  Database,
  BarChart3,
  Code2,
  Workflow,
  Share2,
  Cloud,
  Rocket,
  Layers,
  Search,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  MessageSquare,
  Bot,
  Cpu,
  MessagesSquare,
  Zap,
  GitBranch,
  Network,
  BrainCircuit,
  BookOpen,
  PenTool,
  FileText,
  LineChart,
  Users,
  Star,
  Shield,
  Eye,
  ArrowLeftRight,
  GitMerge,
  Warehouse,
  Droplets,
  Activity,
  ShieldCheck,
  Monitor,
  Target,
  Crown,
  Settings,
  DollarSign,
  Globe,
  Smartphone,
  CloudCog,
  Building2,
  LayoutGrid,
  RefreshCw,
  Cog,
  MonitorSmartphone,
  Facebook,
  Instagram,
  MessageCircle,
  Linkedin,
  UserPlus,
  Funnel,
  Link as LinkIcon,
  CloudRain,
  Box,
  Container,
  Map,
  Award,
  Wrench,
  ShoppingBag,
  Home,
  Heart,
  GraduationCap,
  Truck,
  CheckCircle2,
  Lightbulb,
  CircuitBoard,
  Puzzle,
  Timer,
  Server,
  ScanLine,
  SlidersHorizontal,
  HeartPulse,
  Gauge,
  Mic,
  Scale,
  Volume2,
  Tag,
  AlertTriangle,
  FileCheck,
  type LucideIcon,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Icon lookup — maps string names from data to lucide components
// ---------------------------------------------------------------------------
const iconLookup: Record<string, LucideIcon> = {
  Brain,
  Sparkles,
  TrendingUp,
  Database,
  BarChart3,
  Code2,
  Workflow,
  Share2,
  Cloud,
  Rocket,
  Layers,
  Search,
  MessageSquare,
  Bot,
  Cpu,
  MessagesSquare,
  Zap,
  GitBranch,
  Network,
  BrainCircuit,
  BookOpen,
  PenTool,
  FileText,
  LineChart,
  Users,
  Star,
  Shield,
  Eye,
  ArrowLeftRight,
  GitMerge,
  Warehouse,
  Droplets,
  Activity,
  ShieldCheck,
  Monitor,
  Target,
  Crown,
  Settings,
  DollarSign,
  Globe,
  Smartphone,
  CloudCog,
  Building2,
  LayoutGrid,
  RefreshCw,
  Cog,
  MonitorSmartphone,
  Facebook,
  Instagram,
  MessageCircle,
  Linkedin,
  UserPlus,
  Funnel,
  Link: LinkIcon,
  CloudRain,
  Box,
  Container,
  Map,
  Award,
  Wrench,
  ShoppingBag,
  Home,
  Heart,
  GraduationCap,
  Truck,
  CheckCircle2,
  Lightbulb,
  CircuitBoard,
  Puzzle,
  Timer,
  Server,
  ScanLine,
  SlidersHorizontal,
  HeartPulse,
  Gauge,
  Mic,
  Scale,
  Volume2,
  Tag,
  AlertTriangle,
  FileCheck,
};

function getIcon(name: string): LucideIcon {
  return iconLookup[name] || Puzzle;
}

// ---------------------------------------------------------------------------
// Why Choose Us data
// ---------------------------------------------------------------------------
const differentiators = [
  {
    icon: Lightbulb,
    title: 'End-to-End Capability',
    desc: 'From strategy and architecture to deployment and optimization, we handle every stage of your transformation — no fragmented vendor handoffs, no gaps in accountability.',
    accent: 'from-[#F5A623] to-[#F5A623]',
  },
  {
    icon: CircuitBoard,
    title: 'Integrated Systems, Not Silos',
    desc: 'Every solution we build connects with the rest. AI feeds automation, automation feeds analytics, analytics feeds strategy — creating compounding value across your business.',
    accent: 'from-[#F5A623] to-[#F5A623]',
  },
  {
    icon: Timer,
    title: 'Speed to Value',
    desc: 'We prioritize quick wins and phased rollouts so you see measurable ROI within weeks, not months. Our agile delivery ensures continuous value delivery from day one.',
    accent: 'from-[#F5A623] to-[#F5A623]',
  },
  {
    icon: CheckCircle2,
    title: 'Proven at Scale',
    desc: 'With 200+ automations deployed, 120+ projects delivered, and a 95% client retention rate, our track record speaks for itself. We deliver results, not promises.',
    accent: 'from-[#F5A623] to-[#F5A623]',
  },
];

// ===========================================================================
// SERVICES PAGE
// ===========================================================================
export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Filter categories based on search
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return serviceCategories;
    const q = searchQuery.toLowerCase();
    return serviceCategories.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q) ||
        cat.desc.toLowerCase().includes(q) ||
        cat.services.some(
          (s) =>
            s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
        )
    );
  }, [searchQuery]);

  const selectedCat = serviceCategories.find((c) => c.id === selectedCategory);

  return (
    <>
      <Header />

      <main id="main-content" className="min-h-screen">
        {/* ── Hero ──────────────────────────────────────────────── */}
        <PageHero
          label="Our Services"
          title="**25 Service Categories**. One Transformation Partner."
          subtitle="From AI and automation to cloud infrastructure and industry-specific solutions — we deliver end-to-end capabilities that turn your operations into intelligent, self-improving systems."
          description="Every service is designed to integrate seamlessly, compound in value, and scale with your ambition. Explore our full spectrum of expertise below."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'View Our Process', href: '#process' }}
        />

        {/* ── Breadcrumbs ───────────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Services', href: '/services' }]} />
        </div>

        {/* ── Interactive Service Explorer ───────────────────────── */}
        <section className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F5A623]/[0.02] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F5A623]/[0.03] rounded-full blur-[100px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mb-12">
              <SectionLabel>Service Explorer</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-4">
                Find the Right Service for Your Challenge
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                Browse our 25 service categories or search for a specific capability. Click any category to explore its sub-services in detail.
              </p>
            </AnimatedSection>

            {/* Search bar */}
            <AnimatedSection delay={0.1} className="mb-10">
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5C6B64]" />
                <input
                  type="text"
                  placeholder="Search services — e.g. AI assistants, data pipelines, automation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all shadow-sm"
                  aria-label="Search services"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5C6B64] hover:text-[#0D3B2E] transition-colors"
                    aria-label="Clear search"
                  >
                    &times;
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="mt-3 text-sm text-[#5C6B64]">
                  {filteredCategories.length} categor{filteredCategories.length === 1 ? 'y' : 'ies'} found
                  {filteredCategories.length === 0 && ' — try a different search term'}
                </p>
              )}
            </AnimatedSection>

            {/* Category Cards Grid */}
            <StaggerContainer
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              staggerDelay={0.05}
            >
              {filteredCategories.map((cat) => {
                const Icon = getIcon(cat.icon);
                const isSelected = selectedCategory === cat.id;

                return (
                  <StaggerItem key={cat.id}>
                    <motion.button
                      onClick={() =>
                        setSelectedCategory(isSelected ? null : cat.id)
                      }
                      className={`w-full text-left relative p-6 rounded-2xl border bg-white transition-all duration-300 group h-full flex flex-col ${
                        isSelected
                          ? 'border-[#F5A623] shadow-lg shadow-[#F5A623]/10 ring-1 ring-[#F5A623]/20'
                          : 'border-[#DDD8CE] hover:border-[#DDD8CE] hover:shadow-md card-hover'
                      }`}
                      aria-pressed={isSelected}
                      aria-label={`${cat.title} — ${cat.tagline}`}
                    >
                      {/* Gradient bar at top */}
                      <div
                        className={`absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r ${cat.color} transition-opacity duration-300 ${
                          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                        }`}
                      />

                      {/* Icon */}
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 shadow-sm`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="font-semibold text-[#0D3B2E] text-[15px] mb-1.5 group-hover:text-[#F5A623] transition-colors">
                        {cat.title}
                      </h3>

                      {/* Tagline */}
                      <p className="text-sm text-[#5C6B64] leading-relaxed flex-1">
                        {cat.tagline}
                      </p>

                      {/* Service count badge */}
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#9CA3AF]">
                          {cat.services.length} service{cat.services.length !== 1 ? 's' : ''}
                        </span>
                        <motion.div
                          animate={{ rotate: isSelected ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                        </motion.div>
                      </div>
                    </motion.button>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Expanded sub-services panel */}
            <AnimatePresence mode="wait">
              {selectedCat && (
                <motion.div
                  key={selectedCat.id}
                  initial={{ opacity: 0, y: 20, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                  className="mt-10 overflow-hidden"
                >
                  <div className="bg-white rounded-2xl border border-[#DDD8CE] shadow-lg overflow-hidden">
                    {/* Header */}
                    <div
                      className={`bg-gradient-to-r ${selectedCat.color} p-8 sm:p-10`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                          {(() => {
                            const Icon = getIcon(selectedCat.icon);
                            return <Icon className="w-7 h-7 text-white" />;
                          })()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                            {selectedCat.title}
                          </h3>
                          <p className="text-white/80 text-lg font-medium mb-3">
                            {selectedCat.tagline}
                          </p>
                          <p className="text-white/60 leading-relaxed max-w-2xl">
                            {selectedCat.desc}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className="self-start text-white/60 hover:text-white transition-colors"
                          aria-label="Close panel"
                        >
                          &times;
                        </button>
                      </div>
                    </div>

                    {/* Sub-services grid */}
                    <div className="p-6 sm:p-8">
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {selectedCat.services.map((service, i) => {
                          const SvcIcon = getIcon(service.icon);
                          return (
                            <motion.div
                              key={service.title}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className="group relative p-5 rounded-xl border border-[#DDD8CE] hover:border-[#DDD8CE] hover:shadow-md transition-all duration-300"
                            >
                              <div className="flex items-start gap-3.5">
                                <div
                                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${selectedCat.color} flex items-center justify-center flex-shrink-0 shadow-sm`}
                                >
                                  <SvcIcon className="w-5 h-5 text-white" />
                                </div>
                                <div className="min-w-0">
                                  <h4 className="font-semibold text-[#0D3B2E] text-sm mb-1">
                                    {service.title}
                                  </h4>
                                  <p className="text-xs text-[#5C6B64] leading-relaxed">
                                    {service.desc}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* CTA */}
                      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-[#DDD8CE]">
                        <Link
                          href={`/book-consultation`}
                          className="group inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all shadow-sm hover:shadow-md"
                        >
                          Discuss {selectedCat.title}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                          href={`#${selectedCat.id}`}
                          className="text-sm font-medium text-[#F5A623] hover:text-[#0D3B2E] transition-colors inline-flex items-center gap-1"
                        >
                          View full details below
                          <ChevronDown className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ── Service Categories Detail ──────────────────────────── */}
        <section className="py-20 lg:py-28 bg-[#0D3B2E] relative overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.06) 0%, transparent 60%)' }}
          />
          <div
            className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.04) 0%, transparent 60%)' }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mx-auto text-center mb-20">
              <SectionLabel>Service Categories</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
                Deep Dive into Every Capability
              </h2>
              <p className="text-lg text-white/60 leading-relaxed">
                Each category is a complete practice area with specialized tools, frameworks, and delivery methodologies. Explore the services within each to understand the full scope of what we can build together.
              </p>
            </AnimatedSection>

            {/* Render each category as an anchored section */}
            {serviceCategories.map((cat, catIdx) => {
              const CatIcon = getIcon(cat.icon);
              const isExpanded = expandedCategory === cat.id;
              const isEven = catIdx % 2 === 0;

              return (
                <div key={cat.id} id={cat.id} className="scroll-mt-24">
                  <AnimatedSection
                    variant={isEven ? 'fadeLeft' : 'fadeRight'}
                    className="mb-20 last:mb-0"
                  >
                    <div
                      className={`relative rounded-2xl overflow-hidden border border-[#DDD8CE] bg-white shadow-sm`}
                    >
                      {/* Top gradient accent */}
                      <div
                        className={`h-1.5 bg-gradient-to-r ${cat.color}`}
                      />

                      <div className="p-8 sm:p-10 lg:p-12">
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                          {/* Left: Category info */}
                          <div className="lg:w-2/5 flex-shrink-0">
                            <div className="flex items-start gap-4 mb-6">
                              <div
                                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center flex-shrink-0 shadow-md`}
                              >
                                <CatIcon className="w-7 h-7 text-white" />
                              </div>
                              <div>
                                <span className="text-xs font-semibold tracking-wider uppercase text-[#F5A623] mb-1 block">
                                  Category {String(catIdx + 1).padStart(2, '0')}
                                </span>
                                <h3 className="text-2xl sm:text-3xl font-bold text-[#0D3B2E]">
                                  {cat.title}
                                </h3>
                              </div>
                            </div>
                            <p className="text-[#F5A623] font-medium mb-4 text-lg">
                              {cat.tagline}
                            </p>
                            <p className="text-[#5C6B64] leading-relaxed mb-6">
                              {cat.desc}
                            </p>
                            <div className="flex flex-wrap gap-3">
                              <Link
                                href="/book-consultation"
                                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all shadow-sm"
                              >
                                Book Consultation
                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                              </Link>
                              <button
                                onClick={() =>
                                  setExpandedCategory(isExpanded ? null : cat.id)
                                }
                                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border transition-all ${
                                  isExpanded
                                    ? 'border-[#F5A623] text-[#F5A623] bg-[#F5A623]/5'
                                    : 'border-[#DDD8CE] text-[#0D3B2E] hover:bg-[#F8F6F1]'
                                }`}
                                aria-expanded={isExpanded}
                                aria-controls={`services-${cat.id}`}
                              >
                                {isExpanded ? 'Collapse' : 'View'} {cat.services.length} Services
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    isExpanded ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            </div>
                          </div>

                          {/* Right: Sub-service cards */}
                          <div className="lg:w-3/5">
                            <div
                              id={`services-${cat.id}`}
                              className={`grid gap-4 ${
                                isExpanded
                                  ? 'sm:grid-cols-2'
                                  : 'sm:grid-cols-2'
                              }`}
                            >
                              {(isExpanded
                                ? cat.services
                                : cat.services.slice(0, 4)
                              ).map((service, i) => {
                                const SvcIcon = getIcon(service.icon);
                                return (
                                  <motion.div
                                    key={service.title}
                                    initial={false}
                                    className="group relative p-4 rounded-xl border border-[#DDD8CE] hover:border-[#DDD8CE] hover:shadow-md transition-all duration-300 bg-white"
                                  >
                                    <div className="flex items-start gap-3">
                                      <div
                                        className={`w-9 h-9 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center flex-shrink-0 shadow-sm`}
                                      >
                                        <SvcIcon className="w-4 h-4 text-white" />
                                      </div>
                                      <div className="min-w-0">
                                        <h4 className="font-semibold text-[#0D3B2E] text-sm mb-0.5">
                                          {service.title}
                                        </h4>
                                        <p className="text-xs text-[#5C6B64] leading-relaxed line-clamp-2">
                                          {service.desc}
                                        </p>
                                      </div>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>
                            {!isExpanded && cat.services.length > 4 && (
                              <button
                                onClick={() => setExpandedCategory(cat.id)}
                                className="mt-4 text-sm font-medium text-[#F5A623] hover:text-[#0D3B2E] transition-colors inline-flex items-center gap-1"
                              >
                                +{cat.services.length - 4} more services
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Process Overview ───────────────────────────────────── */}
        <section id="process" className="py-20 lg:py-28 bg-[#0D3B2E] relative overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#F5A623]/[0.03] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F5A623]/[0.04] rounded-full blur-[100px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
              <SectionLabel>Our Process</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
                From Discovery to Dominance in 5 Steps
              </h2>
              <p className="text-lg text-white/50 leading-relaxed">
                Our battle-tested methodology ensures every engagement delivers measurable results — on time, on budget, and aligned with your strategic objectives.
              </p>
            </AnimatedSection>

            <StaggerContainer className="relative" staggerDelay={0.1}>
              {/* Connecting line (desktop) */}
              <div className="hidden lg:block absolute top-[52px] left-[calc(10%+24px)] right-[calc(10%+24px)] h-0.5 bg-gradient-to-r from-[#F5A623]/20 via-[#F5A623]/40 to-[#F5A623]/20" />

              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
                {processSteps.map((step, i) => {
                  const StepIcon = getIcon(step.icon);
                  return (
                    <StaggerItem key={step.step}>
                      <div className="relative text-center group">
                        {/* Step number circle */}
                        <div className="relative mx-auto mb-6">
                          <div className="w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-[#F5A623]/20 to-[#F5A623]/5 border border-[#F5A623]/20 flex items-center justify-center mx-auto group-hover:border-[#F5A623]/50 group-hover:from-[#F5A623]/30 transition-all duration-300">
                            <StepIcon className="w-7 h-7 text-[#F5A623]" />
                          </div>
                          <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#F5A623] flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-[#F5A623]/30">
                            {step.step}
                          </div>
                        </div>

                        <h3 className="text-base font-bold text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-white/40 leading-relaxed max-w-[220px] mx-auto">
                          {step.desc}
                        </p>

                        {/* Arrow between steps (mobile) */}
                        {i < processSteps.length - 1 && (
                          <div className="lg:hidden flex justify-center my-3">
                            <ChevronDown className="w-5 h-5 text-[#F5A623]/30" />
                          </div>
                        )}
                      </div>
                    </StaggerItem>
                  );
                })}
              </div>
            </StaggerContainer>
          </div>
        </section>

        {/* ── Why Choose Us ──────────────────────────────────────── */}
        <section className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#F5A623]/[0.03] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F5A623]/[0.03] rounded-full blur-[100px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
              <SectionLabel>Why Jabady</SectionLabel>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
                What Sets Us Apart
              </h2>
              <p className="text-lg text-[#5C6B64] leading-relaxed">
                Not all consulting firms are built the same. Here&apos;s why businesses choose Jabady as their transformation partner — and stay.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid sm:grid-cols-2 gap-6 lg:gap-8" staggerDelay={0.1}>
              {differentiators.map((diff) => {
                const DiffIcon = diff.icon;
                return (
                  <StaggerItem key={diff.title}>
                    <div className="group relative p-8 rounded-2xl border border-[#DDD8CE] bg-white card-hover gradient-border h-full">
                      {/* Top accent */}
                      <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${diff.accent} mb-6`} />

                      <div className="flex items-start gap-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${diff.accent} flex items-center justify-center flex-shrink-0 shadow-md`}>
                          <DiffIcon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-[#0D3B2E] pt-2">
                          {diff.title}
                        </h3>
                      </div>
                      <p className="text-[#5C6B64] leading-relaxed pl-0 sm:pl-16">
                        {diff.desc}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* ── Conversion CTA ─────────────────────────────────────── */}
        <ConversionCTA
          headline="Ready to Build Something Extraordinary?"
          subtext="Whether you need a single automation or a complete digital transformation, our team is ready to architect, build, and deploy solutions that deliver real business outcomes."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'View Case Studies', href: '/case-studies' }}
          variant="dark"
        />
      </main>

      <Footer />
    </>
  );
}
