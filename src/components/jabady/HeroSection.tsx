'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check, TrendingUp, Zap, Building2, BarChart3 } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { siteConfig } from '@/data/content';
import Link from 'next/link';

function SystemDiagram() {
  return (
    <div className="relative w-full h-[400px] lg:h-[520px] flex items-center justify-center" role="img" aria-label="Intelligent business system diagram showing AI, Data, Automation, Analytics, and SaaS nodes connected in a network">
      <svg viewBox="0 0 620 520" className="w-full h-full max-w-[620px]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="heroGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(245,166,35,0.04)" strokeWidth="0.5"/>
          </pattern>
          <filter id="heroGlow"><feGaussianBlur stdDeviation="4" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="heroSoftGlow"><feGaussianBlur stdDeviation="6" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#0D3B2E" stopOpacity="0.95"/><stop offset="100%" stopColor="#081510" stopOpacity="0.98"/></radialGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F5A623" stopOpacity="0"/><stop offset="50%" stopColor="#F5A623" stopOpacity="0.3"/><stop offset="100%" stopColor="#F5A623" stopOpacity="0"/></linearGradient>
        </defs>
        <rect width="620" height="520" fill="url(#heroGrid)"/>
        {/* Connection lines */}
        <line x1="310" y1="140" x2="150" y2="260" stroke="url(#lineGrad)" strokeWidth="1.5" className="animate-flow-dash"/>
        <line x1="310" y1="140" x2="470" y2="260" stroke="url(#lineGrad)" strokeWidth="1.5" className="animate-flow-dash"/>
        <line x1="150" y1="260" x2="210" y2="380" stroke="url(#lineGrad)" strokeWidth="1" className="animate-flow-dash"/>
        <line x1="470" y1="260" x2="410" y2="380" stroke="url(#lineGrad)" strokeWidth="1" className="animate-flow-dash"/>
        <line x1="210" y1="380" x2="410" y2="380" stroke="url(#lineGrad)" strokeWidth="1" className="animate-flow-dash"/>
        {/* Orbital rings */}
        <ellipse cx="310" cy="140" rx="70" ry="30" fill="none" stroke="rgba(245,166,35,0.06)" strokeWidth="0.5" transform="rotate(-15 310 140)"/>
        <ellipse cx="310" cy="140" rx="110" ry="45" fill="none" stroke="rgba(245,166,35,0.04)" strokeWidth="0.5" transform="rotate(-15 310 140)"/>
        {/* AI Node */}
        <g filter="url(#heroGlow)">
          <circle cx="310" cy="140" r="44" fill="url(#nodeGrad)"/>
          <circle cx="310" cy="140" r="44" fill="none" stroke="#F5A623" strokeWidth="2" opacity="0.5"/>
          <circle cx="310" cy="140" r="54" fill="none" stroke="#F5A623" strokeWidth="0.5" opacity="0.15" className="animate-pulse-glow"/>
        </g>
        <text x="310" y="134" textAnchor="middle" fill="#F5A623" fontSize="13" fontWeight="700" fontFamily="Inter, sans-serif" aria-hidden="true">AI</text>
        <text x="310" y="150" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="Inter, sans-serif" letterSpacing="1.5" aria-hidden="true">ENGINE</text>
        {/* Data Node */}
        <g filter="url(#heroSoftGlow)"><circle cx="150" cy="260" r="34" fill="url(#nodeGrad)"/><circle cx="150" cy="260" r="34" fill="none" stroke="#F5A623" strokeWidth="1.5" opacity="0.35"/></g>
        <text x="150" y="255" textAnchor="middle" fill="#F5A623" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif" aria-hidden="true">DATA</text>
        <text x="150" y="269" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="Inter, sans-serif" letterSpacing="1" aria-hidden="true">PIPELINE</text>
        {/* Automation Node */}
        <g filter="url(#heroSoftGlow)"><circle cx="470" cy="260" r="34" fill="url(#nodeGrad)"/><circle cx="470" cy="260" r="34" fill="none" stroke="#F5A623" strokeWidth="1.5" opacity="0.35"/></g>
        <text x="470" y="255" textAnchor="middle" fill="#F5A623" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif" aria-hidden="true">AUTO</text>
        <text x="470" y="269" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6.5" fontFamily="Inter, sans-serif" letterSpacing="1" aria-hidden="true">WORKFLOW</text>
        {/* API Node */}
        <circle cx="310" cy="260" r="20" fill="url(#nodeGrad)" opacity="0.8"/>
        <circle cx="310" cy="260" r="20" fill="none" stroke="rgba(245,166,35,0.25)" strokeWidth="1"/>
        <text x="310" y="263" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7" fontWeight="600" fontFamily="Inter, sans-serif" aria-hidden="true">API</text>
        {/* BI Node */}
        <circle cx="210" cy="380" r="28" fill="url(#nodeGrad)" opacity="0.85"/>
        <circle cx="210" cy="380" r="28" fill="none" stroke="#F5A623" strokeWidth="1" opacity="0.25"/>
        <text x="210" y="377" textAnchor="middle" fill="#F5A623" fontSize="9" fontWeight="500" fontFamily="Inter, sans-serif" aria-hidden="true">BI</text>
        <text x="210" y="389" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="Inter, sans-serif" letterSpacing="1" aria-hidden="true">ANALYTICS</text>
        {/* SaaS Node */}
        <circle cx="410" cy="380" r="28" fill="url(#nodeGrad)" opacity="0.85"/>
        <circle cx="410" cy="380" r="28" fill="none" stroke="#F5A623" strokeWidth="1" opacity="0.25"/>
        <text x="410" y="377" textAnchor="middle" fill="#F5A623" fontSize="9" fontWeight="500" fontFamily="Inter, sans-serif" aria-hidden="true">SaaS</text>
        <text x="410" y="389" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="6" fontFamily="Inter, sans-serif" letterSpacing="1" aria-hidden="true">PLATFORM</text>
        {/* Satellites */}
        <circle cx="80" cy="180" r="8" fill="#0D3B2E" opacity="0.4" className="animate-pulse-glow"/>
        <circle cx="540" cy="180" r="8" fill="#0D3B2E" opacity="0.4" className="animate-pulse-glow"/>
        <circle cx="90" cy="400" r="6" fill="#0D3B2E" opacity="0.3"/>
        <circle cx="530" cy="400" r="6" fill="#0D3B2E" opacity="0.3"/>
        <circle cx="310" cy="460" r="10" fill="#0D3B2E" opacity="0.4"/>
        {/* Extra connections */}
        <line x1="80" y1="180" x2="150" y2="260" stroke="rgba(245,166,35,0.06)" strokeWidth="0.5"/>
        <line x1="540" y1="180" x2="470" y2="260" stroke="rgba(245,166,35,0.06)" strokeWidth="0.5"/>
        <line x1="310" y1="460" x2="210" y2="380" stroke="rgba(245,166,35,0.05)" strokeWidth="0.5"/>
        <line x1="310" y1="460" x2="410" y2="380" stroke="rgba(245,166,35,0.05)" strokeWidth="0.5"/>
        {/* Dashboard frame */}
        <rect x="440" y="55" width="150" height="95" rx="8" fill="rgba(13,59,46,0.03)" stroke="rgba(245,166,35,0.08)" strokeWidth="0.5"/>
        <text x="515" y="75" textAnchor="middle" fill="rgba(245,166,35,0.2)" fontSize="7" fontFamily="Inter, sans-serif" letterSpacing="1" aria-hidden="true">DASHBOARD</text>
        <rect x="452" y="85" width="42" height="24" rx="4" fill="rgba(245,166,35,0.04)" stroke="rgba(245,166,35,0.06)" strokeWidth="0.5"/>
        <rect x="502" y="85" width="42" height="24" rx="4" fill="rgba(245,166,35,0.04)" stroke="rgba(245,166,35,0.06)" strokeWidth="0.5"/>
        <rect x="460" y="122" width="8" height="18" rx="2" fill="rgba(245,166,35,0.1)"/>
        <rect x="472" y="115" width="8" height="25" rx="2" fill="rgba(245,166,35,0.15)"/>
        <rect x="484" y="128" width="8" height="12" rx="2" fill="rgba(245,166,35,0.08)"/>
        <rect x="496" y="110" width="8" height="30" rx="2" fill="rgba(245,166,35,0.18)"/>
        <rect x="508" y="120" width="8" height="20" rx="2" fill="rgba(245,166,35,0.12)"/>
      </svg>
    </div>
  );
}

