"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { siteConfig } from "@/content/site";
import { fadeInHero } from "@/lib/motion";
import PageContainer from "@/components/layout/PageContainer";
import LinkButton from "@/components/ui/LinkButton";
import HeroPortrait from "./HeroPortrait";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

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

          {/* Right 5-Layer Breakout Arch Portrait (~40%) */}
          <div className="flex justify-center lg:justify-end items-center w-full">
            <HeroPortrait />
          </div>
        </motion.div>
      </PageContainer>
    </section>
  );
}
