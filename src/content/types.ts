/**
 * Content model for the JABADY site.
 *
 * All copy lives in src/content/*. Pages render content, they do not own it.
 * Strings are plain English today; the shape is locale-ready: when a French
 * edition is added, each module can export a `Record<Locale, T>` without
 * changing the page components that consume `T`.
 */

import type { ProjectType } from '@/lib/contact-schema';

export type Locale = 'en' | 'fr';

export type IconName =
  | 'brain' | 'database' | 'code' | 'workflow' | 'server' | 'factory'
  | 'layers' | 'shield' | 'chart' | 'network' | 'users' | 'message'
  | 'compass' | 'gauge' | 'cpu' | 'file' | 'flask' | 'building' | 'globe'
  | 'bot' | 'atom' | 'zap' | 'radar' | 'sparkles';

export interface CapabilityDomain {
  slug: string;
  code: string; // A–F index used in the visual system
  icon: IconName;
  title: string;
  pillar: BrandPillarId;
  summary: string;
  description: string;
  disciplines: { name: string; detail: string }[];
  problems: string[];
  deliverables: string[];
  stack: string[];
  relatedSolutions: string[]; // solution slugs
}

export type BrandPillarId = (typeof import('../ecosystem/pillars').pillars)[number][0] | 'consulting' | 'intelligence' | 'technology' | 'labs';

export interface BrandPillar {
  id: BrandPillarId;
  name: string;
  scope: string;
}

export interface Solution {
  slug: string;
  icon: IconName;
  title: string;
  summary: string;
  problem: string;
  impact: string[];
  approach: string;
  architecture: { layer: string; detail: string }[];
  components: string[];
  implementation: { phase: string; detail: string }[];
  outcomes: string[]; // measurable outcome *categories* — never promised numbers
  engagement: string; // engagement slug
  capabilities: string[]; // capability slugs
}

export interface IndustryFamily {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  sectors: { name: string; focus: string }[];
  challenges: string[];
  capabilities: string[];
}

export interface Engagement {
  slug: string;
  title: string;
  audience: string;
  problem: string;
  deliverables: string[];
  boundaries: string[];
  stages: string[];
  models: EngagementModel[];
}

export type EngagementModel =
  | 'Strategic assessment'
  | 'Architecture & technical advisory'
  | 'Proof of concept'
  | 'MVP development'
  | 'Production implementation'
  | 'Dedicated engineering'
  | 'Managed operations';

/** A fixed-scope, fixed-duration package a buyer can commission after one call. */
export interface Offer {
  slug: string;
  title: string;
  duration: string;
  summary: string;
  forWho: string;
  /** What exists at the end, stated as a deliverable, never as a promised number. */
  outcome: string;
  includes: string[];
  youProvide: string[];
  notIncluded: string[];
  /** The early stopping point, so the buyer never pays for a doomed build. */
  exit: string;
  projectType: ProjectType;
  solution?: string;
  demonstration?: string;
  /** Industry family ids where this offer is a natural first step. */
  industries: string[];
}

/**
 * A client statement. Publish only with the client's written permission;
 * `named` shows the person and organization, `anonymized` shows role and sector only.
 */
export interface Testimonial {
  quote: string;
  person: string;
  role: string;
  organization: string;
  sector: string;
  permission: 'named' | 'anonymized';
  /** ISO date the client approved the wording. */
  approvedOn: string;
  offer?: string;
}

export type ProductStatus ='available' | 'active-development' | 'research' | 'roadmap';

export interface Product {
  name: string;
  category: string;
  description: string;
  targetCustomer: string;
  problem: string;
  status: ProductStatus;
  capabilities: string[];
  cta: { label: string; href: string };
}

export type DemonstrationKind =
  | 'Client delivery'
  | 'Internal project'
  | 'Prototype'
  | 'Research project'
  | 'Illustrative scenario';

export interface Demonstration {
  slug: string;
  title: string;
  kind: DemonstrationKind;
  domain: string;
  summary: string;
  architecture: string[];
  whatItShows: string[];
  /** Insights article slug that explains the engineering behind this scenario. */
  article?: string;
  /** Solution slug this scenario illustrates. */
  solution?: string;
  /** Frontier area slug, for scenarios that explore a direction we do not yet offer. */
  frontier?: string;
}

export interface ArticleBlock {
  type: 'h2' | 'p' | 'list' | 'note';
  text?: string;
  items?: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  /** Search-result description, at most 160 characters. Falls back to the excerpt when it is short enough. */
  description?: string;
  category: InsightCategory;
  date: string; // ISO date
  readingMinutes: number;
  /** Capability and solution slugs this article is relevant to; it is listed as related reading on those pages. */
  capabilities?: string[];
  solutions?: string[];
  /** Frontier area slugs; listed as related reading on those area pages. */
  frontier?: string[];
  body: ArticleBlock[];
}

export type InsightCategory =
  | 'Engineering'
  | 'Enterprise AI'
  | 'Industrial Intelligence'
  | 'Data & Machine Learning'
  | 'Technology Strategy'
  | 'Research'
  | 'Case Studies';

export interface FAQ {
  question: string;
  answer: string;
  /** Optional page to read next; shown under the answer. */
  link?: { label: string; href: string };
}

/**
 * How far a frontier area is from being something a client can buy.
 * - delivering: offered today, by people who have done it.
 * - extending: a direct extension of capabilities delivered today; parts are available now.
 * - exploring: a research direction; not offered as a service.
 * Change a status only when it becomes true (see content/frontier.ts).
 */
export type FrontierStatus = 'delivering' | 'extending' | 'exploring';

export interface FrontierArea {
  slug: string;
  icon: IconName;
  title: string;
  summary: string;
  status: FrontierStatus;
  /** Why this matters over the next five to ten years. No market statistics. */
  whyItMatters: string;
  /** Where the work concentrates. */
  focus: { name: string; detail: string }[];
  /** Capability slugs this area grows out of. */
  buildsOn: string[];
  /** Industry family ids where it applies. */
  industries: string[];
  /** Stated intentions, not promises: what is true now, the next step, the longer-term goal. */
  path: { now: string; next: string; later: string };
}
