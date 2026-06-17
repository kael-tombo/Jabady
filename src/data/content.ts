import type {
  SiteConfig, NavLink, Service, ServiceCategory, Industry, Solution,
  PainPoint, Connector, Automation, AICapability, ProcessStep,
  ImpactMetric, CaseStudy, Testimonial, FAQ, TeamMember,
  BlogPost, Resource, BreadcrumbItem, PageMeta, MaturityQuestion,
} from '@/types';

// ============================================================
// SITE CONFIG
// ============================================================
export const siteConfig: SiteConfig = {
  companyName: 'Jabady Consulting',
  companyTagline: 'AI · Automation · Digital Transformation',
  companySlogan: 'Build Smarter. Grow Faster.',
  phone: '+1 (234) 567-890',
  phoneHref: 'tel:+1234567890',
  email: 'contact@jabady.com',
  whatsapp: 'https://wa.me/1234567890',
  whatsappLabel: 'Chat with us on WhatsApp',
  address: 'Nairobi, Kenya — Serving clients globally',
  social: {
    linkedin: 'https://linkedin.com/company/jabady',
    facebook: 'https://facebook.com/jabady',
    instagram: 'https://instagram.com/jabady',
    twitter: 'https://twitter.com/jabady',
    youtube: 'https://youtube.com/@jabady',
  },
  stats: {
    businessesServed: 50,
    automationsDeployed: 200,
    costReduction: 65,
    projectsDelivered: 120,
    teamMembers: 25,
    countriesServed: 12,
    clientRetentionRate: 95,
  },
};

// ============================================================
// NAVIGATION — Mega Menu Architecture
// ============================================================
export const navLinks: NavLink[] = [
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'AI & Intelligent Systems', href: '/services#ai-systems', desc: 'AI Assistants, Agents, Copilots & Decision Systems', icon: 'Brain', tag: 'AI' },
      { label: 'Generative AI', href: '/services#generative-ai', desc: 'Enterprise GPT, RAG Platforms & Knowledge Assistants', icon: 'Sparkles', tag: 'GenAI' },
      { label: 'Machine Learning', href: '/services#machine-learning', desc: 'Predictive Analytics, Forecasting & Recommendation Engines', icon: 'TrendingUp', tag: 'ML' },
      { label: 'Data Engineering', href: '/services#data-engineering', desc: 'ETL Pipelines, Data Warehouses & Real-Time Systems', icon: 'Database', tag: 'Data' },
      { label: 'Business Intelligence', href: '/services#bi-analytics', desc: 'Dashboards, KPI Systems & Executive Analytics', icon: 'BarChart3', tag: 'BI' },
      { label: 'Software Engineering', href: '/services#software-engineering', desc: 'Web Apps, SaaS Platforms & Enterprise Systems', icon: 'Code2', tag: 'SaaS' },
      { label: 'Automation', href: '/services#automation', desc: 'n8n, Make, Zapier & Workflow Automation', icon: 'Workflow', tag: 'Auto' },
      { label: 'Social Selling Systems', href: '/services#social-selling', desc: 'Facebook, WhatsApp, Instagram & LinkedIn Automation', icon: 'Share2', tag: 'Social' },
      { label: 'Cloud & Infrastructure', href: '/services#cloud-devops', desc: 'AWS, Azure, GCP, DevOps & Kubernetes', icon: 'Cloud', tag: 'Cloud' },
      { label: 'Digital Transformation', href: '/services#digital-transformation', desc: 'Process Optimization & Transformation Roadmaps', icon: 'Rocket', tag: 'DX' },
      { label: 'Industry Solutions', href: '/industries', desc: 'Tailored solutions for 10+ industry verticals', icon: 'Layers', tag: 'Industry' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'E-Commerce', href: '/industries#ecommerce', desc: 'Automated storefronts & customer journey optimization', icon: 'ShoppingBag' },
      { label: 'Real Estate', href: '/industries#real-estate', desc: 'Lead management & deal flow automation', icon: 'Home' },
      { label: 'Healthcare', href: '/industries#healthcare', desc: 'Patient workflows & compliance automation', icon: 'Heart' },
      { label: 'Education', href: '/industries#education', desc: 'Learning platforms & enrollment analytics', icon: 'GraduationCap' },
      { label: 'Finance', href: '/industries#finance', desc: 'Risk modeling & real-time reporting', icon: 'DollarSign' },
      { label: 'Logistics', href: '/industries#logistics', desc: 'Route optimization & warehouse automation', icon: 'Truck' },
      { label: 'Manufacturing', href: '/industries#manufacturing', desc: 'Production monitoring & supply chain intelligence', icon: 'Factory' },
      { label: 'Retail', href: '/industries#retail', desc: 'Inventory automation & POS integration', icon: 'Store' },
      { label: 'Hospitality', href: '/industries#hospitality', desc: 'Booking automation & guest experience systems', icon: 'UtensilsCrossed' },
      { label: 'NGOs', href: '/industries#ngo', desc: 'Donor management & impact reporting', icon: 'Globe' },
    ],
  },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// ============================================================
