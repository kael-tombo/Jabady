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
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Instagram,
    title: 'Facebook & Instagram Lead Capture',
    desc: 'Automatically capture leads from social media ads, DMs, and comments directly into your CRM with instant follow-up triggers.',
    input: 'Social Lead',
    output: 'CRM Entry + Nurture',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    icon: Bot,
    title: 'AI Chatbot Customer Support',
    desc: 'Intelligent chatbots that resolve customer queries, escalate complex issues, and learn from every interaction to continuously improve.',
    input: 'Support Request',
    output: 'Resolved or Escalated',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: RefreshCw,
    title: 'CRM Auto-Updating Pipelines',
    desc: 'Deals, contacts, and activities update automatically based on customer interactions and behaviors — no manual data entry required.',
    input: 'Customer Action',
    output: 'Pipeline Update',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Funnel,
    title: 'Sales Funnel Automation',
    desc: 'Automated lead scoring, nurturing sequences, and handoff workflows from marketing to sales teams — converting more leads with less effort.',
    input: 'New Lead',
    output: 'Qualified Opportunity',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: BarChart3,
    title: 'Auto Reporting Dashboards',
    desc: 'Real-time dashboards that compile data from all sources, generate reports, and alert on anomalies automatically — zero manual reporting.',
    input: 'Raw Data',
    output: 'Live Dashboard',
    color: 'bg-cyan-50 text-cyan-600',
  },
];

function FlowDiagram({ input, output }: { input: string; output: string }) {
  return (
    <div className="flex items-center gap-2 text-xs mt-5 pt-4 border-t border-gray-50">
      <span className="px-2.5 py-1.5 rounded-lg bg-[#0D3B2E]/[0.04] text-[#0D3B2E] font-medium shrink-0">
        {input}
      </span>
      <div className="flex items-center gap-1 flex-1 min-w-0">
        <div className="h-px flex-1 bg-gradient-to-r from-[#0D3B2E]/10 to-[#F5A623]/30" />
        <div className="w-6 h-6 rounded-full bg-[#F5A623]/10 flex items-center justify-center shrink-0">
          <Zap className="w-3 h-3 text-[#F5A623]" />
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-[#F5A623]/30 to-[#0D3B2E]/10" />
      </div>
      <span className="px-2.5 py-1.5 rounded-lg bg-[#F5A623]/[0.06] text-[#F5A623] font-medium shrink-0">
        {output}
      </span>
    </div>
  );
}

export default function AutomationShowcase() {
  return (
    <section id="automation" className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Automation</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            From Manual Work to Fully Automated Systems
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            Every repetitive task in your business is an opportunity for automation. We design systems that work around the clock, so your team can focus on strategy, creativity, and growth instead of manual execution.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {automations.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group p-7 rounded-2xl bg-white border border-gray-100/80 card-hover h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${item.color.split(' ')[0]} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${item.color.split(' ')[1]}`} />
                    </div>
                    <h3 className="font-semibold text-[#1A2E26]">{item.title}</h3>
                  </div>
                  <p className="text-sm text-[#5C6B64] leading-relaxed flex-1">{item.desc}</p>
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
