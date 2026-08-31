'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight, Check, Sparkles, Zap, TrendingUp, Shield, Brain, Cpu,
} from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import LeadMagnet from './LeadMagnet';
import AnimatedCounter from './AnimatedCounter';
import { siteConfig } from '@/data/content';
import Link from 'next/link';

const trustBadges = ['Free Consultation', 'End-to-End Delivery', 'Enterprise Grade'];

const stats = [
  { icon: TrendingUp, value: siteConfig.stats.costReduction, suffix: '%', prefix: '', label: 'Avg Cost Reduction' },
  { icon: Zap, value: siteConfig.stats.automationsDeployed, suffix: '+', prefix: '', label: 'Automations Deployed' },
  { icon: Brain, value: siteConfig.stats.businessesServed, suffix: '+', prefix: '', label: 'Businesses Served' },
  { icon: Shield, value: siteConfig.stats.clientRetentionRate, suffix: '%', prefix: '', label: 'Client Retention' },
];

// Social proof — technology partners we work with
const socialProof = ['n8n', 'AWS', 'OpenAI', 'HubSpot', 'Vercel', 'Azure'];

const capabilities = [
  { icon: Brain, label: 'AI & LLM' },
  { icon: Cpu, label: 'MLOps' },
  { icon: Zap, label: 'Automation' },
  { icon: TrendingUp, label: 'Analytics' },
];

/**
 * HeroSection — clean, simple, attractive. No 3D, no heavy assets.
 * Original Emerald Aurora theme (navy + gold).
 */
export default function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden bg-gradient-to-br from-white via-[#F8F6F1] to-white"
      aria-labelledby="hero-heading"
    >
      {/* Background — pure CSS, no JS */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Radial gradient accents (perf-friendly, no blur) */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(245, 166, 35, 0.08) 0%, transparent 60%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(13, 59, 46, 0.06) 0%, transparent 60%)' }}
      />

      {/* Floating orbs — pure CSS animation */}
      <div
        className="absolute top-1/4 left-1/4 w-3 h-3 rounded-full bg-[#F5A623]/30 animate-float"
        style={{ animationDelay: '0s' }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-[#0D3B2E]/20 animate-float"
        style={{ animationDelay: '2s', animationDuration: '8s' }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-4 h-4 rounded-full bg-[#F5A623]/20 animate-float"
        style={{ animationDelay: '4s', animationDuration: '7s' }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <AnimatedSection variant="fadeUp" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#F5A623]/20 shadow-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5A623] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F5A623]" />
              </span>
              <span className="text-xs font-semibold text-[#0D3B2E] tracking-[0.12em] uppercase">
                {siteConfig.companyTagline}
              </span>
            </div>
          </AnimatedSection>

          {/* Headline */}
          <AnimatedSection variant="fadeUp" delay={0.2}>
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0D3B2E] leading-[1.05] tracking-tight mb-6"
            >
              Build Intelligent Systems
              <br />
              That{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-gradient-navy-electric">Automate</span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-3 bg-[#F5A623]/15 rounded-full"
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
            <p className="text-lg lg:text-xl text-[#5C6B64] leading-relaxed mb-10 max-w-2xl mx-auto">
              We help companies transform operations using AI, automation, data, and modern
              software systems. From manual workflows to intelligent ecosystems that scale —
              with measurable ROI in 90 days.
            </p>
          </AnimatedSection>

          {/* CTAs */}
          <AnimatedSection variant="fadeUp" delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Link
                href="/book-consultation"
                className="btn-ripple group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-xl shadow-[#0D3B2E]/15 hover:shadow-[#0D3B2E]/25 hover:-translate-y-0.5 text-base"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#0D3B2E]/10 text-[#0D3B2E] font-semibold rounded-xl hover:border-[#0D3B2E]/20 hover:bg-white hover:-translate-y-0.5 transition-all duration-300 text-base"
              >
                <Sparkles className="w-4 h-4 text-[#F5A623]" />
                Explore Services
              </Link>
            </div>
          </AnimatedSection>

          {/* Trust badges */}
          <AnimatedSection variant="fadeUp" delay={0.5}>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-[#5C6B64] mb-12">
              {trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#F5A623]/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-[#F5A623]" />
                  </div>
                  <span className="font-medium">{badge}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Lead Magnet — free guide capture */}
          <AnimatedSection variant="fadeUp" delay={0.55}>
            <div className="flex justify-center mb-8">
              <LeadMagnet />
            </div>
          </AnimatedSection>

          {/* Capability pills */}
          <AnimatedSection variant="fadeUp" delay={0.6}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D3B2E]/[0.03] border border-[#0D3B2E]/5 text-sm text-[#5C6B64] hover:border-[#F5A623]/20 hover:text-[#0D3B2E] transition-colors"
                >
                  <cap.icon className="w-4 h-4 text-[#F5A623]" />
                  {cap.label}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Social proof — technology partners */}
        <AnimatedSection variant="fadeUp" delay={0.65} className="mt-12">
          <div className="flex flex-col items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#9CA3AF]">
              Certified partners & platforms we build on
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {socialProof.map((name) => (
                <span
                  key={name}
                  className="text-lg font-bold text-[#0D3B2E]/30 hover:text-[#0D3B2E]/60 transition-colors cursor-default"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Stats Bar */}
        <AnimatedSection variant="fadeUp" delay={0.7} className="mt-16 lg:mt-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 p-6 lg:p-8 rounded-2xl bg-white border border-[#DDD8CE] shadow-sm max-w-5xl mx-auto">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#F5A623]/[0.08] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#F5A623]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xl lg:text-2xl font-bold text-[#0D3B2E]">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                    </p>
                    <p className="text-xs lg:text-sm text-[#5C6B64] font-medium truncate">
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
