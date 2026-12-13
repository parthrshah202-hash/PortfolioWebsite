"use client";

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  className?: string;
}

/**
 * Full-width, zero-height "data pipeline" seam divider:
 * ────────○────────◎────────○────────
 * Placed directly between sections so the line straddles the exact background
 * transition seam edge-to-edge. Fixed-size inline SVG circles keep nodes
 * perfectly round with zero line bleed inside the hollow outer rings.
 * After the line draws outward, a single small terracotta dot travels once
 * left-to-right (skipped for prefers-reduced-motion).
 */
export default function SectionDivider({ className }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'visible' | 'armed'>('visible');
  const [runPulse, setRunPulse] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    let rafId: number | null = null;

    if (rect.top <= window.innerHeight * 0.95) {
      rafId = requestAnimationFrame(() => {
        setRunPulse(true);
      });
      return () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    rafId = requestAnimationFrame(() => {
      setPhase('armed');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPhase('visible');
          setRunPulse(true);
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
      <div className="relative w-full -translate-y-1/2 flex items-center justify-center overflow-x-clip">
        {/* Single traveling terracotta data dot (runs once, skipped for reduced motion) */}
        {runPulse && (
          <span
            className="divider-pulse-run hidden motion-safe:block absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full bg-accent z-20"
            style={{ opacity: 0 }}
          />
        )}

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

        {/* Center filled terracotta node (larger) with soft terracotta halo ring */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className={cn(
            "shrink-0 transition-[transform,opacity] duration-[280ms] ease-out motion-reduce:transition-none",
            isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
          )}
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="var(--color-accent)"
            fillOpacity="0.14"
            stroke="var(--color-accent)"
            strokeOpacity="0.35"
            strokeWidth="1.25"
          />
          <circle cx="12" cy="12" r="6" fill="var(--color-accent)" />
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
