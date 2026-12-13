"use client";

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  className?: string;
}

/**
 * Full-width, zero-height "data pipeline" seam divider:
 * ────────○────────●────────○────────
 * Placed directly between sections so the line straddles the exact background
 * transition seam edge-to-edge. Fixed-size inline SVG circles keep nodes
 * perfectly round with zero line bleed inside the hollow outer rings.
 * Defaults to fully visible (SSR / no-JS / reduced-motion safe).
 */
export default function SectionDivider({ className }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'visible' | 'armed'>('visible');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) return;

    let rafId: number | null = null;
    rafId = requestAnimationFrame(() => {
      setPhase('armed');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase('visible');
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const isVisible = phase === 'visible';
  const lineTone = "color-mix(in srgb, var(--color-text-secondary) 55%, transparent)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("relative z-10 h-0 w-full select-none pointer-events-none", className)}
    >
      <div className="w-full -translate-y-1/2 flex items-center justify-center">
        {/* Outer left line — full-width to far left edge with gentle fade */}
        <span
          className={cn(
            "h-[1.5px] flex-1 origin-right transition-[transform,opacity] duration-[420ms] ease-out delay-[180ms] motion-reduce:transition-none",
            isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          )}
          style={{
            background: `linear-gradient(to left, ${lineTone} 0%, ${lineTone} 75%, transparent 100%)`,
          }}
        />

        {/* Left hollow node (~12px diameter, 2px terracotta stroke) */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          className={cn(
            "shrink-0 transition-opacity duration-[320ms] ease-out delay-[200ms] motion-reduce:transition-none",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          <circle
            cx="7"
            cy="7"
            r="5"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />
        </svg>

        {/* Inner left solid segment */}
        <span
          className={cn(
            "h-[1.5px] w-[16%] min-w-[44px] max-w-[180px] shrink-0 origin-right transition-[transform,opacity] duration-[380ms] ease-out motion-reduce:transition-none",
            isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          )}
          style={{ backgroundColor: lineTone }}
        />

        {/* Center filled terracotta node (~11px diameter) */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          className={cn(
            "shrink-0 transition-[transform,opacity] duration-[280ms] ease-out motion-reduce:transition-none",
            isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
          )}
        >
          <circle cx="7" cy="7" r="5.5" fill="var(--color-accent)" />
        </svg>

        {/* Inner right solid segment */}
        <span
          className={cn(
            "h-[1.5px] w-[16%] min-w-[44px] max-w-[180px] shrink-0 origin-left transition-[transform,opacity] duration-[380ms] ease-out motion-reduce:transition-none",
            isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          )}
          style={{ backgroundColor: lineTone }}
        />

        {/* Right hollow node (~12px diameter, 2px terracotta stroke) */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          className={cn(
            "shrink-0 transition-opacity duration-[320ms] ease-out delay-[200ms] motion-reduce:transition-none",
            isVisible ? "opacity-100" : "opacity-0"
          )}
        >
          <circle
            cx="7"
            cy="7"
            r="5"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />
        </svg>

        {/* Outer right line — full-width to far right edge with gentle fade */}
        <span
          className={cn(
            "h-[1.5px] flex-1 origin-left transition-[transform,opacity] duration-[420ms] ease-out delay-[180ms] motion-reduce:transition-none",
            isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          )}
          style={{
            background: `linear-gradient(to right, ${lineTone} 0%, ${lineTone} 75%, transparent 100%)`,
          }}
        />
      </div>
    </div>
  );
}
