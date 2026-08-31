'use client';

import { motion } from 'framer-motion';
import { Search, PenTool, Code, Zap, TrendingUp } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Discovery & Business Audit',
    desc: 'We analyze your current operations, identify inefficiencies, map pain points, and define a clear transformation roadmap aligned with your business goals and growth trajectory.',
  },
  {
    icon: PenTool,
    step: '02',
    title: 'System Architecture Design',
    desc: 'Our architects design integrated systems — data flows, automation layers, AI models, and software components — all mapped to your specific operational needs and future scale.',
  },
  {
    icon: Code,
    step: '03',
    title: 'Development & Integration',
    desc: 'We build and integrate all components — AI models, automation pipelines, dashboards, and platforms — with rigorous testing and quality assurance at every stage.',
  },
  {
    icon: Zap,
    step: '04',
    title: 'Automation Deployment',
    desc: 'We deploy automated workflows, AI systems, and intelligent tools into production — ensuring seamless transition with zero business disruption and full team adoption.',
  },
  {
    icon: TrendingUp,
    step: '05',
    title: 'Optimization & Scaling',
    desc: 'Post-launch, we continuously monitor, optimize, and scale your systems — adding new capabilities and ensuring peak performance as your business evolves and grows.',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Our Process</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            How We Work
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            A proven, structured methodology that transforms your operations from discovery to deployment — with continuous optimization built in from day one.
          </p>
        </AnimatedSection>

        {/* Desktop: Horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-[52px] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#F5A623]/20 to-transparent" />

          <StaggerContainer className="grid lg:grid-cols-5 gap-6" staggerDelay={0.1}>
            {steps.map((item, i) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={i}>
                  <div className="group relative text-center">
                    {/* Step number circle */}
                    <div className="relative mx-auto mb-6">
                      <div className="w-[84px] h-[84px] rounded-2xl bg-gradient-to-br from-[#F5A623]/10 to-[#F5A623]/10 border-2 border-[#F5A623]/20 group-hover:border-[#F5A623]/40 group-hover:from-[#F5A623]/20 group-hover:to-[#F5A623]/20 flex items-center justify-center mx-auto transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#F5A623]/15">
                        <Icon className="w-7 h-7 text-[#F5A623] transition-colors duration-300" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-[#F5A623] to-[#F5A623] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-semibold text-[#1A2E26] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#5C6B64] leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#DDD8CE] flex items-center justify-center shrink-0 shadow-sm">
                      <Icon className="w-5 h-5 text-[#0D3B2E]" />
                    </div>
                    {i < steps.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-[#F5A623]/20 to-transparent mt-3" />
                    )}
                  </div>
                  <div className="pb-6">
                    <span className="text-xs font-bold text-[#F5A623] tracking-wider mb-1 block">STEP {item.step}</span>
                    <h3 className="font-semibold text-[#1A2E26] mb-1.5">{item.title}</h3>
                    <p className="text-sm text-[#5C6B64] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
