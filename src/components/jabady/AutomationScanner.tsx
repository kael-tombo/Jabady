'use client';

import { useState } from 'react';
import { AnimatedSection, SectionLabel } from './AnimatedSection';
import { Search, ArrowRight, CheckCircle, AlertTriangle, Zap, RotateCcw, Building2, ShoppingCart, Heart, GraduationCap, DollarSign, Truck, Store, Globe, Users, Factory, UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

interface AutomationOpportunity {
  area: string;
  score: number; // 1-10 impact
  description: string;
  automation: string;
  savings: string;
  tools: string[];
}

const industryIcons: Record<string, typeof Building2> = {
  'E-Commerce': ShoppingCart,
  'Real Estate': Building2,
  'Healthcare': Heart,
  'Education': GraduationCap,
  'Finance': DollarSign,
  'Logistics': Truck,
  'Retail': Store,
  'Manufacturing': Factory,
  'Hospitality': UtensilsCrossed,
  'NGO': Globe,
  'Other': Users,
};

const businessProcesses = [
  { id: 'lead-management', label: 'Lead Capture & Management', category: 'Sales' },
  { id: 'customer-support', label: 'Customer Support', category: 'Service' },
  { id: 'invoicing', label: 'Invoicing & Billing', category: 'Finance' },
  { id: 'reporting', label: 'Reporting & Analytics', category: 'Operations' },
  { id: 'email-communication', label: 'Email Communication', category: 'Marketing' },
  { id: 'social-media', label: 'Social Media Management', category: 'Marketing' },
  { id: 'data-entry', label: 'Data Entry & Transfer', category: 'Operations' },
  { id: 'scheduling', label: 'Scheduling & Appointments', category: 'Operations' },
  { id: 'onboarding', label: 'Client/Employee Onboarding', category: 'HR' },
  { id: 'inventory', label: 'Inventory Management', category: 'Operations' },
  { id: 'crm-updates', label: 'CRM Data Updates', category: 'Sales' },
  { id: 'document-processing', label: 'Document Processing', category: 'Operations' },
  { id: 'payroll', label: 'Payroll & HR Admin', category: 'Finance' },
  { id: 'compliance', label: 'Compliance & Audit', category: 'Legal' },
  { id: 'project-management', label: 'Project Management', category: 'Operations' },
];

function generateOpportunities(
  industry: string,
  processes: string[],
  teamSize: string,
  currentAutomation: string
): AutomationOpportunity[] {
  const automationMap: Record<string, AutomationOpportunity> = {
    'lead-management': {
      area: 'Lead Capture & Management',
      score: 9,
      description: 'Your lead management process involves manual data entry, delayed follow-ups, and no automated qualification — causing significant lead leakage and lost revenue opportunities.',
      automation: 'Automated multi-channel lead capture with instant CRM entry, AI-powered lead scoring, and triggered nurture sequences that run 24/7.',
      savings: '3-5x more qualified leads, 80% faster response time',
      tools: ['n8n / Make', 'CRM Integration', 'AI Lead Scoring'],
    },
    'customer-support': {
      area: 'Customer Support',
      score: 8,
      description: 'Customer support relies on manual ticket handling with slow response times, no self-service options, and inconsistent service quality across channels and team members.',
      automation: 'AI chatbot for 80% of common queries, intelligent ticket routing, automated escalation, and self-service knowledge base with natural language search.',
      savings: '70% support cost reduction, < 30s response time',
      tools: ['AI Chatbot', 'Ticketing System', 'Knowledge Base'],
    },
    'invoicing': {
      area: 'Invoicing & Billing',
      score: 8,
      description: 'Manual invoice creation, tracking, and follow-up creates payment delays, errors, and significant administrative overhead that wastes team hours every week.',
      automation: 'Automated invoice generation from triggers, scheduled follow-ups, payment tracking, and late payment reminders with escalation workflows.',
      savings: '60% faster invoicing, 40% fewer errors',
      tools: ['n8n Workflows', 'Accounting API', 'Payment Gateway'],
    },
    'reporting': {
      area: 'Reporting & Analytics',
      score: 9,
      description: 'Reports are compiled manually from multiple data sources, resulting in outdated information, inconsistent metrics, and hours of wasted analyst time every reporting cycle.',
      automation: 'Real-time dashboards with automated data compilation, scheduled report generation, anomaly detection alerts, and executive KPI tracking.',
      savings: '90% less manual reporting, real-time visibility',
      tools: ['BI Dashboard', 'ETL Pipeline', 'Automated Reports'],
    },
    'email-communication': {
      area: 'Email Communication',
      score: 7,
      description: 'Email campaigns, follow-ups, and responses are handled manually with no personalization, segmentation, or automated sequences — leading to low engagement and missed opportunities.',
      automation: 'Automated email sequences with AI-personalized content, behavioral triggers, A/B testing, and smart reply suggestions.',
      savings: '5x email efficiency, 3x engagement rate',
      tools: ['Email Automation', 'CRM Integration', 'AI Content'],
    },
    'social-media': {
      area: 'Social Media Management',
      score: 7,
      description: 'Social media posting, engagement, and lead capture across platforms requires manual effort with no cross-platform coordination or automated response capabilities.',
      automation: 'Automated posting schedules, AI-powered engagement, cross-platform lead capture, and automated DM responses that qualify prospects.',
      savings: '10+ hours/week saved, 24/7 engagement',
      tools: ['Social Automation', 'AI Responses', 'CRM Sync'],
    },
    'data-entry': {
      area: 'Data Entry & Transfer',
      score: 9,
      description: 'Manual data entry between systems creates errors, delays, and consumes significant team hours — with data often inconsistent across different tools and platforms.',
      automation: 'Automated data synchronization between all systems with validation rules, error detection, and real-time cross-platform data consistency.',
      savings: '95% error reduction, 100% time savings on data transfer',
      tools: ['n8n / Make', 'API Integration', 'Data Validation'],
    },
    'scheduling': {
      area: 'Scheduling & Appointments',
      score: 7,
      description: 'Appointment scheduling involves manual back-and-forth communication, no calendar integration, and frequent conflicts or no-shows that waste valuable time.',
      automation: 'Self-service booking system with calendar sync, automated reminders, no-show follow-ups, and intelligent time slot optimization.',
      savings: '90% less scheduling admin, 40% fewer no-shows',
      tools: ['Booking System', 'Calendar Integration', 'Reminder Automation'],
    },
    'onboarding': {
      area: 'Client/Employee Onboarding',
      score: 8,
      description: 'Onboarding is inconsistent, manual, and untracked — new clients or employees experience delays, missing steps, and a poor first impression of your organization.',
      automation: 'Automated onboarding workflows with task sequences, progress tracking, document collection, and milestone-triggered communications.',
      savings: '70% faster onboarding, 100% process consistency',
      tools: ['Workflow Automation', 'Document Management', 'Task Sequences'],
    },
    'inventory': {
      area: 'Inventory Management',
      score: 8,
      description: 'Manual inventory tracking leads to stock-outs, overstocking, and inability to forecast demand — directly impacting revenue and customer satisfaction.',
      automation: 'Real-time inventory tracking with automated reorder points, demand forecasting, and multi-location synchronization.',
      savings: '60% fewer stock-outs, 30% lower carrying costs',
      tools: ['Inventory API', 'ML Forecasting', 'Auto-Reorder'],
    },
    'crm-updates': {
      area: 'CRM Data Updates',
      score: 7,
      description: 'CRM data becomes outdated quickly because updates rely on manual entry — leading to poor pipeline visibility, missed follow-ups, and inaccurate forecasts.',
      automation: 'Automatic CRM updates from email, calls, meetings, and website activity with AI-powered data enrichment and deduplication.',
      savings: '95% CRM accuracy, zero manual data entry',
      tools: ['CRM Automation', 'Activity Sync', 'AI Enrichment'],
    },
    'document-processing': {
      area: 'Document Processing',
      score: 8,
      description: 'Documents are processed manually — reading, extracting data, classifying, and filing — consuming enormous amounts of time with high error rates.',
      automation: 'AI document intelligence that automatically reads, extracts, classifies, and routes documents with human-in-the-loop for edge cases.',
      savings: '80% faster processing, 95% accuracy',
      tools: ['AI Document Intel', 'OCR', 'Classification Engine'],
    },
    'payroll': {
      area: 'Payroll & HR Admin',
      score: 6,
      description: 'Payroll processing and HR administration involves manual calculations, compliance checks, and reporting — with high risk of errors and regulatory penalties.',
      automation: 'Automated payroll calculations, compliance validation, tax filings, and HR reporting with audit trails and exception alerts.',
      savings: '50% HR admin reduction, zero payroll errors',
      tools: ['Payroll Integration', 'Compliance Engine', 'Auto-Reporting'],
    },
    'compliance': {
      area: 'Compliance & Audit',
      score: 7,
      description: 'Compliance tracking and audit preparation is manual and reactive — creating risk of violations, penalties, and reputational damage.',
      automation: 'Automated compliance monitoring, document retention, audit trail generation, and proactive violation alerts with remediation workflows.',
      savings: '90% faster audit prep, zero compliance gaps',
      tools: ['Compliance Automation', 'Audit Trails', 'Alert Engine'],
    },
    'project-management': {
      area: 'Project Management',
      score: 6,
      description: 'Project tracking, status updates, and resource allocation are manual — leading to missed deadlines, scope creep, and poor visibility across projects.',
      automation: 'Automated status tracking, milestone alerts, resource optimization, and client communication triggered by project events.',
      savings: '30% faster delivery, real-time project visibility',
      tools: ['Project Automation', 'Status Sync', 'Alert Workflows'],
    },
  };

  // Filter to selected processes and adjust scores based on inputs
  const baseScoreMultiplier = currentAutomation === 'none' ? 1.2 : currentAutomation === 'some' ? 1.0 : 0.7;
  const teamMultiplier = teamSize === '1-10' ? 0.9 : teamSize === '11-50' ? 1.0 : teamSize === '51-200' ? 1.1 : 1.2;

  return processes
    .map(pid => automationMap[pid])
    .filter(Boolean)
    .map(opp => ({
      ...opp,
      score: Math.min(10, Math.round(opp.score * baseScoreMultiplier * teamMultiplier)),
    }))
    .sort((a, b) => b.score - a.score);
}

export default function AutomationScanner() {
  const [step, setStep] = useState<'input' | 'results'>('input');
  const [industry, setIndustry] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [currentAutomation, setCurrentAutomation] = useState('');
  const [selectedProcesses, setSelectedProcesses] = useState<string[]>([]);
  const [results, setResults] = useState<AutomationOpportunity[]>([]);

  const handleScan = () => {
    const opportunities = generateOpportunities(industry, selectedProcesses, teamSize, currentAutomation);
    setResults(opportunities);
    setStep('results');
  };

  const handleReset = () => {
    setStep('input');
    setIndustry('');
    setTeamSize('');
    setCurrentAutomation('');
    setSelectedProcesses([]);
    setResults([]);
  };

  const toggleProcess = (id: string) => {
    setSelectedProcesses(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const highImpactCount = results.filter(r => r.score >= 8).length;
  const totalPotentialSavings = results.length * 15; // rough hours/week estimate

  return (
    <section id="automation-scanner" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-15" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection variant="fadeUp">
          <div className="text-center mb-12">
            <SectionLabel>Free Tool</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D3B2E] tracking-tight mb-4">
              Automation Opportunity <span className="text-gradient">Scanner</span>
            </h2>
            <p className="text-lg text-[#5C6B64] max-w-2xl mx-auto">
              Discover which business processes you should automate first for maximum impact. Select your manual processes and get a prioritized automation roadmap.
            </p>
          </div>
        </AnimatedSection>

        {step === 'input' ? (
          <AnimatedSection variant="fadeUp" delay={0.1}>
            <div className="bg-[#F8F6F1] rounded-2xl p-6 lg:p-10 max-w-4xl mx-auto">
              {/* Step 1: Industry */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#0D3B2E] mb-4">1. What industry are you in?</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(industryIcons).map(([name, IconComp]) => {
                    const Icon = IconComp;
                    return (
                      <button
                        key={name}
                        onClick={() => setIndustry(name)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                          industry === name
                            ? 'bg-[#0D3B2E] text-white shadow-md'
                            : 'bg-white border border-[#DDD8CE] text-[#1A2E26] hover:border-[#F5A623] hover:shadow-sm'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Team Size */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#0D3B2E] mb-4">2. How large is your team?</h3>
                <div className="flex flex-wrap gap-2">
                  {['1-10', '11-50', '51-200', '200+'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setTeamSize(size)}
                      className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                        teamSize === size
                          ? 'bg-[#0D3B2E] text-white shadow-md'
                          : 'bg-white border border-[#DDD8CE] text-[#1A2E26] hover:border-[#F5A623]'
                      }`}
                    >
                      {size} employees
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Current Automation Level */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#0D3B2E] mb-4">3. How automated are you currently?</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: 'none', label: 'No automation yet', desc: 'Everything is manual' },
                    { value: 'some', label: 'Some automation', desc: 'A few workflows automated' },
                    { value: 'moderate', label: 'Moderately automated', desc: 'Several key processes automated' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setCurrentAutomation(opt.value)}
                      className={`px-5 py-3 rounded-lg text-left transition-all duration-200 ${
                        currentAutomation === opt.value
                          ? 'bg-[#0D3B2E] text-white shadow-md'
                          : 'bg-white border border-[#DDD8CE] hover:border-[#F5A623]'
                      }`}
                    >
                      <div className="text-sm font-medium">{opt.label}</div>
                      <div className={`text-xs mt-0.5 ${currentAutomation === opt.value ? 'text-white/70' : 'text-[#5C6B64]'}`}>
                        {opt.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 4: Manual Processes */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-[#0D3B2E] mb-2">4. Which processes are currently manual?</h3>
                <p className="text-sm text-[#5C6B64] mb-4">Select all that apply — these are your automation opportunities.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {businessProcesses.map((proc) => {
                    const isSelected = selectedProcesses.includes(proc.id);
                    return (
                      <button
                        key={proc.id}
                        onClick={() => toggleProcess(proc.id)}
                        className={`flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                          isSelected
                            ? 'bg-[#F5A623]/10 border-2 border-[#F5A623]'
                            : 'bg-white border border-[#DDD8CE] hover:border-[#F5A623]/50'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'bg-[#F5A623]' : 'border border-[#9CA3AF]'
                        }`}>
                          {isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-[#0D3B2E]">{proc.label}</div>
                          <div className="text-xs text-[#5C6B64]">{proc.category}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scan Button */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[#DDD8CE]">
                <div>
                  <span className="text-sm text-[#5C6B64]">
                    {selectedProcesses.length} process{selectedProcesses.length !== 1 ? 'es' : ''} selected
                  </span>
                  {(!industry || !teamSize || !currentAutomation || selectedProcesses.length === 0) && (
                    <p className="text-xs text-[#5C6B64]/70 mt-1">
                      {!industry ? 'Select your industry' : !teamSize ? 'Choose team size' : !currentAutomation ? 'Select automation level' : 'Select at least one process'} to scan
                    </p>
                  )}
                </div>
                <button
                  onClick={handleScan}
                  disabled={!industry || !teamSize || !currentAutomation || selectedProcesses.length === 0}
                  className="group inline-flex items-center gap-2 px-8 py-3.5 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#0D3B2E]"
                >
                  <Search className="w-4 h-4" />
                  Scan for Opportunities
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </AnimatedSection>
        ) : (
          /* Results View */
          <AnimatedSection variant="fadeUp">
            <div className="max-w-5xl mx-auto">
              {/* Summary Bar */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-[#0D3B2E] rounded-xl p-5 text-center">
                  <div className="text-3xl font-bold text-[#F5A623]">{results.length}</div>
                  <div className="text-sm text-white/70 mt-1">Opportunities Found</div>
                </div>
                <div className="bg-[#0D3B2E] rounded-xl p-5 text-center">
                  <div className="text-3xl font-bold text-[#F5A623]">{highImpactCount}</div>
                  <div className="text-sm text-white/70 mt-1">High Impact</div>
                </div>
                <div className="bg-[#0D3B2E] rounded-xl p-5 text-center">
                  <div className="text-3xl font-bold text-[#F5A623]">{totalPotentialSavings}+</div>
                  <div className="text-sm text-white/70 mt-1">Hrs/Wk Saved</div>
                </div>
              </div>

              {/* Prioritized Opportunities */}
              <div className="space-y-4">
                {results.map((opp, i) => (
                  <div
                    key={opp.area}
                    className={`bg-white rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg ${
                      opp.score >= 8 ? 'border-[#F5A623]/30' : opp.score >= 6 ? 'border-[#F5A623]/20' : 'border-[#DDD8CE]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Priority Badge */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        opp.score >= 8 ? 'bg-[#F5A623]/10' : opp.score >= 6 ? 'bg-[#F5A623]/10' : 'bg-[#F8F6F1]'
                      }`}>
                        <span className={`text-sm font-bold ${
                          opp.score >= 8 ? 'text-[#F5A623]' : opp.score >= 6 ? 'text-[#F5A623]' : 'text-[#9CA3AF]'
                        }`}>
                          #{i + 1}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-lg font-bold text-[#0D3B2E]">{opp.area}</h4>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                              opp.score >= 8 ? 'bg-[#F5A623]/10 text-[#F5A623]' : opp.score >= 6 ? 'bg-[#F5A623]/10 text-[#F5A623]' : 'bg-[#F8F6F1] text-[#9CA3AF]'
                            }`}>
                              {opp.score >= 8 ? 'HIGH IMPACT' : opp.score >= 6 ? 'MEDIUM' : 'LOW'}
                            </span>
                            <div className="flex gap-0.5">
                              {Array.from({ length: 10 }).map((_, s) => (
                                <div
                                  key={s}
                                  className={`w-2 h-4 rounded-sm ${
                                    s < opp.score
                                      ? opp.score >= 8 ? 'bg-[#F5A623]' : 'bg-[#F5A623]/50'
                                      : 'bg-[#F8F6F1]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <div className="flex items-center gap-1.5 mb-2">
                              <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                              <span className="text-xs font-semibold text-red-400 uppercase">Current Problem</span>
                            </div>
                            <p className="text-sm text-[#5C6B64] leading-relaxed">{opp.description}</p>
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 mb-2">
                              <Zap className="w-3.5 h-3.5 text-[#F5A623]" />
                              <span className="text-xs font-semibold text-[#F5A623] uppercase">Automated Solution</span>
                            </div>
                            <p className="text-sm text-[#5C6B64] leading-relaxed">{opp.automation}</p>
                          </div>
                        </div>

                        {/* Savings & Tools */}
                        <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-[#DDD8CE]">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-xs font-semibold">
                            <CheckCircle className="w-3 h-3" />
                            {opp.savings}
                          </span>
                          {opp.tools.map((tool) => (
                            <span key={tool} className="px-3 py-1.5 bg-[#F8F6F1] text-[#5C6B64] rounded-full text-xs font-medium">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-10 text-center">
                <p className="text-[#5C6B64] mb-6 max-w-xl mx-auto">
                  These opportunities are just the beginning. Our team can build a detailed automation roadmap tailored to your specific business, tools, and goals.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/book-consultation"
                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0D3B2E] text-white font-semibold rounded-lg hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-lg"
                  >
                    Get Custom Automation Plan
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#DDD8CE] text-[#0D3B2E] font-medium rounded-lg hover:bg-[#F8F6F1] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Scan Again
                  </button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}
