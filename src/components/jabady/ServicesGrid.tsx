'use client';

import Link from 'next/link';
import {
  Brain,
  TrendingUp,
  Sparkles,
  Database,
  BarChart3,
  Code2,
  Cloud,
  Workflow,
  Users,
  Megaphone,
  Building2,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const services = [
  {
    icon: Brain,
    title: 'AI & Intelligent Systems',
    desc: 'Design and deploy AI systems that automate decisions, predict outcomes, and enhance operations across your business.',
    tag: 'AI',
  },
  {
    icon: TrendingUp,
    title: 'Machine Learning & Predictive Analytics',
    desc: 'Build predictive models that forecast trends, identify risks, and uncover hidden opportunities in your data.',
    tag: 'ML',
  },
  {
    icon: Sparkles,
    title: 'Generative AI & LLM Systems',
    desc: 'Implement custom GPT-powered assistants, content generators, and AI copilots tailored to your business workflows.',
    tag: 'GenAI',
  },
  {
    icon: Database,
    title: 'Data Engineering & Architecture',
    desc: 'Design robust data pipelines, warehouses, and architectures that make your data accessible, clean, and actionable.',
    tag: 'Data',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence & Analytics',
    desc: 'Create dashboards and reporting systems that turn raw data into real-time business insights and decisions.',
    tag: 'BI',
  },
  {
    icon: Code2,
    title: 'Software Engineering & SaaS Platforms',
    desc: 'Build custom software, web apps, and SaaS platforms designed to scale with your business growth.',
    tag: 'SaaS',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps Infrastructure',
    desc: 'Architect and manage cloud infrastructure with CI/CD pipelines, monitoring, and auto-scaling capabilities.',
    tag: 'DevOps',
  },
  {
    icon: Workflow,
    title: 'Automation & Workflow Engineering',
    desc: 'Automate repetitive tasks and design intelligent workflows that eliminate bottlenecks and save time.',
    tag: 'Auto',
  },
  {
    icon: Users,
    title: 'CRM & Sales Systems',
    desc: 'Implement and optimize CRM platforms with automated pipelines, lead scoring, and sales intelligence.',
    tag: 'CRM',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing Automation',
    desc: 'Build automated marketing systems for lead generation, nurturing, and conversion across all channels.',
    tag: 'Mktg',
  },
  {
    icon: Building2,
    title: 'HR & Finance Systems Digitization',
    desc: 'Digitize and automate HR processes, payroll, finance workflows, and compliance reporting systems.',
    tag: 'HR/Fn',
  },
  {
    icon: Layers,
    title: 'Industry-Specific Solutions',
    desc: 'Custom solutions tailored to the unique challenges and opportunities of your specific industry vertical.',
    tag: 'Ind',
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2" style={{ background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] translate-y-1/2 translate-x-1/2" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Core Services</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            12 Domains of Digital Transformation
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            From AI strategy to infrastructure, we cover every dimension of your digital transformation journey. Each service is designed to integrate seamlessly with your existing operations and deliver measurable business outcomes.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" staggerDelay={0.06}>
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={i}>
                <Link href="/services" className="block group relative p-6 rounded-2xl border border-[#DDD8CE] bg-white card-hover gradient-border h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F5A623]/10 to-[#F5A623]/10 flex items-center justify-center group-hover:from-[#F5A623]/20 group-hover:to-[#F5A623]/20 transition-all duration-300">
                      <Icon className="w-5 h-5 text-[#F5A623] group-hover:text-[#F5A623] transition-colors duration-300" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#F5A623]/70 bg-[#F5A623]/8 px-2 py-1 rounded-md">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#1A2E26] mb-2 text-[15px] group-hover:text-[#0D3B2E] transition-colors">{service.title}</h3>
                  <p className="text-sm text-[#5C6B64] leading-relaxed">{service.desc}</p>
                  {/* Learn more arrow */}
                  <div className="mt-4 flex items-center gap-1 text-[#F5A623] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <span className="text-xs font-semibold">Learn more</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
