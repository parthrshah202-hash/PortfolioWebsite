import React from 'react';
import { ExternalLink } from 'lucide-react';
import { achievements } from '@/content/achievements';
import { AchievementItem } from '@/types/content';
import FadeInSection from '@/components/motion/FadeInSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionDivider from '@/components/ui/SectionDivider';
import PageContainer from '@/components/layout/PageContainer';

function CompactListColumn({
  heading,
  items,
}: {
  heading: string;
  items: AchievementItem[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-serif text-h3 font-semibold text-text-primary pb-2 border-b border-border">
        {heading}
      </h3>
      <ul className="flex flex-col divide-y divide-border/70">
        {items.map((item) => (
          <li
            key={`${item.category}-${item.year}-${item.title}`}
            className="py-3.5 first:pt-1 flex items-start justify-between gap-4"
          >
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-sans text-[0.9375rem] font-medium text-text-primary leading-snug">
                {item.title}
              </span>
              <span className="font-sans text-meta text-text-secondary">
                {item.issuer}
              </span>
            </div>
            <div className="flex items-center gap-2.5 shrink-0 pt-0.5">
              <span className="font-mono text-[0.75rem] text-text-secondary tabular-nums">
                {item.year}
              </span>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View credential for ${item.title}`}
                  className="text-accent-text hover:opacity-80 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-text focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Achievements() {
  const achievementList = achievements.filter((item) => item.category === 'achievement');
  const certificationList = achievements.filter((item) => item.category === 'certification');

  return (
    <FadeInSection>
      <section id="achievements" className="scroll-mt-20 py-12 md:py-16 bg-background">
        <PageContainer className="flex flex-col gap-8">
          <SectionDivider />
          <SectionHeading title="Achievements & Certifications" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            <CompactListColumn heading="Achievements" items={achievementList} />
            <CompactListColumn heading="Certifications" items={certificationList} />
          </div>
        </PageContainer>
      </section>
    </FadeInSection>
  );
}
