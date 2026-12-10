import type { Testimonial } from './types';

/**
 * TESTIMONIALS — OWNER INPUT REQUIRED.
 *
 * Empty until a client approves a statement in writing. The home page and the
 * Offers page render a testimonials section only when this list has entries,
 * so adding the first real one is all it takes to publish it.
 *
 * Never paraphrase a client into a quote, invent a person, or attach a number
 * the client did not state and approve. integrity.test.ts checks each entry.
 */
export const testimonials: Testimonial[] = [];
