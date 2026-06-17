'use client';

import { useEffect, useRef } from 'react';
import {
  ShoppingBag,
  Home,
  Heart,
  GraduationCap,
  DollarSign,
  Truck,
  Store,
  Rocket,
} from 'lucide-react';

const industries = [
  { icon: ShoppingBag, label: 'E-commerce', desc: 'Automated storefronts, inventory, and customer journeys' },
  { icon: Home, label: 'Real Estate', desc: 'Lead management, property matching, and deal automation' },
  { icon: Heart, label: 'Healthcare', desc: 'Patient workflows, data compliance, and operational systems' },
  { icon: GraduationCap, label: 'Education', desc: 'Learning platforms, student management, and analytics' },
  { icon: DollarSign, label: 'Finance', desc: 'Risk models, compliance automation, and reporting systems' },
  { icon: Truck, label: 'Logistics & Supply Chain', desc: 'Route optimization, tracking, and warehouse automation' },
  { icon: Store, label: 'SMEs & Local Businesses', desc: 'End-to-end digital operations and growth systems' },
  { icon: Rocket, label: 'Digital Entrepreneurs', desc: 'Scalable platforms, funnels, and AI-powered growth' },
];

export default function IndustriesServed() {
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
    <section ref={ref} id="industries" className="section-reveal py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Industries
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            Built for Every Industry
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Our solutions are industry-aware. We understand the unique challenges, regulations, and opportunities in each sector and tailor our systems accordingly.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {industries.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group flex flex-col items-center text-center p-6 rounded-xl border border-gray-100 bg-white hover:border-[#00B8FF]/20 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5F7FA] flex items-center justify-center mb-3 group-hover:bg-[#0B1F3B] transition-colors">
                  <Icon className="w-5 h-5 text-[#0B1F3B] group-hover:text-[#00B8FF] transition-colors" />
                </div>
                <h3 className="font-semibold text-[#111827] mb-1 text-sm">{item.label}</h3>
                <p className="text-xs text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
