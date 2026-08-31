'use client';

import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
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
import { serviceCategories } from '@/data/content';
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
  X,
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

// ===========================================================================
// SERVICES PAGE
// ===========================================================================
// ===========================================================================
// SERVICES PAGE — Simple, clean, modal-based design
// ===========================================================================
export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const modalBodyRef = useRef<HTMLDivElement>(null);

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

  const activeCat = serviceCategories.find((c) => c.id === activeCategory);

  // Lock body scroll when modal is open + ESC to close + arrow keys to navigate
  useEffect(() => {
    if (activeCategory) {
      document.body.style.overflow = 'hidden';

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setActiveCategory(null);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          const currentIdx = serviceCategories.findIndex((c) => c.id === activeCategory);
          if (currentIdx === -1) return;
          if (e.key === 'ArrowLeft' && currentIdx > 0) {
            setActiveCategory(serviceCategories[currentIdx - 1].id);
          } else if (e.key === 'ArrowRight' && currentIdx < serviceCategories.length - 1) {
            setActiveCategory(serviceCategories[currentIdx + 1].id);
          }
        }
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [activeCategory]);

  // Scroll modal body to top when category changes
  useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [activeCategory]);

  const closeModal = useCallback(() => setActiveCategory(null), []);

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

        {/* ── Services Grid + Modal ────────────────────────────── */}
        <section className="py-16 lg:py-24 bg-[#F8F6F1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header + Search */}
            <div className="mb-10">
              <SectionLabel>Service Explorer</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-3 mt-2">
                Find the Right Service for Your Challenge
              </h2>
              <p className="text-[#5C6B64] leading-relaxed mb-6 max-w-2xl">
                Browse our 25 service categories. Click any card to see the full list of sub-services.
              </p>
              {/* Search bar */}
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                <input
                  type="text"
                  placeholder="Search services — e.g. AI assistants, data pipelines, automation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 rounded-xl border border-[#DDD8CE] bg-white text-[#0D3B2E] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#F5A623]/30 focus:border-[#F5A623] transition-all"
                  aria-label="Search services"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#0D3B2E] transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="mt-3 text-sm text-[#5C6B64]">
                  {filteredCategories.length} categor{filteredCategories.length === 1 ? 'y' : 'ies'} found
                </p>
              )}
            </div>

            {/* Simple grid of category cards */}
            <StaggerContainer
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              staggerDelay={0.04}
            >
              {filteredCategories.map((cat) => {
                const Icon = getIcon(cat.icon);
                return (
                  <StaggerItem key={cat.id}>
                    <button
                      onClick={() => setActiveCategory(cat.id)}
                      className="w-full text-left p-5 rounded-xl bg-white border border-[#DDD8CE] hover:border-[#F5A623]/40 hover:shadow-md transition-all duration-300 group h-full flex flex-col"
                      aria-label={`View ${cat.title} services`}
                    >
                      {/* Icon */}
                      <div
                        className={`w-11 h-11 rounded-lg bg-gradient-to-br ${cat.color} flex items-center justify-center mb-3 shadow-sm group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      {/* Title */}
                      <h3 className="font-semibold text-[#0D3B2E] text-[15px] mb-1 group-hover:text-[#F5A623] transition-colors">
                        {cat.title}
                      </h3>
                      {/* Tagline */}
                      <p className="text-xs text-[#5C6B64] leading-relaxed flex-1 line-clamp-2">
                        {cat.tagline}
                      </p>
                      {/* Footer */}
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="text-[#9CA3AF] font-medium">
                          {cat.services.length} services
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#F5A623] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {filteredCategories.length === 0 && (
              <div className="text-center py-16">
                <p className="text-[#5C6B64]">No services found. Try a different search.</p>
              </div>
            )}
          </div>
        </section>

        {/* ── Modal: Service Category Detail ────────────────────── */}
        <AnimatePresence>
          {activeCat && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0D3B2E]/60 backdrop-blur-sm"
              onClick={closeModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col"
              >
                {/* Modal header */}
                <div className={`bg-gradient-to-r ${activeCat.color} p-6 sm:p-8 relative`}>
                  <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="flex items-start gap-4 pr-10">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                      {(() => {
                        const Icon = getIcon(activeCat.icon);
                        return <Icon className="w-6 h-6 text-white" />;
                      })()}
                    </div>
                    <div>
                      <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-white mb-1">
                        {activeCat.title}
                      </h2>
                      <p className="text-white/80 text-sm">{activeCat.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* Modal body — scrollable */}
                <div ref={modalBodyRef} className="p-6 sm:p-8 overflow-y-auto flex-1">
                  <p className="text-[#5C6B64] leading-relaxed mb-6 text-sm">
                    {activeCat.desc}
                  </p>

                  {/* Sub-services list — simple, scannable */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0D3B2E] mb-3">
                      {activeCat.services.length} Services in this Category
                    </h3>
                    {activeCat.services.map((service, i) => {
                      const SvcIcon = getIcon(service.icon);
                      return (
                        <div
                          key={service.title}
                          className="flex items-start gap-3 p-4 rounded-lg border border-[#DDD8CE] hover:border-[#F5A623]/30 hover:bg-[#F8F6F1]/50 transition-all"
                        >
                          <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${activeCat.color} flex items-center justify-center flex-shrink-0`}>
                            <SvcIcon className="w-4 h-4 text-white" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[10px] font-bold text-[#9CA3AF]">
                                {String(i + 1).padStart(2, '0')}
                              </span>
                              <h4 className="font-semibold text-[#0D3B2E] text-sm">
                                {service.title}
                              </h4>
                            </div>
                            <p className="text-xs text-[#5C6B64] leading-relaxed">
                              {service.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Prev/Next category navigation */}
                  {(() => {
                    const currentIdx = serviceCategories.findIndex((c) => c.id === activeCat.id);
                    const prevCat = currentIdx > 0 ? serviceCategories[currentIdx - 1] : null;
                    const nextCat = currentIdx < serviceCategories.length - 1 ? serviceCategories[currentIdx + 1] : null;
                    return (
                      <div className="mt-6 pt-6 border-t border-[#DDD8CE]">
                        <div className="flex items-center justify-between gap-4">
                          {prevCat ? (
                            <button
                              onClick={() => setActiveCategory(prevCat.id)}
                              className="flex items-center gap-2 text-sm text-[#5C6B64] hover:text-[#0D3B2E] transition-colors group/prev"
                            >
                              <ChevronRight className="w-4 h-4 rotate-180 group-hover/prev:-translate-x-0.5 transition-transform" />
                              <span className="truncate max-w-[120px]">{prevCat.title}</span>
                            </button>
                          ) : <div />}
                          {nextCat ? (
                            <button
                              onClick={() => setActiveCategory(nextCat.id)}
                              className="flex items-center gap-2 text-sm text-[#5C6B64] hover:text-[#0D3B2E] transition-colors group/next"
                            >
                              <span className="truncate max-w-[120px]">{nextCat.title}</span>
                              <ChevronRight className="w-4 h-4 group-hover/next:translate-x-0.5 transition-transform" />
                            </button>
                          ) : <div />}
                        </div>
                        <p className="text-[10px] text-[#9CA3AF] text-center mt-3 hidden sm:block">
                          Use ← → arrow keys to navigate between categories
                        </p>
                      </div>
                    );
                  })()}

                  {/* CTA */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/book-consultation"
                      onClick={closeModal}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0D3B2E] text-white text-sm font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all"
                    >
                      Discuss this service
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    <button
                      onClick={closeModal}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#DDD8CE] text-[#0D3B2E] text-sm font-semibold rounded-lg hover:bg-[#F8F6F1] transition-all"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>


        {/* ── Conversion CTA ─────────────────────────────────────── */}
        <ConversionCTA
          headline="Ready to Build Something Extraordinary?"
          subtext="Whether you need a single automation or a complete digital transformation, our team is ready to architect, build, and deploy solutions that deliver real business outcomes."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'View Case Studies', href: '/case-studies' }}
          variant="navy"
        />
      </main>

      <Footer />
    </>
  );
}
