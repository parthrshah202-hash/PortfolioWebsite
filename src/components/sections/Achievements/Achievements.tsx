"use client";

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { achievements } from '@/content/achievements';
import SectionHeading from '@/components/ui/SectionHeading';
import PageContainer from '@/components/layout/PageContainer';
import AchievementEntry from './AchievementEntry';

export default function Achievements() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="achievements" className="scroll-mt-20 py-12 md:py-16 lg:py-24 bg-background">
      <PageContainer className="flex flex-col gap-12">
        <SectionHeading title="Achievements & Certifications" />
        
        <div className="relative w-full flex flex-col gap-12 mt-4">
          {/* Animated Timeline Center/Left Line */}
          <motion.div
            initial={{ scaleY: shouldReduceMotion ? 1 : 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: "easeOut" }}
            className="absolute top-2 bottom-2 w-[2px] bg-accent/30 left-5 md:left-1/2 -translate-x-1/2 origin-top"
          />

          {achievements.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <AchievementEntry
                key={`${item.year}-${item.title}`}
                item={item}
                isLeft={isLeft}
              />
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
