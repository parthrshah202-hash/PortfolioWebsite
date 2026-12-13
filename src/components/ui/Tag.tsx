"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface TagProps {
  label: string;
  className?: string;
}

const getIconSlug = (label: string): string | null => {
  const clean = label.trim().toLowerCase();

  const explicitMap: Record<string, string> = {
    'c++': 'cplusplus',
    'sql': 'sqlite',
    'git & github': 'github',
    'github actions': 'githubactions',
    'machine learning': 'scikitlearn/F7931E',
    'ml': 'scikitlearn/F7931E',
    'nlp': 'huggingface/FFD21E',
    'data analytics': 'pandas/150458',
    'data pipelines': 'apacheairflow/0173B2',
    'etl/elt pipelines': 'apacheairflow/0173B2',
    'rest apis': 'postman/FF6C37',
  };

  if (explicitMap[clean]) {
    return explicitMap[clean];
  }

  const commonSlugs: Record<string, string> = {
    python: 'python',
    c: 'c',
    typescript: 'typescript',
    express: 'express',
    prisma: 'prisma',
    docker: 'docker',
    postgresql: 'postgresql',
    mysql: 'mysql',
    mongodb: 'mongodb',
    git: 'git',
    github: 'github',
    linux: 'linux',
    pandas: 'pandas',
    numpy: 'numpy',
    tensorflow: 'tensorflow',
    pytorch: 'pytorch',
    'scikit-learn': 'scikitlearn',
    fastapi: 'fastapi',
    flask: 'flask',
    react: 'react',
    javascript: 'javascript',
    streamlit: 'streamlit',
  };

  return commonSlugs[clean] || null;
};

const DARK_INVERT_PREFIXES = ['github', 'pandas', 'flask', 'sqlite', 'express', 'prisma', 'githubactions'];

const shouldInvertInDark = (slug: string): boolean => {
  const base = slug.split('/')[0];
  return DARK_INVERT_PREFIXES.includes(base);
};

export default function Tag({ label, className }: TagProps) {
  const iconSlug = getIconSlug(label);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 justify-center font-mono font-medium text-[0.75rem] uppercase tracking-[0.04em] rounded-sm px-3 py-1 border border-border text-text-primary bg-transparent transition-colors duration-150",
        className
      )}
    >
      {iconSlug && !imgFailed && (
        <Image
          src={`https://cdn.simpleicons.org/${iconSlug}`}
          alt=""
          width={14}
          height={14}
          unoptimized
          aria-hidden="true"
          onError={() => setImgFailed(true)}
          className={cn(
            "w-3.5 h-3.5 object-contain shrink-0",
            shouldInvertInDark(iconSlug) && "dark:brightness-0 dark:invert"
          )}
        />
      )}
      <span>{label}</span>
    </span>
  );
}
