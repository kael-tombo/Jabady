'use client';

import Link from 'next/link';
import { AnimatedSection, StaggerContainer, StaggerItem, SectionLabel } from './AnimatedSection';
import { ExternalLink, Award, CheckCircle2 } from 'lucide-react';
import { partners } from '@/data/content';
import type { Partner } from '@/types';

const categoryLabels: Record<Partner['category'], string> = {
  automation: 'Automation',
  cloud: 'Cloud',
  ai: 'AI & ML',
  crm: 'CRM',
  data: 'Data',
  dev: 'Development',
};

const categoryColors: Record<Partner['category'], string> = {
  automation: 'text-[#F5A623] bg-[#F5A623]/10',
  cloud: 'text-[#F5A623] bg-[#F5A623]/10',
  ai: 'text-[#F5A623] bg-[#F5A623]/10',
  crm: 'text-[#F5A623] bg-[#F5A623]/10',
  data: 'text-[#F5A623] bg-[#F5A623]/10',
  dev: 'text-[#F5A623] bg-[#F5A623]/10',
};

export default function PartnersSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8F6F1]" aria-labelledby="partners-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp" className="text-center max-w-3xl mx-auto mb-14">
          <SectionLabel>Partners & Technology</SectionLabel>
          <h2
            id="partners-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3B2E] tracking-tight mb-6"
          >
            The stack we build on
          </h2>
          <p className="text-lg text-[#5C6B64] leading-relaxed">
            We are certified partners with the platforms we deploy — and deeply familiar with
            the ones we integrate. Our team invests in certifications because depth of knowledge
            directly translates to faster delivery and better outcomes for our clients.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {partners.map((p) => {
            const color = categoryColors[p.category];
            return (
              <StaggerItem key={p.name}>
                <a
                  href={p.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full block bg-white rounded-2xl border border-[#DDD8CE] p-6 hover:border-[#F5A623]/40 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-bold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors">
                          {p.name}
                        </h3>
                        {p.certified && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F5A623]/10 text-[#F5A623] border border-[#F5A623]/20">
                            <Award className="w-2.5 h-2.5" />
                            Certified
                          </span>
                        )}
                      </div>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${color}`}
                      >
                        {categoryLabels[p.category]}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#F5A623] transition-colors flex-shrink-0" />
                  </div>
                  <p className="text-sm text-[#5C6B64] leading-relaxed">{p.description}</p>
                </a>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <AnimatedSection variant="fadeUp" delay={0.2} className="mt-12 text-center">
          <p className="text-sm text-[#5C6B64] mb-4">
            Every partnership means deeper technical expertise, faster onboarding, and direct
            access to platform engineering teams when we need it.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300"
          >
            <CheckCircle2 className="w-4 h-4" />
            Discuss your stack
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
