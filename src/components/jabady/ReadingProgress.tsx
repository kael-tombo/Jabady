'use client';

import { useEffect, useState } from 'react';

/**
 * ReadingProgress — a thin progress bar that tracks reading position
 * within a blog post. Appears at the top of the article, follows scroll.
 */
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const update = () => {
      const article = document.querySelector('article');
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const articleHeight = article.offsetHeight;
      const scrolled = window.scrollY - (article.offsetTop || 0);
      const viewport = window.innerHeight;
      const readable = articleHeight - viewport;
      const pct = readable > 0 ? Math.min(100, Math.max(0, (scrolled / readable) * 100)) : 0;
      setProgress(pct);
      rafId = 0;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-1 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#F5A623] to-[#FFD166] transition-transform duration-150 ease-out origin-left"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
