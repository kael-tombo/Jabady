'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { DollarSign, Ban, Zap, Clock, TrendingUp, Unlock, Heart } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const impacts = [
  {
    icon: DollarSign,
    metric: '40-70%',
    suffix: '',
    endValue: 70,
    title: 'Reduce Operational Costs',
    desc: 'Automate repetitive processes and eliminate manual work, dramatically cutting overhead across departments and freeing budget for growth initiatives.',
  },
  {
    icon: Ban,
    metric: '90%+',
    suffix: '',
    endValue: 90,
    title: 'Eliminate Manual Repetitive Work',
    desc: 'Free your team from data entry, report generation, follow-ups, and other low-value tasks through intelligent automation that never sleeps.',
  },
  {
    icon: Zap,
    metric: '3-5x',
    suffix: 'x',
    endValue: 5,
    title: 'Increase Productivity',
    desc: 'Empower every team member with AI tools and automated workflows that multiply their output and effectiveness across all operations.',
  },
  {
    icon: Clock,
    metric: 'Real-time',
    suffix: '',
    endValue: 0,
    title: 'Improve Decision Speed',
    desc: 'Live dashboards and AI-powered insights mean decisions happen in minutes, not days — with data to back them up and confidence to act.',
  },
  {
    icon: TrendingUp,
    metric: '10x',
    suffix: 'x',
    endValue: 10,
    title: 'Scale Without Increasing Headcount',
    desc: 'Automated systems handle growth that would otherwise require large team expansions — scale profitably without proportional cost increases.',
  },
  {
    icon: Unlock,
    metric: '100%',
    suffix: '',
    endValue: 100,
    title: 'Unlock Hidden Business Efficiency',
    desc: 'Centralized data and process intelligence reveal inefficiencies and opportunities that were previously invisible to leadership and teams.',
  },
  {
    icon: Heart,
    metric: '+30',
    suffix: ' NPS',
    endValue: 30,
    title: 'Improve Customer Experience',
    desc: 'Faster responses, personalized interactions, and 24/7 automated support create exceptional customer satisfaction and long-term loyalty.',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || value === 0) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  if (value === 0) return <span>Real-time</span>;

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function BusinessImpact() {
  return (
    <section id="impact" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2" style={{ background: "radial-gradient(circle, rgba(0,184,255,0.03) 0%, transparent 70%)" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Business Impact</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-6">
            Measurable Results That Matter
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Our transformations deliver tangible, quantifiable business outcomes. Every system we build is measured against real-world impact metrics — not just technical performance, but bottom-line results.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" staggerDelay={0.07}>
          {impacts.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group p-7 rounded-2xl border border-gray-100 bg-white card-hover gradient-border h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#00B8FF]/[0.08] flex items-center justify-center group-hover:bg-[#00B8FF]/15 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-[#00B8FF]" />
                    </div>
                    <span className="text-3xl font-bold text-[#0B1F3B] tracking-tight">
                      <AnimatedCounter value={item.endValue} suffix={item.suffix} />
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#111827] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
