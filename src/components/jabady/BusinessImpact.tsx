'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { DollarSign, Ban, Zap, Clock, TrendingUp, Unlock, Heart } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const impacts = [
  {
    icon: DollarSign,
    metric: '40-70%',
    prefix: '40-',
    suffix: '%',
    endValue: 70,
    title: 'Reduce Operational Costs',
    desc: 'Automate repetitive processes and eliminate manual work, dramatically cutting overhead across departments and freeing budget for growth initiatives.',
  },
  {
    icon: Ban,
    metric: '90%+',
    prefix: '',
    suffix: '%+',
    endValue: 90,
    title: 'Eliminate Manual Repetitive Work',
    desc: 'Free your team from data entry, report generation, follow-ups, and other low-value tasks through intelligent automation that never sleeps.',
  },
  {
    icon: Zap,
    metric: '3-5x',
    prefix: '3-',
    suffix: 'x',
    endValue: 5,
    title: 'Increase Productivity',
    desc: 'Empower every team member with AI tools and automated workflows that multiply their output and effectiveness across all operations.',
  },
  {
    icon: Clock,
    metric: 'Real-time',
    prefix: '',
    suffix: '',
    endValue: 0,
    title: 'Improve Decision Speed',
    desc: 'Live dashboards and AI-powered insights mean decisions happen in minutes, not days — with data to back them up and confidence to act.',
  },
  {
    icon: TrendingUp,
    metric: '10x',
    prefix: '',
    suffix: 'x',
    endValue: 10,
    title: 'Scale Without Increasing Headcount',
    desc: 'Automated systems handle growth that would otherwise require large team expansions — scale profitably without proportional cost increases.',
  },
  {
    icon: Unlock,
    metric: '100%',
    prefix: '',
    suffix: '%',
    endValue: 100,
    title: 'Unlock Hidden Business Efficiency',
    desc: 'Centralized data and process intelligence reveal inefficiencies and opportunities that were previously invisible to leadership and teams.',
  },
  {
    icon: Heart,
    metric: '+30 NPS',
    prefix: '+',
    suffix: ' NPS',
    endValue: 30,
    title: 'Improve Customer Experience',
    desc: 'Faster responses, personalized interactions, and 24/7 automated support create exceptional customer satisfaction and long-term loyalty.',
  },
];

function AnimatedCounter({ metric, value, prefix, suffix, shouldAnimate }: { metric: string; value: number; prefix: string; suffix: string; shouldAnimate: boolean }) {
  const [count, setCount] = useState<number | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || value === 0 || hasAnimated.current) return;
    hasAnimated.current = true;
    // Start from 0 after a brief delay so the transition is visible
    setCount(0);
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
  }, [shouldAnimate, value]);

  // For "Real-time" metric, show the text directly
  if (value === 0) return <span>{metric}</span>;

  // Before animation starts, show the static metric string
  if (count === null) return <span>{metric}</span>;

  // During/after animation, show prefix + count + suffix
  return (
    <span>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function BusinessImpact() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });
  return (
    <section id="impact" className="py-20 lg:py-28 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2" style={{ background: "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] translate-y-1/2 translate-x-1/2" style={{ background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)" }} />

      <div ref={containerRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Business Impact</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-6">
            Measurable Results That Matter
          </h2>
          <p className="text-lg text-[#71717A] leading-relaxed">
            Our transformations deliver tangible, quantifiable business outcomes. Every system we build is measured against real-world impact metrics — not just technical performance, but bottom-line results.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" staggerDelay={0.07}>
          {impacts.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <div className="group p-7 rounded-2xl border border-[#E4E4E7] bg-white card-hover gradient-border h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#06B6D4]/10 to-[#8B5CF6]/10 flex items-center justify-center group-hover:from-[#06B6D4]/20 group-hover:to-[#8B5CF6]/20 transition-all duration-300">
                      <Icon className="w-5 h-5 text-[#06B6D4]" />
                    </div>
                    <span className="text-3xl font-bold text-[#0A0A0F] tracking-tight">
                      <AnimatedCounter metric={item.metric} value={item.endValue} prefix={item.prefix} suffix={item.suffix} shouldAnimate={isInView} />
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#18181B] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#71717A] leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
