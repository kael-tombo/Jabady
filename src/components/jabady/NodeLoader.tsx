'use client';

import { motion } from 'framer-motion';

/**
 * Jabady Node Loading — Geometric nodes connecting in sequence
 * Symbolizes problem-solving and intelligence
 */
export default function NodeLoader({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dimensions = {
    sm: { width: 60, height: 20, dotSize: 4, gap: 10 },
    md: { width: 100, height: 30, dotSize: 6, gap: 16 },
    lg: { width: 140, height: 40, dotSize: 8, gap: 22 },
  };

  const d = dimensions[size];
  const dots = 5;
  const totalWidth = dots * d.dotSize + (dots - 1) * d.gap;
  const startX = (d.width - totalWidth) / 2;

  return (
    <div className="flex items-center justify-center" style={{ width: d.width, height: d.height }} role="status" aria-label="Loading">
      <svg width={d.width} height={d.height} viewBox={`0 0 ${d.width} ${d.height}`}>
        {/* Connection lines between nodes */}
        {Array.from({ length: dots - 1 }).map((_, i) => (
          <motion.line
            key={`line-${i}`}
            x1={startX + i * (d.dotSize + d.gap) + d.dotSize}
            y1={d.height / 2}
            x2={startX + (i + 1) * (d.dotSize + d.gap)}
            y2={d.height / 2}
            stroke="#F5A623"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{
              duration: 0.3,
              delay: 0.3 + i * 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          />
        ))}

        {/* Node dots */}
        {Array.from({ length: dots }).map((_, i) => (
          <motion.circle
            key={`dot-${i}`}
            cx={startX + i * (d.dotSize + d.gap) + d.dotSize / 2}
            cy={d.height / 2}
            r={d.dotSize / 2}
            fill="#F5A623"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.2, 1],
              opacity: [0, 1, 0.6],
            }}
            transition={{
              duration: 0.5,
              delay: i * 0.15,
              ease: [0.22, 0.68, 0, 1],
              repeat: Infinity,
              repeatDelay: 1.5,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
