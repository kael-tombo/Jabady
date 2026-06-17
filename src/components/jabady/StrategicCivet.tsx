'use client';

import { useEffect, useRef } from 'react';

/**
 * StrategicCivet — Abstracted galloping motion system
 *
 * 12 interconnected geometric nodes representing the civet's strategic movement.
 * The civet is NEVER a literal animal — only geometric intelligence in motion.
 *
 * Galloping cycle (0.8s):
 * - 0-100ms: Nodes form "launch position" (strategic readiness)
 * - 100-300ms: Nodes flow in precise trajectory
 * - 300-500ms: Nodes reconfigure to "landing position" (strategic precision)
 * - 500-800ms: Brief hold, then next cycle
 *
 * Only 3 nodes glow Electric Blue during motion (strategic focus points).
 * Max screen coverage: 0.5%. Max concurrent animations: 2.
 */
export default function StrategicCivet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect reduced motion — civet becomes static strategic marker
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Only on fine pointer devices (desktop)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // ─── Civet State ───────────────────────────────────────────
    // Position — starts at strategic position (not top of page)
    const civet = {
      x: window.innerWidth * 0.3,
      y: window.innerHeight * 0.6,
      targetX: window.innerWidth * 0.3,
      targetY: window.innerHeight * 0.6,
      vx: 0,
      vy: 0,
      // 12 nodes in formation
      nodes: Array.from({ length: 12 }, (_, i) => ({
        baseX: 0,
        baseY: 0,
        x: 0,
        y: 0,
        phase: (i / 12) * Math.PI * 2, // staggered phase for galloping
        radius: i < 3 ? 2.5 : 1.5, // 3 focus nodes are larger
        isFocusNode: i < 3, // first 3 are the Electric Blue focus nodes
      })),
      // Galloping state
      gallopPhase: 0, // 0-1 cycle
      gallopSpeed: 0.8 / 1000, // 0.8s per cycle
      isMoving: false,
      // Scroll tracking
      lastScrollY: 0,
      scrollSpeed: 0,
      // Cursor tracking
      cursorX: window.innerWidth / 2,
      cursorY: window.innerHeight / 2,
      isObserving: false, // cursor within 200px
      isFocused: false, // cursor within 100px
      // Paused state (on hover, 0.1s pause)
      pauseUntil: 0,
      // Visibility
      opacity: 0, // fade in
    };

    // Formation offsets — 12 nodes in abstract galloping formation
    // Layout: 3 focus nodes at front, 9 support nodes behind
    const formationOffsets = [
      // Focus nodes (front) — form a triangle pointing in movement direction
      { dx: 0, dy: 0 },       // lead node
      { dx: -8, dy: -6 },     // left focus
      { dx: -8, dy: 6 },      // right focus
      // Support nodes (body) — form spine and limbs
      { dx: -16, dy: 0 },     // spine center
      { dx: -12, dy: -10 },   // upper left
      { dx: -12, dy: 10 },    // upper right
      { dx: -24, dy: -4 },    // rear upper
      { dx: -24, dy: 4 },     // rear lower
      { dx: -20, dy: -12 },   // limb extension
      { dx: -20, dy: 12 },    // limb extension
      { dx: -30, dy: 0 },     // tail node 1
      { dx: -36, dy: 0 },     // tail node 2
    ];

    // ─── Event Handlers ──────────────────────────────────────
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      civet.scrollSpeed = Math.abs(currentScrollY - civet.lastScrollY);
      civet.lastScrollY = currentScrollY;

      if (civet.scrollSpeed > 5) {
        civet.isMoving = true;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      civet.cursorX = e.clientX;
      civet.cursorY = e.clientY;

      const dist = Math.sqrt(
        (e.clientX - civet.x) ** 2 + (e.clientY - civet.y) ** 2
      );

      civet.isObserving = dist < 200;
      civet.isFocused = dist < 100;
    };

    // Throttled scroll
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const throttledScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(handleScroll, 30);
    };

    if (hasFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }
    window.addEventListener('scroll', throttledScroll, { passive: true });

    // ─── Animation Loop ──────────────────────────────────────
    let lastTime = performance.now();

    const animate = (time: number) => {
      const dt = Math.min(time - lastTime, 32); // cap at ~30fps delta
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Fade in
      if (civet.opacity < 1) {
        civet.opacity = Math.min(1, civet.opacity + dt * 0.002);
      }

      // Check if paused (0.1s pause on hover)
      const isPaused = time < civet.pauseUntil;

      // ─── Determine movement target ──────────────────────
      // Strategic path: follow content hierarchy
      // Move toward the nearest section heading or key element
      const sections = document.querySelectorAll('section[id], h2, .card-hover, .card-magnetic');
      let closestElement: Element | null = null;
      let closestDist = Infinity;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        const sx = rect.left + rect.width / 2;
        const sy = rect.top + rect.height / 2;
        const dist = Math.sqrt((sx - civet.x) ** 2 + (sy - civet.y) ** 2);
        // Prefer sections in the middle viewport zone
        if (dist < closestDist && rect.top > -100 && rect.bottom < canvas.height + 100) {
          closestDist = dist;
          closestElement = section;
        }
      }

      if (closestElement && !isPaused) {
        const rect = closestElement.getBoundingClientRect();
        civet.targetX = rect.left + rect.width * 0.05; // stay near left margin
        civet.targetY = rect.top + rect.height * 0.3;
      }

      // ─── Scroll-driven speed ───────────────────────────
      let moveSpeed = 0.3; // default: cautious
      if (civet.isMoving) {
        if (civet.scrollSpeed > 20) moveSpeed = 0.7; // strategic adaptation
        else if (civet.scrollSpeed > 5) moveSpeed = 0.5;
      }

      // Scroll position-based acceleration (homepage behavior)
      const scrollY = window.scrollY;
      if (scrollY < 200) moveSpeed = Math.max(moveSpeed, 0.3);
      else if (scrollY < 500) moveSpeed = Math.max(moveSpeed, 0.6);
      else moveSpeed = Math.max(moveSpeed, 0.8);

      // ─── Cursor proximity ──────────────────────────────
      if (civet.isFocused && !isPaused) {
        // "Pivot" toward cursor — strategic observation
        civet.targetX += (civet.cursorX - civet.targetX) * 0.05;
        civet.targetY += (civet.cursorY - civet.targetY) * 0.05;

        // 0.1s pause when cursor enters focus zone
        if (!civet.isFocused) {
          civet.pauseUntil = time + 100;
        }
      }

      // ─── Movement physics ──────────────────────────────
      // cubic-bezier(0.15, 0.05, 0.3, 1.0) approximated
      const lerp = 0.015 * moveSpeed;
      civet.vx += (civet.targetX - civet.x) * lerp;
      civet.vy += (civet.targetY - civet.y) * lerp;
      civet.vx *= 0.92; // friction
      civet.vy *= 0.92;
      civet.x += civet.vx;
      civet.y += civet.vy;

      // ─── Galloping phase ──────────────────────────────
      if (!isPaused) {
        const isMovingFast = Math.abs(civet.vx) > 0.3 || Math.abs(civet.vy) > 0.3;
        if (isMovingFast) {
          civet.gallopPhase = (civet.gallopPhase + dt * civet.gallopSpeed) % 1;
        }
      }

      // ─── Compute node positions ───────────────────────
      const direction = Math.atan2(civet.vy, civet.vx);
      const speed = Math.sqrt(civet.vx ** 2 + civet.vy ** 2);

      civet.nodes.forEach((node, i) => {
        const offset = formationOffsets[i];

        // Rotate formation to face movement direction
        const cos = Math.cos(direction);
        const sin = Math.sin(direction);
        const rotX = offset.dx * cos - offset.dy * sin;
        const rotY = offset.dx * sin + offset.dy * cos;

        // Galloping animation — nodes oscillate in Y with staggered phase
        const gallopAmplitude = Math.min(speed * 2, 4); // max 4px oscillation
        const gallopY = Math.sin(civet.gallopPhase * Math.PI * 2 + node.phase) * gallopAmplitude;

        // Launch/land compression — nodes compress 15% on "crouch"
        const compressY = civet.gallopPhase < 0.15 ? 0.85 : 1.0;

        node.baseX = civet.x + rotX;
        node.baseY = civet.y + rotY * compressY;
        node.x = node.baseX;
        node.y = node.baseY + gallopY;
      });

      // ─── Render ───────────────────────────────────────
      const baseAlpha = civet.opacity * (prefersReducedMotion ? 0.15 : 0.12);

      // Draw connection lines between nodes
      ctx.strokeStyle = `rgba(11, 31, 59, ${baseAlpha * 0.5})`;
      ctx.lineWidth = 0.5;

      // Connect focus nodes to adjacent support nodes
      const connections = [
        [0, 3], [0, 4], [0, 5],  // lead to spine
        [1, 4], [1, 8],           // left focus to body
        [2, 5], [2, 9],           // right focus to body
        [3, 6], [3, 7],           // spine to rear
        [4, 6], [5, 7],           // body connections
        [6, 10], [7, 10],         // rear to tail
        [10, 11],                  // tail nodes
      ];

      connections.forEach(([a, b]) => {
        const nodeA = civet.nodes[a];
        const nodeB = civet.nodes[b];
        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeB.x, nodeB.y);
        ctx.stroke();
      });

      // Draw nodes
      civet.nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

        if (node.isFocusNode) {
          // Focus nodes glow Electric Blue when civet is moving or observing
          const isActive = speed > 0.2 || civet.isObserving;
          if (isActive) {
            ctx.fillStyle = `rgba(0, 184, 255, ${baseAlpha * 2.5})`;
            // Glow
            ctx.shadowBlur = 8;
            ctx.shadowColor = 'rgba(0, 184, 255, 0.3)';
          } else {
            ctx.fillStyle = `rgba(11, 31, 59, ${baseAlpha * 1.5})`;
            ctx.shadowBlur = 0;
          }
        } else {
          ctx.fillStyle = `rgba(11, 31, 59, ${baseAlpha})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // ─── Focus indicator ──────────────────────────────
      // When cursor is within 100px, 1 focus node glows brighter
      if (civet.isFocused) {
        const leadNode = civet.nodes[0];
        ctx.beginPath();
        ctx.arc(leadNode.x, leadNode.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 184, 255, ${baseAlpha * 3})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(0, 184, 255, 0.4)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Reset moving state if speed drops
      if (speed < 0.05) {
        civet.isMoving = false;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(scrollTimeout);
      if (hasFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      window.removeEventListener('scroll', throttledScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[3]"
      aria-hidden="true"
    />
  );
}