// SERVICE CATEGORIES (11 Categories with sub-services)
// ============================================================
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'ai-systems',
    icon: 'Brain',
    title: 'AI & Intelligent Systems',
    tagline: 'Autonomous intelligence for every business function',
    desc: 'We design and deploy AI systems that automate decisions, predict outcomes, and enhance operations across your entire business — from customer-facing applications to back-office operations.',
    color: 'from-violet-500 to-purple-600',
    services: [
      { title: 'AI Assistants', desc: 'Custom AI assistants that help teams work smarter with contextual intelligence and natural language interfaces.', icon: 'MessageSquare' },
      { title: 'AI Agents', desc: 'Autonomous agents that execute multi-step tasks, monitor systems, and take corrective action without human intervention.', icon: 'Bot' },
      { title: 'AI Copilots', desc: 'Embedded AI that works alongside your team in their daily tools — writing, analyzing, coding, and deciding faster.', icon: 'Cpu' },
      { title: 'Conversational AI', desc: 'Natural language interfaces for customer support, internal helpdesks, and knowledge access across your organization.', icon: 'MessagesSquare' },
      { title: 'AI Automation', desc: 'AI-powered automation that learns from patterns and continuously improves workflows without manual configuration.', icon: 'Zap' },
      { title: 'Decision Systems', desc: 'Rule-based and AI-powered engines that automate routine decisions, approvals, and intelligent routing across operations.', icon: 'GitBranch' },
      { title: 'Multi-Agent Systems', desc: 'Coordinated AI agent networks that handle complex, multi-step business processes with intelligent handoffs and oversight.', icon: 'Network' },
    ],
  },
  {
    id: 'generative-ai',
    icon: 'Sparkles',
    title: 'Generative AI',
    tagline: 'Enterprise-grade generative intelligence',
    desc: 'We implement custom generative AI systems — from enterprise GPT deployments to RAG platforms — that create content, answer questions, and generate insights from your proprietary data securely and at scale.',
    color: 'from-pink-500 to-rose-600',
    services: [
      { title: 'Enterprise GPT Systems', desc: 'Custom GPT deployments trained on your business data with enterprise security, access controls, and audit trails.', icon: 'BrainCircuit' },
      { title: 'Internal Knowledge Assistants', desc: 'AI-powered assistants that give every employee instant access to company knowledge, policies, and documentation.', icon: 'BookOpen' },
      { title: 'AI Content Systems', desc: 'Automated content generation for marketing, sales, and communications — consistent, on-brand, and scalable.', icon: 'PenTool' },
      { title: 'AI Search Systems', desc: 'Intelligent search across all your company data with natural language queries and contextual results.', icon: 'Search' },
      { title: 'RAG Platforms', desc: 'Retrieval-Augmented Generation systems that combine your proprietary data with LLM capabilities for accurate, grounded responses.', icon: 'Layers' },
      { title: 'Document Intelligence', desc: 'AI that reads, extracts, classifies, and processes documents at enterprise scale — from invoices to contracts.', icon: 'FileText' },
    ],
  },
  {
    id: 'machine-learning',
    icon: 'TrendingUp',
    title: 'Machine Learning',
    tagline: 'Predictive power for strategic advantage',
    desc: 'We build predictive models that forecast trends, identify risks, and uncover hidden opportunities in your data — giving you strategic advantage before events unfold, not after.',
    color: 'from-emerald-500 to-green-600',
    services: [
      { title: 'Predictive Analytics', desc: 'ML models that forecast business outcomes — demand, revenue, churn, and market shifts with measurable accuracy.', icon: 'LineChart' },
      { title: 'Forecasting Models', desc: 'Time-series forecasting for sales, inventory, capacity planning, and financial projections with confidence intervals.', icon: 'BarChart3' },
      { title: 'Customer Prediction', desc: 'Churn prediction, lifetime value modeling, and next-best-action engines that improve retention and revenue.', icon: 'Users' },
      { title: 'Recommendation Engines', desc: 'Personalized product, content, and service recommendation systems that increase engagement and conversion.', icon: 'Star' },
      { title: 'Risk Detection', desc: 'Automated risk scoring and early warning systems that identify threats before they become costly problems.', icon: 'Shield' },
      { title: 'Fraud Detection', desc: 'Real-time fraud detection systems using anomaly detection and pattern recognition to protect your business.', icon: 'Eye' },
    ],
  },
  {
    id: 'data-engineering',
    icon: 'Database',
    title: 'Data Engineering',
    tagline: 'From raw data to strategic asset',
    desc: 'We design robust data pipelines, warehouses, and architectures that make your data accessible, clean, and actionable — transforming scattered information into a unified strategic asset.',
    color: 'from-blue-500 to-indigo-600',
    services: [
      { title: 'ETL / ELT Pipelines', desc: 'Automated data extraction, transformation, and loading pipelines that move data reliably between systems at scale.', icon: 'ArrowLeftRight' },
      { title: 'Data Pipelines', desc: 'Real-time and batch data pipelines that connect all your sources to a unified data infrastructure.', icon: 'GitMerge' },
      { title: 'Data Warehouses', desc: 'Cloud-native data warehouses optimized for analytics performance, cost efficiency, and governance compliance.', icon: 'Warehouse' },
      { title: 'Data Lakes', desc: 'Scalable data lakes that store structured and unstructured data for ML, analytics, and compliance requirements.', icon: 'Droplets' },
      { title: 'Real-Time Data Systems', desc: 'Streaming data architectures for real-time analytics, event processing, and live operational intelligence.', icon: 'Activity' },
      { title: 'Data Governance', desc: 'Data quality, lineage, cataloging, and governance frameworks that ensure trust and compliance across your organization.', icon: 'ShieldCheck' },
    ],
  },
  {
    id: 'bi-analytics',
    icon: 'BarChart3',
    title: 'Business Intelligence',
    tagline: 'Turn data into decisions',
    desc: 'We create dashboards and reporting systems that turn raw data into real-time business insights — enabling faster, more confident decisions at every level of your organization.',
    color: 'from-cyan-500 to-teal-600',
    services: [
      { title: 'Executive Dashboards', desc: 'Real-time executive dashboards with KPIs, trends, and alerts that keep leadership informed and aligned.', icon: 'Monitor' },
      { title: 'KPI Systems', desc: 'Automated KPI tracking and reporting systems with threshold alerts and performance benchmarking.', icon: 'Target' },
      { title: 'Executive Analytics', desc: 'Strategic analytics for C-suite decision-making — market intelligence, competitive analysis, and growth modeling.', icon: 'Crown' },
      { title: 'Operational Analytics', desc: 'Granular operational insights for department heads — process efficiency, resource utilization, and bottleneck detection.', icon: 'Settings' },
      { title: 'Financial Analytics', desc: 'Financial reporting, budget analysis, and cash flow forecasting with automated reconciliation and anomaly detection.', icon: 'DollarSign' },
    ],
  },
  {
    id: 'software-engineering',
    icon: 'Code2',
    title: 'Software Engineering',
    tagline: 'Custom software that scales with you',
    desc: 'We build custom software, web apps, and SaaS platforms designed to scale with your business — from MVPs to enterprise-grade systems handling millions of transactions.',
    color: 'from-orange-500 to-amber-600',
    services: [
      { title: 'Web Applications', desc: 'Modern, responsive web applications built with cutting-edge frameworks and optimized for performance and accessibility.', icon: 'Globe' },
      { title: 'Mobile Applications', desc: 'Native and cross-platform mobile apps for iOS and Android with offline capability and push notifications.', icon: 'Smartphone' },
      { title: 'SaaS Platforms', desc: 'Multi-tenant SaaS platforms with subscription management, user administration, and automated billing.', icon: 'CloudCog' },
      { title: 'Enterprise Systems', desc: 'Large-scale enterprise software with role-based access, audit trails, and integration APIs.', icon: 'Building2' },
      { title: 'CRM Platforms', desc: 'Custom CRM implementations and integrations with automated pipelines, lead scoring, and sales intelligence.', icon: 'Users' },
      { title: 'ERP Systems', desc: 'Enterprise resource planning systems that unify finance, HR, supply chain, and operations into one platform.', icon: 'LayoutGrid' },
    ],
  },
  {
    id: 'automation',
    icon: 'Workflow',
    title: 'Automation',
    tagline: 'Eliminate manual work forever',
    desc: 'We automate repetitive tasks and design intelligent workflows that eliminate bottlenecks — connecting your tools, triggering actions, and routing data without human intervention.',
    color: 'from-yellow-500 to-orange-600',
    services: [
      { title: 'n8n Workflows', desc: 'Custom n8n automation workflows with self-hosted infrastructure for complete data control and unlimited execution.', icon: 'Workflow' },
      { title: 'Make Scenarios', desc: 'Complex Make (Integromat) scenarios connecting hundreds of apps with conditional logic and error handling.', icon: 'GitBranch' },
      { title: 'Zapier Automations', desc: 'Zapier integrations for rapid automation deployment with multi-step Zaps and custom webhooks.', icon: 'Zap' },
      { title: 'Workflow Automation', desc: 'End-to-end workflow automation from trigger to completion — approvals, notifications, data routing, and escalations.', icon: 'RefreshCw' },
      { title: 'Process Automation', desc: 'Business process automation that eliminates manual steps, reduces errors, and accelerates throughput across departments.', icon: 'Cog' },
      { title: 'RPA', desc: 'Robotic Process Automation for legacy systems and high-volume repetitive tasks that need screen-level automation.', icon: 'MonitorSmartphone' },
    ],
  },
  {
    id: 'social-selling',
    icon: 'Share2',
    title: 'Social Selling Systems',
    tagline: 'Automated revenue from social channels',
    desc: 'We build automated social selling systems that capture leads, nurture prospects, and close sales across every social platform — running 24/7 on autopilot.',
    color: 'from-pink-500 to-fuchsia-600',
    services: [
      { title: 'Facebook Automation', desc: 'Automated lead capture, follow-up, and nurturing from Facebook ads, pages, and Messenger.', icon: 'Facebook' },
      { title: 'Instagram Automation', desc: 'DM automation, comment triggers, story responses, and lead capture from Instagram business profiles.', icon: 'Instagram' },
      { title: 'WhatsApp Automation', desc: 'WhatsApp Business API integration with automated conversations, catalog, and order management.', icon: 'MessageCircle' },
      { title: 'LinkedIn Automation', desc: 'Automated outreach, connection requests, profile visits, and lead generation on LinkedIn.', icon: 'Linkedin' },
      { title: 'Messenger Bots', desc: 'Conversational AI chatbots for Facebook Messenger that qualify leads and book appointments 24/7.', icon: 'Bot' },
      { title: 'Lead Capture Systems', desc: 'Multi-channel lead capture with instant CRM entry, qualification scoring, and automated follow-up sequences.', icon: 'UserPlus' },
      { title: 'Sales Funnels', desc: 'Automated sales funnels from first touch to close — with email sequences, retargeting, and CRM integration.', icon: 'Funnel' },
      { title: 'CRM Integration', desc: 'Seamless integration between social channels and your CRM for unified pipeline management and reporting.', icon: 'Link' },
    ],
  },
  {
    id: 'cloud-devops',
    icon: 'Cloud',
    title: 'Cloud & Infrastructure',
    tagline: 'Infrastructure that never sleeps',
    desc: 'We architect and manage cloud infrastructure with CI/CD pipelines, monitoring, and auto-scaling — ensuring your systems are always available, always fast, and always secure.',
    color: 'from-sky-500 to-blue-600',
    services: [
      { title: 'AWS', desc: 'Amazon Web Services architecture, migration, optimization, and managed services for scalable cloud operations.', icon: 'Cloud' },
      { title: 'Azure', desc: 'Microsoft Azure cloud solutions with enterprise integration, Active Directory, and compliance configurations.', icon: 'CloudCog' },
      { title: 'GCP', desc: 'Google Cloud Platform solutions with BigQuery, Vertex AI, and Kubernetes Engine for data-intensive applications.', icon: 'CloudRain' },
      { title: 'DevOps', desc: 'CI/CD pipelines, infrastructure as code, and automated deployment workflows for rapid, reliable releases.', icon: 'GitBranch' },
      { title: 'Kubernetes', desc: 'Container orchestration with Kubernetes for microservices architecture, auto-scaling, and zero-downtime deployments.', icon: 'Container' },
      { title: 'Docker', desc: 'Containerization strategies for consistent development, testing, and production environments across all services.', icon: 'Box' },
      { title: 'CI/CD', desc: 'Continuous integration and deployment pipelines with automated testing, staging, and production rollouts.', icon: 'RefreshCw' },
      { title: 'Observability', desc: 'Monitoring, logging, and alerting systems that give full visibility into system health, performance, and security.', icon: 'Activity' },
    ],
  },
  {
    id: 'digital-transformation',
    icon: 'Rocket',
    title: 'Digital Transformation',
    tagline: 'From legacy to leading-edge',
    desc: 'We guide organizations through complete digital transformation — from process optimization and technology modernization to cultural change and operational excellence.',
    color: 'from-indigo-500 to-violet-600',
    services: [
      { title: 'Process Optimization', desc: 'Systematic analysis and redesign of business processes for maximum efficiency, quality, and speed.', icon: 'Cog' },
      { title: 'Business Architecture', desc: 'Enterprise architecture design that aligns technology, processes, and people with strategic business objectives.', icon: 'LayoutGrid' },
      { title: 'Transformation Roadmaps', desc: 'Phased transformation plans with clear milestones, resource requirements, and success metrics.', icon: 'Map' },
      { title: 'Operational Excellence', desc: 'Continuous improvement frameworks that embed efficiency, quality, and innovation into daily operations.', icon: 'Award' },
      { title: 'Technology Modernization', desc: 'Legacy system migration and modernization to cloud-native architectures with minimal business disruption.', icon: 'Wrench' },
    ],
  },
  {
    id: 'industry-solutions',
    icon: 'Layers',
    title: 'Industry Solutions',
    tagline: 'Deep expertise, tailored solutions',
    desc: 'Custom solutions tailored to the unique challenges and opportunities of your specific industry vertical — combining domain expertise with technology innovation.',
    color: 'from-slate-500 to-gray-700',
    services: [
      { title: 'E-Commerce Solutions', desc: 'Automated storefronts, inventory management, and customer journey optimization for online retailers.', icon: 'ShoppingBag' },
      { title: 'Real Estate Solutions', desc: 'Lead management, property matching, and deal flow automation for real estate firms and agents.', icon: 'Home' },
      { title: 'Healthcare Solutions', desc: 'Patient workflow automation, compliance management, and operational intelligence for healthcare providers.', icon: 'Heart' },
      { title: 'Education Solutions', desc: 'Learning platforms, student management, and enrollment analytics for educational institutions.', icon: 'GraduationCap' },
      { title: 'Finance Solutions', desc: 'Risk modeling, compliance automation, and real-time reporting for financial services firms.', icon: 'DollarSign' },
      { title: 'Logistics Solutions', desc: 'Route optimization, real-time tracking, and warehouse automation for logistics and supply chain companies.', icon: 'Truck' },
    ],
  },
];

