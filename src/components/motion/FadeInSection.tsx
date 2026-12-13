"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function FadeInSection({ children, className = "" }: FadeInSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const currentRef = domRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(currentRef);

    return () => {
      observer.disconnect();
    };
  }, [shouldReduceMotion]);

  const show = shouldReduceMotion || isVisible;

  return (
    <div
      ref={domRef}
      className={`${className} ${
        shouldReduceMotion
          ? "opacity-100 translate-y-0"
          : `transition-all duration-500 ease-out transform ${
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[24px]"
            }`
      }`}
    >
      {children}
    </div>
  );
}
