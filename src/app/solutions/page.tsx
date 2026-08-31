'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Zap, Bot, BarChart3, Rocket, Share2, TrendingUp,
  ArrowRight, CheckCircle2, ChevronRight, Search, Wrench, Scale,
  Building2, Globe, Layers, Sparkles,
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
import { solutions } from '@/data/content';

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  Zap, Bot, BarChart3, Rocket, Share2, TrendingUp,
};

// Category color mapping — Emerald Aurora theme (gold + navy two-tone)
const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Automation: { bg: 'bg-[#F5A623]/10', text: 'text-[#F5A623]', border: 'border-[#F5A623]/20' },
  AI: { bg: 'bg-[#0D3B2E]/10', text: 'text-[#0D3B2E]', border: 'border-[#0D3B2E]/20' },
  Data: { bg: 'bg-[#F5A623]/10', text: 'text-[#F5A623]', border: 'border-[#F5A623]/20' },
  Transformation: { bg: 'bg-[#0D3B2E]/10', text: 'text-[#0D3B2E]', border: 'border-[#0D3B2E]/20' },
  Sales: { bg: 'bg-[#F5A623]/10', text: 'text-[#F5A623]', border: 'border-[#F5A623]/20' },
  ML: { bg: 'bg-[#0D3B2E]/10', text: 'text-[#0D3B2E]', border: 'border-[#0D3B2E]/20' },
};

