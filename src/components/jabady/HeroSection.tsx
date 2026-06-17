'use client';

import { useEffect, useRef } from 'react';

function SystemDiagram() {
  return (
    <div className="relative w-full h-[400px] lg:h-[500px] flex items-center justify-center">
      <svg
        viewBox="0 0 600 500"
        className="w-full h-full max-w-[600px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid pattern */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0,184,255,0.06)" strokeWidth="1"/>
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="600" height="500" fill="url(#grid)"/>

        {/* Connection lines */}
        <line x1="300" y1="130" x2="150" y2="250" stroke="rgba(0,184,255,0.2)" strokeWidth="1.5" strokeDasharray="8 4" className="animate-flow-dash"/>
        <line x1="300" y1="130" x2="450" y2="250" stroke="rgba(0,184,255,0.2)" strokeWidth="1.5" strokeDasharray="8 4" className="animate-flow-dash"/>
        <line x1="150" y1="250" x2="200" y2="370" stroke="rgba(0,184,255,0.15)" strokeWidth="1.5" strokeDasharray="8 4" className="animate-flow-dash"/>
        <line x1="450" y1="250" x2="400" y2="370" stroke="rgba(0,184,255,0.15)" strokeWidth="1.5" strokeDasharray="8 4" className="animate-flow-dash"/>
        <line x1="200" y1="370" x2="400" y2="370" stroke="rgba(0,184,255,0.15)" strokeWidth="1.5" strokeDasharray="8 4" className="animate-flow-dash"/>
        <line x1="300" y1="130" x2="300" y2="250" stroke="rgba(0,184,255,0.1)" strokeWidth="1" strokeDasharray="4 4" className="animate-flow-dash"/>

        {/* Central AI Node */}
        <g filter="url(#glow)">
          <circle cx="300" cy="130" r="38" fill="#0B1F3B" opacity="0.95"/>
          <circle cx="300" cy="130" r="38" fill="none" stroke="#00B8FF" strokeWidth="2" opacity="0.6"/>
          <circle cx="300" cy="130" r="46" fill="none" stroke="#00B8FF" strokeWidth="1" opacity="0.2" className="animate-pulse-glow"/>
        </g>
        <text x="300" y="125" textAnchor="middle" fill="#00B8FF" fontSize="11" fontWeight="600">AI</text>
        <text x="300" y="140" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="8">ENGINE</text>

        {/* Data Node - Left */}
        <circle cx="150" cy="250" r="30" fill="#0B1F3B" opacity="0.85"/>
        <circle cx="150" cy="250" r="30" fill="none" stroke="#00B8FF" strokeWidth="1.5" opacity="0.4"/>
        <text x="150" y="246" textAnchor="middle" fill="#00B8FF" fontSize="10" fontWeight="600">DATA</text>
        <text x="150" y="260" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7">PIPELINE</text>

        {/* Automation Node - Right */}
        <circle cx="450" cy="250" r="30" fill="#0B1F3B" opacity="0.85"/>
        <circle cx="450" cy="250" r="30" fill="none" stroke="#00B8FF" strokeWidth="1.5" opacity="0.4"/>
        <text x="450" y="246" textAnchor="middle" fill="#00B8FF" fontSize="10" fontWeight="600">AUTO</text>
        <text x="450" y="260" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7">WORKFLOW</text>

        {/* Middle connector node */}
        <circle cx="300" cy="250" r="22" fill="#0B1F3B" opacity="0.7"/>
        <circle cx="300" cy="250" r="22" fill="none" stroke="rgba(0,184,255,0.3)" strokeWidth="1"/>
        <text x="300" y="253" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="7">API</text>

        {/* Analytics Node - Bottom Left */}
        <circle cx="200" cy="370" r="26" fill="#0B1F3B" opacity="0.75"/>
        <circle cx="200" cy="370" r="26" fill="none" stroke="#00B8FF" strokeWidth="1" opacity="0.3"/>
        <text x="200" y="367" textAnchor="middle" fill="#00B8FF" fontSize="9" fontWeight="500">BI</text>
        <text x="200" y="379" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7">ANALYTICS</text>

        {/* Software Node - Bottom Right */}
        <circle cx="400" cy="370" r="26" fill="#0B1F3B" opacity="0.75"/>
        <circle cx="400" cy="370" r="26" fill="none" stroke="#00B8FF" strokeWidth="1" opacity="0.3"/>
        <text x="400" y="367" textAnchor="middle" fill="#00B8FF" fontSize="9" fontWeight="500">SaaS</text>
        <text x="400" y="379" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7">PLATFORM</text>

        {/* Small satellite nodes */}
        <circle cx="80" cy="170" r="10" fill="#0B1F3B" opacity="0.5" className="animate-pulse-glow"/>
        <circle cx="520" cy="170" r="10" fill="#0B1F3B" opacity="0.5" className="animate-pulse-glow"/>
        <circle cx="100" cy="380" r="8" fill="#0B1F3B" opacity="0.4"/>
        <circle cx="500" cy="380" r="8" fill="#0B1F3B" opacity="0.4"/>
        <circle cx="300" cy="450" r="12" fill="#0B1F3B" opacity="0.5"/>

        {/* Extra connection lines */}
        <line x1="80" y1="170" x2="150" y2="250" stroke="rgba(0,184,255,0.08)" strokeWidth="1"/>
        <line x1="520" y1="170" x2="450" y2="250" stroke="rgba(0,184,255,0.08)" strokeWidth="1"/>
        <line x1="100" y1="380" x2="200" y2="370" stroke="rgba(0,184,255,0.08)" strokeWidth="1"/>
        <line x1="500" y1="380" x2="400" y2="370" stroke="rgba(0,184,255,0.08)" strokeWidth="1"/>
        <line x1="300" y1="450" x2="200" y2="370" stroke="rgba(0,184,255,0.08)" strokeWidth="1"/>
        <line x1="300" y1="450" x2="400" y2="370" stroke="rgba(0,184,255,0.08)" strokeWidth="1"/>

        {/* Dashboard frame indicator */}
        <rect x="60" y="60" width="180" height="90" rx="6" fill="none" stroke="rgba(0,184,255,0.1)" strokeWidth="1" strokeDasharray="4 2"/>
        <text x="150" y="90" textAnchor="middle" fill="rgba(0,184,255,0.25)" fontSize="9">DASHBOARD</text>
        <rect x="70" y="100" width="50" height="30" rx="3" fill="rgba(0,184,255,0.05)"/>
        <rect x="130" y="100" width="50" height="30" rx="3" fill="rgba(0,184,255,0.05)"/>
        <rect x="190" y="100" width="40" height="30" rx="3" fill="rgba(0,184,255,0.05)"/>
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F5F7FA]/50 to-white grid-pattern" />

      {/* Subtle gradient orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#00B8FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-[#0B1F3B]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Copy */}
          <div className="section-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B1F3B]/5 border border-[#0B1F3B]/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00B8FF] animate-pulse" />
              <span className="text-xs font-semibold text-[#0B1F3B] tracking-wide uppercase">
                AI &middot; Automation &middot; Digital Transformation
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0B1F3B] leading-[1.1] tracking-tight mb-6">
              Build Intelligent Systems That{' '}
              <span className="relative">
                <span className="relative z-10">Automate</span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-[#00B8FF]/20 -z-0" />
              </span>{' '}
              Your Business
            </h1>

            <p className="text-lg lg:text-xl text-[#6B7280] leading-relaxed mb-8 max-w-xl">
              We help companies transform operations using AI, automation, data, and modern software systems. From manual workflows to intelligent ecosystems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#0B1F3B] text-white font-semibold rounded-lg hover:bg-[#0B1F3B]/90 transition-all shadow-lg shadow-[#0B1F3B]/20 hover:shadow-[#0B1F3B]/30 text-sm"
              >
                Book a Free Consultation
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-[#0B1F3B]/15 text-[#0B1F3B] font-semibold rounded-lg hover:border-[#0B1F3B]/30 hover:bg-[#F5F7FA] transition-all text-sm"
              >
                Explore Services
              </a>
            </div>

            {/* Mini trust indicators */}
            <div className="flex items-center gap-6 text-sm text-[#6B7280]">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#00B8FF]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                <span>Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#00B8FF]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                <span>End-to-End Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#00B8FF]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                <span>Enterprise Grade</span>
              </div>
            </div>
          </div>

          {/* Right - System Diagram */}
          <div className="section-reveal hidden lg:block">
            <SystemDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
