import React from 'react';
import { education } from '@/content/experience';
import FadeInSection from '@/components/motion/FadeInSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionDivider from '@/components/ui/SectionDivider';
import PageContainer from '@/components/layout/PageContainer';

export default function Education() {
  return (
    <FadeInSection>
      <section aria-label="Education" className="py-12 md:py-16 bg-sand">
        <PageContainer className="flex flex-col gap-6">
          <SectionDivider className="mb-1" />
          <SectionHeading title="Education" />
          <div
            className="rounded-md border border-border bg-background/90 dark:bg-surface/80 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-serif text-h3 font-semibold text-text-primary">
                {education.institution}
              </h3>
              <p className="font-sans text-body text-text-secondary">
                {education.degree}
              </p>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1 shrink-0">
              <span className="font-mono text-meta text-text-secondary">
                {education.dateRange}
              </span>
              <span className="font-mono text-meta font-medium text-accent-text">
                {education.score}
              </span>
            </div>
          </div>
        </PageContainer>
      </section>
    </FadeInSection>
  );
}
