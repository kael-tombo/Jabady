'use client';

import Link from 'next/link';
import { ShoppingBag, Home, Heart, GraduationCap, DollarSign, Truck, Store, Rocket } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const industries = [
  { icon: ShoppingBag, label: 'E-commerce', desc: 'Automated storefronts, inventory management, and customer journey optimization' },
  { icon: Home, label: 'Real Estate', desc: 'Lead management, property matching algorithms, and deal flow automation' },
  { icon: Heart, label: 'Healthcare', desc: 'Patient workflow automation, data compliance, and operational intelligence' },
  { icon: GraduationCap, label: 'Education', desc: 'Learning platforms, student management systems, and enrollment analytics' },
  { icon: DollarSign, label: 'Finance', desc: 'Risk modeling, compliance automation, and real-time reporting systems' },
  { icon: Truck, label: 'Logistics & Supply Chain', desc: 'Route optimization, real-time tracking, and warehouse automation' },
  { icon: Store, label: 'SMEs & Local Businesses', desc: 'End-to-end digital operations and growth automation systems' },
  { icon: Rocket, label: 'Digital Entrepreneurs', desc: 'Scalable platforms, automated funnels, and AI-powered growth engines' },
];

export default function IndustriesServed() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] translate-x-1/2 translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.03) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-3xl mx-auto text-center mb-16">
          <SectionLabel>Industries</SectionLabel>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6">
            Built for Every Industry
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            Our solutions are industry-aware. We understand the unique challenges, regulations, and opportunities in each sector — and tailor our systems to deliver maximum impact where it matters most.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" staggerDelay={0.07}>
          {industries.map((item, i) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={i}>
                <Link href="/industries" className="block group relative flex flex-col items-center text-center p-5 sm:p-7 rounded-2xl border border-[#DDD8CE] bg-white card-hover h-full">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F5A623]/10 to-[#F5A623]/10 flex items-center justify-center mb-4 group-hover:from-[#F5A623]/20 group-hover:to-[#F5A623]/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#F5A623]/10">
                    <Icon className="w-6 h-6 text-[#F5A623] transition-colors duration-300" />
                  </div>
                  <h3 className="font-semibold text-[#1A2E26] mb-1.5">{item.label}</h3>
                  <p className="text-xs text-[#5C6B64] leading-relaxed">{item.desc}</p>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
