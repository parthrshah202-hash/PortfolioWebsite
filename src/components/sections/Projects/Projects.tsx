"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/content/projects';
import { Project } from '@/types/content';
import FadeInSection from '@/components/motion/FadeInSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionDivider from '@/components/ui/SectionDivider';
import PageContainer from '@/components/layout/PageContainer';
import ProjectEntry from './ProjectEntry';
import ProjectVideoModal from './ProjectVideoModal';

const PROJECTS_PER_PAGE = 4;

function formatRange(startIndex: number, endIndex: number, total: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(startIndex + 1)}–${pad(endIndex)} / ${pad(total)}`;
}

export default function Projects() {
  const total = projects.length;
  const totalPages = Math.max(1, Math.ceil(total / PROJECTS_PER_PAGE));
  const showPagination = total > PROJECTS_PER_PAGE;

  const [page, setPage] = useState(0);
  const [desktopMinHeight, setDesktopMinHeight] = useState<number | undefined>(undefined);
  const [activeVideo, setActiveVideo] = useState<{
    project: Project;
    triggerEl: HTMLElement | null;
  } | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const startIndex = page * PROJECTS_PER_PAGE;
  const endIndex = Math.min(startIndex + PROJECTS_PER_PAGE, total);
  const visibleProjects = projects.slice(startIndex, endIndex);

  // Preserve page 0 height on desktop so partial final pages don't cause layout jump
  useEffect(() => {
    if (!showPagination) return;

    const measure = () => {
      const el = gridRef.current;
      if (!el) return;

      if (window.innerWidth < 768) {
        setDesktopMinHeight(undefined);
        return;
      }

      if (page === 0) {
        const h = el.getBoundingClientRect().height;
        if (h > 0) {
          setDesktopMinHeight(Math.ceil(h));
        }
      }
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [page, showPagination]);

  const goPrev = useCallback(() => {
    setPage((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const goNext = useCallback(() => {
    setPage((prev) => (prev < totalPages - 1 ? prev + 1 : prev));
  }, [totalPages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!showPagination || activeVideo) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!showPagination) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!showPagination || !touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleOpenVideo = useCallback((project: Project, triggerEl: HTMLElement) => {
    setActiveVideo({ project, triggerEl });
  }, []);

  const handleCloseVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  return (
    <>
      <FadeInSection>
        <section
          id="projects"
          className="scroll-mt-20 py-12 md:py-16 bg-sand"
          onKeyDown={handleKeyDown}
        >
          <PageContainer className="flex flex-col gap-8">
            <SectionDivider />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <SectionHeading
                title="Projects"
                subtitle="Selected systems I have built and am currently exploring."
              />

              {showPagination && (
                <div className="flex items-center gap-3 self-start sm:self-auto">
                  <span
                    aria-live="polite"
                    className="font-mono text-meta text-text-secondary tabular-nums select-none"
                  >
                    {formatRange(startIndex, endIndex, total)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={page === 0}
                      aria-label="Previous projects page"
                      className="w-9 h-9 rounded-sm border border-border bg-surface text-text-primary hover:border-accent hover:text-accent-text disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text-primary flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      disabled={page === totalPages - 1}
                      aria-label="Next projects page"
                      className="w-9 h-9 rounded-sm border border-border bg-surface text-text-primary hover:border-accent hover:text-accent-text disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-text-primary flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 2x2 Grid (1 column on mobile) */}
            <div
              ref={gridRef}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={desktopMinHeight ? { minHeight: `${desktopMinHeight}px` } : undefined}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch content-start touch-pan-y"
            >
              {visibleProjects.map((project) => (
                <ProjectEntry
                  key={project.id}
                  project={project}
                  onOpenVideo={handleOpenVideo}
                />
              ))}
            </div>
          </PageContainer>
        </section>
      </FadeInSection>

      <ProjectVideoModal
        project={activeVideo?.project ?? null}
        triggerEl={activeVideo?.triggerEl ?? null}
        onClose={handleCloseVideo}
      />
    </>
  );
}
