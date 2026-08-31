import type {
  SiteConfig, NavLink, Service, ServiceCategory, Industry, Solution,
  PainPoint, Connector, Automation, AICapability, ProcessStep,
  ImpactMetric, CaseStudy, Testimonial, FAQ, TeamMember,
  BlogPost, Resource, BreadcrumbItem, PageMeta, MaturityQuestion,
  BlogAuthor, CaseStudyDetail, Partner, JobOpening,
} from '@/types';

// ============================================================
// SITE CONFIG
// ============================================================
// Contact info can be overridden via env vars so the same codebase
// can be deployed with different contact details per environment.
// Defaults are conservative placeholders — replace NEXT_PUBLIC_*
// env vars in production with real values.
const env = (typeof process !== 'undefined' ? process.env : {}) as Record<string, string | undefined>;

export const siteConfig: SiteConfig = {
  companyName: env.NEXT_PUBLIC_COMPANY_NAME || 'Jabady Consulting',
  companyTagline: 'AI · Automation · Digital Transformation',
  companySlogan: 'Build Smarter. Grow Faster.',
  phone: env.NEXT_PUBLIC_PHONE || '+254 700 000 000',
  phoneHref: env.NEXT_PUBLIC_PHONE_HREF || 'tel:+254700000000',
  email: env.NEXT_PUBLIC_EMAIL || 'hello@jabady.com',
  whatsapp: env.NEXT_PUBLIC_WHATSAPP || 'https://wa.me/254700000000',
  whatsappLabel: 'Chat with us on WhatsApp',
  address: env.NEXT_PUBLIC_ADDRESS || 'Nairobi, Kenya — Serving clients globally',
  social: {
    linkedin: env.NEXT_PUBLIC_LINKEDIN || 'https://www.linkedin.com/company/jabady-consulting',
    facebook: env.NEXT_PUBLIC_FACEBOOK || '',
    instagram: env.NEXT_PUBLIC_INSTAGRAM || '',
    twitter: env.NEXT_PUBLIC_TWITTER || '',
    youtube: env.NEXT_PUBLIC_YOUTUBE || '',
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
      { label: 'MLOps & ML Engineering', href: '/services#mlops-engineering', desc: 'Production ML pipelines, model registry, drift detection & monitoring', icon: 'GitBranch', tag: 'MLOps' },
      { label: 'LLM Engineering', href: '/services#llm-engineering', desc: 'RAG systems, agents, fine-tuning & production LLM applications', icon: 'BrainCircuit', tag: 'LLM' },
      { label: 'Computer Vision', href: '/services#computer-vision', desc: 'Defect detection, document intelligence, medical imaging & edge CV', icon: 'Eye', tag: 'CV' },
      { label: 'AI Infrastructure', href: '/services#ai-infrastructure', desc: 'GPU clusters, distributed training, cost optimization & inference serving', icon: 'Server', tag: 'Infra' },
      { label: 'AI Strategy & Advisory', href: '/services#ai-strategy-advisory', desc: 'Opportunity assessment, ROI modeling & transformation roadmaps', icon: 'Target', tag: 'Strategy' },
      { label: 'AI Governance & Compliance', href: '/services#ai-governance', desc: 'Governance frameworks, bias audits, EU AI Act & model risk management', icon: 'Shield', tag: 'Governance' },
      { label: 'Conversational AI', href: '/services#conversational-ai', desc: 'Chatbots, voice assistants & multi-turn conversation management', icon: 'MessageSquare', tag: 'Chat' },
      { label: 'NLP & Text Intelligence', href: '/services#nlp-text-intelligence', desc: 'Classification, entity extraction, summarization & semantic search', icon: 'FileText', tag: 'NLP' },
      { label: 'Predictive Analytics', href: '/services#predictive-analytics', desc: 'Demand forecasting, churn prediction, risk scoring & predictive maintenance', icon: 'TrendingUp', tag: 'Predictive' },
      { label: 'Recommendation Systems', href: '/services#recommendation-systems', desc: 'Product recommendations, personalization, search ranking & next-best-action', icon: 'Star', tag: 'Recsys' },
      { label: 'Edge AI & IoT', href: '/services#edge-ai-iot', desc: 'Edge model optimization, IoT anomaly detection, federated learning & TinyML', icon: 'Cpu', tag: 'Edge' },
      { label: 'AI Code Tools', href: '/services#ai-code-tools', desc: 'Internal copilots, automated code review, doc generation & test writing', icon: 'Code2', tag: 'DevTools' },
      { label: 'Voice AI & Speech', href: '/services#voice-ai-speech', desc: 'Speech-to-text, text-to-speech, call center analytics & voice biometrics', icon: 'Mic', tag: 'Voice' },
      { label: 'AI Training & Enablement', href: '/services#ai-training-enablement', desc: 'Executive workshops, ML bootcamps, MLOps certification & coaching', icon: 'GraduationCap', tag: 'Training' },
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
  { label: 'Careers', href: '/careers' },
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
  // ─── MLOps & ML Engineering ──────────────────────────────────
  {
    id: 'mlops-engineering',
    icon: 'GitBranch',
    title: 'MLOps & ML Engineering',
    tagline: 'Productionize ML — from notebook to scalable, monitored, reliable systems',
    desc: 'We turn ML prototypes into production-grade systems. Model registries, CI/CD pipelines for ML, automated retraining, drift detection, and observability — the engineering discipline that separates demos from dependable AI. Every model we ship is monitored, versioned, and rollback-ready.',
    color: 'from-indigo-500 to-blue-600',
    services: [
      { title: 'MLOps Platform Setup', desc: 'End-to-end ML pipelines with MLflow, Kubeflow, or Vertex AI — versioning, reproducibility, and audit trails for every model.', icon: 'GitBranch' },
      { title: 'Model Registry & Versioning', desc: 'Centralized model registry with stage transitions (staging → production), lineage tracking, and approval workflows.', icon: 'Database' },
      { title: 'CI/CD for ML', desc: 'Automated training, testing, and deployment pipelines triggered by data changes, code commits, or schedule.', icon: 'Workflow' },
      { title: 'Model Monitoring & Drift Detection', desc: 'Real-time monitoring of prediction distributions, input data drift, and ground-truth accuracy with automated alerting.', icon: 'Activity' },
      { title: 'Feature Store Implementation', desc: 'Centralized feature engineering with online/offline stores — Feast, Tecton, or custom — ensuring consistency between training and serving.', icon: 'Layers' },
      { title: 'Model Serving Infrastructure', desc: 'Scalable model serving with TorchServe, TF Serving, Triton, or custom FastAPI — autoscaling, A/B testing, and canary rollouts.', icon: 'Server' },
    ],
  },
  // ─── LLM Engineering ─────────────────────────────────────────
  {
    id: 'llm-engineering',
    icon: 'BrainCircuit',
    title: 'LLM Engineering',
    tagline: 'Production LLM applications — RAG, agents, fine-tuning, and evaluation',
    desc: 'We build production LLM applications that go beyond demos. Retrieval-Augmented Generation systems, autonomous agents, fine-tuning pipelines, and the evaluation harnesses that ensure reliability. Every LLM system we ship is grounded, cited, and observable.',
    color: 'from-purple-500 to-pink-600',
    services: [
      { title: 'RAG System Development', desc: 'Production Retrieval-Augmented Generation with hybrid search, reranking, access control, and citation enforcement.', icon: 'Search' },
      { title: 'LLM Agent Systems', desc: 'Autonomous agents that execute multi-step tasks — function calling, tool use, memory, and human-in-the-loop escalation.', icon: 'Bot' },
      { title: 'Fine-Tuning & Adaptation', desc: 'LoRA, QLoRA, and full fine-tuning of open models (Llama, Mistral, Gemma) for domain-specific tasks and cost reduction.', icon: 'SlidersHorizontal' },
      { title: 'Prompt Engineering & Evaluation', desc: 'Systematic prompt optimization with regression testing, golden datasets, and automated quality metrics (faithfulness, relevance).', icon: 'FileText' },
      { title: 'LLM Observability', desc: 'Token-level tracing, cost tracking, latency monitoring, and quality dashboards for every LLM call in production.', icon: 'Activity' },
      { title: 'Vector Database Implementation', desc: 'Pinecone, Weaviate, Qdrant, or pgvector — schema design, indexing strategy, and access-control-aware retrieval.', icon: 'Database' },
    ],
  },
  // ─── Computer Vision ─────────────────────────────────────────
  {
    id: 'computer-vision',
    icon: 'Eye',
    title: 'Computer Vision',
    tagline: 'Visual intelligence — from defect detection to document understanding',
    desc: 'We deploy computer vision systems that work in the real world — messy lighting, varied angles, edge cases. From manufacturing defect detection to medical imaging to document OCR, our CV systems are production-hardened with active learning loops.',
    color: 'from-emerald-500 to-teal-600',
    services: [
      { title: 'Defect Detection', desc: 'Real-time visual inspection for manufacturing — sub-millisecond inference, active learning, and integration with production lines.', icon: 'ScanLine' },
      { title: 'Document Intelligence', desc: 'OCR, layout analysis, and information extraction from invoices, contracts, and forms — structured data from unstructured documents.', icon: 'FileText' },
      { title: 'Object Detection & Tracking', desc: 'Real-time object detection, multi-object tracking, and scene understanding for retail, security, and operations.', icon: 'Target' },
      { title: 'Medical Imaging', desc: 'HIPAA-compliant medical image analysis — segmentation, classification, and computer-aided diagnosis with explainability.', icon: 'HeartPulse' },
      { title: 'Edge Deployment', desc: 'Model optimization (quantization, pruning, distillation) and deployment to edge devices — Jetson, Coral, mobile.', icon: 'Cpu' },
      { title: 'Synthetic Data Generation', desc: 'Generate training data with diffusion models and 3D rendering — solve cold-start problems and rare edge cases.', icon: 'Sparkles' },
    ],
  },
  // ─── AI Infrastructure & Platform ────────────────────────────
  {
    id: 'ai-infrastructure',
    icon: 'Server',
    title: 'AI Infrastructure & Platform',
    tagline: 'The foundation — GPU clusters, training platforms, and cost optimization',
    desc: 'We build the infrastructure that makes AI scale. GPU cluster management, distributed training platforms, cost optimization, and the developer experience that lets your team ship faster. The difference between AI that works and AI that works at scale.',
    color: 'from-orange-500 to-red-600',
    services: [
      { title: 'GPU Cluster Management', desc: 'Kubernetes-based GPU scheduling with NVIDIA operators, multi-tenant quotas, and cost allocation per team.', icon: 'Server' },
      { title: 'Distributed Training', desc: 'Multi-GPU and multi-node training with DeepSpeed, FSDP, or Megatron — scale to billions of parameters without code rewrites.', icon: 'Network' },
      { title: 'AI Cost Optimization', desc: 'Spot instance orchestration, model distillation, and inference optimization — reduce AI compute costs by 40-70%.', icon: 'DollarSign' },
      { title: 'Model Optimization', desc: 'Quantization (INT8/INT4), pruning, knowledge distillation, and TensorRT compilation — faster inference, lower cost.', icon: 'Gauge' },
      { title: 'AI Developer Platform', desc: 'Internal ML platform with notebooks, experiment tracking, model registry, and one-click deployment — like Vertex AI, but yours.', icon: 'Code2' },
      { title: 'Inference Serving', desc: 'High-throughput inference serving with vLLM, TGI, or Triton — batching, streaming, and autoscaling for production LLM workloads.', icon: 'Zap' },
    ],
  },
  // ─── AI Strategy & Advisory ─────────────────────────────────
  {
    id: 'ai-strategy-advisory',
    icon: 'Target',
    title: 'AI Strategy & Advisory',
    tagline: 'Executive guidance for AI adoption — from opportunity assessment to roadmap',
    desc: 'We help leadership teams navigate the AI landscape with clarity. Opportunity assessment, use-case prioritization, build-vs-buy decisions, ROI modeling, and transformation roadmaps. The strategic foundation that ensures every AI investment delivers measurable business value.',
    color: 'from-blue-500 to-cyan-600',
    services: [
      { title: 'AI Opportunity Assessment', desc: 'Structured discovery process identifying and ranking AI use cases by business impact, feasibility, and data readiness across your organization.', icon: 'Search' },
      { title: 'AI Transformation Roadmap', desc: 'Multi-phase roadmap with prioritized use cases, resource requirements, success metrics, and quarterly milestones aligned to business strategy.', icon: 'Map' },
      { title: 'Build-vs-Buy Analysis', desc: 'Structured evaluation of build, buy, or partner decisions for each AI capability — TCO comparison, risk analysis, and strategic fit assessment.', icon: 'Scale' },
      { title: 'AI ROI Modeling', desc: 'Quantitative ROI models for AI investments — cost-benefit analysis, payback period, NPV, and sensitivity analysis with realistic assumptions.', icon: 'TrendingUp' },
      { title: 'AI Center of Excellence Design', desc: 'Organizational structure, governance model, talent strategy, and operating procedures for an internal AI capability that scales.', icon: 'Building2' },
      { title: 'Executive AI Literacy Programs', desc: 'Custom workshops and coaching for leadership teams — demystifying AI, setting realistic expectations, and building informed decision-making.', icon: 'GraduationCap' },
    ],
  },
  // ─── AI Governance, Risk & Compliance ────────────────────────
  {
    id: 'ai-governance',
    icon: 'Shield',
    title: 'AI Governance, Risk & Compliance',
    tagline: 'Responsible AI — governance frameworks, bias audits, and regulatory compliance',
    desc: 'We design and implement AI governance frameworks that ensure your systems are fair, transparent, accountable, and compliant with emerging regulations (EU AI Act, NIST AI RMF, ISO 42001). Build AI you can trust and defend.',
    color: 'from-red-500 to-orange-600',
    services: [
      { title: 'AI Governance Framework', desc: 'End-to-end governance framework covering model lifecycle, approval workflows, documentation standards, and accountability matrices.', icon: 'Shield' },
      { title: 'Bias & Fairness Auditing', desc: 'Systematic testing of AI systems for demographic bias, disparate impact, and fairness violations — with remediation recommendations.', icon: 'Scale' },
      { title: 'EU AI Act Compliance', desc: 'Gap analysis and remediation for EU AI Act requirements — risk classification, conformity assessment, technical documentation, and post-market monitoring.', icon: 'FileCheck' },
      { title: 'Model Risk Management', desc: 'SR 11-7 aligned model risk management for financial services — model inventory, validation, challenger models, and ongoing monitoring.', icon: 'AlertTriangle' },
      { title: 'AI Explainability & Transparency', desc: 'Implement explainability techniques (SHAP, LIME, counterfactuals) and model cards that meet regulatory and stakeholder requirements.', icon: 'Eye' },
      { title: 'AI Security & Adversarial Robustness', desc: 'Red-teaming, adversarial testing, and robustness evaluation against prompt injection, model extraction, and data poisoning attacks.', icon: 'ShieldCheck' },
    ],
  },
  // ─── Conversational AI & Chatbots ────────────────────────────
  {
    id: 'conversational-ai',
    icon: 'MessageSquare',
    title: 'Conversational AI & Chatbots',
    tagline: 'Production chatbots and voice assistants that actually work',
    desc: 'We build conversational AI systems that handle real complexity — multi-turn conversations, context management, tool use, and seamless human handoff. From customer support to internal helpdesks to voice assistants.',
    color: 'from-teal-500 to-cyan-600',
    services: [
      { title: 'Customer Support Chatbots', desc: 'AI-powered support that resolves 70-80% of queries autonomously — integrated with ticketing, CRM, and knowledge base systems.', icon: 'MessageSquare' },
      { title: 'Internal Helpdesk Assistants', desc: 'Employee-facing AI assistants for IT, HR, and operations — answering questions, filing tickets, and executing routine requests.', icon: 'Users' },
      { title: 'Voice AI Assistants', desc: 'Speech-to-text, NLU, and text-to-speech pipelines for phone-based voice assistants with sub-second latency.', icon: 'Phone' },
      { title: 'Multi-turn Conversation Management', desc: 'Sophisticated dialogue management with context tracking, intent routing, slot filling, and conversation repair.', icon: 'MessagesSquare' },
      { title: 'Human Handoff Systems', desc: 'Seamless escalation from AI to human agents with full context transfer — no repeated information, no friction.', icon: 'UserPlus' },
      { title: 'Conversational Analytics', desc: 'Dashboards showing conversation flows, resolution rates, sentiment trends, and top failure modes for continuous improvement.', icon: 'BarChart3' },
    ],
  },
  // ─── NLP & Text Intelligence ─────────────────────────────────
  {
    id: 'nlp-text-intelligence',
    icon: 'FileText',
    title: 'NLP & Text Intelligence',
    tagline: 'Extract value from unstructured text — classification, extraction, and search',
    desc: 'We build NLP systems that understand your domain. Custom classification, entity extraction, sentiment analysis, document summarization, and semantic search — trained on your data, deployed in your environment.',
    color: 'from-indigo-500 to-purple-600',
    services: [
      { title: 'Text Classification & Categorization', desc: 'Custom classifiers for support tickets, emails, documents — multi-label, hierarchical, and zero-shot classification with production accuracy.', icon: 'Tag' },
      { title: 'Named Entity Recognition', desc: 'Extract people, organizations, locations, dates, custom entities from unstructured text with domain-specific models.', icon: 'Search' },
      { title: 'Document Summarization', desc: 'Abstractive and extractive summarization for contracts, reports, meeting transcripts — with controllable length and focus.', icon: 'FileText' },
      { title: 'Sentiment & Intent Analysis', desc: 'Real-time analysis of customer feedback, reviews, and support conversations — sentiment, intent, emotion, and urgency detection.', icon: 'Heart' },
      { title: 'Semantic Search', desc: 'Power search over your documents with dense vector retrieval — find by meaning, not just keywords. Hybrid search with reranking for precision.', icon: 'Search' },
      { title: 'Multilingual NLP', desc: 'Process text across 100+ languages — translation, cross-lingual search, and language-agnostic embeddings for global operations.', icon: 'Globe' },
    ],
  },
  // ─── Predictive Analytics & Forecasting ───────────────────────
  {
    id: 'predictive-analytics',
    icon: 'TrendingUp',
    title: 'Predictive Analytics & Forecasting',
    tagline: 'Predict the future from your data — demand, churn, risk, and revenue',
    desc: 'We build predictive models that drive proactive decisions. Demand forecasting, churn prediction, risk scoring, and revenue projection — with full MLOps lifecycle, explainability, and measurable accuracy.',
    color: 'from-green-500 to-emerald-600',
    services: [
      { title: 'Demand Forecasting', desc: 'Time-series forecasting combining historical sales, promotions, weather, and events — 85%+ accuracy at SKU-store-day granularity.', icon: 'TrendingUp' },
      { title: 'Customer Churn Prediction', desc: 'Identify at-risk customers 30-60 days before they churn — with intervention recommendations and retention ROI modeling.', icon: 'Users' },
      { title: 'Revenue & Pipeline Forecasting', desc: 'Probabilistic revenue forecasts for sales pipeline, subscriptions, and recurring revenue — with confidence intervals and scenario analysis.', icon: 'DollarSign' },
      { title: 'Risk Scoring & Decision Models', desc: 'Credit risk, fraud risk, default risk models with explainability — compliant with financial services regulations and model risk management.', icon: 'Shield' },
      { title: 'Predictive Maintenance', desc: 'Equipment failure prediction from sensor data — schedule maintenance before failures, reduce downtime by 40-60%.', icon: 'Wrench' },
      { title: 'Capacity & Resource Planning', desc: 'Predict staffing, inventory, and infrastructure needs based on demand forecasts — optimize ahead of the curve.', icon: 'Gauge' },
    ],
  },
  // ─── Recommendation & Personalization ────────────────────────
  {
    id: 'recommendation-systems',
    icon: 'Star',
    title: 'Recommendation & Personalization',
    tagline: 'Personalize every interaction — products, content, and experiences at scale',
    desc: 'We build recommendation engines that drive engagement and revenue. Collaborative filtering, content-based, and deep learning recommenders — with cold-start solutions, A/B testing, and real-time serving.',
    color: 'from-pink-500 to-rose-600',
    services: [
      { title: 'Product Recommendation Engines', desc: 'Real-time product recommendations for e-commerce — "customers also bought", "frequently purchased together", personalized rankings.', icon: 'ShoppingBag' },
      { title: 'Content Personalization', desc: 'Dynamic content recommendations for media, blogs, and learning platforms — based on behavior, preferences, and context.', icon: 'BookOpen' },
      { title: 'Search Ranking & Relevance', desc: 'ML-powered search ranking that surfaces the most relevant results — learning-to-rank with click signals and business rules.', icon: 'Search' },
      { title: 'Next-Best-Action Models', desc: 'Real-time decisioning for marketing, sales, and customer success — the optimal next message, offer, or action for each customer.', icon: 'Target' },
      { title: 'Cold-Start Solutions', desc: 'Recommendations for new users and new items — content-based bootstrapping, popularity fallbacks, and exploration strategies.', icon: 'Sparkles' },
      { title: 'A/B Testing & Recommendation Analytics', desc: 'Experimentation framework for recommenders — holdout groups, online metrics, and causal impact measurement.', icon: 'BarChart3' },
    ],
  },
  // ─── Edge AI & IoT Intelligence ───────────────────────────────
  {
    id: 'edge-ai-iot',
    icon: 'Cpu',
    title: 'Edge AI & IoT Intelligence',
    tagline: 'AI at the edge — real-time inference on devices, gateways, and sensors',
    desc: 'We deploy AI models to edge devices for real-time inference without cloud round-trips. From IoT sensors to mobile phones to factory cameras — optimized models that run on constrained hardware.',
    color: 'from-amber-500 to-orange-600',
    services: [
      { title: 'Edge Model Optimization', desc: 'Quantization, pruning, and distillation to fit ML models on edge devices — Jetson, Coral, Raspberry Pi, mobile.', icon: 'Cpu' },
      { title: 'IoT Anomaly Detection', desc: 'Real-time anomaly detection on sensor streams — detect equipment failures, quality issues, and security threats at the edge.', icon: 'Activity' },
      { title: 'Edge Vision Systems', desc: 'Computer vision on edge devices — quality inspection, people counting, safety monitoring without cloud latency.', icon: 'Eye' },
      { title: 'Federated Learning', desc: 'Train models across distributed edge devices without centralizing data — privacy-preserving ML for regulated industries.', icon: 'Network' },
      { title: 'Edge-to-Cloud Pipelines', desc: 'Hybrid architectures that balance edge inference with cloud training — optimal latency, cost, and accuracy.', icon: 'Cloud' },
      { title: 'TinyML Deployment', desc: 'Deploy ML on microcontrollers (Arduino, ESP32) — sub-milliwatt inference for battery-powered IoT devices.', icon: 'Zap' },
    ],
  },
  // ─── AI-Powered Code Generation & Dev Tools ───────────────────
  {
    id: 'ai-code-tools',
    icon: 'Code2',
    title: 'AI-Powered Code Generation & Dev Tools',
    tagline: 'Internal developer tools powered by LLMs — copilots, code review, and documentation',
    desc: 'We build custom AI developer tools that understand your codebase, your patterns, and your conventions. Internal copilots, automated code review, documentation generation, and test writing — measured productivity gains.',
    color: 'from-violet-500 to-purple-600',
    services: [
      { title: 'Internal AI Code Copilots', desc: 'Custom copilots trained on your codebase, patterns, and conventions — IDE-integrated suggestions that match your engineering standards.', icon: 'Code2' },
      { title: 'Automated Code Review', desc: 'AI-powered code review that catches bugs, security issues, and style violations — integrated with GitHub/GitLab PR workflows.', icon: 'GitBranch' },
      { title: 'Documentation Generation', desc: 'Auto-generate API docs, README files, inline comments, and architecture diagrams from code — kept in sync automatically.', icon: 'FileText' },
      { title: 'Test Generation', desc: 'Automatically generate unit, integration, and e2e tests — with coverage analysis and edge case identification.', icon: 'CheckCircle2' },
      { title: 'Code Migration & Modernization', desc: 'AI-assisted migration of legacy codebases — language conversion, framework upgrades, and pattern modernization at scale.', icon: 'RefreshCw' },
      { title: 'Developer Productivity Analytics', desc: 'Measure the impact of AI tools on developer velocity — DORA metrics, cycle time, and adoption analysis.', icon: 'BarChart3' },
    ],
  },
  // ─── Voice AI & Speech Processing ─────────────────────────────
  {
    id: 'voice-ai-speech',
    icon: 'Mic',
    title: 'Voice AI & Speech Processing',
    tagline: 'Speech-to-text, text-to-speech, and voice analytics for enterprise',
    desc: 'We build voice AI systems for transcription, voice assistants, and call center analytics. Multi-speaker transcription, real-time captioning, emotion detection, and custom TTS voices.',
    color: 'from-cyan-500 to-blue-600',
    services: [
      { title: 'Speech-to-Text Transcription', desc: 'High-accuracy transcription for meetings, calls, and media — multi-speaker diarization, custom vocabulary, and real-time streaming.', icon: 'Mic' },
      { title: 'Text-to-Speech Synthesis', desc: 'Natural-sounding custom TTS voices for your brand — neural voice cloning, multi-lingual synthesis, and SSML control.', icon: 'Volume2' },
      { title: 'Call Center Analytics', desc: 'Automated analysis of customer calls — sentiment, intent, compliance, agent performance, and conversation quality scoring.', icon: 'Phone' },
      { title: 'Real-Time Captioning', desc: 'Sub-500ms live captioning for video calls, webinars, and broadcasts — with speaker identification and custom terminology.', icon: 'MessageSquare' },
      { title: 'Voice Biometrics & Authentication', desc: 'Speaker verification and identification for secure, frictionless authentication — anti-spoofing and liveness detection.', icon: 'Shield' },
      { title: 'Voice Search & Commands', desc: 'Wake-word detection, voice commands, and natural language understanding for hands-free interfaces.', icon: 'Zap' },
    ],
  },
  // ─── AI Training & Enablement ──────────────────────────────────
  {
    id: 'ai-training-enablement',
    icon: 'GraduationCap',
    title: 'AI Training & Enablement',
    tagline: 'Build internal AI capability — workshops, coaching, and certification programs',
    desc: 'We help organizations build internal AI capability through structured training programs. Executive workshops, engineer bootcamps, and ongoing coaching — so your team can ship AI systems independently.',
    color: 'from-emerald-500 to-green-600',
    services: [
      { title: 'Executive AI Workshops', desc: 'Half-day and full-day workshops for leadership — AI fundamentals, opportunity identification, and strategic decision-making.', icon: 'GraduationCap' },
      { title: 'ML Engineering Bootcamps', desc: 'Intensive 8-12 week programs that take engineers from ML basics to production deployment — project-based with real datasets.', icon: 'Code2' },
      { title: 'MLOps Certification Programs', desc: 'Structured curriculum covering MLflow, Kubeflow, model monitoring, and CI/CD for ML — with hands-on labs and assessments.', icon: 'Award' },
      { title: 'AI Product Management Training', desc: 'Equip PMs to lead AI products — use case prioritization, data requirements, model evaluation, and AI-specific product lifecycle.', icon: 'Target' },
      { title: 'Ongoing Coaching & Mentorship', desc: 'Weekly office hours, code review, and architecture guidance as your team ships their first production AI systems.', icon: 'Users' },
      { title: 'Internal AI Community Building', desc: 'Establish internal AI guilds, brown-bag sessions, and knowledge sharing — sustainable culture of AI excellence.', icon: 'BookOpen' },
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
  {
    name: 'Ahmed Jabady',
    slug: 'ahmed-jabady',
    role: 'Founder & Chief Strategist',
    bio: 'Visionary leader with 10+ years in digital transformation, AI strategy, and business automation. Ahmed founded Jabady Consulting to bridge the gap between enterprise-grade consulting and accessible transformation for growing businesses.',
    longBio: [
      'Ahmed started his career as a software engineer at a multinational logistics company before moving into strategy consulting. Over the last decade he has led more than 50 digital transformation engagements across Africa, Europe, and the Middle East.',
      'His obsession is simple: turning complex technology into measurable business outcomes. Ahmed has built automation platforms that have saved clients over $4M in combined operational costs and AI systems that process millions of transactions per month.',
      'When not building Jabady, Ahmed mentors early-stage founders through local accelerators and speaks regularly at conferences on AI strategy and African tech innovation.',
    ],
    specialties: ['Digital Transformation Strategy', 'AI & Automation', 'Business Architecture', 'Executive Advisory'],
    expertise: ['AI Strategy', 'Automation Architecture', 'Executive Advisory', 'Product Strategy'],
    certifications: ['AWS Cloud Practitioner', 'n8n Certified Expert', 'HubSpot Solutions Partner'],
    speakingEngagements: [
      { event: 'Africa Tech Summit', year: '2024', topic: 'AI for African SMEs: From Hype to Impact' },
      { event: 'Gitex Africa', year: '2023', topic: 'Building Automation-First Companies' },
    ],
    linkedin: 'https://www.linkedin.com/in/ahmed-jabady',
  },
  {
    name: 'Dr. Sarah Ochieng',
    slug: 'sarah-ochieng',
    role: 'Head of AI & Data Science',
    bio: 'PhD in Machine Learning with 8+ years building predictive models, NLP systems, and enterprise AI platforms for healthcare, finance, and logistics companies across three continents.',
    longBio: [
      'Sarah earned her PhD in Machine Learning from the University of Cape Town, focusing on transfer learning for low-resource languages. She has since shipped production ML systems in three regulated industries — healthcare, finance, and insurance.',
      'Before Jabady, Sarah led the data science team at a Pan-African fintech, where her fraud-detection models recovered $2.4M in annual losses within the first six months of deployment.',
      'Sarah is passionate about responsible AI — every model her team ships is audited for bias, fairness, and explainability. She has published 12 peer-reviewed papers and serves as a reviewer for NeurIPS and ICML.',
    ],
    specialties: ['Machine Learning', 'NLP & GenAI', 'Predictive Analytics', 'Data Architecture'],
    expertise: ['LLM Applications', 'RAG Systems', 'MLOps', 'Predictive Modeling', 'Responsible AI'],
    certifications: ['Google Cloud Professional ML Engineer', 'AWS ML Specialty', 'DeepLearning.AI Certified'],
    speakingEngagements: [
      { event: 'Deep Learning Indaba', year: '2024', topic: 'Production RAG Systems for Enterprise Knowledge' },
    ],
    linkedin: 'https://www.linkedin.com/in/sarah-ochieng',
  },
  {
    name: 'James Mwangi',
    slug: 'james-mwangi',
    role: 'Lead Automation Architect',
    bio: 'Certified n8n, Make, and Zapier expert with 100+ automation projects delivered. James specializes in designing complex multi-system workflows that eliminate manual work and scale operations.',
    longBio: [
      'James has spent the last seven years automating workflows for businesses of every size — from solo founders to listed enterprises. He has shipped over 100 production automation systems spanning CRM, ERP, marketing, finance, and operations.',
      'His philosophy: automation should be boring. The best automations are the ones nobody talks about because they just work, every day, without incident. James is known for building self-healing workflows with monitoring, alerts, and graceful degradation.',
      'James is one of fewer than 50 n8n Certified Experts globally and a frequent contributor to the n8n community template library.',
    ],
    specialties: ['Workflow Automation', 'n8n & Make', 'Process Engineering', 'CRM Integration'],
    expertise: ['n8n', 'Make.com', 'Zapier', 'API Integration', 'Process Engineering', 'Webhook Architecture'],
    certifications: ['n8n Certified Expert', 'Make Partner', 'Zapier Expert'],
    speakingEngagements: [
      { event: 'n8n Community Day', year: '2024', topic: 'Designing Self-Healing Automations' },
    ],
    linkedin: 'https://www.linkedin.com/in/james-mwangi',
  },
  {
    name: 'Fatima Hassan',
    slug: 'fatima-hassan',
    role: 'Head of Software Engineering',
    bio: 'Full-stack architect with deep expertise in SaaS platforms, enterprise systems, and cloud-native applications. Fatima leads our software engineering team in building production-grade, scalable solutions.',
    longBio: [
      'Fatima has been building software professionally for 12 years, the last six of them focused on multi-tenant SaaS platforms. She has shipped three platforms from zero to over $1M ARR and led migrations of legacy monoliths to event-driven microservices.',
      'Before Jabady, Fatima was a staff engineer at a leading African SaaS company where she designed the multi-tenant architecture that now serves over 30,000 businesses.',
      'Fatima is passionate about engineering excellence — code review culture, test automation, observability, and developer experience. She is a maintainer of two open-source libraries with combined 8,000+ GitHub stars.',
    ],
    specialties: ['SaaS Architecture', 'Cloud-Native Development', 'Enterprise Systems', 'API Design'],
    expertise: ['TypeScript', 'Next.js', 'Multi-tenant SaaS', 'Event-Driven Architecture', 'PostgreSQL', 'DDD'],
    certifications: ['AWS Solutions Architect Professional', 'CNCF CKAD'],
    linkedin: 'https://www.linkedin.com/in/fatima-hassan',
  },
  {
    name: 'David Kimani',
    slug: 'david-kimani',
    role: 'Cloud & DevOps Lead',
    bio: 'AWS and Azure certified cloud architect with expertise in Kubernetes, CI/CD, and infrastructure as code. David ensures every system we build is reliable, scalable, and secure.',
    longBio: [
      'David has been running production workloads in the cloud for nine years. He has designed Kubernetes platforms that handle billions of requests per month, implemented zero-downtime deployment pipelines, and led multiple SOC 2 / ISO 27001 readiness programs.',
      'Before Jabady, David was a senior platform engineer at a global SaaS company, where he reduced infrastructure costs by 38% through right-sizing, autoscaling, and spot-instance orchestration.',
      'David believes DevOps is a culture, not a role — every engineer at Jabady is empowered to ship to production with confidence through the tooling and observability his team provides.',
    ],
    specialties: ['Cloud Architecture', 'Kubernetes & Docker', 'CI/CD Pipelines', 'Observability'],
    expertise: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'ArgoCD', 'Prometheus', 'Grafana'],
    certifications: ['AWS Solutions Architect Professional', 'Azure Solutions Architect Expert', 'CNCF CKA', 'Certified Kubernetes Administrator'],
    linkedin: 'https://www.linkedin.com/in/david-kimani',
  },
  {
    name: 'Grace Wanjiku',
    slug: 'grace-wanjiku',
    role: 'Head of Client Success',
    bio: 'Customer success leader with a passion for ensuring every client achieves measurable outcomes. Grace oversees project delivery, client relationships, and continuous improvement programs.',
    longBio: [
      'Grace has led client success and delivery for B2B technology companies for over a decade. She has personally overseen 80+ transformation projects from kickoff to value realization.',
      'Her approach is outcome-driven: every Jabady engagement starts with a clearly defined success metric and a value-realization roadmap. Grace’s team monitors each project against those metrics weekly — if a project is at risk of missing its targets, intervention happens early.',
      'Before Jabady, Grace was Director of Customer Success at a US-based SaaS company where she led the post-sales org and grew net revenue retention from 102% to 118%.',
    ],
    specialties: ['Client Success', 'Project Management', 'Change Management', 'ROI Optimization'],
    expertise: ['Customer Success', 'Agile Delivery', 'Value Realization', 'Change Management', 'Stakeholder Management'],
    certifications: ['PMP', 'CSM', 'PROSCI Change Management'],
    linkedin: 'https://www.linkedin.com/in/grace-wanjiku',
  },
];

// ============================================================
// BLOG POSTS
// ============================================================
export const blogPosts: BlogPost[] = [
  {
    id: 'ai-automation-guide-2025',
    title: 'The Complete Guide to AI Automation for SMEs in 2025',
    excerpt: 'Discover how small and medium enterprises are leveraging AI automation to compete with larger companies, reduce costs by 40-70%, and scale operations without proportional headcount growth.',
    category: 'AI & Automation',
    author: 'Ahmed Jabady',
    authorSlug: 'ahmed-jabady',
    date: '2025-06-10',
    readTime: '12 min',
    tags: ['AI', 'Automation', 'SME', 'Strategy'],
    featured: true,
    body: [
      { type: 'paragraph', text: 'AI automation is no longer the exclusive domain of Fortune 500 companies. In 2025, small and medium enterprises (SMEs) have access to the same foundational models, automation platforms, and integration tooling that enterprises use — at a fraction of the cost. The barrier is no longer technology. The barrier is strategy, execution, and the willingness to redesign processes that have not changed in decades.' },
      { type: 'heading', text: 'Why SMEs Win with AI Automation' },
      { type: 'paragraph', text: 'SMEs have a structural advantage in AI adoption: fewer legacy systems, faster decision cycles, and leaders who can personally champion change. Where an enterprise takes 18 months to roll out a single AI use case across business units, an SME can ship three in a quarter. Speed compounds — early automation creates the data foundation that makes the next automation smarter.' },
      { type: 'callout', variant: 'info', text: 'The average SME recovers its AI automation investment within 90 days. After that, every additional automated workflow goes straight to operating margin.' },
      { type: 'heading', text: 'The 5-Pillar AI Automation Stack' },
      { type: 'paragraph', text: 'A complete SME AI automation stack rests on five pillars. Skipping any one of them creates brittle systems that break under load, produce inaccurate AI outputs, or require constant human intervention.' },
      { type: 'list', items: [
        'Data Foundation — centralized, clean, accessible. AI is only as good as the data it can see.',
        'Integration Layer — APIs, webhooks, and event buses that connect your systems.',
        'Workflow Engine — n8n, Make, or Zapier orchestrating the actual work.',
        'Intelligence Layer — LLMs, classification models, and decision systems on top of your data.',
        'Observability — monitoring, alerting, and human-in-the-loop fallbacks.',
      ]},
      { type: 'heading', text: 'Common Patterns We Ship for SMEs' },
      { type: 'paragraph', text: 'Every SME is different, but the high-ROI patterns repeat. After 120+ engagements, these are the automations that consistently deliver 5x+ ROI within the first quarter:' },
      { type: 'list', items: [
        'Lead capture + AI qualification + CRM sync across all marketing channels',
        'Customer support AI triage with human escalation and knowledge base RAG',
        'Automated invoicing, payment reminders, and accounts receivable follow-up',
        'Weekly executive dashboards generated automatically from operational data',
        'HR onboarding automation — equipment, accounts, training, and paperwork',
      ]},
      { type: 'heading', text: 'Getting Started: The 30-Day Sprint' },
      { type: 'paragraph', text: 'If you are an SME leader wondering where to start, here is the 30-day sprint we run with every new client. It produces measurable ROI in week four and creates the foundation for everything that comes after.' },
      { type: 'list', items: [
        'Week 1 — Audit current workflows, identify the three most painful manual processes, quantify their cost.',
        'Week 2 — Stand up data foundation (warehouse + ETL) for the systems feeding those workflows.',
        'Week 3 — Build and ship the first automation end-to-end with monitoring.',
        'Week 4 — Measure, iterate, and plan the next two automations.',
      ]},
      { type: 'callout', variant: 'success', text: 'One of our healthcare clients recovered 20 hours of admin time per week within 30 days of this sprint — and used the freed capacity to launch a new service line.' },
      { type: 'heading', text: 'Pitfalls to Avoid' },
      { type: 'paragraph', text: 'The most common failure mode is starting with the AI and working backward to the problem. AI for its own sake produces expensive demos. Start with the most painful, most frequent, most measurable workflow in your business — then ask whether AI can make it 10x faster, cheaper, or more accurate. If yes, build. If no, automate without AI first; you can add intelligence later.' },
      { type: 'paragraph', text: 'The second-most-common failure is treating automation as a one-time project. AI automation is a capability, not a deliverable. The companies that win treat it like product engineering — with roadmap, ownership, and continuous improvement.' },
      { type: 'heading', text: 'What to Do Next' },
      { type: 'paragraph', text: 'If you are an SME leader, the most valuable thing you can do this week is identify your top three most painful manual processes, estimate their cost in hours and dollars, and have a conversation with someone who has shipped AI automation in a business like yours. We do this for free in our 30-minute consultation — book one if it would help.' },
    ],
  },
  {
    id: 'choosing-automation-platform',
    title: 'n8n vs Make vs Zapier: Which Automation Platform is Right for Your Business?',
    excerpt: 'A detailed comparison of the three leading automation platforms — covering pricing, capabilities, self-hosting options, and when each platform is the best choice for specific business needs.',
    category: 'Automation',
    author: 'James Mwangi',
    authorSlug: 'james-mwangi',
    date: '2025-05-28',
    readTime: '9 min',
    tags: ['n8n', 'Make', 'Zapier', 'Comparison'],
    body: [
      { type: 'paragraph', text: 'The three platforms most businesses evaluate are n8n, Make (formerly Integromat), and Zapier. Each has clear strengths and clear failure modes. After shipping 100+ production automations across all three, here is the honest comparison — including when each is the wrong choice.' },
      { type: 'heading', text: 'Quick Verdict' },
      { type: 'list', items: [
        'Zapier — best for non-technical teams that need simple integrations fast and have budget.',
        'Make — best for visually complex workflows with conditional logic and mid-range budget.',
        'n8n — best for technical teams that want self-hosting, code-level control, and low cost at scale.',
      ]},
      { type: 'heading', text: 'Pricing at a Glance' },
      { type: 'paragraph', text: 'Pricing models differ fundamentally. Zapier charges per task executed. Make charges per operation but bundles them more efficiently. n8n offers a self-hosted option that is free for the software itself — you only pay for infrastructure.' },
      { type: 'callout', variant: 'info', text: 'At 100,000 monthly operations, expect: Zapier ~$300+/month, Make ~$150-200/month, self-hosted n8n ~$20-50/month in server costs.' },
      { type: 'heading', text: 'When to Pick Zapier' },
      { type: 'paragraph', text: 'Zapier has the largest app directory (7,000+ integrations) and the simplest UX. If your team has no technical resources and you need to ship a 3-step automation this afternoon, Zapier is the right answer. The trade-off is cost — Zapier becomes expensive fast, and complex multi-step workflows are hard to maintain.' },
      { type: 'heading', text: 'When to Pick Make' },
      { type: 'paragraph', text: 'Make shines when you need branching logic, iterations, error handling, and complex routing — all visually. The visual builder is genuinely excellent and far ahead of Zapier for sophisticated flows. The trade-off is learning curve and the per-operation pricing model, which makes high-volume workflows expensive.' },
      { type: 'heading', text: 'When to Pick n8n' },
      { type: 'paragraph', text: 'n8n is our default choice for production automation. It is open-source, self-hostable, supports custom nodes in JavaScript, and has a fair-code license that allows commercial use. For data-sensitive industries (finance, healthcare), self-hosting n8n keeps data inside your perimeter. The trade-off is engineering effort — n8n assumes technical competence.' },
      { type: 'callout', variant: 'warning', text: 'n8n Cloud is also available if you do not want to self-host, but the cost advantage over Make and Zapier narrows significantly. The real wins come with self-hosting.' },
      { type: 'heading', text: 'The Decision Framework' },
      { type: 'paragraph', text: 'In practice, we choose based on three questions: (1) How technical is the team that will own this? (2) How sensitive is the data? (3) What is the expected volume? If the team is technical, data is sensitive, or volume is high — n8n. If the team is non-technical but needs complex logic — Make. If simplicity and speed matter most and budget allows — Zapier.' },
      { type: 'paragraph', text: 'There is no universally right answer. We have clients running all three platforms in parallel for different use cases. The wrong answer is to pick a platform based on a recommendation without testing it against your real workflows.' },
    ],
  },
  {
    id: 'rag-enterprise-knowledge',
    title: 'Building Enterprise RAG Systems: From Theory to Production',
    excerpt: 'A technical deep-dive into implementing Retrieval-Augmented Generation systems that give your team instant access to institutional knowledge — securely and accurately.',
    category: 'Generative AI',
    author: 'Dr. Sarah Ochieng',
    authorSlug: 'sarah-ochieng',
    date: '2025-05-15',
    readTime: '15 min',
    tags: ['RAG', 'GenAI', 'Enterprise', 'Knowledge Management'],
    body: [
      { type: 'paragraph', text: 'Retrieval-Augmented Generation (RAG) is the architecture that makes LLMs useful inside enterprises. Without RAG, an LLM hallucinates confidently. With RAG, the same model answers grounded in your actual documents, with citations, and with the ability to say "I don\'t know" when the answer is not in your knowledge base. This article walks through the architecture we ship to production for every RAG engagement.' },
      { type: 'heading', text: 'Why RAG Beats Fine-Tuning for Knowledge' },
      { type: 'paragraph', text: 'Fine-tuning teaches an LLM a style or task. It does not teach facts. RAG provides facts at inference time, which means your knowledge base can change daily and the LLM always answers with current information. Fine-tuning is also expensive, slow to update, and impossible to audit. RAG is cheaper, faster, and produces auditable, source-cited answers.' },
      { type: 'callout', variant: 'info', text: 'For 90% of enterprise knowledge use cases, RAG is the right architecture. Fine-tuning is reserved for cases where the LLM must produce domain-specific syntax (SQL, code, structured output).' },
      { type: 'heading', text: 'The Production RAG Stack' },
      { type: 'paragraph', text: 'A production RAG system has six components, each with engineering decisions to make. Skipping any of them produces a system that demos well but fails in production.' },
      { type: 'list', items: [
        'Document Ingestion — connectors to Google Drive, Notion, Confluence, SharePoint, internal wikis',
        'Chunking Strategy — fixed-size, semantic, or hierarchical, depending on document structure',
        'Embedding Model — text-embedding-3-large, Cohere embed-multilingual, or self-hosted alternatives',
        'Vector Store — Pinecone, Weaviate, Qdrant, or pgvector for tight integration with Postgres',
        'Retrieval Logic — hybrid search (BM25 + dense), reranking, and metadata filtering',
        'Generation Layer — LLM choice, prompt engineering, and citation enforcement',
      ]},
      { type: 'heading', text: 'Chunking: The Most Important Decision' },
      { type: 'paragraph', text: 'Most RAG failures are chunking failures. Too-small chunks lose context. Too-large chunks dilute signal. The right answer depends on document type. For policies and procedures, hierarchical chunking by section works best. For conversational logs, semantic chunking at speaker turns. For technical docs, fixed-size chunks with overlap. There is no universal default — measure retrieval precision for your specific corpus and iterate.' },
      { type: 'callout', variant: 'warning', text: 'If your RAG demo answers correctly on the CEO\'s favorite question but fails on 30% of real user queries, you almost certainly have a chunking problem, not a model problem.' },
      { type: 'heading', text: 'Hybrid Search Beats Pure Vector' },
      { type: 'paragraph', text: 'Pure vector search misses exact-match queries — product codes, names, identifiers. Hybrid search combining BM25 (keyword) with dense vector retrieval catches both semantic and lexical matches. A reranker (Cohere Rerank, or a cross-encoder) on top pushes the right answer into the top 3 results 90%+ of the time.' },
      { type: 'heading', text: 'Citations Are Non-Negotiable' },
      { type: 'paragraph', text: 'Every answer in a production RAG system must cite its sources. Without citations, users cannot verify accuracy, and trust collapses the first time the system is wrong. Citations also enable "show me the source document" — which is how users build confidence in the system over time.' },
      { type: 'paragraph', text: 'We enforce citations at the prompt layer: the LLM is told to only use the provided context, to cite the source for every claim, and to explicitly say when the answer is not in the context. This single prompt engineering decision eliminates 80% of hallucinations.' },
      { type: 'heading', text: 'Security and Access Control' },
      { type: 'paragraph', text: 'In enterprise deployments, RAG must respect document-level access control. A finance team member asking about salaries should not get answers sourced from HR documents they cannot otherwise read. The vector store must carry access-control metadata, and retrieval must filter by the user\'s permissions before the LLM ever sees the context.' },
      { type: 'heading', text: 'Measuring RAG Quality' },
      { type: 'paragraph', text: 'Demo-quality is not production-quality. We measure RAG systems on retrieval precision (did we fetch the right context?), answer faithfulness (did the LLM stick to the context?), and answer relevance (did the LLM actually answer the question?). Tools like Ragas and TruLens automate these metrics so you can ship improvements with confidence.' },
      { type: 'paragraph', text: 'If you are building RAG in production, invest in evaluation harnesses early. The teams that ship reliable RAG systems are the ones that measure relentlessly — not the ones with the biggest LLM.' },
    ],
  },
  {
    id: 'digital-transformation-roadmap',
    title: 'The 5-Phase Digital Transformation Roadmap That Actually Works',
    excerpt: 'Most digital transformations fail because they lack structure. Here is the proven 5-phase framework we use to deliver measurable results for every client, every time.',
    category: 'Digital Transformation',
    author: 'Ahmed Jabady',
    authorSlug: 'ahmed-jabady',
    date: '2025-05-01',
    readTime: '10 min',
    tags: ['Transformation', 'Strategy', 'Framework', 'Process'],
    body: [
      { type: 'paragraph', text: '70% of digital transformations fail. They fail not because the technology is wrong, but because the process is wrong. After 120+ engagements, we use a five-phase framework that has produced measurable results every single time. This article walks through each phase with concrete deliverables and timelines.' },
      { type: 'heading', text: 'Phase 1: Discovery (1-2 weeks)' },
      { type: 'paragraph', text: 'Discovery is the most undervalued phase. Most teams want to skip it and start building. We refuse to. In Discovery, we interview leadership and frontline staff, audit existing systems, quantify manual workflows, and identify the highest-ROI opportunities. The deliverable is a transformation roadmap with ranked opportunities, projected ROI, and resource requirements.' },
      { type: 'callout', variant: 'info', text: 'Discovery surfaces opportunities leadership did not know existed. In one engagement, we found a single weekly report consuming 32 person-hours across four departments — automated in a week.' },
      { type: 'heading', text: 'Phase 2: Architecture Design (1 week)' },
      { type: 'paragraph', text: 'With opportunities ranked, we design the target architecture — data flows, system integrations, automation workflows, and AI capabilities. The deliverable is a system blueprint that every stakeholder signs off on before any code is written. This is also where we build the ROI model: how much will this cost, how much will it save, when does it pay back?' },
      { type: 'heading', text: 'Phase 3: Development & Integration (2-6 weeks)' },
      { type: 'paragraph', text: 'Build phase. We ship in one-week sprints with a demo at the end of each. Stakeholders see progress weekly, can course-correct, and build trust in the system before it goes live. Most projects ship to production in 4-6 weeks. Larger platforms take 8-12 weeks. Anything beyond 12 weeks is usually a sign of scope creep, not engineering complexity.' },
      { type: 'heading', text: 'Phase 4: Deployment (1 week)' },
      { type: 'paragraph', text: 'Deployment includes user training, documentation, monitoring dashboards, and a defined rollback plan. We never ship without observability — every automation has alerts on failure, latency, and accuracy. The deliverable is a production system with a documented runbook and on-call rotation.' },
      { type: 'heading', text: 'Phase 5: Optimization (ongoing)' },
      { type: 'paragraph', text: 'The first 90 days post-launch are where most transformation projects regress. Without active optimization, automation decays — data drifts, APIs change, edge cases accumulate. We retain every client for at least 90 days post-launch with weekly metrics review and monthly improvement sprints.' },
      { type: 'callout', variant: 'success', text: 'The 90-day optimization window is where ROI compounds. Most clients see another 20-30% improvement in automation effectiveness during this phase, on top of the initial deployment.' },
      { type: 'heading', text: 'Why This Framework Works' },
      { type: 'paragraph', text: 'Three things make this framework effective. First, it produces measurable ROI at every phase — Discovery surfaces quick wins, Build ships them, Optimization compounds them. Second, it forces stakeholder alignment early — the architecture blueprint prevents the "this is not what we asked for" moment. Third, it treats transformation as a continuous capability, not a one-time project.' },
      { type: 'paragraph', text: 'If your transformation initiative is stalling, the most likely cause is skipping Discovery or skipping Optimization. Both feel like overhead and both are non-negotiable.' },
    ],
  },
  {
    id: 'social-selling-automation',
    title: 'How to Build a Social Selling Machine That Captures 500+ Leads Monthly',
    excerpt: 'Step-by-step guide to automating lead capture, qualification, and nurturing across Facebook, Instagram, WhatsApp, and LinkedIn — turning social media into a revenue engine.',
    category: 'Social Selling',
    author: 'James Mwangi',
    authorSlug: 'james-mwangi',
    date: '2025-04-20',
    readTime: '11 min',
    tags: ['Social Selling', 'Lead Generation', 'Automation', 'WhatsApp'],
    body: [
      { type: 'paragraph', text: 'Social selling is not about posting more. It is about building a system that captures every lead that touches your social channels, qualifies them automatically, and nurtures them until they are ready to buy. This article walks through the exact system we ship for clients — one that consistently captures 500+ leads per month with under 5% manual effort.' },
      { type: 'heading', text: 'The Lead Capture Problem' },
      { type: 'paragraph', text: 'Most businesses lose 60-80% of social leads. A prospect comments on a post, sends a DM, fills out a form on Instagram — and the lead sits in a notification queue that nobody checks for 48 hours. By the time a salesperson responds, the prospect has moved on. Speed-to-lead is the single most predictive metric for conversion, and most businesses are 24+ hours slow.' },
      { type: 'callout', variant: 'warning', text: 'Leads contacted within 5 minutes convert at 9x the rate of leads contacted after 30 minutes. Yet most teams take 24+ hours to respond.' },
      { type: 'heading', text: 'The 4-Channel Capture Architecture' },
      { type: 'paragraph', text: 'A complete social selling system captures leads from four channels in parallel: Facebook (forms, messenger, comments), Instagram (DMs, story replies), WhatsApp (click-to-chat from ads and bio), and LinkedIn (connection requests, messages, comments). Each channel has its own integration pattern, but all feed into a single CRM with unified lead scoring.' },
      { type: 'list', items: [
        'Facebook — Webhook on form submission, messenger API for DMs, comment-detection automation',
        'Instagram — Graph API for DMs and story mentions, comment-to-DM automation',
        'WhatsApp — WhatsApp Business API with template messages and chatbot handoff',
        'LinkedIn — Sales Navigator integration with connection-request automation (compliant)',
      ]},
      { type: 'heading', text: 'AI Qualification Flow' },
      { type: 'paragraph', text: 'Once a lead is captured, the qualification flow kicks in. An LLM-powered assistant sends a personalized first message, asks 3-5 qualifying questions (budget, timeline, use case), and routes the lead to the right salesperson with a complete context summary. The whole flow takes under 90 seconds from lead capture to salesperson notification.' },
      { type: 'paragraph', text: 'The AI is instructed to be helpful, not pushy. It answers basic questions about pricing, capabilities, and case studies. If the lead signals buying intent (asks for a demo, asks for pricing), the AI immediately escalates to a human. Otherwise, it qualifies and routes — never blocking the sales conversation.' },
      { type: 'heading', text: 'Nurture Sequences' },
      { type: 'paragraph', text: 'Leads that do not convert immediately enter nurture sequences tailored to their channel and qualification. WhatsApp leads get short, conversational nudges over 14 days. Email leads get longer-form value content. LinkedIn leads get connection-warming messages and content shares. Every sequence has a defined exit (converted, unsubscribed, or qualified-out).' },
      { type: 'callout', variant: 'info', text: 'One client recovered 67 previously "lost" leads in the first week of turning on nurture sequences — that\'s $200K in pipeline from leads that had been sitting untouched.' },
      { type: 'heading', text: 'Measuring What Matters' },
      { type: 'paragraph', text: 'The vanity metric is follower count. The metric that matters is pipeline created. Every social selling system should report on: leads captured by channel, qualification rate, time-to-first-response, conversion to meeting, and conversion to closed-won. If a channel is not producing pipeline, kill it and double down on what works.' },
      { type: 'paragraph', text: 'Social selling is not a marketing exercise — it is a revenue operation. Treat it like one and the numbers follow.' },
    ],
  },
  {
    id: 'predictive-analytics-business',
    title: 'Predictive Analytics for Business: From Data to Decisions',
    excerpt: 'How predictive analytics is transforming business decision-making — with real examples from healthcare, finance, and e-commerce showing 85%+ forecast accuracy.',
    category: 'Machine Learning',
    author: 'Dr. Sarah Ochieng',
    authorSlug: 'sarah-ochieng',
    date: '2025-04-05',
    readTime: '13 min',
    tags: ['ML', 'Predictive', 'Analytics', 'Decision Making'],
    body: [
      { type: 'paragraph', text: 'Predictive analytics is the difference between reacting to what happened and acting on what will happen. After eight years of shipping predictive models in three regulated industries, here is what works, what does not, and the patterns that produce 85%+ forecast accuracy in production.' },
      { type: 'heading', text: 'The Three Use Cases That Matter' },
      { type: 'paragraph', text: 'Most predictive analytics projects fail because they pick the wrong use case. The right use cases share three traits: (1) the outcome is measurable, (2) the cost of being wrong is bounded, and (3) the data exists to train a model with sufficient signal. After 80+ projects, three use cases consistently meet all three criteria:' },
      { type: 'list', items: [
        'Demand forecasting — inventory, staffing, capacity planning',
        'Churn prediction — customers, employees, subscription tiers',
        'Risk scoring — fraud, default, equipment failure',
      ]},
      { type: 'heading', text: 'Demand Forecasting in Practice' },
      { type: 'paragraph', text: 'A retail client was using a 13-week moving average for demand forecasting and carrying 40% excess inventory. We built a model combining historical sales, promotional calendars, weather, and local events. Forecast accuracy improved from 62% to 89% in eight weeks. Inventory carrying costs dropped $480K in the first year — and stockouts dropped 78%.' },
      { type: 'callout', variant: 'success', text: 'Demand forecasting is the highest-ROI predictive analytics use case for any business with inventory or capacity constraints. Payback is typically under 6 months.' },
      { type: 'heading', text: 'Churn: The Hidden Revenue Leak' },
      { type: 'paragraph', text: 'Most companies do not know they are losing customers until the customer is gone. Predictive churn changes that — the model flags customers at risk 30-60 days before they actually churn, giving the customer success team a window to intervene. A SaaS client reduced monthly churn from 4.2% to 1.8% in four months using this approach.' },
      { type: 'heading', text: 'Risk Scoring: Beyond Credit' },
      { type: 'paragraph', text: 'Risk scoring extends far beyond credit decisions. Insurance uses it for fraud detection. Manufacturing for predictive maintenance. Healthcare for patient deterioration. In every case, the model identifies high-risk cases early enough to intervene — and the intervention is the value, not the score itself.' },
      { type: 'callout', variant: 'warning', text: 'A risk model without an intervention workflow is wasted. Always design the intervention before the model — what action will you take, who takes it, how is it measured?' },
      { type: 'heading', text: 'The Production Model Lifecycle' },
      { type: 'paragraph', text: 'Most predictive analytics projects ship a model and then watch accuracy decay over 6-12 months. Production ML requires a lifecycle: monitoring for data drift, scheduled retraining, A/B testing of new models, and rollback when performance regresses. Without MLOps, your model\'s half-life is shorter than you think.' },
      { type: 'list', items: [
        'Monitor — track prediction distribution, input data drift, and ground-truth accuracy daily',
        'Retrain — schedule retraining monthly at minimum, weekly for high-volatility use cases',
        'A/B test — never ship a new model to 100% of traffic; ramp up from 5% to 50% to 100%',
        'Rollback — automated rollback if accuracy drops below threshold for 24 hours',
      ]},
      { type: 'heading', text: 'The Build-vs-Buy Decision' },
      { type: 'paragraph', text: 'Not every predictive use case requires a custom model. For common use cases (demand forecasting, churn, fraud), pre-built solutions exist that ship in weeks, not months. Custom models make sense when your data is unique, your use case is differentiated, or your regulatory environment requires explainability that off-the-shelf models cannot provide.' },
      { type: 'paragraph', text: 'The right answer is usually hybrid: buy the commoditized pieces, build the differentiated ones. We have clients using BigQuery ML for baseline forecasts and custom models for the top-10% most valuable use cases — best of both worlds.' },
    ],
  },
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
// BLOG AUTHORS (derived from team members for filterable blog)
// ============================================================
export const blogAuthors: BlogAuthor[] = teamMembers.map((m) => ({
  name: m.name,
  slug: m.slug,
  role: m.role,
  bio: m.bio,
  linkedin: m.linkedin,
}));

// ============================================================
// CASE STUDY DETAILS (extends caseStudies with long-form content)
// ============================================================
export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  'sme-automation': {
    overview:
      'A 50-person professional services firm was losing 20+ hours per week to manual invoicing, client reporting, and cross-tool data entry. Their existing stack — HubSpot, QuickBooks, Asana, and Google Workspace — worked, but the seams between them were stitched together with spreadsheets and copy-paste. We rebuilt those seams with a unified automation layer that turned four disconnected tools into one operating system.',
    objectives: [
      'Reduce manual administrative workload by 60% within 8 weeks',
      'Eliminate duplicate data entry across CRM, accounting, and project management',
      'Give leadership real-time visibility into utilization, invoicing, and pipeline',
      'Build a foundation that could scale to 2x headcount without proportional admin growth',
    ],
    approach: [
      'Discovery week — interviewed 12 team members across operations, finance, and leadership to map every manual workflow and quantify its time cost',
      'Architecture sprint — designed an n8n-based automation layer connecting HubSpot, QuickBooks, Asana, and Google Workspace through their public APIs',
      'Built a real-time data warehouse on Postgres with nightly ETL from all four systems',
      'Implemented an executive dashboard in Metabase showing utilization, pipeline, and cash position',
      'Shipped 9 production automations: lead-to-project, project-to-invoice, invoice-to-reminder, and weekly auto-reporting',
      'Trained the operations team on monitoring and exception handling via a runbook and on-call rotation',
    ],
    resultsBreakdown: [
      { metric: '65%', value: '65%', label: 'Reduction in manual admin work' },
      { metric: '40%', value: '40%', label: 'Faster invoicing cycle' },
      { metric: '20+', value: '20+', label: 'Hours per week recovered' },
      { metric: '100%', value: '100%', label: 'Real-time visibility across operations' },
    ],
    testimonial: {
      quote: 'Jabady transformed our entire operation. What used to take our team 20 hours a week now runs automatically. The ROI was visible within the first month.',
      name: 'Sarah Mitchell',
      title: 'CEO, TechScale Solutions',
    },
    timeline: [
      { phase: 'Discovery', duration: '1 week', description: 'Workflow audit and stakeholder interviews' },
      { phase: 'Architecture', duration: '1 week', description: 'System blueprint and ROI model' },
      { phase: 'Build', duration: '4 weeks', description: '9 automations, data warehouse, dashboards' },
      { phase: 'Deploy', duration: '1 week', description: 'Training, documentation, monitoring' },
      { phase: 'Optimize', duration: '1 week', description: 'Iteration based on real usage data' },
    ],
    techStack: ['n8n', 'PostgreSQL', 'Metabase', 'HubSpot API', 'QuickBooks API', 'Asana API', 'Google Workspace API'],
  },
  'crm-sales': {
    overview:
      'A direct-to-consumer e-commerce brand was generating 3,000+ leads per month from paid social, organic content, and influencer partnerships — but had no automated way to qualify, score, or follow up. Leads sat in a Google Sheet for 24-48 hours before a salesperson reached out, and conversion rates were stuck at 1.8%. We rebuilt the entire lead-to-meeting pipeline end-to-end in six weeks.',
    objectives: [
      'Triple qualified meetings booked from existing lead volume',
      'Reduce time-to-first-response from 24+ hours to under 5 minutes',
      'Build a lead scoring system that surfaces sales-ready prospects automatically',
      'Create nurture sequences for leads not yet ready to buy',
    ],
    approach: [
      'Stood up HubSpot as the CRM of record, replacing the Google Sheet lead tracker',
      'Built automated lead capture from Facebook Lead Ads, Instagram forms, and the website contact form',
      'Implemented AI-powered lead scoring based on demographic fit, engagement signals, and source quality',
      'Designed 6-step email nurture sequences with branching logic based on lead score and behavior',
      'Integrated Calendly for self-serve meeting booking, eliminating the back-and-forth emails',
      'Built a sales intelligence dashboard showing pipeline velocity, conversion by source, and rep performance',
    ],
    resultsBreakdown: [
      { metric: '3x', value: '3x', label: 'Increase in qualified meetings' },
      { metric: '45%', value: '45%', label: 'Improvement in conversion rate' },
      { metric: '<5min', value: '<5min', label: 'Time-to-first-response' },
      { metric: '24/7', value: '24/7', label: 'Automated lead nurturing' },
    ],
    testimonial: {
      quote: 'We went from manual lead tracking in spreadsheets to a fully automated sales pipeline. Our conversion rate tripled and our sales team finally focuses on closing, not data entry.',
      name: 'Amara Johnson',
      title: 'VP Sales, PropertyHub',
    },
    timeline: [
      { phase: 'Discovery', duration: '1 week', description: 'Lead flow audit and CRM requirements' },
      { phase: 'Build', duration: '3 weeks', description: 'HubSpot implementation, lead capture, scoring, nurture' },
      { phase: 'Integrate', duration: '1 week', description: 'Calendly, dashboards, sales intelligence' },
      { phase: 'Deploy', duration: '1 week', description: 'Sales team training and rollout' },
    ],
    techStack: ['HubSpot', 'n8n', 'Facebook Lead Ads API', 'Calendly', 'SendGrid', 'Metabase'],
  },
  'ai-chatbot': {
    overview:
      'A healthcare provider was spending $15K per month on a combination of in-house support staff and an outsourced contact center, with average response times of 48 hours on patient queries. Their knowledge base existed — it was just buried in PDFs and a legacy intranet nobody used. We deployed a HIPAA-aware AI assistant that resolved 80% of queries instantly and escalated the rest with full context.',
    objectives: [
      'Reduce average response time from 48 hours to under 1 minute',
      'Cut monthly support cost by 60% while improving CSAT',
      'Provide 24/7 coverage without expanding the support team',
      'Maintain HIPAA compliance for all patient-facing AI interactions',
    ],
    approach: [
      'Audited the existing knowledge base (312 documents across 4 systems) and consolidated into a single source of truth',
      'Built a RAG pipeline with access-controlled retrieval — patient queries never return staff-only documents',
      'Deployed a custom chatbot UI on the patient portal with handoff to live agents when needed',
      'Trained the LLM to recognize medical urgency signals and escalate immediately',
      'Implemented a feedback loop where every unresolved query became a knowledge base improvement',
      'Shipped a staff dashboard showing query volume, resolution rate, and escalation patterns',
    ],
    resultsBreakdown: [
      { metric: '80%', value: '80%', label: 'Queries resolved by AI' },
      { metric: '<30s', value: '<30s', label: 'Average response time' },
      { metric: '$10K', value: '$10K', label: 'Monthly cost savings' },
      { metric: '+18', value: '+18', label: 'CSAT point improvement' },
    ],
    testimonial: {
      quote: 'Their AI chatbot deployment reduced our support costs by 70% and actually improved customer satisfaction scores. The team understood our business before writing a single line of code.',
      name: 'David Chen',
      title: 'COO, MediCare Plus',
    },
    timeline: [
      { phase: 'Discovery', duration: '1 week', description: 'Knowledge base audit and HIPAA requirements' },
      { phase: 'Build', duration: '2 weeks', description: 'RAG pipeline, chatbot UI, escalation logic' },
      { phase: 'Deploy', duration: '1 week', description: 'Phased rollout, staff training, monitoring' },
    ],
    techStack: ['OpenAI GPT-4', 'Pinecone', 'LangChain', 'Next.js', 'Vercel', 'Zendesk API'],
  },
  'social-lead-automation': {
    overview:
      'A real estate firm was generating leads from Facebook, Instagram, WhatsApp, and phone calls — but every channel had a different process, a different spreadsheet, and a different person responsible. Leads were falling through the cracks daily, and leadership had no visibility into conversion rates by channel. We unified everything into a single CRM-anchored pipeline in five weeks.',
    objectives: [
      'Capture 500+ leads per month across all social channels on autopilot',
      'Reduce response time on social leads from 24 hours to under 5 minutes',
      'Give leadership visibility into conversion rates by channel',
      'Automate 80% of lead qualification so agents focus only on warm prospects',
    ],
    approach: [
      'Connected Facebook Lead Ads, Instagram DMs, WhatsApp Business, and web contact form to a single intake webhook',
      'Built AI qualification flow: 3-5 questions to assess budget, timeline, and property interest',
      'Integrated with the existing Pipedrive CRM with automated pipeline stage progression',
      'Designed nurture sequences per channel (WhatsApp for warm leads, email for cold, retargeting for engaged)',
      'Built a property-matching automation that suggested relevant listings based on lead preferences',
      'Created a leadership dashboard showing lead volume, qualification rate, and conversion by channel',
    ],
    resultsBreakdown: [
      { metric: '500+', value: '500+', label: 'Monthly leads auto-captured' },
      { metric: '5x', value: '5x', label: 'Faster response time' },
      { metric: '30%', value: '30%', label: 'Increase in qualified showings' },
      { metric: '4', value: '4', label: 'Channels unified into one pipeline' },
    ],
    testimonial: {
      quote: 'From strategy to execution, Jabady delivered a complete digital transformation that exceeded every target.',
      name: 'Michael Torres',
      title: 'Founder, ShopWave',
    },
    timeline: [
      { phase: 'Discovery', duration: '1 week', description: 'Channel audit and CRM requirements' },
      { phase: 'Build', duration: '3 weeks', description: 'Multi-channel capture, AI qualification, CRM integration' },
      { phase: 'Deploy', duration: '1 week', description: 'Agent training, dashboard rollout' },
    ],
    techStack: ['Pipedrive', 'n8n', 'Meta Graph API', 'WhatsApp Business API', 'OpenAI', 'Metabase'],
  },
  'data-platform': {
    overview:
      'A financial services firm had data scattered across 12 different systems — CRM, ERP, accounting, two different BI tools, and a custom risk management platform. Strategic decisions were made on stale reports compiled manually each month. We built a unified data warehouse with real-time dashboards and predictive analytics models that became the operational nervous system of the company.',
    objectives: [
      'Achieve 100% data visibility across all 12 source systems',
      'Reduce reporting cycle time from 2 weeks to real-time',
      'Achieve 85%+ forecast accuracy on revenue and risk metrics',
      'Save $200K+ annually in manual reporting and reconciliation costs',
    ],
    approach: [
      'Designed a dimensional data warehouse in Snowflake with conformed dimensions across business units',
      'Built 12 ETL pipelines using Airflow with idempotent incremental loading and data quality checks',
      'Implemented dbt models for the transformed analytics layer with full lineage and testing',
      'Created 23 executive dashboards in Tableau covering revenue, risk, operations, and customer metrics',
      'Deployed a predictive model for revenue forecasting with 85% accuracy at 30-day horizon',
      'Built a risk-scoring model for loan default with explainability via SHAP values',
    ],
    resultsBreakdown: [
      { metric: '$200K+', value: '$200K+', label: 'Annual savings from eliminated manual reporting' },
      { metric: '100%', value: '100%', label: 'Data visibility across all departments' },
      { metric: '10x', value: '10x', label: 'Faster reporting cycle' },
      { metric: '85%', value: '85%', label: 'Forecast accuracy' },
    ],
    testimonial: {
      quote: 'Their data platform gave us visibility we never had before. We can now make decisions in minutes instead of waiting weeks for reports.',
      name: 'Lisa Wang',
      title: 'CFO, CapitalCore',
    },
    timeline: [
      { phase: 'Discovery', duration: '2 weeks', description: 'Source system audit and data warehouse design' },
      { phase: 'Build', duration: '5 weeks', description: 'ETL pipelines, dbt models, dashboards, predictive models' },
      { phase: 'Deploy', duration: '2 weeks', description: 'Training, documentation, model monitoring' },
      { phase: 'Optimize', duration: '1 week', description: 'Performance tuning and query optimization' },
    ],
    techStack: ['Snowflake', 'Airflow', 'dbt', 'Tableau', 'Python', 'scikit-learn', 'SHAP'],
  },
  'saas-platform': {
    overview:
      'A professional services firm had a proprietary consulting methodology that clients kept asking to access between engagements. They wanted to productize it as a SaaS platform — from concept to production in 12 weeks. We designed, built, and launched a multi-tenant SaaS with subscription billing, admin tools, and analytics — and they hit $30K MRR within 90 days of launch.',
    objectives: [
      'Productize a consulting methodology into a scalable SaaS platform',
      'Ship from concept to production in 12 weeks',
      'Achieve $30K MRR within 90 days of launch',
      'Build multi-tenant architecture that scales to 10,000+ customers',
    ],
    approach: [
      'Designed multi-tenant data architecture with row-level security per tenant',
      'Built Next.js frontend with role-based access control and white-label theming',
      'Implemented subscription billing with Stripe — monthly, annual, and per-seat pricing',
      'Created admin dashboard for tenant management, billing insights, and feature flags',
      'Built embedded analytics so each customer could see their own usage and outcomes',
      'Designed a public API for enterprise customers wanting deeper integrations',
      'Implemented comprehensive observability — Sentry for errors, Datadog for performance, PostHog for product analytics',
    ],
    resultsBreakdown: [
      { metric: '$30K', value: '$30K', label: 'MRR within 90 days' },
      { metric: '50+', value: '50+', label: 'Beta users in month one' },
      { metric: '10K+', value: '10K+', label: 'Monthly transactions processed' },
      { metric: '12', value: '12', label: 'Weeks from concept to launch' },
    ],
    testimonial: {
      quote: 'From strategy to execution, Jabady delivered a complete SaaS platform that exceeded every target.',
      name: 'James Okafor',
      title: 'Managing Director, SwiftMove Logistics',
    },
    timeline: [
      { phase: 'Discovery & Design', duration: '2 weeks', description: 'Product spec, multi-tenant architecture, UX design' },
      { phase: 'Core Build', duration: '6 weeks', description: 'Auth, billing, core features, admin dashboard' },
      { phase: 'Integration', duration: '2 weeks', description: 'Stripe, analytics, observability, public API' },
      { phase: 'Launch', duration: '2 weeks', description: 'Beta program, performance tuning, production launch' },
    ],
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe', 'NextAuth.js', 'Vercel', 'Sentry', 'PostHog'],
  },
};

// ============================================================
// PARTNERS & TECHNOLOGY
// ============================================================
export const partners: Partner[] = [
  { name: 'n8n', category: 'automation', description: 'Certified n8n Expert — building self-hosted, scalable workflow automation for growing businesses.', website: 'https://n8n.io', certified: true },
  { name: 'Make', category: 'automation', description: 'Make Partner — designing visually complex automation flows with conditional logic.', website: 'https://make.com', certified: true },
  { name: 'Zapier', category: 'automation', description: 'Zapier Expert — quick-deployment integrations across 7,000+ apps.', website: 'https://zapier.com', certified: true },
  { name: 'AWS', category: 'cloud', description: 'AWS Solutions Partner — certified architects across compute, data, and ML services.', website: 'https://aws.amazon.com', certified: true },
  { name: 'Azure', category: 'cloud', description: 'Microsoft Azure Solutions Partner — enterprise cloud architecture and migration.', website: 'https://azure.microsoft.com', certified: true },
  { name: 'Google Cloud', category: 'cloud', description: 'Google Cloud Partner — data engineering, ML, and infrastructure modernization.', website: 'https://cloud.google.com', certified: true },
  { name: 'OpenAI', category: 'ai', description: 'Building production LLM applications with GPT-4, embeddings, and Whisper.', website: 'https://openai.com' },
  { name: 'Anthropic', category: 'ai', description: 'Deploying Claude for enterprise knowledge, code generation, and analysis workflows.', website: 'https://anthropic.com' },
  { name: 'HubSpot', category: 'crm', description: 'HubSpot Solutions Partner — implementation, integration, and pipeline automation.', website: 'https://hubspot.com', certified: true },
  { name: 'Salesforce', category: 'crm', description: 'Salesforce implementation and integration for enterprise CRM ecosystems.', website: 'https://salesforce.com' },
  { name: 'Snowflake', category: 'data', description: 'Snowflake partner for cloud data warehouse design and implementation.', website: 'https://snowflake.com' },
  { name: 'Vercel', category: 'dev', description: 'Vercel Pro Partner — Next.js deployment, edge functions, and frontend observability.', website: 'https://vercel.com', certified: true },
];

// ============================================================
// JOB OPENINGS — Careers page
// ============================================================
export const jobOpenings: JobOpening[] = [
  {
    id: 'senior-automation-engineer',
    title: 'Senior Automation Engineer',
    department: 'Engineering',
    location: 'Nairobi, Kenya (Hybrid)',
    type: 'full-time',
    remote: true,
    description: 'Lead end-to-end automation projects for our clients — from discovery workshops to production deployment. You will own the technical architecture for 3-5 concurrent engagements, mentor junior engineers, and contribute to our internal automation patterns library.',
    responsibilities: [
      'Design and build production automation systems in n8n, Make, and custom code',
      'Lead discovery workshops with client stakeholders to map workflows and quantify ROI',
      'Architect data integrations across CRMs, ERPs, marketing platforms, and custom APIs',
      'Implement monitoring, alerting, and runbooks for every production automation',
      'Mentor mid-level engineers through code review and pairing',
      'Contribute to internal tooling and reusable patterns library',
    ],
    requirements: [
      '5+ years building production automation in n8n, Make, Zapier, or equivalent',
      'Strong JavaScript/TypeScript — comfortable writing custom integrations',
      'Experience with at least 3 of: HubSpot, Salesforce, QuickBooks, Stripe, Slack APIs',
      'Demonstrated ability to communicate technical concepts to non-technical stakeholders',
      'Track record of shipping automation that produced measurable business outcomes',
    ],
    niceToHave: [
      'n8n Certified Expert or Make Partner certification',
      'Experience with RAG systems and LLM-powered automation',
      'Background in a regulated industry (healthcare, finance)',
    ],
    benefits: [
      'Competitive salary (KES 600K – 1.2M gross monthly, commensurate with experience)',
      'Remote-first culture with quarterly team gatherings in Nairobi',
      'Health insurance for you and immediate family',
      'Annual learning budget (courses, conferences, certifications)',
      'Equity participation for senior roles after 12 months',
    ],
  },
  {
    id: 'ai-engineer',
    title: 'AI / ML Engineer',
    department: 'AI & Data Science',
    location: 'Remote (Africa / Europe)',
    type: 'full-time',
    remote: true,
    description: 'Build production AI systems — RAG applications, predictive models, and LLM-powered automation — for clients across healthcare, finance, and SaaS. You will work end-to-end: data preparation, model selection, deployment, and monitoring.',
    responsibilities: [
      'Design and ship RAG systems for enterprise knowledge management',
      'Build predictive models (churn, demand, risk) with full MLOps lifecycle',
      'Implement LLM-powered features (chatbots, copilots, classification, extraction)',
      'Establish evaluation harnesses and monitoring for model quality',
      'Document architecture decisions and present to client stakeholders',
      'Stay current with LLM and ML tooling landscape — bring the best to our clients',
    ],
    requirements: [
      '4+ years building production ML systems (not just notebooks)',
      'Strong Python — pandas, scikit-learn, PyTorch or TensorFlow',
      'Experience with at least one vector database (Pinecone, Weaviate, Qdrant, pgvector)',
      'Familiarity with MLOps tools — MLflow, Weights & Biases, or equivalent',
      'Production mindset — testing, monitoring, and operational excellence',
    ],
    niceToHave: [
      'Published research in NLP, ML, or related field',
      'Experience with LangChain, LlamaIndex, or equivalent LLM frameworks',
      'Cloud certification (AWS ML Specialty, GCP Professional ML Engineer)',
    ],
    benefits: [
      'Competitive salary (commensurate with experience and location)',
      'Remote-first with flexible hours',
      'Health insurance and wellness stipend',
      'Annual learning budget',
      'Conference attendance (one international per year)',
    ],
  },
  {
    id: 'full-stack-engineer',
    title: 'Senior Full-Stack Engineer',
    department: 'Engineering',
    location: 'Remote (Africa / Europe)',
    type: 'full-time',
    remote: true,
    description: 'Build production SaaS platforms and internal tools for our clients. You will own features end-to-end — from architecture to deployment — and collaborate closely with designers, automation engineers, and AI engineers.',
    responsibilities: [
      'Design and ship multi-tenant SaaS applications in Next.js, TypeScript, and PostgreSQL',
      'Build admin dashboards, public APIs, and integration layers with Stripe, HubSpot, and others',
      'Implement comprehensive observability — Sentry, structured logging, performance monitoring',
      'Write thorough tests (unit, integration, e2e) and review code from peers',
      'Participate in architecture decisions and contribute to engineering culture',
    ],
    requirements: [
      '5+ years building production web applications',
      'Expert TypeScript and React/Next.js experience',
      'Strong PostgreSQL and schema design skills',
      'Experience with multi-tenant SaaS architecture patterns',
      'Familiarity with modern DevOps — Docker, CI/CD, infrastructure as code',
    ],
    niceToHave: [
      'Open-source contributions',
      'Experience with event-driven architecture',
      'Background in payment systems or billing',
    ],
    benefits: [
      'Competitive salary (commensurate with experience and location)',
      'Remote-first with flexible hours',
      'Health insurance and wellness stipend',
      'Annual learning budget',
      'Equity participation after 12 months',
    ],
  },
  {
    id: 'client-success-manager',
    title: 'Client Success Manager',
    department: 'Client Success',
    location: 'Nairobi, Kenya (Hybrid)',
    type: 'full-time',
    remote: false,
    description: 'Own the post-sale relationship for 8-12 active clients. You will be the primary point of contact, drive value realization, and ensure every client hits the success metrics defined at kickoff. This is not a sales role — this is a delivery and retention role.',
    responsibilities: [
      'Lead client kickoff, weekly status, and quarterly business reviews',
      'Track each project against its success metrics and intervene early when at risk',
      'Coordinate engineering, AI, and design resources across concurrent engagements',
      'Identify expansion opportunities — new use cases, new teams, new geographies',
      'Document client outcomes and surface them as case studies (with client approval)',
      'Drive 95%+ net revenue retention across your portfolio',
    ],
    requirements: [
      '5+ years in client success, customer success, or account management for B2B technology',
      'Demonstrated track record of retaining and growing enterprise accounts',
      'Strong project management skills — PMP, CSM, or equivalent preferred',
      'Comfortable with technical concepts — you will work alongside engineers daily',
    ],
    niceToHave: [
      'Experience in consulting or professional services',
      'Familiarity with AI, automation, or data engineering concepts',
    ],
    benefits: [
      'Competitive salary (KES 500K – 900K gross monthly)',
      'Hybrid work from Nairobi office',
      'Health insurance for you and immediate family',
      'Annual learning budget',
      'Performance bonus tied to portfolio retention',
    ],
  },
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
