'use client';

import Header from '@/components/jabady/Header';
import HeroSection from '@/components/jabady/HeroSection';
import TrustStrip from '@/components/jabady/TrustStrip';
import ProblemStatement from '@/components/jabady/ProblemStatement';
import ValueProposition from '@/components/jabady/ValueProposition';
import ServicesGrid from '@/components/jabady/ServicesGrid';
import AutomationShowcase from '@/components/jabady/AutomationShowcase';
import AICapabilities from '@/components/jabady/AICapabilities';
import Testimonials from '@/components/jabady/Testimonials';
import IndustriesServed from '@/components/jabady/IndustriesServed';
import ProcessSection from '@/components/jabady/ProcessSection';
import BusinessImpact from '@/components/jabady/BusinessImpact';
import CaseStudies from '@/components/jabady/CaseStudies';
import ROICalculator from '@/components/jabady/ROICalculator';
import MaturityAssessment from '@/components/jabady/MaturityAssessment';
import AutomationScanner from '@/components/jabady/AutomationScanner';
import FAQSection from '@/components/jabady/FAQSection';
import ConversionCTA from '@/components/jabady/ConversionCTA';
import Footer from '@/components/jabady/Footer';
import WhatsAppButton from '@/components/jabady/WhatsAppButton';
import BackToTop from '@/components/jabady/BackToTop';
import { AnimatedSection, SectionLabel } from '@/components/jabady/AnimatedSection';
import { siteConfig, serviceCategories, solutions } from '@/data/content';
import { ArrowRight, ArrowUpRight, Sparkles, Users, Zap, TrendingUp, Globe, Shield, Brain } from 'lucide-react';
import Link from 'next/link';

function JsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.companyName,
    description: 'AI, Automation & Digital Transformation Consulting. We help companies transform operations using AI, automation, data, and modern software systems.',
    url: 'https://jabady.com',
    logo: 'https://jabady.com/logo.svg',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'sales',
      availableLanguage: ['English'],
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.facebook,
      siteConfig.social.instagram,
    ],
  };

  const serviceData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Digital Transformation Consulting',
    provider: {
      '@type': 'Organization',
      name: siteConfig.companyName,
    },
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Transformation Services',
      itemListElement: serviceCategories.slice(0, 8).map(cat => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: cat.title },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData) }}
      />
    </>
  );
}

