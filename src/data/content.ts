import type { SiteConfig, NavLink, Service, Industry, PainPoint, Connector, Automation, AICapability, ProcessStep, ImpactMetric, CaseStudy, Testimonial, FAQ } from '@/types';

export const siteConfig: SiteConfig = {
  companyName: 'Jabady Consulting',
  companyTagline: 'AI · Automation · Digital Transformation',
  phone: '+1 (234) 567-890',
  phoneHref: 'tel:+1234567890',
  email: 'contact@jabady.com',
  whatsapp: 'https://wa.me/1234567890',
  whatsappLabel: 'Chat with us on WhatsApp',
  social: {
    linkedin: '#',
    facebook: '#',
    instagram: '#',
    twitter: '#',
  },
  stats: {
    businessesServed: 50,
    automationsDeployed: 200,
    costReduction: 65,
    projectsDelivered: 120,
  },
};

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Automation', href: '#automation' },
  { label: 'AI', href: '#ai' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '#contact' },
];

export const services: Service[] = [
  { id: 'ai-systems', icon: 'Brain', title: 'AI & Intelligent Systems', desc: 'Design and deploy AI systems that automate decisions, predict outcomes, and enhance operations across your business.', tag: 'AI' },
  { id: 'ml-predictive', icon: 'TrendingUp', title: 'Machine Learning & Predictive Analytics', desc: 'Build predictive models that forecast trends, identify risks, and uncover hidden opportunities in your data.', tag: 'ML' },
  { id: 'genai-llm', icon: 'Sparkles', title: 'Generative AI & LLM Systems', desc: 'Implement custom GPT-powered assistants, content generators, and AI copilots tailored to your business workflows.', tag: 'GenAI' },
  { id: 'data-engineering', icon: 'Database', title: 'Data Engineering & Architecture', desc: 'Design robust data pipelines, warehouses, and architectures that make your data accessible, clean, and actionable.', tag: 'Data' },
  { id: 'bi-analytics', icon: 'BarChart3', title: 'Business Intelligence & Analytics', desc: 'Create dashboards and reporting systems that turn raw data into real-time business insights and decisions.', tag: 'BI' },
  { id: 'software-saas', icon: 'Code2', title: 'Software Engineering & SaaS Platforms', desc: 'Build custom software, web apps, and SaaS platforms designed to scale with your business growth.', tag: 'SaaS' },
  { id: 'cloud-devops', icon: 'Cloud', title: 'Cloud & DevOps Infrastructure', desc: 'Architect and manage cloud infrastructure with CI/CD pipelines, monitoring, and auto-scaling capabilities.', tag: 'DevOps' },
  { id: 'automation-workflow', icon: 'Workflow', title: 'Automation & Workflow Engineering', desc: 'Automate repetitive tasks and design intelligent workflows that eliminate bottlenecks and save time.', tag: 'Auto' },
  { id: 'crm-sales', icon: 'Users', title: 'CRM & Sales Systems', desc: 'Implement and optimize CRM platforms with automated pipelines, lead scoring, and sales intelligence.', tag: 'CRM' },
  { id: 'marketing-auto', icon: 'Megaphone', title: 'Digital Marketing Automation', desc: 'Build automated marketing systems for lead generation, nurturing, and conversion across all channels.', tag: 'Mktg' },
  { id: 'hr-finance', icon: 'Building2', title: 'HR & Finance Systems Digitization', desc: 'Digitize and automate HR processes, payroll, finance workflows, and compliance reporting systems.', tag: 'HR/Fn' },
  { id: 'industry-solutions', icon: 'Layers', title: 'Industry-Specific Solutions', desc: 'Custom solutions tailored to the unique challenges and opportunities of your specific industry vertical.', tag: 'Ind' },
];

export const industries: Industry[] = [
  { icon: 'ShoppingBag', label: 'E-commerce', desc: 'Automated storefronts, inventory management, and customer journey optimization' },
  { icon: 'Home', label: 'Real Estate', desc: 'Lead management, property matching algorithms, and deal flow automation' },
  { icon: 'Heart', label: 'Healthcare', desc: 'Patient workflow automation, data compliance, and operational intelligence' },
  { icon: 'GraduationCap', label: 'Education', desc: 'Learning platforms, student management systems, and enrollment analytics' },
  { icon: 'DollarSign', label: 'Finance', desc: 'Risk modeling, compliance automation, and real-time reporting systems' },
  { icon: 'Truck', label: 'Logistics & Supply Chain', desc: 'Route optimization, real-time tracking, and warehouse automation' },
  { icon: 'Store', label: 'SMEs & Local Businesses', desc: 'End-to-end digital operations and growth automation systems' },
  { icon: 'Rocket', label: 'Digital Entrepreneurs', desc: 'Scalable platforms, automated funnels, and AI-powered growth engines' },
];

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
  { icon: 'Heart', metric: '+30', suffix: ' NPS', endValue: 30, title: 'Improve Customer Experience', desc: 'Faster responses, personalized interactions, and 24/7 automated support create exceptional customer satisfaction and long-term loyalty.' },
];

