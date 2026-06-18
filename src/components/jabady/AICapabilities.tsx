'use client';

import { motion } from 'framer-motion';
import { Cpu, TrendingUp, Zap, Sparkles, FileText, Bot } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const capabilities = [
  {
    icon: Cpu,
    title: 'AI Copilots for Teams',
    desc: 'Embedded AI assistants that help your teams write, analyze, code, and decide faster — integrated directly into their daily tools and workflows for seamless adoption.',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Business Models',
    desc: 'Machine learning models that forecast demand, revenue, churn, and market shifts — giving you a strategic advantage before events unfold, not after.',
  },
  {
    icon: Zap,
    title: 'Decision Automation Systems',
    desc: 'Rule-based and AI-powered decision engines that automate routine decisions, approvals, and routing — freeing leadership for high-impact strategic work.',
  },
  {
    icon: Sparkles,
    title: 'Generative AI Assistants',
    desc: 'Custom GPT-style assistants trained on your business data that generate reports, proposals, emails, and insights on demand — securely and accurately.',
  },
  {
    icon: FileText,
    title: 'Document Intelligence Systems',
    desc: 'AI that reads, extracts, classifies, and processes documents — from invoices and contracts to research papers and compliance filings — at enterprise scale.',
  },
  {
    icon: Bot,
    title: 'Autonomous AI Agents',
    desc: 'Self-directed AI agents that execute multi-step tasks, monitor systems, and take corrective action without human intervention — 24/7 intelligent operations.',
  },
];

export default function AICapabilities() {
  return (
    <section id="ai-capabilities" className="py-20 lg:py-28 bg-[#0D3B2E] relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-pattern-dense opacity-40" />
      <div className="absolute top-0 right-0 w-[600px] h-[400px]" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px]" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.04) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>AI Power</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
            AI-Powered Business Intelligence
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            We don&apos;t just implement AI tools — we engineer intelligent systems that learn, adapt, and continuously improve your business operations. Every AI capability is designed for real business impact, not just technical novelty.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {capabilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group relative p-7 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-[#F5A623]/30 hover:bg-white/[0.08] transition-all duration-500 h-full">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F5A623]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-[#F5A623]/10 flex items-center justify-center mb-5 group-hover:bg-[#F5A623]/20 group-hover:shadow-lg group-hover:shadow-[#F5A623]/10 transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#F5A623]" />
                    </div>
                    <h3 className="font-semibold text-white mb-3 text-lg">{item.title}</h3>
                    <p className="text-sm text-white/70 leading-relaxed group-hover:text-white/80 transition-colors duration-300">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Bottom visual: AI system indicator */}
        <AnimatedSection delay={0.4} className="mt-14">
          <div className="flex items-center justify-center gap-3 text-white/20">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-8 rounded-full bg-[#F5A623]/20"
                  style={{ transformOrigin: 'bottom' }}
                  animate={{ scaleY: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.15, ease: 'easeInOut' }}
                />
              ))}
            </div>
            <span className="text-xs font-medium tracking-widest uppercase ml-2">Processing Intelligence</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-8 rounded-full bg-[#F5A623]/20"
                  style={{ transformOrigin: 'bottom' }}
                  animate={{ scaleY: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: (4 - i) * 0.15, ease: 'easeInOut' }}
                />
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
