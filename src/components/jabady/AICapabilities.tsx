'use client';

import { useEffect, useRef } from 'react';
import {
  Cpu,
  TrendingUp,
  Zap,
  Sparkles,
  FileText,
  Bot,
} from 'lucide-react';

const capabilities = [
  {
    icon: Cpu,
    title: 'AI Copilots for Teams',
    desc: 'Embedded AI assistants that help your teams write, analyze, code, and decide faster — integrated directly into their daily tools and workflows.',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Business Models',
    desc: 'Machine learning models that forecast demand, revenue, churn, and market shifts — giving you a strategic advantage before events unfold.',
  },
  {
    icon: Zap,
    title: 'Decision Automation Systems',
    desc: 'Rule-based and AI-powered decision engines that automate routine decisions, approvals, and routing — freeing leadership for high-impact strategy.',
  },
  {
    icon: Sparkles,
    title: 'Generative AI Assistants',
    desc: 'Custom GPT-style assistants trained on your business data that generate reports, proposals, emails, and insights on demand.',
  },
  {
    icon: FileText,
    title: 'Document Intelligence Systems',
    desc: 'AI that reads, extracts, classifies, and processes documents — from invoices and contracts to research papers and compliance filings — at scale.',
  },
  {
    icon: Bot,
    title: 'Autonomous AI Agents',
    desc: 'Self-directed AI agents that execute multi-step tasks, monitor systems, and take corrective action without human intervention.',
  },
];

export default function AICapabilities() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.05 }
    );
    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section ref={ref} id="ai" className="section-reveal py-20 lg:py-28 bg-[#0B1F3B] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00B8FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#00B8FF]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            AI Power
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-5">
            AI-Powered Business Intelligence
          </h2>
          <p className="text-lg text-white/60 leading-relaxed">
            We don&apos;t just implement AI tools — we engineer intelligent systems that learn, adapt, and continuously improve your business operations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#00B8FF]/30 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00B8FF]/10 flex items-center justify-center mb-5 group-hover:bg-[#00B8FF]/20 transition-colors">
                  <Icon className="w-6 h-6 text-[#00B8FF]" />
                </div>
                <h3 className="font-semibold text-white mb-2 text-lg">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