// ============================================================
// SERVICES (Flat list for quick references)
// ============================================================
export const services: Service[] = serviceCategories.map(cat => ({
  id: cat.id,
  icon: cat.icon,
  title: cat.title,
  desc: cat.desc,
  tag: cat.id.split('-').map(w => w[0].toUpperCase()).join(''),
  detailUrl: `/services#${cat.id}`,
  features: cat.services.map(s => s.title),
  longDesc: cat.tagline,
}));

// ============================================================
// INDUSTRIES
// ============================================================
export const industries: Industry[] = [
  {
    id: 'ecommerce',
    icon: 'ShoppingBag',
    label: 'E-Commerce',
    desc: 'Automated storefronts, inventory management, and customer journey optimization',
    challenges: ['Cart abandonment and lost revenue', 'Manual inventory tracking across channels', 'Slow order fulfillment and shipping', 'Disconnected marketing and sales data', 'No personalized customer experience at scale'],
    solutions: ['Automated order processing and fulfillment', 'AI-powered product recommendations', 'Real-time inventory sync across channels', 'Automated abandoned cart recovery', 'Customer journey analytics and optimization'],
    stats: [{ label: 'Cart Recovery', value: '+35%' }, { label: 'Order Speed', value: '3x Faster' }, { label: 'Revenue Growth', value: '+45%' }],
  },
  {
    id: 'real-estate',
    icon: 'Home',
    label: 'Real Estate',
    desc: 'Lead management, property matching algorithms, and deal flow automation',
    challenges: ['Leads lost between channels', 'Manual property matching and scheduling', 'No automated follow-up sequences', 'Paper-heavy transaction processes', 'Inconsistent client communication'],
    solutions: ['Multi-channel lead capture automation', 'AI property matching and recommendations', 'Automated showing scheduling and follow-ups', 'Digital transaction management', 'Client journey automation from inquiry to close'],
    stats: [{ label: 'Lead Response', value: '< 5 min' }, { label: 'Conversion Rate', value: '+40%' }, { label: 'Deal Closure', value: '2x Faster' }],
  },
  {
    id: 'healthcare',
    icon: 'Heart',
    label: 'Healthcare',
    desc: 'Patient workflow automation, data compliance, and operational intelligence',
    challenges: ['Manual patient intake and scheduling', 'Compliance and regulatory complexity', 'Disconnected clinical and administrative systems', 'Slow reporting and quality metrics tracking', 'High administrative overhead costs'],
    solutions: ['Automated patient intake and scheduling', 'HIPAA-compliant data management systems', 'Integrated clinical-administrative workflows', 'Real-time quality and compliance dashboards', 'AI-powered administrative task automation'],
    stats: [{ label: 'Admin Reduction', value: '60%' }, { label: 'Compliance', value: '100%' }, { label: 'Patient Wait', value: '-50%' }],
  },
  {
    id: 'education',
    icon: 'GraduationCap',
    label: 'Education',
    desc: 'Learning platforms, student management systems, and enrollment analytics',
    challenges: ['Manual enrollment and registration', 'No personalized learning paths', 'Administrative overhead consuming resources', 'Disconnected student data across systems', 'Limited engagement tracking and analytics'],
    solutions: ['Automated enrollment and onboarding', 'AI-powered personalized learning recommendations', 'Administrative workflow automation', 'Unified student data platform', 'Engagement analytics and early intervention systems'],
    stats: [{ label: 'Enrollment Speed', value: '4x Faster' }, { label: 'Admin Savings', value: '45%' }, { label: 'Engagement', value: '+55%' }],
  },
  {
    id: 'finance',
    icon: 'DollarSign',
    label: 'Finance',
    desc: 'Risk modeling, compliance automation, and real-time reporting systems',
    challenges: ['Manual risk assessment and scoring', 'Complex compliance requirements', 'Slow financial reporting cycles', 'Fraud detection gaps and blind spots', 'Disconnected financial systems'],
    solutions: ['Automated risk scoring and monitoring', 'Compliance automation and audit trails', 'Real-time financial dashboards and reporting', 'AI-powered fraud detection systems', 'Unified financial data platform'],
    stats: [{ label: 'Risk Detection', value: '+80%' }, { label: 'Report Time', value: '-70%' }, { label: 'Compliance', value: '100%' }],
  },
  {
    id: 'logistics',
    icon: 'Truck',
    label: 'Logistics & Supply Chain',
    desc: 'Route optimization, real-time tracking, and warehouse automation',
    challenges: ['Inefficient route planning and dispatching', 'No real-time shipment visibility', 'Manual warehouse operations', 'Demand forecasting inaccuracies', 'Disconnected supply chain data'],
    solutions: ['AI-optimized route planning and dispatch', 'Real-time shipment tracking and alerts', 'Warehouse automation and inventory management', 'Demand forecasting with ML models', 'Unified supply chain data platform'],
    stats: [{ label: 'Delivery Speed', value: '+30%' }, { label: 'Cost Savings', value: '40%' }, { label: 'Accuracy', value: '99.5%' }],
  },
  {
    id: 'manufacturing',
    icon: 'Factory',
    label: 'Manufacturing',
    desc: 'Production monitoring, quality control, and supply chain intelligence',
    challenges: ['Manual production monitoring and reporting', 'Quality control inconsistencies', 'Supply chain visibility gaps', 'Equipment downtime and maintenance delays', 'Disconnected ERP and shop floor systems'],
    solutions: ['IoT-enabled production monitoring', 'AI-powered quality inspection systems', 'Supply chain visibility and analytics platform', 'Predictive maintenance with ML models', 'Integrated ERP and MES systems'],
    stats: [{ label: 'Downtime', value: '-45%' }, { label: 'Quality', value: '+35%' }, { label: 'Efficiency', value: '+50%' }],
  },
  {
    id: 'retail',
    icon: 'Store',
    label: 'Retail',
    desc: 'Inventory automation, POS integration, and customer analytics',
    challenges: ['Manual inventory management', 'Disconnected online and offline channels', 'No customer behavior analytics', 'Slow pricing and promotion execution', 'High employee scheduling overhead'],
    solutions: ['Automated inventory replenishment', 'Omnichannel integration platform', 'Customer behavior analytics and segmentation', 'Dynamic pricing and promotion automation', 'AI-powered workforce scheduling'],
    stats: [{ label: 'Stock-outs', value: '-60%' }, { label: 'Revenue', value: '+25%' }, { label: 'Labor Cost', value: '-30%' }],
  },
  {
    id: 'hospitality',
    icon: 'UtensilsCrossed',
    label: 'Hospitality',
    desc: 'Booking automation, guest experience systems, and revenue management',
    challenges: ['Manual booking and reservation management', 'Inconsistent guest experiences', 'No revenue optimization strategy', 'Manual review and feedback management', 'High staff scheduling complexity'],
    solutions: ['Automated booking and reservation system', 'Guest experience automation and personalization', 'AI-powered revenue management', 'Review monitoring and automated responses', 'Smart workforce scheduling and optimization'],
    stats: [{ label: 'Occupancy', value: '+20%' }, { label: 'RevPAR', value: '+35%' }, { label: 'Guest Score', value: '+40%' }],
  },
  {
    id: 'ngo',
    icon: 'Globe',
    label: 'NGOs & Non-Profits',
    desc: 'Donor management, impact reporting, and operational efficiency',
    challenges: ['Manual donor tracking and communication', 'Complex grant and compliance reporting', 'Limited operational efficiency with tight budgets', 'No centralized impact measurement', 'Disconnected program management systems'],
    solutions: ['Automated donor CRM and communication', 'Grant and compliance reporting automation', 'Operational efficiency through process automation', 'Centralized impact measurement dashboard', 'Integrated program management platform'],
    stats: [{ label: 'Donor Retention', value: '+45%' }, { label: 'Reporting Time', value: '-65%' }, { label: 'Program Reach', value: '+30%' }],
  },
];

