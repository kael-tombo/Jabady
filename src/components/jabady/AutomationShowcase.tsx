'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Instagram, Bot, RefreshCw, Funnel, BarChart3, ArrowRight, Zap } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const automations = [
  {
    icon: MessageSquare,
    title: 'WhatsApp / Messenger Automation',
    desc: 'Automated conversations, lead qualification, and customer support running 24/7 on messaging platforms — so you never miss an inquiry.',
    input: 'Customer Message',
    output: 'Auto-Response + Lead Tag',
  },
  {
    icon: Instagram,
    title: 'Facebook & Instagram Lead Capture',
    desc: 'Automatically capture leads from social media ads, DMs, and comments directly into your CRM with instant follow-up triggers.',
    input: 'Social Lead',
    output: 'CRM Entry + Nurture',
  },
  {
    icon: Bot,
    title: 'AI Chatbot Customer Support',
    desc: 'Intelligent chatbots that resolve customer queries, escalate complex issues, and learn from every interaction to continuously improve.',
    input: 'Support Request',
    output: 'Resolved or Escalated',
  },
  {
    icon: RefreshCw,
    title: 'CRM Auto-Updating Pipelines',
    desc: 'Deals, contacts, and activities update automatically based on customer interactions and behaviors — no manual data entry required.',
    input: 'Customer Action',
    output: 'Pipeline Update',
  },
  {
    icon: Funnel,
    title: 'Sales Funnel Automation',
    desc: 'Automated lead scoring, nurturing sequences, and handoff workflows from marketing to sales teams — converting more leads with less effort.',
    input: 'New Lead',
    output: 'Qualified Opportunity',
  },
  {
    icon: BarChart3,
    title: 'Auto Reporting Dashboards',
    desc: 'Real-time dashboards that compile data from all sources, generate reports, and alert on anomalies automatically — zero manual reporting.',
    input: 'Raw Data',
    output: 'Live Dashboard',
  },
];

function FlowDiagram({ input, output }: { input: string; output: string }) {
  return (
    <div className="flex items-center gap-2 text-xs mt-5 pt-4 border-t border-[#E4E4E7]/50">
      <span className="px-2.5 py-1.5 rounded-lg bg-[#0A0A0F]/[0.04] text-[#0A0A0F] font-medium shrink-0">
        {input}
      </span>
      <div className="flex items-center gap-1 flex-1 min-w-0">
        <div className="h-px flex-1 bg-gradient-to-r from-[#0A0A0F]/10 to-[#06B6D4]/30" />
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#06B6D4]/15 to-[#8B5CF6]/15 flex items-center justify-center shrink-0">
          <Zap className="w-3 h-3 text-[#06B6D4]" />
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-[#06B6D4]/30 to-[#8B5CF6]/20" />
      </div>
      <span className="px-2.5 py-1.5 rounded-lg bg-[#06B6D4]/[0.06] text-[#06B6D4] font-medium shrink-0">
        {output}
      </span>
    </div>
  );
}

export default function AutomationShowcase() {
  return (
    <section id="automation" className="py-20 lg:py-28 bg-[#0A0A0F] relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute top-0 right-0 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 60%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, transparent 60%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Automation</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
            From Manual Work to Fully Automated Systems
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            Every repetitive task in your business is an opportunity for automation. We design systems that work around the clock, so your team can focus on strategy, creativity, and growth instead of manual execution.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {automations.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group p-7 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:border-[#06B6D4]/30 hover:bg-white/[0.08] transition-all duration-500 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#06B6D4]/15 to-[#8B5CF6]/15 flex items-center justify-center group-hover:from-[#06B6D4]/25 group-hover:to-[#8B5CF6]/25 transition-all duration-300">
                      <Icon className="w-5 h-5 text-[#06B6D4]" />
                    </div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed flex-1 group-hover:text-white/70 transition-colors">{item.desc}</p>
                  <FlowDiagram input={item.input} output={item.output} />
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