export const caseStudies: CaseStudy[] = [
  { icon: 'Building2', title: 'SME Automation Transformation', challenge: 'A 50-person services company was drowning in manual invoicing, reporting, and client communication across disconnected tools — losing 20+ hours per week on admin work.', solution: 'We built an integrated automation layer connecting their CRM, email, accounting, and project management — with AI-powered reporting and automated client communication flows.', result: '65% reduction in manual admin work, 40% faster invoicing, and real-time visibility into all operations across every department.', tags: ['Automation', 'CRM Integration', 'Reporting'], metric: '65%', metricLabel: 'Less Manual Work' },
  { icon: 'Users', title: 'CRM + Sales Automation System', challenge: 'A growing e-commerce brand had 3,000+ leads per month with no automated qualification, scoring, or follow-up system — resulting in massive lead leakage and missed revenue.', solution: 'We implemented a full CRM with automated lead scoring, email sequences, pipeline management, and sales intelligence dashboards with real-time performance tracking.', result: '3x increase in qualified meetings, 45% improvement in conversion rates, and 24/7 automated lead nurturing that never misses a follow-up.', tags: ['Sales Automation', 'CRM', 'Lead Scoring'], metric: '3x', metricLabel: 'More Qualified Leads' },
  { icon: 'Bot', title: 'AI Chatbot Deployment', challenge: 'A healthcare company was spending $15K/month on customer support with 48-hour average response times and growing ticket volumes that overwhelmed their small team.', solution: 'We deployed a custom AI chatbot trained on their knowledge base, integrated with their ticketing and CRM systems, with intelligent escalation to human agents when needed.', result: '80% of queries resolved by AI, response times under 30 seconds, and $10K/month in support cost savings while improving satisfaction scores.', tags: ['AI Chatbot', 'Customer Support', 'NLP'], metric: '80%', metricLabel: 'AI Resolution Rate' },
  { icon: 'Share2', title: 'Social Media Lead Automation', challenge: 'A real estate firm was manually tracking leads from Facebook, Instagram, and WhatsApp with no unified pipeline — resulting in lost leads and delayed responses.', solution: 'We built automated lead capture from all social channels with instant CRM entry, AI qualification, and automated nurture sequences triggered by engagement signals.', result: '500+ leads captured monthly on autopilot, 5x faster response time, and 30% increase in qualified property showings that convert to deals.', tags: ['Social Automation', 'Lead Capture', 'WhatsApp'], metric: '500+', metricLabel: 'Monthly Leads Auto-Captured' },
];

export const testimonials: Testimonial[] = [
  { quote: 'Jabady transformed our entire operation. What used to take our team 20 hours a week now runs automatically. The ROI was visible within the first month.', name: 'Sarah Mitchell', title: 'CEO, TechScale Solutions', industry: 'SaaS', rating: 5 },
  { quote: 'Their AI chatbot deployment reduced our support costs by 70% and actually improved customer satisfaction scores. The team understood our business before writing a single line of code.', name: 'David Chen', title: 'COO, MediCare Plus', industry: 'Healthcare', rating: 5 },
  { quote: 'We went from manual lead tracking in spreadsheets to a fully automated sales pipeline. Our conversion rate tripled and our sales team finally focuses on closing, not data entry.', name: 'Amara Johnson', title: 'VP Sales, PropertyHub', industry: 'Real Estate', rating: 5 },
  { quote: 'The automation systems Jabady built for our e-commerce operation handle everything from order processing to customer follow-ups. We scaled 4x without adding a single team member.', name: 'Michael Torres', title: 'Founder, ShopWave', industry: 'E-commerce', rating: 5 },
];

export const faqs: FAQ[] = [
  { question: 'What types of businesses do you work with?', answer: 'We work primarily with SMEs (10-500 employees), growing startups, e-commerce businesses, and service-based companies across industries like healthcare, real estate, finance, education, and logistics. Our solutions are tailored to each industry\'s unique challenges and regulatory requirements.' },
  { question: 'How long does a typical automation project take?', answer: 'Most projects follow our 5-step process: Discovery (1-2 weeks), Architecture Design (1 week), Development & Integration (2-6 weeks depending on complexity), Deployment (1 week), and ongoing Optimization. A typical end-to-end project takes 4-10 weeks from kickoff to production deployment.' },
  { question: 'Do you offer ongoing support after project completion?', answer: 'Absolutely. Every engagement includes a post-launch optimization period where we monitor system performance, fix issues, and fine-tune automations. We also offer ongoing retainer packages for continuous improvement, scaling, and adding new capabilities as your business evolves.' },
  { question: 'What is the typical ROI we can expect?', answer: 'Our clients typically see 40-70% reduction in operational costs, 3-5x productivity gains, and measurable ROI within the first 1-3 months. During our Discovery phase, we build a detailed ROI projection specific to your business before any development begins.' },
  { question: 'Can you integrate with our existing tools and systems?', answer: 'Yes — integration is core to what we do. We work with CRMs (Salesforce, HubSpot), ERPs, marketing platforms, communication tools, databases, and custom APIs. If it has an API or data export, we can integrate it into your automated ecosystem.' },
  { question: 'How do you ensure data security and compliance?', answer: 'We follow enterprise-grade security practices including encrypted data transmission, role-based access controls, and compliance with GDPR, HIPAA, and SOC 2 requirements where applicable. All systems are built with security-by-design principles from the architecture phase.' },
];
