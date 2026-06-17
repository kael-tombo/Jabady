'use client';

import { useEffect, useRef } from 'react';
import {
  DollarSign,
  Ban,
  Zap,
  Clock,
  TrendingUp,
  Unlock,
  Heart,
} from 'lucide-react';

const impacts = [
  {
    icon: DollarSign,
    metric: '40–70%',
    title: 'Reduce Operational Costs',
    desc: 'Automate repetitive processes and eliminate manual work, dramatically cutting overhead across departments.',
  },
  {
    icon: Ban,
    metric: '90%+',
    title: 'Eliminate Manual Repetitive Work',
    desc: 'Free your team from data entry, report generation, follow-ups, and other low-value tasks through intelligent automation.',
  },
  {
    icon: Zap,
    metric: '3–5x',
    title: 'Increase Productivity',
    desc: 'Empower every team member with AI tools and automated workflows that multiply their output and effectiveness.',
  },
  {
    icon: Clock,
    metric: 'Real-time',
    title: 'Improve Decision Speed',
    desc: 'Live dashboards and AI-powered insights mean decisions happen in minutes, not days — with data to back them up.',
  },
  {
    icon: TrendingUp,
    metric: '10x',
    title: 'Scale Without Increasing Headcount',
    desc: 'Automated systems handle growth that would otherwise require large team expansions — scale profitably.',
  },
  {
    icon: Unlock,
    metric: '100%',
    title: 'Unlock Hidden Business Efficiency',
    desc: 'Centralized data and process intelligence reveal inefficiencies and opportunities that were previously invisible.',
  },
  {
    icon: Heart,
    metric: 'NPS +30',
    title: 'Improve Customer Experience',
    desc: 'Faster responses, personalized interactions, and 24/7 automated support create exceptional customer satisfaction.',
  },
];

export default function BusinessImpact() {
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
    <section ref={ref} id="impact" className="section-reveal py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Business Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            Measurable Results That Matter
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Our transformations deliver tangible, quantifiable business outcomes. Every system we build is measured against real-world impact metrics — not just technical performance.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {impacts.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group p-6 rounded-xl border border-gray-100 bg-white hover:border-[#00B8FF]/20 hover:shadow-lg hover:shadow-[#00B8FF]/5 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00B8FF]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00B8FF]" />
                  </div>
                  <span className="text-2xl font-bold text-[#0B1F3B]">{item.metric}</span>
                </div>
                <h3 className="font-semibold text-[#111827] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
