// ============================================================
// JABADY CONSULTING — Complete Type System
// ============================================================

// --- Core Site Config ---
export interface SiteConfig {
  companyName: string;
  companyTagline: string;
  companySlogan: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsapp: string;
  whatsappLabel: string;
  address: string;
  social: {
    linkedin: string;
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
  };
  stats: {
    businessesServed: number;
    automationsDeployed: number;
    costReduction: number;
    projectsDelivered: number;
    teamMembers: number;
    countriesServed: number;
    clientRetentionRate: number;
  };
}

// --- Navigation ---
export interface NavLink {
  label: string;
  href: string;
  children?: MegaMenuItem[];
}

export interface MegaMenuItem {
  label: string;
  href: string;
  desc?: string;
  icon?: string;
  tag?: string;
}

// --- Services ---
export interface Service {
  id: string;
  icon: string;
  title: string;
  desc: string;
  tag: string;
  detailUrl?: string;
  features?: string[];
  longDesc?: string;
}

export interface ServiceCategory {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  desc: string;
  color: string;
  services: ServiceSubItem[];
}

export interface ServiceSubItem {
  title: string;
  desc: string;
  icon: string;
}

// --- Industries ---
export interface Industry {
  id: string;
  icon: string;
  label: string;
  desc: string;
  challenges?: string[];
  solutions?: string[];
  stats?: { label: string; value: string }[];
}

// --- Solutions ---
export interface Solution {
  id: string;
  icon: string;
  title: string;
  desc: string;
  category: string;
  features: string[];
  outcomes: string[];
  relatedServices: string[];
}

// --- Pain Points & Value ---
export interface PainPoint {
  icon: string;
  title: string;
  desc: string;
  accent: string;
  iconColor: string;
}

export interface Connector {
  icon: string;
  label: string;
  desc: string;
}

// --- Automation ---
export interface Automation {
  icon: string;
  title: string;
  desc: string;
  input: string;
  output: string;
  color: string;
}

// --- AI Capabilities ---
export interface AICapability {
  icon: string;
  title: string;
  desc: string;
}

// --- Process ---
export interface ProcessStep {
  icon: string;
  step: string;
  title: string;
  desc: string;
}

// --- Impact ---
export interface ImpactMetric {
  icon: string;
  metric: string;
  suffix: string;
  endValue: number;
  title: string;
  desc: string;
}

// --- Case Studies ---
export interface CaseStudy {
  id: string;
  icon: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  industry?: string;
  services?: string[];
  duration?: string;
  clientType?: string;
}

// --- Testimonials ---
export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  industry: string;
  rating: number;
  avatar?: string;
  company?: string;
}

// --- FAQ ---
export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

// --- Team ---
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  avatar?: string;
  linkedin?: string;
}

// --- Blog ---
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image?: string;
  tags: string[];
}

// --- Resources ---
export interface Resource {
  id: string;
  title: string;
  desc: string;
  type: 'guide' | 'tool' | 'template' | 'report' | 'checklist';
  category: string;
  icon: string;
  downloadUrl?: string;
}

// --- Breadcrumb ---
export interface BreadcrumbItem {
  label: string;
  href: string;
}

// --- ROI Calculator ---
export interface ROIInputs {
  employees: number;
  avgSalary: number;
  manualHoursPerWeek: number;
  currentToolCosts: number;
  errorRatePercent: number;
}

export interface ROIResults {
  annualSavings: number;
  hoursRecovered: number;
  errorReduction: number;
  productivityGain: number;
  paybackMonths: number;
  threeYearROI: number;
}

// --- Maturity Assessment ---
export interface MaturityQuestion {
  id: string;
  question: string;
  category: string;
  options: { label: string; score: number }[];
}

export interface MaturityResult {
  level: string;
  score: number;
  maxScore: number;
  description: string;
  recommendations: string[];
  nextSteps: string[];
}

// --- Page Metadata ---
export interface PageMeta {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}
