'use client';

import { motion } from 'framer-motion';

interface JabadyLogoProps {
  className?: string;
  animated?: boolean;
  size?: number;
}

/**
 * Jabady Logo — Based on the Malagasy Civet brand mark
 * Features: Stylized civet head with integrated "A", three Electric Blue glowing nodes
 * Animation: Nodes construct sequentially (0.8s), lines draw in (1s)
 */
export default function JabadyLogo({ className = '', animated = true, size = 40 }: JabadyLogoProps) {
  const nodeDelay = animated ? 0.1 : 0;
  const lineDelay = animated ? 0.3 : 0;
  const duration = animated ? 0.6 : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00B8FF" stopOpacity="1" />
          <stop offset="100%" stopColor="#00B8FF" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      {/* Background rounded rect */}
      <motion.rect
        width="120"
        height="120"
        rx="28"
        fill="#0B1F3B"
        initial={animated ? { opacity: 0, scale: 0.8 } : undefined}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      />

      {/* Civet head outline — continuous path forming the head, body, and tail */}
      <motion.path
        d="M35 45 C35 30, 50 20, 58 22 C62 23, 68 20, 72 25 C76 30, 80 28, 82 35 C84 42, 78 48, 75 52 C72 56, 74 65, 70 72 C66 79, 58 85, 50 82 C42 79, 38 75, 40 68 C42 61, 48 58, 52 55 C56 52, 54 48, 50 45 C46 42, 38 48, 35 45Z"
        stroke="#00B8FF"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={{ pathLength: 1, opacity: 0.5 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      />

      {/* The "A" letterform — central geometric element */}
      <motion.path
        d="M52 78 L60 55 L68 78 M55 70 L65 70"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      />

      {/* Ear accent lines */}
      <motion.path
        d="M58 22 L56 15 M72 25 L76 18"
        stroke="#00B8FF"
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
        opacity={0.3}
        initial={animated ? { pathLength: 0 } : undefined}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      />

      {/* Eye */}
      <motion.ellipse
        cx="64"
        cy="38"
        rx="2"
        ry="3"
        fill="#00B8FF"
        opacity={0.6}
        initial={animated ? { scale: 0 } : undefined}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: 0.7, ease: [0.22, 0.68, 0, 1] }}
      />

      {/* Node 1 — Top of right ear (activation point) */}
      <motion.circle
        cx="76"
        cy="18"
        r="3.5"
        fill="url(#nodeGrad)"
        filter="url(#glow)"
        initial={animated ? { scale: 0, opacity: 0 } : undefined}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: nodeDelay + 0.4, ease: [0.22, 0.68, 0, 1] }}
      />

      {/* Node 2 — A crossbar intersection (central intelligence) */}
      <motion.circle
        cx="60"
        cy="70"
        r="3.5"
        fill="url(#nodeGrad)"
        filter="url(#glow)"
        initial={animated ? { scale: 0, opacity: 0 } : undefined}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: nodeDelay + 0.6, ease: [0.22, 0.68, 0, 1] }}
      />

      {/* Node 3 — Tail curve point (agility) */}
      <motion.circle
        cx="50"
        cy="82"
        r="3.5"
        fill="url(#nodeGrad)"
        filter="url(#glow)"
        initial={animated ? { scale: 0, opacity: 0 } : undefined}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: nodeDelay + 0.8, ease: [0.22, 0.68, 0, 1] }}
      />

      {/* Connection lines between nodes (data flow) */}
      <motion.line
        x1="76"
        y1="18"
        x2="60"
        y2="70"
        stroke="#00B8FF"
        strokeWidth="0.5"
        opacity={0.2}
        initial={animated ? { pathLength: 0 } : undefined}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: lineDelay + 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      />
      <motion.line
        x1="60"
        y1="70"
        x2="50"
        y2="82"
        stroke="#00B8FF"
        strokeWidth="0.5"
        opacity={0.2}
        initial={animated ? { pathLength: 0 } : undefined}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: lineDelay + 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      />
      <motion.line
        x1="76"
        y1="18"
        x2="50"
        y2="82"
        stroke="#00B8FF"
        strokeWidth="0.3"
        opacity={0.1}
        initial={animated ? { pathLength: 0 } : undefined}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: lineDelay + 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      />
    </svg>
  );
}

/**
 * Full Jabady Logo with wordmark — for Header and large displays
 */
export function JabadyLogoFull({ className = '', animated = true }: { className?: string; animated?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <JabadyLogo animated={animated} size={44} />
      <div className="flex flex-col">
        <span className="font-bold text-xl text-[#0B1F3B] tracking-tight leading-none">
          Jabady
        </span>
        <span className="text-[9px] font-semibold text-[#6B7280] tracking-[0.2em] uppercase leading-none mt-0.5">
          Consulting
        </span>
      </div>
    </div>
  );
}

/**
 * Footer dark variant of logo
 */
export function JabadyLogoDark({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="36" height="36" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <filter id="glowDark">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="nodeGradDark" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00B8FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#00B8FF" stopOpacity="0.6" />
          </radialGradient>
        </defs>
        <rect width="120" height="120" rx="28" fill="rgba(255,255,255,0.08)" />
        <path d="M35 45 C35 30, 50 20, 58 22 C62 23, 68 20, 72 25 C76 30, 80 28, 82 35 C84 42, 78 48, 75 52 C72 56, 74 65, 70 72 C66 79, 58 85, 50 82 C42 79, 38 75, 40 68 C42 61, 48 58, 52 55 C56 52, 54 48, 50 45 C46 42, 38 48, 35 45Z" stroke="#00B8FF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
        <path d="M52 78 L60 55 L68 78 M55 70 L65 70" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <ellipse cx="64" cy="38" rx="2" ry="3" fill="#00B8FF" opacity="0.6" />
        <circle cx="76" cy="18" r="3.5" fill="url(#nodeGradDark)" filter="url(#glowDark)" />
        <circle cx="60" cy="70" r="3.5" fill="url(#nodeGradDark)" filter="url(#glowDark)" />
        <circle cx="50" cy="82" r="3.5" fill="url(#nodeGradDark)" filter="url(#glowDark)" />
      </svg>
      <div className="flex flex-col">
        <span className="font-bold text-lg text-white tracking-tight leading-none">Jabady</span>
        <span className="text-[8px] font-medium text-white/30 tracking-[0.18em] uppercase leading-none mt-0.5">Consulting</span>
      </div>
    </div>
  );
}
