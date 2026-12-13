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

interface ArcEdge {
  from: number;
  to: number;
  categoryId: string | null; // null for cross-category bridge arcs
  samples: Point3D[];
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

function dot(a: Point3D, b: Point3D): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function chordDistance(a: Point3D, b: Point3D): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/**
 * Sample a great-circle arc on the unit sphere between two points,
 * bowed slightly outward for crisp visual separation.
 */
function sampleGreatCircleArc(a: Point3D, b: Point3D, segments = 12): Point3D[] {
  const cosTheta = Math.max(-1, Math.min(1, dot(a, b)));
  const omega = Math.acos(cosTheta);
  const sinOmega = Math.sin(omega);
  const samples: Point3D[] = [];

  for (let s = 0; s <= segments; s++) {
    const t = s / segments;
    let x: number;
    let y: number;
    let z: number;

    if (sinOmega < 1e-4) {
      x = a.x * (1 - t) + b.x * t;
      y = a.y * (1 - t) + b.y * t;
      z = a.z * (1 - t) + b.z * t;
    } else {
      const k1 = Math.sin((1 - t) * omega) / sinOmega;
      const k2 = Math.sin(t * omega) / sinOmega;
      x = a.x * k1 + b.x * k2;
      y = a.y * k1 + b.y * k2;
      z = a.z * k1 + b.z * k2;
    }

    // Subtle lift near midpoint so arcs curve gracefully above the wireframe
    const len = Math.sqrt(x * x + y * y + z * z) || 1;
    const lift = 1 + Math.sin(Math.PI * t) * 0.035;
    samples.push({
      x: (x / len) * lift,
      y: (y / len) * lift,
      z: (z / len) * lift,
    });
  }

  return samples;
}

function buildWireframeRings(): { points: Point3D[]; isEquator: boolean }[] {
  const rings: { points: Point3D[]; isEquator: boolean }[] = [];
  const latSegments = 56;
  const lonSegments = 56;

  // Latitude rings: -60, -30, 0 (equator), +30, +60
  const latitudesDeg = [-60, -30, 0, 30, 60];
  for (const latDeg of latitudesDeg) {
    const lat = (latDeg * Math.PI) / 180;
    const y = Math.sin(lat);
    const r = Math.cos(lat);
    const pts: Point3D[] = [];
    for (let i = 0; i <= latSegments; i++) {
      const phi = (i / latSegments) * Math.PI * 2;
      pts.push({ x: Math.cos(phi) * r, y, z: Math.sin(phi) * r });
    }
    rings.push({ points: pts, isEquator: latDeg === 0 });
  }

  // 6 evenly spaced full longitude meridians (12 half-meridians)
  const meridianCount = 6;
  for (let m = 0; m < meridianCount; m++) {
    const lon = (m / meridianCount) * Math.PI;
    const cosL = Math.cos(lon);
    const sinL = Math.sin(lon);
    const pts: Point3D[] = [];
    for (let i = 0; i <= lonSegments; i++) {
      const theta = (i / lonSegments) * Math.PI * 2;
      pts.push({
        x: Math.cos(theta) * cosL,
        y: Math.sin(theta),
        z: Math.cos(theta) * sinL,
      });
    }
    rings.push({ points: pts, isEquator: false });
  }

  return rings;
}

function buildSkillEdges(items: GlobeSkill[], points: Point3D[]): ArcEdge[] {
  const edges: ArcEdge[] = [];
  const seen = new Set<string>();

  const addEdge = (i: number, j: number, categoryId: string | null) => {
    const a = Math.min(i, j);
    const b = Math.max(i, j);
    const key = `${a}-${b}`;
    if (a === b || seen.has(key)) return;
    seen.add(key);
    edges.push({
      from: a,
      to: b,
      categoryId,
      samples: sampleGreatCircleArc(points[a], points[b], 12),
    });
  };

  // Intra-category: connect each skill to its 2 nearest siblings in the same category
  for (let i = 0; i < items.length; i++) {
    const cat = items[i].categoryId;
    const siblings = items
      .map((item, idx) => ({ idx, cat: item.categoryId }))
      .filter((s) => s.idx !== i && s.cat === cat)
      .sort((a, b) => chordDistance(points[i], points[a.idx]) - chordDistance(points[i], points[b.idx]));

    for (const neighbor of siblings.slice(0, 2)) {
      addEdge(i, neighbor.idx, cat);
    }
  }

  // Sparse cross-category bridges (6 shortest pairs across different categories)
  const crossPairs: { i: number; j: number; dist: number }[] = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      if (items[i].categoryId !== items[j].categoryId) {
        crossPairs.push({ i, j, dist: chordDistance(points[i], points[j]) });
      }
    }
  }
  crossPairs.sort((a, b) => a.dist - b.dist);
  for (const pair of crossPairs.slice(0, 6)) {
    addEdge(pair.i, pair.j, null);
  }

  return edges;
}

