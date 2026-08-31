'use client';

import { motion } from 'framer-motion';
import { Users, GitBranch, Database, Settings, HeartHandshake } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const connectors = [
  { icon: Users, label: 'People', desc: 'Empower teams with intelligent tools and workflows that amplify productivity and eliminate busywork.' },
  { icon: GitBranch, label: 'Processes', desc: 'Automate and optimize business processes end to end, eliminating bottlenecks and accelerating throughput.' },
  { icon: Database, label: 'Data', desc: 'Unify all data sources into a single source of truth for smarter, faster, more confident decisions.' },
  { icon: Settings, label: 'Systems', desc: 'Integrate all tools and platforms into a seamless operational ecosystem that works as one.' },
  { icon: HeartHandshake, label: 'Customers', desc: 'Deliver personalized, automated experiences at scale that drive retention, loyalty, and growth.' },
];

export default function ValueProposition() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px]" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Our Approach</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            We Turn Operations Into Intelligent Systems
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            We design integrated digital ecosystems that connect every layer of your business — from people and processes to data, systems, and customers — creating a unified, intelligent operation that scales effortlessly.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5" staggerDelay={0.1}>
          {connectors.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group relative flex flex-col items-center text-center p-7 rounded-2xl bg-white border border-[#DDD8CE]/80 card-hover h-full">
                  <div className="w-14 h-14 rounded-2xl bg-[#0D3B2E] flex items-center justify-center mb-5 group-hover:shadow-lg group-hover:shadow-[#F5A623]/10 transition-all duration-300">
                    <Icon className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <h3 className="font-semibold text-[#1A2E26] text-lg mb-2">{item.label}</h3>
                  <p className="text-sm text-[#5C6B64] leading-relaxed">{item.desc}</p>

                  {/* Connection indicator */}
                  {i < connectors.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 items-center">
                      <div className="w-6 h-px bg-gradient-to-r from-[#F5A623]/20 to-transparent" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F5A623]/20" />
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Core Promise Banner */}
        <AnimatedSection delay={0.3} className="mt-14">
          <div className="relative p-10 lg:p-14 rounded-2xl bg-[#0D3B2E] text-center overflow-hidden noise-overlay">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#F5A623]/10 rounded-full blur-[80px]" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0D3B2E] via-[#0D3B2E]/95 to-[#F5A623]/5" />

            <div className="relative">
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-white/60 mb-3">
                Core Promise
              </p>
              <p className="text-2xl lg:text-4xl font-bold text-white leading-snug max-w-3xl mx-auto">
                Turn business operations into{' '}
                <span className="text-[#F5A623] text-glow">intelligent systems</span>{' '}
                that run faster, cheaper, and smarter.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
