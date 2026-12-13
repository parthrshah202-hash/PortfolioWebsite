"use client";

import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { Project } from '@/types/content';
import StatusBadge from '@/components/ui/StatusBadge';
import Tag from '@/components/ui/Tag';
import LinkButton from '@/components/ui/LinkButton';

interface ProjectEntryProps {
  project: Project;
  onOpenVideo: (project: Project, triggerEl: HTMLElement) => void;
}

export default function ProjectEntry({ project, onOpenVideo }: ProjectEntryProps) {
  const hasLinks = !!(project.links.repo || project.links.demo);
  const hasVideo = Boolean(project.videoUrl);

  const thumbnailContent = project.thumbnail ? (
    <Image
      src={project.thumbnail}
      alt={`${project.title} preview`}
      fill
      sizes="(max-width: 768px) 100vw, 680px"
      className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
    />
  ) : (
    <div
      className="w-full h-full bg-surface relative flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--color-border) 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <span className="h-[2px] w-8 rounded-full bg-accent/60" />
        <span className="font-serif text-lg font-medium text-text-primary/80 tracking-tight">
          {project.title}
        </span>
      </div>
    </div>
  );

  return (
    <article className="h-full rounded-md border border-border bg-background/90 dark:bg-surface/80 hover:bg-background dark:hover:bg-surface hover:border-accent/60 hover:shadow-hover transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Thumbnail Area (16:9) */}
      <div className="w-full aspect-video relative overflow-hidden bg-surface border-b border-border/70 shrink-0">
        {hasVideo ? (
          <button
            type="button"
            onClick={(e) => onOpenVideo(project, e.currentTarget)}
            aria-label={`Play demo video for ${project.title}`}
            className="relative w-full h-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-text"
          >
            {thumbnailContent}
            <span className="absolute inset-0 bg-[#1C1917]/20 group-hover:bg-[#1C1917]/30 transition-colors duration-200 flex items-center justify-center">
              <span className="w-12 h-12 rounded-full bg-background/95 border border-border text-accent-text flex items-center justify-center shadow-hover transition-transform duration-200 motion-safe:group-hover:scale-105">
                <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
              </span>
            </span>
          </button>
        ) : (
          thumbnailContent
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col gap-3 flex-grow">
        {/* Title & Status (no dates) */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-serif text-h3 font-semibold text-text-primary leading-snug">
            {project.title}
          </h3>
          <StatusBadge status={project.status} className="shrink-0" />
        </div>

        {/* 1-2 line description */}
        <p className="font-sans text-[0.9375rem] text-text-secondary leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Optional single technical highlight */}
        {project.highlight && (
          <p className="font-sans text-[0.8125rem] text-text-primary leading-snug border-l-2 border-accent pl-3 py-0.5">
            {project.highlight}
          </p>
        )}

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <Tag
              key={tech}
              label={tech}
              className="px-2 py-0.5 text-[0.6875rem] normal-case tracking-normal"
            />
          ))}
        </div>

        {/* Links Row (pinned to card bottom) */}
        {hasLinks && (
          <div className="flex flex-wrap gap-3 pt-3 mt-auto border-t border-border/50">
            {project.links.demo && (
              <LinkButton href={project.links.demo} variant="primary" className="text-[0.875rem] px-3.5 py-1.5">
                Live Demo
              </LinkButton>
            )}
            {project.links.repo && (
              <LinkButton href={project.links.repo} variant="subtle" className="text-[0.875rem] px-2 py-1.5">
                GitHub
              </LinkButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