function rotatePoint(p: Point3D, cosX: number, sinX: number, cosY: number, sinY: number): Point3D {
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;
  return { x: x1, y: y2, z: z2 };
}

const AUTO_ROTATE_SPEED = 0.0028;

export default function SkillGlobe({ items, activeCategoryId }: SkillGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const anglesRef = useRef({ x: -0.22, y: 0.35 });
  const sizeRef = useRef({ width: 360, height: 360, dpr: 1 });
  const isDarkRef = useRef(false);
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
  const wireframeRings = useMemo(() => buildWireframeRings(), []);
  const skillEdges = useMemo(() => buildSkillEdges(items, basePoints), [items, basePoints]);

  useEffect(() => {
    activeCatRef.current = activeCategoryId;
  }, [activeCategoryId]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const syncTheme = () => {
      isDarkRef.current = document.documentElement.classList.contains('dark-mode');
    };
    syncTheme();

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    syncSize();

    const renderFrame = () => {
      const { width, height, dpr } = sizeRef.current;
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.375;

      const cosX = Math.cos(anglesRef.current.x);
      const sinX = Math.sin(anglesRef.current.x);
      const cosY = Math.cos(anglesRef.current.y);
      const sinY = Math.sin(anglesRef.current.y);
      const activeCat = activeCatRef.current;
      const isDark = isDarkRef.current;

      // Warm editorial RGB palettes matching globals.css
      const stoneRgb = isDark ? '181, 173, 163' : '113, 107, 98';
      const accentRgb = isDark ? '209, 132, 97' : '183, 101, 67';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle sphere silhouette ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${stoneRgb}, ${isDark ? 0.16 : 0.2})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2. Latitude & longitude wireframe (depth-faded segment by segment)
      for (const ring of wireframeRings) {
        const pts = ring.points;
        ctx.lineWidth = ring.isEquator ? 1 : 0.75;
        let prev = rotatePoint(pts[0], cosX, sinX, cosY, sinY);

        for (let i = 1; i < pts.length; i++) {
          const curr = rotatePoint(pts[i], cosX, sinX, cosY, sinY);
          const avgDepth = ((prev.z + curr.z) / 2 + 1) / 2; // 0 back -> 1 front
          const baseAlpha = ring.isEquator
            ? 0.06 + avgDepth * 0.18
            : 0.04 + avgDepth * 0.13;
          const alpha = activeCat ? baseAlpha * 0.65 : baseAlpha;

          ctx.beginPath();
          ctx.moveTo(cx + prev.x * radius, cy + prev.y * radius);
          ctx.lineTo(cx + curr.x * radius, cy + curr.y * radius);
          ctx.strokeStyle = `rgba(${stoneRgb}, ${alpha.toFixed(3)})`;
          ctx.stroke();
          prev = curr;
        }
      }

      // 3. Curved skill connection arcs (great-circle segments in theme terracotta)
      for (const edge of skillEdges) {
        const isHighlighted = activeCat !== null && edge.categoryId === activeCat;
        const isDimmed = activeCat !== null && !isHighlighted;
        const samples = edge.samples;

        ctx.lineWidth = isHighlighted ? 1.65 : edge.categoryId ? 1.05 : 0.75;
        let prev = rotatePoint(samples[0], cosX, sinX, cosY, sinY);

        for (let s = 1; s < samples.length; s++) {
          const curr = rotatePoint(samples[s], cosX, sinX, cosY, sinY);
          const avgDepth = ((prev.z + curr.z) / 2 + 1) / 2;

          let stroke: string;
          if (isHighlighted) {
            const alpha = 0.62 + avgDepth * 0.36;
            stroke = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          } else if (isDimmed) {
            const alpha = 0.03 + avgDepth * 0.04;
            stroke = `rgba(${stoneRgb}, ${alpha.toFixed(3)})`;
          } else {
            const alpha = edge.categoryId
              ? 0.14 + avgDepth * 0.44
              : 0.10 + avgDepth * 0.28;
            stroke = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.moveTo(cx + prev.x * radius, cy + prev.y * radius);
          ctx.lineTo(cx + curr.x * radius, cy + curr.y * radius);
          ctx.strokeStyle = stroke;
          ctx.stroke();
          prev = curr;
        }
      }

      // 4. Skill 3D anchor dots + DOM label positions
      for (let i = 0; i < basePoints.length; i++) {
        const rp = rotatePoint(basePoints[i], cosX, sinX, cosY, sinY);
        const depth = (rp.z + 1) / 2; // 0 back -> 1 front
        const px = rp.x * radius;
        const py = rp.y * radius;

        const matchesCategory = !activeCat || items[i].categoryId === activeCat;
        const isHighlighted = activeCat !== null && matchesCategory;
        const isDimmedDot = activeCat !== null && !matchesCategory;

        // Draw subtle terracotta anchor node dot
        const dotRadius = (isHighlighted ? 2.9 : 1.9) + depth * 1.1;
        const dotAlpha = activeCat
          ? isHighlighted
            ? 0.78 + depth * 0.22
            : 0.1 + depth * 0.08
          : 0.28 + depth * 0.52;

        ctx.beginPath();
        ctx.arc(cx + px, cy + py, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle = isDimmedDot
          ? `rgba(${stoneRgb}, ${dotAlpha.toFixed(3)})`
          : `rgba(${accentRgb}, ${dotAlpha.toFixed(3)})`;
        ctx.fill();

        // Update DOM label transform & depth fade
        const el = labelRefs.current[i];
        if (!el) continue;

        const scale = 0.78 + depth * 0.32;
        const opacity = activeCat
          ? matchesCategory
            ? 0.74 + depth * 0.26
            : 0.14 + depth * 0.1
          : 0.3 + depth * 0.7;

        el.style.transform = `translate(-50%, -50%) translate3d(${px.toFixed(1)}px, ${(py - 10).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100) + (isHighlighted ? 120 : 0));
      }
    };

    let rafId: number | null = null;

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

    // Initial render for immediate paint & reduced-motion users
    renderFrame();

    const themeObserver = new MutationObserver(() => {
      syncTheme();
      renderFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const intersectionObserver = new IntersectionObserver(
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
    intersectionObserver.observe(container);

    const handleResize = () => {
      syncSize();
      renderFrame();
    };
    window.addEventListener('resize', handleResize);

    const customRender = () => renderFrame();
    container.addEventListener('globe-render', customRender);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
      container.removeEventListener('globe-render', customRender);
    };
  }, [basePoints, items, wireframeRings, skillEdges]);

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
        aria-label="Interactive 3D wireframe globe of 21 technical skills"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          "relative w-full max-w-[400px] h-[300px] sm:h-[340px] lg:h-[390px] select-none overflow-visible rounded-full bg-surface/20 touch-pan-y",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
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
                "pointer-events-none absolute whitespace-nowrap font-mono text-[0.75rem] px-1.5 py-0.5 rounded-sm transition-colors duration-200 will-change-transform",
                isHighlighted
                  ? "text-accent-text bg-accent-tint/90 border border-accent/45 font-semibold"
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
