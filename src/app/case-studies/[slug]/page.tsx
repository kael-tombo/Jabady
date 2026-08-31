import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { caseStudies, caseStudyDetails } from '@/data/content';
import {
  ArrowLeft, ChevronRight, Target, Zap, TrendingUp, Clock,
  CheckCircle2, Quote, Building2, Users, Wrench, Layers, Cpu, ArrowRight,
} from 'lucide-react';
import Header from '@/components/jabady/Header';
import Footer from '@/components/jabady/Footer';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import {
  AnimatedSection, StaggerContainer, StaggerItem,
} from '@/components/jabady/AnimatedSection';

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.id }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.id === slug);
  if (!cs) return {};

  return {
    title: `${cs.title} — Case Study`,
    description: cs.result,
    alternates: { canonical: `/case-studies/${cs.id}` },
    openGraph: {
      type: 'article',
      title: `${cs.title} — Case Study`,
      description: cs.result,
      url: `https://jabady.com/case-studies/${cs.id}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.id === slug);
  if (!study) notFound();
  const detail = caseStudyDetails[study.id];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${study.title} — Case Study`,
    description: study.result,
    datePublished: '2025-06-15',
    author: { '@type': 'Organization', name: 'Jabady Consulting' },
    publisher: {
      '@type': 'Organization',
      name: 'Jabady Consulting',
      logo: { '@type': 'ImageObject', url: 'https://jabady.com/logo.svg' },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://jabady.com/case-studies/${study.id}`,
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main-content" role="main" className="flex-1 pt-28">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <nav aria-label="Breadcrumb" className="text-sm text-[#5C6B64] flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-[#0D3B2E]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/case-studies" className="hover:text-[#0D3B2E]">Case Studies</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0D3B2E] font-medium truncate">{study.title}</span>
          </nav>
        </div>

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/10 text-[#F5A623] text-xs font-bold uppercase tracking-wide mb-6">
              {study.industry} · {study.duration}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0D3B2E] tracking-tight leading-[1.1] mb-6">
              {study.title}
            </h1>
            <p className="text-xl text-[#5C6B64] leading-relaxed max-w-3xl">
              {detail?.overview || study.challenge}
            </p>
          </AnimatedSection>
        </section>

        {/* Key metric banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <AnimatedSection>
            <div className="bg-gradient-to-br from-[#0D3B2E] to-[#1a5240] rounded-2xl p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute inset-0 grid-pattern opacity-20" />
              <div className="relative">
                <p className="text-sm font-semibold text-[#F5A623] uppercase tracking-wide mb-3">
                  Key Result
                </p>
                <p className="text-5xl sm:text-7xl font-bold text-white mb-3">{study.metric}</p>
                <p className="text-lg text-white/70">{study.metricLabel}</p>
              </div>
            </div>
          </AnimatedSection>
        </section>

        {detail && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 space-y-16">
            {/* Objectives */}
            {detail.objectives && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                    <Target className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0D3B2E]">Objectives</h2>
                </div>
                <ul className="space-y-3">
                  {detail.objectives.map((obj, i) => (
                    <li key={i} className="flex gap-3 text-[#5C6B64] leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Challenge */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#F5A623]" />
                </div>
                <h2 className="text-2xl font-bold text-[#0D3B2E]">The Challenge</h2>
              </div>
              <p className="text-base sm:text-lg text-[#5C6B64] leading-relaxed">{study.challenge}</p>
            </section>

            {/* Approach */}
            {detail.approach && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0D3B2E]">Our Approach</h2>
                </div>
                <ul className="space-y-4">
                  {detail.approach.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#0D3B2E] text-white text-sm font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <p className="text-base text-[#5C6B64] leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Solution */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-[#F5A623]" />
                </div>
                <h2 className="text-2xl font-bold text-[#0D3B2E]">The Solution</h2>
              </div>
              <p className="text-base sm:text-lg text-[#5C6B64] leading-relaxed">{study.solution}</p>
            </section>

            {/* Results breakdown */}
            {detail.resultsBreakdown && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0D3B2E]">Results</h2>
                </div>
                <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {detail.resultsBreakdown.map((r, i) => (
                    <StaggerItem key={i}>
                      <div className="p-5 rounded-xl bg-white border border-[#DDD8CE] text-center">
                        <p className="text-3xl font-bold text-[#F5A623] mb-2">{r.value}</p>
                        <p className="text-xs text-[#5C6B64] leading-snug">{r.label}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
                <p className="mt-6 text-base text-[#5C6B64] leading-relaxed">{study.result}</p>
              </section>
            )}

            {/* Timeline */}
            {detail.timeline && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#0D3B2E]/5 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-[#0D3B2E]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0D3B2E]">Project Timeline</h2>
                </div>
                <div className="space-y-4">
                  {detail.timeline.map((phase, i) => (
                    <div key={i} className="flex gap-4 p-5 rounded-xl bg-[#F8F6F1] border border-[#DDD8CE]">
                      <div className="flex-shrink-0 w-24">
                        <p className="font-bold text-[#0D3B2E]">{phase.phase}</p>
                        <p className="text-xs text-[#F5A623] font-semibold mt-1">{phase.duration}</p>
                      </div>
                      <p className="text-sm text-[#5C6B64] leading-relaxed flex-1">{phase.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tech stack */}
            {detail.techStack && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/10 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#0D3B2E]">Tech Stack</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {detail.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-white text-[#0D3B2E] border border-[#DDD8CE]"
                    >
                      <Cpu className="w-3.5 h-3.5 mr-1.5 text-[#9CA3AF]" />
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Testimonial */}
            {detail.testimonial && (
              <section>
                <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#0D3B2E] to-[#1a5240] text-white">
                  <Quote className="w-10 h-10 text-[#F5A623] mb-4" />
                  <p className="text-xl sm:text-2xl font-medium leading-relaxed mb-6">
                    &ldquo;{detail.testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#F5A623] flex items-center justify-center text-[#0D3B2E] font-bold">
                      {detail.testimonial.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                      <p className="font-semibold">{detail.testimonial.name}</p>
                      <p className="text-sm text-white/60">{detail.testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* Client metadata strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-white border border-[#DDD8CE] flex items-center gap-3">
              <Building2 className="w-5 h-5 text-[#0D3B2E]" />
              <div>
                <p className="text-xs text-[#9CA3AF] font-medium">Industry</p>
                <p className="text-sm font-semibold text-[#0D3B2E]">{study.industry}</p>
              </div>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#DDD8CE] flex items-center gap-3">
              <Users className="w-5 h-5 text-[#0D3B2E]" />
              <div>
                <p className="text-xs text-[#9CA3AF] font-medium">Client</p>
                <p className="text-sm font-semibold text-[#0D3B2E]">{study.clientType}</p>
              </div>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#DDD8CE] flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#0D3B2E]" />
              <div>
                <p className="text-xs text-[#9CA3AF] font-medium">Duration</p>
                <p className="text-sm font-semibold text-[#0D3B2E]">{study.duration}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {study.services && study.services.length > 0 && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
            <h2 className="text-2xl font-bold text-[#0D3B2E] mb-6">Services Used in This Project</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {study.services.map((service) => (
                <Link
                  key={service}
                  href={`/services#${service}`}
                  className="group flex items-center gap-3 p-4 rounded-xl border border-[#DDD8CE] hover:border-[#F5A623]/30 hover:bg-[#F8F6F1]/50 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5A623]/[0.08] flex items-center justify-center flex-shrink-0">
                    <Layers className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors capitalize">
                      {service.replace(/-/g, ' ')}
                    </p>
                    <p className="text-xs text-[#5C6B64]">Learn more about this service</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#F5A623] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <ConversionCTA
          headline="Ready to write your own success story?"
          subtext="Join the businesses that have transformed operations with Jabady Consulting. Book a free consultation and discover what we can achieve together."
          primaryCta={{ label: 'Book Free Consultation', href: '/book-consultation' }}
          secondaryCta={{ label: 'Explore More Case Studies', href: '/case-studies' }}
          variant="navy"
        />
      </main>

      <Footer />
    </div>
  );
}
