"use client";

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/content/site';
import PageContainer from './PageContainer';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark-mode');
}

function getServerThemeSnapshot() {
  return false;
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const isDarkMode = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...navLinks.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'hero' ? '' : id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    if (nextDark) {
      document.documentElement.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200 ease-in-out py-4",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-nav-scrolled"
          : "bg-background/80 backdrop-blur-sm"
      )}
    >
      <PageContainer className="relative">
        <div className="flex items-center justify-between w-full">
          {/* Logo Name Link */}
          <Link
            href="#hero"
            className="font-serif text-h3 font-semibold text-text-primary hover:text-accent-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:rounded-sm"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Links (Hidden on mobile) */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    "relative font-sans text-nav font-medium transition-colors duration-150",
                    isActive
                      ? "text-accent-text after:scale-x-100"
                      : "text-text-secondary hover:text-accent-text after:scale-x-0 hover:after:scale-x-100",
                    "after:absolute after:bottom-[-2px] after:left-0 after:h-[1px] after:w-full after:bg-accent after:origin-left after:transition-transform after:duration-200 after:ease-out",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:rounded-sm"
                  )}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Dark Mode Button */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-8 h-8 rounded-full border border-border bg-surface text-text-secondary hover:text-accent-text hover:border-accent flex items-center justify-center transition-colors duration-150 ml-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
            >
              {isDarkMode ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3">
            {/* Dark Mode Button */}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full border border-border bg-surface text-text-secondary hover:text-accent-text hover:border-accent flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
            >
              {isDarkMode ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            {/* Hamburger Button */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 border border-border rounded bg-surface hover:border-accent transition-colors duration-150 relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              aria-label="Toggle navigation menu"
            >
              <span className={cn(
                "w-4 h-0.5 bg-text-primary transition-transform duration-200",
                isOpen ? "rotate-45 translate-y-[4px]" : ""
              )} />
              <span className={cn(
                "w-4 h-0.5 bg-text-primary transition-opacity duration-150",
                isOpen ? "opacity-0" : ""
              )} />
              <span className={cn(
                "w-4 h-0.5 bg-text-primary transition-transform duration-200",
                isOpen ? "-rotate-45 -translate-y-[4px]" : ""
              )} />
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Links Gutter */}
        <div
          id="mobile-nav-menu"
          aria-hidden={!isOpen}
          inert={!isOpen}
          className={cn(
            "grid transition-all duration-300 ease-in-out md:hidden overflow-hidden w-full",
            isOpen
              ? "grid-rows-[1fr] opacity-100 mt-4 border-t border-border pt-4 pb-2 visible"
              : "grid-rows-[0fr] opacity-0 invisible"
          )}
        >
          <div className="overflow-hidden flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  tabIndex={isOpen ? 0 : -1}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "font-sans text-nav font-medium py-2.5 px-2 rounded-sm transition-colors duration-150 border-b border-border/30 last:border-b-0",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-text",
                    isActive
                      ? "text-accent-text bg-accent-tint/50"
                      : "text-text-secondary hover:text-accent-text"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </nav>
  );
}