// ============================================================
// SOLUTIONS
// ============================================================
export const solutions: Solution[] = [
  {
    id: 'intelligent-automation',
    icon: 'Zap',
    title: 'Intelligent Automation Platform',
    desc: 'End-to-end automation that connects all your tools, eliminates manual work, and runs your operations on autopilot — from lead capture to invoice processing.',
    category: 'Automation',
    features: ['Multi-app workflow automation', 'AI-powered decision routing', 'Real-time monitoring & alerts', 'Self-healing error recovery', 'Custom API integrations'],
    outcomes: ['90% reduction in manual tasks', '3-5x faster process execution', 'Zero-error data transfer', '24/7 automated operations'],
    relatedServices: ['automation', 'ai-systems', 'data-engineering'],
  },
  {
    id: 'ai-customer-engine',
    icon: 'Bot',
    title: 'AI Customer Engine',
    desc: 'An AI-powered customer acquisition and service system that captures leads, qualifies prospects, and provides instant support across every channel — simultaneously.',
    category: 'AI',
    features: ['Multi-channel AI chatbot', 'Automated lead qualification', 'Intelligent escalation routing', 'Sentiment analysis & insights', '24/7 autonomous operation'],
    outcomes: ['80% of queries resolved by AI', '5x faster lead response', '70% support cost reduction', '+30 NPS improvement'],
    relatedServices: ['ai-systems', 'social-selling', 'software-engineering'],
  },
  {
    id: 'data-intelligence-hub',
    icon: 'BarChart3',
    title: 'Data Intelligence Hub',
    desc: 'A centralized data platform that unifies all your data sources, generates real-time insights, and powers predictive analytics for strategic decision-making.',
    category: 'Data',
    features: ['Unified data warehouse', 'Real-time ETL pipelines', 'Executive dashboards', 'Predictive analytics models', 'Data governance framework'],
    outcomes: ['100% data visibility', 'Real-time decision intelligence', '10x faster reporting', 'AI-ready data foundation'],
    relatedServices: ['data-engineering', 'bi-analytics', 'machine-learning'],
  },
  {
    id: 'digital-operations-platform',
    icon: 'Rocket',
    title: 'Digital Operations Platform',
    desc: 'A complete digital transformation solution that modernizes legacy systems, automates workflows, and builds a scalable operational foundation for future growth.',
    category: 'Transformation',
    features: ['Legacy system migration', 'Process optimization', 'Change management support', 'Cloud-native architecture', 'Continuous improvement framework'],
    outcomes: ['65% cost reduction', '10x operational scalability', 'Zero business disruption', 'Future-ready infrastructure'],
    relatedServices: ['digital-transformation', 'cloud-devops', 'software-engineering'],
  },
  {
    id: 'social-revenue-system',
    icon: 'Share2',
    title: 'Social Revenue System',
    desc: 'An automated social selling machine that captures leads from every social platform, nurtures them through intelligent sequences, and converts them into customers — on autopilot.',
    category: 'Sales',
    features: ['Multi-platform lead capture', 'AI-powered nurturing sequences', 'Automated CRM integration', 'Sales intelligence dashboards', 'Conversion optimization'],
    outcomes: ['500+ leads captured monthly', '3x conversion rate improvement', '24/7 automated selling', 'Unified pipeline management'],
    relatedServices: ['social-selling', 'automation', 'ai-systems'],
  },
  {
    id: 'predictive-business-engine',
    icon: 'TrendingUp',
    title: 'Predictive Business Engine',
    desc: 'Machine learning models that forecast demand, predict customer behavior, detect risks, and optimize operations — turning your data into a strategic crystal ball.',
    category: 'ML',
    features: ['Demand forecasting', 'Churn prediction', 'Revenue modeling', 'Risk detection', 'Anomaly detection'],
    outcomes: ['85% forecast accuracy', '60% churn reduction', 'Real-time risk alerts', 'Data-driven strategy'],
    relatedServices: ['machine-learning', 'bi-analytics', 'data-engineering'],
  },
];

