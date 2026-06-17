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
import FinalCTA from '@/components/jabady/FinalCTA';
import ContactSection from '@/components/jabady/ContactSection';
import Footer from '@/components/jabady/Footer';
import WhatsAppButton from '@/components/jabady/WhatsAppButton';
import BackToTop from '@/components/jabady/BackToTop';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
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
        <FinalCTA />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
