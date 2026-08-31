'use client';

import { AlertTriangle, Unplug, Timer, Bot, Eye } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const painPoints = [
  {
    icon: AlertTriangle,
    title: 'Too many repetitive tasks',
    desc: 'Your team spends countless hours on manual data entry, approvals, reporting, and follow-ups that should be running on autopilot. This drains productivity and morale across every department.',
    accent: 'bg-[#F5A623]/[0.08]',
    iconColor: 'text-[#F5A623]',
  },
  {
    icon: Unplug,
    title: 'Disconnected tools & systems',
    desc: 'Your CRM, email, analytics, accounting, and project management tools operate in complete isolation — no data flows between them, creating information silos and manual transfer work.',
    accent: 'bg-[#F5A623]/[0.08]',
    iconColor: 'text-[#F5A623]',
  },
  {
    icon: Timer,
    title: 'Slow decision-making',
    desc: 'Without real-time data and automated reporting, leadership decisions rely on outdated spreadsheets and guesswork instead of live intelligence — costing time and competitive advantage.',
    accent: 'bg-[#F5A623]/[0.08]',
    iconColor: 'text-[#F5A623]',
  },
  {
    icon: Bot,
    title: 'Lack of automation',
    desc: 'Every workflow — from lead capture to customer onboarding to invoice processing — requires manual human intervention. Nothing runs automatically, creating bottlenecks at every stage.',
    accent: 'bg-[#F5A623]/[0.08]',
    iconColor: 'text-[#F5A623]',
  },
  {
    icon: Eye,
    title: 'No centralized data visibility',
    desc: 'Business data is scattered across dozens of spreadsheets, inboxes, and tools with no single source of truth. Leaders can not see the full picture, leading to blind spots and missed opportunities.',
    accent: 'bg-[#F5A623]/[0.08]',
    iconColor: 'text-[#F5A623]',
  },
];

export default function ProblemStatement() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] -translate-y-1/2 translate-x-1/2" style={{ background: "radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>The Problem</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            Your Business Is Running Too Manually
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            Most growing businesses operate with fragmented systems, manual workflows, and disconnected data. This creates inefficiency, errors, and missed opportunities at every level of the organization — silently draining revenue and growth potential.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {painPoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <StaggerItem key={i}>
                <div className="group relative p-7 rounded-2xl border border-[#DDD8CE] bg-white hover:border-[#DDD8CE] card-hover h-full">
                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F5A623]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${point.accent} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${point.iconColor}`} />
                      </div>
                    </div>
                    <h3 className="font-semibold text-[#1A2E26] text-lg mb-3">{point.title}</h3>
                    <p className="text-sm text-[#5C6B64] leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
