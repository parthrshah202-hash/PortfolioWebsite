"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface GlobeSkill {
  label: string;
  fullName: string;
  categoryId: string;
}

interface SkillGlobeProps {
  items: GlobeSkill[];
  activeCategoryId: string | null;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function createFibonacciSphere(count: number): Point3D[] {
  const points: Point3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    points.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
    });
  }

  return points;
}

const AUTO_ROTATE_SPEED = 0.0028;

export default function SkillGlobe({ items, activeCategoryId }: SkillGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const anglesRef = useRef({ x: -0.22, y: 0.35 });
  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    lastX: number;
    lastY: number;
  }>({ active: false, pointerId: null, lastX: 0, lastY: 0 });
  const isVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const activeCatRef = useRef<string | null>(activeCategoryId);
  const [isDragging, setIsDragging] = useState(false);

  const basePoints = useMemo(() => createFibonacciSphere(items.length), [items.length]);

  useEffect(() => {
    activeCatRef.current = activeCategoryId;
  }, [activeCategoryId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    let rafId: number | null = null;

    const renderFrame = () => {
      const rect = container.getBoundingClientRect();
      const radius = Math.min(rect.width, rect.height) * 0.41;
      const cosX = Math.cos(anglesRef.current.x);
      const sinX = Math.sin(anglesRef.current.x);
      const cosY = Math.cos(anglesRef.current.y);
      const sinY = Math.sin(anglesRef.current.y);
      const activeCat = activeCatRef.current;

      for (let i = 0; i < basePoints.length; i++) {
        const el = labelRefs.current[i];
        if (!el) continue;

        const p = basePoints[i];
        // Rotate around Y axis
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        // Rotate around X axis
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)
        const scale = 0.78 + depth * 0.34;
        const px = x1 * radius;
        const py = y2 * radius;

        const matchesCategory = !activeCat || items[i].categoryId === activeCat;
        const opacity = activeCat
          ? matchesCategory
            ? 0.72 + depth * 0.28
            : 0.14 + depth * 0.1
          : 0.28 + depth * 0.72;

        el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100) + (activeCat && matchesCategory ? 120 : 0));
      }
    };

    const tick = () => {
      if (!isVisibleRef.current) {
        rafId = null;
        return;
      }

      if (!dragRef.current.active && !reducedMotionRef.current) {
        anglesRef.current.y += AUTO_ROTATE_SPEED;
      }

      renderFrame();

      if (!reducedMotionRef.current || dragRef.current.active) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null && isVisibleRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Initial render so reduced-motion users see the sphere immediately
    renderFrame();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          renderFrame();
          if (!reducedMotionRef.current) {
            startLoop();
          }
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => renderFrame();
    window.addEventListener('resize', handleResize);

    // Expose frame updater via dataset listener trigger for category changes & drag
    container.dataset.globeReady = 'true';
    const customRender = () => renderFrame();
    container.addEventListener('globe-render', customRender);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
      container.removeEventListener('globe-render', customRender);
    };
  }, [basePoints, items]);

  // Trigger re-render when category filter changes (important for reduced-motion static state)
  useEffect(() => {
    containerRef.current?.dispatchEvent(new Event('globe-render'));
  }, [activeCategoryId]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;

    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    anglesRef.current.y += dx * 0.007;
    anglesRef.current.x = Math.max(
      -Math.PI / 2.2,
      Math.min(Math.PI / 2.2, anglesRef.current.x - dy * 0.007)
    );

    containerRef.current?.dispatchEvent(new Event('globe-render'));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId === e.pointerId) {
      dragRef.current.active = false;
      dragRef.current.pointerId = null;
      setIsDragging(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div
        ref={containerRef}
        role="img"
        aria-label="Interactive 3D cloud of 21 technical skills"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          "relative w-full max-w-[360px] h-[280px] sm:h-[320px] lg:h-[360px] select-none overflow-hidden rounded-full border border-border/60 bg-surface/25 touch-pan-y",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        {/* Subtle meridian ring accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14%] rounded-full border border-dashed border-border/45"
        />

        {items.map((item, index) => {
          const isHighlighted =
            activeCategoryId !== null && item.categoryId === activeCategoryId;
          return (
            <span
              key={item.fullName}
              ref={(el) => {
                labelRefs.current[index] = el;
              }}
              title={item.fullName}
              style={{ left: '50%', top: '50%' }}
              className={cn(
                "pointer-events-none absolute whitespace-nowrap font-mono text-[0.75rem] px-2 py-0.5 rounded-sm transition-colors duration-200 will-change-transform",
                isHighlighted
                  ? "text-accent-text bg-accent-tint border border-accent/40 font-semibold"
                  : "text-text-primary"
              )}
            >
              {item.label}
            </span>
          );
        })}
      </div>

      <p className="font-sans text-[0.75rem] text-text-secondary text-center">
        Drag to rotate · Select a category to highlight
      </p>
    </div>
  );
}
