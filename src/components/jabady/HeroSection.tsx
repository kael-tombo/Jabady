'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

function SystemDiagram() {
  return (
    <div className="relative w-full h-[420px] lg:h-[520px] flex items-center justify-center">
      <svg
        viewBox="0 0 620 520"
        className="w-full h-full max-w-[620px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="heroGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,184,255,0.04)" strokeWidth="0.5"/>
          </pattern>
          <filter id="heroGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="heroSoftGlow">
            <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0B1F3B" stopOpacity="0.95"/>
            <stop offset="100%" stopColor="#061224" stopOpacity="0.98"/>
          </radialGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00B8FF" stopOpacity="0"/>
            <stop offset="50%" stopColor="#00B8FF" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#00B8FF" stopOpacity="0"/>
          </linearGradient>
        </defs>

        <rect width="620" height="520" fill="url(#heroGrid)"/>

        {/* Connection lines with animated flow */}
        <line x1="310" y1="140" x2="150" y2="260" stroke="url(#lineGrad)" strokeWidth="1.5" className="animate-flow-dash"/>
        <line x1="310" y1="140" x2="470" y2="260" stroke="url(#lineGrad)" strokeWidth="1.5" className="animate-flow-dash"/>
        <line x1="150" y1="260" x2="210" y2="380" stroke="url(#lineGrad)" strokeWidth="1" className="animate-flow-dash"/>
        <line x1="470" y1="260" x2="410" y2="380" stroke="url(#lineGrad)" strokeWidth="1" className="animate-flow-dash"/>
        <line x1="210" y1="380" x2="410" y2="380" stroke="url(#lineGrad)" strokeWidth="1" className="animate-flow-dash"/>
        <line x1="310" y1="140" x2="310" y2="260" stroke="rgba(0,184,255,0.08)" strokeWidth="1" strokeDasharray="4 4"/>

        {/* Orbital rings */}
        <ellipse cx="310" cy="140" rx="70" ry="30" fill="none" stroke="rgba(0,184,255,0.06)" strokeWidth="0.5" transform="rotate(-15 310 140)"/>
        <ellipse cx="310" cy="140" rx="110" ry="45" fill="none" stroke="rgba(0,184,255,0.04)" strokeWidth="0.5" transform="rotate(-15 310 140)"/>

        {/* Central AI Node - Largest */}
        <g filter="url(#heroGlow)">
          <circle cx="310" cy="140" r="44" fill="url(#nodeGrad)"/>
          <circle cx="310" cy="140" r="44" fill="none" stroke="#00B8FF" strokeWidth="2" opacity="0.5"/>
          <circle cx="310" cy="140" r="54" fill="none" stroke="#00B8FF" strokeWidth="0.5" opacity="0.15" className="animate-pulse-glow"/>
          <circle cx="310" cy="140" r="64" fill="none" stroke="#00B8FF" strokeWidth="0.5" opacity="0.08"/>
        </g>
        <text x="310" y="134" textAnchor="middle" fill="#00B8FF" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif">AI</text>
        <text x="310" y="150" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="Inter, sans-serif" letterSpacing="1.5">ENGINE</text>

        {/* Data Node */}
        <g filter="url(#heroSoftGlow)">
          <circle cx="150" cy="260" r="34" fill="url(#nodeGrad)"/>
          <circle cx="150" cy="260" r="34" fill="none" stroke="#00B8FF" strokeWidth="1.5" opacity="0.35"/>
        </g>
        <text x="150" y="255" textAnchor="middle" fill="#00B8FF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">DATA</text>
        <text x="150" y="269" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="Inter, sans-serif" letterSpacing="1">PIPELINE</text>

        {/* Automation Node */}
        <g filter="url(#heroSoftGlow)">
          <circle cx="470" cy="260" r="34" fill="url(#nodeGrad)"/>
          <circle cx="470" cy="260" r="34" fill="none" stroke="#00B8FF" strokeWidth="1.5" opacity="0.35"/>
        </g>
        <text x="470" y="255" textAnchor="middle" fill="#00B8FF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">AUTO</text>
        <text x="470" y="269" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="Inter, sans-serif" letterSpacing="1">WORKFLOW</text>

        {/* API Node */}
        <circle cx="310" cy="260" r="20" fill="url(#nodeGrad)" opacity="0.8"/>
        <circle cx="310" cy="260" r="20" fill="none" stroke="rgba(0,184,255,0.25)" strokeWidth="1"/>
        <text x="310" y="263" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7" fontWeight="600" fontFamily="Inter, sans-serif">API</text>

        {/* BI Node */}
        <g>
          <circle cx="210" cy="380" r="28" fill="url(#nodeGrad)" opacity="0.85"/>
          <circle cx="210" cy="380" r="28" fill="none" stroke="#00B8FF" strokeWidth="1" opacity="0.25"/>
        </g>
        <text x="210" y="377" textAnchor="middle" fill="#00B8FF" fontSize="9" fontWeight="500" fontFamily="Inter, sans-serif">BI</text>
        <text x="210" y="389" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="Inter, sans-serif" letterSpacing="1">ANALYTICS</text>

        {/* SaaS Node */}
        <g>
          <circle cx="410" cy="380" r="28" fill="url(#nodeGrad)" opacity="0.85"/>
          <circle cx="410" cy="380" r="28" fill="none" stroke="#00B8FF" strokeWidth="1" opacity="0.25"/>
        </g>
        <text x="410" y="377" textAnchor="middle" fill="#00B8FF" fontSize="9" fontWeight="500" fontFamily="Inter, sans-serif">SaaS</text>
        <text x="410" y="389" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="Inter, sans-serif" letterSpacing="1">PLATFORM</text>

        {/* Satellite nodes with pulse */}
        <circle cx="80" cy="180" r="8" fill="#0B1F3B" opacity="0.4" className="animate-pulse-glow"/>
        <circle cx="540" cy="180" r="8" fill="#0B1F3B" opacity="0.4" className="animate-pulse-glow"/>
        <circle cx="90" cy="400" r="6" fill="#0B1F3B" opacity="0.3"/>
        <circle cx="530" cy="400" r="6" fill="#0B1F3B" opacity="0.3"/>
        <circle cx="310" cy="460" r="10" fill="#0B1F3B" opacity="0.4"/>
        <circle cx="560" cy="340" r="5" fill="#0B1F3B" opacity="0.25" className="animate-pulse-glow"/>
        <circle cx="60" cy="310" r="5" fill="#0B1F3B" opacity="0.25" className="animate-pulse-glow"/>

        {/* Extra connection lines */}
        <line x1="80" y1="180" x2="150" y2="260" stroke="rgba(0,184,255,0.06)" strokeWidth="0.5"/>
        <line x1="540" y1="180" x2="470" y2="260" stroke="rgba(0,184,255,0.06)" strokeWidth="0.5"/>
        <line x1="90" y1="400" x2="210" y2="380" stroke="rgba(0,184,255,0.05)" strokeWidth="0.5"/>
        <line x1="530" y1="400" x2="410" y2="380" stroke="rgba(0,184,255,0.05)" strokeWidth="0.5"/>
        <line x1="310" y1="460" x2="210" y2="380" stroke="rgba(0,184,255,0.05)" strokeWidth="0.5"/>
        <line x1="310" y1="460" x2="410" y2="380" stroke="rgba(0,184,255,0.05)" strokeWidth="0.5"/>
        <line x1="560" y1="340" x2="470" y2="260" stroke="rgba(0,184,255,0.04)" strokeWidth="0.5"/>
        <line x1="60" y1="310" x2="150" y2="260" stroke="rgba(0,184,255,0.04)" strokeWidth="0.5"/>

        {/* Dashboard frame */}
        <rect x="440" y="55" width="150" height="95" rx="8" fill="rgba(11,31,59,0.03)" stroke="rgba(0,184,255,0.08)" strokeWidth="0.5"/>
        <text x="515" y="75" textAnchor="middle" fill="rgba(0,184,255,0.2)" fontSize="7" fontFamily="Inter, sans-serif" letterSpacing="1">DASHBOARD</text>
        <rect x="452" y="85" width="42" height="24" rx="4" fill="rgba(0,184,255,0.04)" stroke="rgba(0,184,255,0.06)" strokeWidth="0.5"/>
        <rect x="502" y="85" width="42" height="24" rx="4" fill="rgba(0,184,255,0.04)" stroke="rgba(0,184,255,0.06)" strokeWidth="0.5"/>
        <rect x="552" y="85" width="28" height="24" rx="4" fill="rgba(0,184,255,0.04)" stroke="rgba(0,184,255,0.06)" strokeWidth="0.5"/>
        {/* Mini bar chart */}
        <rect x="460" y="122" width="8" height="18" rx="2" fill="rgba(0,184,255,0.1)"/>
        <rect x="472" y="115" width="8" height="25" rx="2" fill="rgba(0,184,255,0.15)"/>
        <rect x="484" y="128" width="8" height="12" rx="2" fill="rgba(0,184,255,0.08)"/>
        <rect x="496" y="110" width="8" height="30" rx="2" fill="rgba(0,184,255,0.18)"/>
        <rect x="508" y="120" width="8" height="20" rx="2" fill="rgba(0,184,255,0.12)"/>
      </svg>
    </div>
  );
}

