'use client';

import { useEffect, useRef } from 'react';
import { Search, PenTool, Code, Zap, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Discovery & Business Audit',
    desc: 'We analyze your current operations, identify inefficiencies, map pain points, and define a clear transformation roadmap aligned with your business goals.',
    color: 'from-[#0B1F3B] to-[#0B1F3B]/80',
  },
  {
    icon: PenTool,
    step: '02',
    title: 'System Architecture Design',
    desc: 'Our architects design integrated systems — data flows, automation layers, AI models, and software components — all mapped to your specific operational needs.',
    color: 'from-[#0B1F3B]/90 to-[#0B1F3B]/70',
  },
  {
    icon: Code,
    step: '03',
    title: 'Development & Integration',
    desc: 'We build and integrate all components — AI models, automation pipelines, dashboards, and platforms — with rigorous testing and quality assurance.',
    color: 'from-[#0B1F3B]/80 to-[#0B1F3B]/60',
  },
  {
    icon: Zap,
    step: '04',
    title: 'Automation Deployment',
    desc: 'We deploy automated workflows, AI systems, and intelligent tools into production — ensuring seamless transition with zero business disruption.',
    color: 'from-[#0B1F3B]/70 to-[#0B1F3B]/50',
  },
  {
    icon: TrendingUp,
    step: '05',
    title: 'Optimization & Scaling',
    desc: 'Post-launch, we continuously monitor, optimize, and scale your systems — adding new capabilities and ensuring peak performance as your business evolves.',
    color: 'from-[#0B1F3B]/60 to-[#0B1F3B]/40',
  },
];

export default function ProcessSection() {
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
    <section ref={ref} id="process" className="section-reveal py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            How We Work
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            A proven, structured methodology that transforms your operations from discovery to deployment — with continuous optimization built in from day one.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00B8FF]/20 via-[#00B8FF]/40 to-[#00B8FF]/20 -translate-y-1/2" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="group relative p-6 rounded-xl bg-white border border-gray-100 hover:border-[#00B8FF]/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#0B1F3B] flex items-center justify-center relative z-10">
                      <Icon className="w-5 h-5 text-[#00B8FF]" />
                    </div>
                    <span className="text-xs font-bold text-[#00B8FF] tracking-wider">{item.step}</span>
                  </div>
                  <h3 className="font-semibold text-[#111827] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
