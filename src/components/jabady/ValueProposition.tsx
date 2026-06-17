'use client';

import { useEffect, useRef } from 'react';
import { Users, GitBranch, Database, Settings, HeartHandshake } from 'lucide-react';

const connectors = [
  { icon: Users, label: 'People', desc: 'Empower teams with intelligent tools and workflows that amplify productivity.' },
  { icon: GitBranch, label: 'Processes', desc: 'Automate and optimize business processes from end to end, eliminating bottlenecks.' },
  { icon: Database, label: 'Data', desc: 'Unify data sources into a single source of truth for smarter decisions.' },
  { icon: Settings, label: 'Systems', desc: 'Integrate all tools and platforms into a seamless operational ecosystem.' },
  { icon: HeartHandshake, label: 'Customers', desc: 'Deliver personalized, automated experiences that drive retention and growth.' },
];

export default function ValueProposition() {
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
    <section ref={ref} className="section-reveal py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Our Approach
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            We Turn Operations Into Intelligent Systems
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            We design integrated digital ecosystems that connect every layer of your business — from people and processes to data, systems, and customers — creating a unified, intelligent operation that scales effortlessly.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {connectors.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group relative flex flex-col items-center text-center p-6 rounded-xl bg-white border border-gray-100 hover:border-[#00B8FF]/20 hover:shadow-lg hover:shadow-[#00B8FF]/5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0B1F3B] flex items-center justify-center mb-4 group-hover:bg-[#0B1F3B]/90 transition-colors">
                  <Icon className="w-6 h-6 text-[#00B8FF]" />
                </div>
                <h3 className="font-semibold text-[#111827] text-lg mb-2">{item.label}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                {/* Connection line to next */}
                {i < connectors.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 border-t-2 border-dashed border-[#00B8FF]/20" />
                )}
              </div>
            );
          })}
        </div>

        {/* Visual: Integration flow */}
        <div className="mt-12 p-8 rounded-2xl bg-[#0B1F3B] text-white text-center">
          <p className="text-lg font-medium mb-2">
            Core Promise
          </p>
          <p className="text-2xl lg:text-3xl font-bold text-[#00B8FF]">
            Turn business operations into intelligent systems that run faster, cheaper, and smarter.
          </p>
        </div>
      </div>
    </section>
  );
}
