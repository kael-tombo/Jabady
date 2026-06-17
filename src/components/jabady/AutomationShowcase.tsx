'use client';

import { useEffect, useRef } from 'react';
import { MessageSquare, Instagram, Bot, RefreshCw, Funnel, BarChart3, ArrowRight } from 'lucide-react';

const automations = [
  {
    icon: MessageSquare,
    title: 'WhatsApp / Messenger Automation',
    desc: 'Automated conversations, lead qualification, and customer support running 24/7 on messaging platforms.',
    input: 'Customer Message',
    output: 'Auto-Response + Lead Tag',
  },
  {
    icon: Instagram,
    title: 'Facebook & Instagram Lead Capture',
    desc: 'Automatically capture leads from social media ads, DMs, and comments directly into your CRM.',
    input: 'Social Lead',
    output: 'CRM Entry + Nurture Flow',
  },
  {
    icon: Bot,
    title: 'AI Chatbot Customer Support',
    desc: 'Intelligent chatbots that resolve customer queries, escalate complex issues, and learn from every interaction.',
    input: 'Support Request',
    output: 'Resolved Ticket or Escalation',
  },
  {
    icon: RefreshCw,
    title: 'CRM Auto-Updating Pipelines',
    desc: 'Deals, contacts, and activities update automatically based on customer interactions and behaviors.',
    input: 'Customer Action',
    output: 'Pipeline Update + Alert',
  },
  {
    icon: Funnel,
    title: 'Sales Funnel Automation',
    desc: 'Automated lead scoring, nurturing sequences, and handoff workflows from marketing to sales teams.',
    input: 'New Lead',
    output: 'Qualified Opportunity',
  },
  {
    icon: BarChart3,
    title: 'Auto Reporting Dashboards',
    desc: 'Real-time dashboards that compile data from all sources, generate reports, and alert on anomalies automatically.',
    input: 'Raw Data',
    output: 'Live Dashboard + Report',
  },
];

export default function AutomationShowcase() {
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
    <section ref={ref} id="automation" className="section-reveal py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Automation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            From Manual Work to Fully Automated Systems
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Every repetitive task in your business is an opportunity for automation. We design systems that work around the clock, so your team can focus on strategy and growth.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {automations.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group p-6 rounded-xl bg-white border border-gray-100 hover:border-[#00B8FF]/20 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#00B8FF]/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00B8FF]" />
                  </div>
                  <h3 className="font-semibold text-[#111827]">{item.title}</h3>
                </div>
                <p className="text-sm text-[#6B7280] leading-relaxed mb-5">{item.desc}</p>
                {/* Flow diagram */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#0B1F3B]/5 text-[#0B1F3B] font-medium">
                    {item.input}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00B8FF] flex-shrink-0" />
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#00B8FF] to-[#00B8FF]/40" />
                  <ArrowRight className="w-3.5 h-3.5 text-[#00B8FF] flex-shrink-0" />
                  <span className="px-2.5 py-1 rounded bg-[#00B8FF]/10 text-[#00B8FF] font-medium">
                    {item.output}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