/* Mobile hero visual — simplified node diagram */
function MobileHeroVisual() {
  return (
    <div className="relative w-full h-48 flex items-center justify-center" role="img" aria-label="Intelligent business system connecting AI, Data, and Automation">
      <svg viewBox="0 0 320 180" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="mobileNodeGrad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#0D3B2E" stopOpacity="0.95"/><stop offset="100%" stopColor="#081510" stopOpacity="0.98"/></radialGradient>
        </defs>
        {/* Connection lines */}
        <line x1="160" y1="50" x2="70" y2="120" stroke="rgba(245,166,35,0.2)" strokeWidth="1.5" strokeDasharray="6 3"/>
        <line x1="160" y1="50" x2="250" y2="120" stroke="rgba(245,166,35,0.2)" strokeWidth="1.5" strokeDasharray="6 3"/>
        <line x1="70" y1="120" x2="250" y2="120" stroke="rgba(245,166,35,0.1)" strokeWidth="1" strokeDasharray="4 2"/>
        {/* AI Node */}
        <circle cx="160" cy="50" r="28" fill="url(#mobileNodeGrad)"/>
        <circle cx="160" cy="50" r="28" fill="none" stroke="#F5A623" strokeWidth="1.5" opacity="0.5"/>
        <text x="160" y="46" textAnchor="middle" fill="#F5A623" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif" aria-hidden="true">AI</text>
        <text x="160" y="58" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="5.5" fontFamily="Inter, sans-serif" letterSpacing="1" aria-hidden="true">ENGINE</text>
        {/* Data Node */}
        <circle cx="70" cy="120" r="22" fill="url(#mobileNodeGrad)"/>
        <circle cx="70" cy="120" r="22" fill="none" stroke="#F5A623" strokeWidth="1" opacity="0.35"/>
        <text x="70" y="118" textAnchor="middle" fill="#F5A623" fontSize="8" fontWeight="600" fontFamily="Inter, sans-serif" aria-hidden="true">DATA</text>
        <text x="70" y="128" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5" fontFamily="Inter, sans-serif" letterSpacing="0.5" aria-hidden="true">PIPELINE</text>
        {/* Automation Node */}
        <circle cx="250" cy="120" r="22" fill="url(#mobileNodeGrad)"/>
        <circle cx="250" cy="120" r="22" fill="none" stroke="#F5A623" strokeWidth="1" opacity="0.35"/>
        <text x="250" y="118" textAnchor="middle" fill="#F5A623" fontSize="8" fontWeight="600" fontFamily="Inter, sans-serif" aria-hidden="true">AUTO</text>
        <text x="250" y="128" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5" fontFamily="Inter, sans-serif" letterSpacing="0.5" aria-hidden="true">WORKFLOW</text>
      </svg>
    </div>
  );
}

