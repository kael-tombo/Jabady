'use client';

import { useEffect, useRef } from 'react';
import { AlertTriangle, Unplug, Timer, Bot, Eye } from 'lucide-react';

const painPoints = [
  {
    icon: AlertTriangle,
    title: 'Too many repetitive tasks',
    desc: 'Your team spends hours on manual processes that should run automatically.',
  },
  {
    icon: Unplug,
    title: 'Disconnected tools & systems',
    desc: 'Your CRM, email, analytics, and operations run in silos with no data flow.',
  },
  {
    icon: Timer,
    title: 'Slow decision-making',
    desc: 'Without real-time data, decisions rely on guesswork instead of intelligence.',
  },
  {
    icon: Bot,
    title: 'Lack of automation',
    desc: 'Every workflow is manual — from lead capture to reporting to customer follow-ups.',
  },
  {
    icon: Eye,
    title: 'No centralized data visibility',
    desc: 'Business data is scattered across spreadsheets, tools, and inboxes with no single source of truth.',
  },
];

export default function ProblemStatement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section ref={ref} className="section-reveal py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            The Problem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            Your Business Is Running Too Manually
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Most growing businesses operate with fragmented systems, manual workflows, and disconnected data. This creates inefficiency, errors, and missed opportunities at every level of the organization.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <div
                key={i}
                className="group relative p-6 rounded-xl border border-gray-100 hover:border-[#00B8FF]/20 bg-white hover:bg-[#F5F7FA]/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-red-50 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                    <Icon className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#111827] mb-1.5">{point.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
