'use client';

import { useEffect, useRef } from 'react';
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
} from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'AI & Intelligent Systems',
    desc: 'Design and deploy AI systems that automate decisions, predict outcomes, and enhance operations across your business.',
  },
  {
    icon: TrendingUp,
    title: 'Machine Learning & Predictive Analytics',
    desc: 'Build predictive models that forecast trends, identify risks, and uncover hidden opportunities in your data.',
  },
  {
    icon: Sparkles,
    title: 'Generative AI & LLM Systems',
    desc: 'Implement custom GPT-powered assistants, content generators, and AI copilots tailored to your business workflows.',
  },
  {
    icon: Database,
    title: 'Data Engineering & Architecture',
    desc: 'Design robust data pipelines, warehouses, and architectures that make your data accessible, clean, and actionable.',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence & Analytics',
    desc: 'Create dashboards and reporting systems that turn raw data into real-time business insights and decisions.',
  },
  {
    icon: Code2,
    title: 'Software Engineering & SaaS Platforms',
    desc: 'Build custom software, web apps, and SaaS platforms designed to scale with your business growth.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps Infrastructure',
    desc: 'Architect and manage cloud infrastructure with CI/CD pipelines, monitoring, and auto-scaling capabilities.',
  },
  {
    icon: Workflow,
    title: 'Automation & Workflow Engineering',
    desc: 'Automate repetitive tasks and design intelligent workflows that eliminate bottlenecks and save time.',
  },
  {
    icon: Users,
    title: 'CRM & Sales Systems',
    desc: 'Implement and optimize CRM platforms with automated pipelines, lead scoring, and sales intelligence.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing Automation',
    desc: 'Build automated marketing systems for lead generation, nurturing, and conversion across all channels.',
  },
  {
    icon: Building2,
    title: 'HR & Finance Systems Digitization',
    desc: 'Digitize and automate HR processes, payroll, finance workflows, and compliance reporting systems.',
  },
  {
    icon: Layers,
    title: 'Industry-Specific Solutions',
    desc: 'Custom solutions tailored to the unique challenges and opportunities of your specific industry vertical.',
  },
];

export default function ServicesGrid() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.05 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section ref={ref} id="services" className="section-reveal py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Core Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            12 Domains of Digital Transformation
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            From AI strategy to infrastructure, we cover every dimension of your digital transformation journey. Each service is designed to integrate seamlessly with your existing operations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-xl border border-gray-100 bg-white hover:border-[#00B8FF]/25 hover:shadow-lg hover:shadow-[#00B8FF]/5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-lg bg-[#0B1F3B]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B1F3B] transition-colors">
                  <Icon className="w-5 h-5 text-[#0B1F3B] group-hover:text-[#00B8FF] transition-colors" />
                </div>
                <h3 className="font-semibold text-[#111827] mb-2 text-[15px]">{service.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
