'use client';

import { Building2, Users, Bot, Share2, ArrowUpRight, ArrowRight } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const caseStudies = [
  {
    icon: Building2,
    title: 'SME Automation Transformation',
    challenge: 'A 50-person services company was drowning in manual invoicing, reporting, and client communication across disconnected tools — losing 20+ hours per week on admin work.',
    solution: 'We built an integrated automation layer connecting their CRM, email, accounting, and project management — with AI-powered reporting and automated client communication flows.',
    result: '65% reduction in manual admin work, 40% faster invoicing, and real-time visibility into all operations across every department.',
    tags: ['Automation', 'CRM Integration', 'Reporting'],
    metric: '65%',
    metricLabel: 'Less Manual Work',
  },
  {
    icon: Users,
    title: 'CRM + Sales Automation System',
    challenge: 'A growing e-commerce brand had 3,000+ leads per month with no automated qualification, scoring, or follow-up system — resulting in massive lead leakage and missed revenue.',
    solution: 'We implemented a full CRM with automated lead scoring, email sequences, pipeline management, and sales intelligence dashboards with real-time performance tracking.',
    result: '3x increase in qualified meetings, 45% improvement in conversion rates, and 24/7 automated lead nurturing that never misses a follow-up.',
    tags: ['Sales Automation', 'CRM', 'Lead Scoring'],
    metric: '3x',
    metricLabel: 'More Qualified Leads',
  },
  {
    icon: Bot,
    title: 'AI Chatbot Deployment',
    challenge: 'A healthcare company was spending $15K/month on customer support with 48-hour average response times and growing ticket volumes that overwhelmed their small team.',
    solution: 'We deployed a custom AI chatbot trained on their knowledge base, integrated with their ticketing and CRM systems, with intelligent escalation to human agents when needed.',
    result: '80% of queries resolved by AI, response times under 30 seconds, and $10K/month in support cost savings while improving satisfaction scores.',
    tags: ['AI Chatbot', 'Customer Support', 'NLP'],
    metric: '80%',
    metricLabel: 'AI Resolution Rate',
  },
  {
    icon: Share2,
    title: 'Social Media Lead Automation',
    challenge: 'A real estate firm was manually tracking leads from Facebook, Instagram, and WhatsApp with no unified pipeline — resulting in lost leads and delayed responses.',
    solution: 'We built automated lead capture from all social channels with instant CRM entry, AI qualification, and automated nurture sequences triggered by engagement signals.',
    result: '500+ leads captured monthly on autopilot, 5x faster response time, and 30% increase in qualified property showings that convert to deals.',
    tags: ['Social Automation', 'Lead Capture', 'WhatsApp'],
    metric: '500+',
    metricLabel: 'Monthly Leads Auto-Captured',
  },
];

export default function CaseStudies() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Case Studies</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            Real Transformations, Real Results
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            Every engagement is a story of transformation. Here are examples of how we have helped businesses move from manual chaos to automated intelligence — with measurable outcomes.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 gap-6" staggerDelay={0.1}>
          {caseStudies.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group relative p-7 lg:p-8 rounded-2xl bg-white border border-[#DDD8CE]/80 card-hover h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#0D3B2E] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#F5A623]" />
                      </div>
                      <h3 className="font-semibold text-[#1A2E26] text-lg">{item.title}</h3>
                    </div>
                    {/* Metric badge */}
                    <div className="text-right shrink-0 ml-4">
                      <p className="text-2xl font-bold text-[#F5A623]">{item.metric}</p>
                      <p className="text-[10px] text-[#5C6B64] font-medium leading-tight">{item.metricLabel}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4 flex-1">
                    <div>
                      <span className="text-[10px] font-bold text-[#5C6B64] uppercase tracking-[0.15em]">Challenge</span>
                      <p className="text-sm text-[#5C6B64] leading-relaxed mt-1">{item.challenge}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#5C6B64] uppercase tracking-[0.15em]">Solution</span>
                      <p className="text-sm text-[#5C6B64] leading-relaxed mt-1">{item.solution}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5A623]/[0.04] border border-[#F5A623]/10">
                      <span className="text-[10px] font-bold text-[#F5A623] uppercase tracking-[0.15em]">Result</span>
                      <p className="text-sm text-[#1A2E26] font-medium leading-relaxed mt-1">{item.result}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-gray-50">
                    {item.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-[#F8F6F1] text-[#5C6B64]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <AnimatedSection className="text-center mt-10">
          <a
            href="/case-studies"
            className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-[#0D3B2E] text-[#0D3B2E] font-semibold rounded-lg hover:bg-[#0D3B2E] hover:text-white transition-all duration-300"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
