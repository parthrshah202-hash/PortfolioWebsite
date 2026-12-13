"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { fadeInHero } from "@/lib/motion";
import PageContainer from "@/components/layout/PageContainer";
import LinkButton from "@/components/ui/LinkButton";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [avatarSrc, setAvatarSrc] = useState("/avatar.webp");
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 8,
      rotateY: px * 8,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="hero"
      className="scroll-mt-20 relative w-full py-10 md:py-14 bg-background flex items-center md:min-h-[min(82vh,740px)] overflow-x-clip"
    >
      <PageContainer className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={fadeInHero}
          className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-8 items-center w-full"
        >
          {/* Left Content Block (~60%) */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full">
            {/* Availability Ribbon */}
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full border border-border bg-surface/60 max-w-full">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400 motion-safe:animate-pulse shrink-0"
              />
              <span className="font-sans text-meta text-text-secondary leading-snug">
                {siteConfig.statusLine}
              </span>
            </div>

            {/* Name */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-semibold text-text-primary tracking-tight leading-[1.05] mb-4">
              {siteConfig.name}
            </h1>

            {/* Headline */}
            <p className="font-sans text-lg sm:text-xl font-medium text-text-primary leading-snug mb-3 max-w-xl">
              {siteConfig.role}
            </p>

            {/* Typewriter Line */}
            <div className="font-mono text-[0.9375rem] sm:text-base text-accent-text min-h-[2rem] mb-7 flex items-center justify-center lg:justify-start w-full">
              {shouldReduceMotion ? (
                <span>{siteConfig.typewriterLines[0]}</span>
              ) : (
                <Typewriter
                  words={siteConfig.typewriterLines}
                  loop={true}
                  cursor
                  cursorStyle="|"
                  typeSpeed={48}
                  deleteSpeed={28}
                  delaySpeed={2200}
                />
              )}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center lg:justify-start w-full max-w-sm sm:max-w-none mx-auto lg:mx-0">
              <LinkButton href="#projects" variant="primary" className="w-full sm:w-auto">
                View Projects
              </LinkButton>
              <LinkButton
                href="/resume/Parth_Shah_Resume.pdf"
                variant="primary"
                className="w-full sm:w-auto"
              >
                Download Resume
              </LinkButton>
              <LinkButton href="#contact" variant="subtle" className="w-full sm:w-auto py-2">
                Let&apos;s Talk
              </LinkButton>
            </div>
          </div>

          {/* Right Avatar Block (~40%, frameless transparent portrait) */}
          <div className="flex justify-center lg:justify-end items-center w-full">
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: "900px" }}
              className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] lg:w-[380px] lg:h-[380px] xl:w-[420px] xl:h-[420px] max-w-full"
            >
              <div className="hero-avatar-float relative w-full h-full">
                <div
                  className="relative w-full h-full transition-transform duration-200 ease-out"
                  style={{
                    transform: shouldReduceMotion
                      ? undefined
                      : `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
                  }}
                >
                  <Image
                    src={avatarSrc}
                    alt="Parth Shah"
                    fill
                    priority
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, (max-width: 1280px) 380px, 420px"
                    onError={() => {
                      if (avatarSrc !== "/profile.png") {
                        setAvatarSrc("/profile.png");
                      }
                    }}
                    className="object-contain object-bottom select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
