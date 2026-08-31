'use client';

import { Brain, Layers, Globe, Shield, TrendingUp } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

const trustItems = [
  { icon: Brain, label: 'AI & Automation Specialists' },
  { icon: Layers, label: 'End-to-End Digital Transformation' },
  { icon: Globe, label: 'Multi-Industry Expertise' },
  { icon: Shield, label: 'Enterprise-Grade Systems' },
  { icon: TrendingUp, label: 'SME Growth Focus' },
];

// Triple items for seamless marquee with enough gap between sets
const marqueeItems = [...trustItems, ...trustItems, ...trustItems];

export default function TrustStrip() {
  return (
    <section className="relative bg-[#0A0A0F] py-5 overflow-hidden" aria-label="Trust indicators">
      {/* Edge fade gradients */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10 pointer-events-none" />

      {/* Subtle top/bottom line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#06B6D4]/20 to-transparent" />

      <div className="animate-marquee flex items-center whitespace-nowrap" style={{ gap: '3rem' }}>
        {marqueeItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 text-white/70 shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
                <Icon className="w-4 h-4 text-[#06B6D4]" />
              </div>
              <span className="text-sm font-medium tracking-wide">{item.label}</span>
              <div className="w-1 h-1 rounded-full bg-[#06B6D4]/30 ml-8" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