const trustBadges = ['Free Consultation', 'End-to-End Delivery', 'Enterprise Grade'];

const stats = [
  { icon: Building2, value: `${siteConfig.stats.businessesServed}+`, label: 'Businesses Served' },
  { icon: Zap, value: `${siteConfig.stats.automationsDeployed}+`, label: 'Automations Deployed' },
  { icon: TrendingUp, value: `${siteConfig.stats.costReduction}%`, label: 'Avg Cost Reduction' },
  { icon: BarChart3, value: `${siteConfig.stats.projectsDelivered}+`, label: 'Projects Delivered' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden" aria-labelledby="hero-heading">
      {/* Background layers — 3D Canvas handles background, CSS adds subtle glow */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-10 right-0 w-[600px] h-[600px]" style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.03) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px]" style={{ background: 'radial-gradient(circle, rgba(13,59,46,0.03) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Copy */}
          <div>
            <AnimatedSection variant="fadeUp" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D3B2E]/[0.06] border border-[#0D3B2E]/[0.12] mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5A623] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F5A623]" />
                </span>
                <span className="text-xs font-semibold text-[#0D3B2E] tracking-[0.12em] uppercase">
                  {siteConfig.companyTagline}
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.2}>
              <h1 id="hero-heading" className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold text-[#0D3B2E] leading-[1.08] tracking-tight mb-6">
                Build Intelligent Systems That{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-gradient">Automate</span>
                  <motion.span
                    className="absolute -bottom-1 left-0 h-3 bg-[#F5A623]/15 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
                  />
                </span>{' '}
                Your Business
              </h1>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.3}>
              <p className="text-lg lg:text-xl text-[#5C6B64] leading-relaxed mb-8 max-w-xl">
                We help companies transform operations using AI, automation, data, and modern software systems. From manual workflows to intelligent ecosystems that scale.
              </p>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  href="/book-consultation"
                  className="btn-ripple group inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#0D3B2E] text-white font-semibold rounded-xl hover:bg-[#0D3B2E]/90 transition-all duration-300 shadow-xl shadow-[#0D3B2E]/15 hover:shadow-[#0D3B2E]/25 hover:-translate-y-0.5 text-sm"
                >
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 border-2 border-[#0D3B2E]/10 text-[#0D3B2E] font-semibold rounded-xl hover:border-[#0D3B2E]/20 hover:bg-[#F8F6F1] hover:-translate-y-0.5 transition-all duration-300 text-sm"
                >
                  Explore Services
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection variant="fadeUp" delay={0.5}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#5C6B64]">
                {trustBadges.map((badge, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#F5A623]/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#F5A623]" />
                    </div>
                    <span className="font-medium">{badge}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right - System Diagram (Desktop) */}
          <AnimatedSection variant="fadeLeft" delay={0.3} className="hidden lg:block">
            <SystemDiagram />
          </AnimatedSection>
        </div>

        {/* Mobile Hero Visual */}
        <div className="lg:hidden mt-8">
          <AnimatedSection variant="fadeUp" delay={0.4}>
            <MobileHeroVisual />
          </AnimatedSection>
        </div>

        {/* Stats Bar */}
        <AnimatedSection variant="fadeUp" delay={0.6} className="mt-16 lg:mt-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 lg:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/[0.08] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#F5A623]" />
                  </div>
                  <div>
                    <p className="text-xl lg:text-2xl font-bold text-[#0D3B2E] stat-counter">{stat.value}</p>
                    <p className="text-xs text-[#5C6B64] font-medium">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>

      {/* Scroll indicator - desktop only */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <span className="text-[11px] font-medium text-[#0D3B2E]/50 tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-[#0D3B2E]/20 flex items-start justify-center pt-1.5">
          <motion.div
            className="w-1 h-1.5 rounded-full bg-[#F5A623]"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
