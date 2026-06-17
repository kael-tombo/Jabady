export interface Service {
  id: string;
  icon: string;
  title: string;
  desc: string;
  tag: string;
  detailUrl?: string;
}

export interface Industry {
  icon: string;
  label: string;
  desc: string;
}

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

export interface Automation {
  icon: string;
  title: string;
  desc: string;
  input: string;
  output: string;
  color: string;
}

export interface AICapability {
  icon: string;
  title: string;
  desc: string;
}

export interface ProcessStep {
  icon: string;
  step: string;
  title: string;
  desc: string;
}

export interface ImpactMetric {
  icon: string;
  metric: string;
  suffix: string;
  endValue: number;
  title: string;
  desc: string;
}

export interface CaseStudy {
  icon: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  tags: string[];
  metric: string;
  metricLabel: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  industry: string;
  rating: number;
  avatar?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  companyName: string;
  companyTagline: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsapp: string;
  whatsappLabel: string;
  social: {
    linkedin: string;
    facebook: string;
    instagram: string;
    twitter: string;
  };
  stats: {
    businessesServed: number;
    automationsDeployed: number;
    costReduction: number;
    projectsDelivered: number;
  };
}
