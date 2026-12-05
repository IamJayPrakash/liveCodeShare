'use client';

import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Made-in-Webflow inspired interactive spotlight card.
 * Tracks pointer position to illuminate a crisp monochrome border and surface glow
 * without degrading foreground text contrast.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [coords, setCoords] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative h-full rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-md overflow-hidden',
        className,
      )}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
          style={{
            opacity: coords.visible ? 1 : 0,
            background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(161, 161, 170, 0.14), transparent 45%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between gap-4 py-6">{children}</div>
    </div>
  );
}
