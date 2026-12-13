"use client";

import React, { useEffect, useRef, useState } from 'react';
import { experience } from '@/content/experience';
import FadeInSection from '@/components/motion/FadeInSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionDivider from '@/components/ui/SectionDivider';
import PageContainer from '@/components/layout/PageContainer';
import { cn } from '@/lib/utils';

export default function Experience() {
  const defaultIndex = Math.max(0, experience.length - 1);
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeItem = experience[activeIndex];

  // Scroll the default-selected tab into view horizontally on narrow viewports without vertical jump
  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeTab = tabRefs.current[defaultIndex];
    if (!container || !activeTab) return;

    if (container.scrollWidth > container.clientWidth) {
      const targetLeft =
        activeTab.offsetLeft - container.clientWidth / 2 + activeTab.offsetWidth / 2;
      container.scrollLeft = Math.max(0, targetLeft);
    }
  }, [defaultIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = (activeIndex + 1) % experience.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (activeIndex - 1 + experience.length) % experience.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = experience.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <FadeInSection>
      <section id="experience" className="scroll-mt-20 py-12 md:py-16 bg-background">
        <PageContainer className="flex flex-col gap-8">
          <SectionDivider />
          <SectionHeading title="Experience" />

          {/* Horizontal clickable timeline (horizontally scrollable on mobile) */}
          <div ref={scrollContainerRef} className="overflow-x-auto pb-2 -mx-2 px-2">
            <div
              role="tablist"
              aria-label="Experience timeline"
              onKeyDown={handleKeyDown}
              className="relative inline-flex md:flex items-start min-w-full gap-6 md:gap-10 pt-3"
            >
              {/* Connecting horizontal rule */}
              <div
                aria-hidden="true"
                className="absolute top-[19px] left-0 right-0 h-[1px] bg-border"
              />

              {experience.map((item, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`exp-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`exp-panel-${item.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "relative z-10 flex flex-col items-start text-left shrink-0 min-w-[200px] md:min-w-0 md:flex-1 pb-2 pr-2 rounded-sm transition-colors duration-150 cursor-pointer group",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                    )}
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "w-4 h-4 rounded-full border-2 mb-3 transition-colors duration-150",
                        isSelected
                          ? "bg-accent border-accent ring-4 ring-accent-tint"
                          : "bg-background border-border group-hover:border-accent"
                      )}
                    />
                    <span
                      className={cn(
                        "font-mono text-[0.75rem] tracking-wide mb-1 transition-colors duration-150",
                        isSelected ? "text-accent-text font-medium" : "text-text-secondary"
                      )}
                    >
                      {item.dateRange}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[1.0625rem] font-semibold leading-snug transition-colors duration-150",
                        isSelected
                          ? "text-text-primary"
                          : "text-text-secondary group-hover:text-text-primary"
                      )}
                    >
                      {item.organization}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Shared Detail Panel */}
          <div
            id={`exp-panel-${activeItem.id}`}
            role="tabpanel"
            aria-labelledby={`exp-tab-${activeItem.id}`}
            tabIndex={0}
            className="rounded-md border border-border bg-surface/40 p-6 md:p-7 flex flex-col gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
              <h3 className="font-serif text-h3 font-semibold text-text-primary">
                {activeItem.title}, {activeItem.organization}
              </h3>
              <span className="font-mono text-meta text-accent-text shrink-0">
                {activeItem.dateRange}
              </span>
            </div>
            <p className="font-sans text-body text-text-secondary leading-relaxed max-w-[65ch]">
              {activeItem.description}
            </p>
          </div>
        </PageContainer>
      </section>
    </FadeInSection>
  );
}
