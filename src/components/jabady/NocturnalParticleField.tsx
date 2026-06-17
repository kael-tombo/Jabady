'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * NocturnalParticleField — 150 ambient light particles
 * 
 * Civets navigate using night vision and scent trails.
 * These particles:
 * - Glow Electric Blue (#00B8FF) when near content sections
 * - Pulse at 0.8Hz frequency (nocturnal vision)
 * - Move at 0.3x scroll speed (environmental awareness)
 */
export default function NocturnalParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const scrollRef = useRef(0);
  const particlesRef = useRef<{
    x: number; y: number; baseX: number; baseY: number;
    vx: number; vy: number; size: number; baseOpacity: number;
    pulseOffset: number; sectionProximity: number;
  }[]>([]);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    // Create 150 particles
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 60 : 150;

    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 3, // span 3x viewport height
      baseX: Math.random() * canvas.width,
      baseY: Math.random() * canvas.height * 3,
      vx: (Math.random() - 0.5) * 0.1,
      vy: (Math.random() - 0.5) * 0.05,
      size: Math.random() * 2 + 0.5,
      baseOpacity: Math.random() * 0.03 + 0.01,
      pulseOffset: Math.random() * Math.PI * 2,
      sectionProximity: 0,
    }));

    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const time = Date.now() / 1000;
      const scrollY = scrollRef.current;
      const viewportHeight = canvas.height;

      // Detect visible sections for proximity glow
      const sections = document.querySelectorAll('section[id]');
      const sectionPositions: { top: number; bottom: number }[] = [];
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        sectionPositions.push({
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
        });
      });

      particlesRef.current.forEach(particle => {
        // Move at 0.3x scroll speed (environmental awareness)
        const adjustedY = particle.baseY - scrollY * 0.3;

        // Only render if in viewport (with buffer)
        if (adjustedY < scrollY - 100 || adjustedY > scrollY + viewportHeight + 100) return;

        const screenY = adjustedY - scrollY;

        // Drift
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Wrap around
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.baseY < 0) particle.baseY = canvas.height * 3;

        // Check section proximity
        let nearSection = false;
        for (const section of sectionPositions) {
          if (adjustedY > section.top - 100 && adjustedY < section.bottom + 100) {
            nearSection = true;
            break;
          }
        }

        // Pulse at 0.8Hz (nocturnal vision)
        const pulse = Math.sin(time * 0.8 * Math.PI * 2 + particle.pulseOffset) * 0.5 + 0.5;
        const proximityBoost = nearSection ? 0.08 : 0;
        const opacity = Math.max(0.005, particle.baseOpacity + pulse * 0.015 + proximityBoost);

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, screenY, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 184, 255, ${opacity})`;
        ctx.fill();

        // Glow effect for section-proximate particles
        if (nearSection && pulse > 0.6) {
          ctx.beginPath();
          ctx.arc(particle.x, screenY, particle.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 184, 255, ${opacity * 0.2})`;
          ctx.fill();
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const cleanup = init();
    return () => {
      cancelAnimationFrame(rafRef.current);
      cleanup?.();
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ opacity: 0.8 }}
      aria-hidden="true"
    />
  );
}
