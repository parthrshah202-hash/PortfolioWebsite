"use client";

import React, { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { skills } from '@/content/skills';
import FadeInSection from '@/components/motion/FadeInSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionDivider from '@/components/ui/SectionDivider';
import PageContainer from '@/components/layout/PageContainer';
import SkillGroup from './SkillGroup';
import type { GlobeSkill } from './SkillGlobe';

const SkillGlobe = dynamic(() => import('./SkillGlobe'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="w-full max-w-[400px] h-[300px] sm:h-[340px] lg:h-[390px] mx-auto rounded-full border border-border/60 bg-surface/25 flex items-center justify-center"
    >
      <span className="font-mono text-meta text-text-secondary">Loading globe…</span>
    </div>
  ),
});

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const activeCategoryId = hoveredCategory ?? selectedCategory;

  const globeItems = useMemo<GlobeSkill[]>(
    () =>
      skills.flatMap((group) =>
        group.skills.map((skill) => ({
          label: skill.globeLabel ?? skill.name,
          fullName: skill.name,
          categoryId: group.id,
        }))
      ),
    []
  );

  const handleToggle = (categoryId: string) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  return (
    <FadeInSection>
      <section id="skills" className="scroll-mt-20 py-12 md:py-16 bg-background">
        <PageContainer className="flex flex-col gap-8">
          <SectionDivider />
          <SectionHeading
            title="Skills"
            subtitle="Languages, tools, and systems I work with."
          />

          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-12 items-center">
            {/* Categorised skills list (~60%) */}
            <div className="flex flex-col gap-3">
              {skills.map((group) => {
                const isSelected = selectedCategory === group.id;
                const isDimmed =
                  selectedCategory !== null && selectedCategory !== group.id && hoveredCategory !== group.id;
                return (
                  <SkillGroup
                    key={group.id}
                    group={group}
                    isSelected={isSelected}
                    isDimmed={isDimmed}
                    onToggle={handleToggle}
                    onHoverStart={setHoveredCategory}
                    onHoverEnd={() => setHoveredCategory(null)}
                  />
                );
              })}
            </div>

            {/* Interactive 3D DOM Globe (~40%) */}
            <div className="flex items-center justify-center w-full">
              <SkillGlobe items={globeItems} activeCategoryId={activeCategoryId} />
            </div>
          </div>
        </PageContainer>
      </section>
    </FadeInSection>
  );
}
