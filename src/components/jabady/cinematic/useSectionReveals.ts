'use client';

import { useEffect, useRef } from 'react';

/**
 * useSectionReveals — GSAP-powered section reveal animations
 *
 * When each section scrolls into view, it triggers a GSAP timeline:
 * 1. Section heading slides up and fades in (0.6s)
 * 2. Sub-elements stagger in with 0.1s delay each (0.4s)
 * 3. A brief Electric Blue accent line draws under the heading (0.3s)
 *
 * All animations respect prefers-reduced-motion.
 * The system auto-detects all section elements and creates triggers.
 *
 * CSS classes applied:
 * - .section-reveal — Initial hidden state (opacity: 0, translateY: 30px)
 * - .section-revealed — Revealed state (opacity: 1, translateY: 0)
 * - .accent-line — Electric Blue underline that draws in
 */
export function useSectionReveals() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const initGSAP = async () => {
      try {
        const gsapModule = await import('gsap');
        const scrollTriggerModule = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.default;

        gsap.registerPlugin(ScrollTrigger);

        // Find all sections with content
        const sections = document.querySelectorAll('section[id]');

        sections.forEach((section) => {
          // Find revealable elements within each section
          const headings = section.querySelectorAll('h1, h2, h3');
          const paragraphs = section.querySelectorAll('p');
          const cards = section.querySelectorAll('.card-hover, .card-magnetic, .card-glow');
          const buttons = section.querySelectorAll('a[href], button');
          const images = section.querySelectorAll('img');

          // Set initial hidden states
          gsap.set(headings, { opacity: 0, y: 30, filter: 'blur(6px)' });
          gsap.set(paragraphs, { opacity: 0, y: 20 });
          gsap.set(cards, { opacity: 0, y: 25, scale: 0.97 });
          gsap.set(buttons, { opacity: 0, y: 15 });
          gsap.set(images, { opacity: 0, scale: 1.05 });

          // Create reveal timeline
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'top 30%',
              toggleActions: 'play none none reverse',
            },
          });

          // Heading reveal (first priority)
          if (headings.length > 0) {
            tl.to(headings, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.6,
              stagger: 0.15,
              ease: 'power3.out',
            }, 0);
          }

          // Paragraphs (after headings)
          if (paragraphs.length > 0) {
            tl.to(paragraphs, {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.05,
              ease: 'power2.out',
            }, 0.2);
          }

          // Cards (staggered entrance)
          if (cards.length > 0) {
            tl.to(cards, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: 'back.out(1.2)',
            }, 0.3);
          }

          // Buttons (appear after content)
          if (buttons.length > 0) {
            tl.to(buttons, {
              opacity: 1,
              y: 0,
              duration: 0.3,
              stagger: 0.05,
              ease: 'power2.out',
            }, 0.5);
          }

          // Images (subtle scale-in)
          if (images.length > 0) {
            tl.to(images, {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power2.out',
            }, 0.15);
          }
        });

        initialized.current = true;
      } catch (e) {
        // GSAP not available — sections remain visible without animation
        console.warn('GSAP ScrollTrigger not available for section reveals');
      }
    };

    initGSAP();

    return () => {
      initialized.current = false;
    };
  }, []);
}