/* Quick Solutions Preview Section */
function SolutionsPreview() {
  return (
    <section className="py-20 bg-[#F8F6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="text-center mb-12">
            <SectionLabel>Solutions</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-4">
              Complete Transformation <span className="text-gradient">Solutions</span>
            </h2>
            <p className="text-lg text-[#5C6B64] max-w-2xl mx-auto">
              End-to-end transformation systems — not just consulting, but fully engineered solutions that deliver measurable results from day one.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.slice(0, 3).map((sol, i) => (
            <AnimatedSection key={sol.id} variant="fadeUp" delay={i * 0.1}>
              <div className="bg-white rounded-xl p-6 border border-[#DDD8CE] hover:shadow-lg hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-[#0D3B2E]/[0.04] flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-[#F5A623]" />
                </div>
                <span className="text-xs font-semibold text-[#F5A623] uppercase tracking-wider mb-2">{sol.category}</span>
                <h3 className="text-xl font-bold text-[#0D3B2E] mb-3">{sol.title}</h3>
                <p className="text-sm text-[#5C6B64] leading-relaxed mb-4 flex-1">{sol.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {sol.outcomes.slice(0, 2).map((outcome, j) => (
                    <span key={j} className="text-xs px-2.5 py-1 bg-[#F5A623]/10 text-[#F5A623] rounded-full font-medium">
                      {outcome}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/solutions#${sol.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D3B2E] hover:text-[#F5A623] transition-colors"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/solutions"
            className="group inline-flex items-center gap-2 px-6 py-3 border-2 border-[#0D3B2E] text-[#0D3B2E] font-semibold rounded-lg hover:bg-[#0D3B2E] hover:text-white transition-all duration-300"
          >
            View All Solutions
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Why Jabady Section */
function WhyJabady() {
  const differentiators = [
    {
      icon: Brain,
      title: 'Strategy + Technology + Execution',
      desc: 'We don\'t just advise — we architect, build, deploy, and optimize. Every engagement delivers working systems, not just slide decks and recommendations that gather dust on shelves.',
    },
    {
      icon: Users,
      title: 'Not an Agency. Not Freelancers.',
      desc: 'We are a transformation partner with a dedicated team of AI specialists, automation architects, data engineers, and software developers who collaborate to deliver integrated solutions.',
    },
    {
      icon: Zap,
      title: 'Speed to Value',
      desc: 'Our 5-phase methodology delivers measurable results in weeks, not months. Most clients see ROI within the first 1-3 months, with full transformation completed in 4-10 weeks.',
    },
    {
      icon: TrendingUp,
      title: 'Proven at Scale',
      desc: '50+ businesses transformed, 200+ automations deployed, 40-70% cost reductions delivered. Our track record speaks for itself — every project is designed for measurable outcomes.',
    },
  ];

  return (
    <section className="py-20 bg-[#F8F6F1] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] -translate-y-1/2 translate-x-1/2" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="text-center mb-12">
            <SectionLabel>Why Jabady</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-4">
              Your Transformation <span className="text-gradient">Partner</span>
            </h2>
            <p className="text-lg text-[#5C6B64] max-w-2xl mx-auto">
              We combine the strategic depth of McKinsey with the technical execution of a world-class engineering team. Not just advice — real, working systems.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {differentiators.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={i} variant="fadeUp" delay={i * 0.1}>
                <div className="flex gap-5 p-6 rounded-2xl bg-white border border-[#DDD8CE] hover:border-[#F5A623]/30 hover:shadow-lg hover:shadow-[#F5A623]/5 transition-all duration-300 group h-full">
                  {/* Numbered icon tile */}
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-[#F5A623]/[0.08] flex items-center justify-center group-hover:bg-[#F5A623]/15 transition-all duration-300">
                      <Icon className="w-7 h-7 text-[#F5A623]" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0D3B2E] text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#0D3B2E] mb-2 group-hover:text-[#F5A623] transition-colors">{item.title}</h3>
                    <p className="text-sm text-[#5C6B64] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* Explore Pages CTA Section */
function ExploreMore() {
  const pages = [
    { label: 'About Us', desc: 'Our story, team & values', href: '/about', icon: Users },
    { label: 'Services', desc: '12 service categories', href: '/services', icon: Brain },
    { label: 'Industries', desc: '10 industry verticals', href: '/industries', icon: Globe },
    { label: 'Solutions', desc: '6 transformation solutions', href: '/solutions', icon: Zap },
    { label: 'Case Studies', desc: 'Real results & impact', href: '/case-studies', icon: TrendingUp },
    { label: 'Resources', desc: 'Guides, tools & templates', href: '/resources', icon: Shield },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="text-center mb-12">
            <SectionLabel>Explore</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-4">
              Dive <span className="text-gradient">Deeper</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {pages.map((page, i) => {
            const Icon = page.icon;
            return (
              <AnimatedSection key={page.href} variant="fadeUp" delay={i * 0.05}>
                <Link
                  href={page.href}
                  className="group flex flex-col items-center text-center p-6 rounded-xl bg-[#F8F6F1] hover:bg-[#0D3B2E] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0D3B2E]/[0.06] group-hover:bg-[#F5A623]/20 flex items-center justify-center mb-3 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-[#0D3B2E] group-hover:text-[#F5A623] transition-colors duration-300" />
                  </div>
                  <span className="text-sm font-bold text-[#0D3B2E] group-hover:text-white transition-colors duration-300 mb-1">
                    {page.label}
                  </span>
                  <span className="text-xs text-[#5C6B64] group-hover:text-white/50 transition-colors duration-300">
                    {page.desc}
                  </span>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <JsonLd />
      <Header />
      <main id="main-content" className="flex-1 relative z-10" role="main">
        <div id="hero"><HeroSection /></div>
        <div id="trust"><TrustStrip /></div>
        <div id="problem"><ProblemStatement /></div>
        <div id="value"><ValueProposition /></div>
        <ServicesGrid />
        <AutomationShowcase />
        <AICapabilities />
        <div id="solutions"><SolutionsPreview /></div>
        <div id="testimonials"><Testimonials /></div>
        <IndustriesServed />
        <ProcessSection />
        <BusinessImpact />
        <WhyJabady />
        <div id="case-studies"><CaseStudies /></div>
        <ROICalculator />
        <AutomationScanner />
        <MaturityAssessment />
        <FAQSection />
        <ExploreMore />
        <div id="conversion"><ConversionCTA /></div>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
