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
import FAQSection from '@/components/jabady/FAQSection';
import FinalCTA from '@/components/jabady/FinalCTA';
import ContactSection from '@/components/jabady/ContactSection';
import Footer from '@/components/jabady/Footer';
import WhatsAppButton from '@/components/jabady/WhatsAppButton';
import BackToTop from '@/components/jabady/BackToTop';
import { siteConfig } from '@/data/content';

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
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI & Intelligent Systems' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Machine Learning & Predictive Analytics' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Automation & Workflow Engineering' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Data Engineering & Architecture' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Intelligence & Analytics' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Software Engineering & SaaS Platforms' } },
      ],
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

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd />
      <Header />
      <main id="main-content" className="flex-1" role="main">
        <HeroSection />
        <TrustStrip />
        <ProblemStatement />
        <ValueProposition />
        <ServicesGrid />
        <AutomationShowcase />
        <AICapabilities />
        <Testimonials />
        <IndustriesServed />
        <ProcessSection />
        <BusinessImpact />
        <CaseStudies />
        <FAQSection />
        <FinalCTA />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
