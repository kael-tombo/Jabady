'use client';

import Link from 'next/link';
import { ShoppingBag, Home, Heart, GraduationCap, DollarSign, Truck, Store, Rocket, ArrowRight } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';

const industries = [
  { icon: ShoppingBag, label: 'E-commerce', desc: 'Automated storefronts, inventory management, and customer journey optimization', stat: '4x', statLabel: 'Scale without hiring' },
  { icon: Home, label: 'Real Estate', desc: 'Lead management, property matching algorithms, and deal flow automation', stat: '500+', statLabel: 'Leads auto-captured' },
  { icon: Heart, label: 'Healthcare', desc: 'Patient workflow automation, data compliance, and operational intelligence', stat: '80%', statLabel: 'AI resolution rate' },
  { icon: GraduationCap, label: 'Education', desc: 'Learning platforms, student management systems, and enrollment analytics', stat: '3x', statLabel: 'Enrollment efficiency' },
  { icon: DollarSign, label: 'Finance', desc: 'Risk modeling, compliance automation, and real-time reporting systems', stat: '$200K+', statLabel: 'Annual savings' },
  { icon: Truck, label: 'Logistics', desc: 'Route optimization, real-time tracking, and warehouse automation', stat: '65%', statLabel: 'Less manual work' },
  { icon: Store, label: 'SMEs & Local', desc: 'End-to-end digital operations and growth automation systems', stat: '90%', statLabel: 'Tasks automated' },
  { icon: Rocket, label: 'Digital Entrepreneurs', desc: 'Scalable platforms, automated funnels, and AI-powered growth engines', stat: '$30K', statLabel: 'MRR at launch' },
];

export default function IndustriesServed() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-[#F8F6F1] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] translate-x-1/2 translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)' }} />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(13,59,46,0.04) 0%, transparent 70%)' }} />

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
                <Link href="/industries" className="block group relative flex flex-col p-6 rounded-2xl border border-[#DDD8CE] bg-white card-hover gradient-border h-full">
                  {/* Icon + stat row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F5A623]/[0.08] flex items-center justify-center group-hover:bg-[#F5A623]/15 transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#F5A623]" />
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">{item.stat}</p>
                      <p className="text-[10px] text-[#9CA3AF] font-medium leading-tight">{item.statLabel}</p>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-[#1A2E26] mb-1.5 group-hover:text-[#0D3B2E] transition-colors">{item.label}</h3>
                  <p className="text-xs text-[#5C6B64] leading-relaxed flex-1">{item.desc}</p>

                  {/* Learn more */}
                  <div className="mt-4 flex items-center gap-1 text-[#F5A623] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <span className="text-xs font-semibold">Explore</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* CTA */}
        <AnimatedSection delay={0.3} className="text-center mt-12">
          <Link
            href="/industries"
            className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-[#0D3B2E] text-[#0D3B2E] font-semibold rounded-lg hover:bg-[#0D3B2E] hover:text-white transition-all duration-300"
          >
            View All Industries
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
