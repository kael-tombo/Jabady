'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight, Check, Sparkles, Zap, TrendingUp, Shield, Cpu, Brain,
} from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { siteConfig } from '@/data/content';
import Link from 'next/link';

const trustBadges = ['Free Consultation', 'End-to-End Delivery', 'Enterprise Grade'];

const stats = [
  { icon: TrendingUp, value: `${siteConfig.stats.costReduction}%`, label: 'Avg Cost Reduction' },
  { icon: Zap, value: `${siteConfig.stats.automationsDeployed}+`, label: 'Automations Deployed' },
  { icon: Brain, value: `${siteConfig.stats.businessesServed}+`, label: 'Businesses Served' },
  { icon: Shield, value: `${siteConfig.stats.clientRetentionRate}%`, label: 'Client Retention' },
];

const capabilities = [
  { icon: Brain, label: 'AI & LLM' },
  { icon: Cpu, label: 'MLOps' },
  { icon: Zap, label: 'Automation' },
  { icon: TrendingUp, label: 'Analytics' },
];

/**
 * HeroSection — Obsidian Electric theme.
 *
 * Design: dark gradient hero with animated grid, floating orbs,
 * gradient text, and a stats bar. Pure CSS, no WebGL/3D.
 */
export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#0D3B2E] text-white"
      aria-labelledby="hero-heading"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Radial gradient accents */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 60%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 60%)' }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-cyan-400/40 animate-float" aria-hidden="true" />
      <div
        className="absolute top-1/3 right-10 w-3 h-3 rounded-full bg-violet-400/30 animate-float"
        style={{ animationDelay: '2s', animationDuration: '8s' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-cyan-300/50 animate-float"
        style={{ animationDelay: '4s', animationDuration: '7s' }}
        aria-hidden="true"
      />

      {/* Gradient line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <AnimatedSection variant="fadeUp" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-cyan-500/20 backdrop-blur-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="text-xs font-semibold text-cyan-300 tracking-[0.12em] uppercase">
                {siteConfig.companyTagline}
              </span>
            </div>
          </AnimatedSection>

          {/* Headline */}
          <AnimatedSection variant="fadeUp" delay={0.2}>
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
            >
              Build Intelligent Systems
              <br />
              That{' '}
              <span className="relative inline-block">
                <span className="text-gradient-cyan-violet">Automate</span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-[3px] bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
                />
              </span>{' '}
              Your Business
            </h1>
          </AnimatedSection>

          {/* Subtitle */}
          <AnimatedSection variant="fadeUp" delay={0.3}>
            <p className="text-lg lg:text-xl text-zinc-400 leading-relaxed mb-10 max-w-2xl mx-auto">
              We help companies transform operations using AI, automation, data, and modern
              software systems. From manual workflows to intelligent ecosystems that scale —
              with measurable ROI in 90 days.
            </p>
          </AnimatedSection>

          {/* CTAs */}
          <AnimatedSection variant="fadeUp" delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/book-consultation"
                className="btn-ripple group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-violet-500 transition-all duration-300 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 text-base"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/5 hover:border-cyan-500/30 hover:-translate-y-0.5 transition-all duration-300 text-base backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Explore Services
              </Link>
            </div>
          </AnimatedSection>

          {/* Trust badges */}
          <AnimatedSection variant="fadeUp" delay={0.5}>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-500 mb-12">
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-cyan-500/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-cyan-400" />
                  </div>
                  <span className="font-medium">{badge}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Capability pills */}
          <AnimatedSection variant="fadeUp" delay={0.6}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/5 text-sm text-zinc-400 hover:border-cyan-500/20 hover:text-zinc-300 transition-colors"
                >
                  <cap.icon className="w-4 h-4 text-cyan-400" />
                  {cap.label}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Stats Bar */}
        <AnimatedSection variant="fadeUp" delay={0.7} className="mt-16 lg:mt-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5 max-w-5xl mx-auto">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-[#0D3B2E] p-6 lg:p-8 flex items-center gap-4 hover:bg-white/[0.02] transition-colors group"
                >
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 flex items-center justify-center shrink-0 group-hover:from-cyan-500/30 group-hover:to-violet-500/30 transition-all">
                    <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-cyan-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-2xl lg:text-3xl font-bold text-white stat-counter">
                      {stat.value}
                    </p>
                    <p className="text-xs lg:text-sm text-zinc-500 font-medium truncate">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