const trustBadges = [
  'Free Consultation',
  'End-to-End Delivery',
  'Enterprise Grade',
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F5F7FA]/30 to-white grid-pattern" />
      <div className="absolute top-10 right-0 w-[600px] h-[600px] bg-[#00B8FF]/[0.03] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0B1F3B]/[0.03] rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00B8FF]/[0.015] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Copy */}
          <div>
            <AnimatedSection variant="fadeUp" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1F3B]/[0.04] border border-[#0B1F3B]/[0.08] mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B8FF] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00B8FF]" />
                </span>
                <span className="text-xs font-semibold text-[#0B1F3B] tracking-[0.12em] uppercase">
                  AI &middot; Automation &middot; Digital Transformation
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.2}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-[#0B1F3B] leading-[1.08] tracking-tight mb-6">
                Build Intelligent Systems That{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-gradient">Automate</span>
                  <motion.span
                    className="absolute -bottom-1 left-0 h-3 bg-[#00B8FF]/15 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
                  />
                </span>{' '}
                Your Business
              </h1>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.3}>
              <p className="text-lg lg:text-xl text-[#6B7280] leading-relaxed mb-8 max-w-xl">
                We help companies transform operations using AI, automation, data, and modern software systems. From manual workflows to intelligent ecosystems that scale.
              </p>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#0B1F3B] text-white font-semibold rounded-xl hover:bg-[#0B1F3B]/90 transition-all duration-300 shadow-xl shadow-[#0B1F3B]/15 hover:shadow-[#0B1F3B]/25 hover:-translate-y-0.5 text-sm"
                >
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 border-2 border-[#0B1F3B]/10 text-[#0B1F3B] font-semibold rounded-xl hover:border-[#0B1F3B]/20 hover:bg-[#F5F7FA] transition-all duration-300 text-sm"
                >
                  Explore Services
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.5}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#6B7280]">
                {trustBadges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#00B8FF]/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#00B8FF]" />
                    </div>
                    <span className="font-medium">{badge}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right - System Diagram */}
          <AnimatedSection variant="fadeLeft" delay={0.3} className="hidden lg:block">
            <SystemDiagram />
          </AnimatedSection>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <span className="text-[10px] font-medium text-[#6B7280] tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-[#6B7280]/30 flex items-start justify-center pt-1.5">
          <motion.div
            className="w-1 h-1.5 rounded-full bg-[#00B8FF]"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
