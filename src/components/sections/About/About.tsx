import React from 'react';
import { siteConfig } from '@/content/site';
import FadeInSection from '@/components/motion/FadeInSection';
import SectionHeading from '@/components/ui/SectionHeading';
import SectionDivider from '@/components/ui/SectionDivider';
import PageContainer from '@/components/layout/PageContainer';

export default function About() {
  return (
    <FadeInSection>
      <section id="about" className="scroll-mt-20 py-12 md:py-16 bg-sand">
        <PageContainer className="flex flex-col gap-5">
          <SectionDivider className="mb-2" />
          <SectionHeading title="About" />
          <p className="font-sans text-body text-text-secondary leading-relaxed max-w-[72ch]">
            {siteConfig.bio}
          </p>
        </PageContainer>
      </section>
    </FadeInSection>
  );
}
