'use client';

import { useEffect, useRef } from 'react';
import { Building2, Users, Bot, Share2 } from 'lucide-react';

const caseStudies = [
  {
    icon: Building2,
    title: 'SME Automation Transformation',
    challenge: 'A 50-person services company was drowning in manual invoicing, reporting, and client communication across disconnected tools.',
    solution: 'We built an integrated automation layer connecting their CRM, email, accounting, and project management — with AI-powered reporting.',
    result: '65% reduction in manual admin work, 40% faster invoicing, and real-time visibility into all operations.',
    tags: ['Automation', 'CRM Integration', 'Reporting'],
  },
  {
    icon: Users,
    title: 'CRM + Sales Automation System',
    challenge: 'A growing e-commerce brand had 3,000+ leads per month with no automated qualification, scoring, or follow-up system.',
    solution: 'We implemented a full CRM with automated lead scoring, email sequences, pipeline management, and sales intelligence dashboards.',
    result: '3x increase in qualified meetings, 45% improvement in conversion rates, and 24/7 automated lead nurturing.',
    tags: ['Sales Automation', 'CRM', 'Lead Scoring'],
  },
  {
    icon: Bot,
    title: 'AI Chatbot Deployment',
    challenge: 'A healthcare company was spending $15K/month on customer support with 48-hour average response times and growing ticket volumes.',
    solution: 'We deployed a custom AI chatbot trained on their knowledge base, integrated with their ticketing and CRM systems.',
    result: '80% of queries resolved by AI, response times under 30 seconds, and $10K/month in support cost savings.',
    tags: ['AI Chatbot', 'Customer Support', 'NLP'],
  },
  {
    icon: Share2,
    title: 'Social Media Lead Automation',
    challenge: 'A real estate firm was manually tracking leads from Facebook, Instagram, and WhatsApp with no unified pipeline or follow-up system.',
    solution: 'We built automated lead capture from all social channels with instant CRM entry, AI qualification, and automated nurture sequences.',
    result: '500+ leads captured monthly on autopilot, 5x faster response time, and 30% increase in qualified showings.',
    tags: ['Social Automation', 'Lead Capture', 'WhatsApp'],
  },
];

export default function CaseStudies() {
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
    <section ref={ref} className="section-reveal py-20 lg:py-28 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#00B8FF] mb-3">
            Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B1F3B] tracking-tight mb-5">
            Real Transformations, Real Results
          </h2>
          <p className="text-lg text-[#6B7280] leading-relaxed">
            Every engagement is a story of transformation. Here are some examples of how we&apos;ve helped businesses move from manual chaos to automated intelligence.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {caseStudies.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group p-6 lg:p-8 rounded-xl bg-white border border-gray-100 hover:border-[#00B8FF]/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-[#0B1F3B] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00B8FF]" />
                  </div>
                  <h3 className="font-semibold text-[#111827] text-lg">{item.title}</h3>
                </div>

                <div className="space-y-4 mb-5">
                  <div>
                    <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Challenge</span>
                    <p className="text-sm text-[#6B7280] leading-relaxed mt-1">{item.challenge}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Solution</span>
                    <p className="text-sm text-[#6B7280] leading-relaxed mt-1">{item.solution}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#00B8FF] uppercase tracking-wider">Result</span>
                    <p className="text-sm text-[#111827] font-medium leading-relaxed mt-1">{item.result}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-[#F5F7FA] text-[#6B7280]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
