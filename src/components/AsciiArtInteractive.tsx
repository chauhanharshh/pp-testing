'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useTheme } from 'next-themes';

const asciiLines = [
  "· · · : : r r # # # # # # # # # # # # # # r r : : · · · · · · · · · · · · ·",
  ": · : : r r # # # # # # # # # # # # # # r r : : · · · · · · · · · · · · · ·",
  "r r # # # # # # # # # # # # # # r r : : : : · · · · · · · · · · · · · : : ·",
  "# # # # # # # # # # # # # # # # r r r r : : : : : : : : : : : : : : : : r :",
  "# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #",
  "r r r r : : : : : : r r r r # # # # # # # # # # # # # # # # # # # # # # # #",
  "r r r r : : : : : : r r r r # # # # # # # # # # # # # # # # # # # # # # # #",
  ": : : : · · · · · · : : r r # # # # # # # # # # # # # # # # # # # # # # # #",
  ": · : · · · · · · · : : r r # # # # # # # # # # # # # # # # # # # # # # # #",
  "· · · · · · · · · · : : r r # # # # # # # # # # # # # # # # # # # # # # # #",
  "· · · · · · · · · · : : r r # # # # # # # # r r r r : : : : : : : : : : : :",
  "· · · · · · · · · · : : r r # # # # # # # # r r r r : : : : : : : : : : : :",
  "· · · · · · · · · · : : r r # # # # # # # # r r r r : : : : : : : : : : : :",
  "· · · · · · : : r r # # # # # # # # # # # # r r r r : : : : : : : : : : : :",
  ": : : : : : r r # # # # # # # # # # # # # # r r r r : : : : : : : : : : : :",
  "r r r r r r # # # # # # # # # # # # # # # # r r r r # # # # # # # # # # # #",
  "r r r r r r # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #",
  "# # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # #",
  "# # # # # # # # # # # # # # r r r r : : : : : : : : : : : : : : : : : : : :",
];

interface Particle {
  char: string;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  scale: number;
}

export default function AsciiArtInteractive() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
    originX: 50,
    originY: 50,
    isHovered: false,
  });

  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  // Initialize particles grid
  const initParticles = useCallback((width: number, height: number) => {
    const rows = asciiLines.length;
    const cols = asciiLines[0].split(' ').length;

    const paddingX = 8;
    const paddingY = 8;
    const usableW = width - paddingX * 2;
    const usableH = height - paddingY * 2;

    const cellW = usableW / (cols - 1);
    const cellH = usableH / (rows - 1);

    const particles: Particle[] = [];

    for (let r = 0; r < rows; r++) {
      const tokens = asciiLines[r].split(' ');
      for (let c = 0; c < tokens.length; c++) {
        const char = tokens[c];
        const baseX = paddingX + c * cellW;
        const baseY = paddingY + r * cellH;

        particles.push({
          char,
          baseX,
          baseY,
          x: baseX,
          y: baseY,
          scale: 1,
        });
      }
    }

    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 340;
    let height = 230;

    const resize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = Math.max(rect.width || 340, 260);
      height = Math.round(width * (230 / 340));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initParticles(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    // Render loop
    const render = () => {
      const textColor = resolvedTheme === 'dark' ? '#f3f4f6' : '#111827';
      const maxDist = 95; // radius of influence
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isMouseActive = mouseRef.current.active;

      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let targetX = p.baseX;
        let targetY = p.baseY;
        let targetScale = 1;

        if (isMouseActive) {
          const dx = p.baseX - mx;
          const dy = p.baseY - my;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist && dist > 0.1) {
            // Push outward from cursor (expand away from mouse)
            const force = Math.pow(1 - dist / maxDist, 1.4);
            const push = force * 24;
            targetX = p.baseX + (dx / dist) * push;
            targetY = p.baseY + (dy / dist) * push;
            targetScale = 1 + force * 0.75; // expand character size
          }
        }

        // Smooth spring interpolation (lerp)
        p.x += (targetX - p.x) * 0.16;
        p.y += (targetY - p.y) * 0.16;
        p.scale += (targetScale - p.scale) * 0.16;

        // Draw character
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.scale(p.scale, p.scale);

        const baseFontSize = Math.max(Math.round(width / 42), 7);
        ctx.font = `600 ${baseFontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
        ctx.fillStyle = textColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Enhanced brightness when expanded
        if (p.scale > 1.05) {
          ctx.globalAlpha = 1;
        } else {
          ctx.globalAlpha = 0.88;
        }

        ctx.fillText(p.char, 0, 0);
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [initParticles, resolvedTheme]);

  // Handle Mouse Move over the container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseRef.current = { x, y, active: true };

    const px = Math.max(0, Math.min(1, x / rect.width));
    const py = Math.max(0, Math.min(1, y / rect.height));

    // Dynamic 3D tilt
    const tiltX = (py - 0.5) * -14;
    const tiltY = (px - 0.5) * 14;

    setTilt({
      x: tiltX,
      y: tiltY,
      originX: Math.round(px * 100),
      originY: Math.round(py * 100),
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000, active: false };
    setTilt({
      x: 0,
      y: 0,
      originX: 50,
      originY: 50,
      isHovered: false,
    });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    mouseRef.current = { x, y, active: true };

    const px = Math.max(0, Math.min(1, x / rect.width));
    const py = Math.max(0, Math.min(1, y / rect.height));

    setTilt({
      x: (py - 0.5) * -10,
      y: (px - 0.5) * 10,
      originX: Math.round(px * 100),
      originY: Math.round(py * 100),
      isHovered: true,
    });
  };

  const handleTouchEnd = () => {
    handleMouseLeave();
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        width: '100%',
        maxWidth: '350px',
        userSelect: 'none',
        perspective: '1000px',
        cursor: 'crosshair',
        transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
        transformOrigin: `${tilt.originX}% ${tilt.originY}%`,
        transform: tilt.isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.08)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: 'auto',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