// ============================================================
// PAIN POINTS, CONNECTORS, AUTOMATIONS, AI, PROCESS, IMPACT
// ============================================================
export const painPoints: PainPoint[] = [
  { icon: 'AlertTriangle', title: 'Too many repetitive tasks', desc: 'Your team spends countless hours on manual data entry, approvals, reporting, and follow-ups that should be running on autopilot. This drains productivity and morale across every department.', accent: 'bg-red-50', iconColor: 'text-red-500' },
  { icon: 'Unplug', title: 'Disconnected tools & systems', desc: 'Your CRM, email, analytics, accounting, and project management tools operate in complete isolation — no data flows between them, creating information silos and manual transfer work.', accent: 'bg-orange-50', iconColor: 'text-orange-500' },
  { icon: 'Timer', title: 'Slow decision-making', desc: 'Without real-time data and automated reporting, leadership decisions rely on outdated spreadsheets and guesswork instead of live intelligence — costing time and competitive advantage.', accent: 'bg-amber-50', iconColor: 'text-amber-500' },
  { icon: 'Bot', title: 'Lack of automation', desc: 'Every workflow — from lead capture to customer onboarding to invoice processing — requires manual human intervention. Nothing runs automatically, creating bottlenecks at every stage.', accent: 'bg-purple-50', iconColor: 'text-purple-500' },
  { icon: 'Eye', title: 'No centralized data visibility', desc: 'Business data is scattered across dozens of spreadsheets, inboxes, and tools with no single source of truth. Leaders cannot see the full picture, leading to blind spots and missed opportunities.', accent: 'bg-blue-50', iconColor: 'text-blue-500' },
];

export const connectors: Connector[] = [
  { icon: 'Users', label: 'People', desc: 'Empower teams with intelligent tools and workflows that amplify productivity and eliminate busywork.' },
  { icon: 'GitBranch', label: 'Processes', desc: 'Automate and optimize business processes end to end, eliminating bottlenecks and accelerating throughput.' },
  { icon: 'Database', label: 'Data', desc: 'Unify all data sources into a single source of truth for smarter, faster, more confident decisions.' },
  { icon: 'Settings', label: 'Systems', desc: 'Integrate all tools and platforms into a seamless operational ecosystem that works as one.' },
  { icon: 'HeartHandshake', label: 'Customers', desc: 'Deliver personalized, automated experiences at scale that drive retention, loyalty, and growth.' },
];

export const automations: Automation[] = [
  { icon: 'MessageSquare', title: 'WhatsApp / Messenger Automation', desc: 'Automated conversations, lead qualification, and customer support running 24/7 on messaging platforms — so you never miss an inquiry.', input: 'Customer Message', output: 'Auto-Response + Lead Tag', color: 'bg-green-50 text-green-600' },
  { icon: 'Instagram', title: 'Facebook & Instagram Lead Capture', desc: 'Automatically capture leads from social media ads, DMs, and comments directly into your CRM with instant follow-up triggers.', input: 'Social Lead', output: 'CRM Entry + Nurture', color: 'bg-pink-50 text-pink-600' },
  { icon: 'Bot', title: 'AI Chatbot Customer Support', desc: 'Intelligent chatbots that resolve customer queries, escalate complex issues, and learn from every interaction to continuously improve.', input: 'Support Request', output: 'Resolved or Escalated', color: 'bg-violet-50 text-violet-600' },
  { icon: 'RefreshCw', title: 'CRM Auto-Updating Pipelines', desc: 'Deals, contacts, and activities update automatically based on customer interactions and behaviors — no manual data entry required.', input: 'Customer Action', output: 'Pipeline Update', color: 'bg-blue-50 text-blue-600' },
  { icon: 'Funnel', title: 'Sales Funnel Automation', desc: 'Automated lead scoring, nurturing sequences, and handoff workflows from marketing to sales teams — converting more leads with less effort.', input: 'New Lead', output: 'Qualified Opportunity', color: 'bg-amber-50 text-amber-600' },
  { icon: 'BarChart3', title: 'Auto Reporting Dashboards', desc: 'Real-time dashboards that compile data from all sources, generate reports, and alert on anomalies automatically — zero manual reporting.', input: 'Raw Data', output: 'Live Dashboard', color: 'bg-cyan-50 text-cyan-600' },
];

export const aiCapabilities: AICapability[] = [
  { icon: 'Cpu', title: 'AI Copilots for Teams', desc: 'Embedded AI assistants that help your teams write, analyze, code, and decide faster — integrated directly into their daily tools and workflows for seamless adoption.' },
  { icon: 'TrendingUp', title: 'Predictive Business Models', desc: 'Machine learning models that forecast demand, revenue, churn, and market shifts — giving you a strategic advantage before events unfold, not after.' },
  { icon: 'Zap', title: 'Decision Automation Systems', desc: 'Rule-based and AI-powered decision engines that automate routine decisions, approvals, and routing — freeing leadership for high-impact strategic work.' },
  { icon: 'Sparkles', title: 'Generative AI Assistants', desc: 'Custom GPT-style assistants trained on your business data that generate reports, proposals, emails, and insights on demand — securely and accurately.' },
  { icon: 'FileText', title: 'Document Intelligence Systems', desc: 'AI that reads, extracts, classifies, and processes documents — from invoices and contracts to research papers and compliance filings — at enterprise scale.' },
  { icon: 'Bot', title: 'Autonomous AI Agents', desc: 'Self-directed AI agents that execute multi-step tasks, monitor systems, and take corrective action without human intervention — 24/7 intelligent operations.' },
];

export const processSteps: ProcessStep[] = [
  { icon: 'Search', step: '01', title: 'Discovery & Business Audit', desc: 'We analyze your current operations, identify inefficiencies, map pain points, and define a clear transformation roadmap aligned with your business goals and growth trajectory.' },
  { icon: 'PenTool', step: '02', title: 'System Architecture Design', desc: 'Our architects design integrated systems — data flows, automation layers, AI models, and software components — all mapped to your specific operational needs and future scale.' },
  { icon: 'Code', step: '03', title: 'Development & Integration', desc: 'We build and integrate all components — AI models, automation pipelines, dashboards, and platforms — with rigorous testing and quality assurance at every stage.' },
  { icon: 'Zap', step: '04', title: 'Automation Deployment', desc: 'We deploy automated workflows, AI systems, and intelligent tools into production — ensuring seamless transition with zero business disruption and full team adoption.' },
  { icon: 'TrendingUp', step: '05', title: 'Optimization & Scaling', desc: 'Post-launch, we continuously monitor, optimize, and scale your systems — adding new capabilities and ensuring peak performance as your business evolves and grows.' },
];

export const impactMetrics: ImpactMetric[] = [
  { icon: 'DollarSign', metric: '40-70%', suffix: '', endValue: 70, title: 'Reduce Operational Costs', desc: 'Automate repetitive processes and eliminate manual work, dramatically cutting overhead across departments and freeing budget for growth initiatives.' },
  { icon: 'Ban', metric: '90%+', suffix: '', endValue: 90, title: 'Eliminate Manual Repetitive Work', desc: 'Free your team from data entry, report generation, follow-ups, and other low-value tasks through intelligent automation that never sleeps.' },
  { icon: 'Zap', metric: '3-5x', suffix: 'x', endValue: 5, title: 'Increase Productivity', desc: 'Empower every team member with AI tools and automated workflows that multiply their output and effectiveness across all operations.' },
  { icon: 'Clock', metric: 'Real-time', suffix: '', endValue: 0, title: 'Improve Decision Speed', desc: 'Live dashboards and AI-powered insights mean decisions happen in minutes, not days — with data to back them up and confidence to act.' },
  { icon: 'TrendingUp', metric: '10x', suffix: 'x', endValue: 10, title: 'Scale Without Increasing Headcount', desc: 'Automated systems handle growth that would otherwise require large team expansions — scale profitably without proportional cost increases.' },
  { icon: 'Unlock', metric: '100%', suffix: '', endValue: 100, title: 'Unlock Hidden Business Efficiency', desc: 'Centralized data and process intelligence reveal inefficiencies and opportunities that were previously invisible to leadership and teams.' },
  { icon: 'Heart', metric: '+30', suffix: ' NPS', endValue: 30, title: 'Create Exceptional Customer Experience', desc: 'Faster responses, personalized interactions, and 24/7 automated support create exceptional customer satisfaction and long-term loyalty.' },
];

