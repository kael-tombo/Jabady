'use client';

import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { faqs } from '@/data/content';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';

export default function FAQSection() {
  // JSON-LD FAQPage schema for rich Google results
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white relative overflow-hidden" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] -translate-x-1/2 translate-y-1/2" style={{ background: "radial-gradient(circle, rgba(245,166,35,0.03) 0%, transparent 70%)" }} />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <SectionLabel>FAQ</SectionLabel>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A0A0F] tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-[#71717A] leading-relaxed">
            Everything you need to know about working with Jabady Consulting. Can&apos;t find what you&apos;re looking for? Book a free consultation and ask us directly.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white border border-gray-100 rounded-2xl px-6 lg:px-8 data-[state=open]:border-[#06B6D4]/20 data-[state=open]:shadow-lg data-[state=open]:shadow-[#06B6D4]/5 hover:border-[#06B6D4]/15 hover:shadow-md hover:shadow-[#06B6D4]/5 transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-[15px] lg:text-base font-semibold text-[#0A0A0F] hover:text-[#06B6D4] py-5 lg:py-6 transition-colors [&>svg]:text-[#06B6D4] hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#71717A] leading-relaxed pb-6 text-sm lg:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>

        <AnimatedSection delay={0.3} className="mt-10 text-center">
          <p className="text-[#71717A] mb-4">Still have questions?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A0A0F] text-white font-semibold rounded-xl hover:bg-[#0A0A0F]/90 transition-all duration-300 text-sm"
          >
            Ask Us Anything
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
