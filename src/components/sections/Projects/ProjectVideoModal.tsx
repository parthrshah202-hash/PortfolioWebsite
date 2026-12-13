"use client";

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { X } from 'lucide-react';
import { Project } from '@/types/content';

interface ProjectVideoModalProps {
  project: Project | null;
  triggerEl: HTMLElement | null;
  onClose: () => void;
}

export default function ProjectVideoModal({
  project,
  triggerEl,
  onClose,
}: ProjectVideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const videoEl = videoRef.current;

    // Move focus to the close button when opened
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (videoEl) {
        videoEl.pause();
      }
      triggerEl?.focus();
    };
  }, [project, triggerEl, onClose]);

  if (!project || !project.videoUrl || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/80 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-video-modal-title"
        className="relative w-full max-w-4xl rounded-md bg-background border border-border shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-border bg-surface/60">
          <h3
            id="project-video-modal-title"
            className="font-serif text-h3 font-semibold text-text-primary truncate"
          >
            {project.title}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="w-9 h-9 rounded-sm border border-border bg-background text-text-secondary hover:text-accent-text hover:border-accent flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative w-full aspect-video bg-[#1C1917]">
          {failedUrl === project.videoUrl && project.thumbnail ? (
            <div className="relative w-full h-full">
              <Image
                src={project.thumbnail}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-sm bg-[#1C1917]/85 text-[#F5F1E9] font-sans text-meta whitespace-nowrap">
                Video unavailable — showing preview screenshot.
              </p>
            </div>
          ) : (
            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.thumbnail}
              controls
              playsInline
              preload="metadata"
              onError={() => setFailedUrl(project.videoUrl ?? null)}
              className="w-full h-full object-contain"
            >
              Your browser does not support embedded video playback.
            </video>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