// ============================================================
// CASE STUDIES
// ============================================================
export const caseStudies: CaseStudy[] = [
  {
    id: 'sme-automation',
    icon: 'Building2', title: 'SME Automation Transformation',
    challenge: 'A 50-person services company was drowning in manual invoicing, reporting, and client communication across disconnected tools — losing 20+ hours per week on admin work.',
    solution: 'We built an integrated automation layer connecting their CRM, email, accounting, and project management — with AI-powered reporting and automated client communication flows.',
    result: '65% reduction in manual admin work, 40% faster invoicing, and real-time visibility into all operations across every department.',
    tags: ['Automation', 'CRM Integration', 'Reporting'], metric: '65%', metricLabel: 'Less Manual Work',
    industry: 'SME', services: ['automation', 'data-engineering'], duration: '8 weeks', clientType: 'Mid-size Services Company',
  },
  {
    id: 'crm-sales',
    icon: 'Users', title: 'CRM + Sales Automation System',
    challenge: 'A growing e-commerce brand had 3,000+ leads per month with no automated qualification, scoring, or follow-up system — resulting in massive lead leakage and missed revenue.',
    solution: 'We implemented a full CRM with automated lead scoring, email sequences, pipeline management, and sales intelligence dashboards with real-time performance tracking.',
    result: '3x increase in qualified meetings, 45% improvement in conversion rates, and 24/7 automated lead nurturing that never misses a follow-up.',
    tags: ['Sales Automation', 'CRM', 'Lead Scoring'], metric: '3x', metricLabel: 'More Qualified Leads',
    industry: 'E-Commerce', services: ['automation', 'social-selling', 'software-engineering'], duration: '6 weeks', clientType: 'E-Commerce Brand',
  },
  {
    id: 'ai-chatbot',
    icon: 'Bot', title: 'AI Chatbot Deployment for Healthcare',
    challenge: 'A healthcare company was spending $15K/month on customer support with 48-hour average response times and growing ticket volumes that overwhelmed their small team.',
    solution: 'We deployed a custom AI chatbot trained on their knowledge base, integrated with their ticketing and CRM systems, with intelligent escalation to human agents when needed.',
    result: '80% of queries resolved by AI, response times under 30 seconds, and $10K/month in support cost savings while improving satisfaction scores.',
    tags: ['AI Chatbot', 'Customer Support', 'NLP'], metric: '80%', metricLabel: 'AI Resolution Rate',
    industry: 'Healthcare', services: ['ai-systems', 'generative-ai'], duration: '4 weeks', clientType: 'Healthcare Provider',
  },
  {
    id: 'social-lead-automation',
    icon: 'Share2', title: 'Social Media Lead Automation',
    challenge: 'A real estate firm was manually tracking leads from Facebook, Instagram, and WhatsApp with no unified pipeline — resulting in lost leads and delayed responses.',
    solution: 'We built automated lead capture from all social channels with instant CRM entry, AI qualification, and automated nurture sequences triggered by engagement signals.',
    result: '500+ leads captured monthly on autopilot, 5x faster response time, and 30% increase in qualified property showings that convert to deals.',
    tags: ['Social Automation', 'Lead Capture', 'WhatsApp'], metric: '500+', metricLabel: 'Monthly Leads Auto-Captured',
    industry: 'Real Estate', services: ['social-selling', 'automation'], duration: '5 weeks', clientType: 'Real Estate Firm',
  },
  {
    id: 'data-platform',
    icon: 'Database', title: 'Enterprise Data Intelligence Platform',
    challenge: 'A financial services firm had data scattered across 12 different systems with no unified view — making strategic decisions based on incomplete, outdated information.',
    solution: 'We built a centralized data warehouse with automated ETL pipelines from all sources, real-time dashboards, and predictive analytics models for forecasting and risk detection.',
    result: '100% data visibility across all departments, 10x faster reporting, 85% forecast accuracy, and $200K+ annual savings from eliminated manual reporting.',
    tags: ['Data Engineering', 'BI', 'Predictive Analytics'], metric: '$200K+', metricLabel: 'Annual Savings',
    industry: 'Finance', services: ['data-engineering', 'bi-analytics', 'machine-learning'], duration: '10 weeks', clientType: 'Financial Services Firm',
  },
  {
    id: 'saas-platform',
    icon: 'Code2', title: 'SaaS Platform Development',
    challenge: 'A professional services company needed to productize their consulting methodology into a scalable SaaS platform — from concept to production in 12 weeks.',
    solution: 'We designed and built a multi-tenant SaaS platform with subscription management, user administration, analytics dashboards, and API integrations for third-party services.',
    result: 'Platform launched on schedule with 50+ beta users in month one, processing 10,000+ transactions monthly, and generating $30K MRR within 90 days of launch.',
    tags: ['SaaS', 'Software Engineering', 'Cloud'], metric: '$30K', metricLabel: 'MRR at Launch',
    industry: 'Professional Services', services: ['software-engineering', 'cloud-devops'], duration: '12 weeks', clientType: 'Consulting Firm',
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================
export const testimonials: Testimonial[] = [
  { quote: 'Jabady transformed our entire operation. What used to take our team 20 hours a week now runs automatically. The ROI was visible within the first month.', name: 'Sarah Mitchell', title: 'CEO', industry: 'SaaS', rating: 5, company: 'TechScale Solutions' },
  { quote: 'Their AI chatbot deployment reduced our support costs by 70% and actually improved customer satisfaction scores. The team understood our business before writing a single line of code.', name: 'David Chen', title: 'COO', industry: 'Healthcare', rating: 5, company: 'MediCare Plus' },
  { quote: 'We went from manual lead tracking in spreadsheets to a fully automated sales pipeline. Our conversion rate tripled and our sales team finally focuses on closing, not data entry.', name: 'Amara Johnson', title: 'VP Sales', industry: 'Real Estate', rating: 5, company: 'PropertyHub' },
  { quote: 'The automation systems Jabady built for our e-commerce operation handle everything from order processing to customer follow-ups. We scaled 4x without adding a single team member.', name: 'Michael Torres', title: 'Founder', industry: 'E-commerce', rating: 5, company: 'ShopWave' },
  { quote: 'Their data platform gave us visibility we never had before. We can now make decisions in minutes instead of waiting weeks for reports. Game-changer for our leadership team.', name: 'Lisa Wang', title: 'CFO', industry: 'Finance', rating: 5, company: 'CapitalCore' },
  { quote: 'From strategy to execution, Jabady delivered a complete digital transformation that exceeded every target. Our operations are faster, cheaper, and more scalable than we imagined possible.', name: 'James Okafor', title: 'Managing Director', industry: 'Logistics', rating: 5, company: 'SwiftMove Logistics' },
];

// ============================================================
// FAQS
// ============================================================
export const faqs: FAQ[] = [
  { question: 'What types of businesses do you work with?', answer: 'We work primarily with SMEs (10-500 employees), growing startups, e-commerce businesses, and service-based companies across industries like healthcare, real estate, finance, education, and logistics. Our solutions are tailored to each industry\'s unique challenges and regulatory requirements.', category: 'general' },
  { question: 'How long does a typical automation project take?', answer: 'Most projects follow our 5-step process: Discovery (1-2 weeks), Architecture Design (1 week), Development & Integration (2-6 weeks depending on complexity), Deployment (1 week), and ongoing Optimization. A typical end-to-end project takes 4-10 weeks from kickoff to production deployment.', category: 'process' },
  { question: 'Do you offer ongoing support after project completion?', answer: 'Absolutely. Every engagement includes a post-launch optimization period where we monitor system performance, fix issues, and fine-tune automations. We also offer ongoing retainer packages for continuous improvement, scaling, and adding new capabilities as your business evolves.', category: 'support' },
  { question: 'What is the typical ROI we can expect?', answer: 'Our clients typically see 40-70% reduction in operational costs, 3-5x productivity gains, and measurable ROI within the first 1-3 months. During our Discovery phase, we build a detailed ROI projection specific to your business before any development begins.', category: 'results' },
  { question: 'Can you integrate with our existing tools and systems?', answer: 'Yes — integration is core to what we do. We work with CRMs (Salesforce, HubSpot), ERPs, marketing platforms, communication tools, databases, and custom APIs. If it has an API or data export, we can integrate it into your automated ecosystem.', category: 'technical' },
  { question: 'How do you ensure data security and compliance?', answer: 'We follow enterprise-grade security practices including encrypted data transmission, role-based access controls, and compliance with GDPR, HIPAA, and SOC 2 requirements where applicable. All systems are built with security-by-design principles from the architecture phase.', category: 'security' },
  { question: 'What makes Jabady different from other consulting firms?', answer: 'We are a transformation partner, not an agency or freelancer collective. We combine strategy, technology, automation, and execution into a single engagement. Our team includes AI specialists, data engineers, automation architects, and software developers who work together to deliver end-to-end solutions.', category: 'general' },
  { question: 'Do you work with companies outside Kenya?', answer: 'Yes, we serve clients globally. While we are based in Nairobi, Kenya, our team works remotely with companies across Africa, Europe, North America, and the Middle East. We use modern collaboration tools and async communication to deliver projects seamlessly regardless of location.', category: 'general' },
];

// ============================================================
// TEAM MEMBERS
// ============================================================
export const teamMembers: TeamMember[] = [
  { name: 'Ahmed Jabady', role: 'Founder & Chief Strategist', bio: 'Visionary leader with 10+ years in digital transformation, AI strategy, and business automation. Ahmed founded Jabady Consulting to bridge the gap between enterprise-grade consulting and accessible transformation for growing businesses.', specialties: ['Digital Transformation Strategy', 'AI & Automation', 'Business Architecture', 'Executive Advisory'], linkedin: '#' },
  { name: 'Dr. Sarah Ochieng', role: 'Head of AI & Data Science', bio: 'PhD in Machine Learning with 8+ years building predictive models, NLP systems, and enterprise AI platforms for healthcare, finance, and logistics companies across three continents.', specialties: ['Machine Learning', 'NLP & GenAI', 'Predictive Analytics', 'Data Architecture'], linkedin: '#' },
  { name: 'James Mwangi', role: 'Lead Automation Architect', bio: 'Certified n8n, Make, and Zapier expert with 100+ automation projects delivered. James specializes in designing complex multi-system workflows that eliminate manual work and scale operations.', specialties: ['Workflow Automation', 'n8n & Make', 'Process Engineering', 'CRM Integration'], linkedin: '#' },
  { name: 'Fatima Hassan', role: 'Head of Software Engineering', bio: 'Full-stack architect with deep expertise in SaaS platforms, enterprise systems, and cloud-native applications. Fatima leads our software engineering team in building production-grade, scalable solutions.', specialties: ['SaaS Architecture', 'Cloud-Native Development', 'Enterprise Systems', 'API Design'], linkedin: '#' },
  { name: 'David Kimani', role: 'Cloud & DevOps Lead', bio: 'AWS and Azure certified cloud architect with expertise in Kubernetes, CI/CD, and infrastructure as code. David ensures every system we build is reliable, scalable, and secure.', specialties: ['Cloud Architecture', 'Kubernetes & Docker', 'CI/CD Pipelines', 'Observability'], linkedin: '#' },
  { name: 'Grace Wanjiku', role: 'Head of Client Success', bio: 'Customer success leader with a passion for ensuring every client achieves measurable outcomes. Grace oversees project delivery, client relationships, and continuous improvement programs.', specialties: ['Client Success', 'Project Management', 'Change Management', 'ROI Optimization'], linkedin: '#' },
];

// ============================================================
// BLOG POSTS
// ============================================================
export const blogPosts: BlogPost[] = [
  { id: 'ai-automation-guide-2025', title: 'The Complete Guide to AI Automation for SMEs in 2025', excerpt: 'Discover how small and medium enterprises are leveraging AI automation to compete with larger companies, reduce costs by 40-70%, and scale operations without proportional headcount growth.', category: 'AI & Automation', author: 'Ahmed Jabady', date: '2025-06-10', readTime: '12 min', tags: ['AI', 'Automation', 'SME', 'Strategy'] },
  { id: 'choosing-automation-platform', title: 'n8n vs Make vs Zapier: Which Automation Platform is Right for Your Business?', excerpt: 'A detailed comparison of the three leading automation platforms — covering pricing, capabilities, self-hosting options, and when each platform is the best choice for specific business needs.', category: 'Automation', author: 'James Mwangi', date: '2025-05-28', readTime: '9 min', tags: ['n8n', 'Make', 'Zapier', 'Comparison'] },
  { id: 'rag-enterprise-knowledge', title: 'Building Enterprise RAG Systems: From Theory to Production', excerpt: 'A technical deep-dive into implementing Retrieval-Augmented Generation systems that give your team instant access to institutional knowledge — securely and accurately.', category: 'Generative AI', author: 'Dr. Sarah Ochieng', date: '2025-05-15', readTime: '15 min', tags: ['RAG', 'GenAI', 'Enterprise', 'Knowledge Management'] },
  { id: 'digital-transformation-roadmap', title: 'The 5-Phase Digital Transformation Roadmap That Actually Works', excerpt: 'Most digital transformations fail because they lack structure. Here is the proven 5-phase framework we use to deliver measurable results for every client, every time.', category: 'Digital Transformation', author: 'Ahmed Jabady', date: '2025-05-01', readTime: '10 min', tags: ['Transformation', 'Strategy', 'Framework', 'Process'] },
  { id: 'social-selling-automation', title: 'How to Build a Social Selling Machine That Captures 500+ Leads Monthly', excerpt: 'Step-by-step guide to automating lead capture, qualification, and nurturing across Facebook, Instagram, WhatsApp, and LinkedIn — turning social media into a revenue engine.', category: 'Social Selling', author: 'James Mwangi', date: '2025-04-20', readTime: '11 min', tags: ['Social Selling', 'Lead Generation', 'Automation', 'WhatsApp'] },
  { id: 'predictive-analytics-business', title: 'Predictive Analytics for Business: From Data to Decisions', excerpt: 'How predictive analytics is transforming business decision-making — with real examples from healthcare, finance, and e-commerce showing 85%+ forecast accuracy.', category: 'Machine Learning', author: 'Dr. Sarah Ochieng', date: '2025-04-05', readTime: '13 min', tags: ['ML', 'Predictive', 'Analytics', 'Decision Making'] },
];

// ============================================================
// RESOURCES
// ============================================================
export const resources: Resource[] = [
  { id: 'automation-readiness-checklist', title: 'Automation Readiness Checklist', desc: 'A 25-point checklist to assess your organization\'s readiness for automation — covering technology, processes, team, and data infrastructure.', type: 'checklist', category: 'Automation', icon: 'CheckSquare' },
  { id: 'roi-calculator-guide', title: 'ROI Calculation Guide for Digital Transformation', desc: 'Step-by-step guide to calculating the ROI of automation and AI projects, with templates, benchmarks, and real case study examples.', type: 'guide', category: 'Strategy', icon: 'Calculator' },
  { id: 'ai-adoption-framework', title: 'AI Adoption Framework for Growing Businesses', desc: 'A practical framework for implementing AI in your business — from identifying opportunities to measuring outcomes and scaling success.', type: 'guide', category: 'AI', icon: 'Brain' },
  { id: 'digital-maturity-assessment', title: 'Digital Maturity Assessment Tool', desc: 'Evaluate your organization\'s digital maturity across 6 dimensions and receive personalized recommendations for improvement.', type: 'tool', category: 'Assessment', icon: 'BarChart3' },
  { id: 'workflow-automation-template', title: 'Workflow Automation Template Pack', desc: 'Pre-built automation templates for common business workflows — lead nurturing, customer onboarding, reporting, and invoice processing.', type: 'template', category: 'Automation', icon: 'FileCode' },
  { id: 'state-of-automation-report', title: 'State of Business Automation 2025 Report', desc: 'Industry report covering automation trends, adoption rates, ROI benchmarks, and success stories across 10+ industry verticals.', type: 'report', category: 'Research', icon: 'FileBarChart' },
  { id: 'data-governance-template', title: 'Data Governance Policy Template', desc: 'Ready-to-customize data governance policy template covering data quality, access controls, privacy, and compliance requirements.', type: 'template', category: 'Data', icon: 'Shield' },
  { id: 'transformation-business-case', title: 'Transformation Business Case Template', desc: 'Build a compelling business case for digital transformation with ROI projections, risk analysis, and stakeholder presentation materials.', type: 'template', category: 'Strategy', icon: 'Presentation' },
];

// ============================================================
// DIGITAL MATURITY ASSESSMENT QUESTIONS
// ============================================================
export const maturityQuestions: MaturityQuestion[] = [
  { id: 'data-centralization', question: 'How centralized is your business data?', category: 'Data', options: [{ label: 'Spread across spreadsheets and inboxes', score: 1 }, { label: 'Some data in systems, some manual', score: 2 }, { label: 'Most data in centralized systems', score: 3 }, { label: 'Unified data warehouse with real-time access', score: 5 }] },
  { id: 'automation-level', question: 'What percentage of your workflows are automated?', category: 'Automation', options: [{ label: 'Less than 10%', score: 1 }, { label: '10-30% automated', score: 2 }, { label: '30-60% automated', score: 3 }, { label: '60%+ automated', score: 5 }] },
  { id: 'ai-adoption', question: 'How is your organization using AI?', category: 'AI', options: [{ label: 'Not using AI at all', score: 1 }, { label: 'Exploring AI possibilities', score: 2 }, { label: 'Using AI in some areas', score: 3 }, { label: 'AI integrated across operations', score: 5 }] },
  { id: 'system-integration', question: 'How well do your business systems connect?', category: 'Technology', options: [{ label: 'Completely disconnected tools', score: 1 }, { label: 'Some manual data transfer between tools', score: 2 }, { label: 'Most systems integrated via APIs', score: 3 }, { label: 'Fully integrated ecosystem with real-time data flow', score: 5 }] },
  { id: 'decision-making', question: 'How does leadership make strategic decisions?', category: 'Strategy', options: [{ label: 'Gut feeling and intuition', score: 1 }, { label: 'Periodic reports and spreadsheets', score: 2 }, { label: 'Dashboards with historical data', score: 3 }, { label: 'Real-time AI-powered analytics and predictions', score: 5 }] },
  { id: 'customer-experience', question: 'How automated is your customer experience?', category: 'Customer', options: [{ label: 'Fully manual, human-only support', score: 1 }, { label: 'Basic email auto-responses', score: 2 }, { label: 'Chatbot + human hybrid support', score: 3 }, { label: 'AI-powered 24/7 automated customer journey', score: 5 }] },
  { id: 'scalability', question: 'Can your operations scale without adding headcount?', category: 'Operations', options: [{ label: 'No — growth requires proportional hiring', score: 1 }, { label: 'Some processes can scale with current tools', score: 2 }, { label: 'Most systems handle increased load automatically', score: 3 }, { label: 'Fully automated — scales 10x without new hires', score: 5 }] },
  { id: 'process-documentation', question: 'How well documented are your business processes?', category: 'Process', options: [{ label: 'No documentation — everything is in people\'s heads', score: 1 }, { label: 'Some processes documented informally', score: 2 }, { label: 'Core processes documented and standardized', score: 3 }, { label: 'All processes digitized, automated, and continuously optimized', score: 5 }] },
];

// ============================================================
// PAGE METADATA (SEO)
// ============================================================
export const pageMetadata: Record<string, PageMeta> = {
  home: { title: 'Jabady Consulting — AI, Automation & Digital Transformation', description: 'Transform your business with AI, automation, and intelligent systems. We help companies reduce costs by 40-70%, eliminate manual work, and scale operations without increasing headcount.', keywords: ['AI consulting', 'business automation', 'digital transformation', 'AI systems', 'automation consulting', 'machine learning', 'data engineering', 'business intelligence'] },
  about: { title: 'About Jabady Consulting — Your Transformation Partner', description: 'Learn about Jabady Consulting — a team of AI specialists, automation architects, and software engineers dedicated to helping businesses build smarter and grow faster through intelligent systems.', keywords: ['about Jabady', 'consulting team', 'AI specialists', 'transformation partner', 'digital consulting Africa'] },
  services: { title: 'Services — AI, Automation, Data Engineering & More | Jabady Consulting', description: 'Explore our 11 service categories: AI & Intelligent Systems, Generative AI, Machine Learning, Data Engineering, Business Intelligence, Software Engineering, Automation, Social Selling, Cloud & DevOps, Digital Transformation, and Industry Solutions.', keywords: ['AI services', 'automation services', 'data engineering', 'generative AI', 'ML consulting', 'BI dashboards', 'SaaS development', 'workflow automation'] },
  industries: { title: 'Industries — Tailored Solutions for 10+ Sectors | Jabady Consulting', description: 'Industry-specific AI, automation, and digital transformation solutions for e-commerce, healthcare, real estate, finance, education, logistics, manufacturing, retail, hospitality, and NGOs.', keywords: ['industry solutions', 'healthcare AI', 'e-commerce automation', 'real estate technology', 'finance automation', 'logistics optimization'] },
  solutions: { title: 'Solutions — Complete Business Transformation Systems | Jabady Consulting', description: 'End-to-end transformation solutions: Intelligent Automation Platform, AI Customer Engine, Data Intelligence Hub, Digital Operations Platform, Social Revenue System, and Predictive Business Engine.', keywords: ['automation platform', 'AI customer engine', 'data intelligence', 'digital operations', 'social selling system', 'predictive analytics'] },
  'case-studies': { title: 'Case Studies — Real Results, Real Impact | Jabady Consulting', description: 'See how Jabady Consulting has helped businesses achieve 65% cost reduction, 3x qualified leads, 80% AI resolution rates, and $200K+ annual savings through AI, automation, and digital transformation.', keywords: ['case studies', 'automation results', 'AI implementation', 'digital transformation ROI', 'business automation success'] },
  resources: { title: 'Resources — Guides, Tools & Templates | Jabady Consulting', description: 'Free guides, tools, templates, and checklists for AI adoption, automation readiness, digital maturity assessment, and business transformation planning.', keywords: ['automation guide', 'AI adoption framework', 'ROI calculator', 'digital maturity assessment', 'workflow templates'] },
  blog: { title: 'Blog — Insights on AI, Automation & Transformation | Jabady Consulting', description: 'Expert insights on AI automation, digital transformation strategies, workflow optimization, and technology trends from the Jabady Consulting team.', keywords: ['AI blog', 'automation insights', 'digital transformation blog', 'n8n vs Make vs Zapier', 'RAG systems', 'predictive analytics'] },
  contact: { title: 'Contact — Start Your Transformation | Jabady Consulting', description: 'Get in touch with Jabady Consulting for a free consultation on AI, automation, and digital transformation. We respond within 24 hours.', keywords: ['contact Jabady', 'free consultation', 'AI consulting contact', 'automation quote'] },
  'book-consultation': { title: 'Book a Free Consultation — Jabady Consulting', description: 'Book a free 30-minute consultation with our experts. We will analyze your operations, identify automation opportunities, and create a tailored transformation roadmap.', keywords: ['book consultation', 'free AI consultation', 'automation assessment', 'digital transformation consultation'] },
};
