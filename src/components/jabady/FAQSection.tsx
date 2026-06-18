'use client';

import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { faqs } from '@/data/content';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-white relative overflow-hidden" aria-labelledby="faq-heading">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] -translate-x-1/2 translate-y-1/2" style={{ background: "radial-gradient(circle, rgba(0,184,255,0.03) 0%, transparent 70%)" }} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <SectionLabel>FAQ</SectionLabel>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Everything you need to know about working with Jabady Consulting. Can&apos;t find what you&apos;re looking for? Book a free consultation and ask us directly.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-gray-100 rounded-2xl px-6 lg:px-8 data-[state=open]:border-[#00B8FF]/20 data-[state=open]:shadow-lg data-[state=open]:shadow-[#00B8FF]/5 transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-[15px] lg:text-base font-semibold text-[#0B1F3B] hover:text-[#00B8FF] py-5 lg:py-6 transition-colors [&>svg]:text-[#00B8FF]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#6B7280] leading-relaxed pb-6 text-sm lg:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="mt-10 text-center">
          <p className="text-[#6B7280] mb-4">Still have questions?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B1F3B] text-white font-semibold rounded-xl hover:bg-[#0B1F3B]/90 transition-all duration-300 text-sm"
          >
            Ask Us Anything
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
