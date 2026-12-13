"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

interface PointerState {
  px: number; // -0.5 to 0.5
  py: number; // -0.5 to 0.5
  active: boolean;
}

const NEUTRAL: PointerState = { px: 0, py: 0, active: false };

export default function HeroPortrait() {
  const shouldReduceMotion = useReducedMotion();
  const [avatarSrc, setAvatarSrc] = useState("/avatar.webp");
  const [pointer, setPointer] = useState<PointerState>(NEUTRAL);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const py = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    setPointer({ px, py, active: true });
  };

  const handlePointerLeave = () => {
    setPointer(NEUTRAL);
  };

  const { px, py, active } = shouldReduceMotion ? NEUTRAL : pointer;

  // Layer 4: whole-stage tilt (capped at ±5.5°) + distinct parallax depths
  const rotateX = -py * 11;
  const rotateY = px * 11;

  const backdropX = px * 6;
  const backdropY = py * 5;

  const archX = px * 12;
  const archY = py * 9;

  const avatarX = px * 18;
  const avatarY = py * 12;

  // Layer 5: warm light sheen follows cursor; portrait drop-shadow shifts opposite
  const sheenX = 50 + px * 70;
  const sheenY = 38 + py * 60;
  const shadowX = -px * 18;
  const shadowY = 14 - py * 12;

  const transitionClass = active
    ? "transition-transform duration-150 ease-out"
    : "transition-transform duration-500 ease-out";

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1000px" }}
      className="relative w-[264px] h-[284px] sm:w-[320px] sm:h-[344px] lg:w-[436px] lg:h-[468px] xl:w-[476px] xl:h-[512px] max-w-full"
    >
      <div
        className={`relative w-full h-full ${transitionClass}`}
        style={{
          transformStyle: "preserve-3d",
          transform: shouldReduceMotion
            ? undefined
            : `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
        }}
      >
        {/* Layer 3 — Background Depth Layer (dotted editorial grid + low-opacity PS monogram) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 -right-3 sm:-right-4 w-[82%] h-[82%] rounded-t-full ${transitionClass}`}
          style={{
            transform: shouldReduceMotion
              ? undefined
              : `translate3d(${backdropX.toFixed(1)}px, ${backdropY.toFixed(1)}px, -20px)`,
          }}
        >
          <div
            className="absolute inset-0 rounded-t-full opacity-60 dark:opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1.25px 1.25px, var(--color-border) 1.25px, transparent 0)",
              backgroundSize: "16px 16px",
            }}
          />
          <span className="absolute -top-3 right-0 sm:right-1 font-serif font-bold text-[5.25rem] sm:text-[6.5rem] lg:text-[8.5rem] xl:text-[9.5rem] leading-none tracking-tighter text-text-primary/[0.05] dark:text-text-primary/[0.06] select-none">
            PS
          </span>
        </div>

        {/* Layer 1 & 2 — Soft Terracotta Breakout Arch + Warm Ambient Shadow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-[3%] top-[17%] bottom-0 rounded-t-full rounded-b-[1.5rem] border border-accent/25 bg-gradient-to-b from-[#B76543]/28 via-[#B76543]/20 to-[#B76543]/14 dark:from-[#D18461]/28 dark:via-[#D18461]/18 dark:to-[#D18461]/12 shadow-[0_26px_52px_-16px_rgba(40,25,18,0.22)] dark:shadow-[0_28px_56px_-14px_rgba(0,0,0,0.5)] overflow-hidden ${transitionClass}`}
          style={{
            transform: shouldReduceMotion
              ? undefined
              : `translate3d(${archX.toFixed(1)}px, ${archY.toFixed(1)}px, 0px)`,
          }}
        >
          {/* Layer 5 — Subtle cursor-following warm light sheen */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: shouldReduceMotion ? 0.2 : active ? 0.95 : 0.35,
              background: `radial-gradient(circle 220px at ${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%, rgba(255, 245, 232, 0.28), transparent 70%)`,
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_62%,rgba(40,25,18,0.08)_100%)] dark:bg-[linear-gradient(180deg,transparent_60%,rgba(0,0,0,0.24)_100%)]" />
        </div>

        {/* Portrait Layer — Hair breaks freely above arch; sides & bottom tuck cleanly into arch */}
        <div
          className={`absolute inset-x-[3%] top-[-4%] bottom-0 rounded-b-[1.5rem] overflow-hidden ${transitionClass}`}
          style={{
            transform: shouldReduceMotion
              ? undefined
              : `translate3d(${avatarX.toFixed(1)}px, ${avatarY.toFixed(1)}px, 28px)`,
          }}
        >
          <div className="hero-avatar-float relative w-full h-[calc(100%+10px)] -mt-[2px]">
            <Image
              src={avatarSrc}
              alt="Parth Shah"
              fill
              priority
              sizes="(max-width: 640px) 264px, (max-width: 1024px) 320px, (max-width: 1280px) 436px, 476px"
              onError={() => {
                if (avatarSrc !== "/profile.png") {
                  setAvatarSrc("/profile.png");
                }
              }}
              className="object-contain object-bottom scale-[1.01] select-none pointer-events-none"
              style={{
                filter: `drop-shadow(${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 16px rgba(40, 25, 18, 0.26))`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
