import React from 'react';
import PageContainer from './PageContainer';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border py-6 bg-background">
      <PageContainer className="flex items-center justify-center text-center">
        <p className="font-sans font-normal text-meta text-text-secondary">
          Designed &amp; built by Parth Shah · 2026
        </p>
      </PageContainer>
    </footer>
  );
}
