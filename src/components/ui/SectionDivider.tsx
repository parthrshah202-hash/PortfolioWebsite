"use client";

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  className?: string;
}

/**
 * Reusable editorial "data pipeline" section divider:
 * ────────○────────●────────○────────
 * Segmented CSS lines + fixed-size inline SVG circles ensure zero line bleed
 * inside the hollow outer rings and crisp circles at every viewport width.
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

    // Only arm the scroll-reveal animation if the divider starts below the viewport fold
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
      { threshold: 0.25 }
    );
    observer.observe(el);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const isVisible = phase === 'visible';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "w-[70%] md:w-[50%] mx-auto flex items-center justify-center gap-0 select-none",
        className
      )}
    >
      {/* Outer left fading line */}
      <span
        className={cn(
          "h-px flex-1 origin-right transition-[transform,opacity] duration-[400ms] ease-out delay-[180ms] motion-reduce:transition-none",
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
        style={{
          background:
            "linear-gradient(to left, color-mix(in srgb, var(--color-text-secondary) 45%, transparent), transparent)",
        }}
      />

      {/* Left hollow node */}
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        className={cn(
          "shrink-0 transition-opacity duration-[320ms] ease-out delay-[200ms] motion-reduce:transition-none",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <circle
          cx="5"
          cy="5"
          r="3.5"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Inner left solid line */}
      <span
        className={cn(
          "h-px flex-1 origin-right transition-[transform,opacity] duration-[380ms] ease-out motion-reduce:transition-none",
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--color-text-secondary) 42%, transparent)",
        }}
      />

      {/* Center filled terracotta node */}
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        className={cn(
          "shrink-0 transition-[transform,opacity] duration-[280ms] ease-out motion-reduce:transition-none",
          isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
        )}
      >
        <circle cx="5" cy="5" r="3.75" fill="var(--color-accent)" />
      </svg>

      {/* Inner right solid line */}
      <span
        className={cn(
          "h-px flex-1 origin-left transition-[transform,opacity] duration-[380ms] ease-out motion-reduce:transition-none",
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--color-text-secondary) 42%, transparent)",
        }}
      />

      {/* Right hollow node */}
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        className={cn(
          "shrink-0 transition-opacity duration-[320ms] ease-out delay-[200ms] motion-reduce:transition-none",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <circle
          cx="5"
          cy="5"
          r="3.5"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Outer right fading line */}
      <span
        className={cn(
          "h-px flex-1 origin-left transition-[transform,opacity] duration-[400ms] ease-out delay-[180ms] motion-reduce:transition-none",
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        )}
        style={{
          background:
            "linear-gradient(to right, color-mix(in srgb, var(--color-text-secondary) 45%, transparent), transparent)",
        }}
      />
    </div>
  );
}