// ─── Solutions Grid Card ────────────────────────────────────
function SolutionCard({ solution }: { solution: typeof solutions[0] }) {
  const Icon = iconMap[solution.icon] || Zap;
  const colors = categoryColors[solution.category] || categoryColors.Automation;

  return (
    <StaggerItem>
      <motion.div
        className="group relative bg-white rounded-2xl border border-[#DDD8CE] overflow-hidden card-hover gradient-border"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
      >
        {/* Top accent bar */}
        <div className="h-1 bg-gradient-to-r from-[#0D3B2E] to-[#F5A623]" />

        <div className="p-6 lg:p-8">
          {/* Header: icon + category badge */}
          <div className="flex items-start justify-between mb-5">
            <div className="w-12 h-12 rounded-xl bg-[#F8F6F1] flex items-center justify-center group-hover:bg-[#F5A623]/10 transition-colors duration-300">
              <Icon className="w-6 h-6 text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300" />
            </div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text} border ${colors.border}`}>
              {solution.category}
            </span>
          </div>

          {/* Title + Description */}
          <h3 className="text-xl font-bold text-[#0D3B2E] mb-3 group-hover:text-[#F5A623] transition-colors duration-300">
            {solution.title}
          </h3>
          <p className="text-[#5C6B64] leading-relaxed mb-6">
            {solution.desc}
          </p>

          {/* Features */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-[#0D3B2E] mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#F5A623]" />
              Key Features
            </h4>
            <ul className="space-y-2">
              {solution.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-[#5C6B64]">
                  <CheckCircle2 className="w-4 h-4 text-[#F5A623] mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcomes */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-[#0D3B2E] mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#F5A623]" />
              Expected Outcomes
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {solution.outcomes.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F8F6F1] text-sm text-[#0D3B2E] font-medium"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related Services */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-[#0D3B2E] mb-3">Related Services</h4>
            <div className="flex flex-wrap gap-2">
              {solution.relatedServices.map((service) => (
                <Link
                  key={service}
                  href={`/services#${service}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0D3B2E]/5 text-[#0D3B2E] hover:bg-[#F5A623]/10 hover:text-[#F5A623] transition-colors"
                >
                  {service.replace(/-/g, ' ')}
                  <ChevronRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <Link
            href="/book-consultation"
            className="group/btn inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Get Started
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

// ─── How It Works Step ──────────────────────────────────────
const howItWorksSteps = [
  {
    icon: Search,
    step: '01',
    title: 'Assess',
    desc: 'We begin with a comprehensive assessment of your current operations, technology stack, and business objectives. Our team conducts in-depth interviews with key stakeholders, maps existing workflows, identifies bottlenecks and inefficiencies, and benchmarks your maturity against industry standards. This diagnostic phase produces a detailed transformation roadmap with prioritized recommendations, projected ROI, and clear timelines — ensuring every initiative is aligned with measurable business outcomes and your strategic growth trajectory.',
  },
  {
    icon: Wrench,
    step: '02',
    title: 'Build',
    desc: 'Armed with the assessment insights, our architects and engineers design and build integrated systems tailored to your unique requirements. This phase encompasses system architecture design, AI model development, automation pipeline construction, data infrastructure setup, and software platform engineering. We follow agile methodology with weekly demos, ensuring full transparency and continuous alignment with your vision. Every component is built for scalability, security, and seamless integration with your existing tools and processes.',
  },
  {
    icon: Scale,
    step: '03',
    title: 'Scale',
    desc: 'With systems in production, we shift focus to optimization, expansion, and continuous improvement. We monitor performance metrics, fine-tune AI models for increasing accuracy, expand automation coverage to additional workflows, and scale infrastructure to handle growing demand. This phase includes team training, documentation, change management support, and the establishment of a continuous improvement framework — ensuring your transformation delivers compounding returns long after the initial deployment, and your organization builds lasting internal capability.',
  },
];

// ─── Solution Comparison Data ───────────────────────────────
const comparisonMatrix = [
  {
    size: 'Startup / Small Business',
    sizeIcon: Building2,
    description: '1-25 employees, early-stage growth',
    solutions: ['intelligent-automation', 'ai-customer-engine', 'social-revenue-system'],
  },
  {
    size: 'Mid-Size Company',
    sizeIcon: Globe,
    description: '25-200 employees, scaling operations',
    solutions: ['intelligent-automation', 'ai-customer-engine', 'data-intelligence-hub', 'social-revenue-system'],
  },
  {
    size: 'Enterprise',
    sizeIcon: Globe,
    description: '200+ employees, complex operations',
    solutions: ['intelligent-automation', 'ai-customer-engine', 'data-intelligence-hub', 'digital-operations-platform', 'predictive-business-engine'],
  },
];

// ─── Main Page ──────────────────────────────────────────────
export default function SolutionsPage() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Hero */}
      <PageHero
        label="Solutions"
        title="Complete **Transformation Solutions**"
        subtitle="End-to-end transformation solutions that combine AI, automation, data intelligence, and modern software to fundamentally reshape how your business operates, competes, and grows."
        description="From intelligent automation to predictive analytics, each solution is engineered to deliver measurable impact — reducing costs, accelerating processes, and unlocking new capabilities across your organization."
        primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
        secondaryCta={{ label: 'View Case Studies', href: '/case-studies' }}
      />

      {/* Breadcrumbs */}
      <div className="bg-[#F8F6F1] border-b border-[#DDD8CE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <Breadcrumbs items={[{ label: 'Solutions', href: '/solutions' }]} />
        </div>
      </div>

      <main id="main-content" role="main" className="flex-1">

      {/* ─── Solutions Grid ──────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-[#F8F6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionLabel>Our Solutions</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] mb-4">
              Six Powerful Solutions. One Unified Vision.
            </h2>
            <p className="text-lg text-[#5C6B64] max-w-3xl mb-12 leading-relaxed">
              Each solution is designed as a comprehensive system — not a point tool — that integrates
              seamlessly with your existing operations while delivering transformative results. Whether
              you need to automate workflows, harness AI, unify your data, or build custom software,
              our solutions provide the architecture, intelligence, and scalability your business demands.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ─── How It Works ────────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <SectionLabel>How It Works</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] mb-4">
                From Assessment to Scale — A Proven Path
              </h2>
              <p className="text-lg text-[#5C6B64] max-w-3xl mx-auto leading-relaxed">
                Our three-phase approach ensures every transformation initiative is grounded in deep
                understanding, built with precision, and scaled for lasting impact. We don&apos;t just
                deliver projects — we build capabilities that compound over time, creating a
                self-reinforcing cycle of improvement, efficiency, and growth across your entire organization.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-16 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-[#0D3B2E]/20 via-[#F5A623]/40 to-[#0D3B2E]/20" />

            {howItWorksSteps.map((step, i) => {
              const StepIcon = step.icon;
              const isHovered = hoveredStep === i;

              return (
                <AnimatedSection key={step.step} delay={i * 0.15}>
                  <motion.div
                    className="relative text-center"
                    onMouseEnter={() => setHoveredStep(i)}
                    onMouseLeave={() => setHoveredStep(null)}
                    whileHover={{ y: -4 }}
                  >
                    {/* Step number circle */}
                    <div className="relative inline-flex items-center justify-center mb-6">
                      <motion.div
                        className="w-20 h-20 rounded-2xl bg-[#0D3B2E] flex items-center justify-center"
                        animate={isHovered ? { scale: 1.05, rotate: 2 } : { scale: 1, rotate: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <StepIcon className="w-8 h-8 text-[#F5A623]" />
                      </motion.div>
                      <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#F5A623] text-white text-xs font-bold flex items-center justify-center shadow-lg">
                        {step.step}
                      </span>
                    </div>

                    {/* Arrow between steps (desktop) */}
                    {i < 2 && (
                      <div className="hidden lg:flex absolute top-10 -right-4 translate-x-1/2 z-10">
                        <ArrowRight className="w-6 h-6 text-[#F5A623]/50" />
                      </div>
                    )}

                    <h3 className="text-2xl font-bold text-[#0D3B2E] mb-4">{step.title}</h3>
                    <p className="text-[#5C6B64] leading-relaxed max-w-sm mx-auto">
                      {step.desc}
                    </p>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Solution Comparison ──────────────────────────── */}
      <section className="py-16 lg:py-24 bg-[#0D3B2E] relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F5A623]/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <SectionLabel>Find Your Fit</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Which Solution Is Right for You?
              </h2>
              <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
                Different business sizes face different challenges. Our solutions are designed to
                scale with your organization — whether you&apos;re a startup looking to establish
                automated foundations, a mid-size company scaling operations, or an enterprise
                requiring complex transformation. This comparison matrix shows which solutions
                deliver the most impact at each stage of growth, helping you prioritize investments
                for maximum return.
              </p>
            </div>
          </AnimatedSection>

          <StaggerContainer className="space-y-6">
            {comparisonMatrix.map((row) => {
              const SizeIcon = row.sizeIcon;
              const relevantSolutions = solutions.filter((s) =>
                row.solutions.includes(s.id)
              );

              return (
                <StaggerItem key={row.size}>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8 hover:bg-white/[0.08] transition-colors duration-300">
                    {/* Row header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                        <SizeIcon className="w-6 h-6 text-[#F5A623]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{row.size}</h3>
                        <p className="text-white/40 text-sm">{row.description}</p>
                      </div>
                    </div>

                    {/* Recommended solutions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {relevantSolutions.map((sol) => {
                        const SolIcon = iconMap[sol.icon] || Zap;
                        return (
                          <div
                            key={sol.id}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/5 hover:border-[#F5A623]/30 transition-colors"
                          >
                            <SolIcon className="w-5 h-5 text-[#F5A623] flex-shrink-0" />
                            <span className="text-white font-medium text-sm">{sol.title}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <AnimatedSection delay={0.3}>
            <p className="text-center text-white/40 mt-8 text-sm">
              Not sure which solution fits? Our free consultation will map the perfect transformation path for your business.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Conversion CTA ──────────────────────────────── */}
      <ConversionCTA
        headline="Ready to Transform Your Business?"
        subtext="Discover which solution delivers the greatest impact for your organization. Book a free 30-minute consultation with our transformation experts and get a personalized roadmap."
        primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
        secondaryCta={{ label: 'View Case Studies', href: '/case-studies' }}
        variant="navy"
      />

      </main>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
