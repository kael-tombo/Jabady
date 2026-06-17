'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const mousePos = useRef({ x: -100, y: -100 });
  const trailPositions = useRef<{ x: number; y: number }[]>(
    Array.from({ length: 5 }, () => ({ x: -100, y: -100 }))
  );
  const isHovering = useRef(false);
  const rafId = useRef<number>(0);

  useEffect(() => {
    // Only show custom cursor on devices with fine pointer (mouse)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Create trail elements
    const trailContainer = document.createElement('div');
    trailContainer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement('div');
      dot.className = 'jabady-cursor-trail';
      dot.style.width = '6px';
      dot.style.height = '6px';
      dot.style.position = 'fixed';
      dot.style.top = '0';
      dot.style.left = '0';
      dot.style.borderRadius = '50%';
      dot.style.background = '#00B8FF';
      dot.style.pointerEvents = 'none';
      dot.style.zIndex = '99998';
      dot.style.willChange = 'transform';
      trailContainer.appendChild(dot);
      trailRefs.current.push(dot);
    }
    document.body.appendChild(trailContainer);

    // Create cursor element
    const cursor = document.createElement('div');
    cursor.className = 'jabady-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Check if hovering over clickable element
      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select') ||
        target.closest('[data-cursor="pointer"]');

      if (isClickable && !isHovering.current) {
        isHovering.current = true;
        cursor.classList.add('jabady-cursor--hover');
      } else if (!isClickable && isHovering.current) {
        isHovering.current = false;
        cursor.classList.remove('jabady-cursor--hover');
      }
    };

    const animate = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${mousePos.current.x - 4}px, ${mousePos.current.y - 4}px)`;
      }

      // Trail follows with increasing delay
      trailPositions.current.forEach((pos, i) => {
        const prev = i === 0 ? mousePos.current : trailPositions.current[i - 1];
        const lerp = 0.15 - i * 0.02;
        pos.x += (prev.x - pos.x) * lerp;
        pos.y += (prev.y - pos.y) * lerp;

        const trail = trailRefs.current[i];
        if (trail) {
          trail.style.transform = `translate(${pos.x - 3}px, ${pos.y - 3}px)`;
          trail.style.opacity = `${0.12 - i * 0.02}`;
        }
      });

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId.current);
      cursor.remove();
      trailContainer.remove();
    };
  }, []);

  return null;
}
